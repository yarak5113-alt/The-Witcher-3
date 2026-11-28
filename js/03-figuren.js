/* Der Fluch der Sonnenfratze — 03-figuren.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ---------- Sol Glutbart: Sonne mit Gesicht und goldenen Beinen ---------- */
function sunBeast(mood,s,withLegs=true){const g=new THREE.Group();g.scale.setScalar(s);world.add(g);
  const faceMat=new THREE.MeshBasicMaterial({map:sunFace(mood),transparent:true,fog:false});
  P(G.circ,faceMat,g,0,0,1.2,10.4);
  P(G.sph,M('sunback',()=>new THREE.MeshBasicMaterial({map:T.lava(2),fog:false})),g,0,0,0,10,10,3);
  const rays=new THREE.Group();g.add(rays);
  const rayM=M('ray'+(mood==='evil'),()=>new THREE.MeshBasicMaterial({map:T.flame(1),color:mood==='evil'?0xff5040:0xffffff,fog:false}));
  for(let i=0;i<16;i++){const a=i/16*TAU;const r=P(G.cone4,rayM,rays,Math.sin(a)*13,Math.cos(a)*13,0,2.4,7,1);r.rotation.z=-a;}
  const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:mood==='evil'?0xff2010:0xff9020,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,fog:false}));gl.scale.set(60,60,1);g.add(gl);
  const legs=[];if(withLegs){const legM=M('goldleg',()=>new THREE.MeshPhongMaterial({color:0xffc020,emissive:0x5a3000,shininess:90,specular:0xffffcc}));
    for(const sx of[-1,1]){const hip=new THREE.Group();hip.position.set(sx*4,-7,2);g.add(hip);P(G.tap,legM,hip,0,-3.5,0,1.1,7,1.1);
      const knee=new THREE.Group();knee.position.y=-7;hip.add(knee);P(G.sph,legM,knee,0,0,0,1.2);P(G.tap,legM,knee,0,-3.5,0,.85,7,.85);P(G.sph,legM,knee,0,-7.2,1.2,1.3,.8,2.4);legs.push({hip,knee,sx});}}
  return {g,faceMat,rays,legs,mood};}
function setSunMood(sb,mood){sb.faceMat.map=sunFace(mood);sb.faceMat.needsUpdate=true;sb.mood=mood;}

/* ---------- Bewohner und Kreaturen ---------- */
function villager(x,z,hue){const g=new THREE.Group();g.position.set(x,0,z);world.add(g);
  const robe=M('vr'+hue,()=>lam({color:new THREE.Color(`hsl(${hue},70%,45%)`)}));
  P(G.cone,robe,g,0,.6,0,.45,1.2,.45);P(G.sph,M('skin',()=>lam({color:0xffc8a0})),g,0,1.35,0,.28);P(G.cone,robe,g,0,1.95,0,.32,.9,.32);
  P(G.sph,basic(0x111111),g,-.1,1.4,.25,.05);P(G.sph,basic(0x111111),g,.1,1.4,.25,.05);g.userData.hue=hue;vilModel(g,['npc_buerger','npc_frau','npc_buerger','npc_frau','npc_oma'][hue%5]);return g;}
/* Blender-Figuren (models/npc_*.glb) ersetzen die Kegelmännchen, sobald sie geladen sind. Die Robe/Weste wird je Figur eingefärbt. */
const NPC_MDL={brunhild:null,kruste:'npc_oma',vega:'npc_gelehrt',lumina:'npc_gelehrt',frostbart:'npc_gelehrt',orlo:'npc_gelehrt',gerd:'npc_wache',brakus:'npc_wache',ilse:'npc_frau',pilgerin:'npc_frau'};
function npcModelFor(id,name){if(id in NPC_MDL)return NPC_MDL[id];const w=(name||'').split(' ')[0];
  if(/^(Oma|Großmutter|Tante)/.test(w))return'npc_oma';if(/(Wach|Wächter|Hauptmann|Ritter|Kopfgeld|Soldat)/.test(w))return'npc_wache';
  if(/^(Meister|Eremit|Astronom|Gelehrt|Priester|Zauber|Weise|Alchimist)/.test(w))return'npc_gelehrt';return/in$/.test(w)?'npc_frau':'npc_buerger';}
