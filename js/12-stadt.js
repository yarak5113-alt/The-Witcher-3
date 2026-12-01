/* Der Fluch der Sonnenfratze — 12-stadt.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ================= DIE GROSSE STADT SCHIEFSTADT ================= */
let COCC=null,STREETS=[],MAPH=[];const CO=300,CN=600;
function cityBlocked(x,z){if(x*x+z*z>277*277)return false;if(!COCC)return true;const i=Math.floor(x)+CO,j=Math.floor(z)+CO;if(i<0||j<0||i>=CN||j>=CN)return true;return COCC[j*CN+i]===1;}
const WALLK=['wallA','wallB','wallC','wallD'],ROOFK=['roofTeal','roofRed','roofPurple'];
/* Ein schiefes Stadthaus aus Instanz-Teilen */
function cityHouse(x,z,ry,o){const gy=H(x,z),gm=bgroup(x,gy-.3,z,0,ry,R(-.07,.07));const wk=o.wall||WALLK[Math.random()*4|0],rk=o.roof||ROOFK[Math.random()*3|0];
  const wall=M('w'+wk,()=>lam({map:T[wk]()})),roof=M('r'+rk,()=>lam({map:T[rk](3)})),win=basic(0xffd24a),w=o.w,d=o.d,h0=o.h;let h=h0;
  bpart('hw'+wk,G.box,wall,gm,0,h/2,0,w,h,d);
  for(const sx of[-1,1])bpart('hwin',G.plane,win,gm,sx*w*.27,h0*.62,d/2+.03,1,1.3,1);
  bpart('hdoor',G.plane,M('door',()=>lam({color:0x3a1a0a})),gm,0,1.2,d/2+.03,1.3,2.4,1);
  for(let i=0;i<(o.floors||0);i++){const k=1.07+.03*i,oz=.25*(i%2?-1:1);bpart('hw'+wk,G.box,wall,gm,0,h+1.4,oz,w*k,2.8,d*k,0,0,R(-.08,.08));
    for(const sx of[-1,1])bpart('hwin',G.plane,win,gm,sx*w*.27,h+1.4,oz+d*k/2+.03,.9,1.1,1);h+=2.8;}
  const rh=R(3.5,6.5),rs=Math.max(w,d)*.8;bpart('hr'+rk,G.cone4,roof,gm,0,h+rh/2,0,rs,rh,rs,0,PI/4,R(-.1,.1));
  bpart('hch',G.box,M('chim',()=>lam({map:T.stone(1,2)})),gm,w*.28,h+rh*.55,d*.1,.9,rh*.8,.9);
  props.push(o.pr?{x,z,r:o.pr,h:h+rh*.55}:{x,z,r:Math.hypot(w,d)/2,bw:w,bd:d,ry,h:h+rh*.55});MAPH.push([x,z,(w+d)/4]);
  return{top:new THREE.Vector3(w*.28,h+rh*.95,d*.1).applyMatrix4(gm)};}
