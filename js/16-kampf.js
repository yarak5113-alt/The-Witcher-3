/* Der Fluch der Sonnenfratze — 16-kampf.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===================== KAMPF 2.0 ===================== */
/* Ausweichrolle mit Ausdauer, Trefferstopp, Rückstoß, Aufblitzen, Kamerawackeln, Warnkreise vor schweren Schlägen,
   eigener Kampfstil je Klasse und wachere Gegner (Gruppen-Alarm, Ausweichen, vorausschauendes Zielen). */
const CB={st:100,stT:0,roll:0,back:0,rdx:0,rdz:0,perfect:0,konter:0,ambush:0,hs:0,slow:1,slowT:0,shake:0,combo:0,comboT:-9,swing:0,swingMax:1,
  charge:-1,chargeG:null,hits:0,pv:new THREE.Vector3(),lp:null,proj:[],fl:[],vfx:[],tels:new Map()};
const ROLL_T=.4,ROLL_COST=30,ROLL_SPD=17;
{const bar=document.createElement('div');bar.className='mpbar';bar.style.marginTop='2px';bar.title='Ausdauer (Ausweichrolle)';const f=document.createElement('div');f.id='stf';f.style.background='#7dff8a';f.style.width='100%';bar.appendChild(f);
  const mp=$('mpf').parentNode;mp.parentNode.insertBefore(bar,mp.nextSibling);}
const WHITE_M=new THREE.MeshBasicMaterial({color:0xffffff});
/* ---------- Ausweichrolle ---------- */
function dodge(){if(state!=='play'||CB.roll>0||riding)return;if(CB.st<ROLL_COST){toast('Zu erschöpft zum Ausweichen');beep(160,.1,'square',.03);return;}
  CB.st-=ROLL_COST;CB.stT=.8;CB.roll=ROLL_T;CB.perfect=0;
  const ix=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+stick.x,iz=(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0)+stick.y;
  let dx,dz;if(Math.hypot(ix,iz)>.1){const fx_=-Math.sin(camYaw),fz=-Math.cos(camYaw),rx=Math.cos(camYaw),rz=-Math.sin(camYaw);dx=rx*ix-fx_*iz;dz=rz*ix-fz*iz;CB.back=0;}
  else{dx=-Math.sin(player.rot);dz=-Math.cos(player.rot);CB.back=1;}
  const l=Math.hypot(dx,dz)||1;CB.rdx=dx/l;CB.rdz=dz/l;if(!CB.back)player.rot=Math.atan2(CB.rdx,CB.rdz);
  if(player.cls==='strolch')CB.ambush=1.3;beep(300,.12,'triangle',.05);}
function perfectDodge(){CB.perfect=1;CB.konter=3;CB.slow=.3;CB.slowT=.45;CB.st=Math.min(100,CB.st+ROLL_COST);flash('#ffffff',.22);beep(1400,.15,'sine',.06);setTimeout(()=>beep(1900,.12,'sine',.05),90);
  feed('Perfekt ausgewichen! Konter +60 %','#ffffff');}
/* Shift kurz antippen = Rolle, Shift halten = Sprint */
let shiftT=-1;addEventListener('keydown',e=>{if((e.code==='ShiftLeft'||e.code==='ShiftRight')&&!e.repeat)shiftT=performance.now();});
addEventListener('keyup',e=>{if((e.code==='ShiftLeft'||e.code==='ShiftRight')&&shiftT>=0){if(performance.now()-shiftT<220&&state==='play')dodge();shiftT=-1;}});
cv.addEventListener('pointerdown',e=>{if(e.button===2&&state==='play'){dodge();e.preventDefault();}});
addEventListener('pointerup',e=>{if(e.button===2){drag=null;e.stopImmediatePropagation();}},true);
if(touchMode){const t=$('bJump'),b=document.createElement('div');b.className=t.className;b.id='bDodge';b.textContent='Rolle';t.parentNode.insertBefore(b,t.nextSibling);
  b.addEventListener('pointerdown',e=>{e.stopPropagation();dodge();});}
{const _h=hurt;hurt=function(n){if(state==='play'&&CB.roll>0){if(!CB.perfect&&CB.roll>ROLL_T-.24)perfectDodge();return;}
  if(n>0)n=Math.max(1,Math.round(n*(1+player.lv*.035)));/* Gegner treffen mit steigender Stufe härter */const hp0=player.hp;_h(n);if(player.hp<hp0){CB.shake=Math.max(CB.shake,.45);CB.hs=Math.max(CB.hs,.07);}};}
