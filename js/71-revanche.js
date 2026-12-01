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