function roofRect(par,mat,x,y,z,w,h,d){const o=new THREE.Group();o.position.set(x,y,z);o.scale.set(w*.78,h,d*.78);par.add(o);const m=P(G.cone4,mat,o,0,0,0,1,1,1);m.rotation.y=PI/4;return o;}
function chimSmoke(p){for(let k=0;k<3;k++){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xd8d0ff,transparent:true,depthWrite:false}));world.add(m);smoke.push({m,x:p.x,y:p.y,z:p.z,o:k/3});}}
function buildVillage(){
  const occ=COCC=new Uint8Array(CN*CN);STREETS=[];MAPH=[];
  const inb=(x,z)=>x+CO>=0&&z+CO>=0&&x+CO<CN&&z+CO<CN,id=(x,z)=>(z+CO)*CN+(x+CO);
  const free=(x0,z0,x1,z1)=>{for(let z=Math.floor(z0);z<Math.ceil(z1);z++)for(let x=Math.floor(x0);x<Math.ceil(x1);x++)if(!inb(x,z)||occ[id(x,z)])return false;return true;};
  const mark=(x0,z0,x1,z1,v=1)=>{for(let z=Math.floor(z0);z<Math.ceil(z1);z++)for(let x=Math.floor(x0);x<Math.ceil(x1);x++)if(inb(x,z)&&(v===1||!occ[id(x,z)]))occ[id(x,z)]=v;};
  const markSeg=(ax,az,bx,bz,hw)=>{const L=Math.hypot(bx-ax,bz-az),n=Math.max(1,Math.ceil(L/.8));for(let i=0;i<=n;i++){const x=ax+(bx-ax)*i/n,z=az+(bz-az)*i/n;mark(x-hw,z-hw,x+hw,z+hw);}};
  const markCirc=(cx,cz,r,v=1)=>{for(let z=Math.floor(cz-r);z<=cz+r;z++)for(let x=Math.floor(cx-r);x<=cx+r;x++)if(Math.hypot(x+.5-cx,z+.5-cz)<r)mark(x,z,x+1,z+1,v);};
  const stone=M('tstone',()=>lam({map:T.stone(2,2),color:0xd8d0c8})),wood=M('wood',()=>lam({color:0x6a4020})),redR=M('rRoofRed',()=>lam({map:T.roofRed(3)})),tealR=M('rRoofTeal',()=>lam({map:T.roofTeal(3)})),purR=M('rRoofPur',()=>lam({map:T.roofPurple(3)}));
  const iron=M('iron',()=>new THREE.MeshPhongMaterial({map:T.iron(1),shininess:60,specular:0x8888aa})),door=M('door',()=>lam({color:0x3a1a0a})),blade=M('blade',()=>new THREE.MeshPhongMaterial({color:0xc8c8e0,shininess:120,emissive:0x202030}));
  const banM=M('banM',()=>lam({map:bannerTex(),side:THREE.DoubleSide}));
  const face=(x,z)=>Math.atan2(-x,-z);
  const grpAt=(x,z,ry,s=1)=>{const g=new THREE.Group();g.position.set(x,H(x,z),z);g.rotation.y=ry;g.scale.setScalar(s);world.add(g);g.updateMatrixWorld(true);return g;};
  const loc=(g,x,z)=>{g.updateMatrixWorld(true);return new THREE.Vector3(x,0,z).applyMatrix4(g.matrixWorld);};
  const street=(pts,w,kind)=>{road(pts,w,undefined,CROADS);for(let i=0;i<pts.length-1;i++){markSeg(pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],w/2+.6);STREETS.push({a:pts[i],b:pts[i+1],w,kind});}};
  /* Landstraßen ins Umland */
  road([[0,-272],[0,-400],[40,-500],[0,-785]],10);road([[-272,0],[-550,-120],[-750,-160]],9);road([[272,0],[650,60],[850,72]],9);road([[0,272],[0,700],[0,1190]],10);road([[0,-1000],[0,-1215]],8);
  road([[40,-500],[350,-560],[610,-585]],7);road([[0,700],[-300,650],[-540,480]],7);road([[0,600],[400,640],[730,790]],7);road([[-550,-120],[-700,-600],[-930,-840]],7);
  /* Marktplatz */
  {const pg=new THREE.RingGeometry(.01,42,56,10);pg.rotateX(-PI/2);const pp=pg.attributes.position,uv=pg.attributes.uv;for(let i=0;i<pp.count;i++){pp.setY(i,H(pp.getX(i),pp.getZ(i))+.1);uv.setXY(i,pp.getX(i)/4,pp.getZ(i)/4);}pg.computeVertexNormals();world.add(new THREE.Mesh(pg,M('plazaT',()=>lam({map:T.cobble(1,1),side:THREE.DoubleSide}))));}
  markCirc(0,0,44);
  /* Viertel (Flächen für besondere Bauten) */
  const Z={sun:[45,-77,77,-45],rat:[-77,-77,-45,-45],tav:[45,45,77,77],smi:[-77,45,-45,77],cat:[-176,-176,-104,-104],cem:[-176,-98,-124,-58],aca:[104,-176,176,-104],are:[104,104,176,176],park:[-176,104,-104,176],korn:[-28,-190,28,-132]};
  const inZone=(x,z,m=0)=>{for(const k in Z){const r=Z[k];if(x>r[0]-m&&x<r[2]+m&&z>r[1]-m&&z<r[3]+m)return true;}return false;};
  /* Straßen: vier Prachtstraßen, Gassenraster, Ringstraße an der Mauer */
  for(const[dx,dz]of[[0,-1],[0,1],[-1,0],[1,0]])street([[dx*42,dz*42],[dx*274,dz*274]],12,'av');
  const C=[-255,-210,-165,-120,-80,-42,0,42,80,120,165,210,255],GV=[-210,-165,-120,-80,-42,42,80,120,165,210];
  for(const c of GV){const lim=Math.sqrt(253*253-c*c);for(let k=0;k<C.length-1;k++){const a=Math.max(C[k],-lim),b=Math.min(C[k+1],lim);if(b-a<10)continue;const m=(a+b)/2;
    if(!(Math.hypot(c,m)<50||inZone(c,m,3)))street([[c,a],[c,b]],6,'gr');
    if(!(Math.hypot(m,c)<50||inZone(m,c,3)))street([[a,c],[b,c]],6,'gr');}}
  {const ring=[];for(let i=0;i<=72;i++){const a=i/72*TAU;ring.push([Math.sin(a)*256,Math.cos(a)*256]);}street(ring,7,'ring');}
  for(let i=0;i<720;i++){const a=i/720*TAU,x=Math.sin(a)*272,z=Math.cos(a)*272;mark(x-3,z-3,x+3,z+3);}
  for(const k in Z){const r=Z[k];mark(r[0],r[1],r[2],r[3],2);}
  /* Häuserzeilen an allen Straßen */
  const extras=[],houses=[];
  const row=(ax,az,bx,bz,half)=>{const L=Math.hypot(bx-ax,bz-az);if(L<8)return;const ux=(bx-ax)/L,uz=(bz-az)/L,nx=-uz,nz=ux;
    for(const s of[-1,1]){let t=.5;while(t<L-5){const w=R(5.5,8),d=R(6,8.5);if(t+w>L)break;const off=half+.8+d/2,cx=ax+ux*(t+w/2)+nx*s*off,cz=az+uz*(t+w/2)+nz*s*off;
      const hx=Math.abs(ux)*w/2+Math.abs(nx)*d/2,hz=Math.abs(uz)*w/2+Math.abs(nz)*d/2,rc=Math.hypot(cx,cz);
      if(rc+Math.max(w,d)/2<264&&free(cx-hx+.25,cz-hz+.25,cx+hx-.25,cz+hz-.25)){mark(cx-hx,cz-hz,cx+hx,cz+hz);
        const cen=1-Math.min(1,rc/240),fl=Math.random()<.2+cen*.7?(Math.random()<cen*.8?2:1):0;
        houses.push(cityHouse(cx,cz,Math.atan2(-nx*s,-nz*s),{w,d,h:R(4.5,6.5),floors:fl}));
        if(Math.random()<.28){const al=R(-.35,.35)*w,fo=half-.3;extras.push([ax+ux*(t+w/2+al)+nx*s*fo,az+uz*(t+w/2+al)+nz*s*fo,Math.random()<.5]);}
        t+=w+R(.1,.7);}else t+=1.3;}}};
  for(const s of STREETS)row(s.a[0],s.a[1],s.b[0],s.b[1],s.w/2);
  /* Sonnenbrunnen */
  {const fw=grpAt(0,0,0,1.8);P(G.cyl,stone,fw,0,.6,0,4,1.2,4);P(G.circ,basic(0x5ff3ff),fw,0,1.25,0,3.6).rotation.x=-PI/2;P(G.cyl,stone,fw,0,2.6,0,.6,3,.6);
    P(G.sph,M('fsun',()=>lam({color:0xff8a2a,emissive:0x802000})),fw,0,4.6,0,1);const fg=glow(0x5ff3ff,8);fg.position.y=1.5;fw.add(fg);
    for(let i=0;i<8;i++){const a=i/8*TAU;const r=P(G.cone4,M('fray',()=>lam({color:0xffc020,emissive:0x804000})),fw,Math.sin(a)*1.5,4.6,Math.cos(a)*1.5,.3,1,.3);r.rotation.set(Math.cos(a)*PI/2,0,-Math.sin(a)*PI/2);}props.push({x:0,z:0,r:7.6,h:6});}
  const avA=[0,PI/2,PI,-PI/2],nearAv=(a,t)=>avA.some(q=>Math.abs(Math.atan2(Math.sin(a-q),Math.cos(a-q)))<t);
  for(let i=0;i<20;i++){const a=(i+.5)/20*TAU;if(nearAv(a,.26))continue;const x=Math.sin(a)*28,z=Math.cos(a)*28;stall(x,z,face(x,z)+PI,i);}
  for(let i=0;i<16;i++){const a=(i+.5)/16*TAU;if(nearAv(a,.22))continue;const x=Math.sin(a)*36.5,z=Math.cos(a)*36.5,y=H(x,z);const b=P(G.box,wood,world,x,y+.5,z,2.4,.2,.7);b.rotation.y=a;P(G.box,wood,world,x,y+.25,z,2.2,.5,.15).rotation.y=a;props.push({x,z,r:.9});}
  for(let i=0;i<16;i++){const a=i/16*TAU+PI/16;if(nearAv(a,.18))continue;lampPost(Math.sin(a)*40.5,Math.cos(a)*40.5);}
  /* Haus der Sonne (Nordost am Marktplatz) */
  {const x=61,z=-61,rot=face(x,z);const sh=crookedHouse(x,z,rot,{big:true,w:11,d:11,h:9,roof:'roofTeal',wall:'wallC',pr:7.2});markCirc(x,z,9);
    const sb=sunBeast('sleep',.5);sb.g.position.set(x*1.005,H(x,z)+sh.h+2.4,z*1.005);sb.g.rotation.y=rot;WORLD.sun=sb;
    npc('sol','Sol Glutbart',(()=>{const o=new THREE.Object3D();o.position.set(x-7.6,H(x-7.6,z+7.6),z+7.6);o.userData.mh=6;world.add(o);return o;})(),()=>talkSol(),7);
    for(let i=0;i<10;i++){const a=i/10*TAU,px=x+Math.sin(a)*12,pz=z+Math.cos(a)*12;if(Math.hypot(px,pz)<Math.hypot(x,z)-6)continue;P(G.sph,M('bushm',()=>lam({map:T.bush(1)})),world,px,H(px,pz)+.7,pz,1.1);}}
  /* Rathaus mit Uhrturm (Nordwest) */
  {const g=grpAt(-61,-61,face(-61,-61),1.4);markCirc(-61,-61,10);
    P(G.box,M('wA',()=>lam({map:T.wallA()})),g,0,4.5,0,13,9,9);roofRect(g,redR,0,11,0,13.6,4,9.6);
    P(G.box,stone,g,0,9,-2,3.4,18,3.4);P(G.cone4,tealR,g,0,20.5,-2,3,5,3).rotation.y=PI/4;P(G.circ,M('clockM',()=>lam({map:clockTex(),emissive:0x302010})),g,0,15,-.28,1.4);
    P(G.box,stone,g,0,.3,5.6,6,.6,2.2);P(G.plane,door,g,0,2,4.52,2.6,3.6);P(G.box,M('sgR',()=>lam({map:signTex('Rathaus')})),g,0,5.2,4.6,4,1,.1);
    for(const s of[-1,1]){P(G.cyl,wood,g,s*3.6,3,5.4,.08,6,.08);P(G.plane,banM,g,s*3.6,4.6,5.45,1.2,2.4);}
    for(const s of[-4.5,-1.6,1.6,4.5])for(const y of[2.6,6])if(!(Math.abs(s)<2&&y<3))P(G.plane,basic(0xffd24a),g,s,y,4.52,1,1.4);
    for(const lx of[-3.5,3.5]){const p=loc(g,lx,0);props.push({x:p.x,z:p.z,r:6.6});}
    const q=loc(g,0,8);npc('quirin','Bürgermeister Quirin',namedVillager(q.x,q.z,45,1.25,v=>{P(G.cyl,M('mhat',()=>lam({color:0x222222})),v,0,1.85,0,.32,.5,.32);P(G.box,basic(0xffc83d),v,0,1.1,.33,.25,.25,.05);}),
      ()=>dialog([['Bürgermeister Quirin','Willkommen in Butterbühl, der größten und schiefsten Stadt der Welt! Über tausend Häuser, und kein einziges gerade.'],['Bürgermeister Quirin','Vier Tore: Nord zur Leuchtschlucht, West zum Pilzwald, Ost zum Giftsumpf, Süd nach Aschenmark. Innen: Kathedrale, Akademie, Arena, Park und der Kornmarkt.'],['Bürgermeister Quirin','Und bitte weck die Sonne nicht ohne Grund. Sie ist Ehrenbürgerin.']]));}
  /* Kathedrale und Friedhof (Nordwest außen) */
  {const g=grpAt(-140,-140,face(-140,-140),2.4);markCirc(-140,-140,20);const sp=M('spire',()=>lam({color:0x2a0a14}));
    P(G.box,stone,g,0,5,-1,9,10,13);roofRect(g,sp,0,13,-1,9.6,6,13.6);
    P(G.box,stone,g,0,8,5.2,3.6,16,3.6);P(G.cone4,sp,g,0,20,5.2,2.8,8,2.8).rotation.y=PI/4;P(G.circ,M('roseM',()=>new THREE.MeshBasicMaterial({map:roseTex()})),g,0,8.5,7.02,1.4);
    for(const s of[-1,1]){P(G.cyl,stone,g,s*4.2,7,-6.6,1.1,14,1.1);P(G.cone,sp,g,s*4.2,15.5,-6.6,1.4,3,1.4);for(const z of[-5,-1,3])P(G.box,stone,g,s*4.9,3,z,.8,6,.9);}
    P(G.plane,door,g,0,1.6,7.02,1.8,3.2);for(const s of[-1,1])for(const z of[-3,1]){const w=P(G.plane,M('stain',()=>new THREE.MeshBasicMaterial({color:0x7a5aff})),g,s*4.52,5,z,1.2,3.2);w.rotation.y=s*PI/2;}
    const cg=glow(0xffb040,2);cg.position.set(0,2,7.6);g.add(cg);flick.push(cg);
    for(const lz of[-5,-1,3]){const p=loc(g,0,lz);props.push({x:p.x,z:p.z,r:11});}{const p=loc(g,0,5.2);props.push({x:p.x,z:p.z,r:5});}
    const lp=loc(g,0,10.5);npc('lumina','Priesterin Lumina',namedVillager(lp.x,lp.z,60,1.2,v=>P(G.cone,M('hood',()=>lam({color:0xe0d8f0})),v,0,1.7,-.05,.42,1,.42)),
      ()=>dialog([['Priesterin Lumina','In dieser Kathedrale beten wir zur Sonne. Seit sie schläft, beten wir leiser.'],['Priesterin Lumina','Die Rosette über dem Tor zeigt ihre Träume. Jedes Glasstück ein Traum. Einige sind gesprungen, seit Zorgrimm kam.'],['Priesterin Lumina','Die Sonnenschreine im ganzen Land sind mit uns verbunden. Wer dort betet, wird geheilt, und wer sie findet, kann zwischen ihnen reisen.']]));
    const cz0=Z.cem;for(let i=0;i<80;i++){const x=R(cz0[0]+3,cz0[2]-3),z=R(cz0[1]+3,cz0[3]-3);grave(x,z);}
    for(const[x,z]of[[-170,-92],[-130,-64],[-168,-62]])deadTree(x,z,R(1,1.4));
    {const cx=-150,cz=-78;P(G.box,stone,world,cx,H(cx,cz)+2,cz,5,4,4);P(G.cone4,sp,world,cx,H(cx,cz)+5,cz,3.6,2.2,3.6).rotation.y=PI/4;props.push({x:cx,z:cz,r:3});}
    WORLD.letterSpots=[[-142,-70]];}
  /* Gasthaus „Zum Schiefen Krug“ (Südost) */
  {const g=grpAt(61,61,face(61,61),1.4);markCirc(61,61,10);
    P(G.box,M('wC',()=>lam({map:T.wallC()})),g,0,3,0,12,6,8);P(G.box,M('wA',()=>lam({map:T.wallA()})),g,0,7.2,.3,13,2.6,8.8).rotation.z=.04;roofRect(g,redR,0,10.3,0,13,3.6,9.4);
    P(G.box,stone,g,4,8,-1,1,7,1);P(G.plane,door,g,0,1.4,4.02,2,2.8);for(const s of[-4,-2,2,4])P(G.plane,basic(0xffc040),g,s,2.6,4.02,1.2,1.4);
    P(G.box,wood,g,2.2,4.6,5,.12,.12,2);P(G.box,M('sgK',()=>lam({map:signTex('Zum Schiefen Krug')})),g,2.2,3.9,6,3.2,.8,.1);
    for(const s of[-1,1]){const tx=s*4;P(G.cyl,wood,g,tx,.8,7,.9,.12,.9);P(G.cyl,wood,g,tx,.4,7,.12,.8,.12);for(const q of[-1,1])P(G.cyl,wood,g,tx+q*1.3,.3,7,.35,.6,.35);P(G.cyl,M('mug',()=>lam({color:0xe8d8a0})),g,tx+.2,1,7,.12,.25,.12);}
    for(let i=0;i<3;i++)P(G.cyl,M('barrel',()=>lam({color:0x7a4a20})),g,-5+i*1.5,.7,5,.65,1.4,.65);const lg=glow(0xffb040,3);lg.position.set(0,3,5);g.add(lg);flick.push(lg);
    for(const lx of[-3,3]){const p=loc(g,lx,0);props.push({x:p.x,z:p.z,r:6});}
    const bp=loc(g,0,9.5);npc('bodo','Brauer Bodo',namedVillager(bp.x,bp.z,30,1.35,v=>P(G.sph,M('belly',()=>lam({color:0xc8702a})),v,0,.7,.2,.55)),()=>talkBodo());}
  /* Schmiede (Südwest) */
  {const g=grpAt(-61,61,face(-61,61),1.3);markCirc(-61,61,10);
    for(const sx of[-1,1])for(const sz of[-1,1])P(G.cyl,wood,g,sx*4,2,sz*3,.18,4,.18);const rf=P(G.box,redR,g,0,4.3,0,9.4,.4,7.4);rf.rotation.x=.12;
    P(G.box,stone,g,-2.5,1,-1,2.6,2,2.2);const fo=glow(0xff5a10,4);fo.position.set(-2.5,2.2,-1);g.add(fo);flick.push(fo);P(G.box,basic(0xff7a20),g,-2.5,2.02,-1,1.6,.05,1.2);
    const oldDeko=[P(G.box,iron,g,1.5,.9,.5,1.4,.5,.6),P(G.box,iron,g,1.5,.4,.5,.6,.8,.5)];P(G.box,M('sgS',()=>lam({map:signTex('Schmiede')})),g,0,3.6,3.3,3,.8,.1);
    for(let i=0;i<4;i++){const b=P(G.box,blade,g,3.6,1.6,-2+i*.7,.08,2.2,.25);b.rotation.z=.15;oldDeko.push(b);}
    withMdl('schmiede_deko',m=>{if(!g.parent)return;oldDeko.forEach(o=>o.visible=false);g.add(m.clone(true));});
    P(G.box,M('wB',()=>lam({map:T.wallB()})),g,0,3,-7.5,10,6,6);roofRect(g,purR,0,7.5,-7.5,10.4,3,6.4);
    {const p=loc(g,-2.5,-1);props.push({x:p.x,z:p.z,r:2});}{const p=loc(g,0,-7.5);props.push({x:p.x,z:p.z,r:6.4});}{const p=loc(g,1.5,.5);props.push({x:p.x,z:p.z,r:1.1});}
    const bp=loc(g,0,6),bv=namedVillager(bp.x,bp.z,15,1.35,v=>{P(G.box,M('apron',()=>lam({color:0x3a2a1a})),v,0,.8,.3,.7,1,.05);});npc('brunhild','Schmiedin Brunhild',bv,()=>talkBrunhild());
    /* 3D-Modell von Brunhild, das am Amboss hämmert */
    withMdl('brunhild',m=>{if(!bv.parent)return;for(const c of bv.children)c.visible=false;const c=m.clone(true);c.scale.setScalar(.8);bv.add(c);
      const aR=c.getObjectByName('armR'),fR=c.getObjectByName('foreR'),gr=c.getObjectByName('grip'),aL=c.getObjectByName('armL');
      ANIM.brunhild=()=>{const k=Math.max(0,Math.sin(time*3.2));if(aR)aR.rotation.x=-.5-1.6*k;if(fR)fR.rotation.x=-.6;if(gr)gr.rotation.x=1.2;if(aL)aL.rotation.z=-.15;};});}
  /* Sternenakademie (Nordost außen) */
  {const g=grpAt(140,-140,face(140,-140),1);markCirc(140,-140,26);
    P(G.cyl,stone,g,0,23,-12,7,46,7);P(G.cone,purR,g,0,54,-12,9,16,9);P(G.torus,stone,g,0,34,-12,7.8,7.8,2).rotation.x=PI/2;
    for(let i=0;i<12;i++){const a=i/12*TAU,y=7+(i%4)*9;const w=P(G.plane,basic(0x9ae0ff),g,Math.sin(a)*7.06,y,-12+Math.cos(a)*7.06,1.2,2.2);w.rotation.y=a;}
    const tg=glow(0xb070ff,12);tg.position.set(0,64,-12);g.add(tg);flick.push(tg);
    P(G.box,M('wD',()=>lam({map:T.wallD()})),g,0,5.5,5,24,11,12);roofRect(g,tealR,0,13.5,5,24.6,5,12.6);
    P(G.plane,door,g,0,1.8,11.03,2.4,3.6);P(G.box,M('sgA',()=>lam({map:signTex('Akademie')})),g,0,5.2,11.1,4,1,.1);
    for(const s of[-9,-5,5,9])for(const y of[3,7.5])P(G.plane,basic(0x9ae0ff),g,s,y,11.03,1.2,1.8);
    P(G.cyl,stone,g,15,.8,-4,3.2,1.6,3.2);const tel=P(G.cyl,M('goldk',()=>lam({map:T.gold(1),emissive:0x604000})),g,15,3.6,-4,.35,6,.35);tel.rotation.x=.8;
    const tw=loc(g,0,-12);props.push({x:tw.x,z:tw.z,r:7.8,h:30});for(const lx of[-6,6]){const p=loc(g,lx,5);props.push({x:p.x,z:p.z,r:7.4});}{const p=loc(g,15,-4);props.push({x:p.x,z:p.z,r:3.4});}
    WORLD.orbs=[];for(let i=0;i<6;i++){const s=glow([0xb070ff,0x5ff3ff,0xffe27a][i%3],3);world.add(s);WORLD.orbs.push({s,cx:tw.x,cz:tw.z,r:12+i%2*3,a:i/6*TAU,y:H(tw.x,tw.z)+18+i*3});}
    const vp=loc(g,0,15);npc('vega','Astronomin Vega',namedVillager(vp.x,vp.z,220,1.2,v=>{P(G.cone,M('vhat',()=>lam({color:0x2a3aa0})),v,0,2.2,0,.4,1.1,.4);const s=glow(0xffe27a,.9);s.position.set(0,2.8,0);v.add(s);}),()=>talkVega());
    const lp=loc(g,-9,17);WORLD.letterSpots.push([lp.x,lp.z]);}
  /* Arena der Träume (Südost außen) */
  {const A={x:140,z:140,r:27};WORLD.arena=A;const y0=H(A.x,A.z),aE=Math.atan2(-A.x,-A.z);markCirc(A.x,A.z,40);
    /* v4.17: Tribünen als ein Ring statt 132 überlappender Kreise (darin blieb man stecken) */WORLD.rings=[{x:A.x,z:A.z,r0:28.6,r1:38.4,gate:aE,gw:.19,top:y0+11.6}];
    P(G.circ,M('sand',()=>lam({color:0xd8b878})),world,A.x,y0+.08,A.z,28).rotation.x=-PI/2;
    const NS=44,arw=M('wA',()=>lam({map:T.wallA()}));for(let i=0;i<NS;i++){const a=(i+.5)/NS*TAU;if(Math.abs(Math.atan2(Math.sin(a-aE),Math.cos(a-aE)))<.2)continue;const gm=bgroup(A.x,y0,A.z,0,a,0);
      for(let k=0;k<3;k++){const rr=29.5+k*2.4,hk=1.4+k*1.6;bpart('arst',G.box,stone,gm,0,hk/2,rr,TAU*rr/NS+.25,hk,2.4);}
      bpart('arwl',G.box,arw,gm,0,5.5,37.4,TAU*37.4/NS+.35,11,1.2);
      if(i%4===0){const f=glow(0xff8a30,4);f.position.set(A.x+Math.sin(a)*37.4,y0+12.2,A.z+Math.cos(a)*37.4);world.add(f);flick.push(f);}
      if(i%6===3){const b=P(G.plane,banM,world,A.x+Math.sin(a)*38.1,y0+7,A.z+Math.cos(a)*38.1,2.4,5);b.rotation.y=a;}}
    for(const s of[-1,1]){const a=aE+s*.2,x=A.x+Math.sin(a)*34,z=A.z+Math.cos(a)*34;P(G.box,stone,world,x,y0+6.5,z,2.6,13,2.6);props.push({x,z,r:1.8});}
    {const lx=A.x+Math.sin(aE)*34,lz=A.z+Math.cos(aE)*34;const lin=P(G.box,stone,world,lx,y0+13.4,lz,15,1.8,2.6);lin.rotation.y=aE;
      const sg=P(G.box,M('sgAr',()=>lam({map:signTex('Arena')})),world,lx+Math.sin(aE)*1.4,y0+11,lz+Math.cos(aE)*1.4,5,1.2,.1);sg.rotation.y=aE;}
    const bx=A.x+Math.sin(aE)*45,bz=A.z+Math.cos(aE)*45;npc('brakus','Arenameister Brakus',namedVillager(bx+3,bz-3,10,1.45,v=>{P(G.box,iron,v,0,1.05,0,.8,.6,.6);P(G.cone,M('plume',()=>lam({color:0xd82a2a})),v,0,2.2,0,.12,.6,.12);}),()=>talkBrakus());
    WORLD.letterSpots.push([bx-4,bz+4]);}
  /* Stadtpark mit Teich (Südwest außen) */
  {const cx=-140,cz=140,y=H(cx,cz);const px=cx+12,pz=cz+10;const pond=P(G.circ,M('pond',()=>lam({color:0x3a6ae8,emissive:0x0a1a5a,transparent:true,opacity:.85})),world,px,y+.12,pz,15);pond.rotation.x=-PI/2;markCirc(px,pz,15.5);
    for(let i=0;i<12;i++){const a=R(0,TAU),d=R(4,12);P(G.circ,M('lilyP',()=>lam({color:0x3a8a3a,side:THREE.DoubleSide})),world,px+Math.sin(a)*d,y+.16,pz+Math.cos(a)*d,R(.6,1.1)).rotation.x=-PI/2;}
    const gx=cx-16,gz=cz-14;P(G.cyl,stone,world,gx,y+.25,gz,5.2,.5,5.2);for(let i=0;i<6;i++){const a=i/6*TAU;P(G.cyl,M('pillarW',()=>lam({color:0xf0e8d8})),world,gx+Math.sin(a)*4.4,y+2.4,gz+Math.cos(a)*4.4,.25,4,.25);}
    P(G.cone,purR,world,gx,y+6,gz,6.4,3.4,6.4);markCirc(gx,gz,6);
    const trM=M('trunkM',()=>lam({map:T.bark(1,2)})),crM=M('crownM',()=>lam({map:T.bush(1),color:0xffffff}));
    for(let i=0;i<90;i++){const x=R(Z.park[0]+3,Z.park[2]-3),z=R(Z.park[1]+3,Z.park[3]-3);if(Math.hypot(x-px,z-pz)<19||Math.hypot(x-gx,z-gz)<9||Math.hypot(x-cx+4,z-cz+2)<5)continue;const ty=H(x,z),gm=bgroup(x,ty,z,0,R(0,6),0),s=R(.9,1.5);
      bpart('ptr',G.cyl,trM,gm,0,1.8*s,0,.3*s,3.6*s,.3*s);bpart('pcr',G.sph,crM,gm,0,4.6*s,0,2.3*s,2*s,2.3*s,0,0,0,new THREE.Color().setHSL([.3,.33,.92,.12,.8][i%5],.6,.48).getHex());props.push({x,z,r:.5*s});}
    for(let i=0;i<8;i++){const a=i/8*TAU+.2,x=px+Math.sin(a)*18,z=pz+Math.cos(a)*18,by=H(x,z);P(G.box,wood,world,x,by+.5,z,2.4,.2,.7).rotation.y=a;props.push({x,z,r:.8});}
    const hedge=M('hedgeM',()=>lam({map:T.bush(1),color:0x8ad08a}));const hz=Z.park;for(let x=hz[0];x<hz[2];x+=3){if(Math.abs(x-(hz[0]+hz[2])/2)<5)continue;for(const z of[hz[1],hz[3]])bpart('hedge',G.box,hedge,bgroup(x+1.5,H(x,z),z,0,0,0),0,.8,0,3,1.6,1.2);}
    for(let z=hz[1];z<hz[3];z+=3){if(Math.abs(z-(hz[1]+hz[3])/2)<5)continue;for(const x of[hz[0],hz[2]])bpart('hedge',G.box,hedge,bgroup(x,H(x,z),z+1.5,0,0,0),0,.8,0,1.2,1.6,3);}
    points(700,()=>{let x,z;do{x=R(hz[0]+2,hz[2]-2);z=R(hz[1]+2,hz[3]-2);}while(Math.hypot(x-px,z-pz)<16);return[x,H(x,z)+.35,z];},0xff70c0,.9);
    npc('florian','Gärtner Florian',namedVillager(cx-4,cz-2,110,1.15,v=>P(G.cone,M('strawhat',()=>lam({color:0xe8c050})),v,0,1.95,0,.6,.35,.6)),()=>dialog([['Gärtner Florian','Der Stadtpark ist mein Ein und Alles. Die Bäume wachsen schief, aber mit Absicht.'],['Gärtner Florian','Im Teich wohnt ein Karpfen, der älter ist als der Bürgermeister. Er heißt auch Quirin. Das ist kein Zufall.'],['Gärtner Florian','Wenn du Ruhe brauchst: Der Pavillon da drüben ist der stillste Ort in ganz Butterbühl.']]));
    WORLD.letterSpots.push([gx,gz]);}
  /* Kornmarkt mit Besenmacherin (Nord) */
  {const cx=0,cz=-160,y=H(cx,cz);P(G.circ,M('plazaK',()=>lam({map:T.cobble(7,7)})),world,cx,y+.09,cz,26).rotation.x=-PI/2;markCirc(cx,cz,26);
    for(const k of[.2,.4,.6,.8,1.2,1.4,1.6,1.8]){const a=k*PI,x=cx+Math.sin(a)*18,z=cz+Math.cos(a)*18;stall(x,z,Math.atan2(cx-x,cz-z)+PI,k*10|0);}
    for(let i=0;i<24;i++){const a=R(0,TAU),r=R(20,24),x=cx+Math.sin(a)*r,z=cz+Math.cos(a)*r;if(Math.abs(x)<7)continue;bpart('sack',G.sph,M('sackM',()=>lam({color:0xd8c090})),bgroup(x,H(x,z),z,0,R(0,6),0),0,.5,0,.55,.6,.45);}
    const rg=grpAt(23,cz,-PI/2,1);P(G.box,wood,rg,0,.9,0,4,1.8,1.4);P(G.box,M('awnB',()=>lam({map:T.stripe()})),rg,0,3,-.3,4.6,.12,2.6).rotation.x=-.2;for(const s of[-1,1])P(G.cyl,wood,rg,s*2.1,1.6,-.9,.1,3.2,.1);
    for(let i=0;i<6;i++){const bx=-1.8+i*.72;const h=P(G.cyl,M('staff',()=>lam({color:0x5a3a20})),rg,bx,1.6,.9,.05,3,.05);h.rotation.x=-.25;P(G.cone,M('bristle',()=>lam({color:0xd8b050})),rg,bx,.4,1.15,.28,.9,.28);}
    props.push({x:23,z:cz,r:2.4});
    npc('ruthilde','Besenmacherin Ruthilde',namedVillager(19.6,cz+.5,290,1.1,v=>{P(G.cone,M('khat',()=>lam({color:0x2a2a9a})),v,0,2.3,0,.45,1.4,.45);}),()=>talkRuthilde());
    WORLD.letterSpots.push([-11,cz+3]);}
  /* Stadtmauer, Türme, Torburgen */
  const WR=272,gA=[0,PI/2,PI,-PI/2],nearGate=a=>gA.some(g=>Math.abs(Math.atan2(Math.sin(a-g),Math.cos(a-g)))<.045),SEG=240;
  for(let i=0;i<SEG;i++){const a=(i+.5)/SEG*TAU;if(nearGate(a))continue;const x=Math.sin(a)*WR,z=Math.cos(a)*WR,y=H(x,z),gm=bgroup(x,y,z,0,a,0);
    bpart('cwall',G.box,stone,gm,0,7,0,TAU*WR/SEG+.35,14,3.4);for(const k of[-1.8,1.8])bpart('ccren',G.box,stone,gm,k,14.7,1.1,1.4,1.4,.9);
    bpart('cwalk',G.box,wood,gm,0,13.2,-2.2,TAU*WR/SEG+.35,.3,1.4);props.push({x,z,r:3.7,h:15});}
  for(let k=0;k<16;k++){const a=(k+.5)/16*TAU,x=Math.sin(a)*WR,z=Math.cos(a)*WR,y=H(x,z),gm=bgroup(x,y,z,0,a,0);bpart('ctow',G.cyl,stone,gm,0,11,0,5.2,22,5.2);
    bpart(k%2?'ctr1':'ctr2',G.cone,k%2?redR:tealR,gm,0,25.5,0,6.4,7,6.4);bpart('ctwin',G.plane,basic(0xffc040),gm,0,15,-5.25,1,1.6,1,0,PI,0);props.push({x,z,r:5.8,h:28});}
  const gateN={0:'Südtor',[PI/2]:'Osttor',[PI]:'Nordtor',[-PI/2]:'Westtor'};
  gA.forEach(g=>{const tx=Math.cos(g),tz=-Math.sin(g),cx=Math.sin(g)*WR,cz=Math.cos(g)*WR,y=H(cx,cz);
    for(const s of[-1,1]){const x=cx+tx*s*13,z=cz+tz*s*13;const t=P(G.box,stone,world,x,y+10,z,7,20,7);t.rotation.y=g;const rf=P(G.cone4,redR,world,x,y+23,z,5.6,6,5.6);rf.rotation.y=g+PI/4;props.push({x,z,r:4.6,h:26});
      for(const o of[1,-1]){const b=P(G.plane,banM,world,x+Math.sin(g)*o*3.55,y+12,z+Math.cos(g)*o*3.55,2.2,5);b.rotation.y=g;}}
    const lin=P(G.box,stone,world,cx,y+17,cz,20,6,5);lin.rotation.y=g;const pc=P(G.box,iron,world,cx,y+13.4,cz,18,.8,.6);pc.rotation.y=g;
    const gs=P(G.box,M('gsign'+gateN[g],()=>lam({map:signTex(gateN[g])})),world,cx-Math.sin(g)*2.7,y+17,cz-Math.cos(g)*2.7,7,1.6,.15);gs.rotation.y=g;
    for(const s of[-1,1]){const gx=cx-Math.sin(g)*7+tx*s*7,gz=cz-Math.cos(g)*7+tz*s*7;const v=namedVillager(gx,gz,215,1.3,v=>{P(G.cyl,iron,v,0,1.85,0,.33,.32,.33);P(G.cyl,wood,v,.45,1.4,0,.04,2.8,.04);P(G.cone4,blade,v,.45,2.95,0,.1,.4,.1);});v.rotation.y=g+PI;
      inter.push({obj:v,r:2.5,label:'Wache ansprechen',fn:()=>dialog(say('Stadtwache',pick([`Das ${gateN[g]}. Draußen wird es gefährlicher, je weiter du gehst.`,'Halt! Ach, der Zauberlehrling. Weitergehen.','Nachts schließen wir die Tore nicht. Die Sonne schläft ja auch nicht richtig.','Wer in Aschenmark war, kommt mit Asche in den Stiefeln zurück. Immer.','Die Stadt ist so groß geworden, ich hab meine eigene Kaserne nicht wiedergefunden.'])))});}});
  sign(9,-288,PI,'Leuchtschlucht');sign(-288,-9,-PI/2,'Pilzwald');sign(288,9,PI/2,'Giftsumpf');sign(-9,288,0,'Aschenmark');
  /* Hinterhöfe: Bäume, Beete, Brunnen, Wäscheleinen, Holzstapel */
  {let wells=0;const trM=M('trunkM',()=>lam({map:T.bark(1,2)})),crM=M('crownM',()=>lam({map:T.bush(1),color:0xffffff})),bushM=M('bushm',()=>lam({map:T.bush(1)}));
    for(let i=0;i<12000;i++){const x=R(-252,252),z=R(-252,252);if(x*x+z*z>252*252||!free(x-1.5,z-1.5,x+1.5,z+1.5))continue;mark(x-1.5,z-1.5,x+1.5,z+1.5);const r=Math.random(),y=H(x,z),gm=bgroup(x,y,z,0,R(0,6),0);
      if(r<.3){bpart('ytr',G.cyl,trM,gm,0,1.6,0,.25,3.2,.25);bpart('ycr',G.sph,crM,gm,0,4,0,1.8,1.6,1.8,0,0,0,new THREE.Color().setHSL([.3,.27,.92,.08][Math.random()*4|0],.6,.45).getHex());props.push({x,z,r:.5});}
      else if(r<.5){bpart('ybed',G.box,M('bedM',()=>lam({color:0x4a2a14})),gm,0,.2,0,2.6,.4,1.6);for(let k=0;k<5;k++)bpart('yspr',G.sph,M('sprout',()=>lam({color:0x4aa83a})),gm,R(-1,1),.55,R(-.6,.6),.3,.35,.3);}
      else if(r<.53&&wells<40){wells++;bpart('ywell',G.cyl,stone,gm,0,.5,0,1,1,1);bpart('ywat',G.circ,basic(0x2a4ac8),gm,0,1.02,0,.85,.85,.85,-PI/2,0,0);for(const s of[-1,1])bpart('ywpost',G.cyl,wood,gm,s*.9,1.5,0,.08,2,.08);bpart('ywroof',G.cone4,redR,gm,0,2.8,0,1.4,1,1.4,0,PI/4,0);props.push({x,z,r:1.1});}
      else if(r<.68)bpart('ybush',G.sph,bushM,gm,0,.6,0,R(.7,1.1),R(.6,.9),R(.7,1.1));
      else if(r<.73){for(const s of[-1,1])bpart('ylpost',G.cyl,wood,gm,s*1.4,1,0,.05,2,.05);for(let k=0;k<3;k++)bpart('ycloth',G.plane,M('cloth',()=>lam({color:0xffffff,side:THREE.DoubleSide})),gm,-.9+k*.9,1.5,0,.7,.8,1,0,0,0,new THREE.Color().setHSL(Math.random(),.6,.7).getHex());}
      else if(r<.77){bpart('ywood',G.box,M('woodpile',()=>lam({color:0x7a5030})),gm,0,.5,0,1.8,1,.9);props.push({x,z,r:.8});}}}
  extras.forEach(([x,z,b])=>{const y=H(x,z);if(b)bpart('xbar',G.cyl,M('barrel',()=>lam({color:0x7a4a20})),bgroup(x,y,z,0,0,0),0,.7,0,.6,1.4,.6);else bpart('xcrt',G.box,M('crate',()=>lam({color:0x9a7040})),bgroup(x,y,z,0,R(0,1),0),0,.5,0,1,1,1);props.push({x,z,r:.7});});
  for(let i=0;i<45&&houses.length;i++)chimSmoke(houses[(Math.random()*houses.length)|0].top);
  /* Laternen und Wimpelketten */
  for(const s of STREETS){if(s.kind==='ring')continue;const L=Math.hypot(s.b[0]-s.a[0],s.b[1]-s.a[1]),ux=(s.b[0]-s.a[0])/L,uz=(s.b[1]-s.a[1])/L,step=s.kind==='av'?28:40;
    for(let t=step/2,k=0;t<L;t+=step,k++){for(const q of s.kind==='av'?[-1,1]:[k%2?1:-1]){const o=s.w/2-.7,x=s.a[0]+ux*t-uz*o*q,z=s.a[1]+uz*t+ux*o*q;if(Math.hypot(x,z)<46)continue;lampPost(x,z);props.push({x,z,r:.25});}}}
  const flagM=M('flagM',()=>lam({color:0xffffff,side:THREE.DoubleSide}));
  for(const s of STREETS){if(s.kind!=='av')continue;const L=Math.hypot(s.b[0]-s.a[0],s.b[1]-s.a[1]),ux=(s.b[0]-s.a[0])/L,uz=(s.b[1]-s.a[1])/L,nx=-uz,nz=ux;
    for(let t=22;t<L-10;t+=42){const cx=s.a[0]+ux*t,cz=s.a[1]+uz*t;for(let i=0;i<=12;i++){const q=i/12,o=-5.4+10.8*q,sag=Math.sin(q*PI)*1.3,fx=cx+nx*o,fz=cz+nz*o;
      bpart('flag',G.cone4,flagM,bgroup(fx,H(fx,fz)+7-sag,fz,0,Math.atan2(ux,uz),0),0,0,0,.3,.65,.04,PI,0,0,new THREE.Color().setHSL(q,.85,.55).getHex());}}}
  /* Figuren am Marktplatz und in den Gassen */
  npc('wilma','Krämerin Wilma',namedVillager(-17.3,-17.3,330,1.2,v=>P(G.box,basic(0xffffff),v,0,.7,.32,.6,.7,.05)),()=>talkWilma());
  npc('pips','Postbote Pips',namedVillager(5,-32,190,1.05,v=>{P(G.box,M('mailbag',()=>lam({color:0x8a5a2a})),v,.35,.7,0,.35,.5,.25);P(G.cyl,M('mailcap',()=>lam({color:0x2a4ac8})),v,0,1.62,0,.3,.15,.3);}),()=>talkPips());
  npc('kruste','Oma Kruste',namedVillager(-100,-38.5,270,1.05,v=>P(G.sph,M('hair',()=>lam({color:0xdddddd})),v,0,1.5,-.15,.3)),()=>talkKruste());
  npc('gerd','Wachmann Gerd',namedVillager(4.4,-236,210,1.3,v=>{P(G.cyl,iron,v,0,1.85,0,.32,.3,.32);P(G.cyl,wood,v,.4,1.2,.1,.04,2.6,.04);}),()=>talkGerd());
  P(G.box,M('board',()=>lam({color:0x6a4020})),world,5.6,H(5.6,-230)+1.8,-230,.2,2,3);for(let i=0;i<5;i++)P(G.plane,M('paper',()=>lam({color:0xf0e0c0})),world,5.48,H(5.6,-230)+1.6+(i%2)*.6,-231.1+i*.55,.45,.6).rotation.y=-PI/2;
  WORLD.vill=[];const lines=['Die Sonne schnarcht seit drei Tagen. Das hat sie noch nie getan.','Mein Haus war früher gerade. Dann hat die Sonne geträumt, es sei schief.','Im Pilzwald im Westen wohnt ein Wichtel namens Knorz. Er hat vor allem Angst.','Nach Süden wird der Himmel rot. Aschenmark. Nimm Tränke mit.','Im Osten stinkt es nach Sumpf. Eine Köchin soll dort Träume in Suppe kochen.','Im Norden ist die Leuchtschlucht. Ein alter Zauberer steht da und redet mit Steinen.','Die Rußwichte kommen aus den Schornsteinen. Sie klauen alles, was glänzt.','Im Schiefen Krug gibt es Bodos Pilzbräu. Es blubbert. Das ist normal.','Die Schmiedin Brunhild hat mal einen Ritter mit der Pfanne umgehauen.','Wenn du dich verläufst: M für die Karte. Hat mir mein Opa beigebracht.',
    'Ich wohne seit zwanzig Jahren hier und finde immer noch neue Gassen.','In der Arena im Südosten kämpfen sie jeden Tag. Brakus brüllt lauter als die Kämpfer.','Die Astronomin in der Akademie redet nachts mit den Sternen. Manchmal antworten sie.','Am Kornmarkt im Norden verkauft Ruthilde Besen. Fliegende! Ich trau mich nicht.','Die Stadtmauer hat sechzehn Türme. Ich hab sie gezählt. Zweimal.','Pips hat schon wieder die Post verloren. Der Wind liebt ihn.','Im Stadtpark gibt es einen Karpfen, der Quirin heißt.','Die Kathedrale ist so hoch, dass oben Wolken im Glockenturm wohnen.'];
  const cand=STREETS.filter(s=>s.kind!=='ring');
  for(let i=0;i<56;i++){const s=cand[(Math.random()*cand.length)|0];const L=Math.hypot(s.b[0]-s.a[0],s.b[1]-s.a[1]);const seg=Math.min(L-2,R(18,60)),t0=R(1,Math.max(1.01,L-seg-1)),ux=(s.b[0]-s.a[0])/L,uz=(s.b[1]-s.a[1])/L,off=R(-1,1)*(s.w/2-1.2);
    const a=[s.a[0]+ux*t0-uz*off,s.a[1]+uz*t0+ux*off],b=[a[0]+ux*seg,a[1]+uz*seg];const v=villager(a[0],a[1],(Math.random()*360)|0);v.position.y=H(a[0],a[1]);
    WORLD.vill.push({g:v,a,b,ph:R(0,6),sp:2.4/seg});const ln=lines[i%lines.length];inter.push({obj:v,r:2.5,label:'Plaudern',fn:()=>dialog(say('Butterbühler',ln))});}
  for(let i=0;i<10;i++){const a=R(0,TAU),r=R(14,22),a2=a+R(.3,.7);const A=[Math.sin(a)*r,Math.cos(a)*r],B=[Math.sin(a2)*r,Math.cos(a2)*r];const v=villager(A[0],A[1],(Math.random()*360)|0);v.position.y=H(A[0],A[1]);
    WORLD.vill.push({g:v,a:A,b:B,ph:R(0,6),sp:.25});const ln=lines[(i+5)%lines.length];inter.push({obj:v,r:2.5,label:'Plaudern',fn:()=>dialog(say('Butterbühler',ln))});}
  if(F.cat<2){const c=catMesh();c.position.set(-560,H(-560,-220)+5.6,-220);world.add(c);mushroom(-560,-220,1.6);WORLD.cat=c;inter.push({obj:c,r:6,label:'Mietze einfangen',fn:()=>catFound(),once:()=>F.cat>=2});}}
