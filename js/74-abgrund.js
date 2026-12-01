/* Der Fluch der Sonnenfratze — 74-abgrund.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Endgame (v4.8): Der Abgrund der Ewigkeit, Göttliche Rüstung, stärkerer Zeus =====
   1) Der Abgrund (ab Stufe 80): Portal bei der Schattengruft. Offene Arena über einer schwarzen Leere. Drei Wellen übertrieben harter Gegner,
      dann der Ewige Schatten. Tod oder Hinausgehen beendet den Lauf. Erster Sieg: die Abgrundklinge (stärkste Waffe), danach Gold und mythische Beute.
      Abgrundklinge: Jeder Treffer hat 25 % Chance auf eine Schattenexplosion (60 % des Treffers an alle Gegner im Umkreis von 7 m, heilt 2 % Herzen).
   2) Göttliche Rüstung: Ares → Helm, Poseidon → Rüstung, Hades → Amulett. Gibt es beim (ersten) Sieg, wer die Götter schon besiegt hat, bekommt sie nachgeliefert.
   3) Zeus trifft 2,2-mal so hart. Jedes getragene Götterteil: −20 % seines Schadens, +15 % eigener Schaden gegen ihn, volles Set zusätzlich +20 %. */

/* ---------- 2) Göttliche Rüstung ---------- */
const DIV={ares:{slot:'hut',name:'Kriegshelm des Ares',st:{hp:28,def:22,krit:22,mp:30,dmg:18},col:'#ff5a3a'},
  poseidon:{slot:'robe',name:'Gezeitenpanzer des Poseidon',st:{def:72,hp:36,regen:105,krit:14,spd:10},col:'#5ad8ff'},
  hades:{slot:'amu',name:'Seelenstein des Hades',st:{mp:66,regen:125,dmg:20,krit:22,hp:14},col:'#5aff9a'}};
function divItem(id){const D=DIV[id];return{id:RPG.uid++,slot:D.slot,r:7,div:id,set:'goetter',name:D.name,st:Object.assign({},D.st),lvl:20,val:150000};}
const divCount=()=>Object.values(RPG.eq||{}).filter(it=>it&&it.div).length;
function divGive(id,drop){F.divG=F.divG||{};if(F.divG[id])return;F.divG[id]=1;const it=divItem(id),D=DIV[id];
  if(drop&&IR.on&&IR.rooms[IR.on]){const R_=IR.rooms[IR.on];dropItem(it,R_.x,R_.z-2);}else addItem(it);
  if(typeof agBanner==='function')agBanner('GÖTTLICHE RÜSTUNG',D.name+` · Teil ${Object.keys(F.divG).length}/3 gegen Zeus`,D.col,4);sfx('levelup');save();}
{const _gw=godWin;godWin=function(){const id=GD.id;const r=_gw.apply(this,arguments);if(DIV[id])setTimeout(()=>divGive(id,true),2600);return r;};}
let divCheckT=3;ANIM.goettlicheRuestung=dt=>{if(state!=='play'||!F||typeof olG!=='function')return;divCheckT-=dt;if(divCheckT>0)return;divCheckT=5;
  for(const id in DIV)if(olG()[id]&&!(F.divG||{})[id]){divGive(id,false);toast(`Hermes bringt dir nachträglich ein Geschenk der Götter: ${DIV[id].name}.`);break;}};
/* v4.11: Seltenheit Göttlich, stärker als das Morgenrot-Set. Setbonus: +8 % Schaden je Teil, alle drei: 12 % weniger Schaden überall.
   Alte Götterteile werden auf die neuen Werte gehoben. devin.h27e bekommt alle drei einmalig neu. */
{const _hm=hitMul;hitMul=function(e){return _hm(e)*(1+.08*divCount());};}
{const _h=hurt;hurt=function(n){if(n>0&&divCount()>=3)n*=.88;return _h(n);};}
let divFixT=2;ANIM.goetterUpdate=dt=>{if(state!=='play'||!F||F.divV>=2)return;divFixT-=dt;if(divFixT>0)return;F.divV=2;let ch=0;
  for(const it of RPG.inv.concat(Object.values(RPG.eq)))if(it&&it.div&&DIV[it.div]){Object.assign(it,{r:7,set:'goetter',lvl:20,val:150000,st:Object.assign({},DIV[it.div].st)});ch++;}
  if(/^devin\.h27e$/i.test(customName()||'')&&!F.divRe){F.divRe=1;F.divG=F.divG||{};
    for(const id in DIV){if(!RPG.inv.concat(Object.values(RPG.eq)).some(it=>it&&it.div===id))addItem(divItem(id));F.divG[id]=1;}
    if(typeof agBanner==='function')agBanner('GÖTTLICHE RÜSTUNG','Ares, Poseidon und Hades schicken dir ihre Rüstung',RAR[7].c,4);sfx('levelup');ch++;}
  if(ch){recomputeStats();save();}};