/* ---------- Treffer ---------- */
function behind(e){const p=e.g.position,f=e.g.rotation.y,dx=player.pos.x-p.x,dz=player.pos.z-p.z,l=Math.hypot(dx,dz)||1;return(Math.sin(f)*dx+Math.cos(f)*dz)/l<-.35;}
function hitMul(e){let m=1;if(e.stun>0)m*=1.5;if(CB.konter>0)m*=1.6;if(player.cls==='strolch'&&e.type!=='static'&&behind(e))m*=2;if(player.cls==='ritter')m*=1.25;return m;}
function forceCrit(e){return player.cls==='strolch'&&(CB.ambush>0||(e.type!=='static'&&behind(e)));}
function alertAround(e){for(const o of enemies){if(o.hp<=0||o===e)continue;const dx=o.g.position.x-e.g.position.x,dz=o.g.position.z-e.g.position.z;if(dx*dx+dz*dz<18*18){o.aggroT=10;o.aggro=1;}}}
function flashE(e){if(e.flT>0){e.flT=.08;return;}e.flT=.08;e.g.traverse(o=>{if(o.isMesh&&o.visible){o.userData.m0=o.material;o.material=WHITE_M;}});CB.fl.push(e);}
function onHit(e,v,crit){if(e.type==='static')return;const kill=e.hp-v<=0;e.aggroT=10;e.aggro=1;alertAround(e);flashE(e);
  CB.hs=Math.max(CB.hs,kill?.09:crit?.065:.03);if(crit||kill)CB.shake=Math.max(CB.shake,kill?.25:.15);
  const heavy=e.type==='boss'||e.kind==='lord'||e.kind==='golem'||e.mini;if(!heavy){const p=e.g.position,dx=p.x-player.pos.x,dz=p.z-player.pos.z,l=Math.hypot(dx,dz)||1,k=(crit?14:7)*(CB.kbBoost||1);e.kb={x:dx/l*k,z:dz/l*k};}
  if(CB.ambush>0)CB.ambush=0;}
function killE(e){const c=e.g.position;if(!e.keep)world.remove(e.g);beep(600,.25,'triangle',.06);burst(c.clone().setY(c.y+e.hitY),0xffffff);
  if(e.type!=='static'&&!e.noXp){addXp(e.xp||XPT[e.type]||5);const gd=e.gold||Math.round((GOLDT[e.type]||2)*R(.6,1.4));
    if(gd){const g=new THREE.Group();g.position.set(c.x,H(c.x,c.z)+.8,c.z);world.add(g);P(G.cyl,basic(0xffd040),g,0,0,0,.35,.1,.35).rotation.x=PI/2;g.add(glow(0xffc040,1.4));pickups.push({g,kind:'gold',n:gd});}
    rollLoot(e,c);F.kills++;if(F.bo===1)F.boN++;if(e.type==='bat'&&F.bat===1)F.batN++;}
  if(e===activeBoss){activeBoss=null;$('boss').hidden=true;}e.onDie&&e.onDie(e);}
