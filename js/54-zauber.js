/* Der Fluch der Sonnenfratze — 54-zauber.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Zauberbuch: neue Zauber =====
   Zehn neue Zauber. Manche verkauft Zauberhändlerin Selma auf dem Marktplatz, manche schaltet die Geschichte frei, und Elite-Gegner und Bosse
   lassen manchmal eine Zauberrolle fallen. Im Zauberbuch (Knopf „Zauber“ oben links) legst du jeden gelernten Zauber auf R, C, X oder die neue Taste Z.
   F.spl = {l:{id:1}, s:{R,C,X,Z}}. Die drei alten Zauber bleiben wie sie sind und lassen sich ebenfalls frei verteilen. */
{const _ff=freshFlags;freshFlags=function(){return Object.assign(_ff(),{spl:{l:{},s:{R:'feuer',C:'frost',X:'schild',Z:null}}});};}
const zbF=()=>{if(!F.spl||typeof F.spl!=='object')F.spl={l:{},s:{R:'feuer',C:'frost',X:'schild',Z:null}};F.spl.l=F.spl.l||{};F.spl.s=Object.assign({R:'feuer',C:'frost',X:'schild',Z:null},F.spl.s||{});return F.spl;};
const ZB_BASE={feuer:'R',frost:'C',schild:'X'};
const zbD=()=>Math.max(1,Math.round(totalDmg()*dmgMul()));
const ZB={fx:[],spears:[],heal:0,rain:0,rainT:0,drain:null,ghost:null,direct:false};
const XSP={
  kette:{n:'Kettenblitz',mp:5,cd:3,lv:8,c:'#9ad8ff',p:2500,how:'Selma',d:'Ein Blitz springt von Gegner zu Gegner, bis zu fünf.'},
  quelle:{n:'Heilquelle',mp:7,cd:16,lv:10,c:'#7dff9a',p:3000,how:'Selma',d:'Heilt 5 Sekunden lang kräftig.'},
  wurzel:{n:'Wurzelgriff',mp:6,cd:10,lv:12,c:'#5aaa3a',p:3500,how:'Selma',d:'Wurzeln halten alle Gegner um dich 3 Sekunden fest.'},
  schatten:{n:'Schattenschritt',mp:4,cd:5,lv:14,c:'#b08aff',p:4000,how:'Selma',d:'Teleport 12 m nach vorn, kurz unverwundbar, trifft alles auf dem Weg.'},
  eisspeer:{n:'Eisspeer',mp:5,cd:2.5,lv:18,c:'#bfe8ff',p:5000,how:'Selma',d:'Durchbohrt alle Gegner in einer Linie und verlangsamt sie.'},
  meteor:{n:'Meteor',mp:9,cd:9,lv:20,c:'#ff6a2a',p:7000,how:'nach der Glutkönigin',ok:()=>(F.c3|0)>=5,d:'Ein Meteor schlägt nach einer Sekunde am Ziel ein. Riesiger Schaden.'},
  geist:{n:'Lichtgeist',mp:8,cd:24,lv:22,c:'#fff2a8',p:8000,how:'nach dem Pakt von Aschwend',ok:()=>(F.pk|0)>=6,d:'Ein Lichtgeist kreist 15 Sekunden um dich und schießt auf Gegner.'},
  sternregen:{n:'Sternenregen',mp:10,cd:14,lv:30,c:'#9af0ff',p:12000,how:'nach dem Sternenfresser',ok:()=>(F.c4|0)>=5,d:'4 Sekunden lang fallen Sterne auf Gegner um dich.'},
  zeitblase:{n:'Zeitblase',mp:9,cd:20,lv:40,c:'#d88aff',p:16000,how:'nach dem Unding',ok:()=>(F.ud|0)>=4,d:'Alle Gegner um dich werden 6 Sekunden lang langsam.'},
  lebensraub:{n:'Lebensraub',mp:7,cd:8,lv:45,c:'#3aff8a',p:20000,how:'nach Hades auf dem Olymp',ok:()=>typeof olG==='function'&&!!olG().hades,d:'Saugt einem Gegner Leben ab und heilt dich.'}};