/* ---------- 3) Zeus härter, Götterteile helfen ---------- */
const zeusOn=()=>IR.on==='gipfel'&&typeof GD!=='undefined'&&GD.e&&GD.id==='zeus'&&GD.e.hp>0;
{const _h=hurt;hurt=function(n){if(zeusOn()&&n>0)n=n*2.2*(1-.2*divCount());return _h(n);};}
{const _hm=hitMul;hitMul=function(e){const m=_hm(e);if(e&&zeusOn()&&e===GD.e){const c=divCount();return m*(1+.15*c+(c>=3?.2:0));}return m;};}
{let zt=0;ANIM.zeusHinweis=dt=>{if(!zeusOn()){zt=0;return;}if(zt)return;zt=1;const c=divCount();
  toast(c>=3?'Die Göttliche Rüstung glüht. Zeus kann dir kaum etwas anhaben!':c?`Du trägst ${c}/3 Teile der Göttlichen Rüstung. Zeus trifft trotzdem hart.`:'Zeus trifft ohne Göttliche Rüstung vernichtend. Hol dir die Teile von Ares, Poseidon und Hades!');};}

/* ---------- 1) Der Abgrund der Ewigkeit ---------- */
const AB_LV=80,AB={on:0,w:0,list:[],boss:null,adds:[],waves:[],night:0,nT:20,done:0,spot:null,poi:null};
const abN='Der Ewige Schatten';
function abKlinge(){return{id:RPG.uid++,slot:'stab',r:4,kind:'abgrund',name:'Abgrundklinge',st:{dmg:95,krit:30,spd:15,hp:12,regen:80},lvl:15,val:250000};}
WPN_MDL.abgrund='w_weltenspalter';
const abD=f=>Math.max(1,Math.ceil(player.maxHp*f))/(1+player.lv*.02);
function abFloor(){return tex('abFloor',128,128,(g,w,h)=>{g.fillStyle='#0a0612';g.fillRect(0,0,w,h);g.strokeStyle='rgba(160,60,255,.35)';g.lineWidth=2;
  for(let i=0;i<14;i++){g.beginPath();g.moveTo(Math.random()*w,Math.random()*h);for(let k=0;k<4;k++)g.lineTo(Math.random()*w,Math.random()*h);g.stroke();}});}
irRoom({id:'abgrund',name:'Der Abgrund der Ewigkeit',w:64,d:64,h:40,fog:'#06020c',wall:abFloor,floor:abFloor,
  deco:(R_,g)=>{g.add(new THREE.HemisphereLight(0xb08aff,0x100418,.7));const l=new THREE.PointLight(0xff3a6a,1.4,90,1);l.position.set(0,24,0);g.add(l);},
  enter:(R_)=>{if(AB.on)setTimeout(()=>{if(AB.on&&IR.on==='abgrund')abWave();},2200);},leave:()=>{if(AB.on&&!AB.done)toast('Du fliehst aus dem Abgrund. Der Lauf ist vorbei.');abClear();}});
Object.assign(AR.cfg,{abgrund:{sky:['#000000','#12041e','#4a0a2a'],fog:'#0a0310',fn:50,ff:340,amb:0}});
AR_BUILD.abgrund=(R_,g)=>{const W=R_.w/2,rk=M('abRock',()=>lam({color:0x16101e,flatShading:true})),cr=M('abCrys',()=>basic(0xa040ff));
  P(G.cone,rk,g,0,-20,0,W*1.4,40,W*1.4).rotation.x=PI;
  for(let i=0;i<40;i++){const a=i/40*TAU,x=Math.sin(a)*W*1.3,z=Math.cos(a)*W*1.3;if(Math.abs(x)<5&&z>0)continue;const h=R(4,14);P(G.cone,rk,g,x,h/2,z,R(1,2.2),h,R(1,2.2));if(i%4===0)P(G.oct,cr,g,x,h+1.2,z,.6,1.2,.6);}
  for(let i=0;i<18;i++){const a=R(0,TAU),r=R(80,240),h=R(40,140);P(G.cone,rk,g,Math.sin(a)*r,h/2-60,Math.cos(a)*r,R(6,14),h,R(6,14));}
  const moon=glow(0xff2a5a,80);moon.position.set(0,120,-260);g.add(moon);};