const VILM={};
function vilModel(g,name){g.userData.vm=name;Promise.resolve().then(()=>withMdl(name,m=>{if(g.userData.vm!==name)return;if(g.userData.vmObj)g.remove(g.userData.vmObj);
  for(const c of g.children)c.visible=false;const c=m.clone(true);c.scale.setScalar(.8);const hue=g.userData.hue|0;
  c.traverse(o=>{if(o.isMesh&&o.material.name==='robe'){const k=name+hue;o.material=VILM[k]||(VILM[k]=lam({map:o.material.map,color:new THREE.Color(`hsl(${hue},60%,66%)`)}));}});
  c.userData.L=['legL','legR','armL','armR'].map(n=>c.getObjectByName(n));g.add(c);g.userData.vmObj=c;}));}
function goblinMesh(kind){const g=new THREE.Group();const skin=kind==='glut'?M('gs1',()=>lam({color:0xc8402a,emissive:0x300800})):kind==='frost'?M('gs3',()=>lam({color:0x8ad0ff,emissive:0x0a2040})):M('gs2',()=>lam({map:T.goblin(1)}));
  P(G.cone,M('gcl',()=>lam({color:0x3a2014})),g,0,.65,0,.6,1.3,.6);const head=P(G.sph,skin,g,0,1.6,0,.6,.55,.55);
  for(const sx of[-1,1]){const e=P(G.cone,skin,g,sx*.65,1.75,0,.15,.9,.15);e.rotation.z=-sx*1.25;P(G.sph,basic(0xffd02a),g,sx*.22,1.72,.42,.13);P(G.sph,basic(0x000000),g,sx*.22,1.72,.53,.05);}
  P(G.box,basic(0x1a0000),g,0,1.42,.47,.55,.12,.1);for(let i=0;i<5;i++)P(G.cone4,basic(0xf0f0ff),g,-.2+i*.1,1.38,.5,.04,.12,.04).rotation.x=PI;
  const gl=glow(kind==='glut'?0xff5a1a:kind==='frost'?0x9ae0ff:0x7dff4a,1.5);gl.position.set(0,1.7,.4);g.add(gl);return g;}
function addEnemy(g,o){const e=Object.assign({g,hp:3,max:3,r:1,type:'x',hitY:1,dmg:1,pop:0,bs:g.scale.x},o);e.max=e.hp;enemies.push(e);return e;}
function goblinE(x,z,kind='glut',o={}){const g=goblinMesh(kind);g.position.set(x,L.ground(x,z),z);world.add(g);return addEnemy(g,Object.assign({hp:3,r:1,hitY:1.3,speed:R(3,4.4),type:'goblin'},o));}
function batE(x,y,z){const g=new THREE.Group();g.position.set(x,y,z);world.add(g);const bm=M('bat',()=>lam({color:0x2a1040}));
  P(G.sph,bm,g,0,0,0,.45);const wl=new THREE.Group(),wr=new THREE.Group();g.add(wl,wr);
  P(G.cone4,M('batw',()=>lam({color:0x4a1a6a,side:THREE.DoubleSide})),wl,-.9,0,0,.7,1.8,.1).rotation.z=PI/2;P(G.cone4,MC.batw,wr,.9,0,0,.7,1.8,.1).rotation.z=-PI/2;
  for(const sx of[-1,1])P(G.sph,basic(0xff3030),g,sx*.17,.1,.4,.09);
  return addEnemy(g,{hp:2,r:1,hitY:0,speed:5.5,type:'bat',home:new THREE.Vector3(x,y,z),wl,wr,ph:R(0,6)});}
function sootE(x,z){const g=new THREE.Group();g.position.set(x,1,z);world.add(g);
  P(G.dode,M('soot',()=>lam({color:0x16101c})),g,0,0,0,.8);for(const sx of[-1,1]){P(G.sph,basic(0xffffff),g,sx*.28,.18,.62,.18);P(G.sph,basic(0x000000),g,sx*.28,.18,.78,.07);}
  const sp=new THREE.Group();g.add(sp);P(G.oct,basic(0xffe27a),sp,1.3,.4,0,.3);const gl=glow(0xffaa33,1.6);gl.position.set(1.3,.4,0);sp.add(gl);
  return addEnemy(g,{hp:2,r:1.1,hitY:0,speed:2.6,type:'soot',ph:R(0,6),carry:sp});}