const zbAll=()=>SPELLS.map(s=>s.id).concat(Object.keys(XSP));
const zbInfo=id=>XSP[id]||SPELLS.find(s=>s.id===id);
const zbLearned=id=>!!ZB_BASE[id]||!!zbF().l[id];
const zbLv=id=>XSP[id]?XSP[id].lv:spLv(SPELLS.find(s=>s.id===id));
const zbMp=id=>XSP[id]?XSP[id].mp:spMp(SPELLS.find(s=>s.id===id));
const zbAvail=id=>XSP[id]&&(!XSP[id].ok||XSP[id].ok());
function zbLearn(id,how){if(!XSP[id]||zbF().l[id])return;zbF().l[id]=1;const free=['Z','R','C','X'].find(k=>!zbF().s[k]);if(free==='Z')zbF().s.Z=id;
  sfx('levelup');if(typeof agBanner==='function')agBanner(how==='rolle'?'ZAUBERROLLE':'NEUER ZAUBER',XSP[id].n+(zbF().s.Z===id?' · Taste Z':' · im Zauberbuch belegen'),XSP[id].c,3.5);zbHot();save();}
/* ---------- Ziele ---------- */
function zbTarget(max){const{from,dir}=aimDir();let best=null,bd=max;for(const e of enemies){if(e.hp<=0||e.type==='static'||e.noAim)continue;const tp=e.g.position.clone();tp.y+=e.hitY;const v=tp.sub(from),d=v.length();if(d<bd&&v.clone().setY(0).normalize().dot(dir.clone().setY(0).normalize())>.75){bd=d;best=e;}}
  if(!best)for(const e of enemies){if(e.hp<=0||e.type==='static')continue;const d=e.g.position.distanceTo(player.pos);if(d<Math.min(max,18)&&d<bd){bd=d;best=e;}}return best;}
const zbNear=(r,fn)=>enemies.filter(e=>e.hp>0&&e.type!=='static'&&e.g.position.distanceTo(player.pos)<r+(e.r||1)).forEach(fn);
function zbBeam(a,b,col,life){const dir=b.clone().sub(a),L=dir.length();if(L<.01)return;const m=new THREE.Mesh(G.cyl,new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false}));
  m.position.copy(a).addScaledVector(dir,.5);m.scale.set(.14,L,.14);m.quaternion.setFromUnitVectors(_UPV,dir.normalize());world.add(m);ZB.fx.push({m,t:life||.22});}
