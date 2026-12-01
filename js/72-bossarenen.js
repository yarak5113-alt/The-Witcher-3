/* Der Fluch der Sonnenfratze — 72-bossarenen.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Bessere Bossarenen (v4.7) =====
   1) Riss (Unding) und Traumwelt sind keine Kästen mehr: Wände und Decke weg (wie die Götterarenen aus 67-arenen), darüber ein offener Himmel.
      Riss: eine schwebende Schachbrett-Insel in violetter Leere, rundherum treiben Bruchstücke von Butterbühl (Häuser, Bäume, Brunnen, ein Schaf).
      Traumwelt: schwebende Wolkeninseln unter einem pastellfarbenen Traumhimmel.
   2) Leviathan: Solange der Kampf läuft, tobt über dem Krötensee ein Gewitter (Wetter „gewitter“ mit Blitzeinschlägen).
   3) Varkhul: Alle 14 s fällt für 5 s Dunkelheit über die Gruft. Der Nachtfürst verschwindet, nur seine Augen glühen. Treffen kann man ihn trotzdem.
   4) Ignara: Ab 60 % Leben steigt im Hort immer wieder Lava. Auf den fünf Goldhaufen ist man sicher. */

/* ---------- 1) Offene Arenen: Riss und Traumwelt ---------- */
Object.assign(AR.cfg,{riss:{sky:['#04010c','#26083e','#7a2aa8'],fog:'#22083a',fn:70,ff:420,amb:0},
  traum:{sky:['#140630','#4a2a8a','#ffc8f0'],fog:'#4a2a70',fn:80,ff:440,amb:0}});
function baFrag(g,kind,x,y,z,s){const h=new THREE.Group();h.position.set(x,y,z);h.scale.setScalar(s);g.add(h);
  const wall=M('bfWall',()=>lam({color:0xe8d8b8})),roof=M('bfRoof',()=>lam({color:0xc84a3a})),wood=M('bfWood',()=>lam({color:0x6a4020})),leaf=M('bfLeaf',()=>lam({color:0x4aa83a})),
    dirt=M('bfDirt',()=>lam({color:0x5a4030,flatShading:true})),wool=M('bfWool',()=>lam({color:0xf4f0e8}));
  P(G.cone,dirt,h,0,-1.6,0,2.6,3.2,2.6).rotation.x=PI;P(G.cyl,M('bfGrass',()=>lam({color:0x6ac84a})),h,0,0,0,2.6,.3,2.6);
  if(kind===0){P(G.box,wall,h,0,1.2,0,2.4,2.2,2);P(G.cone4,roof,h,0,2.9,0,2,1.3,1.7).rotation.y=PI/4;P(G.box,wood,h,0,.7,1.01,.6,1.1,.05);}
  else if(kind===1){P(G.cyl,wood,h,0,1.2,0,.25,2.4,.25);P(G.sph,leaf,h,0,2.9,0,1.3,1.3,1.3);}
  else if(kind===2){P(G.cyl,M('bfStone',()=>lam({color:0xa8a0a8})),h,0,.5,0,.9,1,.9);for(const sx of[-1,1])P(G.cyl,wood,h,sx*.8,1.4,0,.08,1.8,.08);P(G.cone4,roof,h,0,2.6,0,1.2,.8,1.2).rotation.y=PI/4;}
  else{P(G.sph,wool,h,0,.8,0,.8,.6,.55);P(G.sph,M('bfFace',()=>lam({color:0x3a3030})),h,0,.95,.6,.3,.28,.3);for(const[a,b]of[[-.4,-.3],[.4,-.3],[-.4,.3],[.4,.3]])P(G.cyl,M('bfFace',()=>lam({color:0x3a3030})),h,a,.3,b,.07,.6,.07);}
  return h;}
AR_BUILD.riss=(R_,g)=>{const W=R_.w/2;
  /* Unterseite der Insel: ein Felskegel, der in die Leere zeigt, und ein leuchtender Rand */
  P(G.cone,M('rissRock',()=>lam({color:0x2a1a3a,flatShading:true})),g,0,-17,0,W*1.35,34,W*1.35).rotation.x=PI;
  for(let i=0;i<32;i++){const a=i/32*TAU,x=Math.sin(a)*W*1.32,z=Math.cos(a)*W*1.32;const c=P(G.oct,M('rissEdge'+(i%2),()=>basic(i%2?0xd88aff:0x7af0ff)),g,x,.2,z,.5,.8,.5);c.userData.ph=i;}
  /* Bruchstücke von Butterbühl, die durch die Leere treiben */
  for(let i=0;i<30;i++){const a=R(0,TAU),r=R(55,210),f=baFrag(g,i%4,Math.sin(a)*r,R(-70,55),Math.cos(a)*r,R(1.4,3.2));f.rotation.set(R(-.5,.5),R(0,TAU),R(-.5,.5));
    R_.arW.push({m:f,a,r,sp:R(.01,.03)*(i%2?1:-1),rs:R(.05,.2),y0:f.position.y,ph:R(0,6)});}
  /* ferne Spirale aus Sternen */
  for(let i=0;i<60;i++){const t=i/60,a=t*TAU*2.5,r=120+t*160;const s=glow(i%3?0xd88aff:0x7af0ff,R(3,7));s.position.set(Math.sin(a)*r,90+t*60,Math.cos(a)*r);g.add(s);}};
