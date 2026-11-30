/* Der Fluch der Sonnenfratze — 04-welt.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ================= OFFENE WELT ================= */
const S=5;camera.far=520;camera.updateProjectionMatrix();
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
T.terr=()=>tex('terr',256,256,mottle('#d0d0d0',['#ffffff','#8a8a8a','#b4b4b4','#f0f0f0'],1500,2,7));
T.stripe=()=>tex('stripe',64,64,(g,w,h)=>{for(let i=0;i<8;i++){g.fillStyle=i%2?'#fff4e0':'#e8302a';g.fillRect(i*8,0,8,h);}});
function signTex(t){return tex('sign'+t,256,64,(g,w,h)=>{g.fillStyle='#5a3a1a';g.fillRect(0,0,w,h);g.strokeStyle='#2a1408';g.lineWidth=6;g.strokeRect(3,3,w-6,h-6);g.fillStyle='#ffe8b0';g.font='bold 28px Georgia';g.textAlign='center';g.textBaseline='middle';g.fillText(t,w/2,h/2+2);});}
function markTex(ch){return tex('mk'+ch,64,64,(g)=>{g.font='bold 54px Georgia';g.textAlign='center';g.textBaseline='middle';g.lineWidth=8;g.strokeStyle='#3a1a00';g.strokeText(ch,32,34);g.fillStyle=ch==='?'?'#7dffea':'#ffd23a';g.fillText(ch,32,34);});}
const smooth=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t);};

/* Spielstand-Flags (werden gespeichert) */
let F={};
function freshFlags(){return{main:0,vs:0,kn:0,lit:[0,0,0],sch:0,zor:0,br:0,cat:0,mu:0,muN:0,muGot:[],bat:0,batN:0,sw:0,swGot:0,bo:0,boN:0,kills:0,keys:0,cap:[0,0],mo:0,end:0,talked:{},sparksGot:[],pp:0,ppN:0,ppGot:[],st:0,stN:0,stGot:[],arena:0};}
F=freshFlags();

/* Regionen: Himmel, Nebel, Bodenfarbe blenden fließend ineinander */
const REG=[
 {n:'Butterbühl',x:0,z:0,r:400,top:'#0a1490',mid:'#3a6af0',bot:'#b8c8ff',sc:'#ffffff',sp:.45,st:0,fog:'#6a80e8',fn:90,ff:400,gr:[.29,.55,.5]},
 {n:'Der Pilzwald',x:-825,z:-175,r:475,top:'#05021a',mid:'#2a0a70',bot:'#5a1ab0',sc:'#6a5aff',sp:.75,st:1,fog:'#1a0a50',fn:25,ff:190,gr:[.70,.45,.3],storm:1},
 {n:'Die Leuchtschlucht',x:0,z:-900,r:350,top:'#1a0040',mid:'#6a1ab0',bot:'#c04aff',sc:'#ff7aff',sp:.9,st:.7,fog:'#4a1490',fn:40,ff:260,gr:[.76,.35,.28],storm:1},
 {n:'Das Sternenschloss',x:0,z:-1290,r:300,top:'#050030',mid:'#1a1a8a',bot:'#4a2aa0',sc:'#ff8aff',sp:1,st:1,fog:'#1a1060',fn:50,ff:320,gr:[.36,.5,.3]},
 {n:'Der Giftsumpf',x:900,z:75,r:425,top:'#0a1a08',mid:'#1e4a10',bot:'#7aa040',sc:'#7dff4a',sp:.5,st:.2,fog:'#1a3a10',fn:22,ff:180,gr:[.22,.6,.28]},
 {n:'Aschenmark',x:0,z:950,r:575,top:'#120000',mid:'#7a0808',bot:'#ff4a1a',sc:'#ff9a3a',sp:.5,st:.25,fog:'#3a0808',fn:20,ff:190,gr:[.02,.18,.27]},
 {n:'Die Frostzacken',x:-1000,z:-1230,r:400,top:'#0a1a3a',mid:'#6a9ad8',bot:'#e0f0ff',sc:'#ffffff',sp:.3,st:.6,fog:'#b8c8e8',fn:35,ff:240,gr:[.58,.3,.82]},
];
REG.forEach(r=>{for(const k of['top','mid','bot','sc','fog'])r['c'+k]=new THREE.Color(r[k]);});
function regionW(x,z){const w=REG.map(r=>{const d=Math.hypot(x-r.x,z-r.z);return Math.pow(Math.max(0,1-d/(r.r*1.35)),2);});w[0]+=.02;const s=w.reduce((a,b)=>a+b,0);return w.map(v=>v/s);}

/* Höhenfunktion der ganzen Welt */
let bridge=[];const ROADS=[],CROADS=[];
const riverZ=x=>S*(75+18*Math.sin(x/S*.018)+8*Math.sin(x/S*.05));
const LAKES=[[-1000,750,110],[1050,-550,95],[-430,-470,55],[620,640,70],[260,-660,45],[1150,300,60]];
const BRIDGES=[[0,8]];const onBridge=x=>BRIDGES.some(b=>Math.abs(x-b[0])<b[1]);
/* Brücke: Die Bodenhöhe sind die Planken, nicht das im 10-m-Raster gemittelte Flussbett darunter (sonst sinkt man durch die Brücke) */
{const _Hm=Hm;Hm=function(x,z){const h=_Hm(x,z);if(isFinite(h))for(const b of BRIDGES)if(Math.abs(x-b[0])<5.7&&Math.abs(z-riverZ(b[0]))<28)return Math.max(h,.6);return h;};}
/* Seespiegel je See: knapp unter dem tiefsten Uferpunkt, damit kein Wasser über einer Senke schwebt */
let LAKE_L=null,LAKE_OFF=false,RIV_L=null,RIV_OFF=false;
/* Flussspiegel: alle 10 m knapp unter dem tieferen Ufer, über 50 m geglättet */
function rivLevels(){RIV_OFF=true;const raw=[];for(let x=-1500;x<=1500;x+=10){const z=riverZ(x);let mn=1e9;for(const s of[-26,-20,-14,14,20,26])mn=Math.min(mn,H(x,z+s));raw.push(Math.min(-1,mn-.5));}
  RIV_L=raw.map((v,i)=>Math.min(...raw.slice(Math.max(0,i-2),i+3)));RIV_OFF=false;}