function knightE(x,z,captain){const g=new THREE.Group();g.position.set(x,L.ground(x,z),z);world.add(g);const s=captain?1.35:1;g.scale.setScalar(s);
  const ir=M('iron',()=>new THREE.MeshPhongMaterial({map:T.iron(1),shininess:60,specular:0x8888aa}));
  P(G.box,ir,g,-.3,.6,0,.35,1.2,.4);P(G.box,ir,g,.3,.6,0,.35,1.2,.4);P(G.tap,ir,g,0,1.8,0,.65,1.4,.45);
  for(const sx of[-1,1])P(G.sph,ir,g,sx*.75,2.35,0,.38,.3,.38);
  P(G.cyl,ir,g,0,2.95,0,.42,.8,.45);P(G.cone,ir,g,0,3.55,0,.44,.5,.44);P(G.box,basic(0xff2a10),g,0,3.0,.43,.5,.08,.06);
  const eye=glow(0xff2a10,1.1);eye.position.set(0,3,.5);g.add(eye);
  P(G.plane,M('cape'+captain,()=>lam({color:captain?0x8a0a14:0x1a0a18,side:THREE.DoubleSide})),g,0,1.7,-.45,1.3,2.4).rotation.x=.12;
  if(captain){P(G.cone,basic(0xff2020),g,0,4.1,-.1,.18,1,.18).rotation.x=-.4;const k=glow(0xffd040,1.2);k.position.set(.5,1.4,.5);g.add(k);}
  const arm=new THREE.Group();arm.position.set(.8,2.2,.1);g.add(arm);P(G.box,ir,arm,0,-.4,0,.25,.9,.25);
  P(G.box,M('blade',()=>new THREE.MeshPhongMaterial({color:0xc8c8e0,shininess:120,emissive:0x202030})),arm,0,-.6,1.2,.12,.1,2.2);P(G.box,MC.blade,arm,0,-.6,.15,.6,.12,.12);
  return addEnemy(g,{hp:captain?9:5,r:1.2*s,hitY:2*s,speed:captain?3:3.4,type:'knight',arm,eye,st:'walk',t:0,captain});}

function crookedHouse(x,z,rot,opts={}){const gy=L.ground(x,z);const g=new THREE.Group();g.position.set(x,gy-.3,z);g.rotation.set(0,rot,R(-.09,.09));world.add(g);
  const walls=['wallA','wallB','wallC','wallD'],roofs=['roofTeal','roofRed','roofPurple'];
  const wk=opts.wall||walls[Math.random()*4|0];const wall=M('w'+wk,()=>lam({map:T[wk]()}));
  const roofK=opts.roof||roofs[Math.random()*3|0];const roof=M('r'+roofK,()=>lam({map:T[roofK](3)}));
  const w=opts.w||R(5,7),d=opts.d||R(5,7);let h=opts.h||R(4.5,7.5);
  P(G.box,wall,g,0,h/2,0,w,h,d);
  if(Math.random()<.65||opts.big){const t=R(-.12,.12);const up=P(G.box,wall,g,0,h+1.4,.3,w*1.12,2.8,d*1.12);up.rotation.z=t;h+=2.8;}
  const rh=opts.big?6:R(4,7.5);const rf=P(G.cone4,roof,g,0,h+rh/2,0,Math.max(w,d)*.8,rh,Math.max(w,d)*.8);rf.rotation.y=PI/4;rf.rotation.z=R(-.12,.12);
  P(G.box,M('chim',()=>lam({map:T.stone(1,2)})),g,w*.28,h+rh*.55,d*.1,.9,rh*.8,.9);
  for(const sx of[-1,1]){P(G.plane,basic(0xffd24a),g,sx*w*.26,h*.42,d/2+.02,1,1.3);P(G.plane,basic(0xffd24a),g,sx*w*.26,h*.78,d/2+.02,.9,1.1);}
  P(G.plane,M('door',()=>lam({color:0x3a1a0a})),g,0,1.2,d/2+.02,1.3,2.4);
  g.updateMatrixWorld(true);const sp=new THREE.Vector3(w*.28,h+rh*.95,d*.1);g.localToWorld(sp);
  if(!opts.noSmoke)for(let k=0;k<3;k++){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xd8d0ff,transparent:true,depthWrite:false}));world.add(m);smoke.push({m,x:sp.x,y:sp.y,z:sp.z,o:k/3});}
  props.push(opts.pr?{x,z,r:opts.pr}:{x,z,r:Math.hypot(w,d)/2,bw:w,bd:d,ry:rot,h:h+rh*.55});return {g,h:h+rh,w,d};}