AR_BUILD.traum=(R_,g)=>{const W=R_.w/2;
  P(G.cone,M('trRock',()=>lam({color:0x6a5a8a,flatShading:true})),g,0,-14,0,W*1.3,28,W*1.3).rotation.x=PI;
  const cl=M('trCloud',()=>lam({color:0xfff0ff,emissive:0x3a2a5a,transparent:true,opacity:.9}));
  for(let i=0;i<26;i++){const a=i/26*TAU,r=W*1.25+R(-1,2);P(G.sph,cl,g,Math.sin(a)*r,-.6,Math.cos(a)*r,R(3,5),R(1.4,2.2),R(3,5));}
  /* schwebende Inseln mit Bäumen und Kristallen */
  for(let i=0;i<16;i++){const a=R(0,TAU),r=R(60,200),y=R(-40,50),s=R(1.6,4),h=new THREE.Group();h.position.set(Math.sin(a)*r,y,Math.cos(a)*r);h.scale.setScalar(s);g.add(h);
    P(G.cone,M('trRock',()=>lam({color:0x6a5a8a,flatShading:true})),h,0,-2,0,3,4,3).rotation.x=PI;P(G.cyl,M('trGrass',()=>lam({color:0x8ad8a0})),h,0,0,0,3,.3,3);
    if(i%2)P(G.oct,M('trCrys',()=>basic(0xffc8f0)),h,0,1.5,0,.6,1.4,.6);else{P(G.cyl,M('bfWood',()=>lam({color:0x6a4020})),h,0,1,0,.2,2,.2);P(G.sph,M('trLeaf',()=>lam({color:0xd8a0ff})),h,0,2.4,0,1.1,1.1,1.1);}
    for(let k=0;k<3;k++)P(G.sph,cl,h,R(-3,3),R(-3,-1),R(-3,3),R(1,2),R(.6,1),R(1,2));R_.arW.push({m:h,a,r,sp:R(.004,.012)*(i%2?1:-1),rs:.04,y0:y,ph:R(0,6)});}
  const moon=glow(0xfff0d0,70);moon.position.set(-120,150,-220);g.add(moon);};
ANIM.bossArenen=dt=>{const id=IR.on;if(id!=='riss'&&id!=='traum')return;const R_=IR.rooms[id];if(!R_||!R_.arW)return;
  for(const w of R_.arW){w.a+=w.sp*dt;w.m.position.x=Math.sin(w.a)*w.r;w.m.position.z=Math.cos(w.a)*w.r;w.m.position.y=w.y0+Math.sin(time*.4+w.ph)*3;w.m.rotation.y+=w.rs*dt;}
  if(id==='riss')for(const c of R_.g.children)if(c.userData.ph!==undefined&&c.geometry===G.oct)c.position.y=.2+Math.sin(time*2+c.userData.ph)*.25;};

/* ---------- 2) Leviathan: Gewitter über dem Krötensee ---------- */
{const _w=wxCalc;wxCalc=function(...a){if(typeof LEV!=='undefined'&&LEV.on)return'gewitter';return _w.apply(this,a);};}

/* ---------- 3) Varkhul: Dunkelheit in der Gruft ---------- */
const VK={t:9,dark:0,eyes:null,msg:0};
function vkLights(on){scene.traverse(o=>{if(!o.isLight)return;if(on){if(o.userData.vk0===undefined)o.userData.vk0=o.intensity;o.intensity=o.userData.vk0*.12;}
  else if(o.userData.vk0!==undefined){o.intensity=o.userData.vk0;delete o.userData.vk0;}});}
