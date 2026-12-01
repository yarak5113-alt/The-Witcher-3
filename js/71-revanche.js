/* Der Fluch der Sonnenfratze — 71-revanche.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Boss-Revanche in der Arena von Butterbühl =====
   Arenameister Brakus holt jeden Story-Boss, den man schon besiegt hat, noch einmal auf den Sand. Beliebig oft.
   Der Boss wächst mit (Leben nach deinem Schaden, Treffer nach deinen Herzen) und kämpft mit Sprungschlag, Feuerfächer, Rissen, Schockwelle und Schatten.
   Die Story bleibt unberührt: Es werden keine Kapitel-Flags gesetzt. Wer den Sand verlässt oder fällt, beendet die Revanche.
   Bestzeit pro Boss in F.baT, Siege in F.baW. */
const BA={on:null,e:null,t:0,adds:[],waves:[],done:0,start:0};
const baCq=d=>()=>typeof cqS==='function'&&cqS(d)>=3;
const baOl=k=>()=>typeof olG==='function'&&!!olG()[k];
const BAB={
  zorgrimm:{n:'Drachenkönig Zorgrimm',m:'zorgrimm',h:7,ok:()=>!!F.zor,c:0xffc040,cs:'#ffc040',at:['slam','fan','nova','fan']},
  rostzahn:{n:'Hauptmann Rostzahn',mk:()=>RS,ok:baCq('schanze'),c:0xff5a3a,cs:'#ff7a5a',at:['slam','fan','slam','shades']},
  varkhul:{n:'Nachtfürst Varkhul',m:'nachtfuerst',h:6,ok:()=>(F.dgK|0)>0,c:0x9a6aff,cs:'#c08aff',at:['rift','fan','shades','slam']},
  ignara:{n:'Ignara, die Glutkönigin',m:'drache',h:7,fly:2.5,ok:()=>(F.c3|0)>=4,c:0xff6a1a,cs:'#ff8a3a',at:['fan','rift','nova','fan']},
  zunder:{n:'Kobold-Schmiedin Zunderzwick',mk:()=>KN,ok:baCq('nest'),c:0xff6a10,cs:'#ff8a3a',at:['slam','rift','fan','nova']},
  gloeckner:{n:'Der Glöckner von Aschwend',m:'gloeckner',h:6,ok:()=>(F.agB|0)>=1,c:0xff8a3a,cs:'#ff9a5a',at:['slam','nova','rift','nova']},
  laub:{n:'Der Laubriese',m:'laubriese',h:7,ok:()=>(F.c5|0)>=2,c:0x5aff8a,cs:'#7dff8a',at:['slam','fan','nova','rift']},
  auge:{n:'Das Wachende Auge',m:'auge',h:6,fly:3,still:1,ok:()=>(F.auK|0)>0||(F.c5|0)>=5,c:0x7aff9a,cs:'#7aff9a',at:['fan','rift','fan','nova']},
  titan:{n:'Grauwacht, der Bergtitan',m:'titan',h:13,ok:()=>(F.tiK|0)>0||(F.c6|0)>=2,c:0xbff0ff,cs:'#bff0ff',at:['slam','nova','rift','slam']},
  kora:{n:'Kapitänin Krake-Kora',mk:()=>DBQ,ok:baCq('bucht'),c:0x3ad8c8,cs:'#5ae8d8',at:['fan','slam','shades','fan']},
  leviathan:{n:'Der Leviathan',m:'leviathan',h:13,still:1,ok:()=>(F.lev|0)>=3,c:0x5af0e8,cs:'#5af0e8',at:['fan','rift','nova','fan']},
  nimm:{n:'Nimmersatt, der Sternenfresser',m:'nimmersatt',h:7,fly:3,ok:()=>(F.skK|0)>0||(F.c4|0)>=4,c:0x9a6aff,cs:'#b08aff',at:['fan','rift','shades','fan']},
  splitter:{n:'Der Splitterwächter',mk:()=>SW,ok:baCq('warte'),c:0x9a6aff,cs:'#b08aff',at:['rift','nova','slam','rift']},
  unding:{n:'Das Unding',m:'unding',h:6,ok:()=>(F.ud|0)>=3,c:0xd88aff,cs:'#d88aff',at:['rift','shades','fan','slam']},
  kerberos:{n:'Kerberos',m:'kerberos',h:7,ok:()=>!!F.olKe,c:0xff4a2a,cs:'#ff6a4a',at:['slam','fan','slam','nova']},
  hades:{n:'Hades, Herr der Unterwelt',m:'gott_hades',h:7,ok:baOl('hades'),c:0x3aff8a,cs:'#5aff9a',at:['shades','rift','fan','nova']},
  poseidon:{n:'Poseidon',m:'gott_poseidon',h:7,ok:baOl('poseidon'),c:0x3ab8ff,cs:'#5ac8ff',at:['nova','fan','rift','nova']},
  ares:{n:'Ares',m:'gott_ares',h:7,ok:baOl('ares'),c:0xff3a2a,cs:'#ff5a4a',at:['slam','slam','fan','shades']},
  zeus:{n:'Zeus',m:'gott_zeus',h:7.5,ok:()=>(F.ol|0)>=4,c:0xfff0a0,cs:'#fff0a0',at:['rift','fan','nova','rift']}};