function mushroom(x,z,s,house){const gy=L.ground(x,z);const g=new THREE.Group();g.position.set(x,gy,z);g.rotation.z=R(-.1,.1);world.add(g);
  P(G.tap,M('stem',()=>lam({color:0xc8b898,emissive:0x1a1408})),g,0,1.6*s,0,.55*s,3.2*s,.55*s);
  const cap=P(G.cap,M('cap',()=>lam({map:T.mush(2,1),emissive:0x1a1250})),g,0,3.1*s,0,1.9*s,1.3*s,1.9*s);
  if(house){P(G.plane,basic(0xffcc33),g,0,1.8*s,.56*s,.5*s,.7*s);P(G.plane,basic(0xffcc33),g,0,3.6*s,1.4*s,.4*s,.5*s).rotation.x=-.5;const gl=glow(0xffaa33,1.6*s);gl.position.set(0,1.8*s,.7*s);g.add(gl);}
  props.push({x,z,r:.7*s});return g;}
function grimaceTree(x,z,s){const g=new THREE.Group();g.position.set(x,L.ground(x,z),z);g.scale.setScalar(s);world.add(g);const b=M('bark',()=>lam({map:T.bark(1,2)}));
  P(G.tap,b,g,0,6,0,1.8,12,1.8);for(let i=0;i<5;i++){const br=P(G.cone6,b,g,Math.sin(i*1.3)*1.4,10+i*.6,Math.cos(i*1.3)*1.4,.5,7,.5);br.rotation.set(Math.cos(i*1.3)*.9,0,-Math.sin(i*1.3)*.9);}
  for(const sx of[-1,1]){P(G.sph,basic(0xffa020),g,sx*.75,8,1.45,.5);P(G.sph,basic(0x000000),g,sx*.75,8,1.85,.18);P(G.box,b,g,sx*.75,8.7,1.5,1.1,.25,.4).rotation.z=sx*.4;}
  P(G.box,basic(0x100008),g,0,6.6,1.5,1.8,.7,.4);for(let i=0;i<5;i++)P(G.cone4,basic(0xf0e0c0),g,-.7+i*.35,6.85,1.7,.12,.35,.12).rotation.x=PI;
  const gl=glow(0xff8a20,3);gl.position.set(0,8,1.6);g.add(gl);props.push({x,z,r:2*s});return g;}
function knorzMesh(x,z){const g=new THREE.Group();g.position.set(x,L.ground(x,z),z);world.add(g);
  const pot=P(G.sph,M('potm',()=>lam({map:T.mush(2,1),emissive:0x140c40})),g,0,1.3,0,1.7,1.3,1.7);
  P(G.cyl,M('rim',()=>lam({color:0x5a3a20})),g,0,2.4,0,1.5,.3,1.5);
  const head=new THREE.Group();head.position.y=3.1;g.add(head);const skin=M('kskin',()=>lam({color:0xffa0a0}));
  P(G.sph,skin,head,0,0,0,.75,.7,.7);P(G.sph,M('nose',()=>lam({color:0xff4a7a,emissive:0x400010})),head,0,-.05,.75,.42);
  for(const sx of[-1,1]){P(G.sph,basic(0xffffff),head,sx*.36,.3,.55,.32,.38,.25);P(G.sph,basic(0x000000),head,sx*.36,.32,.8,.08);const ear=P(G.cone,skin,head,sx*.9,.1,0,.2,.9,.2);ear.rotation.z=-sx*1.3;
    P(G.sph,skin,g,sx*1.3,2.55,.7,.25);}
  P(G.sph,basic(0x200000),head,0,-.45,.6,.25,.2,.1);
  P(G.cone,M('beard',()=>lam({color:0xf0f0ff})),head,0,-.9,.25,.6,1.1,.5).rotation.x=PI;
  const hat=P(G.cone,M('khat',()=>lam({color:0x2a2a9a})),head,0,1.4,-.2,.65,2.6,.65);hat.rotation.x=-.25;
  return {g,head,pot};}
function wizardMesh(x,z){const g=new THREE.Group();g.position.set(x,L.ground(x,z),z);world.add(g);const robe=M('wrobe',()=>lam({map:T.robe(2),color:0xb0a0ff}));
  P(G.cone,robe,g,0,1.3,0,1.1,2.6,1.1);P(G.sph,M('skin',()=>lam({color:0xffc8a0})),g,0,2.9,0,.5);P(G.cone,M('beard2',()=>lam({color:0xc8c8d8})),g,0,2.2,.35,.5,1.4,.4).rotation.x=PI;
  const hat=P(G.cone,robe,g,0,4.3,-.2,.75,2.6,.75);hat.rotation.x=-.4;P(G.cyl,robe,g,0,3.2,0,1.2,.1,1.2);
  P(G.cyl,M('staff',()=>lam({color:0x5a3a20})),g,.9,1.8,.4,.07,3.6,.07);const orb=glow(0xffffff,2.2);orb.position.set(.9,3.7,.4);g.add(orb);P(G.sph,basic(0xe0e8ff),g,.9,3.7,.4,.25);
  props.push({x,z,r:1.2});return g;}