function rivLevel(x){if(!RIV_L)rivLevels();const f=(x+1500)/10,i=Math.max(0,Math.min(RIV_L.length-2,Math.floor(f))),t=Math.max(0,Math.min(1,f-i));return RIV_L[i]*(1-t)+RIV_L[i+1]*t;}
function lakeLevels(){LAKE_OFF=true;LAKE_L=LAKES.map(([a,b,r])=>{let mn=1e9;for(const f of[.85,.92,1,1.06])for(let k=0;k<32;k++){const an=k/32*TAU;mn=Math.min(mn,H(a+Math.sin(an)*r*f,b+Math.cos(an)*r*f));}return Math.min(-1.1,mn-.5);});LAKE_OFF=false;}
function isWater(x,z){if(Math.abs(z-riverZ(x))<16&&Math.hypot(x,z)>290&&!onBridge(x))return true;for(const[a,b,r]of LAKES)if(Math.hypot(x-a,z-b)<r*.8)return true;return false;}
function H(X,Z){
  if(X>1700)return 0;/* Schattengruft: flacher Kerkerboden außerhalb der Karte */
  if(Z<-800&&Z>-1000){for(const t of bridge)if(t.up&&Math.abs(X-t.x)<=t.w/2+.8&&Math.abs(Z-t.z)<=t.len/2+.8)return 0;return -Infinity;}
  if(Z>1192&&Z<1442&&Math.abs(X)<266)return 0;
  const x=X/S,z=Z/S;
  let h=2.2*(2.4*Math.sin(x*.021)*Math.cos(z*.017)+1.2*Math.sin(x*.05+z*.03)+.6*Math.sin(z*.09-x*.04)+3.5*Math.sin(x*.012+1.3)*Math.cos(z*.0105-.4)+1.4*Math.sin(x*.031-z*.027))
    +1.4*Math.sin(X*.045+Z*.03)+.7*Math.sin(Z*.09-X*.05)+.5*Math.sin(X*.13)*Math.cos(Z*.11);
  const hill=Math.sin(X*.0031+.5)*Math.cos(Z*.0027-1.1);if(hill>0)h+=22*hill*hill;
  const df=Math.hypot(X+1000,Z+1230);if(df<480){const f=1-df/480;h+=f*f*(38+14*Math.sin(X*.03)*Math.cos(Z*.025));}
  h*=.04+.96*smooth(285,420,Math.hypot(X,Z));
  const ccx=Math.max(0,Math.abs(X)-266),ccz=Math.max(0,1192-Z,Z-1442),dcs=Math.hypot(ccx,ccz);if(dcs<90)h*=dcs/90;
  const dr=Math.abs(Z-riverZ(X));if(!RIV_OFF&&dr<26&&Math.hypot(X,Z)>290){if(onBridge(X))return .5;const f=Math.max(0,1-dr*dr/676);h=h*(1-f)+(rivLevel(X)-1.4)*f;}
  if(!LAKE_OFF){if(!LAKE_L)lakeLevels();for(let i=0;i<LAKES.length;i++){const[a,b,r]=LAKES[i],d=Math.hypot(X-a,Z-b);if(d<r){const f=1-(d/r)*(d/r);h=h*(1-f)+(LAKE_L[i]-1.9)*f;}}}
  const ds=Math.hypot(X-900,Z-75);if(ds<425)h=h*(.3+.7*ds/425)-.5*(1-ds/425);
  const da=Math.hypot(X,Z-950);if(da<600)h+=2.2*Math.sin(X*.08)*Math.cos(Z*.07)*(1-da/600);
  const e=Math.max(Math.abs(X),Math.abs(Z))-1440;if(e>0)h+=e*1.1;
  return h;}
const WORLD={ground:H,bounds:{x0:-1485,x1:1485,z0:-1485,z1:1485}};
let blockers=[];

/* Hilfen */
const CHUNKS=[],CK=240;
function instRaw(geo,mat,arr,colors){const m=new THREE.InstancedMesh(geo,mat,arr.length);const o=new THREE.Object3D();const c=new THREE.Color();
  arr.forEach((a,i)=>{if(a.isMatrix4)m.setMatrixAt(i,a);else{o.position.set(a[0],a[1],a[2]);o.rotation.set(a[7]||0,a[6]||0,a[8]||0);o.scale.set(a[3],a[4],a[5]);o.updateMatrix();m.setMatrixAt(i,o.matrix);}if(colors){c.set(colors[i]);m.setColorAt(i,c);}});
  m.instanceMatrix.needsUpdate=true;m.frustumCulled=false;world.add(m);return m;}
/* Instanzen nach 240-m-Kacheln aufteilen, ferne Kacheln werden ausgeblendet */
function inst(geo,mat,arr,colors){if(!arr.length)return null;const groups=new Map();
  arr.forEach((a,i)=>{const x=a.isMatrix4?a.elements[12]:a[0],z=a.isMatrix4?a.elements[14]:a[2];const gi=Math.floor(x/CK),gj=Math.floor(z/CK),k=gi*1000+gj;let g=groups.get(k);
    if(!g)groups.set(k,g={a:[],c:colors?[]:null,x:(gi+.5)*CK,z:(gj+.5)*CK});g.a.push(a);if(colors)g.c.push(colors[i]);});
  let last=null;for(const g of groups.values()){last=instRaw(geo,mat,g.a,g.c);CHUNKS.push({m:last,x:g.x,z:g.z});}return last;}
/* Sammel-Bau: Teile vieler Objekte landen in wenigen Instanz-Meshes */
let BATCH={},LAMPG=[];const _ga=new THREE.Object3D(),_gb=new THREE.Object3D();
function bgroup(x,y,z,rx,ry,rz){_ga.position.set(x,y,z);_ga.rotation.set(rx,ry,rz);_ga.scale.set(1,1,1);_ga.updateMatrix();return _ga.matrix.clone();}
function bpart(key,geo,mat,gm,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0,col){_gb.position.set(x,y,z);_gb.rotation.set(rx,ry,rz);_gb.scale.set(sx,sy,sz);_gb.updateMatrix();
  const b=BATCH[key]||(BATCH[key]={geo,mat,a:[],c:[]});b.a.push(new THREE.Matrix4().multiplyMatrices(gm,_gb.matrix));b.c.push(col===undefined?0xffffff:col);}
function flushBatches(){for(const k in BATCH){const b=BATCH[k];inst(b.geo,b.mat,b.a,b.c);}BATCH={};
  if(LAMPG.length){const L=LAMPG;points(L.length,i=>L[i],0xffb040,3.6);}LAMPG=[];}
function road(pts,w,mat,list=ROADS){const pos=[],idx=[];let n=0;const K=Math.max(3,Math.ceil(w/2.5)+1);for(let i=0;i<pts.length-1;i++)list.push([pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],w/2]);
  for(let i=0;i<pts.length-1;i++){const[a,b]=[pts[i],pts[i+1]];const len=Math.hypot(b[0]-a[0],b[1]-a[1]),steps=Math.ceil(len/2.5);const nx=-(b[1]-a[1])/len,nz=(b[0]-a[0])/len;
    for(let s=0;s<=steps;s++){if(i>0&&s===0)continue;const t=s/steps,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;
      /* mehrere Punkte quer über den Weg, Höhe wie sichtbarer Boden und Laufphysik (Hm): sonst schwebt der Weg an Ufern oder der Boden ragt durch; auf der Brücke unter dem Holzdeck */
      for(let j=0;j<K;j++){const side=-1+2*j/(K-1),px=x+nx*w/2*side,pz=z+nz*w/2*side;const y=Hm(px,pz);const onDeck=BRIDGES.some(bb=>Math.abs(px-bb[0])<5.9&&Math.abs(pz-riverZ(bb[0]))<28.5);const sl=Math.abs(Hm(px+1.3,pz)-Hm(px-1.3,pz))+Math.abs(Hm(px,pz+1.3)-Hm(px,pz-1.3));pos.push(px,onDeck?.42:(isFinite(y)?y:0)+.12+(isFinite(sl)?Math.min(.7,sl*.35):0),pz);}
      if(n>0)for(let j=0;j<K-1;j++){const p0=(n-1)*K+j,p1=p0+1,q0=n*K+j,q1=q0+1;idx.push(p0,p1,q0,p1,q1,q0);}n++;}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  const uv=[];for(let i=0;i<n;i++)for(let j=0;j<K;j++)uv.push(j/(K-1)*w/2.4,i*1.1);g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
  const m=new THREE.Mesh(g,mat||M('roadM',()=>lam({map:T.cobble(1,1),side:THREE.DoubleSide})));world.add(m);return m;}