function dealHit(e,mult,pos,col){if(e.hp<=0)return 0;if(e.shield){burst(pos.clone(),0xffd040);return 0;}const v=rollDmg(e,pos,mult);e.hp-=v;if(e.type==='boss')mpBossHit(e,v);e.pop=.18;
  burst(pos.clone(),col||0xffffff);if(e.hp<=0)killE(e);updHUD();return v;}
{const _sp=spellHit;spellHit=function(e,d,pos){if(e.hp>0&&!e.shield)onHit(e,d,false);_sp(e,d,pos);};}
function enemiesNear(x,z,r,skip){return enemies.filter(o=>o.hp>0&&o!==skip&&Math.hypot(o.g.position.x-x,o.g.position.z-z)<r+o.r);}
/* ---------- Klassenstile ---------- */
function meleeAttack(){if(player.cool>0)return;if(time-CB.comboT>1.1)CB.combo=0;CB.combo=CB.combo%3+1;CB.comboT=time;const fin=CB.combo===3;
  player.cool=(fin?.55:.34)*TEMPO.cd;CB.swing=CB.swingMax=fin?.3:.2;
  const tgt=pickTarget(9);
  if(tgt)player.rot=Math.atan2(tgt.g.position.x-player.pos.x,tgt.g.position.z-player.pos.z);
  const fx=Math.sin(player.rot),fz=Math.cos(player.rot),lunge=fin?1.4:.6;player.pos.x+=fx*lunge;player.pos.z+=fz*lunge;constrain(player.pos);
  const reach=fin?4.4:3.5;let n=0;CB.kbBoost=fin?2.2:1;
  for(const e of enemies.slice()){if(e.hp<=0)continue;const p=e.g.position,dx=p.x-player.pos.x,dz=p.z-player.pos.z,d=Math.hypot(dx,dz);if(d-e.r>reach)continue;
    if(d>1.6&&(dx*fx+dz*fz)/d<.35)continue;if(Math.abs(p.y+e.hitY-(player.pos.y+1.2))>3+e.hitY)continue;
    dealHit(e,[1,1.15,2.2][CB.combo-1],p.clone().setY(p.y+e.hitY),0xffd040);n++;}
  CB.kbBoost=1;slashFx(reach,fin);beep(fin?150:220+CB.combo*60,.09,'sawtooth',.06);if(n)beep(120,.06,'square',.05);
  if(fin){const from=player.pos.clone();from.y+=1.2;const g=new THREE.Group();g.position.copy(from);g.add(glow(0xffd040,3.2));const w=P(G.box,new THREE.MeshBasicMaterial({color:0xffe27a,transparent:true,opacity:.75,blending:THREE.AdditiveBlending,depthWrite:false}),g,0,0,0,2.6,.5,.25);
    g.rotation.y=player.rot;world.add(g);CB.proj.push({m:g,v:new THREE.Vector3(fx,0,fz).multiplyScalar(26),life:.65,mult:.8,pierce:1,hit:new Set(),col:0xffd040});}}
function slashFx(r,fin){const g=new THREE.RingGeometry(r*.45,r,14,1,PI/2-1.25,2.5);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:fin?0xffe27a:0xfff4d0,transparent:true,opacity:.7,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));
  m.rotation.order='YXZ';m.rotation.y=player.rot+PI;m.rotation.x=-PI/2;m.position.copy(player.pos);m.position.y+=1.1;world.add(m);CB.vfx.push({m,t:0,d:.16,geo:g});}
function fireCharged(c){const k=Math.min(1,c/1.1),{from,dir}=aimDir();if(k<.22||RPG.mp<1){CB.charge=-1;_shoot0();return;}RPG.mp=Math.max(0,RPG.mp-2*k);updHot();
  player.cool=.45*TEMPO.cd;const g=new THREE.Group();g.position.copy(from).addScaledVector(dir,1);g.add(glow(0xff6a20,2.5+4*k));P(G.sph,basic(0xffd080),g,0,0,0,.3+.45*k);world.add(g);
  CB.proj.push({m:g,v:dir.multiplyScalar(30),life:1.6,mult:1+2.6*k,splash:2+3.5*k,hit:new Set(),col:0xff7a3a});beep(160-60*k,.3,'sawtooth',.07);CB.shake=Math.max(CB.shake,.1+.2*k);mpShot(g.position,dir);}
function chainFrom(e,pos,dv){let last=pos.clone();const done=new Set([e]);for(let j=0;j<2;j++){const near=enemiesNear(last.x,last.z,10).filter(o=>!done.has(o)&&o.type!=='static').sort((a,b)=>a.g.position.distanceTo(last)-b.g.position.distanceTo(last))[0];
  if(!near)break;done.add(near);const to=near.g.position.clone();to.y+=near.hitY;zap(last,to);dealHit(near,.6,to,0x9af8ff);last=to;}}
function zap(a,b){const pts=[];for(let i=0;i<=6;i++){const p=a.clone().lerp(b,i/6);if(i&&i<6)p.add(new THREE.Vector3(R(-.6,.6),R(-.6,.6),R(-.6,.6)));pts.push(p);}
  const g=new THREE.BufferGeometry().setFromPoints(pts),m=new THREE.Line(g,new THREE.LineBasicMaterial({color:0xbaffff,transparent:true,opacity:1}));world.add(m);CB.vfx.push({m,t:0,d:.18,geo:g});beep(1800,.05,'square',.03);}