function fishGoblin(x,y,z,rot){const g=goblinMesh('gruen');g.position.set(x,y,z);g.rotation.y=rot;world.add(g);
  const rod=P(G.cyl,M('staff',()=>lam({color:0x5a3a20})),g,.4,2.2,1.2,.05,3,.05);rod.rotation.x=.9;
  P(G.cyl,basic(0xcccccc),g,.4,0,2.4,.015,5,.015);const b=glow(0x5ff3ff,.8);b.position.set(.4,-2.5,2.4);g.add(b);return g;}
function gothicTower(x,z,h,r,y0){const g=new THREE.Group();g.position.set(x,y0!==undefined?y0:L.ground(x,z),z);world.add(g);const dm=M('dk',()=>lam({map:T.dark(1,4)}));
  P(G.cyl,dm,g,0,h/2,0,r,h,r);P(G.cone6,dm,g,0,h+r*2,0,r*1.3,r*4,r*1.3);P(G.cone6,M('spire',()=>lam({color:0x2a0a14})),g,0,h+r*4.6,0,r*.2,r*1.6,r*.2);
  for(let i=0;i<3;i++){const a=R(0,TAU);const w=P(G.plane,basic(0xff3a20),g,Math.sin(a)*(r+.02),h*R(.4,.85),Math.cos(a)*(r+.02),r*.3,r*.6);w.rotation.y=a;}
  return g;}
function deadTree(x,z,s){const g=new THREE.Group();g.position.set(x,L.ground(x,z),z);g.scale.setScalar(s);g.rotation.y=R(0,TAU);world.add(g);const b=M('bark',()=>lam({map:T.bark(1,2)}));
  P(G.tap,b,g,0,3,0,.5,6,.5).rotation.z=R(-.15,.15);for(let i=0;i<4;i++){const br=P(G.cone6,b,g,0,4+i*.7,0,.22,4,.22);br.rotation.set(R(-1.2,1.2),0,R(-1.3,1.3));br.position.add(new THREE.Vector3(R(-.6,.6),0,R(-.6,.6)));}
  props.push({x,z,r:.6*s});}
function grave(x,z){const y=L.ground(x,z);if(!isFinite(y))return;const gm=bgroup(x,y,z,R(-.15,.15),R(0,TAU),R(-.15,.15));const st=M('gst',()=>lam({map:T.stone(1),color:0x8a8090}));
  if(Math.random()<.5){bpart('grv',G.box,st,gm,0,1.3,0,.3,2.6,.3);bpart('grv',G.box,st,gm,0,1.9,0,1.3,.3,.3);}else bpart('grv',G.box,st,gm,0,.8,0,1.2,1.6,.3);}
function spark(x,y,z){const g=new THREE.Group();g.position.set(x,y,z);world.add(g);P(G.oct,basic(0xffe27a),g,0,0,0,.45);g.add(glow(0xffaa33,2.8));pickups.push({g,kind:'spark'});return g;}
function keyPick(x,y,z){const g=new THREE.Group();g.position.set(x,y,z);world.add(g);const gm=M('goldk',()=>lam({map:T.gold(1),emissive:0x604000}));
  P(G.torus,gm,g,0,.5,0,.4);P(G.box,gm,g,0,-.3,0,.15,1.2,.15);P(G.box,gm,g,.2,-.75,0,.35,.15,.15);g.add(glow(0xffd040,2.4));pickups.push({g,kind:'key'});return g;}
function makePortal(x,y,z){const g=new THREE.Group();g.position.set(x,y,z);world.add(g);
  const ring=P(G.torus,basic(0xffc83d),g,0,2.8,0,2.4,2.4,1.2);
  const inner=P(G.circ,new THREE.MeshBasicMaterial({color:0x8a3aff,transparent:true,opacity:.6,side:THREE.DoubleSide}),g,0,2.8,0,2.2);
  const gl=glow(0xb070ff,9);gl.position.y=2.8;g.add(gl);portal={g,ring,inner,active:true};toast('Ein Tor hat sich geöffnet');return portal;}
function setupLights(sky,gr,dir){hemi=new THREE.HemisphereLight(sky,gr,1);world.add(hemi);const d=new THREE.DirectionalLight(dir,.8);d.position.set(20,40,15);world.add(d);if(typeof WORLD!=='undefined')WORLD.dir=d;}