const baD=f=>Math.max(1,Math.ceil(player.maxHp*f))/(1+player.lv*.035);
const baY=()=>{const A=WORLD.arena;const y=A?H(A.x,A.z):0;return(isFinite(y)?y:0)+.08;};
function baBusy(){return !!(BA.on||(typeof EA!=='undefined'&&EA.on)||(typeof arenaRun!=='undefined'&&arenaRun)||(typeof NM!=='undefined'&&NM.on)||IR.on);}
/* ---------- Start ---------- */
function baStart(id){const A=WORLD.arena,B=BAB[id];if(!A||!B||baBusy())return;Object.assign(BA,{on:id,e:null,t:0,adds:[],waves:[],done:0,start:2.2});
  const aE=Math.atan2(-A.x,-A.z),x=A.x+Math.sin(aE)*16,z=A.z+Math.cos(aE)*16;player.pos.set(x,baY()+.3,z);player.vy=0;player.check.copy(player.pos);
  camYaw=aE;camPitch=.3;if(typeof camSnap!=='undefined')camSnap=true;player.hp=player.maxHp;flash('#000',.6);sfx('roar');updHUD();
  toast('Die Menge tobt! Wer den Sand verlässt, gibt auf.');}
function baSpawn(){const A=WORLD.arena,B=BAB[BA.on],y0=baY(),pd=Math.max(1,totalDmg()*dmgMul());let e;
  const hp=Math.max(3000+player.lv*90,Math.round(pd*95)),o={kind:'ba',name:'Revanche: '+B.n,hp,max:hp,r:B.h>10?5:3,hitY:Math.min(6,B.h*.5),speed:B.still?0:3.6,dmg:2,
    xp:Math.round(xpNeed(player.lv)*.5),gold:0,ai:baAI,elite:1,noRespawn:1,aggro:1,aggroT:1e9,fbH:B.h||4,fbW:3};
  if(B.mk){const d=B.mk();e=d&&d.mk('boss',A.x,A.z);if(!e)return baEnd('');if(typeof rpgEnemy==='function')rpgEnemy(e);
    const{r,hitY,fbH,fbW,speed,...keep}=o;Object.assign(e,keep);e.speed=3.6;e.max=e.hp=hp;}
  else{e=mdlEnemy(B.m,A.x,A.z,o);withMdl(B.m,()=>{const c=e.g.children.filter(q=>q.type==='Group'||q.type==='Object3D').pop();if(!c)return;
    const bb=new THREE.Box3().setFromObject(c),sz=bb.getSize(new THREE.Vector3());c.scale.multiplyScalar(B.h/Math.max(.01,sz.y));});}
  e.g.position.y=y0+(B.fly||0);e.noDyn=1;e.cd=2.5;e.st='walk';e.t=0;e.ba=1;BA.e=e;
  const au=glow(B.c,B.h>10?16:9);au.position.y=(B.h||4)*.5;e.g.add(au);e.aura=au;showBoss(e);sfx('roar');flash(B.cs,.4);CB.shake=Math.max(CB.shake,.8);
  if(typeof agBanner==='function')agBanner('REVANCHE',B.n,B.cs,3);}
