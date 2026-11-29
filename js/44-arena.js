/* Der Fluch der Sonnenfratze — 44-arena.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Endlos-Arena mit Rangliste =====
   Arenameister Brakus bietet neben den klassischen Runden die Endlos-Arena an: Wellen ohne Ende, die mit dir mitwachsen.
   Jede 5. Welle ein Mini-Boss mit zufälligen Eigenschaften (Spiegelnd, Teilend, Rasend, Gepanzert, Regenerierend, Explodierend, Riesig).
   Bestleistung landet in der Online-Rangliste (sonne/arena). */
const EA={on:false,w:0,alive:0,list:[],pause:0,best:0};
const EA_MOD={spiegel:{n:'Spiegelnd',c:'#c8d8ff'},teilt:{n:'Teilend',c:'#7dff8a'},rasend:{n:'Rasend',c:'#ff5a3a'},panzer:{n:'Gepanzert',c:'#d8d8e0'},heilt:{n:'Regenerierend',c:'#7dffea'},explo:{n:'Explodierend',c:'#ffa040'},riese:{n:'Riesig',c:'#ffe27a'}};
const eaPD=()=>Math.max(1,totalDmg()*dmgMul());
function eaHud(){let h=$('eaHud');if(!h){h=document.createElement('div');h.id='eaHud';h.style.cssText='position:fixed;top:64px;left:50%;transform:translateX(-50%);padding:6px 16px;border-radius:12px;background:rgba(20,10,10,.75);border:1px solid #ffc83d;color:#ffe27a;font-family:inherit;font-size:16px;z-index:30;pointer-events:none';document.body.appendChild(h);}
  h.hidden=!EA.on;if(EA.on)h.textContent=`Endlos-Arena · Welle ${EA.w} · ${EA.alive} übrig · Rekord ${Math.max(EA.best,F.eaBest|0)}`;}
function eaStart(){if(EA.on||arenaRun)return;Object.assign(EA,{on:true,w:0,alive:0,list:[],pause:2.5,start:1});toast('Endlos-Arena! Geh in die Mitte. Wer den Sand verlässt, beendet den Lauf.');eaHud();}
function eaSpawn(kind,x,z,mult){let e;const w=EA.w;
  if(kind==='gob')e=goblinE(x,z,pick(['glut','gruen','frost']));else if(kind==='bat')e=batE(x,H(x,z)+5,z);else if(kind==='kn')e=knightE(x,z,Math.random()<.2);
  else if(kind==='skel')e=skelE(x,z);else if(kind==='ghost')e=ghostE(x,z);else e=golemE(x,z);
  if(typeof rpgEnemy==='function'&&!e.ai)rpgEnemy(e);const hp=Math.round(eaPD()*(kind==='golem'?9:kind==='kn'||kind==='skel'?5:3.2)*(1+w*.14)*(mult||1));e.hp=e.max=Math.max(e.hp,hp);
  e.dmg=Math.max(1,Math.round((e.dmg||1)*(1+w*.05)));e.noRespawn=1;e.aggro=1;e.aggroT=1e9;e.ea=1;e.xp=Math.round(xpNeed(player.lv)*.006*(1+w*.05));e.gold=10+w*4;EA.alive++;EA.list.push(e);
  const od=e.onDie;e.onDie=()=>{od&&od();if(EA.on&&e.ea){EA.alive--;eaOnDie(e);}eaHud();};return e;}
function eaWave(){const A=WORLD.arena;EA.w++;const w=EA.w,boss=w%5===0;sfx('roar');flash(boss?'#ff5a3a':'#ffd080',.25);
  if(boss){const mods=Object.keys(EA_MOD).sort(()=>Math.random()-.5).slice(0,Math.min(3,1+Math.floor(w/10)));const a=R(0,TAU);
    const e=eaSpawn(w%10===0?'golem':'kn',A.x+Math.sin(a)*10,A.z+Math.cos(a)*10,6+w*.2);e.eaMods=mods;e.elite=1;e.name='Champion: '+mods.map(m=>EA_MOD[m].n).join(', ');
    if(mods.includes('riese')){e.g.scale.multiplyScalar(1.8);e.bs=(e.bs||1)*1.8;e.r=(e.r||1)*1.8;e.hp=e.max=e.max*2;}if(mods.includes('rasend'))e.speed=(e.speed||3)*1.6;
    const s=glow(0xff3a2a,5);s.position.y=(e.hitY||2)+1;e.g.add(s);toast(`Welle ${w}: ${e.name}!`);activeBoss=e;if(typeof showBoss==='function')showBoss(e);
    for(let i=0;i<2+Math.floor(w/10);i++){const b=R(0,TAU);eaSpawn('gob',A.x+Math.sin(b)*16,A.z+Math.cos(b)*16);}}
  else{const n=3+Math.min(9,Math.floor(w*.8)),pool=w<3?['gob','bat']:w<7?['gob','bat','kn','skel']:['kn','skel','ghost','bat','gob'];
    for(let i=0;i<n;i++){const a=i/n*TAU,x=A.x+Math.sin(a)*17,z=A.z+Math.cos(a)*17;eaSpawn(pick(pool),x,z);}if(w>=8&&w%4===0){const a=R(0,TAU);eaSpawn('golem',A.x+Math.sin(a)*14,A.z+Math.cos(a)*14);}
    toast(`Welle ${w}`);}eaHud();}