function sign(x,z,rot,txt){const g=new THREE.Group();g.position.set(x,H(x,z),z);g.rotation.y=rot;world.add(g);P(G.cyl,M('staff',()=>lam({color:0x5a3a20})),g,0,1.4,0,.12,2.8,.12);
  P(G.box,M('sg'+txt,()=>lam({map:signTex(txt)})),g,0,2.5,0,3.2,.8,.12);}
function lampPost(x,z){const y=H(x,z);if(!isFinite(y))return;const gm=bgroup(x,y,z,0,0,0);bpart('lpole',G.cyl,M('lpole',()=>lam({color:0x2a1a14})),gm,0,1.8,0,.1,3.6,.1);
  bpart('lcage',G.box,M('lcage',()=>lam({color:0x3a3a4a})),gm,0,3.8,0,.5,.6,.5);bpart('lbulb',G.sph,basic(0xffd060),gm,0,3.8,0,.2,.2,.2);LAMPG.push([x,y+3.8,z]);}
function stall(x,z,rot,col){const g=new THREE.Group();g.position.set(x,H(x,z),z);g.rotation.y=rot;world.add(g);const wd=M('wood',()=>lam({color:0x6a4020}));
  for(const sx of[-1,1])for(const sz of[-1,1])P(G.box,wd,g,sx*1.6,1.4,sz*1,.15,2.8,.15);P(G.box,wd,g,0,1,0,3.4,.2,2.2);
  const aw=P(G.box,M('awn',()=>lam({map:T.stripe()})),g,0,2.9,.2,3.8,.12,2.8);aw.rotation.x=.25;
  for(let i=0;i<6;i++){const c=new THREE.Color().setHSL(R(0,1),.8,.55);P(G.sph,M('fr'+i,()=>lam({color:c,emissive:c.clone().multiplyScalar(.2)})),g,-1.2+i*.48,1.3,R(-.5,.5),.22);}
  props.push({x,z,r:1.8});}
function catMesh(){const g=new THREE.Group();const k=M('cat',()=>lam({color:0x1a1420}));P(G.sph,k,g,0,.35,0,.35,.3,.55);P(G.sph,k,g,0,.65,.45,.28);
  for(const sx of[-1,1]){P(G.cone4,k,g,sx*.14,.92,.45,.08,.2,.08);P(G.sph,basic(0xffe040),g,sx*.1,.7,.68,.06);}const t=P(G.cyl,k,g,0,.6,-.6,.05,.7,.05);t.rotation.x=-.6;return g;}

/* NPCs und Questmarker */
const npcs={},markers=[];
function npc(id,name,mesh,talk,r=3.5){mesh.userData.id=id;if(mesh.userData.hue!==undefined){const mm=npcModelFor(id,name);if(mm)vilModel(mesh,mm);else mesh.userData.vm=null;}npcs[id]={id,name,g:mesh,talk};inter.push({obj:mesh,r,label:'Mit '+name+' sprechen',fn:()=>{F.talked[id]=1;talk();},id});
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:markTex('!'),transparent:true,depthTest:false}));s.scale.set(1.4,1.4,1);s.visible=false;world.add(s);markers.push({id,s,g:mesh,h:mesh.userData.mh||3.4,ch:''});return npcs[id];}
function namedVillager(x,z,hue,s=1.15,extra){const v=villager(x,z,hue);v.position.y=H(x,z);v.scale.setScalar(s);if(extra)extra(v);return v;}

/* ---------- Gelände, Gras, Bäume, Felsen ---------- */
function buildTerrain(){const tm=vc({map:T.terr(300)});const c=new THREE.Color(),cc=new THREE.Color();ROADS.length=0;CROADS.length=0;
  terrain(3000,3000,0,0,300,300,H,tm,(x,z,y,col)=>{const w=regionW(x,z);let hh=0,s=0,l=0;
    REG.forEach((r,i)=>{hh+=r.gr[0]*w[i];s+=r.gr[1]*w[i];l+=r.gr[2]*w[i];});
    if(!isFinite(H(x,z))){col.setRGB(.12,.05,.2);return;}col.setHSL(hh+.03*Math.sin(x*.02+z*.026),s,Math.min(.92,l+.05*Math.sin(x*.06)*Math.cos(z*.054)+(y>14?Math.min(.25,(y-14)*.012):0)));});
  const river=P(G.plane,M('river',()=>new THREE.MeshBasicMaterial({map:T.path(200,10)})),world,0,-38,-900,3000,200);river.rotation.x=-PI/2;WORLD.river=river.material;
  const tufts=[],tc=[],rocks=[],trunks=[],crowns=[],ccol=[];const wet=(x,z)=>LAKES.some(([a,b,r])=>Math.hypot(x-a,z-b)<r*.95);/* v4.5: keine Bäume und Büschel im Seewasser */
  for(let i=0;i<16000;i++){const x=R(-1430,1430),z=R(-1430,1430),y=H(x,z);if(!isFinite(y)||Math.hypot(x,z)<290||wet(x,z))continue;const w=regionW(x,z);let hh=0;REG.forEach((r,k)=>hh+=r.gr[0]*w[k]);
    tufts.push([x,y+.3,z,.18,R(.6,1.2),.18,R(0,3)]);tc.push(c.setHSL(hh,.6,.35+R(0,.15)).getHex());}
  inst(G.cone4,lam({color:0xffffff}),tufts,tc);
  for(let i=0;i<1200;i++){const x=R(-1400,1400),z=R(-1400,1400),y=H(x,z);if(!isFinite(y)||Math.hypot(x,z)<290)continue;const s=R(.6,3.2);rocks.push([x,y,z,s,s*R(.5,.9),s,R(0,6),R(0,1)]);if(s>1.5)props.push({x,z,r:s*.8});}
  inst(G.dode,M('rock',()=>lam({map:T.stone(1),color:0x9a90a8})),rocks);
  const meadow=(x,z)=>Math.hypot(x,z)>300&&Math.hypot(x+825,z+175)>425&&Math.hypot(x-900,z-75)>350&&Math.hypot(x,z-950)>500&&z>-750&&!(Math.abs(x)<14);
  for(let i=0;i<2200;i++){const x=R(-1400,1400),z=R(-750,1400);if(!meadow(x,z)||wet(x,z)||cityBlocked(x,z))continue;const y=H(x,z),s=R(.8,1.7);trunks.push([x,y+2*s,z,.35*s,4*s,.35*s]);crowns.push([x,y+5*s,z,2.2*s,2*s,2.2*s,R(0,6)]);
    ccol.push(new THREE.Color().setHSL([.92,.08,.48,.8,.13][i%5],.75,.55).getHex());props.push({x,z,r:.6*s});}
  inst(G.cyl,M('trunkM',()=>lam({map:T.bark(1,2)})),trunks);inst(G.sph,M('crownM',()=>lam({map:T.bush(1),color:0xffffff})),crowns,ccol);
  for(let k=0;k<34;k++){let x,z;do{x=R(-1300,1300);z=R(-700,1300);}while(Math.hypot(x,z)<320);points(60,()=>{const a=R(0,TAU),r=R(0,14);return[x+Math.sin(a)*r,H(x+Math.sin(a)*r,z+Math.cos(a)*r)+.5,z+Math.cos(a)*r];},[0xff5ab0,0xffd040,0x7a8aff][Math.random()*3|0],1.2);}
  points(2500,()=>{const x=R(-1400,1400),z=R(-750,1400);return[x,R(15,60),z];},0xffffff,.6);}