const ePos=e=>e.g.position.clone().setY(e.g.position.y+(e.hitY||1));
/* ---------- Die Zauber ---------- */
const ZCAST={
  kette:()=>{const t0=zbTarget(30);if(!t0){toast('Kein Ziel in Reichweite');return false;}let cur=t0,prev=player.pos.clone().setY(player.pos.y+1.8);const seen=new Set();
    for(let k=0;k<5&&cur;k++){seen.add(cur);const p=ePos(cur);zbBeam(prev,p,0xbfe8ff);burst(p,0x9ad8ff);spellHit(cur,Math.round(zbD()*1.8*(1-k*.12)),p);prev=p;
      let nx=null,nd=11;for(const e of enemies){if(e.hp<=0||seen.has(e)||e.type==='static')continue;const d=e.g.position.distanceTo(cur.g.position);if(d<nd){nd=d;nx=e;}}cur=nx;}sfx('zap');return true;},
  quelle:()=>{ZB.heal=5;const r=P(G.torus,new THREE.MeshBasicMaterial({color:0x7dff9a,transparent:true,opacity:.8,depthWrite:false}),world,player.pos.x,player.pos.y+.4,player.pos.z,1,1,1);r.rotation.x=PI/2;fx.push({s:r,t:0,ring:5});sfx('chime');flash('#7dff9a',.2);return true;},
  wurzel:()=>{let n=0;zbNear(10,e=>{n++;e.stun=Math.max(e.stun||0,e.type==='boss'||e.elite?1:3);spellHit(e,Math.round(zbD()*.8),ePos(e));const p=e.g.position;
      for(let k=0;k<5;k++){const a=k/5*TAU,c=P(G.cone,M('zbRoot',()=>lam({color:0x5a8a2a})),world,p.x+Math.sin(a)*(e.r||1),p.y+.8,p.z+Math.cos(a)*(e.r||1),.25,1.8,.25);c.rotation.set(Math.cos(a)*.4,0,-Math.sin(a)*.4);ZB.fx.push({m:c,t:3});}});
    sfx('clang');if(!n)toast('Wurzeln greifen ins Leere.');return true;},
  schatten:()=>{const dir=new THREE.Vector3(Math.sin(player.rot),0,Math.cos(player.rot)),a=player.pos.clone();const hit=new Set();burst(a.clone().setY(a.y+1),0xb08aff);
    for(let s=0;s<24;s++){const nx=player.pos.x+dir.x*.5,nz=player.pos.z+dir.z*.5;const ox=player.pos.x,oz=player.pos.z;player.pos.x=nx;player.pos.z=nz;constrain(player.pos);if(Math.abs(player.pos.x-nx)>.01||Math.abs(player.pos.z-nz)>.01){break;}
      for(const e of enemies)if(e.hp>0&&!hit.has(e)&&e.type!=='static'&&Math.hypot(e.g.position.x-player.pos.x,e.g.position.z-player.pos.z)<(e.r||1)+1.6){hit.add(e);spellHit(e,zbD()*2,ePos(e));}}
    const gy=H(player.pos.x,player.pos.z);if(isFinite(gy)&&player.pos.y<gy)player.pos.y=gy;player.inv=Math.max(player.inv,.6);player.check&&player.check.copy(player.pos);burst(player.pos.clone().setY(player.pos.y+1),0xb08aff);zbBeam(a.setY(a.y+1),player.pos.clone().setY(player.pos.y+1),0xb08aff,.3);sfx('zap');return true;},
  eisspeer:()=>{const{from,dir}=aimDir();const m=new THREE.Group();P(G.cone,basic(0xdff4ff),m,0,0,0,.25,1.8,.25).rotation.x=PI/2;m.add(glow(0x9ad8ff,2));m.position.copy(from);m.lookAt(from.clone().add(dir));world.add(m);
    ZB.spears.push({m,v:dir.clone().multiplyScalar(45),life:1,hit:new Set()});sfx('mshot');return true;},
  meteor:()=>{const t=zbTarget(35),fw=new THREE.Vector3(Math.sin(player.rot),0,Math.cos(player.rot));const pt=t?t.g.position.clone():player.pos.clone().addScaledVector(fw,14);const gy=H(pt.x,pt.z);pt.y=isFinite(gy)?gy:pt.y;
    if(typeof dyMark==='function')dyMark(pt.x,pt.y,pt.z,6.5,1);const s=new THREE.Group();s.add(glow(0xff8a3a,6));P(G.sph,basic(0xffc040),s,0,0,0,1.2);s.position.set(pt.x+8,pt.y+40,pt.z-6);world.add(s);ZB.fx.push({m:s,t:1,fall:{x:pt.x,y:pt.y,z:pt.z,sx:pt.x+8,sy:pt.y+40,sz:pt.z-6}});
    setTimeout(()=>{world.remove(s);for(let i=0;i<8;i++)burst(pt.clone().add(new THREE.Vector3(R(-3,3),R(0,2),R(-3,3))),i%2?0xff6a20:0xffc040);flash('#ff8a3a',.3);CB.shake=Math.max(CB.shake,.6);sfx('boom');
      for(const e of enemies){if(e.hp<=0||e.type==='static')continue;if(Math.hypot(e.g.position.x-pt.x,e.g.position.z-pt.z)<6.5+(e.r||1)){spellHit(e,Math.round(zbD()*4.5),ePos(e));e.stun=Math.max(e.stun||0,e.type==='boss'?.3:1);}}},1000);return true;},
  geist:()=>{if(ZB.ghost)world.remove(ZB.ghost.g);const g=glow(0xfff2a8,2.4);world.add(g);ZB.ghost={g,t:15,cd:.4};sfx('chime');return true;},
  sternregen:()=>{ZB.rain=4;ZB.rainT=0;sfx('zap');flash('#9af0ff',.2);return true;},
  zeitblase:()=>{let n=0;zbNear(14,e=>{n++;e.slowT=Math.max(e.slowT||0,6);e.stun=Math.max(e.stun||0,e.type==='boss'?.2:.8);});
    const m=new THREE.Mesh(G.sph,new THREE.MeshBasicMaterial({color:0xd88aff,transparent:true,opacity:.22,blending:THREE.AdditiveBlending,depthWrite:false}));m.position.copy(player.pos).setY(player.pos.y+1);world.add(m);ZB.fx.push({m,t:1,grow:14});sfx('wake');if(!n)toast('Niemand in der Zeitblase.');return true;},
  lebensraub:()=>{const t=zbTarget(22);if(!t){toast('Kein Ziel in Reichweite');return false;}ZB.drain={e:t,t:2.2,tick:0};sfx('hum');return true;}};