function eaOnDie(e){const A=WORLD.arena,m=e.eaMods||[];
  if(m.includes('teilt')&&!e.eaKid)for(let k=0;k<2;k++){const c=eaSpawn('kn',e.g.position.x+R(-2,2),e.g.position.z+R(-2,2),2);c.eaKid=1;c.g.scale.multiplyScalar(.8);c.name='Splitter';}
  if(m.includes('explo')){const p=e.g.position.clone();if(typeof dyMark==='function')dyMark(p.x,p.y,p.z,6,1.2);setTimeout(()=>{if(!EA.on)return;burst(p.clone().setY(p.y+1),0xffa040);sfx('boom');CB.shake=Math.max(CB.shake,.5);
    if(Math.hypot(player.pos.x-p.x,player.pos.z-p.z)<6.4)hurt(Math.max(1,Math.ceil(player.maxHp*.15))/(1+player.lv*.035));},1200);toast('Er explodiert gleich! Weg da!');}
  if(e.eaMods){if(activeBoss===e){activeBoss=null;$('boss').hidden=true;}const it=makeItem(Math.min(12,2+Math.floor(EA.w/4)),Math.min(4,1+Math.floor(EA.w/10)+(Math.random()<.3?1:0)));dropItem(it,A.x,A.z);player.pots=(player.pots|0)+1;feed('+1 Heiltrank','#ff7ab0');}}
/* Eigenschaften der Champions */
{const _oh=onHit;onHit=function(e,v,crit){const r=_oh.apply(this,arguments);if(e&&e.eaMods&&e.hp>0&&e.eaMods.includes('spiegel')&&Math.random()<.25){hurt(Math.max(1,Math.ceil(player.maxHp*.04))/(1+player.lv*.035));
    burst(player.pos.clone().setY(player.pos.y+1.5),0xc8d8ff);if(!EA.spT){EA.spT=1;toast('Spiegelnd! Ein Teil deiner Treffer kommt zurück.');}}return r;};}
function eaEnd(why){if(!EA.on)return;const w=Math.max(0,EA.w-(EA.alive>0?1:0));EA.on=false;for(const e of EA.list)if(e.hp>0){e.hp=0;world.remove(e.g);}EA.list=[];if(activeBoss&&activeBoss.ea){activeBoss=null;$('boss').hidden=true;}
  const prev=F.eaBest|0;if(w>prev)F.eaBest=w;EA.best=Math.max(EA.best,w);const gold=Math.round(w*w*12+w*40);if(gold)grant(Math.round(xpNeed(player.lv)*.02*w),gold,'');
  toast(`${why} · ${w} Wellen geschafft${w>prev?' · Neuer Rekord!':''}${gold?` · +${gold} Gold`:''}`);eaHud();eaSubmit(w);save();}