function vkEnd(b){if(!VK.dark)return;VK.dark=0;vkLights(false);if(b)b.g.visible=true;if(VK.eyes){world.remove(VK.eyes);VK.eyes=null;}}
ANIM.varkhulNacht=dt=>{const b=DG.on?DG.list.find(e=>e.kind==='lord'&&e.hp>0):null;
  if(!b||DG.stage<4){if(VK.dark)vkEnd(b);VK.t=9;return;}if(state!=='play')return;VK.t-=dt;
  if(!VK.dark&&VK.t<=0){VK.dark=5;VK.t=14;vkLights(true);b.g.visible=false;sfx('rumble');flash('#000',.7);
    const g=new THREE.Group();for(const s of[-1,1]){const e=glow(0xff2a4a,1.4);e.position.set(s*.45,0,0);g.add(e);}world.add(g);VK.eyes=g;
    if(!VK.msg){VK.msg=1;toast('Dunkelheit! Nur seine Augen leuchten. Ziel auf die Augen.');}}
  if(VK.dark){if(hemi)hemi.intensity=.1;const p=b.g.position;if(VK.eyes){VK.eyes.position.set(p.x,p.y+(b.hitY||4)*1.15,p.z);VK.eyes.rotation.y=b.g.rotation.y;}
    VK.dark-=dt;if(VK.dark<=0){VK.dark=.001;vkEnd(b);flash('#a040ff',.3);}}};

/* ---------- 4) Ignara: Lava im Hort ---------- */
const IL={st:'off',t:0,y:-.6,lava:null,mounds:null,hitT:0,msg:0,grp:null};
const IL_C={z:-195},IL_M=[[-22,-172],[22,-172],[-24,-214],[24,-214],[0,-190]];
function ilBuild(){if(IL.grp===FE.grp&&IL.lava)return;IL.grp=FE.grp;const g=FE.grp;
  const lm=new THREE.MeshBasicMaterial({color:0xff5a10,transparent:true,opacity:.88});IL.lava=P(G.plane,lm,g,FE.x,IL.y,IL_C.z,80,80,1);IL.lava.rotation.x=-PI/2;IL.lava.visible=false;
  const gl=glow(0xff7a20,30);gl.position.set(FE.x,2,IL_C.z);gl.visible=false;g.add(gl);IL.gl=gl;
  const gold=M('ilGold',()=>lam({color:0xffc83d,emissive:0x5a3a00}));IL.mounds=IL_M.map(([dx,z])=>{const m=P(G.cone,gold,g,FE.x+dx,.55,z,4.6,1.1,4.6);
    for(let k=0;k<6;k++)P(G.cyl,gold,g,FE.x+dx+R(-2.5,2.5),1.05,z+R(-2.5,2.5),.45,.12,.45);return{x:FE.x+dx,z};});}
const ilOn=(x,z)=>IL.mounds&&IL.mounds.some(m=>Math.hypot(x-m.x,z-m.z)<4.3);
{const _h=Hm;Hm=function(x,z){const h=_h(x,z);if(FE.on&&IL.mounds&&x>2300&&ilOn(x,z))return isFinite(h)?Math.max(h,1.1):1.1;return h;};}
ANIM.ignaraLava=dt=>{const b=FE.on?FE.list.find(e=>e.kind==='dragon'&&e.hp>0):null;
  if(FE.on&&FE.grp)ilBuild();
  if(!b||b.hp>b.max*.6){if(IL.lava&&IL.st!=='off'){IL.st='off';IL.y=-.6;IL.lava.visible=false;if(IL.gl)IL.gl.visible=false;}return;}
  if(state!=='play')return;IL.t-=dt;
  if(IL.st==='off'&&IL.t<=0){IL.st='rise';IL.t=3;IL.lava.visible=true;IL.gl.visible=true;sfx('rumble');CB.shake=Math.max(CB.shake,.5);toast(IL.msg++?'Die Lava steigt wieder!':'Ignara lässt Lava aufsteigen! Rette dich auf die Goldhaufen!');}
  else if(IL.st==='rise'){IL.y=-.6+.9*(1-Math.max(0,IL.t)/3);if(IL.t<=0){IL.st='full';IL.t=7;}}
  else if(IL.st==='full'&&IL.t<=0){IL.st='fall';IL.t=3;}
  else if(IL.st==='fall'){IL.y=.3-.9*(1-Math.max(0,IL.t)/3);if(IL.t<=0){IL.st='off';IL.t=6;IL.lava.visible=false;IL.gl.visible=false;}}
  IL.lava.position.y=IL.y;IL.lava.material.opacity=.8+Math.sin(time*4)*.08;
  if(IL.st==='full'||(IL.st==='rise'&&IL.y>.1)){IL.hitT-=dt;const pp=player.pos;
    if(IL.hitT<=0&&pp.y<IL.y+.5&&!ilOn(pp.x,pp.z)&&Math.abs(pp.x-FE.x)<40&&pp.z<-150){IL.hitT=.8;hurt(Math.max(1,Math.ceil(player.maxHp*.07))/(1+player.lv*.035));burst(pp.clone().setY(pp.y+.5),0xff6a10);}
    if(Math.random()<dt*8)burst(new THREE.Vector3(FE.x+R(-38,38),IL.y+.3,IL_C.z+R(-38,38)),0xffa040);}};