/* Portal bei der Schattengruft: freie, flache Stelle wird beim Weltaufbau gesucht */
function abSpot(){const ok=(x,z)=>{const h=H(x,z);if(!isFinite(h)||isWater(x,z))return 1e9;let lo=h,hi=h;for(let a=0;a<8;a++){const hh=H(x+Math.sin(a)*5,z+Math.cos(a)*5);if(!isFinite(hh))return 1e9;lo=Math.min(lo,hh);hi=Math.max(hi,hh);}
    for(const p of props)if(Math.hypot(p.x-x,p.z-z)<7+(p.r||0))return 1e9;for(const s of SHRINES)if(Math.hypot(s[1]-x,s[2]-z)<14)return 1e9;return hi-lo;};
  let best=null;for(let r=40;r<=90;r+=5)for(let a=0;a<36;a++){const x=GRUFT.x+Math.sin(a/36*TAU)*r,z=GRUFT.z+Math.cos(a/36*TAU)*r,s=ok(x,z);if(s<1e8&&(!best||s<best[0]))best=[s,x,z];}
  return best?{x:best[1],z:best[2]}:{x:GRUFT.x-50,z:GRUFT.z+40};}
function abPortal(){const S=abSpot();AB.spot=S;const y=H(S.x,S.z),g=new THREE.Group();g.position.set(S.x,isFinite(y)?y:0,S.z);world.add(g);
  const rk=M('abRock',()=>lam({color:0x16101e,flatShading:true}));for(const s of[-1,1]){P(G.box,rk,g,s*3,3.5,0,1.2,7,1.2);P(G.oct,M('abCrys',()=>basic(0xa040ff)),g,s*3,7.6,0,.5,1,.5);}P(G.box,rk,g,0,7,0,7.4,1,1.4);
  const c=P(G.circ,new THREE.MeshBasicMaterial({color:0x10001a,transparent:true,opacity:.92,side:THREE.DoubleSide}),g,0,3.4,0,2.6,3.2,1);AB.pc=c;g.add(glow(0xa040ff,10));AB.pg=g;props.push({x:S.x+3,z:S.z,r:.8},{x:S.x-3,z:S.z,r:.8});
  inter.push({x:S.x,z:S.z+2,r:3.5,label:'Der Abgrund der Ewigkeit',fn:abEnter});
  if(!AB.poi){AB.poi=['Der Abgrund (ab Stufe 80)',S.x,S.z,'danger'];MAP_POI.push(AB.poi);}else{AB.poi[1]=S.x;AB.poi[2]=S.z;}}
{const _ba=buildAll;buildAll=function(...a){const r=_ba(...a);try{abPortal();}catch(e){console.error(e);}return r;};}
ANIM.abgrundPortal=dt=>{if(AB.pg&&AB.pg.parent){AB.pc.rotation.z+=dt*.8;AB.pc.material.opacity=.8+Math.sin(time*2.5)*.12;}};
function abEnter(){if(player.lv<AB_LV){dialog([[N.fen,'Aus dem Portal weht eine Kälte, die mir die Zähne klappern lässt. Da drin wartet etwas Uraltes.'],[N.nar,`Der Abgrund lässt nur Helden ab Stufe ${AB_LV} durch. Du bist Stufe ${player.lv}.`]]);return;}
  if(activeBoss||IR.on)return;const first=!F.abK;
  dialog([[N.nar,'Hinter dem Portal ist nichts. Kein Boden, kein Himmel, nur eine Insel aus schwarzem Stein über einer endlosen Leere.'],
    [abN,first?'Ein Hut. Nach all den Jahrtausenden kommt ein Hut. Weißt du, was hier unten wartet, kleiner Zauberer? Ich. Seit vor der ersten Sonne.':'Du schon wieder. Diesmal fällst du.'],
    [N.fen,'Ich hab Götter besiegt. Was kann da noch kommen?'],[abN,'Alles, wovor sich die Götter fürchten.']],()=>{
    Object.assign(AB,{on:1,w:0,list:[],boss:null,adds:[],waves:[],night:0,nT:20,done:0,pend:0});IR.rooms.abgrund.out={x:AB.spot.x,z:AB.spot.z+5,ry:0};player.hp=player.maxHp;flash('#a040ff',1);sfx('wake');enterRoom('abgrund');
    if(typeof agBanner==='function')agBanner('DER ABGRUND DER EWIGKEIT','Drei Wellen, dann der Ewige Schatten. Kein Zurück.','#c08aff',4);});}