/* ---------- KI ---------- */
function baAI(e,dt){const B=BAB[BA.on],A=WORLD.arena;if(!B||!A||BA.e!==e)return;const p=e.g.position,pp=player.pos,y0=baY(),dx=pp.x-p.x,dz=pp.z-p.z,dist=Math.hypot(dx,dz)||1;
  e.t+=dt;e.cd-=dt;const rage=e.hp<e.max*.5;if(rage&&!e.rg){e.rg=1;flash('#ff3a5a',.4);sfx('roar');toast(`${B.n} wird wütend!`);if(e.aura)e.aura.scale.multiplyScalar(1.5);}
  e.g.rotation.y=Math.atan2(dx,dz);
  if(e.st==='leap'){const k=Math.min(1,e.t/.7);p.x=e.lf.x+(e.lt.x-e.lf.x)*k;p.z=e.lf.z+(e.lt.z-e.lf.z)*k;p.y=y0+Math.sin(k*PI)*6;
    if(k>=1){e.st='walk';p.y=y0;CB.shake=Math.max(CB.shake,1);sfx('boom');burst(p.clone().setY(y0+1),B.c);if(Math.hypot(pp.x-p.x,pp.z-p.z)<5.5)hurt(baD(.18));}return;}
  p.y=y0+(B.fly?B.fly+Math.sin(time*1.5)*.6:0);
  if(e.st==='walk'){if(!B.still&&dist>5){const sp=e.speed*(rage?1.3:1);p.x+=dx/dist*sp*dt;p.z+=dz/dist*sp*dt;}
    const ox=p.x-A.x,oz=p.z-A.z,od=Math.hypot(ox,oz),mr=A.r-4;if(od>mr){p.x=A.x+ox/od*mr;p.z=A.z+oz/od*mr;}
    if(e.cd<=0){let a=pick(B.at);if(a==='slam'&&(B.fly||B.still))a='rift';e.cd=rage?1.7:2.5;baAttack(e,a,rage);}}}