/* ---------- 5) Laubriese: Dornenring und Ranken ab halber Lebensleiste ---------- */
const LRG={g:null,t:4,on:0};
function lrClear(){if(LRG.g){world.remove(LRG.g);LRG.g=null;}LRG.on=0;}
ANIM.laubRing=dt=>{const b=enemies.find(e=>e.kind==='laub'&&e.hp>0);
  if(!b||Math.hypot(player.pos.x-LBP.x,player.pos.z-LBP.z)>70){if(LRG.on)lrClear();return;}
  if(!LRG.on&&b.hp<b.max*.5){LRG.on=1;LRG.t=3;const g=new THREE.Group();world.add(g);LRG.g=g;const th=M('lrThorn',()=>lam({color:0x2a5a1a,flatShading:true})),vn=M('lrVine',()=>lam({color:0x3a7a2a}));
    for(let i=0;i<48;i++){const a=i/48*TAU,x=LBP.x+Math.sin(a)*24,z=LBP.z+Math.cos(a)*24,y=H(x,z);const h=R(3,5.5);P(G.cyl,vn,g,x,y+h/2,z,.5,h,.5);P(G.cone,th,g,x,y+h+.6,z,.5,1.3,.5);
      if(i%2)P(G.cone,th,g,x+Math.sin(a+1.6)*.6,y+h*.6,z+Math.cos(a+1.6)*.6,.25,.9,.25).rotation.z=1.2;}
    sfx('rumble');CB.shake=Math.max(CB.shake,.6);toast('Dornen schießen aus dem Boden! Der Laubriese lässt dich nicht mehr gehen.');}
  if(!LRG.on||state!=='play')return;LRG.t-=dt;
  if(LRG.t<=0){LRG.t=R(4,6);for(let k=0;k<3;k++){const x=k?LBP.x+R(-18,18):player.pos.x,z=k?LBP.z+R(-18,18):player.pos.z,y=H(x,z);if(typeof dyMark==='function')dyMark(x,y,z,3,1);
    setTimeout(()=>{if(!LRG.on)return;burst(new THREE.Vector3(x,y+1.5,z),0x5aff6a);sfx('boom');if(Math.hypot(player.pos.x-x,player.pos.z-z)<3.2)hurt(Math.max(1,Math.ceil(player.maxHp*.1))/(1+player.lv*.035));},1000);}}};
{const _c=constrain;constrain=function(p){_c(p);if(LRG.on&&p===player.pos){const dx=p.x-LBP.x,dz=p.z-LBP.z,d=Math.hypot(dx,dz);if(d>22.5&&d<32){p.x=LBP.x+dx/d*22.5;p.z=LBP.z+dz/d*22.5;}}};}

/* ---------- 6) Zorgrimm: Feuerregen auf den Thronhof ab halber Lebensleiste ---------- */
const ZF={t:2,msg:0};
ANIM.zorFeuer=dt=>{const b=WORLD.zor;if(!b||b.hp<=0||activeBoss!==b||b.hp>b.max*.5||state!=='play')return;ZF.t-=dt;
  if(!ZF.msg){ZF.msg=1;toast('Zorgrimm brüllt in den Himmel. Es regnet Feuer!');flash('#ff6a20',.35);}
  if(ZF.t<=0){ZF.t=1.3;const x=player.pos.x+R(-4,4),z=player.pos.z+R(-4,4),y=H(x,z);if(typeof dyMark==='function')dyMark(x,y,z,3.2,1.1);
    setTimeout(()=>{burst(new THREE.Vector3(x,y+1,z),0xff7a20);sfx('boom');if(Math.hypot(player.pos.x-x,player.pos.z-z)<3.4&&state==='play')hurt(Math.max(1,Math.ceil(player.maxHp*.08))/(1+player.lv*.035));},1100);}};