const abPd=()=>Math.max(1,totalDmg()*dmgMul());
function abMob(kind,x,z){const pd=abPd(),o={noRespawn:1,aggro:1,aggroT:1e9,xp:Math.round(xpNeed(player.lv)*.05),gold:400,lootTier:13};let e;
  if(kind==='g')e=golemE(x,z,Object.assign(o,{hp:Math.round(pd*70),name:'Abgrundkoloss'}));else if(kind==='s')e=skelE(x,z,Object.assign(o,{hp:Math.round(pd*38),name:'Schattenkrieger',speed:6}));
  else e=ghostE(x,z,Object.assign(o,{hp:Math.round(pd*26),name:'Leerengeist',speed:8}));
  e.max=e.hp;e.dmg=Math.max(2,Math.ceil(player.maxHp*.11));e.elite=1;e.ab=1;const gl=glow(0xa040ff,2.6);gl.position.y=(e.hitY||1.5)+.8;e.g.add(gl);AB.list.push(e);burst(e.g.position.clone().setY(2),0xa040ff);return e;}
function abWave(){if(!AB.on||IR.on!=='abgrund')return;const R_=IR.rooms.abgrund;AB.w++;sfx('roar');flash('#a040ff',.35);CB.shake=Math.max(CB.shake,.6);
  const ring=(n,r,k)=>{for(let i=0;i<n;i++){const a=i/n*TAU+R(-.1,.1);abMob(k,R_.x+Math.sin(a)*r,R_.z+Math.cos(a)*r);}};
  if(AB.w===1){ring(8,20,'s');toast('Welle 1 von 3: Schattenkrieger!');}
  else if(AB.w===2){ring(3,18,'g');ring(6,24,'v');toast('Welle 2 von 3: Kolosse und Leerengeister!');}
  else if(AB.w===3){ring(4,16,'g');ring(6,22,'s');ring(4,26,'v');toast('Welle 3 von 3: Alles, was der Abgrund hat!');}
  else abBoss();}
function abBoss(){const R_=IR.rooms.abgrund,pd=abPd(),hp=Math.max(250000,Math.round(pd*900));
  const e=mdlEnemy('nachtfuerst',R_.x,R_.z-14,{kind:'abBoss',name:abN,hp,r:3.4,hitY:5,speed:4.2,dmg:3,xp:Math.round(xpNeed(player.lv)*1.5),gold:30000,ai:abAI,elite:1,noRespawn:1,aggro:1,aggroT:1e9,fbH:9,fbW:3});
  e.max=hp;e.noDyn=1;e.cd=2.5;e.st='walk';e.t=0;e.hitsT=[];AB.boss=e;
  withMdl('nachtfuerst',()=>{const c=e.g.children.filter(o=>o.type==='Group'||o.type==='Object3D').pop();if(!c)return;const bb=new THREE.Box3().setFromObject(c),sz=bb.getSize(new THREE.Vector3());c.scale.multiplyScalar(9/Math.max(.01,sz.y));
    c.traverse(o=>{if(o.isMesh&&o.material&&o.material.color){o.material=o.material.clone();o.material.color.multiplyScalar(.25);if(o.material.emissive)o.material.emissive.setHex(0x2a0040);}});});
  const au=glow(0xa040ff,16);au.position.y=5;e.g.add(au);e.aura=au;showBoss(e);sfx('roar');CB.shake=Math.max(CB.shake,1.2);flash('#000',.9);
  if(typeof agBanner==='function')agBanner(abN.toUpperCase(),'Älter als die Sonne','#c08aff',3.5);}