function zbCast(id){if(state!=='play'||!id)return;const sp=XSP[id];if(!sp)return;if(!zbLearned(id)){toast(`${sp.n} hast du noch nicht gelernt`);return;}
  if(player.lv<sp.lv){toast(`${sp.n} kannst du ab Stufe ${sp.lv} wirken`);return;}if((RPG.cds[id]||0)>time)return;if(RPG.mp<sp.mp){toast('Nicht genug Mana');beep(200,.1,'square',.04);return;}
  if(ZCAST[id]()===false)return;RPG.mp-=sp.mp;RPG.cds[id]=time+sp.cd*(typeof spCdMul==='function'?spCdMul(id):1);if(typeof mpShot==='function'&&id==='eisspeer'){}updHot();}
/* Tasten R/C/X folgen der Belegung, Z ist neu */
{const _cs=castSpell;castSpell=function(id){const sl=ZB_BASE[id];if(sl&&!ZB.direct){const want=zbF().s[sl];if(want===null||want===undefined){return;}if(want!==id){if(ZB_BASE[want]){ZB.direct=true;try{_cs(want);}finally{ZB.direct=false;}return;}return zbCast(want);}}return _cs(id);};}
function zbCastSlot(k){const id=zbF().s[k];if(!id){toast('Taste Z ist frei. Leg im Zauberbuch einen Zauber darauf.');return;}if(ZB_BASE[id]){ZB.direct=true;try{castSpell(id);}finally{ZB.direct=false;}}else zbCast(id);}
addEventListener('keydown',e=>{if(e.repeat||state!=='play')return;if(e.key==='z'||e.key==='Z'){zbCastSlot('Z');}});
/* ---------- Zauberleiste ---------- */
function zbSlotEl(k){return k==='Z'?$('hs-zslot'):$('hs-'+{R:'feuer',C:'frost',X:'schild'}[k]);}
function zbHot(){const hb=$('hotbar');if(!hb)return;if(!$('hs-zslot')){const d=document.createElement('div');d.className='hs';d.id='hs-zslot';const cd=document.createElement('div');cd.className='cd';const b=document.createElement('b');b.textContent='Z';
    const s=document.createElement('span');const m=document.createElement('i');d.append(cd,b,s,m);d.addEventListener('pointerdown',ev=>{ev.stopPropagation();zbCastSlot('Z');});hb.appendChild(d);}
  for(const k of['R','C','X','Z']){const el=zbSlotEl(k);if(!el)continue;const id=zbF().s[k],inf=id&&zbInfo(id);el.querySelector('span').textContent=inf?inf.n:'frei';el.querySelector('b').textContent=k;el.style.setProperty('--c',inf?inf.c:'#555');
    const lock=!id||player.lv<zbLv(id),cd=id?Math.max(0,(RPG.cds[id]||0)-time):0;el.classList.toggle('lock',lock);el.classList.toggle('nomp',!lock&&RPG.mp<zbMp(id));el.querySelector('i').textContent=id?zbMp(id)+' Mana':'—';
    el.querySelector('.cd').style.height=lock?'100%':Math.min(100,cd/(inf.cd||1)*100)+'%';}}
{const _uh=updHot;updHot=function(){_uh();try{zbHot();}catch(e){}};}
{const _bh=buildHotbar;buildHotbar=function(){_bh();try{zbHot();}catch(e){}};}
/* ---------- Zauberbuch-Fenster ---------- */
function zbRow(id,shop){const inf=zbInfo(id),L=zbLearned(id),av=!XSP[id]||zbAvail(id),d=document.createElement('div');d.className='shop';const a=document.createElement('div');const b=document.createElement('b');b.style.color=inf.c;b.textContent=inf.n;
  const p=document.createElement('p');p.textContent=`${inf.d} · ${zbMp(id)} Mana · ab Stufe ${zbLv(id)}`+(L?'':av?` · ${XSP[id].p} Gold bei Selma`:` · freigeschaltet ${XSP[id].how}`);a.append(b,p);d.appendChild(a);
  const row=document.createElement('div');row.style.cssText='display:flex;gap:4px;flex-wrap:wrap';
  if(shop&&!L){const btn=document.createElement('button');btn.className='btn';btn.textContent=av?`${XSP[id].p} Gold`:'Gesperrt';btn.disabled=!av||player.gold<XSP[id].p;btn.onclick=()=>{if(player.gold<XSP[id].p)return;player.gold-=XSP[id].p;zbLearn(id,'kauf');updHUD();zbUI(shop);};row.appendChild(btn);}
  else if(L)for(const k of['R','C','X','Z']){const btn=document.createElement('button');btn.className='btn';const on=zbF().s[k]===id;btn.textContent=on?k+' ✓':k;btn.title='Auf Taste '+k+' legen';
    btn.onclick=()=>{const S=zbF().s;for(const q in S)if(S[q]===id)S[q]=null;S[k]=id;zbHot();save();zbUI(shop);};row.appendChild(btn);}
  d.appendChild(row);return d;}