function baAttack(e,a,rage){const B=BAB[BA.on],p=e.g.position,pp=player.pos,y0=baY();
  if(a==='slam'){if(typeof dyMark==='function')dyMark(pp.x,y0,pp.z,5.2,1.0);e.st='wind';
    setTimeout(()=>{if(e.hp>0&&BA.e===e&&e.st==='wind'){e.st='leap';e.t=0;e.lf=p.clone();e.lt=new THREE.Vector3(pp.x,y0,pp.z);}},300);}
  else if(a==='fan'){const n=rage?13:9,from=p.clone().setY(y0+(B.fly||0)+Math.min(5,(B.h||4)*.5));const base=leadDir(from,18,1);
    for(let k=0;k<n;k++)enemyShot(from,base.clone().applyAxisAngle(_UPV,(k-(n-1)/2)*.16).multiplyScalar(18),B.c,1.2,0,baD(.09));sfx('mshot');}
  else if(a==='rift'){const n=rage?5:3;for(let k=0;k<n;k++)setTimeout(()=>{if(BA.e!==e||e.hp<=0)return;const x=player.pos.x+R(-2,2),z=player.pos.z+R(-2,2);if(typeof dyMark==='function')dyMark(x,y0,z,3.2,1.0);
      setTimeout(()=>{if(BA.e!==e)return;burst(new THREE.Vector3(x,y0+1,z),B.c);sfx('zap');if(Math.hypot(player.pos.x-x,player.pos.z-z)<3.5)hurt(baD(.13));},1000);},k*450);}
  else if(a==='nova'){const m=new THREE.Mesh(new THREE.RingGeometry(.92,1,64),new THREE.MeshBasicMaterial({color:B.c,transparent:true,opacity:.85,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));
    m.rotation.x=-PI/2;m.position.set(p.x,y0+.4,p.z);world.add(m);BA.waves.push({m,t:0,x:p.x,z:p.z,hit:0});sfx('boom');if(!BA.nT){BA.nT=1;toast('Schockwelle! Spring drüber!');}}
  else if(a==='shades'){if(BA.adds.filter(o=>o.hp>0).length>=4)return baAttack(e,'fan',rage);
    for(let k=0;k<2;k++){const an=R(0,TAU),x=p.x+Math.sin(an)*6,z=p.z+Math.cos(an)*6,o=ghostE(x,z,{hp:Math.round(Math.max(1,totalDmg()*dmgMul())*5),xp:20,gold:5});
      o.noRespawn=1;o.aggro=1;o.aggroT=1e9;BA.adds.push(o);burst(new THREE.Vector3(x,y0+2,z),B.c);}toast('Helfer stürmen den Sand!');}}
/* ---------- Ablauf ---------- */
function baClear(){if(BA.e&&BA.e.hp>0){BA.e.hp=0;world.remove(BA.e.g);}for(const o of BA.adds)if(o.hp>0){o.hp=0;world.remove(o.g);}BA.adds=[];
  for(const w of BA.waves)world.remove(w.m);BA.waves=[];if(activeBoss&&activeBoss.ba){activeBoss=null;$('boss').hidden=true;}}
function baEnd(msg){if(!BA.on)return;baClear();BA.on=null;BA.e=null;BA.done=0;if(msg)toast(msg);}
function baWin(){const id=BA.on,B=BAB[id],t=BA.t;BA.done=1;baClear();F.baW=F.baW||{};F.baT=F.baT||{};F.baW[id]=(F.baW[id]|0)+1;
  const best=F.baT[id],rec=!best||t<best;if(rec)F.baT[id]=Math.round(t*10)/10;const gold=600+player.lv*45,A=WORLD.arena;
  grant(0,gold,'');dropItem(makeItem(Math.min(12,2+Math.floor(player.lv/6)),Math.random()<.25?4:3),A.x,A.z);player.pots=(player.pots|0)+1;
  flash('#ffffff',.6);sfx('levelup');if(typeof agBanner==='function')agBanner('REVANCHE GEWONNEN',`${B.n} · ${t.toFixed(1)} s${rec?' · Neue Bestzeit!':''}`,B.cs,3.5);
  setTimeout(()=>{BA.on=null;BA.e=null;BA.done=0;},400);save();}
ANIM.revanche=dt=>{const y0=BA.waves.length?baY():0;
  for(let i=BA.waves.length-1;i>=0;i--){const w=BA.waves[i];w.t+=dt;const r=.5+w.t*12;w.m.scale.set(r,r,1);w.m.material.opacity=Math.max(0,.85-w.t*.25);
    const d=Math.hypot(player.pos.x-w.x,player.pos.z-w.z);if(!w.hit&&Math.abs(d-r)<1.1&&player.pos.y<y0+1.1&&state==='play'){w.hit=1;hurt(baD(.12));}if(r>30){world.remove(w.m);BA.waves.splice(i,1);}}
  if(!BA.on||BA.done)return;const A=WORLD.arena;if(!A){baEnd('');return;}const d=Math.hypot(player.pos.x-A.x,player.pos.z-A.z);
  if(d>A.r+6||IR.on){baEnd('Du hast den Sand verlassen. Die Menge buht.');return;}
  if(BA.start>0){if(state==='play'){BA.start-=dt;if(BA.start<=0)baSpawn();}return;}
  if(state==='play')BA.t+=dt;if(BA.e&&BA.e.hp<=0)baWin();};
/* ---------- Brakus ---------- */
function baMenu(){const ids=Object.keys(BAB);agShopUI('Boss-Revanche · Arena von Butterbühl','Zurück',()=>ids.map(id=>{const B=BAB[id];
  if(!B.ok())return{n:'??? (noch nicht besiegt)',c:'#777',d:'Besiege diesen Boss erst in der Geschichte.',p:'—',ok:()=>false,buy:()=>{}};
  const w=(F.baW||{})[id]|0,t=(F.baT||{})[id];
  return{n:B.n,c:B.cs,d:w?`${w}× gewonnen · Bestzeit ${t}s`:'Noch keine Revanche',p:'Antreten',ok:()=>!baBusy(),
    buy:()=>setTimeout(()=>{$('shopP').hidden=true;state='play';baStart(id);},0)};}));}
{const _tb=talkBrakus;talkBrakus=function(){if(BA.on){dialog(say('Arenameister Brakus','Was stehst du hier rum? Da draußen wartet ein Boss auf dich!'));return;}
  if(baBusy()){_tb();return;}
  const any=Object.values(BAB).some(B=>B.ok());
  agShopUI('Arenameister Brakus','Später',()=>[
    {n:'Arenakämpfe',c:'#ffc83d',d:'Klassische Runden, Endlos-Arena und Rangliste',p:'Ansehen',ok:()=>true,buy:()=>setTimeout(()=>{$('shopP').hidden=true;state='play';_tb();},0)},
    {n:'Boss-Revanche',c:'#ff5a3a',d:any?'Jeder Boss, den du besiegt hast, noch einmal hier auf dem Sand. So oft du willst.':'Besiege erst einen großen Boss in der Geschichte.',p:'Auswählen',ok:()=>any,buy:()=>setTimeout(baMenu,0)}]);};}
{const _ba=buildAll;buildAll=function(...a){if(BA.on)baEnd('');return _ba(...a);};}
/* ===== Echte Revanche: Original-Kämpfe an ihren echten Orten (v4.7) =====
   Für Bosse mit eigenem Kampfort schickt Brakus dich durch das Arenator dorthin: Gruft, Drachenfeste, Himmelsschlund, Wachberg, Wolkeninsel, Krötensee,
   Riss, Götterarenen, Thronhof, Aschwend, Pilzwald. Räume vor dem Boss werden übersprungen. Nach dem Sieg (oder 12 s später) geht es zurück in die Arena.
   Der Story-Stand wird vorher gesichert und danach wiederhergestellt, auch beim Speichern mitten im Kampf: Eine Revanche setzt nie Kapitel zurück. */
const RV={on:null,t:0,snap:null,c0:0,won:0,wonT:0,boss:null,skip:0};
const RV_KEYS=['main','end','zor','sparksGot','c2','c3','c4','c5','c6','c8','pk','ud','ol','olG','olFe','olKe','lev','levF'];
const rvClone=v=>v===undefined?undefined:JSON.parse(JSON.stringify(v));
const rvKill=(list,keep)=>{for(const e of list||[])if(e.hp>0&&!keep(e)){e.hp=0;if(e.g&&e.g.parent)e.g.parent.remove(e.g);}};
function rvArenaPt(){const A=WORLD.arena,aE=Math.atan2(-A.x,-A.z);return{x:A.x+Math.sin(aE)*16,z:A.z+Math.cos(aE)*16,ry:aE};}
function rvTo(x,z,y){const gy=y!==undefined?y:H(x,z);player.pos.set(x,(isFinite(gy)?gy:0)+.3,z);player.vy=0;player.check.copy(player.pos);if(typeof camSnap!=='undefined')camSnap=true;}
const rvNear=R_=>!!R_&&Math.hypot(player.pos.x-R_.x,player.pos.z-R_.z)<200;/* Tod im Raum: man landet am Brunnen, der Raum bleibt aber offen */
function rvLeaveRoom(){const R_=IR.rooms[IR.on];if(!R_)return;R_.g.visible=false;IR.on=null;if(R_.leave)R_.leave(R_);}
const rvGod=id=>({go(){const room=GODS[id].room,R_=IR.rooms[room];enterRoom(room);if(IR.on!==room)return false;
    setTimeout(()=>{if(RV.on===id&&IR.on===room&&!GD.e){godSpawn(id,R_);RV.boss=GD.e;}},1500);return true;},
  live:()=>IR.on===GODS[id].room&&rvNear(IR.rooms[GODS[id].room]),won:()=>!!(RV.boss&&RV.boss.hp<=0),out:()=>rvLeaveRoom()});
const RVB={
  varkhul:{go(){enterDungeon();if(!DG.on)return false;rvTo(DG.x,-100,0);return true;},skip:()=>{const b=DG.list.find(e=>e.kind==='lord'&&e.hp>0);if(b){RV.boss=b;return false;}rvKill(DG.list,()=>false);return true;},
    live:()=>DG.on,won:()=>(F.dgK|0)>RV.c0,c:()=>F.dgK|0,out:()=>leaveDungeon(false)},
  ignara:{go(){enterFeste();if(!FE.on)return false;rvTo(FE.x,-165,0);return true;},skip:()=>{const b=FE.list.find(e=>e.kind==='dragon'&&e.hp>0);if(b){RV.boss=b;return false;}rvKill(FE.list,()=>false);return true;},
    live:()=>FE.on,won:()=>(F.feK|0)>RV.c0,c:()=>F.feK|0,out:()=>leaveFeste(false)},
  nimm:{go(){enterSK();if(!SK.on)return false;rvTo(SK.x,-165,0);return true;},skip:()=>{const b=SK.list.find(e=>e.kind==='nimm'&&e.hp>0);if(b){RV.boss=b;return false;}rvKill(SK.list,()=>false);return true;},
    live:()=>SK.on,won:()=>(F.skK|0)>RV.c0,c:()=>F.skK|0,out:()=>leaveSK(false)},
  auge:{go(){enterAK();return AK.on;},skip:()=>{const b=AK.boss;if(!b)return false;RV.boss=b;rvKill(AK.list,e=>e===b);return AK.stage===0;},
    live:()=>AK.on,won:()=>(F.auK|0)>RV.c0,c:()=>F.auK|0,out:()=>leaveAK(false)},
  titan:{go(){enterSky();RV.boss=TI.boss;return TI.on;},live:()=>TI.on,won:()=>(F.tiK|0)>RV.c0,c:()=>F.tiK|0,out:()=>leaveSky(false)},
  leviathan:{go(){F.lev=2;levBuild();if(!LEV.raft)return false;rvTo(LEVA.x,LEVA.z,LEV_RY);return true;},
    boss:()=>LEV.e,live:()=>LEV.on||(F.lev|0)===3,won:()=>(F.lev|0)===3,out:()=>levClear()},
  unding:{go(){enterRoom('riss');if(IR.on!=='riss')return false;const R_=IR.rooms.riss;setTimeout(()=>{if(RV.on==='unding'&&IR.on==='riss'&&!UD.e){udSpawn(R_);RV.boss=UD.e;}},1500);return true;},
    live:()=>IR.on==='riss'&&rvNear(IR.rooms.riss),won:()=>(F.skKern|0)>RV.c0,c:()=>F.skKern|0,out:()=>rvLeaveRoom()},
  ares:rvGod('ares'),poseidon:rvGod('poseidon'),hades:rvGod('hades'),zeus:rvGod('zeus'),
  zorgrimm:{go(){if(WORLD.zor)return false;buildZorgrimm();const b=WORLD.zor;if(!b)return false;const hp=Math.max(450,Math.round(Math.max(1,totalDmg()*dmgMul())*45));b.hp=b.max=hp;
      b.onDie=()=>{WORLD.zor=null;};RV.boss=b;rvTo(0,1262);camYaw=PI;return true;},
    live:()=>Math.hypot(player.pos.x,player.pos.z-1380)<280,won:()=>!!(RV.boss&&RV.boss.hp<=0),
    out:()=>{const b=RV.boss;if(b&&b.hp>0){b.hp=0;world.remove(b.g);}if(WORLD.zor===b)WORLD.zor=null;}},
  gloeckner:{go(){const[x,z]=agW(0,-46),[px,pz]=agW(0,-26);rvTo(px,pz);const e=agBossE();ASH.boss=e;ASH.list.push(e);RV.boss=e;return true;},
    live:()=>!!RV.boss&&Math.hypot(player.pos.x-RV.boss.g.position.x,player.pos.z-RV.boss.g.position.z)<160,won:()=>!!(RV.boss&&RV.boss.hp<=0),
    out:()=>{const b=RV.boss;if(b&&b.hp>0){b.hp=0;world.remove(b.g);}if(ASH.boss===b)ASH.boss=null;}},
  laub:{go(){rvTo(LBP.x,LBP.z+30);const e=laubE(LBP.x,LBP.z);e.hp=e.max=Math.max(5600,Math.round(Math.max(1,totalDmg()*dmgMul())*80));e.onDie=()=>{};showBoss(e);RV.boss=e;sfx('roar');return true;},
    live:()=>Math.hypot(player.pos.x-LBP.x,player.pos.z-LBP.z)<160,won:()=>!!(RV.boss&&RV.boss.hp<=0),
    out:()=>{const b=RV.boss;if(b&&b.hp>0){b.hp=0;world.remove(b.g);}}}};
for(const id in RVB)if(BAB[id])BAB[id].real=1;
/* Story-Stand sichern und wiederherstellen */
function rvRestore(){if(!RV.snap)return;for(const k of RV_KEYS){if(RV.snap[k]===undefined)delete F[k];else F[k]=rvClone(RV.snap[k]);}RV.snap=null;}
{const _s=save;save=function(){if(!RV.snap)return _s.apply(this,arguments);const cur={};for(const k of RV_KEYS){cur[k]=F[k];F[k]=rvClone(RV.snap[k]);}
  try{return _s.apply(this,arguments);}finally{for(const k of RV_KEYS)F[k]=cur[k];}};}
/* Götter: in der Revanche kein Story-Ende (Zeus) und keine Story-Dialoge, nur der Sieg */
{const _gw=godWin;godWin=function(){if(!RV.on||!RVB[RV.on]||!GODS[RV.on])return _gw.apply(this,arguments);
  for(const o of GD.adds)if(o.hp>0){o.hp=0;world.remove(o.g);}GD.adds=[];if(GD.tether){world.remove(GD.tether.m);GD.tether=null;}if(GD.whirl){world.remove(GD.whirl.m);GD.whirl=null;}GD.flood=0;GD.styx=0;
  flash('#ffffff',1);sfx('levelup');CB.slow=.25;CB.slowT=1.2;setTimeout(()=>{GD.e=null;GD.won=0;if(activeBoss&&activeBoss.kind==='god'){activeBoss=null;$('boss').hidden=true;}},1200);};}
/* ---------- Ablauf ---------- */
function rvStart(id){const D=RVB[id],B=BAB[id];if(!D||baBusy())return;
  RV.snap={};for(const k of RV_KEYS)RV.snap[k]=rvClone(F[k]);Object.assign(RV,{on:id,t:0,age:0,won:0,wonT:0,boss:null,skip:1,c0:D.c?D.c():0});
  for(const r of Object.values(IR.rooms))if(r&&(r.id==='riss'||(typeof GODS!=='undefined'&&Object.values(GODS).some(g=>g.room===r.id)))){const p=rvArenaPt();r.out={x:p.x,z:p.z,ry:p.ry};}
  flash('#ffd080',.9);sfx('wake');if(typeof agBanner==='function')agBanner('REVANCHE',B.n,B.cs,3);
  let ok=false;try{ok=D.go();}catch(e){console.error(e);}
  if(!ok){rvRestore();RV.on=null;toast('Das Arenator flackert. Dieser Kampf ist gerade nicht erreichbar.');return;}player.hp=player.maxHp;updHUD();save();}
function rvFinish(won){const id=RV.on,D=RVB[id],B=BAB[id];if(!id)return;RV.on=null;
  try{if(D.live())D.out();}catch(e){console.error(e);}if(IR.on&&D.live&&IR.on)rvLeaveRoom();
  shots.forEach(s=>world.remove(s.m));shots=[];if(activeBoss){activeBoss=null;$('boss').hidden=true;}
  rvRestore();if(id==='leviathan'&&typeof levBuild==='function')levBuild();
  if(won){const p=rvArenaPt();rvTo(p.x,p.z);player.rot=p.ry+PI;camYaw=p.ry;flash('#000',.6);}updHUD();save();}
ANIM.echteRevanche=dt=>{if(!RV.on)return;const D=RVB[RV.on],B=BAB[RV.on];
  if(RV.skip&&D.skip){let n=0;if(D.skip()){while(state==='dialog'&&n++<40)nextLine();}else RV.skip=0;}
  RV.age+=dt;if(!RV.boss&&D.boss)RV.boss=D.boss()||null;if(!RV.won){if(state==='play')RV.t+=dt;
    if(D.won()){RV.won=1;RV.wonT=12;const id=RV.on,t=RV.t;F.baW=F.baW||{};F.baT=F.baT||{};F.baW[id]=(F.baW[id]|0)+1;const best=F.baT[id],rec=!best||t<best;if(rec)F.baT[id]=Math.round(t*10)/10;
      grant(0,600+player.lv*45,'');player.pots=(player.pots|0)+1;if(typeof agBanner==='function')agBanner('REVANCHE GEWONNEN',`${B.n} · ${t.toFixed(1)} s${rec?' · Neue Bestzeit!':''}`,B.cs,3.5);
      setTimeout(()=>toast('Nimm die Beute. In ein paar Sekunden bringt dich das Arenator zurück nach Butterbühl.'),3600);return;}
    if(RV.age>1.5&&!D.live()){rvFinish(false);toast(`Revanche gegen ${B.n} verloren. Die Menge in Butterbühl wartet auf die nächste.`);}return;}
  if(state==='play')RV.wonT-=dt;if(RV.wonT<=0||!D.live())rvFinish(true);};
/* Brakus und Menü: echte Kämpfe zuerst über das Arenator */
{const _bs=baStart;baStart=function(id){if(BAB[id]&&BAB[id].real&&RVB[id])return rvStart(id);return _bs(id);};}
{const _bb=baBusy;baBusy=function(){return !!RV.on||_bb();};}
{const _bm=baMenu;baMenu=function(){const ids=Object.keys(BAB);agShopUI('Boss-Revanche · Arena von Butterbühl','Zurück',()=>ids.map(id=>{const B=BAB[id];
  if(!B.ok())return{n:'??? (noch nicht besiegt)',c:'#777',d:'Besiege diesen Boss erst in der Geschichte.',p:'—',ok:()=>false,buy:()=>{}};
  const w=(F.baW||{})[id]|0,t=(F.baT||{})[id];
  return{n:B.n,c:B.cs,d:(B.real?'Original-Kampf an seinem echten Ort · ':'Auf dem Sand der Arena · ')+(w?`${w}× gewonnen · Bestzeit ${t}s`:'Noch keine Revanche'),p:B.real?'Arenator':'Antreten',ok:()=>!baBusy(),
    buy:()=>setTimeout(()=>{$('shopP').hidden=true;state='play';baStart(id);},0)};}));};}
{const _ba=buildAll;buildAll=function(...a){if(RV.on){RV.on=null;rvRestore();}return _ba(...a);};}
/* ===== Kerberos: echte Revanche in der Unterwelt (v4.9) =====
   Nach der Story liegt Kerberos als Deko auf seiner Insel. Für die Revanche wird er kurz ausgeblendet, ein neuer Kerberos erscheint, man landet auf der Insel.
   Stirbt man, greift sonst der Unterwelt-Tod (Aufwachen in der Unterwelt). In der Revanche geht es stattdessen zurück nach Butterbühl. */
RVB.kerberos={go(){if(typeof owGo!=='function')return false;const D=OWD.uw;F.olKe=0;if(OW.kdeco)OW.kdeco.visible=false;
    if(OW.reg==='uw'&&!(OW.boss&&OW.boss.hp>0))owKerb();owGo('uw',[0,70],{ry:0});if(typeof owSync==='function')owSync();if(!(OW.boss&&OW.boss.hp>0))owKerb();RV.boss=OW.boss;RV.home=1;return !!RV.boss;},
  live:()=>!RV.dead&&OW.reg==='uw'&&Math.hypot(player.pos.x-OWD.uw.cx,player.pos.z-OWD.uw.cz-42)<160,won:()=>!!(RV.boss&&RV.boss.hp<=0),
  out:()=>{const b=RV.boss;if(b&&b.hp>0){owKill([b]);if(OW.boss===b)OW.boss=null;if(activeBoss===b){activeBoss=null;$('boss').hidden=true;}}if(OW.kdeco)OW.kdeco.visible=true;}};
BAB.kerberos.real=1;
{const _od=owDeath;owDeath=function(){if(RV.on==='kerberos'){RV.dead=1;state='cine';flash('#000',1);setTimeout(()=>{player.hp=player.maxHp;state='play';},900);return;}return _od.apply(this,arguments);};}
{const _rf=rvFinish;rvFinish=function(won){const home=RV.home;RV.dead=0;RV.home=0;const r=_rf.apply(this,arguments);
  if(home&&!won){const p=rvArenaPt();rvTo(p.x,p.z);player.rot=p.ry+PI;camYaw=p.ry;flash('#000',.6);}if(home&&typeof owSync==='function')owSync();return r;};}