function vines(e){const c=e.g.position;for(const o of enemiesNear(c.x,c.z,5)){if(o.type==='static')continue;if(o.type!=='boss')o.rootT=3;dealHit(o,.4,o.g.position.clone().setY(o.g.position.y+o.hitY),0x5aff8a);}
  const grp=new THREE.Group();grp.position.copy(c);world.add(grp);const vm=M('vineM',()=>lam({color:0x3a9a3a,emissive:0x0a3a0a}));
  for(let i=0;i<9;i++){const a=i/9*TAU,r=R(1,4);P(G.cone,vm,grp,Math.sin(a)*r,1,Math.cos(a)*r,.18,2,.18).rotation.z=R(-.4,.4);}grp.add(glow(0x5aff8a,6));CB.vfx.push({m:grp,t:0,d:3,grow:1});beep(260,.3,'triangle',.06);}
let _shoot0=null;
{_shoot0=shoot;shoot=function(){if(state!=='play')return;const c=player.cls;
  if(c==='ritter'){meleeAttack();return;}
  if(c==='feuer'&&(keys.KeyF||keys.KeyJ)){if(CB.charge<0&&player.cool<=0)CB.charge=0;return;}
  const n0=bolts.length;_shoot0();if(bolts.length>n0&&c==='strolch')bolts[bolts.length-1].v.multiplyScalar(1.3);};}
addEventListener('keyup',e=>{if((e.code==='KeyF'||e.code==='KeyJ')&&CB.charge>=0){const c=CB.charge;CB.charge=-1;if(state==='play')fireCharged(c);}});
{const _ws=wsProc;wsProc=function(e,dv,bp){_ws(e,dv,bp);if(e.type==='static')return;const c=player.cls;CB.hits++;
  if(c==='magier'&&CB.hits%3===0)chainFrom(e,bp,dv);
  else if(c==='druide'){if(e.type!=='boss')e.rootT=Math.max(e.rootT||0,.9);if(CB.hits%4===0&&e.hp>-999)vines(e);}};}
/* ---------- Gegner: Rückstoß, Ranken, Ausweichen, Gruppen-Alarm ---------- */
{const _ai=enemyAI;enemyAI=function(e,dt){const p=e.g.position;
  if(e.kb){p.x+=e.kb.x*dt;p.z+=e.kb.z*dt;const f=Math.max(0,1-dt*9);e.kb.x*=f;e.kb.z*=f;if(Math.abs(e.kb.x)+Math.abs(e.kb.z)<.3)e.kb=null;if(p.x<1700||DG.on||FE.on)constrain(p);}
  if(e.aggroT>0)e.aggroT-=dt;if(e.dCd>0)e.dCd-=dt;
  if(e.rootT>0){e.rootT-=dt;const x=p.x,z=p.z;_ai(e,dt);p.x=x;p.z=z;
    if(!e.rootFx){e.rootFx=glow(0x5aff8a,2.4);e.rootFx.position.y=.3;e.g.add(e.rootFx);}return;}
  if(e.rootFx){e.g.remove(e.rootFx);e.rootFx=null;}_ai(e,dt);};}
function goblinMove(e,p,to,dl,dt){let sp=e.speed;e.lc=(e.lc===undefined?R(1,3):e.lc)-dt;
  if(e.lt>0){e.lt-=dt;sp*=2.8;}else if(dl<8&&dl>2.5&&e.lc<0&&!e.focus){e.lt=.35;e.lc=R(2.5,4.5);beep(500,.05,'square',.03);}
  if(dl<16&&!(e.lt>0)){const s=Math.sin(time*2.6+(e.ph||p.x)*7)*.8;p.x+=-to.z*s*sp*dt*.8;p.z+=to.x*s*sp*dt*.8;}p.addScaledVector(to,sp*dt);}
function leadDir(from,speed,yOff){const pp=player.pos,d=Math.hypot(pp.x-from.x,pp.z-from.z),t=d/speed*.85;
  return new THREE.Vector3(pp.x+CB.pv.x*t,pp.y+yOff,pp.z+CB.pv.z*t).sub(from).normalize();}
function enemyDodge(){for(const b of bolts){const bp=b.m.position;for(const e of enemies){if(e.hp<=0||e.dCd>0||e.rootT>0||!(e.kind==='skel'||e.type==='knight'||(e.type==='goblin'&&e.elite)))continue;
  const p=e.g.position,dx=p.x-bp.x,dz=p.z-bp.z;if(Math.abs(dx)>8||Math.abs(dz)>8)continue;const d=Math.hypot(dx,dz),vl=Math.hypot(b.v.x,b.v.z)||1;
  if(d<8&&d>1.5&&(dx*b.v.x+dz*b.v.z)/(d*vl)>.93){e.dCd=R(2,3.5);if(Math.random()<.4){const s=Math.random()<.5?-1:1;e.kb={x:-b.v.z/vl*11*s,z:b.v.x/vl*11*s};}}}}}