/* ---------- Butterbühl (Mitte) ---------- */
function buildVillage(){
  P(G.circ,M('plaza',()=>lam({map:T.cobble(8,8)})),world,0,.06,0,17).rotation.x=-PI/2;
  const st=M('fst',()=>lam({map:T.stone(2,1)}));P(G.cyl,st,world,0,.6,0,4,1.2,4);P(G.circ,basic(0x5ff3ff),world,0,1.15,0,3.6).rotation.x=-PI/2;
  P(G.cyl,st,world,0,2.6,0,.6,3,.6);P(G.sph,M('fsun',()=>lam({color:0xff8a2a,emissive:0x802000})),world,0,4.6,0,1);const fg=glow(0x5ff3ff,8);fg.position.y=1.5;world.add(fg);
  for(let i=0;i<8;i++){const a=i/8*TAU;const r=P(G.cone4,M('fray',()=>lam({color:0xffc020,emissive:0x804000})),world,Math.sin(a)*1.5,4.6,Math.cos(a)*1.5,.3,1,.3);r.rotation.set(Math.cos(a)*PI/2,0,-Math.sin(a)*PI/2);}
  props.push({x:0,z:0,r:4.2});
  road([[0,-14],[0,-50],[8,-100],[0,-158]],7);road([[-14,0],[-60,-6],[-110,-24],[-150,-32]],6);road([[14,0],[70,6],[130,12]],6);road([[0,14],[5,70],[0,140],[0,238]],7);road([[0,-200],[0,-240]],5);
  sign(5,-22,PI,'Leuchtschlucht');sign(-22,4,-PI/2,'Pilzwald');sign(22,-4,PI/2,'Giftsumpf');sign(-5,22,0,'Aschenmark');
  const roads=[PI,0,-PI/2,PI/2],ad=(a,b)=>Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)));
  for(let k=0;k<22;k++){const a=k/22*TAU+.1,r=k%2?R(26,31):R(40,48);if(roads.some(q=>ad(a,q)<.28))continue;if(ad(a,PI*.75)<.3&&r<35)continue;const x=Math.sin(a)*r,z=Math.cos(a)*r;crookedHouse(x,z,Math.atan2(-x,-z));}
  const sa=PI*.75,sx=Math.sin(sa)*30,sz=Math.cos(sa)*30;const sh=crookedHouse(sx,sz,Math.atan2(-sx,-sz),{big:true,w:8,d:8,h:7,roof:'roofTeal',wall:'wallC'});
  const sb=sunBeast('sleep',.5);sb.g.position.set(sx*1.02,H(sx,sz)+sh.h+2.4,sz*1.02);sb.g.rotation.y=Math.atan2(-sx,-sz);WORLD.sun=sb;
  for(let i=0;i<8;i++){const a=i/8*TAU+PI/8;lampPost(Math.sin(a)*18,Math.cos(a)*18);}
  stall(-11,-11,PI*.25,0);stall(11,11,PI*1.25,1);stall(-12,10,PI*.75,2);
  const bb=M('bushm',()=>lam({map:T.bush(1)}));for(let i=0;i<26;i++){const a=R(0,TAU),r=R(19,23);P(G.sph,bb,world,Math.sin(a)*r,H(Math.sin(a)*r,Math.cos(a)*r)+.6,Math.cos(a)*r,R(.7,1.1));}
  const sk=M('sunTalkM',()=>0);
  npc('sol','Sol Glutbart',(()=>{const o=new THREE.Object3D();o.position.set(sx*.82,H(sx,sz),sz*.82);o.userData.mh=6;world.add(o);return o;})(),()=>talkSol(),6);
  npc('wilma','Krämerin Wilma',namedVillager(-12.5,-9,330,1.2,v=>P(G.box,basic(0xffffff),v,0,.7,.32,.6,.7,.05)),()=>talkWilma());
  npc('kruste','Oma Kruste',namedVillager(-24,24,270,1.05,v=>P(G.sph,M('hair',()=>lam({color:0xdddddd})),v,0,1.5,-.15,.3)),()=>talkKruste());
  npc('bodo','Brauer Bodo',namedVillager(24,22,30,1.35,v=>{P(G.sph,M('belly',()=>lam({color:0xc8702a})),v,0,.7,.2,.55);}),()=>talkBodo());
  for(let i=0;i<4;i++)P(G.cyl,M('barrel',()=>lam({color:0x7a4a20})),world,27+(i%2)*1.6,.7+Math.floor(i/2)*1.4,24+(i>1?.8:0),.7,1.4,.7);props.push({x:27.8,z:24.4,r:1.8});
  npc('gerd','Wachmann Gerd',namedVillager(10,-16,210,1.3,v=>{P(G.cyl,M('iron',()=>new THREE.MeshPhongMaterial({map:T.iron(1),shininess:60})),v,0,1.85,0,.32,.3,.32);P(G.cyl,M('staff',()=>lam({color:0x5a3a20})),v,.4,1.2,.1,.04,2.6,.04);}),()=>talkGerd());
  P(G.box,M('board',()=>lam({color:0x6a4020})),world,13,1.8,-18,3,2,.2);for(let i=0;i<5;i++)P(G.plane,M('paper',()=>lam({color:0xf0e0c0})),world,11.9+i*.55,1.6+(i%2)*.6,-17.88,.45,.6);
  WORLD.vill=[];const lines=['Die Sonne schnarcht seit drei Tagen. Das hat sie noch nie getan.','Mein Haus war früher gerade. Dann hat die Sonne geträumt, es sei schief.','Im Pilzwald im Westen wohnt ein Wichtel namens Knorz. Er hat vor allem Angst.','Nach Süden wird der Himmel rot. Da hinten liegt Aschenmark. Geh da nicht hin. Oder geh, aber nimm Tränke mit.','Im Osten stinkt es nach Sumpf. Eine Köchin soll dort Träume in Suppe kochen.','Im Norden ist die Leuchtschlucht. Ein alter Zauberer steht da und redet mit Steinen.','Die Rußwichte kommen aus den Schornsteinen. Sie klauen alles, was glänzt.'];
  for(let i=0;i<7;i++){const a=i/7*TAU,r=R(8,14);const v=villager(Math.sin(a)*r,Math.cos(a)*r,[0,280,200,30,320,120,60][i]);v.position.y=H(v.position.x,v.position.z);
    WORLD.vill.push({g:v,tx:v.position.x,tz:v.position.z,ph:R(0,6)});inter.push({obj:v,r:2.5,label:'Plaudern',fn:()=>dialog(say('Butterbühler',lines[i]))});}
  if(F.cat<2){const c=catMesh();c.position.set(-112,H(-112,-44)+5.6,-44);world.add(c);mushroom(-112,-44,1.6);WORLD.cat=c;
    inter.push({obj:c,r:6,label:'Mietze einfangen',fn:()=>catFound(),once:()=>F.cat>=2});}
}