/* ---------- 7) Glöckner: Die Riesenglocke betäubt ihn ---------- */
const GBL={g:null,bell:null,cd:0,sw:0,i:null,boss:null,msg:0,m2:0};
function gbClear(){if(GBL.g){world.remove(GBL.g);GBL.g=null;}if(GBL.i){inter=inter.filter(i=>i!==GBL.i);GBL.i=null;}GBL.boss=null;}
function gbBuild(b){gbClear();GBL.boss=b;const h=b.home||{x:b.g.position.x,z:b.g.position.z},x=h.x+14,z=h.z,y=H(x,z),g=new THREE.Group();g.position.set(x,isFinite(y)?y:0,z);world.add(g);GBL.g=g;
  const wd=M('gbWood',()=>lam({color:0x4a2a16}));for(const s of[-1,1])P(G.box,wd,g,s*3,4.5,0,.6,9,.6);P(G.box,wd,g,0,9,0,7,.6,.8);
  const bell=new THREE.Group();bell.position.set(0,8.7,0);g.add(bell);P(G.cone,M('gbBronze',()=>lam({color:0xb8862a,emissive:0x2a1a00})),bell,0,-2.2,0,2.4,3.6,2.4);
  const gl=glow(0xffd080,6);gl.position.y=-3;bell.add(gl);GBL.bell=bell;GBL.gl=gl;GBL.cd=0;props.push({x,z,r:1});
  GBL.i={x,z:z+2.5,r:4,label:'Die Riesenglocke schlagen',fn:()=>{if(GBL.cd>0){toast(`Die Glocke schwingt noch nach (${Math.ceil(GBL.cd)} s)`);return;}const e=GBL.boss;if(!e||e.hp<=0)return;
    GBL.cd=14;GBL.sw=1;sfx('boom');sfx('chime');CB.shake=Math.max(CB.shake,.8);flash('#ffd080',.4);e.stun=3.5;e.shield=false;burst(e.g.position.clone().setY(e.g.position.y+4),0xffd080);
    toast(GBL.m2++?'BONG! Der Glöckner taumelt.':'BONG! Sein eigenes Läuten haut den Glöckner um. Jetzt zuschlagen!');}};inter.push(GBL.i);}
ANIM.gloecknerGlocke=dt=>{const b=enemies.find(e=>e.kind==='agBoss'&&e.hp>0&&e.st!=='sleep');
  if(!b||Math.hypot(player.pos.x-b.g.position.x,player.pos.z-b.g.position.z)>120){if(GBL.g)gbClear();return;}
  if(GBL.boss!==b)gbBuild(b);if(GBL.i&&!inter.includes(GBL.i))inter.push(GBL.i);
  GBL.cd=Math.max(0,GBL.cd-dt);GBL.sw=Math.max(0,GBL.sw-dt*.4);GBL.bell.rotation.z=Math.sin(time*7)*.5*GBL.sw;GBL.gl.visible=GBL.cd<=0;
  if(!GBL.msg&&GBL.cd<=0&&state==='play'&&Math.hypot(player.pos.x-GBL.i.x,player.pos.z-GBL.i.z)<14){GBL.msg=1;toast('Eine Riesenglocke! Schlag sie (E), wenn der Glöckner nah ist.');}};

/* ---------- 8) Titan, Phase 3: Orlos Runenbrücke zur Schulter ----------
   In Phase 3 baut Orlo eine Brücke aus Runenplatten von der Wolkeninsel hinauf vor das Auge. Auf dem Vorsprung ist das Auge offen (kein Panzer).
   Grauwacht schüttelt alle 5 s: Ein Warnkreis erscheint auf dem Vorsprung, wer drin steht, wird zurück auf die Insel geschleudert. */