/* ---------- Warnkreise vor schweren Schlägen ---------- */
const TEL_M=new THREE.MeshBasicMaterial({color:0xff2a20,transparent:true,opacity:.35,depthWrite:false,side:THREE.DoubleSide}),TEL_R=new THREE.MeshBasicMaterial({color:0xff5a30,transparent:true,opacity:.8,depthWrite:false,side:THREE.DoubleSide});
const TEL_G={disc:new THREE.CircleGeometry(1,24),ring:new THREE.RingGeometry(.9,1,32)};
function telInfo(e){if(e.kind==='golem')return{r:5.5,f:3,dur:1.1};if(e.kind==='lord')return{r:8.5,f:2,dur:e.phase===3?.5:.75};if(e.kind==='skel')return{r:3.6*(e.bs||1),f:1.2,dur:.55};if(e.type==='knight')return{r:2.6*e.g.scale.x+1,f:.8,dur:.6};return null;}
function telTick(){for(const e of enemies){const on=e.hp>0&&e.st==='wind';let T=CB.tels.get(e);
  if(on&&!T){const I=telInfo(e);if(!I)continue;const g=new THREE.Group(),d=new THREE.Mesh(TEL_G.disc,TEL_M),r=new THREE.Mesh(TEL_G.ring,TEL_R);d.rotation.x=r.rotation.x=-PI/2;g.add(d,r);g.scale.setScalar(I.r);world.add(g);T={g,d,I};CB.tels.set(e,T);}
  if(T){if(!on){world.remove(T.g);CB.tels.delete(e);continue;}const p=e.g.position,ry=e.g.rotation.y,x=p.x+Math.sin(ry)*T.I.f,z=p.z+Math.cos(ry)*T.I.f,y=H(x,z);
    T.g.position.set(x,(isFinite(y)?y:p.y)+.15,z);T.d.scale.setScalar(Math.min(1,(e.t||0)/T.I.dur));}}
  for(const[e,T]of CB.tels)if(!enemies.includes(e)){world.remove(T.g);CB.tels.delete(e);}}
/* ---------- Takt ---------- */
function combatPre(dt,rdt){if(state!=='play'){if(CB.charge>=0)CB.charge=-1;return;}
  if(CB.lp){const vx=(player.pos.x-CB.lp.x)/Math.max(dt,1e-3),vz=(player.pos.z-CB.lp.z)/Math.max(dt,1e-3);if(Math.abs(vx)<40&&Math.abs(vz)<40){CB.pv.x+=(vx-CB.pv.x)*Math.min(1,dt*6);CB.pv.z+=(vz-CB.pv.z)*Math.min(1,dt*6);}}else CB.lp=new THREE.Vector3();CB.lp.copy(player.pos);
  if(CB.stT>0)CB.stT-=dt;else CB.st=Math.min(100,CB.st+dt*32);
  if(CB.roll>0){CB.roll-=dt;const k=Math.min(dt,CB.roll+dt);player.pos.x+=CB.rdx*ROLL_SPD*k;player.pos.z+=CB.rdz*ROLL_SPD*k;constrain(player.pos);}
  if(CB.konter>0)CB.konter-=dt;if(CB.ambush>0)CB.ambush-=dt;if(CB.swing>0)CB.swing-=dt;
  if(CB.charge>=0){CB.charge+=dt;if(player.cls!=='feuer'){CB.charge=-1;}}
  for(let i=CB.fl.length-1;i>=0;i--){const e=CB.fl[i];e.flT-=rdt;if(e.flT<=0){e.g.traverse(o=>{if(o.isMesh&&o.userData.m0){o.material=o.userData.m0;o.userData.m0=null;}});CB.fl.splice(i,1);}}
  for(let i=CB.proj.length-1;i>=0;i--){const q=CB.proj[i];q.m.position.addScaledVector(q.v,dt);q.life-=dt;const bp=q.m.position;let end=q.life<=0;
    for(const e of enemies){if(end)break;if(e.hp<=0||q.hit.has(e))continue;const c=e.g.position;if(Math.abs(c.x-bp.x)>e.r+2||Math.abs(c.z-bp.z)>e.r+2)continue;
      if(Math.hypot(c.x-bp.x,c.y+e.hitY-bp.y,c.z-bp.z)<e.r+(q.pierce?1.4:.6)){q.hit.add(e);dealHit(e,q.mult,bp.clone(),q.col);
        if(q.splash){for(const o of enemiesNear(bp.x,bp.z,q.splash,e))if(!q.hit.has(o))dealHit(o,q.mult*.5,o.g.position.clone().setY(o.g.position.y+o.hitY),q.col);
          const ring=P(G.torus,new THREE.MeshBasicMaterial({color:0xff8a3a,transparent:true,opacity:.8,depthWrite:false}),world,bp.x,bp.y,bp.z,1,1,1);ring.rotation.x=PI/2;fx.push({s:ring,t:0,ring:q.splash});beep(90,.35,'sawtooth',.07);CB.shake=Math.max(CB.shake,.2);}
        if(!q.pierce)end=true;}}
    const gy=H(bp.x,bp.z);if(isFinite(gy)&&bp.y<gy)end=true;if(end){world.remove(q.m);CB.proj.splice(i,1);}}
  for(let i=CB.vfx.length-1;i>=0;i--){const f=CB.vfx[i];f.t+=dt;const k=f.t/f.d;if(f.grow)f.m.scale.setScalar(Math.min(1,f.t*5)*(k>.85?(1-k)/.15:1)+.001);
    else f.m.traverse(o=>{if(o.material&&o.material.transparent)o.material.opacity=Math.max(0,1-k);});if(k>=1){world.remove(f.m);if(f.geo)f.geo.dispose();CB.vfx.splice(i,1);}}
  telTick();enemyDodge();
  $('stf').style.width=CB.st+'%';$('stf').style.background=CB.st<ROLL_COST?'#ff6a5a':'#7dff8a';}