/* ---------- Pilzwald (Westen) ---------- */
function buildForest(){const ox=-825,oz=-175;
  road([[-750,-160],[-850,-180],[-975,-250],[-1090,-310]],7,M('roadF',()=>lam({map:T.cobble(1,1),color:0xb07050,emissive:0x2a0800,side:THREE.DoubleSide})));
  points(400,()=>{const t=R(0,1),x=-750-340*t+R(-3,3),z=-160-150*t+R(-3,3);return[x,H(x,z)+.2,z];},0xff6a1a,1.8);
  points(4000,()=>{const a=R(0,TAU),r=R(0,450),x=ox+Math.sin(a)*r,z=oz+Math.cos(a)*r;return[x,H(x,z)+.4,z];},0x4a6aff,1.1);
  points(1500,()=>{const a=R(0,TAU),r=R(0,450),x=ox+Math.sin(a)*r,z=oz+Math.cos(a)*r;return[x,H(x,z)+.5,z];},0xc070ff,1);
  for(let i=0;i<40;i++){const a=i/40*TAU+R(-.05,.05),r=R(40,330);mushroom(ox+Math.sin(a)*r,oz+Math.cos(a)*r,R(2.2,4.2),true);}
  for(let i=0;i<220;i++){const a=R(0,TAU),r=R(14,430);const x=ox+Math.sin(a)*r,z=oz+Math.cos(a)*r;if(Math.hypot(x-ox,z-oz)<12)continue;mushroom(x,z,R(.6,2.4));}
  for(let i=0;i<16;i++){const a=R(0,TAU),r=R(40,400);grimaceTree(ox+Math.sin(a)*r,oz+Math.cos(a)*r,R(1,1.8));}
  gothicTower(-1275,-550,40,5);gothicTower(-1200,-625,52,5.5);gothicTower(-1100,-560,30,4);
  if(F.kn<2){const k=knorzMesh(ox,oz);WORLD.kn=k;k.g.userData.mh=6.6;npc('knorz','Knorz',k.g,()=>talkKnorz(),4.5);
    if(F.kn<1){const kp=k.g.position.clone();WORLD.knGob=6;for(let i=0;i<6;i++){const a=i/6*TAU;const e=goblinE(ox+Math.sin(a)*7,oz+Math.cos(a)*7,'glut',{focus:kp,quest:1});e.onDie=()=>{WORLD.knGob--;if(WORLD.knGob<=0)knorzSaved();};}}}
  else{const k=knorzMesh(ox,oz);WORLD.kn=k;k.g.userData.mh=6.6;npc('knorz','Knorz',k.g,()=>talkKnorz(),4.5);}
  WORLD.lanterns=[];[[-925,-75],[-675,-275],[-1000,-375]].forEach(([x,z],i)=>{const g=new THREE.Group();g.position.set(x,H(x,z),z);world.add(g);
    P(G.cyl,M('lpole',()=>lam({color:0x2a1a14})),g,0,2,0,.12,4,.12);P(G.box,M('lcage',()=>lam({color:0x3a3a4a})),g,0,4.3,0,.8,1,.8);
    const core=P(G.sph,new THREE.MeshBasicMaterial({color:0x332244}),g,0,4.3,0,.33);const e=addEnemy(g,{hp:1,r:1,hitY:4.3,type:'static',keep:true,noXp:1});
    const lightIt=()=>{if(e.lit)return;if(F.kn<2){toast('Die Laterne zischt, aber bleibt dunkel. Vielleicht weiß jemand im Wald mehr.');e.hp=1;return;}
      e.lit=true;e.hp=0;e.noAim=true;F.lit[i]=1;core.material.color.setHex(0xaaffff);const gl=glow(0x5ff3ff,5);gl.position.y=4.3;g.add(gl);beep(990,.3,'sine',.07);
      const n=F.lit.filter(Boolean).length;toast(`Geisterlaterne ${n}/3`);if(n>=3)openShrine();save();};
    e.onDie=lightIt;e.lightIt=lightIt;inter.push({x,z,r:3,label:'Laterne entzünden',fn:lightIt,once:()=>e.lit});WORLD.lanterns.push(e);if(F.lit[i]){F.kn=Math.max(F.kn,2);const t=F.kn;lightIt();}});
  const b=M('bark',()=>lam({map:T.bark(1,2)}));const gate=new THREE.Group();gate.position.set(-1110,H(-1110,-320),-320);gate.rotation.y=-.9;gate.scale.setScalar(2);world.add(gate);
  for(const s of[-1,1]){const t=P(G.tap,b,gate,s*5,6,0,1.6,13,1.6);t.rotation.z=s*.28;}P(G.sph,b,gate,0,12,0,3,2,2);
  for(const s of[-1,1]){P(G.sph,basic(0xffa020),gate,s*1.2,12,1.8,.5);}
  WORLD.vine=P(G.box,M('vine',()=>lam({map:T.goblin(3),color:0x6a8a6a})),gate,0,4,0,8,8,1.2);props.push({x:-1110,z:-320,r:8});
  if(F.kn>=3)WORLD.vine.position.y=-9;
}

/* ---------- Leuchtschlucht (Norden) ---------- */
function buildCanyon(){const dk=M('dk',()=>lam({map:T.dark(1,4)}));
  WORLD.pathMat=new THREE.MeshLambertMaterial({map:T.path(1,1),emissive:0x0a6a7a,transparent:F.br<2,opacity:F.br>=2?1:.28,depthWrite:F.br>=2});bridge=[];
  let z=-786,i=0;while(z>-1014){const len=i%3===2?6:10,w=i%4===3?6:9,x=Math.sin(z*.024)*12;const up=F.br>=2;
    const m=P(G.box,WORLD.pathMat,world,x,up?-.5:-28,z-len/2,w,1,len);bridge.push({x,z:z-len/2,w,len,m,i,up});z-=len+(i%3===1?3.5:0);i++;}
  WORLD.rise=F.br>=2?99:-1;
  for(let k=0;k<240;k++){const x=R(-1400,1400);if(Math.abs(x)<30)continue;const gm=bgroup(x,-44,R(-985,-815),0,R(0,6),0);bpart('cspk',G.cone6,dk,gm,0,0,0,R(4,14),R(40,80),R(4,14));}
  WORLD.rocks=[];for(let k=0;k<44;k++)WORLD.rocks.push(P(G.dode,dk,world,R(-600,600),R(8,40),R(-985,-815),R(1.5,5)));
  for(let k=0;k<30;k++){const t=k/29;const l=P(G.torus,M('chain',()=>lam({color:0x5a3a2a})),world,-200+t*400,24-Math.sin(t*PI)*14,-860-t*30,1.6,1.6,1.6);l.rotation.y=k%2?PI/2:0;}
  gothicTower(-300,-1075,34,4);gothicTower(350,-1110,44,4.5);gothicTower(-550,-1060,28,3.5);gothicTower(600,-1050,30,3.5);
  points(800,()=>{const x=R(-1000,1000),z=Math.random()<.5?R(-798,-786):R(-1012,-1002);return[x,H(x,z)+.3,z];},0xffffff,.9);
  [[-300,-788,PI],[275,-788,PI],[-475,-789,PI],[520,-789,PI]].forEach(([x,z,r])=>fishGoblin(x,H(x,z),z,r));
  const gl=fishGoblin(-150,H(-150,-788),-788,PI);gl.userData.mh=3;npc('glibb','Angelkobold Glibb',gl,()=>talkGlibb());
  const um=wizardMesh(70,-750);um.rotation.y=PI;um.userData.mh=6.2;npc('umbrath','Meister Umbrath',um,()=>talkUmbrath(),4.5);
  WORLD.runes={};[['stern',-20,-742],['auge',10,-762],['mond',100,-744]].forEach(([s,x,z])=>{const g=new THREE.Group();g.position.set(x,H(x,z),z);g.rotation.y=Math.atan2(-x,-700-z);world.add(g);
    const mat=lam({map:runeTex(s),emissive:0x000000});P(G.box,mat,g,0,1.8,0,1.6,3.6,.8);const gl=glow(0x5ff3ff,4);gl.position.y=2;gl.visible=F.br>=2;g.add(gl);if(F.br>=2)mat.emissive.setHex(0x30a0ff);
    WORLD.runes[s]={mat,gl};inter.push({x,z,r:3,label:'Rune berühren: '+({stern:'Stern',auge:'Auge',mond:'Mond'}[s]),fn:()=>rune(s),once:()=>F.br>=2});props.push({x,z,r:1});});}

