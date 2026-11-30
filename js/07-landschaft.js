/* Der Fluch der Sonnenfratze — 07-landschaft.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ================= LANDSCHAFT: VEGETATION, WASSER, WIND ================= */
const WIND={value:0};let windId=0;
function windMat(opts,str){const m=new THREE.MeshLambertMaterial(opts);const id=++windId;m.customProgramCacheKey=()=>'wind'+id;
  m.onBeforeCompile=sh=>{sh.uniforms.uTime=WIND;sh.uniforms.uStr={value:str};
    sh.vertexShader='uniform float uTime;\nuniform float uStr;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
#ifdef USE_INSTANCING
vec3 ip=vec3(instanceMatrix[3][0],instanceMatrix[3][1],instanceMatrix[3][2]);
#else
vec3 ip=vec3(0.0);
#endif
float hh=max(position.y+0.5,0.0);float sw=(sin(uTime*1.8+ip.x*0.35+ip.z*0.21)+0.5*sin(uTime*3.3+ip.x*0.9+ip.z*0.4))*uStr*hh;
transformed.x+=sw;transformed.z+=sw*0.6;`);};return m;}
function segDist(x,z,s){const[ax,az,bx,bz]=s;const dx=bx-ax,dz=bz-az,l=dx*dx+dz*dz;let t=l?((x-ax)*dx+(z-az)*dz)/l:0;t=Math.max(0,Math.min(1,t));return Math.hypot(x-ax-dx*t,z-az-dz*t);}
function nearRoad(x,z,pad){for(const s of ROADS){if(segDist(x,z,s)<s[4]+pad)return true;}return false;}
const POIS=[];const reserve=(x,z,r)=>POIS.push([x,z,r]);
function excl(x,z,pad=2){const y=H(x,z);if(!isFinite(y))return true;if(Math.hypot(x,z)<300)return true;if(Math.abs(x)<280&&z>1185)return true;if(Math.abs(z+900)<112)return true;
  if(Math.hypot(x,z+1330)<80||Math.abs(x)<16&&z<-1000)return true;if(isWater(x,z))return true;for(const[a,b,r]of POIS)if(Math.abs(x-a)<r&&Math.abs(z-b)<r&&Math.hypot(x-a,z-b)<r)return true;return nearRoad(x,z,pad);}
const forestD=(x,z)=>Math.sin(x*.013+.7)*Math.cos(z*.011-.3)+.6*Math.sin((x+z)*.007+2);
function domReg(x,z){const w=regionW(x,z);let b=0;for(let k=1;k<w.length;k++)if(w[k]>w[b])b=k;return b;}

/* Wasser: Fluss als Band, Seen als Scheiben */
function buildWater(){const wt=tex('water',128,128,(g,w,h)=>{g.fillStyle='#2a4ac8';g.fillRect(0,0,w,h);for(let i=0;i<70;i++){g.strokeStyle=`rgba(${R(120,200)|0},${R(200,255)|0},255,.5)`;g.lineWidth=R(1,3);g.beginPath();const x=R(0,w),y=R(0,h);g.moveTo(x,y);g.quadraticCurveTo(x+10,y-4,x+R(14,30),y);g.stroke();}});
  wt.repeat.set(1,1);const wm=new THREE.MeshLambertMaterial({map:wt,color:0x8ab8ff,emissive:0x0a1a5a,transparent:true,opacity:.82,side:THREE.DoubleSide,depthWrite:false});WORLD.waterMat=wm;
  const pos=[],uv=[],idx=[];let n=0;for(let x=-1490;x<=1490;x+=6){const z=riverZ(x);const wl=rivLevel(x);pos.push(x,wl,z-17,x,wl,z+17);uv.push(x/24,0,x/24,2);if(n>0)idx.push(2*n-2,2*n-1,2*n,2*n-1,2*n+1,2*n);n++;}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
  const river=new THREE.Mesh(g,wm);river.renderOrder=1;world.add(river);
  if(!LAKE_L)lakeLevels();for(let i=0;i<LAKES.length;i++){const[a,b,r]=LAKES[i],l=P(G.circ,wm,world,a,LAKE_L[i],b,r*.92);l.rotation.x=-PI/2;l.renderOrder=1;}
  const wd=M('wood',()=>lam({color:0x6a4020}));for(const[bx]of BRIDGES){const zr=riverZ(bx);P(G.box,wd,world,bx,.4,zr,11,.4,56);for(const s of[-1,1]){P(G.box,wd,world,bx+s*5.3,1.4,zr,.25,.25,56);for(let k=-27;k<=27;k+=4.5)P(G.box,wd,world,bx+s*5.3,.9,zr+k,.3,1.2,.3);}
    for(const s of[-1,1]){P(G.cyl,wd,world,bx+s*5.3,2.2,zr-28,.35,4.4,.35);P(G.cyl,wd,world,bx+s*5.3,2.2,zr+28,.35,4.4,.35);}}}

/* Mitwanderndes Gras: dichter Teppich rund um Fennick, gefärbt nach Region */
let grass=null,grassC={x:1e9,z:1e9};const GN=14000;
function buildGrass(){grass=new THREE.InstancedMesh(new THREE.ConeGeometry(.22,1,4),windMat({color:0xffffff},.32),GN);grass.frustumCulled=false;const c=new THREE.Color();for(let i=0;i<GN;i++)grass.setColorAt(i,c.setRGB(1,1,1));world.add(grass);grassC={x:1e9,z:1e9};}
function scatterGrass(cx,cz){const o=new THREE.Object3D(),c=new THREE.Color();let i=0;
  for(let t=0;t<GN*1.6&&i<GN;t++){const a=R(0,TAU),r=Math.sqrt(Math.random())*80,x=cx+Math.sin(a)*r,z=cz+Math.cos(a)*r;const y=H(x,z);
    if(!isFinite(y)||isWater(x,z)||cityBlocked(x,z)||nearRoad(x,z,-.5)||(Math.abs(x)<266&&z>1192&&z<1442))continue;const w=regionW(x,z);let hh=0,s=0,l=0;REG.forEach((rg,k)=>{hh+=rg.gr[0]*w[k];s+=rg.gr[1]*w[k];l+=rg.gr[2]*w[k];});
    const hgt=R(.5,1.3)*(w[5]>.5?.7:1);o.position.set(x,y+hgt*.45,z);o.rotation.set(R(-.15,.15),R(0,6),R(-.15,.15));o.scale.set(R(.8,1.3),hgt,R(.8,1.3));o.updateMatrix();grass.setMatrixAt(i,o.matrix);
    grass.setColorAt(i,c.setHSL(hh+R(-.03,.03),Math.min(1,s+.15),Math.min(.75,l+R(.02,.16))));i++;}
  for(;i<GN;i++){o.position.set(0,-99,0);o.scale.set(0,0,0);o.updateMatrix();grass.setMatrixAt(i,o.matrix);}
  grass.instanceMatrix.needsUpdate=true;grass.instanceColor.needsUpdate=true;grassC={x:cx,z:cz};}

/* Statische Vegetation über die ganze Welt */
function buildNature(){buildWater();buildGrass();const A={};const add=(k,a,c)=>{(A[k]=A[k]||{m:[],c:[]}).m.push(a);A[k].c.push(c===undefined?0xffffff:c);};const col=new THREE.Color();
  const hsl=(h,s,l)=>col.setHSL(h,s,l).getHex();
  for(let i=0;i<80000;i++){const x=R(-1435,1435),z=R(-1435,1435);if(excl(x,z,2.5))continue;const y=H(x,z),b=domReg(x,z),fd=forestD(x,z),r=Math.random(),s=R(.8,1.5);
    if(b===0||b===2||b===3){
      if(fd>.55&&r<.7||(b===2||b===3)&&r<.25){add('conT',[x,y+1.6*s,z,.35*s,3.2*s,.35*s]);for(let k=0;k<3;k++)add('conC',[x,y+(3.4+k*2.1)*s,z,(3-k*.75)*s,3.4*s,(3-k*.75)*s,R(0,6)],hsl(R(.36,.42),R(.35,.55),R(.16,.26)));}
      else if(r<.16){add('decT',[x,y+2*s,z,.4*s,4*s,.4*s]);const hue=Math.random()<.18?[.92,.07,.5][Math.random()*3|0]:R(.22,.32);for(let k=0;k<3;k++)add('decC',[x+R(-1.2,1.2)*s,y+(4.8+R(0,1.6))*s,z+R(-1.2,1.2)*s,R(1.6,2.3)*s,R(1.4,2)*s,R(1.6,2.3)*s,R(0,6)],hsl(hue,.55,R(.3,.45)));}
      else if(r<.42)add('bush',[x,y+.4*s,z,R(.9,1.6)*s,R(.6,1)*s,R(.9,1.6)*s,R(0,6)],hsl(R(.24,.34),.5,R(.22,.36)));
      else if(r<.5)add('rockS',[x,y+.1,z,R(.4,1.1),R(.3,.7),R(.4,1.1),R(0,6),R(0,1)]);
      else if(r<.53)add('log',[x,y+.35,z,.35,R(3,5),.35,R(0,6),0,PI/2]);
      else if(r<.57)add('stump',[x,y+.4,z,.45,.8,.45,R(0,6)]);
      else if(r<.75)for(let k=0;k<3;k++)add('fern',[x+R(-.8,.8),y+.35,z+R(-.8,.8),R(.7,1.1),.5,R(.7,1.1),R(0,6),R(-.3,.3),R(-.3,.3)],hsl(R(.25,.33),.6,R(.25,.38)));
      else if(b===2&&r<.82)add('crys',[x,y+1,z,R(.4,.8),R(1.5,3),R(.4,.8),R(0,6),R(-.3,.3)],hsl(R(.5,.85),.9,.6));
      else if(b===3&&r<.85)add('crys',[x,y+1,z,R(.4,.8),R(1.5,3),R(.4,.8),R(0,6),R(-.3,.3)],hsl(R(.8,.95),.9,.65));}
    else if(b===1){
      if(r<.3){add('mStem',[x,y+.4*s,z,.15*s,.8*s,.15*s]);add('mCap',[x,y+.8*s,z,.55*s,.4*s,.55*s],hsl([.0,.75,.5,.6][Math.random()*4|0],.8,.5));}
      else if(r<.55)for(let k=0;k<3;k++)add('fern',[x+R(-.8,.8),y+.35,z+R(-.8,.8),R(.8,1.3),.6,R(.8,1.3),R(0,6),R(-.3,.3),R(-.3,.3)],hsl(R(.62,.72),.5,R(.25,.38)));
      else if(r<.68&&fd>0){add('conT',[x,y+1.6*s,z,.35*s,3.2*s,.35*s]);for(let k=0;k<3;k++)add('conC',[x,y+(3.4+k*2.1)*s,z,(3-k*.75)*s,3.4*s,(3-k*.75)*s,R(0,6)],hsl(R(.6,.7),.35,R(.14,.22)));}
      else if(r<.78)add('bush',[x,y+.4*s,z,R(.9,1.5)*s,R(.6,1)*s,R(.9,1.5)*s,R(0,6)],hsl(R(.66,.78),.5,R(.25,.38)));
      else if(r<.84)add('rockS',[x,y+.1,z,R(.4,1),R(.3,.6),R(.4,1),R(0,6),R(0,1)]);}
    else if(b===4){
      if(r<.45)for(let k=0;k<6;k++)add('reed',[x+R(-1.2,1.2),y+1,z+R(-1.2,1.2),.06,R(1.6,2.8),.06,0,R(-.15,.15),R(-.15,.15)],hsl(R(.15,.22),.5,R(.25,.35)));
      else if(r<.6){add('deadT',[x,y+2*s,z,.3*s,4*s,.3*s,0,R(-.1,.1)]);for(let k=0;k<2;k++)add('deadB',[x,y+(2.8+k)*s,z,.12*s,2.4*s,.12*s,R(0,6),R(-1.1,1.1),R(-1.1,1.1)]);}
      else if(r<.75)add('bush',[x,y+.3,z,R(.8,1.3),R(.4,.7),R(.8,1.3),R(0,6)],hsl(R(.2,.28),.55,R(.18,.28)));
      else if(r<.82)add('stump',[x,y+.4,z,.45,.8,.45,R(0,6)]);}
    else if(b===5){
      if(r<.28){add('deadT',[x,y+2.2*s,z,.32*s,4.4*s,.32*s,0,R(-.12,.12)]);for(let k=0;k<3;k++)add('deadB',[x,y+(2.6+k*.9)*s,z,.12*s,2.6*s,.12*s,R(0,6),R(-1.2,1.2),R(-1.2,1.2)]);}
      else if(r<.55)for(let k=0;k<3;k++)add('thorn',[x+R(-.7,.7),y+.7,z+R(-.7,.7),.14,R(1.2,2.2),.14,R(0,6),R(-.5,.5),R(-.5,.5)],hsl(R(0,.03),.5,R(.1,.2)));
      else if(r<.65)add('stump',[x,y+.4,z,.5,.8,.5,R(0,6)],0x2a1a14);
      else if(r<.72)add('bone',[x,y+.15,z,.12,.12,R(.5,.9),R(0,6)]);
      else if(r<.8)add('rockS',[x,y+.1,z,R(.5,1.3),R(.3,.8),R(.5,1.3),R(0,6),R(0,1)],0x5a4a50);}
    else if(b===6){
      if(r<.34){add('conT',[x,y+1.6*s,z,.35*s,3.2*s,.35*s]);for(let k=0;k<3;k++)add('conC',[x,y+(3.4+k*2.1)*s,z,(3-k*.75)*s,3.4*s,(3-k*.75)*s,R(0,6)],hsl(R(.52,.6),R(.1,.25),R(.72,.9)));}
      else if(r<.46)add('crys',[x,y+1,z,R(.5,1),R(2,4.5),R(.5,1),R(0,6),R(-.3,.3)],hsl(R(.5,.6),.7,.78));
      else if(r<.62)add('rockS',[x,y+.1,z,R(.6,1.6),R(.4,.9),R(.6,1.6),R(0,6),R(0,1)],0xc8d4e8);
      else if(r<.72)add('bush',[x,y+.3,z,R(.8,1.3),R(.4,.7),R(.8,1.3),R(0,6)],hsl(.58,.2,.82));}}
  if(!LAKE_L)lakeLevels();for(let li=0;li<LAKES.length;li++){const[a,b,rr]=LAKES[li],wy=LAKE_L[li]+.05;for(let k=0;k<rr*.8;k++){const an=R(0,TAU),d=rr*R(.82,.98),x=a+Math.sin(an)*d,z=b+Math.cos(an)*d;for(let j=0;j<5;j++)add('reed',[x+R(-1,1),H(x,z)+1,z+R(-1,1),.06,R(1.6,2.6),.06,0,R(-.15,.15),R(-.15,.15)],hsl(.2,.45,.3));
    for(let j=0;j<3;j++){const a2=R(0,TAU),d2=rr*R(.3,.75);add('lily',[a+Math.sin(a2)*d2,wy,b+Math.cos(a2)*d2,R(.6,1.1),1,R(.6,1.1),R(0,6)],hsl(.3,.5,.35));}}}
  for(let x=-1430;x<=1430;x+=6){if(onBridge(x)||Math.abs(x)<14||Math.random()<.4)continue;const z=riverZ(x);if(Math.hypot(x,z)<300)continue;for(const s of[-1,1]){const zz=z+s*R(15.5,19);for(let j=0;j<3;j++)add('reed',[x+R(-1,1),H(x,zz)+1,zz,.06,R(1.4,2.4),.06,0,R(-.15,.15),R(-.15,.15)],hsl(.18,.45,.3));}}
  const bark=M('bark',()=>lam({map:T.bark(1,2)}));
  const mats={conT:bark,conC:windMat({color:0xffffff},.04),decT:bark,decC:windMat({map:T.bush(1),color:0xffffff},.07),bush:windMat({color:0xffffff},.05),rockS:M('rock',()=>lam({map:T.stone(1),color:0x9a90a8})),
    log:bark,stump:M('stumpM',()=>lam({map:T.bark(1,1),color:0xffffff})),fern:windMat({color:0xffffff},.15),crys:M('crysM',()=>new THREE.MeshBasicMaterial({color:0xffffff})),mStem:M('stem',()=>lam({color:0xc8b898})),
    mCap:M('capI',()=>lam({map:T.mush(1,1),color:0xffffff,emissive:0x1a0a30})),reed:windMat({color:0xffffff},.3),deadT:M('deadM',()=>lam({map:T.bark(1,2),color:0x6a5a5a})),deadB:M('deadM',()=>0),
    thorn:M('thornI',()=>lam({color:0xffffff})),bone:M('boneM',()=>lam({color:0xe8e0d0})),lily:M('lilyM',()=>lam({color:0xffffff,side:THREE.DoubleSide}))};
  const geos={conT:G.cyl,conC:G.cone,decT:G.tap,decC:G.sph,bush:G.sph,rockS:G.dode,log:G.cyl,stump:G.tap,fern:G.cone4,crys:G.oct,mStem:G.cyl,mCap:G.cap,reed:G.cyl,deadT:G.tap,deadB:G.cone6,thorn:G.cone6,bone:G.sph,lily:G.circ};
  for(const k in A){const a=A[k];if(k==='lily')a.m.forEach(e=>{e[7]=-PI/2;});inst(geos[k],mats[k],a.m,a.c);if(k==='conT'||k==='decT'||k==='deadT')a.m.forEach(e=>props.push({x:e[0],z:e[2],r:e[3]*1.4}));}
  points(22000,()=>{let x,z;do{x=R(-1400,1400);z=R(-750,1400);}while(excl(x,z,1));return[x,H(x,z)+.35,z];},0xffe060,.9);
  points(13000,()=>{let x,z;do{x=R(-1400,1400);z=R(-750,750);}while(excl(x,z,1));return[x,H(x,z)+.35,z];},0xff70c0,.9);
  points(11000,()=>{let x,z;do{x=R(-1400,1400);z=R(-750,750);}while(excl(x,z,1));return[x,H(x,z)+.35,z];},0xa0b0ff,.8);
  WORLD.ff=points(2400,()=>{const c=[[-825,-175,440],[900,75,350],[0,-900,300],[-1000,750,180],[-140,140,32],[620,640,120]][Math.random()*6|0];let x,z,t=0;do{const a=R(0,TAU),r=R(0,c[2]);x=c[0]+Math.sin(a)*r;z=c[1]+Math.cos(a)*r;t++;}while(!isFinite(H(x,z))&&t<20);return[x,(isFinite(H(x,z))?H(x,z):0)+R(.8,3.5),z];},0xd8ff60,.7);
  WORLD.ffBase=Float32Array.from(WORLD.ff.geometry.attributes.position.array);
  buildLife();}

/* ================= ORTE, TIERE, ATMOSPHÄRE ================= */
const wdM=()=>M('wood',()=>lam({color:0x6a4020})),stM=()=>M('fst',()=>lam({map:T.stone(2,1)}));
function grp(x,z,ry=0){const g=new THREE.Group();g.position.set(x,H(x,z),z);g.rotation.y=ry;world.add(g);return g;}
function field(cx,cz,w,d){reserve(cx,cz,Math.hypot(w,d)/2+2);const st=[],cs=[],c=new THREE.Color();
  for(let i=0;i<1600;i++){const x=cx+R(-w/2,w/2),z=cz+R(-d/2,d/2);st.push([x,H(x,z)+.7,z,.14,R(1.2,1.8),.14,R(0,6)]);cs.push(c.setHSL(R(.1,.14),.8,R(.45,.62)).getHex());}
  inst(G.cone4,windMat({color:0xffffff},.4),st,cs);const posts=[],rails=[];
  const side=(ax,az,bx,bz)=>{const len=Math.hypot(bx-ax,bz-az),n=Math.ceil(len/3);for(let i=0;i<=n;i++){const x=ax+(bx-ax)*i/n,z=az+(bz-az)*i/n;posts.push([x,H(x,z)+.6,z,.15,1.2,.15]);
    if(i<n){const x2=ax+(bx-ax)*(i+.5)/n,z2=az+(bz-az)*(i+.5)/n,ry=Math.atan2(bx-ax,bz-az);for(const yy of[.5,.95])rails.push([x2,H(x2,z2)+yy,z2,.08,.08,len/n,ry]);}}};
  const x0=cx-w/2-1,x1=cx+w/2+1,z0=cz-d/2-1,z1=cz+d/2+1;side(x0,z0,x1,z0);side(x1,z0,x1,z1);side(x1,z1,x0,z1);side(x0,z1,x0,z0+4);
  inst(G.box,wdM(),posts);inst(G.box,wdM(),rails);}
function haystack(x,z){P(G.sph,M('hay',()=>lam({color:0xe8c050})),world,x,H(x,z)+.9,z,1.6,1.3,1.6);props.push({x,z,r:1.5});}
function scarecrow(x,z){const g=grp(x,z,R(0,6));P(G.cyl,wdM(),g,0,1.5,0,.08,3,.08);P(G.box,wdM(),g,0,2.2,0,2.4,.1,.1);P(G.box,M('rag',()=>lam({color:0x7a3a5a})),g,0,2,0,.9,1.1,.3);
  P(G.sph,M('sack',()=>lam({color:0xd8c090})),g,0,3.1,0,.4);P(G.cone,M('khat',()=>lam({color:0x2a2a9a})),g,0,3.8,0,.5,1.2,.5);P(G.sph,basic(0x000000),g,-.13,3.15,.36,.06);P(G.sph,basic(0x000000),g,.13,3.15,.36,.06);}
function wagon(x,z,ry){const g=grp(x,z,ry);P(G.box,wdM(),g,0,1.1,0,1.8,.6,3.2);for(const sx of[-1,1])for(const sz of[-1,1]){const w=P(G.torus,M('wheel',()=>lam({color:0x3a2010})),g,sx*1,.65,sz*1.1,.6,.6,.6);w.rotation.y=PI/2;}
  P(G.sph,M('hay',()=>lam({color:0xe8c050})),g,0,1.6,0,.8,.5,1.3);props.push({x,z,r:1.8});}
function windmill(x,z){const g=grp(x,z,PI*.25);reserve(x,z,7);P(G.cone6,stM(),g,0,6,0,3.4,12,3.4);P(G.cone4,M('crd',()=>lam({color:0xd82a2a,emissive:0x300000})),g,0,13,0,2.6,3,2.6);
  const bl=new THREE.Group();bl.position.set(0,11,2.2);g.add(bl);P(G.sph,wdM(),bl,0,0,0,.4);for(let i=0;i<4;i++){const a=new THREE.Group();a.rotation.z=i*PI/2;bl.add(a);P(G.box,wdM(),a,0,3.4,0,.2,6.8,.15);P(G.box,M('sail',()=>lam({color:0xf0e8d8,side:THREE.DoubleSide})),a,.55,4,0,1,5,.05);}
  WORLD.mill=bl;props.push({x,z,r:3.6});}
function farm(x,z,ry,mill,nm,lines){reserve(x,z,10);crookedHouse(x,z,ry,{wall:'wallA',roof:'roofRed'});const b=grp(x+12,z+3,ry);P(G.box,M('barn',()=>lam({color:0x9a2a1a})),b,0,3,0,8,6,6);
  const rf=P(G.cone4,M('crd',()=>lam({color:0xd82a2a,emissive:0x300000})),b,0,7.5,0,6.2,3,5);rf.rotation.y=PI/4;P(G.plane,M('door',()=>lam({color:0x3a1a0a})),b,0,2,3.02,3,4);props.push({x:x+12,z:z+3,r:5});
  field(x-4,z+20,26,14);for(let i=0;i<4;i++)haystack(x+18+R(-3,3),z+14+i*3);scarecrow(x-4,z+20);wagon(x+6,z-8,R(0,3));if(mill)windmill(x-18,z-6);
  const f=namedVillager(x+4,z+10,40,1.2,v=>P(G.cone,M('strawhat',()=>lam({color:0xe8c050})),v,0,1.95,0,.6,.35,.6));npc(nm.id,nm.n,f,()=>dialog(lines.map(l=>[nm.n,l])));}
function ruins(x,z){reserve(x,z,17);const s=stM();for(let i=0;i<10;i++){const a=i/10*TAU,r=11,h=R(1.5,7);const px=x+Math.sin(a)*r,pz=z+Math.cos(a)*r;P(G.cyl,s,world,px,H(px,pz)+h/2,pz,.9,h,.9);props.push({x:px,z:pz,r:1});
    if(h>4&&Math.random()<.6)P(G.sph,M('ivy',()=>lam({color:0x2a7a2a})),world,px,H(px,pz)+h*.6,pz+.6,.7,1.4,.5);}
  for(let i=0;i<5;i++){const px=x+R(-8,8),pz=z+R(-8,8);const p=P(G.cyl,s,world,px,H(px,pz)+.8,pz,.8,R(2,4),.8);p.rotation.set(0,R(0,6),PI/2);}
  const ar=grp(x,z-11);P(G.box,s,ar,-2.5,3,0,1.4,6,1.4);P(G.box,s,ar,2.5,3,0,1.4,6,1.4);P(G.box,s,ar,0,6.5,0,6.4,1.2,1.6);P(G.box,M('wallM',()=>lam({map:T.dark(8,2)})),world,x+9,H(x+9,z+6)+1.5,z+6,6,3,1);}
function stoneCircle(x,z){reserve(x,z,14);const s=M('gst',()=>lam({map:T.stone(1),color:0x8a8090}));for(let i=0;i<9;i++){const a=i/9*TAU,px=x+Math.sin(a)*9,pz=z+Math.cos(a)*9;const m=P(G.box,s,world,px,H(px,pz)+3,pz,1.6,6,1);m.rotation.y=a;props.push({x:px,z:pz,r:1.1});
    if(i%3===0){const b=P(G.box,s,world,x+Math.sin(a+.35)*9,H(px,pz)+6.4,z+Math.cos(a+.35)*9,4,.9,1.1);b.rotation.y=a+PI/2;}}
  P(G.cyl,s,world,x,H(x,z)+.5,z,2,1,2);const gl=glow(0xc070ff,6);gl.position.set(x,H(x,z)+2,z);world.add(gl);flick.push(gl);props.push({x,z,r:2.2});}
function watchtower(x,z){reserve(x,z,8);const g=grp(x,z);for(const sx of[-1,1])for(const sz of[-1,1])P(G.cyl,wdM(),g,sx*1.8,5,sz*1.8,.22,10,.22);P(G.box,wdM(),g,0,9,0,4.6,.4,4.6);
  for(const s of[-1,1]){P(G.box,wdM(),g,s*2.2,10,0,.15,1,4.6);P(G.box,wdM(),g,0,10,s*2.2,4.6,1,.15);}const rf=P(G.cone4,M('roofT',()=>lam({map:T.roofTeal(2)})),g,0,12.6,0,3.6,3,3.6);rf.rotation.y=PI/4;
  for(const s of[-.4,.4])P(G.cyl,wdM(),g,s,4.5,2.6,.06,9,.06);for(let y=.6;y<9;y+=.9)P(G.box,wdM(),g,0,y,2.6,.9,.08,.08);props.push({x,z,r:2.6});
  const gl=glow(0xffb040,3);gl.position.set(0,10.5,0);g.add(gl);flick.push(gl);}
function camp(x,z){reserve(x,z,13);const hides=[0x8a5a3a,0x6a3a2a,0x9a7a4a,0x5a4a3a];for(let i=0;i<4;i++){const a=i/4*TAU+.4,px=x+Math.sin(a)*7,pz=z+Math.cos(a)*7;const t=P(G.cone4,M('hide'+i,()=>lam({color:hides[i]})),world,px,H(px,pz)+1.6,pz,2.4,3.4,2.4);t.rotation.y=a;props.push({x:px,z:pz,r:2});}
  const f=grp(x,z);for(let i=0;i<3;i++){const l=P(G.cyl,wdM(),f,0,.25,0,.18,2,.18);l.rotation.set(PI/2,i*PI/3,0);}P(G.cone,M('flm',()=>lam({map:T.flame(1),emissive:0xff4000})),f,0,.9,0,.5,1.4,.5);
  const gl=glow(0xff6020,5);gl.position.y=1.2;f.add(gl);flick.push(gl);for(let k=0;k<3;k++){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0x8a8a8a,transparent:true,depthWrite:false}));world.add(m);smoke.push({m,x,y:H(x,z)+2,z,o:k/3});}
  const tp=grp(x+4,z-3);P(G.cyl,wdM(),tp,0,2.5,0,.3,5,.3);P(G.sph,M('skull',()=>lam({color:0xd8d0ff})),tp,0,5.3,0,.5);P(G.box,M('rag',()=>lam({color:0x7a3a5a})),tp,0,4,.3,1.2,.6,.1);}
function chapel(x,z){reserve(x,z,12);const g=grp(x,z,R(0,6));const dk=M('dk',()=>lam({map:T.dark(1,4)}));P(G.box,dk,g,0,3.5,0,6,7,9);const rf=P(G.cone4,M('spire',()=>lam({color:0x2a0a14})),g,0,9.5,0,5,5,7);rf.rotation.y=PI/4;
  P(G.cyl,dk,g,0,9,-4,1.3,18,1.3);P(G.cone6,M('spire',()=>0),g,0,20,-4,1.7,5,1.7);for(const s of[-1,1])P(G.plane,basic(0xff3a20),g,s*3.02,4,0,1,2.4).rotation.y=s*PI/2;P(G.plane,basic(0xffa040),g,0,2,4.52,1.6,3);
  props.push({x,z,r:5.5});for(let i=0;i<8;i++)grave(x+R(-12,12),z+R(-12,12));}
function shrine(x,z){const g=grp(x,z,R(0,6));const s=stM();P(G.box,s,g,0,.9,0,1.4,1.8,1.4);P(G.sph,M('fsun',()=>lam({color:0xff8a2a,emissive:0x802000})),g,0,2.3,0,.6);
  for(let i=0;i<3;i++){P(G.cyl,basic(0xf0e0c0),g,-.5+i*.5,1.95,.55,.06,.3,.06);const c=glow(0xffb040,.7);c.position.set(-.5+i*.5,2.2,.55);g.add(c);}props.push({x,z,r:1});let cd=0;
  inter.push({x,z,r:3,label:'Am Sonnenschrein beten',fn:()=>{if(time<cd){toast('Der Schrein glimmt noch. Komm später wieder.');return;}if(player.hp>=player.maxHp){toast('Du fühlst dich schon kräftig.');return;}cd=time+60;player.hp=player.maxHp;flash('#ffd080',.4);beep(660,.4,'sine',.06);toast('Die Sonne wärmt dich. Herzen voll.');updHUD();}});}
function hamlet(cx,cz,name,id,nm,lines){reserve(cx,cz,40);const y=H(cx,cz);P(G.circ,M('plaza',()=>lam({map:T.cobble(8,8)})),world,cx,y+.08,cz,11).rotation.x=-PI/2;
  const st=stM();P(G.cyl,st,world,cx,y+.5,cz,1.3,1,1.3);P(G.circ,basic(0x2a4ac8),world,cx,y+1.02,cz,1.1).rotation.x=-PI/2;for(const s of[-1,1])P(G.cyl,wdM(),world,cx+s*1.2,y+1.6,cz,.09,2.2,.09);P(G.cone4,M('crd',()=>lam({color:0xd82a2a,emissive:0x300000})),world,cx,y+3,cz,1.7,1.1,1.7).rotation.y=PI/4;props.push({x:cx,z:cz,r:1.5});
  const n=8+(Math.random()*4|0);for(let i=0;i<n;i++){const a=i/n*TAU+R(-.12,.12),r=R(17,30);const x=cx+Math.sin(a)*r,z=cz+Math.cos(a)*r;crookedHouse(x,z,Math.atan2(cx-x,cz-z),{noSmoke:Math.random()<.5});}
  lampPost(cx+7,cz+6);lampPost(cx-7,cz-6);sign(cx+13,cz-4,PI/2,name);
  npc(id,nm,namedVillager(cx+4.5,cz+3,(Math.random()*360)|0,1.15),()=>dialog(lines.map(l=>[nm,l])));
  for(let i=0;i<4;i++){const a=R(0,TAU),r=R(5,12);const v=villager(cx+Math.sin(a)*r,cz+Math.cos(a)*r,(Math.random()*360)|0);v.position.y=H(v.position.x,v.position.z);v.rotation.y=R(0,6);
    inter.push({obj:v,r:2.5,label:'Plaudern',fn:()=>dialog(say(name+'er',pick(['Wir sind nur ein kleines Dorf. Aber unsere Häuser sind genauso schief wie die in der Stadt.','Nach Butterbühl? Immer der Straße nach. Oder fliegen, wenn du einen Besen hast.','Nachts hören wir die Kobolde lachen. Wir lachen zurück. Das verwirrt sie.','Der Brunnen hier schmeckt nach Pfefferminz, seit die Sonne schläft.'])))});}
  chestAt(cx-9,cz+10);}
function buildPOI(){[[-825,-175,40],[900,75,90],[1025,0,45],[-150,750,12],[290,1060,10],[30,-750,90],[-1110,-320,22],[-925,-75,8],[-675,-275,8],[-1000,-375,8],[-560,-220,8],[0,-1290,60]].forEach(a=>reserve(...a));
  farm(310,-310,-PI/2,true,{id:'hinnerk',n:'Bauer Hinnerk'},['Die Krähen fressen nur das schiefe Korn. Das gerade lassen sie stehen. Komische Viecher.','Seit die Sonne schläft, wächst der Weizen nachts. Und er summt. Ich sag das keinem außer dir.','Die Mühle dreht sich auch ohne Wind. Ich hab aufgehört zu fragen.']);
  farm(-410,130,PI/2,false,{id:'greta',n:'Bäuerin Greta'},['Hirsche im Weizen, Kobolde im Stall, und mein Mann redet mit der Vogelscheuche.','Wenn du einen Schrein am Weg siehst, bete kurz. Die alte Sonne hört zu, auch im Schlaf.']);
  farm(480,300,PI,true,{id:'ottokar',n:'Bauer Ottokar'},['Früher war die Stadt zehn Minuten weg. Jetzt ist alles so weit. Die Welt ist gewachsen, sagt meine Frau.','Mein Weizen reicht bis zum Fluss. Wenn du durchläufst, lauf schief. Dann fällt es nicht auf.']);
  farm(-300,-420,0,true,{id:'frieda',n:'Bäuerin Frieda'},['Im Spiegelsee hinter dem Hof sieht man nachts die Sterne doppelt. Und manchmal einen dritten, der nicht da sein sollte.','Die Rußwichte klauen mir die Löffel. Nur die Löffel. Gabeln wollen sie nicht.']);
  farm(720,-260,-PI/2,true,{id:'wolkenhof',n:'Müller Anselm'},['Meine Mühle mahlt Wolken zu Mehl. Das Brot wird sehr luftig.','Im Nordosten, hinter dem Steinkreis, liegen Ruinen. Dort spukt es. Höflich, aber es spukt.']);
  ruins(-350,640);ruins(900,-820);ruins(-760,920);stoneCircle(650,-640);stoneCircle(-900,480);
  watchtower(500,210);watchtower(-300,-300);watchtower(320,820);watchtower(950,420);watchtower(-640,-700);
  camp(-600,560);camp(-1100,1080);camp(620,1020);camp(1150,-320);chapel(230,790);chapel(-820,260);
  hamlet(520,-150,'Krummbach','schulze1','Dorfschulze Egon',['Willkommen in Krummbach! Hier ist der Bach krumm, die Häuser krumm und ich auch, vom vielen Bücken.','Die Kobolde aus dem Osten kommen bis an unsere Zäune. Gerd in der Stadt zahlt Kopfgeld, hab ich gehört.']);
  hamlet(-220,770,'Wackelfurt','schulze2','Fährfrau Mathilde',['Früher hab ich Leute über den Fluss gerudert. Jetzt gibt es die große Brücke im Osten von hier. Undankbare Brücke.','In den Ruinen nördlich von hier singt Fidelius. Jeden Tag dasselbe Lied. Es hat keinen Reim.']);
  hamlet(760,860,'Hinkelhain','schulze3','Hühnerhirtin Kunigunde',['Meine Hühner legen seit Wochen goldene Eier. Na ja, gelbe. Aber sehr gelbe!','Die Ritter aus Aschenmark reiten manchmal bis hierher. Dann verstecken wir die Hühner im Brunnen.']);
  SHRINES.slice(1).forEach(s=>shrine(s[1],s[2]));
  for(const s of ROADS){const[ax,az,bx,bz,hw]=s;const Ls=Math.hypot(bx-ax,bz-az);const n=Math.floor(Ls/80);for(let i=1;i<=n;i++){const t=i/(n+1),x=ax+(bx-ax)*t,z=az+(bz-az)*t;
    if(Math.hypot(x,z)<300||(z<-790&&z>-1012)||(z>1185&&Math.abs(x)<275))continue;const nx=-(bz-az)/Ls,nz=(bx-ax)/Ls,sd=i%2?1:-1;const lx=x+nx*sd*(hw+1.5),lz=z+nz*sd*(hw+1.5);if(isWater(lx,lz))continue;lampPost(lx,lz);props.push({x:lx,z:lz,r:.3});}}
  npc('fidelius','Barde Fidelius',namedVillager(-330,615,300,1.15,v=>P(G.box,wdM(),v,.3,.9,.3,.5,.7,.15)),()=>dialog([['Barde Fidelius','Hör mein Lied! Zorgrimm war einst ein kleiner Drache, der nachts nicht schlafen konnte.'],['Barde Fidelius','Er sah die Sonne träumen und wurde neidisch. Wer nie träumt, klaut eben Träume. Tragisch! Reimt sich nur nicht.'],['Barde Fidelius','In diesen Ruinen stand sein erstes Schloss. Er hat es selbst angezündet, aus Langeweile.']]));
  npc('ilse','Jägerin Ilse',namedVillager(505,216,100,1.2,v=>P(G.cyl,wdM(),v,.4,1.4,0,.03,2,.03)),()=>dialog([['Jägerin Ilse','Pst. Hirsche. Drüben auf der Wiese. Komm ihnen zu nah, und sie sind weg.'],['Jägerin Ilse','Vom Turm aus sehe ich alles: Truhen bei den Ruinen, Kobolde im Lager im Westen, Rauch über Aschenmark.'],['Jägerin Ilse','Der Fluss ist flach genug zum Waten. Aber mit nassen Stiefeln läuft man langsam.']]));
  npc('pilgerin','Pilgerin Aurelia',namedVillager(662,-627,50,1.1,v=>P(G.cone,M('hood',()=>lam({color:0xe0d8f0})),v,0,1.7,-.05,.42,1,.42)),()=>dialog([['Pilgerin Aurelia','Dieser Steinkreis ist der Ort, an dem die Sonne zum ersten Mal aufstand. Auf ihren goldenen Beinen.'],['Pilgerin Aurelia','Sie ging einmal von Norden nach Süden, und wo sie trat, wurde es Tag. Seitdem sitzt sie nur noch. Alte Knie.']]));}

/* Tiere und Himmel */
function deerMesh(stag){const g=new THREE.Group();const fur=M('fur',()=>lam({color:0x8a5a30})),pale=M('furb',()=>lam({color:0xe8d0b0}));
  P(G.sph,fur,g,0,1.45,0,.42,.45,1);P(G.sph,pale,g,0,1.3,-.95,.15);const legs=[];
  for(const[lx,lz]of[[-.22,.6],[.22,.6],[-.22,-.6],[.22,-.6]]){const l=new THREE.Group();l.position.set(lx,1.25,lz);g.add(l);P(G.cyl,fur,l,0,-.62,0,.07,1.25,.07);legs.push(l);}
  const neck=new THREE.Group();neck.position.set(0,1.7,.75);g.add(neck);P(G.cyl,fur,neck,0,.35,.15,.14,.8,.14).rotation.x=.45;P(G.sph,fur,neck,0,.75,.42,.19,.2,.36);
  for(const s of[-1,1]){P(G.cone4,fur,neck,s*.16,.95,.3,.07,.25,.04).rotation.z=-s*.6;if(stag){const a=P(G.cyl,M('ant',()=>lam({color:0xe0d0b0})),neck,s*.18,1.25,.32,.04,.8,.04);a.rotation.z=-s*.5;P(G.cyl,M('ant',()=>0),neck,s*.32,1.35,.42,.03,.4,.03).rotation.x=.8;}}
  world.add(g);return{g,legs,neck};}
function birdMesh(){const g=new THREE.Group();const k=M('crow',()=>lam({color:0x14101c}));P(G.sph,k,g,0,0,0,.18,.14,.4);const wl=new THREE.Group(),wr=new THREE.Group();g.add(wl,wr);
  P(G.box,k,wl,-.45,0,0,.9,.03,.3);P(G.box,k,wr,.45,0,0,.9,.03,.3);world.add(g);return{g,wl,wr};}
function buildLife(){WORLD.deer=[];[[400,-100],[-275,-475],[600,525],[-750,275],[300,-625],[-150,475],[1000,-300],[-500,1000],[800,1150],[-1200,400],[1200,700],[450,-1150]].forEach(([cx,cz])=>{for(let i=0;i<3;i++){const x=cx+R(-8,8),z=cz+R(-8,8);if(!isFinite(H(x,z)))continue;
    const d=deerMesh(i===0);d.g.position.set(x,H(x,z),z);d.g.rotation.y=R(0,6);Object.assign(d,{home:{x:cx,z:cz},tx:x,tz:z,st:'graze',t:R(1,5)});WORLD.deer.push(d);}});
  WORLD.flocks=[[300,-350],[-375,150],[0,900],[-800,-150],[900,100],[500,200],[-300,650],[0,0],[120,-120],[-1000,-1200],[1100,1000],[-1100,1100]].map(([x,z])=>{const f={x,z,y:H(x,z)+R(28,40),sp:R(.25,.45)*(Math.random()<.5?-1:1),a:R(0,6),birds:[]};
    for(let i=0;i<7;i++){const b=birdMesh();Object.assign(b,{o:i*.35+R(0,.2),rr:R(14,24),yy:R(-3,3)});f.birds.push(b);}return f;});
  const ct=tex('cloud',128,64,(g,w,h)=>{for(let i=0;i<14;i++){const x=R(20,108),y=R(22,44),r=R(12,26);const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(255,255,255,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);}});
  WORLD.cloudMat=new THREE.SpriteMaterial({map:ct,transparent:true,depthWrite:false,fog:false,opacity:.75});WORLD.clouds=[];
  for(let i=0;i<90;i++){const s=new THREE.Sprite(WORLD.cloudMat);s.position.set(R(-1650,1650),R(85,140),R(-1650,1650));const k=R(60,130);s.scale.set(k,k*.45,1);s.renderOrder=-1;world.add(s);WORLD.clouds.push(s);}}
const _white=new THREE.Color(1,1,1);
let cullT=0;
function natureTick(dt){WIND.value=time;if(grass&&Math.hypot(player.pos.x-grassC.x,player.pos.z-grassC.z)>20)scatterGrass(player.pos.x,player.pos.z);
  cullT-=dt;if(cullT<0){cullT=.25;const RR=Math.max(cur.ff,200)+CK*.72+30;for(const c of CHUNKS)c.m.visible=Math.hypot(c.x-player.pos.x,c.z-player.pos.z)<RR;}
  if(WORLD.waterMat)WORLD.waterMat.map.offset.set(WORLD.waterMat.map.offset.x+dt*.06,WORLD.waterMat.map.offset.y+dt*.02);if(WORLD.mill)WORLD.mill.rotation.z+=dt*.7;
  if(WORLD.cloudMat){WORLD.cloudMat.color.copy(cur.bot).lerp(_white,.55);for(const c of WORLD.clouds){c.position.x+=dt*3;if(c.position.x>1700)c.position.x=-1700;}}
  for(const d of WORLD.deer||[]){const p=d.g.position;const dp=Math.hypot(player.pos.x-p.x,player.pos.z-p.z);if(dp>170)continue;d.t-=dt;let spd=0;
    if(dp<15&&state==='play'&&d.st!=='flee'){d.st='flee';d.t=3.5;const a=Math.atan2(p.x-player.pos.x,p.z-player.pos.z);d.tx=p.x+Math.sin(a)*40;d.tz=p.z+Math.cos(a)*40;}
    if(d.st==='flee'){spd=12;if(d.t<0){d.st='graze';d.t=R(2,5);}}else if(d.st==='walk'){spd=2.2;if(d.t<0||Math.hypot(d.tx-p.x,d.tz-p.z)<1){d.st='graze';d.t=R(3,8);}}
    else if(d.t<0){d.st='walk';d.t=R(4,9);d.tx=d.home.x+R(-28,28);d.tz=d.home.z+R(-28,28);}
    if(spd){const dx=d.tx-p.x,dz=d.tz-p.z,l=Math.hypot(dx,dz)||1,nx=p.x+dx/l*spd*dt,nz=p.z+dz/l*spd*dt;
      if(isFinite(H(nx,nz))&&!isWater(nx,nz)&&Math.hypot(nx,nz)>300&&!(Math.abs(nx)<280&&nz>1185)){p.x=nx;p.z=nz;}else{d.tx=d.home.x;d.tz=d.home.z;d.st='walk';}d.g.rotation.y=Math.atan2(dx,dz);}
    p.y=H(p.x,p.z);const sw=spd?Math.sin(time*spd*1.5)*.7:0;d.legs.forEach((l,i)=>l.rotation.x=(i===0||i===3)?sw:-sw);
    d.neck.rotation.x+=((d.st==='graze'?1.1:0)-d.neck.rotation.x)*Math.min(1,dt*3);}
  for(const f of WORLD.flocks||[]){if(Math.hypot(player.pos.x-f.x,player.pos.z-f.z)>230)continue;f.a+=dt*f.sp;
    for(const b of f.birds){const a=f.a+b.o;b.g.position.set(f.x+Math.sin(a)*b.rr,f.y+b.yy+Math.sin(time*1.3+b.o*3)*1.5,f.z+Math.cos(a)*b.rr);b.g.rotation.y=Math.atan2(Math.cos(a),-Math.sin(a))*(f.sp>0?1:-1)+(f.sp>0?0:PI);
      const fl=Math.sin(time*9+b.o*5)*.6;b.wl.rotation.z=fl;b.wr.rotation.z=-fl;}}
  if(WORLD.ff){const a=WORLD.ff.geometry.attributes.position,bs=WORLD.ffBase;for(let i=0;i<a.count;i++){a.array[i*3]=bs[i*3]+Math.sin(time*.6+i)*.9;a.array[i*3+1]=bs[i*3+1]+Math.sin(time*1.2+i*2.1)*.5;a.array[i*3+2]=bs[i*3+2]+Math.cos(time*.5+i*1.3)*.9;}a.needsUpdate=true;}}