function abAI(e,dt){if(IR.on!=='abgrund'||AB.boss!==e)return;const R_=IR.rooms.abgrund,p=e.g.position,pp=player.pos,dx=pp.x-p.x,dz=pp.z-p.z,dist=Math.hypot(dx,dz)||1;e.t+=dt;e.cd-=dt;
  const rage=e.hp<e.max*.4;if(rage&&!e.rg){e.rg=1;flash('#ff2a5a',.6);sfx('roar');toast(`${abN}: GENUG GESPIELT.`);if(e.aura)e.aura.scale.multiplyScalar(1.6);}
  e.g.rotation.y=Math.atan2(dx,dz);
  if(e.st==='leap'){const k=Math.min(1,e.t/.6);p.x=e.lf.x+(e.lt.x-e.lf.x)*k;p.z=e.lf.z+(e.lt.z-e.lf.z)*k;p.y=Math.sin(k*PI)*8;
    if(k>=1){e.st='walk';p.y=0;CB.shake=Math.max(CB.shake,1.2);sfx('boom');burst(p.clone().setY(1),0xa040ff);if(Math.hypot(pp.x-p.x,pp.z-p.z)<6.5)hurt(abD(.3));}return;}
  p.y=0;if(e.st==='walk'){const sp=e.speed*(rage?1.45:1);if(dist>4.5){p.x+=dx/dist*sp*dt;p.z+=dz/dist*sp*dt;}const ox=p.x-R_.x,oz=p.z-R_.z,od=Math.hypot(ox,oz);if(od>28){p.x=R_.x+ox/od*28;p.z=R_.z+oz/od*28;}
    if(e.cd<=0){e.cd=rage?1.25:1.9;const pool=rage?['slam','fan','rift','nova','fan','slam','shades']:['slam','fan','rift','nova','shades'];abAttack(e,pick(pool),rage);if(rage&&Math.random()<.4)setTimeout(()=>{if(AB.boss===e&&e.hp>0)abAttack(e,pick(['fan','rift']),rage);},600);}}}