/* ---------- Sternenschloss (hinter der Schlucht) ---------- */
function buildStarCastle(){const gz=-1290;
  const lake=P(G.plane,new THREE.MeshPhongMaterial({color:0x7a2aff,emissive:0x2a0a6a,shininess:100,specular:0xffaaff}),world,-200,H(-200,-1250)+.3,-1250,160,200);lake.rotation.x=-PI/2;
  const bm=M('bushm',()=>lam({map:T.bush(1)}));for(let i=0;i<44;i++){const x=(i%2?-10:10),z=-1020-(i>>1)*12;P(G.sph,bm,world,x,H(x,z)+1.6,z,2.2);}
  const red=M('candy',()=>lam({color:0xe8202a,emissive:0x300000})),wh=M('candyW',()=>lam({color:0xffffff}));
  for(let i=0;i<18;i++){const x=-60-R(0,90),z=-1080-i*12+R(-4,4),s=R(1.4,3);P(G.cone,red,world,x,H(x,z)+2.5*s,z,1.6*s,5*s,1.6*s);P(G.cone,wh,world,x,H(x,z)+5.6*s,z,.65*s,1.6*s,.65*s);}
  const c=new THREE.Group();c.position.set(0,H(0,-1390),-1390);c.scale.setScalar(3);world.add(c);const bl=M('cbl',()=>lam({color:0x2a3ad8,emissive:0x0a0a40})),rd=M('crd',()=>lam({color:0xd82a2a,emissive:0x300000}));
  P(G.box,bl,c,0,7,0,18,14,8);for(const x of[-9,-4,4,9]){const h=x*x>40?20:24;P(G.cyl,bl,c,x,h/2,2.5,1.7,h,1.7);P(G.cone,rd,c,x,h+3,2.5,2.4,6,2.4);}
  P(G.cyl,bl,c,0,14,-1,2.4,28,2.4);P(G.cone,rd,c,0,31,-1,3.2,8,3.2);
  for(let i=0;i<12;i++)P(G.plane,basic(0xffd040),c,-7.5+(i%6)*3,5+Math.floor(i/6)*5,4.05,1.2,2);P(G.plane,basic(0xffb020),c,0,2.2,4.06,3,4.4);props.push({x:0,z:-1390,r:28},{x:-22,z:-1384,r:10},{x:22,z:-1384,r:10});
  const ring=P(G.torus,basic(0xffe27a),world,0,H(0,gz)+.3,gz,3.4,3.4,1.3);ring.rotation.x=PI/2;WORLD.ring=ring;const rg=glow(0xffe27a,9);rg.position.set(0,H(0,gz)+1,gz);world.add(rg);
  for(let i=0;i<10;i++){const a=i/10*TAU,x=Math.sin(a)*22,z=gz+Math.cos(a)*22;P(G.cyl,M('fst',()=>lam({map:T.stone(2,1)})),world,x,H(x,z)+3,z,.8,6,.8);const f=glow(0xff8aff,3);f.position.set(x,H(x,z)+6.6,z);world.add(f);flick.push(f);}
  inter.push({x:0,z:gz,r:4.5,label:'Die Traumfunken freigeben',fn:()=>finale(),once:()=>F.end});}
function spawnSkySun(mood){if(WORLD.skySun){world.remove(WORLD.skySun.g);}const sb=sunBeast(mood,1.5);sb.g.position.set(30,60,-330);WORLD.skySun=sb;}