const TB={on:0,S:null,L:null,len:0,ux:0,uz:0,sh:null,t:4,msg:0};
function tbOff(){if(TB.g&&TB.g.parent)TB.g.parent.remove(TB.g);if(TB.sh&&TB.sh.m.parent)TB.sh.m.parent.remove(TB.sh.m);Object.assign(TB,{on:0,g:null,sh:null});}
/* Weg: vom Ostrand der Insel im Bogen außen herum nach Norden, dann gerade auf den Vorsprung vor dem Auge. Höhe steigt gleichmäßig mit der Strecke. */
function tbBuild(){const eye=tiEyePos().clone(),L=new THREE.Vector3(eye.x,Math.max(8,eye.y-4),eye.z+10),r=TI.R+3,pts=[[TI.X+TI.R-1.5,TI.Z]];
  for(let i=0;i<=10;i++){const th=PI/2+PI/2*i/10;pts.push([TI.X+Math.sin(th)*r,TI.Z+Math.cos(th)*r]);}pts.push([L.x,L.z+4.5]);
  let tot=0;const segs=[];for(let i=0;i<pts.length-1;i++){const[a,b]=[pts[i],pts[i+1]],l=Math.hypot(b[0]-a[0],b[1]-a[1]);segs.push({a,b,l,d0:tot});tot+=l;}
  for(const s of segs){s.y0=L.y*s.d0/tot;s.y1=L.y*(s.d0+s.l)/tot;}Object.assign(TB,{on:1,L,segs,t:4});
  const g=new THREE.Group();TI.grp.add(g);TB.g=g;const pm=M('tbPlate',()=>new THREE.MeshBasicMaterial({color:0xffe080,transparent:true,opacity:.85})),rm=M('tbRail',()=>basic(0x9ad8ff));
  let c=0;for(const s of segs){const n=Math.max(1,Math.ceil(s.l/1.6)),ux=(s.b[0]-s.a[0])/s.l,uz=(s.b[1]-s.a[1])/s.l;
    for(let i=0;i<n;i++){const k=(i+.5)/n,x=s.a[0]+(s.b[0]-s.a[0])*k,z=s.a[1]+(s.b[1]-s.a[1])*k,y=s.y0+(s.y1-s.y0)*k;const p=P(G.box,pm,g,x,y-.15,z,4.2,.3,1.7);p.rotation.y=Math.atan2(ux,uz);p.userData.k=(s.d0+s.l*k)/tot;
      if(c++%3===0)for(const sd of[-1,1]){const q=P(G.oct,rm,g,x+uz*sd*2.2,y+.5,z-ux*sd*2.2,.25,.5,.25);q.userData.k=p.userData.k;}}}
  P(G.cyl,M('tbLedge',()=>lam({color:0x8a8090,flatShading:true})),g,L.x,L.y-1,L.z,5.2,2,5.2);P(G.cyl,pm,g,L.x,L.y+.02,L.z,5.4,.08,5.4);const gl=glow(0xffe080,10);gl.position.copy(L);g.add(gl);
  sfx('chime');flash('#ffe080',.4);toast(TB.msg++?'Die Runenbrücke steht wieder!':'Orlo: Ich baue dir eine Runenbrücke! Sie führt außen um die Insel hinauf vor sein Auge. Dort ist er offen!');}
function tbAt(x,z){if(!TB.on)return null;if(Math.hypot(x-TB.L.x,z-TB.L.z)<5)return{y:TB.L.y,ledge:1};let best=null;
  for(const s of TB.segs){const dx=s.b[0]-s.a[0],dz=s.b[1]-s.a[1],t=((x-s.a[0])*dx+(z-s.a[1])*dz)/(s.l*s.l);if(t<-.05||t>1.05)continue;
    const px=s.a[0]+dx*t,pz=s.a[1]+dz*t;if(Math.hypot(x-px,z-pz)<2.1){const y=s.y0+(s.y1-s.y0)*Math.max(0,Math.min(1,t));if(!best||y>best.y)best={y};}}return best;}
{const _h=Hm;Hm=function(x,z){const h=_h(x,z);if(TB.on&&x>5000){const b=tbAt(x,z);if(b)return isFinite(h)?Math.max(h,b.y):b.y;}return h;};}
{const _c=constrain;constrain=function(p){const ox=p.x,oz=p.z;_c(p);if(TB.on&&p===player.pos&&ox>5000&&tbAt(ox,oz)){p.x=ox;p.z=oz;}};}
const tbOnLedge=()=>TB.on&&Math.hypot(player.pos.x-TB.L.x,player.pos.z-TB.L.z)<5&&player.pos.y>TB.L.y-1.5;
{const _tt=tiTarget;tiTarget=function(e){_tt(e);if(tbOnLedge()&&!TI.dead){e.g.position.copy(tiEyePos());e.r=6;e.hitY=0;e.shield=false;}};}
ANIM.titanBruecke=dt=>{if(!TI.on||TI.dead||TI.ph<3){if(TB.on)tbOff();return;}if(!TB.on)tbBuild();
  for(const c of TB.g.children)if(c.userData.k!==undefined)c.position.y+=Math.sin(time*3+c.userData.k*12)*.004;
  if(state!=='play')return;
  if(TB.sh){const s=TB.sh;s.t+=dt;s.m.material.opacity=.3+Math.min(.5,s.t*.6);if(s.t>1){const hit=Math.hypot(player.pos.x-s.x,player.pos.z-s.z)<3.2&&player.pos.y>TB.L.y-1.5;
      s.m.parent&&s.m.parent.remove(s.m);TB.sh=null;sfx('boom');CB.shake=Math.max(CB.shake,1);burst(new THREE.Vector3(s.x,TB.L.y+1,s.z),0xffa040);
      if(hit){hurt(tiDmg(.12));player.pos.set(TI.X+R(-6,6),2,TI.Z);player.vy=6;player.check.set(player.pos.x,0,player.pos.z);flash('#ffa040',.4);toast('Grauwacht schüttelt dich ab!');}}}
  else if(tbOnLedge()){TB.t-=dt;if(TB.t<=0){TB.t=5;const a=R(0,TAU),r=R(0,2),x=TB.L.x+Math.sin(a)*r,z=TB.L.z+Math.cos(a)*r;
      const m=new THREE.Mesh(new THREE.CircleGeometry(3.2,40),new THREE.MeshBasicMaterial({color:0xff5a3a,transparent:true,opacity:.3,depthWrite:false,side:THREE.DoubleSide}));m.rotation.x=-PI/2;m.position.set(x,TB.L.y+.1,z);TI.grp.add(m);
      TB.sh={m,t:0,x,z};sfx('roar');if(!TB.shT){TB.shT=1;toast('Er will dich abschütteln! Raus aus dem roten Kreis!');}}}
  else TB.t=Math.min(TB.t,3);};