function abAttack(e,a,rage){const p=e.g.position,pp=player.pos;
  if(a==='slam'){if(typeof dyMark==='function')dyMark(pp.x,0,pp.z,6.2,.85);e.st='wind';setTimeout(()=>{if(e.hp>0&&AB.boss===e&&e.st==='wind'){e.st='leap';e.t=0;e.lf=p.clone();e.lt=new THREE.Vector3(pp.x,0,pp.z);}},250);}
  else if(a==='fan'){const n=rage?21:15,from=p.clone().setY(4),base=leadDir(from,22,1);for(let k=0;k<n;k++)enemyShot(from,base.clone().applyAxisAngle(_UPV,(k-(n-1)/2)*.12).multiplyScalar(22),0xa040ff,1.3,0,abD(.12));sfx('mshot');}
  else if(a==='rift'){const n=rage?7:5;for(let k=0;k<n;k++)setTimeout(()=>{if(AB.boss!==e||e.hp<=0)return;const x=player.pos.x+R(-2.5,2.5),z=player.pos.z+R(-2.5,2.5);if(typeof dyMark==='function')dyMark(x,0,z,3.4,.85);
      setTimeout(()=>{if(AB.boss!==e)return;burst(new THREE.Vector3(x,1,z),0xa040ff);sfx('zap');if(Math.hypot(player.pos.x-x,player.pos.z-z)<3.6)hurt(abD(.2));},850);},k*330);}
  else if(a==='nova'){const m=new THREE.Mesh(new THREE.RingGeometry(.92,1,64),new THREE.MeshBasicMaterial({color:0xa040ff,transparent:true,opacity:.9,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));
    m.rotation.x=-PI/2;m.position.set(p.x,.4,p.z);world.add(m);AB.waves.push({m,t:0,x:p.x,z:p.z,hit:0});sfx('boom');}
  else if(a==='shades'){if(AB.adds.filter(o=>o.hp>0).length>=6)return abAttack(e,'fan',rage);for(let k=0;k<3;k++){const an=R(0,TAU),o=ghostE(p.x+Math.sin(an)*7,p.z+Math.cos(an)*7,{hp:Math.round(abPd()*10),xp:20,gold:5});
      o.noRespawn=1;o.aggro=1;o.aggroT=1e9;o.dmg=Math.max(2,Math.ceil(player.maxHp*.08));AB.adds.push(o);}toast('Schatten lösen sich aus ihm!');}}
function abClear(){for(const e of AB.list.concat(AB.adds))if(e.hp>0){e.hp=0;if(e.g.parent)e.g.parent.remove(e.g);}if(AB.boss&&AB.boss.hp>0){AB.boss.hp=0;if(AB.boss.g.parent)AB.boss.g.parent.remove(AB.boss.g);}
  for(const w of AB.waves)world.remove(w.m);if(AB.night&&typeof vkLights==='function')vkLights(false);Object.assign(AB,{on:0,list:[],adds:[],waves:[],boss:null,night:0});
  if(activeBoss&&activeBoss.kind==='abBoss'){activeBoss=null;$('boss').hidden=true;}}
function abWin(){const R_=IR.rooms.abgrund;AB.done=1;F.abK=(F.abK|0)+1;const first=F.abK===1;for(const o of AB.adds)if(o.hp>0){o.hp=0;world.remove(o.g);}AB.adds=[];
  if(AB.night){vkLights(false);AB.night=0;}if(activeBoss&&activeBoss.kind==='abBoss'){activeBoss=null;$('boss').hidden=true;}flash('#ffffff',1);sfx('levelup');CB.slow=.2;CB.slowT=1.6;
  if(first)dropItem(abKlinge(),R_.x,R_.z-6);for(let i=0;i<2;i++)dropItem(makeItem(13,4),R_.x+R(-3,3),R_.z-4);grant(0,first?50000:20000,'');
  if(typeof agBanner==='function')agBanner('DER ABGRUND SCHWEIGT',first?'Die Abgrundklinge gehört dir':`${F.abK}. Sieg im Abgrund`,'#c08aff',4.5);
  setTimeout(()=>dialog(first?[[abN,'Ein … Hut …'],[N.nar,'Der Ewige Schatten zerfällt zu schwarzem Staub. Wo er stand, steckt eine Klinge im Stein. Sie ist so dunkel, dass sie das Licht um sich herum verschluckt.'],[N.fen,'Ich glaube, die nehme ich mit. Vorsichtig.']]
    :[[N.nar,'Der Ewige Schatten zerfällt. Irgendwo in der Leere lacht er schon wieder.']],()=>{AB.on=0;save();}),1500);save();}
ANIM.abgrund=dt=>{
  for(let i=AB.waves.length-1;i>=0;i--){const w=AB.waves[i];w.t+=dt;const r=.5+w.t*13;w.m.scale.set(r,r,1);w.m.material.opacity=Math.max(0,.9-w.t*.25);
    const d=Math.hypot(player.pos.x-w.x,player.pos.z-w.z);if(!w.hit&&Math.abs(d-r)<1.2&&player.pos.y<1.2&&state==='play'){w.hit=1;hurt(abD(.18));}if(r>34){world.remove(w.m);AB.waves.splice(i,1);}}
  if(!AB.on||AB.done||IR.on!=='abgrund'||state!=='play')return;
  if(AB.w>0&&AB.w<=3&&!AB.pend&&AB.list.every(e=>e.hp<=0)){AB.list=[];AB.pend=1;player.hp=Math.min(player.maxHp,player.hp+Math.ceil(player.maxHp*.2));feed('Der Abgrund atmet kurz durch: +20 % Herzen','#c08aff');
    setTimeout(()=>{AB.pend=0;if(AB.on&&!AB.done)abWave();},AB.w===3?3000:2000);}
  const b=AB.boss;if(!b)return;if(b.hp<=0){abWin();return;}
  /* Ewige Nacht: alle 20 s für 4 s fast völlige Dunkelheit, dazu Risse */
  AB.nT-=dt;if(!AB.night&&AB.nT<=0){AB.night=4;AB.nT=b.hp<b.max*.4?14:20;vkLights(true);sfx('rumble');flash('#000',.8);toast('Ewige Nacht!');abAttack(b,'rift',true);}
  if(AB.night){if(hemi)hemi.intensity=.08;AB.night-=dt;if(AB.night<=0){AB.night=0;vkLights(false);}}};
/* Tod im Abgrund: man landet am Brunnen, der Raum bleibt offen. Lauf beenden und Raum schließen. */
ANIM.abgrundTod=dt=>{if(IR.on==='abgrund'){const R_=IR.rooms.abgrund;if(Math.hypot(player.pos.x-R_.x,player.pos.z-R_.z)>200){const r=IR.rooms.abgrund;r.g.visible=false;IR.on=null;if(r.leave)r.leave(r);}}};
/* Abgrundklinge: Schattenexplosion */
{const _oh=onHit;onHit=function(e,v,crit){const r=_oh.apply(this,arguments);const it=RPG.eq&&RPG.eq.stab;
  if(it&&it.kind==='abgrund'&&e&&e.type!=='static'&&e.g&&v>0&&Math.random()<.25){const c=e.g.position;burst(c.clone().setY(c.y+2),0xa040ff);sfx('boom');
    for(const o of enemies){if(o===e||o.hp<=0||o.type==='static'||o.shield)continue;if(Math.hypot(o.g.position.x-c.x,o.g.position.z-c.z)>7)continue;o.hp-=v*.6;if(typeof flashE==='function')flashE(o);if(o.hp<=0)killE(o);}
    player.hp=Math.min(player.maxHp,player.hp+Math.max(1,Math.ceil(player.maxHp*.02)));updHUD();}return r;};}