function combatPost(dt){const B=hero.userData.body;
  if(CB.roll>0){const k=1-CB.roll/ROLL_T,a=(CB.back?-1:1)*k*TAU;hero.rotation.order='YXZ';hero.rotation.x=a;const oy=1.1*(1-Math.cos(a)),of=-1.1*Math.sin(a);
    hero.position.x+=Math.sin(player.rot)*of;hero.position.z+=Math.cos(player.rot)*of;hero.position.y+=oy;}else if(hero.rotation.x)hero.rotation.x=0;
  if(B&&CB.swing>0&&player.cls==='ritter'){const k=1-CB.swing/CB.swingMax;if(CB.combo===2){B.armR.rotation.set(-1.45,1.3-2.6*k,0);}else{B.armR.rotation.set(-2.7+2.5*k,0,.15);}B.foreR.rotation.set(-.2,0,0);}
  if(B&&CB.charge>=0){B.armR.rotation.set(-1.5,0,.1);B.foreR.rotation.set(-.3,0,0);if(!CB.chargeG){CB.chargeG=glow(0xff6a20,1);hero.add(CB.chargeG);}const k=Math.min(1,CB.charge/1.1);CB.chargeG.position.set(.4,2.2,.9);CB.chargeG.scale.setScalar(1+5*k+Math.sin(time*30)*.3*k);}
  else if(CB.chargeG){hero.remove(CB.chargeG);CB.chargeG=null;}
  if(CB.shake>0){camera.position.x+=R(-1,1)*CB.shake*.6;camera.position.y+=R(-1,1)*CB.shake*.4;camera.position.z+=R(-1,1)*CB.shake*.6;CB.shake=Math.max(0,CB.shake-dt*2.2);}}
{const _u=update;update=function(dt){let s=1;if(CB.hs>0){CB.hs-=dt;s=.05;}if(CB.slowT>0){CB.slowT-=dt;s=Math.min(s,CB.slow);}const d=dt*s;combatPre(d,dt);_u(d);if(state==='play'||state==='dialog')combatPost(dt);};}
/* Klassenbeschreibungen um den Kampfstil ergänzen */
{const _acl=applyClassLook;applyClassLook=function(){_acl();buildHotbar();};}
CLS.ritter.pro.push('Nahkampf: 3er-Schwertcombo, der 3. Schlag schleudert eine Sonnenwelle');CLS.feuer.pro.push('F gedrückt halten: aufgeladener Feuerschuss mit Explosion');
CLS.magier.pro.push('Jeder 3. Treffer springt als Kettenblitz weiter');CLS.druide.pro.push('Treffer halten Gegner mit Ranken fest, jeder 4. lässt Dornen sprießen');
CLS.strolch.pro.push('Doppelter Schaden und Krit von hinten, Krit direkt nach dem Ausweichen');