/* ---------- 9) Nimmersatt: Der Außenring bricht weg (unter 30 % Leben) ----------
   Erst ein roter Warnring, nach 3 s stürzen Trümmer in die Leere. Danach bleibt eine Insel mit 22 m Radius, über dem Rest liegt schwarze Leere. */
const NB={st:0,t:0,g:null,cx:0,cz:-200,r:22,chunks:[]};
function nbOff(){if(NB.g&&NB.g.parent)NB.g.parent.remove(NB.g);for(const c of NB.chunks)if(c.m.parent)c.m.parent.remove(c.m);Object.assign(NB,{st:0,g:null,chunks:[]});}
ANIM.nimmBruch=dt=>{const b=SK.on?SK.list.find(e=>e.kind==='nimm'&&e.hp>0):null;if(!b){if(NB.st)nbOff();return;}NB.cx=SK.x;
  if(!NB.st&&b.hp<b.max*.3&&state==='play'){NB.st=1;NB.t=3;const g=new THREE.Group();SK.grp.add(g);NB.g=g;
    const w=new THREE.Mesh(new THREE.RingGeometry(NB.r,70,64),new THREE.MeshBasicMaterial({color:0xff3a3a,transparent:true,opacity:.25,side:THREE.DoubleSide,depthWrite:false}));w.rotation.x=-PI/2;w.position.set(NB.cx,.08,NB.cz);g.add(w);NB.warn=w;
    sfx('rumble');CB.shake=Math.max(CB.shake,.8);toast('Die Plattform zerbricht! Rein in die Mitte!');}
  if(NB.st===1){NB.t-=dt;NB.warn.material.opacity=.2+Math.abs(Math.sin(time*8))*.25;if(NB.t<=0){NB.st=2;NB.g.remove(NB.warn);
      const v=new THREE.Mesh(new THREE.RingGeometry(NB.r,72,64),new THREE.MeshBasicMaterial({color:0x02010a,side:THREE.DoubleSide}));v.rotation.x=-PI/2;v.position.set(NB.cx,.1,NB.cz);NB.g.add(v);
      const edge=new THREE.Mesh(new THREE.RingGeometry(NB.r-.3,NB.r+.3,64),new THREE.MeshBasicMaterial({color:0x9ad8ff,side:THREE.DoubleSide}));edge.rotation.x=-PI/2;edge.position.set(NB.cx,.12,NB.cz);NB.g.add(edge);
      const rm=M('nbRock',()=>lam({color:0x3a3a5a,flatShading:true}));for(let i=0;i<46;i++){const a=R(0,TAU),r=R(NB.r+2,46),m=P(G.box,rm,SK.grp,NB.cx+Math.sin(a)*r,0,NB.cz+Math.cos(a)*r,R(1.5,4),R(.6,1.2),R(1.5,4));NB.chunks.push({m,v:R(4,10),rx:R(-2,2),rz:R(-2,2)});}
      sfx('boom');CB.shake=Math.max(CB.shake,1.4);flash('#000',.5);
      const pp=player.pos,d=Math.hypot(pp.x-NB.cx,pp.z-NB.cz);if(d>NB.r-1){hurt(Math.max(1,Math.ceil(player.maxHp*.15))/(1+player.lv*.035));pp.x=NB.cx+(pp.x-NB.cx)/d*(NB.r-3);pp.z=NB.cz+(pp.z-NB.cz)/d*(NB.r-3);toast('Du stürzt fast in die Leere!');}}}
  for(let i=NB.chunks.length-1;i>=0;i--){const c=NB.chunks[i];c.v+=dt*14;c.m.position.y-=c.v*dt;c.m.rotation.x+=c.rx*dt;c.m.rotation.z+=c.rz*dt;if(c.m.position.y<-120){SK.grp.remove(c.m);NB.chunks.splice(i,1);}}};
{const _c=constrain;constrain=function(p){_c(p);if(NB.st===2&&SK.on&&p===player.pos){const dx=p.x-NB.cx,dz=p.z-NB.cz,d=Math.hypot(dx,dz),m=NB.r-1;if(d>m&&d<80){p.x=NB.cx+dx/d*m;p.z=NB.cz+dz/d*m;}}};}