function zbUI(shop){let P_=$('zbP');if(!P_){P_=document.createElement('div');P_.id='zbP';P_.className='panel';P_.hidden=true;P_.innerHTML='<div class="box" style="max-width:760px;width:96vw"><h2 id="zbH">Zauberbuch</h2><p id="zbS" style="margin:0 0 8px"></p><div id="zbL" style="max-height:62vh;overflow:auto"></div><div class="row"><button class="btn" id="zbX" type="button">Schließen</button></div></div>';
    document.body.appendChild(P_);$('zbX').onclick=()=>{P_.hidden=true;state='play';};}
  state='menu';P_.hidden=false;$('zbH').textContent=shop?'Selmas Zauberstand':'Zauberbuch';
  $('zbS').textContent=shop?`Dein Gold: ${player.gold}. Gelernte Zauber legst du im Zauberbuch (Knopf „Zauber“) auf eine Taste.`:'Leg gelernte Zauber auf R, C, X oder Z. Neue Zauber gibt es bei Zauberhändlerin Selma auf dem Marktplatz, durch die Geschichte und als Zauberrolle von starken Gegnern.';
  const L=$('zbL');L.textContent='';for(const id of(shop?Object.keys(XSP):zbAll()))L.appendChild(zbRow(id,shop));}
{const pills=document.querySelector('.pills'),sb=$('setBtn');if(pills&&sb){const b=document.createElement('button');b.className='pill';b.id='zbBtn';b.type='button';b.textContent='Zauber';b.onclick=()=>{if(state==='play')zbUI(false);};pills.insertBefore(b,sb);}}
/* ---------- Zauberhändlerin Selma ---------- */
const SELMA={x:-22,z:22};Object.assign(NPC_MDL,{selma:'npc_gelehrt'});
function talkSelma(){dialog([['Zauberhändlerin Selma','Zauber! Frisch aus dem Kessel! Kettenblitz, Wurzelgriff, Schattenschritt … und für die ganz Mutigen ein paar Dinge, die ich nur verkaufe, wenn du schon was erlebt hast.']],()=>zbUI(true));}
{const _ba=buildAll;buildAll=function(...a){const r=_ba(...a);try{const v=namedVillager(SELMA.x,SELMA.z,280,1.2,v=>{P(G.cone,M('selmaHat',()=>lam({color:0x6a2a9a})),v,0,2.3,0,.45,1.2,.45);const s=glow(0xd88aff,.9);s.position.set(0,3,0);v.add(s);});npc('selma','Zauberhändlerin Selma',v,()=>talkSelma());}catch(e){console.error(e);}return r;};}
{const _mf=markFor;markFor=function(id){if(id==='selma'&&Object.keys(XSP).some(k=>!zbLearned(k)&&zbAvail(k)&&player.lv>=XSP[k].lv&&player.gold>=XSP[k].p))return'?';return _mf(id);};}
MAP_POI.push(['Zauberhändlerin Selma',SELMA.x,SELMA.z,'city']);
/* Zauberrollen von Elite-Gegnern und Bossen */
{const _k=killE;killE=function(e){const r=_k.apply(this,arguments);try{if(e&&(e.elite||e.type==='boss')&&Math.random()<.06){const c=Object.keys(XSP).filter(k=>!zbLearned(k)&&zbAvail(k));if(c.length)zbLearn(pick(c),'rolle');}}catch(_){}return r;};}
/* ---------- Laufende Effekte ---------- */
ANIM.zauber=dt=>{for(let i=ZB.fx.length-1;i>=0;i--){const f=ZB.fx[i];f.t-=dt;if(f.fall){const k=1-f.t;f.m.position.set(f.fall.sx+(f.fall.x-f.fall.sx)*k,f.fall.sy+(f.fall.y-f.fall.sy)*k,f.fall.sz+(f.fall.z-f.fall.sz)*k);}
    if(f.grow){const s=Math.min(f.grow,(1-f.t)*f.grow*2);f.m.scale.setScalar(s);f.m.material.opacity=.22*Math.max(0,f.t);}if(f.t<=0){world.remove(f.m);ZB.fx.splice(i,1);}}
  for(let i=ZB.spears.length-1;i>=0;i--){const s=ZB.spears[i];s.life-=dt;s.m.position.addScaledVector(s.v,dt);const p=s.m.position;
    for(const e of enemies){if(e.hp<=0||s.hit.has(e)||e.type==='static')continue;if(ePos(e).distanceTo(p)<(e.r||1)+1){s.hit.add(e);spellHit(e,Math.round(zbD()*2.6),p.clone());e.slowT=Math.max(e.slowT||0,5);burst(p.clone(),0xbfe8ff);}}
    const gy=H(p.x,p.z);if(s.life<=0||(isFinite(gy)&&p.y<gy)){world.remove(s.m);ZB.spears.splice(i,1);}}
  if(state!=='play')return;
  if(ZB.heal>0){ZB.heal-=dt;player.hp=Math.min(player.maxHp,player.hp+player.maxHp*.06*dt);if(Math.random()<dt*6)burst(player.pos.clone().add(new THREE.Vector3(R(-1,1),R(.5,2.5),R(-1,1))),0x7dff9a);updHUD();}
  if(ZB.rain>0){ZB.rain-=dt;ZB.rainT-=dt;if(ZB.rainT<=0){ZB.rainT=.22;const list=enemies.filter(e=>e.hp>0&&e.type!=='static'&&e.g.position.distanceTo(player.pos)<16);const e=list.length?pick(list):null;
      const pt=e?e.g.position.clone():player.pos.clone().add(new THREE.Vector3(R(-12,12),0,R(-12,12)));zbBeam(pt.clone().add(new THREE.Vector3(3,18,-2)),pt.clone().setY(pt.y+.5),0x9af0ff,.18);burst(pt.clone().setY(pt.y+1),0x9af0ff);
      for(const o of enemies){if(o.hp<=0||o.type==='static')continue;if(Math.hypot(o.g.position.x-pt.x,o.g.position.z-pt.z)<3+(o.r||1))spellHit(o,Math.round(zbD()*1.1),ePos(o));}}}
  const D=ZB.drain;if(D){D.t-=dt;D.tick-=dt;if(D.e.hp<=0||D.t<=0||D.e.g.position.distanceTo(player.pos)>26){ZB.drain=null;}else{if(Math.random()<.5)zbBeam(player.pos.clone().setY(player.pos.y+1.6),ePos(D.e),0x3aff8a,.06);
      if(D.tick<=0){D.tick=.45;spellHit(D.e,Math.round(zbD()*1.1),ePos(D.e));player.hp=Math.min(player.maxHp,player.hp+Math.max(1,Math.ceil(player.maxHp*.04)));updHUD();}}}
  const Gh=ZB.ghost;if(Gh){Gh.t-=dt;Gh.cd-=dt;const a=time*2.2;Gh.g.position.set(player.pos.x+Math.sin(a)*2.2,player.pos.y+2.6+Math.sin(time*4)*.3,player.pos.z+Math.cos(a)*2.2);
    if(Gh.cd<=0){Gh.cd=.7;let best=null,bd=20;for(const e of enemies){if(e.hp<=0||e.type==='static')continue;const d=e.g.position.distanceTo(player.pos);if(d<bd){bd=d;best=e;}}if(best){zbBeam(Gh.g.position.clone(),ePos(best),0xfff2a8,.15);spellHit(best,Math.round(zbD()*.9),ePos(best));}}
    if(Gh.t<=0){world.remove(Gh.g);ZB.ghost=null;}}};