/* ===================== KAMPF 2.2: Zielen nach Blickrichtung, Dauerangriff, Ziel-Fixierung, klügere Gegner ===================== */
const CB2={lock:null,lockM:null,mouse:false,qT:-1};
const camFwd=()=>({x:-Math.sin(camYaw),z:-Math.cos(camYaw)});
/* Ziel: fixiertes Ziel, sonst der Gegner, der am nächsten an der Blickrichtung der Kamera liegt */
function pickTarget(maxD=32){if(CB2.lock&&CB2.lock.hp>0)return CB2.lock;const f=camFwd(),pp=player.pos;let best=null,bs=1e9;
  for(const e of enemies){if(e.hp<=0||e.noAim||!e.g.parent)continue;const dx=e.g.position.x-pp.x,dz=e.g.position.z-pp.z,d=Math.hypot(dx,dz);if(d>maxD||d<.01)continue;
    const ang=Math.acos(Math.max(-1,Math.min(1,(dx*f.x+dz*f.z)/d)));if(ang>1.05&&d>6)continue;const s=d*(1+ang*1.6)*(e.type==='static'?1.6:1);if(s<bs){bs=s;best=e;}}return best;}
function faceTarget(e){if(e)player.rot=Math.atan2(e.g.position.x-player.pos.x,e.g.position.z-player.pos.z);}
{const _s=shoot;shoot=function(){if(state!=='play')return;if(player.cls!=='ritter'&&player.cool<=0){const t=pickTarget(42);if(t)faceTarget(t);}_s();};}
{const _c=castSpell;castSpell=function(id){if(state==='play'&&id==='feuer'){const t=pickTarget(45);if(t)faceTarget(t);}_c(id);};}
/* Dauerangriff: Taste oder Maustaste gedrückt halten, unabhängig von der Tastenwiederholung des Systems */
ANIM.hold=()=>{if(state!=='play'||player.cool>0||CB.roll>0)return;const key=keys.KeyF||keys.KeyJ;if(!(key||CB2.mouse))return;if(player.cls==='feuer'&&key)return;shoot();};
cv.addEventListener('pointerdown',e=>{if(e.button===0&&e.pointerType==='mouse'&&state==='play'){CB2.mouse=true;shoot();}
  if(e.button===1){e.preventDefault();if(state==='play')toggleLock();}});
for(const ev of['pointerup','pointercancel','blur'])addEventListener(ev,e=>{if(!e.button)CB2.mouse=false;});
/* Ziel fixieren: Q antippen oder Mausrad-Klick */
function setLock(t){CB2.lock=t;if(!CB2.lockM){CB2.lockM=new THREE.Group();CB2.lockM.add(glow(0xff3030,2.4));const r=new THREE.Mesh(new THREE.RingGeometry(.55,.75,4),new THREE.MeshBasicMaterial({color:0xff4040,side:THREE.DoubleSide,depthTest:false,transparent:true}));r.renderOrder=7;CB2.lockM.add(r);CB2.lockM.userData.r=r;}
  if(t)world.add(CB2.lockM);else if(CB2.lockM.parent)CB2.lockM.parent.remove(CB2.lockM);}