/* ================= DIE FROSTZACKEN ================= */
function buildFrost(){const cx=-1000,cz=-1230;
  WORLD.snow=points(1800,()=>{const a=R(0,TAU),r=R(0,480),x=cx+Math.sin(a)*r,z=cz+Math.cos(a)*r;const y=H(x,z);return[x,(isFinite(y)?y:0)+R(0,40),z];},0xffffff,.55);
  WORLD.snowB=new Float32Array(1800);{const p=WORLD.snow.geometry.attributes.position;for(let i=0;i<p.count;i++){const y=H(p.getX(i),p.getZ(i));WORLD.snowB[i]=isFinite(y)?y:0;}}
  const ice=M('iceM',()=>new THREE.MeshLambertMaterial({color:0xbfeaff,emissive:0x1a3a5a,transparent:true,opacity:.85}));
  for(let i=0;i<46;i++){const a=R(0,TAU),r=R(60,430),x=cx+Math.sin(a)*r,z=cz+Math.cos(a)*r,y=H(x,z);if(!isFinite(y))continue;const s=R(2,6),gm=bgroup(x,y,z,R(-.2,.2),R(0,6),R(-.2,.2));bpart('icesp',G.oct,ice,gm,0,s*1.6,0,s*.5,s*2.2,s*.5);props.push({x,z,r:s*.45});}
  const hx=-850,hz=-1090;crookedHouse(hx,hz,Math.atan2(cx-hx,cz-hz)+PI,{w:6,d:6,h:4.5,roof:'roofTeal',wall:'wallD'});reserve(hx,hz,14);
  npc('frostbart','Eremit Frostbart',namedVillager(hx+5,hz+6,200,1.15,v=>{P(G.cone,M('beard2',()=>lam({color:0xc8c8d8})),v,0,1.1,.25,.3,.8,.25).rotation.x=PI;}),
    ()=>dialog([['Eremit Frostbart','Brrr. Besuch! Hier oben kommt sonst nur der Wind vorbei, und der redet nicht.'],['Eremit Frostbart','Auf dem Gipfel liegt ein Sternsplitter. Er leuchtet so hell, dass ich nachts nicht schlafen kann. Nimm ihn bitte mit.'],['Eremit Frostbart','Und pass auf die Frostkobolde auf. Sie werfen nicht mit Schneebällen. Sie beißen.']]));
  chestAt(cx+7,cz+8);
  points(600,()=>{const a=R(0,TAU),r=R(0,430),x=cx+Math.sin(a)*r,z=cz+Math.cos(a)*r;const y=H(x,z);return[x,(isFinite(y)?y:0)+.3,z];},0xbfe8ff,.8);}