/* ---------- 10) Wachberg: Flucht nach dem Sieg über das Auge (nur in der Geschichte, nicht in der Revanche) ----------
   Der Berg bricht. 30 s, um zum Eingang zu rennen (der Ausgang beim Auge ist verschüttet), Felsen fallen. Zu langsam: der Berg spuckt dich aus (viel Schaden). */
const AE={on:0,t:0,rt:0,done:null,hud:null};
function aeHud(){let h=$('aeHud');if(!h){h=document.createElement('div');h.id='aeHud';h.style.cssText='position:fixed;top:64px;left:50%;transform:translateX(-50%);padding:6px 16px;border-radius:12px;background:rgba(30,10,0,.8);border:1px solid #ff9a3a;color:#ffd080;font-size:18px;z-index:30;pointer-events:none';document.body.appendChild(h);}
  h.hidden=!AE.on;if(AE.on)h.textContent=`Der Berg stürzt ein! Raus hier: ${Math.ceil(AE.t)} s`;}
ANIM.augeFlucht=dt=>{const b=AK.boss;
  if(!AK.on){if(AE.on){AE.on=0;aeHud();}return;}
  if(!AE.on&&b&&b.hp<=0&&AE.done!==b&&state==='play'&&!(typeof RV!=='undefined'&&RV.on)){AE.done=b;AE.on=1;AE.t=30;AE.rt=0;if(AK.exit2)inter=inter.filter(i=>i!==AK.exit2);
    sfx('rumble');CB.shake=Math.max(CB.shake,1.2);flash('#5a3a1a',.5);toast('Der Ausgang beim Auge ist verschüttet! Lauf zurück zum Eingang!');}
  if(!AE.on)return;aeHud();if(state!=='play')return;AE.t-=dt;AE.rt-=dt;CB.shake=Math.max(CB.shake,.25);
  if(AE.rt<=0){AE.rt=.6;for(let k=0;k<2;k++){const x=player.pos.x+R(-4,4)+(k?R(-8,8):0),z=player.pos.z+R(-6,2);if(typeof dyMark==='function')dyMark(x,0,z,2.6,.9);
      setTimeout(()=>{if(!AE.on)return;burst(new THREE.Vector3(x,1,z),0x8a6a4a);sfx('boom');if(Math.hypot(player.pos.x-x,player.pos.z-z)<2.8)hurt(Math.max(1,Math.ceil(player.maxHp*.08))/(1+player.lv*.035));},900);}}
  if(AE.t<=0){AE.on=0;aeHud();hurt(Math.max(1,Math.ceil(player.maxHp*.35))/(1+player.lv*.035));flash('#000',1);toast('Der Berg spuckt dich aus. Autsch.');leaveAK(true);}};

/* ---------- 11) Unding: Die Welt steht kopf ----------
   Bei jedem Phasenwechsel und danach alle 30 s steht das Bild für 6 s auf dem Kopf. Steuerung bleibt gleich, nur die Sicht kippt. */
const UF={on:0,t:0,ph:1,nx:30};
function ufSet(on){UF.on=on?6:0;camera.up.set(0,on?-1:1,0);}
ANIM.undingKopf=dt=>{const e=(typeof UD!=='undefined'&&IR.on==='riss')?UD.e:null;
  if(!e||e.hp<=0){if(UF.on||camera.up.y<0)ufSet(false);UF.ph=1;UF.nx=30;return;}
  const ph=e.hp>e.max*.66?1:e.hp>e.max*.33?2:3;if(state!=='play')return;
  if(ph!==UF.ph){UF.ph=ph;ufSet(true);UF.nx=30;flash('#d88aff',.5);sfx('wake');toast('Das Unding kippt die Welt!');}
  else if(ph===3&&!UF.on){UF.nx-=dt;if(UF.nx<=0){UF.nx=30;ufSet(true);flash('#d88aff',.4);sfx('wake');}}
  if(UF.on){UF.on-=dt;if(UF.on<=0){ufSet(false);flash('#ffffff',.3);}}};