function toggleLock(){if(CB2.lock){setLock(null);beep(300,.06,'triangle',.03);return;}const t=pickTarget(45);if(!t){toast('Kein Ziel in Sicht');return;}setLock(t);beep(700,.08,'triangle',.04);}
addEventListener('keydown',e=>{if(e.code==='KeyQ'&&!e.repeat)CB2.qT=performance.now();});
addEventListener('keyup',e=>{if(e.code==='KeyQ'&&CB2.qT>=0){if(performance.now()-CB2.qT<250&&state==='play')toggleLock();CB2.qT=-1;}});
if(touchMode){const t=$('bJump'),b=document.createElement('div');b.className=t.className;b.id='bLock';b.textContent='Ziel';t.parentNode.insertBefore(b,t.nextSibling);b.addEventListener('pointerdown',e=>{e.stopPropagation();toggleLock();});}
function lockPost(dt){const t=CB2.lock;if(!t)return;
  if(t.hp<=0||!t.g.parent||Math.hypot(t.g.position.x-player.pos.x,t.g.position.z-player.pos.z)>55||state==='menu'){CB2.lock=null;const n=state==='play'?pickTarget(25):null;setLock(n);return;}
  const p=t.g.position;CB2.lockM.position.set(p.x,p.y+(t.hitY||1)*2+1.2,p.z);CB2.lockM.userData.r.rotation.z+=dt*3;CB2.lockM.userData.r.lookAt(camera.position);
  if(state!=='play')return;if(CB.roll<=0){player.rot=Math.atan2(p.x-player.pos.x,p.z-player.pos.z);hero.rotation.y=player.rot;}
  let want=Math.atan2(player.pos.x-p.x,player.pos.z-p.z),dd=want-camYaw;dd=Math.atan2(Math.sin(dd),Math.cos(dd));camYaw+=dd*Math.min(1,dt*5);}
{const _u=update;update=function(dt){_u(dt);lockPost(dt);};}
/* ---------- Gegner-KI: Angriffsreihenfolge, Abstand halten, Umkreisen, Deckung, Kombos ---------- */
const MELEE=e=>e.type==='goblin'||e.type==='knight'||e.kind==='skel'||e.kind==='golem';
function aiPlan(dt){if(state!=='play')return;const pp=player.pos,near=[];
  for(const e of enemies){if(e.hp<=0||!MELEE(e)||e.mini||e.focus)continue;const dx=e.g.position.x-pp.x,dz=e.g.position.z-pp.z;if(Math.abs(dx)>40||Math.abs(dz)>40)continue;e._d=Math.hypot(dx,dz);near.push(e);}
  near.sort((a,b)=>a._d-b._d);const K=FE.on||DG.on?3:2;let n=0;
  for(const e of near){const busy=e.st==='wind'||e.st==='swing'||e.lt>0;if(e._d>16){e.engage=undefined;continue;}e.engage=busy||n<K;if(e.engage)n++;}
  /* nicht ineinander stehen */
  for(let i=0;i<near.length;i++)for(let j=i+1;j<near.length;j++){const a=near[i],b=near[j],pa=a.g.position,pb=b.g.position,dx=pb.x-pa.x,dz=pb.z-pa.z,d=Math.hypot(dx,dz),m=(a.r+b.r)*.9;
    if(d<m&&d>1e-3){const k=(m-d)*.5*Math.min(1,dt*10);pa.x-=dx/d*k;pa.z-=dz/d*k;pb.x+=dx/d*k;pb.z+=dz/d*k;}}}
{const _ai=enemyAI;enemyAI=function(e,dt){
  if(e.stun>0){e.stun-=dt;e.g.rotation.z=Math.sin(time*18)*.08;if(e.stun<=0)e.g.rotation.z=0;return;}
  _ai(e,dt);if(e.engage!==false||e.hp<=0)return;
  /* wartet, bis ein Platz frei wird: Abstand halten und den Spieler umkreisen */
  const p=e.g.position,pp=player.pos,dx=p.x-pp.x,dz=p.z-pp.z,d=Math.hypot(dx,dz)||1,R0=e.kind==='golem'?10:7.5;
  if(e.st==='wind'){e.st='walk';e.t=0;}if(d<R0){const k=(R0-d)*Math.min(1,dt*4);p.x+=dx/d*k;p.z+=dz/d*k;}
  const s=e.side||(e.side=Math.random()<.5?-1:1);p.x+=-dz/d*s*dt*2.4;p.z+=dx/d*s*dt*2.4;if(Math.random()<dt*.15)e.side=-s;
  e.g.rotation.y=Math.atan2(-dx,-dz);if(p.x<1700||DG.on||FE.on)constrain(p);};}
ANIM.aiPlan=aiPlan;
/* Ritter blocken Angriffe von vorn. Drei geblockte Treffer brechen die Deckung (kurz betäubt, +50 % Schaden). Finisher durchschlagen sie. */
function guardBlock(e,mult){if(e.type!=='knight'||e.hp<=0||e.st!=='walk'||e.stun>0||mult>=2||behind(e))return false;if(Math.random()>(e.captain?.45:.3))return false;
  e.gb=(e.gb||0)+1;burst(e.g.position.clone().setY(e.g.position.y+(e.hitY||2)+.3),0xd8e0ff);beep(1600,.05,'square',.04);dmgNum(e.g.position.clone().setY(e.g.position.y+(e.hitY||2)+1.3),'Geblockt',false,'#c8d0ff');
  if(e.gb>=3){e.gb=0;e.stun=1.6;feed('Deckung durchbrochen!','#ffd23a');beep(220,.2,'sawtooth',.05);}return true;}