/* ---------- Giftsumpf (Osten) ---------- */
function buildSwamp(){const ox=900,oz=75;
  const sm=M('slp',()=>lam({map:T.slime(1),emissive:0x1a5a08}));
  for(let i=0;i<110;i++){const a=R(0,TAU),r=R(40,380),x=ox+Math.sin(a)*r,z=oz+Math.cos(a)*r;const p=P(G.circ,sm,world,x,H(x,z)+.06,z,R(4,14));p.rotation.x=-PI/2;}
  WORLD.bubbles=points(900,()=>{const a=R(0,TAU),r=R(0,380),x=ox+Math.sin(a)*r,z=oz+Math.cos(a)*r;return[x,H(x,z)+R(0,3),z];},0x7dff4a,.7);
  for(let i=0;i<45;i++){const a=R(0,TAU),r=R(60,400);deadTree(ox+Math.sin(a)*r,oz+Math.cos(a)*r,R(1,2.2));}
  for(let i=0;i<30;i++){const a=R(0,TAU),r=R(60,380);mushroom(ox+Math.sin(a)*r,oz+Math.cos(a)*r,R(.6,1.8));}
  const hut=crookedHouse(1025,0,-PI/2,{w:9,d:9,h:7,roof:'roofPurple',wall:'wallB'});
  for(let i=0;i<5;i++){const a=R(0,TAU),r=R(25,40);crookedHouse(1025+Math.sin(a)*r,Math.cos(a)*r,R(0,6),{w:R(5,7),d:R(5,7),roof:'roofPurple',wall:'wallB'});}
  const sh=M('shelf',()=>lam({color:0x5a3a1a})),sk=M('skull',()=>lam({color:0xd8d0ff}));
  for(let i=0;i<8;i++){const x=1010+R(-3,3),z=-14+i*4;P(G.cyl,M('staff',()=>lam({color:0x5a3a20})),world,x,H(x,z)+2,z,.08,4,.08);P(G.sph,sk,world,x,H(x,z)+4.2,z,.5);P(G.sph,basic(0x000000),world,x-.18,H(x,z)+4.3,z-.4,.12);P(G.sph,basic(0x000000),world,x+.18,H(x,z)+4.3,z-.4,.12);}
  const cx=875,cz=75;const caul=P(G.cap,M('caul',()=>lam({color:0x181818})),world,cx,H(cx,cz)+4,cz,4.2,4,4.2);caul.rotation.x=PI;props.push({x:cx,z:cz,r:4.6});
  P(G.circ,basic(0x7dff4a),world,cx,H(cx,cz)+3.8,cz,3.9).rotation.x=-PI/2;const cg=glow(0x7dff4a,12);cg.position.set(cx,H(cx,cz)+5,cz);world.add(cg);
  for(let i=0;i<5;i++){const f=glow(0xff7a20,3);f.position.set(cx+Math.sin(i)*5.5,H(cx,cz)+1,cz+Math.cos(i)*5.5);world.add(f);flick.push(f);}
  if(F.sch)return;
  WORLD.pipes=3;const pipeM=M('pipe',()=>new THREE.MeshPhongMaterial({color:0xe06a2a,shininess:70}));
  [[848,42],[848,111],[920,120]].forEach(([x,z])=>{const g=new THREE.Group();g.position.set(x,H(x,z)+3,z);world.add(g);P(G.cyl,pipeM,g,0,4,0,.5,8,.5);P(G.sph,M('tank',()=>lam({map:T.slime(1),emissive:0x206010})),g,0,8.5,0,1.8);
    P(G.sph,M('valve',()=>new THREE.MeshPhongMaterial({color:0xff3a10,emissive:0x601000,shininess:90})),g,0,0,0,1);g.add(glow(0xff5a20,3));
    const e=addEnemy(g,{hp:18,r:1.4,hitY:0,type:'static',noXp:1});e.onDie=()=>{WORLD.pipes--;burst(g.position,0x7dff4a);toast(WORLD.pipes?`Schleimturm zerstört! Noch ${WORLD.pipes}`:'Der Schleimpanzer platzt!');
      if(!WORLD.pipes&&WORLD.sch){WORLD.sch.shield=false;WORLD.shieldM.visible=false;dialog(say('Schleimgurgel','NEIN! Mein Panzer! Na warte, dann eben mit bloßen Händen. Gurgel!'));}};});
  const g=new THREE.Group();g.position.set(902,H(902,75),75);world.add(g);const skin=M('gs2',()=>lam({map:T.goblin(1)}));
  P(G.cone,M('gcl',()=>lam({color:0x3a2014})),g,0,2.2,0,2.4,4.4,2.4);P(G.sph,skin,g,0,5.6,0,2.6,2.1,2.2);
  for(const sx of[-1,1]){const e=P(G.cone,skin,g,sx*3.2,6.4,-.3,.6,3.4,.6);e.rotation.z=-sx*1.15;P(G.sph,basic(0xffffff),g,sx,6.5,1.8,.75,.85,.5);P(G.sph,basic(0xd06010),g,sx,6.5,2.2,.4);P(G.sph,basic(0x000000),g,sx,6.5,2.45,.18);P(G.box,skin,g,sx,7.6,1.7,1.4,.4,.5).rotation.z=sx*.35;}
  P(G.box,basic(0x1a0000),g,0,4.6,1.9,3,.9,.4);for(let i=0;i<8;i++)P(G.cone4,basic(0xf0f0ff),g,-1.3+i*.37,5,2.05,.16,.55,.16).rotation.x=PI;
  P(G.cyl,new THREE.MeshBasicMaterial({color:0x7dff4a,transparent:true,opacity:.85}),g,0,2.5,2.4,.4,4,.4);P(G.cyl,M('staff',()=>lam({color:0x5a3a20})),g,2.6,4,1.2,.15,6,.15).rotation.z=-.5;
  WORLD.shieldM=P(G.sph,new THREE.MeshBasicMaterial({color:0x7dff4a,transparent:true,opacity:.22,blending:THREE.AdditiveBlending,depthWrite:false}),g,0,4,0,5);
  const b=addEnemy(g,{hp:280,dmg:2,r:3.2,hitY:5,type:'boss',shield:true,t:0,name:'Schleimgurgel',xp:60,gold:40,home:g.position.clone(),arena:70});WORLD.sch=b;
  b.onDie=()=>{F.sch=1;WORLD.sch=null;spawnMainSpark(b.g.position.x-6,b.g.position.z,'sumpf');dialog([['Schleimgurgel','Blrrgh … meine schöne Suppe … nimm den Funken … Zorgrimm wird dich sowieso fressen …'],['Fennick','Dann soll er sich anstellen.']]);save();};}