ANIM.endlosArena=dt=>{if(!EA.on)return;const A=WORLD.arena;if(!A){EA.on=false;eaHud();return;}const d=Math.hypot(player.pos.x-A.x,player.pos.z-A.z);
  if(EA.start){if(d<16){EA.start=0;EA.pause=1.5;}else if(d>A.r+80){EA.on=false;eaHud();}return;}
  if(d>A.r+10){eaEnd('Du hast den Sand verlassen');return;}if(state!=='play')return;
  for(const e of EA.list){if(e.hp<=0||!e.eaMods)continue;const m=e.eaMods;
    if(m.includes('heilt')&&e.hp<e.max){e.hp=Math.min(e.max,e.hp+e.max*.015*dt);if(Math.random()<dt*2)burst(e.g.position.clone().setY(e.g.position.y+2),0x7dffea);}
    if(m.includes('panzer')){e.pzT=(e.pzT||0)+dt;const on=(e.pzT%5)>3.6;if(on!==!!e.shield){e.shield=on;if(on){burst(e.g.position.clone().setY(e.g.position.y+2),0xd8d8e0);if(!EA.pzT){EA.pzT=1;toast('Gepanzert! Warte, bis der Panzer wieder fällt.');}}}}}
  if(EA.alive<=0){EA.pause-=dt;if(EA.pause<=0){EA.pause=EA.w%5===4?5:3.5;if(EA.w>0&&EA.w%5===0){player.hp=Math.min(player.maxHp,player.hp+Math.ceil(player.maxHp*.25));feed('Die Menge jubelt: +25 % Herzen','#7dff8a');}eaWave();}}};
/* ---------- Rangliste ---------- */
function eaId(){try{let i=localStorage.getItem('sf-arena-id');if(!i){i='a'+Math.random().toString(36).slice(2,11);localStorage.setItem('sf-arena-id',i);}return i;}catch(e){return null;}}
function eaSubmit(w){if(!FB_URL||window.claude||!w)return;const id=eaId();if(!id||w<(F.eaSent|0))return;F.eaSent=w;
  fetch(FB_URL.replace(/\/+$/,'')+'/sonne/arena/'+id+'.json',{method:'PUT',body:JSON.stringify({n:(customName()||'Fennick').slice(0,20),w,lv:player.lv|0,c:player.cls||'',t:Date.now()})}).catch(()=>{});}
async function eaBoard(){if(!FB_URL||window.claude)return[];try{const r=await fetch(FB_URL.replace(/\/+$/,'')+'/sonne/arena.json');const d=await r.json();if(!d)return[];
  return Object.values(d).filter(x=>x&&Number.isFinite(x.w)).map(x=>({n:clean(String(x.n||'?')).slice(0,20),w:x.w|0,lv:x.lv|0})).sort((a,b)=>b.w-a.w).slice(0,10);}catch(e){return null;}}
async function eaBoardUI(){agShopUI('Rangliste der Endlos-Arena','Schließen',()=>[{n:'Lade…',d:'',p:'—',ok:()=>false,buy:()=>{}}]);const L=await eaBoard();if($('shopP').hidden)return;
  agShopUI('Rangliste der Endlos-Arena','Schließen',()=>L===null?[{n:'Die Rangliste ist gerade nicht erreichbar.',d:'',p:'—',ok:()=>false,buy:()=>{}}]:L.length?L.map((x,i)=>({n:`${i+1}. ${x.n}`,c:i===0?'#ffe27a':i<3?'#d8d8e0':'#c8b070',d:`Stufe ${x.lv}`,p:`${x.w} Wellen`,ok:()=>false,buy:()=>{}})).concat([{n:`Dein Rekord: ${F.eaBest|0} Wellen`,c:'#7dff8a',d:'',p:'—',ok:()=>false,buy:()=>{}}]):[{n:'Noch niemand auf der Liste. Sei die oder der Erste!',d:'',p:'—',ok:()=>false,buy:()=>{}}]);}
{const _tb=talkBrakus;talkBrakus=function(){if(arenaRun||EA.on){dialog(say('Arenameister Brakus','Kämpf, Lehrling! Die Menge will Funken sehen!'));return;}
  agShopUI('Arenameister Brakus','Später',()=>[{n:`Klassische Runde ${(F.arena|0)+1}`,c:'#ffc83d',d:'Drei Wellen, Gold und Beute für den Sieger',p:'Antreten',ok:()=>true,buy:()=>setTimeout(()=>{$('shopP').hidden=true;state='play';_tb();},0)},
    {n:'Endlos-Arena',c:'#ff5a3a',d:'Wellen ohne Ende, jede fünfte mit einem Champion. Je weiter, desto mehr Gold.',p:'Starten',ok:()=>true,buy:()=>setTimeout(()=>{$('shopP').hidden=true;state='play';eaStart();},0)},
    {n:'Rangliste',c:'#9ad8ff',d:`Dein Rekord: ${F.eaBest|0} Wellen`,p:'Ansehen',ok:()=>true,buy:()=>setTimeout(eaBoardUI,0)}]);};}