/* ---------- Aschenmark & Zorgrimms Burg (Süden) ---------- */
function buildAsh(){const ox=0,oz=950;const dk=M('dk',()=>lam({map:T.dark(1,4)}));
  WORLD.ash=points(2400,()=>[R(-550,550),R(0,30),R(450,1480)],0x9a8a8a,.6);WORLD.ember=points(800,()=>[R(-500,500),R(0,20),R(500,1480)],0xff5a1a,.9);
  for(let i=0;i<50;i++){const a=R(0,TAU),r=R(60,520);const x=ox+Math.sin(a)*r,z=oz+Math.cos(a)*r*.6-40;if(Math.abs(x)<16)continue;deadTree(x,z,R(1.2,2.4));}
  for(let i=0;i<230;i++){const x=R(-450,450),z=R(650,1170);if(Math.abs(x)<10||(Math.hypot(x+150,z-750)<8))continue;grave(x,z);}
  for(let i=0;i<20;i++){const x=(i%2?-11:11),z=600+i*29;const g=new THREE.Group();g.position.set(x,H(x,z),z);world.add(g);P(G.cyl,M('brz',()=>lam({color:0x222222})),g,0,1.2,0,.8,2.4,.6);P(G.cone,M('flm',()=>lam({map:T.flame(1),emissive:0xff4000})),g,0,3.1,0,.8,1.8,.8);const f=glow(0xff6020,5);f.position.y=3.3;g.add(f);flick.push(f);}
  for(let k=0;k<90;k++){const s=k%2?1:-1;const gm=bgroup(s*R(320,700),0,R(550,1480),0,R(0,6),0);bpart('aspk',G.cone6,dk,gm,0,0,0,R(10,26),R(30,85),R(10,26));}
  const wm=M('wallM2',()=>lam({map:T.dark(30,4)})),wms=M('wallM3',()=>lam({map:T.dark(10,4)}));
  P(G.box,wm,world,-139,15,1200,254,30,8);P(G.box,wm,world,139,15,1200,254,30,8);P(G.box,wms,world,0,26,1200,24,8,8);
  P(G.box,wm,world,-266,15,1320,8,30,248);P(G.box,wm,world,266,15,1320,8,30,248);P(G.box,wm,world,0,15,1442,540,30,8);
  for(let x=-262;x<=262;x+=6){const gm=bgroup(x,31.6,1200,0,0,0);bpart('acren',G.box,wms,gm,0,0,0,3,3,8);}
  [-266,-130,130,266].forEach(x=>gothicTower(x,1200,R(42,56),6.5,0));gothicTower(-266,1442,50,6,0);gothicTower(266,1442,50,6,0);gothicTower(-70,1465,80,9,0);gothicTower(80,1470,96,10,0);
  blockers=[{x0:-270,x1:-12,z0:1195,z1:1205},{x0:12,x1:270,z0:1195,z1:1205},{x0:-271,x1:-261,z0:1196,z1:1446},{x0:261,x1:271,z0:1196,z1:1446},{x0:-270,x1:270,z0:1437,z1:1447}];
  const gate=new THREE.Group();gate.position.set(0,F.gate?22:0,1200);world.add(gate);WORLD.gate=gate;const ir=M('iron',()=>new THREE.MeshPhongMaterial({map:T.iron(1),shininess:60,specular:0x8888aa}));
  for(let x=-11;x<=11;x+=2)P(G.box,ir,gate,x,10,0,.5,20,.5);for(let y=1.5;y<20;y+=3)P(G.box,ir,gate,0,y,0,24,.4,.5);
  WORLD.gateB={x0:-12,x1:12,z0:1195,z1:1205};if(!F.gate)blockers.push(WORLD.gateB);
  inter.push({x:0,z:1190,r:12,label:'Das Fallgitter',fn:()=>openGate(),once:()=>F.gate});
  const cx=-150,cz=750;const mo=knightE(cx,cz,false);enemies.splice(enemies.indexOf(mo),1);mo.eye.material=glow(0x5ff3ff,1).material;WORLD.mo=mo;mo.g.userData.mh=5;
  const bars=new THREE.Group();bars.position.set(cx,H(cx,cz)+(F.mo?-6:0),cz);world.add(bars);WORLD.bars=bars;for(let i=0;i<12;i++){const a=i/12*TAU;P(G.cyl,ir,bars,Math.sin(a)*1.9,2.5,Math.cos(a)*1.9,.08,5,.08);}P(G.cyl,ir,bars,0,5,0,2,.3,2);
  props.push({x:cx,z:cz,r:2.1});npc('morwen','Sir Morwen',mo.g,()=>talkMorwen(),4.5);
  const sg=new THREE.Group();sg.position.set(290,H(290,1060),1060);world.add(sg);grave(290,1062);P(G.box,M('blade',()=>new THREE.MeshPhongMaterial({color:0xc8c8e0,shininess:120,emissive:0x202030})),sg,0,1.4,0,.15,2.6,.4);
  P(G.box,M('goldk',()=>lam({map:T.gold(1),emissive:0x604000})),sg,0,2.4,0,1,.2,.25);const sgl=glow(0x9ad0ff,3);sgl.position.y=2;sg.add(sgl);WORLD.sword=sg;sg.visible=!F.swGot;
  inter.push({x:290,z:1060,r:3,label:'Das Schwert aus dem Grab ziehen',fn:()=>{if(F.sw!==1){dialog(say('Fennick','Ein Schwert in einem Grab. Es fühlt sich falsch an, es einfach zu nehmen.'));return;}F.swGot=1;sg.visible=false;toast('Morwens Schwert erhalten');beep(800,.3,'triangle');save();},once:()=>F.swGot});
  [[190,1070],[-210,1120]].forEach(([x,z],i)=>{if(F.cap[i])return;const e=knightE(x,z,true);e.xp=25;e.gold=20;e.noRespawn=1;e.onDie=()=>{F.cap[i]=1;keyPick(e.g.position.x,H(e.g.position.x,e.g.position.z)+1.5,e.g.position.z);};});
  /* Thronhof */
  P(G.box,M('dais',()=>lam({map:T.hall(10,2)})),world,0,1.2,1422,70,2.4,26);
  const gm=M('goldm',()=>lam({map:T.gold(2),emissive:0x2a1a00}));for(let i=0;i<50;i++)P(G.sph,gm,world,R(-240,240),-.3,R(1395,1436),R(1.5,4),R(.8,1.8),R(1.5,4));
  for(let i=0;i<16;i++){const x=-240+i*32,z=i%2?1250:1400;const f=glow(0xff6020,6);f.position.set(x,4,z);world.add(f);flick.push(f);P(G.cone,M('flm',()=>lam({map:T.flame(1),emissive:0xff4000})),world,x,3.2,z,1.2,2.4,1.2);P(G.cyl,M('brz',()=>lam({color:0x222222})),world,x,1,z,1,2,.8);props.push({x,z,r:1.4});}
  for(let i=0;i<12;i++)P(G.plane,M('ban',()=>lam({color:0x8a0a20,side:THREE.DoubleSide})),world,-220+i*40,16,1437.6,8,18);
  if(!F.zor)buildZorgrimm();}
function buildZorgrimm(){const g=new THREE.Group();g.position.set(0,0,1380);g.scale.setScalar(1.8);world.add(g);const sc=M('scl',()=>lam({map:T.scales(2)}));
  P(G.sph,sc,g,0,9,0,7,6.2,6);const jaw=new THREE.Group();jaw.position.set(0,5,2);g.add(jaw);P(G.sph,sc,jaw,0,-1,3,5,1.8,4.5);for(let i=0;i<9;i++)P(G.cone4,basic(0xe8e0ff),jaw,-3.2+i*.8,.3,5.6,.3,1.2,.3);
  P(G.box,basic(0x200010),g,0,5.4,5,7,1.6,2);for(let i=0;i<11;i++)P(G.cone4,basic(0xe8e0ff),g,-4+i*.8,4.6,6.4,.35,1.6,.35).rotation.x=PI;
  const eyeM=new THREE.MeshBasicMaterial({color:0xc8a000});const eyes=[];
  for(const sx of[-1,1]){P(G.sph,eyeM,g,sx*2.8,10.4,4.6,1.9,1.5,1);P(G.box,basic(0x100000),g,sx*2.8,10.4,5.6,.5,2.4,.3);const eg=glow(0xffd020,5);eg.position.set(sx*2.8,10.4,6);g.add(eg);eyes.push(eg);
    P(G.box,sc,g,sx*2.8,12.6,4.4,4.4,1,1.4).rotation.z=sx*.45;P(G.cone,M('horn',()=>lam({color:0x2a40c0})),g,sx*6.3,12.5,0,1.1,8,1.1).rotation.z=-sx;P(G.cone4,sc,g,sx*7,8,0,1.5,5,.4).rotation.z=-sx*1.8;}
  const lm=M('leo',()=>lam({map:T.leopard(2),side:THREE.DoubleSide}));P(G.cyl,lm,g,0,16.4,0,3.6,3.4,3.6);for(let i=0;i<8;i++){const a=i/8*TAU;P(G.cone4,lm,g,Math.sin(a)*3.5,19.4,Math.cos(a)*3.5,.9,3.2,.9);}P(G.oct,basic(0xff2040),g,0,16.6,3.7,.7);
  const b=addEnemy(g,{hp:450,r:12.6,hitY:16,type:'boss',shield:true,t:0,name:'Drachenkönig Zorgrimm',xp:150,gold:120,jaw,eyeM,eyes,ph:'attack',pt:0,arena:170,home:g.position.clone()});WORLD.zor=b;
  b.onDie=()=>{F.zor=1;WORLD.zor=null;spawnMainSpark(0,1340,'burg');F.main=Math.max(F.main,3);
    dialog([['Drachenkönig Zorgrimm','Grrr … aaah … Na gut. NA GUT. Nimm ihn. Er hat ohnehin nur von Brot und Morgentau gehandelt …'],['Erzähler','Ein Grollen geht über das Land. Am Himmel im Norden erhebt sich eine rote Sonne mit Zähnen. Sol Glutbart ist aufgewacht, ohne ihre Träume.'],['Fennick','Das Sternenschloss hinter der Leuchtschlucht. Dort kann ich ihr die Funken zurückgeben.']],()=>{spawnSkySun('evil');if(WORLD.sun)setSunMood(WORLD.sun,'evil');});save();};}

