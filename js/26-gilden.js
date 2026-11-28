/* Der Fluch der Sonnenfratze — 26-gilden.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===================== GILDEN =====================
   Spieler gründen eine Gilde (Name, Kürzel, Farbe) oder treten einer Gilde bei, die gerade jemand online trägt.
   Alles läuft über das Live-Signal, das jeder Spieler ohnehin sendet (room.presence), es braucht also keine neue Datenbank.
   Die Gildenzugehörigkeit bleibt im Browser gespeichert (sf-gilde).
   Gildenkameraden helfen sich:
   - Gildenbund: Ist ein Kamerad in der Nähe (35 m), machst du 15 % mehr Schaden und bekommst 50 % mehr EP (statt 25 % in normaler Gruppe).
   - Gemeinsam gegen Bosse: Kämpft ihr gegen denselben Boss, zählt der Schaden des Kameraden auch bei dir.
   - Gildenbeute: Besiegt ein Kamerad in deiner Nähe (70 m) einen Gegner, bekommst du die Hälfte seiner EP.
   - Gildenheilung: Der Heilzauber (G) eines Kameraden wirkt auf 30 m und heilt dich stärker.
   - Hilferuf: ein Knopf (oder „/hilfe“ im Chat), alle Kameraden sehen ein Banner mit „Hinreisen“ und dein Ziel im Kompass.
   - Gildenchat: im Chat „/g Text“ schreiben, nur Kameraden lesen es. Kürzel [TAG] steht über dem Kopf. */
const GLD={id:'',n:'',tag:'',hue:.33,acc:0,accT:0,ghN:0,gh:null,kAcc:0,kT:0,gkN:0,gk:null,gs:null,help:null,helpCd:0,bossRef:null,bossHp:0,coop:0,bund:false,helps:new Map()};
const G_COL=[.0,.08,.16,.33,.55,.75];
function gLoad(){try{const s=JSON.parse(localStorage.getItem('sf-gilde')||'null');if(s&&s.id){GLD.id=String(s.id).slice(0,12);GLD.n=clean(s.n).slice(0,24);GLD.tag=gTagClean(s.tag);GLD.hue=+s.hue||.33;}}catch(e){}}
function gSave(){try{if(GLD.id)localStorage.setItem('sf-gilde',JSON.stringify({id:GLD.id,n:GLD.n,tag:GLD.tag,hue:GLD.hue}));else localStorage.removeItem('sf-gilde');}catch(e){}}
function gTagClean(t){return String(t||'').toUpperCase().replace(/[^A-Z0-9ÄÖÜ]/g,'').slice(0,4);}
gLoad();
function gMate(r){const gd=r&&r.pr&&r.pr.gd;return !!(GLD.id&&gd&&gd.i===GLD.id);}
function gDist(r){return Math.hypot(r.tp.x-player.pos.x,r.tp.z-player.pos.z);}
function gMates(){return[...remotes.values()].filter(gMate);}
function gNear(m=35){return gMates().some(r=>gDist(r)<m);}
/* eigenes Signal um die Gildenfelder erweitern */
function gWrap(){if(!room||room._gw)return;room._gw=1;const _p=room.presence.bind(room);
  room.presence=o=>_p(Object.assign(o,{gd:GLD.id?{i:GLD.id,n:GLD.n,t:GLD.tag,h:+GLD.hue.toFixed(2)}:undefined,gh:GLD.id&&GLD.gh||undefined,gk:GLD.id&&GLD.gk||undefined,gs:GLD.id&&GLD.gs||undefined,gp:GLD.id&&GLD.help||undefined}));}
/* Kürzel über dem Kopf */
{const _st=setTag;setTag=function(r){const n0=r.name,gd=r.pr&&r.pr.gd,t=gd?gTagClean(gd.t):'';if(t)r.name=`[${t}] ${n0}`;try{_st(r);}finally{r.name=n0;}};}
/* Gildenbund: mehr Schaden und mehr EP in der Nähe von Kameraden */
{const _rd=rollDmg;rollDmg=function(e,pos,mult){return _rd(e,pos,(mult===undefined?1:mult)*(GLD.bund?1.15:1));};}
{const _gb=groupBonus;groupBonus=function(){return GLD.bund?1.5:_gb();};}
/* Gildenbeute: eigene Siege an die Kameraden melden (EP werden gesammelt und gebündelt gesendet) */
{const _k=killE;killE=function(e){_k(e);if(GLD.id&&room&&!e.summon&&e.type!=='static')GLD.kAcc+=Math.max(0,+e.xp||0);};}
/* ---------- Gildenfenster ---------- */
function gPanel(){let P=$('gldP');if(P)return P;P=document.createElement('div');P.className='panel';P.id='gldP';P.hidden=true;
  P.innerHTML='<div class="box"><h2>Gilde</h2><div id="gldL"></div><div class="row"><button class="btn" id="gldX" type="button">Schließen</button></div></div>';document.body.appendChild(P);
  $('gldX').onclick=()=>{P.hidden=true;state='play';};return P;}
function gEl(t,c,txt){const e=document.createElement(t);if(c)e.className=c;if(txt!==undefined)e.textContent=txt;return e;}
function gBtn(txt,fn,cls='btn'){const b=gEl('button',cls,txt);b.type='button';b.onclick=fn;return b;}
function gInput(ph,max,val=''){const i=gEl('input','gld-in');i.maxLength=max;i.placeholder=ph;i.value=val;for(const ev of['keydown','keyup'])i.addEventListener(ev,e=>e.stopPropagation());return i;}
function openGuild(){if(state!=='play'&&state!=='menu')return;if($('plP'))$('plP').hidden=true;state='menu';gPanel().hidden=false;renderGuild();}
function renderGuild(){const L=$('gldL');if(!L)return;L.textContent='';const col=h=>'#'+new THREE.Color().setHSL(h,.75,.62).getHexString();
  if(!room){L.appendChild(gEl('p','qhint','Gilden brauchen die Mehrspieler-Verbindung. Gerade spielst du allein.'));}
  if(GLD.id){
    const hd=gEl('div','gld-head');const t=gEl('span','gld-tag','['+GLD.tag+']');t.style.background=col(GLD.hue);hd.append(t,gEl('b','',GLD.n));L.appendChild(hd);
    const ms=gMates();L.appendChild(gEl('h3','qb-h',`Kameraden online (${ms.length})`));
    if(!ms.length)L.appendChild(gEl('p','qhint','Gerade ist niemand aus deiner Gilde online. Sag deinen Freunden das Kürzel und den Namen: Sie treten bei, sobald ihr gleichzeitig spielt.'));
    for(const r of ms){const d=gEl('div','shop');const a=gEl('div');a.append(gEl('b','',r.name),gEl('p','',`${(CLS[r.cl]||CLS.magier).ic} ${(CLS[r.cl]||CLS.magier).n} · Stufe ${r.lv} · ♥${r.hp??'?'} · ${r.rg||'Unterwegs'} · ${Math.round(gDist(r))} m`));
      d.append(a,gBtn('Hinreisen',()=>{$('gldP').hidden=true;state='play';travelTo(r);}));L.appendChild(d);}
    const row=gEl('div','row2');row.style.margin='10px 0';
    row.append(gBtn(time<GLD.helpCd?`Hilferuf (${Math.ceil(GLD.helpCd-time)} s)`:'⚑ Hilferuf senden',()=>{gHelp();renderGuild();}),
      gBtn('Gilde verlassen',()=>{if(!confirm(`Gilde „${GLD.n}“ wirklich verlassen?`))return;feed(`Du hast die Gilde ${GLD.n} verlassen`,'#ffd23a');GLD.id=GLD.n=GLD.tag='';gSave();refreshTags();renderGuild();},'btn gld-leave'));L.appendChild(row);
    const ul=gEl('ul','gld-perks');for(const s of['Gildenbund: In der Nähe eines Kameraden (35 m) machst du 15 % mehr Schaden und bekommst 50 % mehr EP.','Gemeinsam gegen Bosse: Kämpft ihr gegen denselben Boss, zählt der Schaden deines Kameraden auch bei dir.','Gildenbeute: Besiegt ein Kamerad in deiner Nähe einen Gegner, bekommst du die Hälfte seiner EP.','Gildenheilung: Der Heilzauber (G) eines Kameraden erreicht dich auf 30 m und heilt stärker.','Gildenchat: Schreib im Chat „/g Text“. Hilferuf auch mit „/hilfe“.'])ul.appendChild(gEl('li','',s));L.appendChild(ul);
    return;}
  L.appendChild(gEl('p','qhint','Gründe eine Gilde oder tritt einer bei. Gildenkameraden helfen sich gegen Gegner: mehr Schaden zusammen, geteilte EP, gemeinsamer Bossschaden, Heilung und Hilferufe.'));
  /* Gilden, die gerade jemand trägt */
  const seen=new Map();for(const r of remotes.values()){const gd=r.pr&&r.pr.gd;if(!gd||!gd.i)continue;const k=String(gd.i).slice(0,12);if(!seen.has(k))seen.set(k,{i:k,n:clean(gd.n).slice(0,24),t:gTagClean(gd.t),h:+gd.h||.33,m:[]});seen.get(k).m.push(r.name);}
  L.appendChild(gEl('h3','qb-h','Gilden in der Welt'));
  if(!seen.size)L.appendChild(gEl('p','qhint','Gerade ist keine Gilde online. Gründe die erste!'));
  for(const g of seen.values()){const d=gEl('div','shop');const a=gEl('div');const t=gEl('span','gld-tag','['+g.t+']');t.style.background=col(g.h);const b=gEl('b','',' '+g.n);a.append(t,b,gEl('p','',`Online: ${g.m.join(', ')}`));
    d.append(a,gBtn('Beitreten',()=>{Object.assign(GLD,{id:g.i,n:g.n,tag:g.t,hue:g.h});gSave();refreshTags();feed(`Du bist der Gilde ${g.n} beigetreten`,'#ffd23a');if(typeof questBanner==='function')questBanner('Gilde beigetreten',g.n);GLD.gs={t:Date.now(),m:'ist der Gilde beigetreten!'};renderGuild();}));L.appendChild(d);}
  L.appendChild(gEl('h3','qb-h','Neue Gilde gründen'));
  const f=gEl('form','gld-form');const ni=gInput('Name der Gilde (3–24 Zeichen)',24),ti=gInput('Kürzel (2–4)',4);ti.style.maxWidth='120px';
  let hue=G_COL[Math.random()*G_COL.length|0];const sw=gEl('div','gld-sw');G_COL.forEach(h=>{const s=gBtn('',()=>{hue=h;[...sw.children].forEach(c=>c.classList.toggle('on',c===s));},'gld-c'+(h===hue?' on':''));s.style.background=col(h);s.setAttribute('aria-label','Farbe');sw.appendChild(s);});
  f.append(ni,ti,sw,gBtn('Gilde gründen',()=>f.requestSubmit()));
  f.onsubmit=e=>{e.preventDefault();const n=clean(ni.value).slice(0,24),t=gTagClean(ti.value);if(n.length<3){toast('Der Name braucht mindestens 3 Zeichen');return;}if(t.length<2){toast('Das Kürzel braucht 2 bis 4 Buchstaben oder Ziffern');return;}
    Object.assign(GLD,{id:'g'+Math.random().toString(36).slice(2,10),n,tag:t,hue});gSave();refreshTags();sfx('levelup');if(typeof questBanner==='function')questBanner('Gilde gegründet','['+t+'] '+n);feed(`Gilde [${t}] ${n} gegründet. Freunde treten im Gildenfenster bei.`,'#ffd23a');renderGuild();};
  L.appendChild(f);}
function refreshTags(){for(const r of remotes.values())setTag(r);}
/* Hilferuf */
function gHelp(){if(!GLD.id){toast('Du bist in keiner Gilde');return;}if(time<GLD.helpCd){toast(`Hilferuf lädt noch (${Math.ceil(GLD.helpCd-time)} s)`);return;}
  GLD.helpCd=time+30;GLD.help={t:Date.now(),x:Math.round(player.pos.x),z:Math.round(player.pos.z),rg:curReg||'',b:activeBoss&&activeBoss.name?clean(activeBoss.name).slice(0,40):''};
  feed('Hilferuf an deine Gilde gesendet','#ffd23a');sfx('ui');}
function gHelpBanner(r,h){let b=$('gHelp');if(!b){b=document.createElement('div');b.id='gHelp';document.body.appendChild(b);}
  b.textContent='';const tx=gEl('span','',`⚑ ${r.name} braucht Hilfe${h.b?' gegen '+clean(h.b):''}! ${clean(h.rg)||''} · ${Math.round(Math.hypot(h.x-player.pos.x,h.z-player.pos.z))} m`);
  b.append(tx,gBtn('Hinreisen',()=>{b.hidden=true;travelTo(r);}),gBtn('✕',()=>{b.hidden=true;},'btn gld-x'));b.hidden=false;clearTimeout(GLD.hbT);GLD.hbT=setTimeout(()=>b.hidden=true,25000);sfx('chime');}
/* Gildenchat und Hilferuf über den Chat */
$('chatF').addEventListener('submit',e=>{const v=String($('chatI').value||'').trim();let m=/^\/g\s+(.+)/i.exec(v);
  if(/^\/hilfe$/i.test(v)){e.preventDefault();e.stopImmediatePropagation();gHelp();closeChat();return;}
  if(!m)return;e.preventDefault();e.stopImmediatePropagation();const msg=clean(m[1]).slice(0,120);
  if(!GLD.id)addChat(null,'Du bist in keiner Gilde. Öffne das Gildenfenster mit N.');else if(msg){GLD.gs={t:Date.now(),m:msg};addChat('[Gilde] Du',msg,GLD.hue);}closeChat();},true);
/* Knopf in der Leiste, Taste N, Eintrag im Spielerfenster */
{const pills=document.querySelector('.pills'),sb=$('setBtn');if(pills&&sb){const b=gEl('button','pill');b.id='gldBtn';b.type='button';b.innerHTML='Gilde <kbd>N</kbd>';b.onclick=()=>openGuild();pills.insertBefore(b,sb);}}
addEventListener('keydown',e=>{if(e.repeat||e.code!=='KeyN')return;if(state==='play')openGuild();else if(state==='menu'&&$('gldP')&&!$('gldP').hidden){$('gldP').hidden=true;state='play';}});
{const _op=openPlayers;openPlayers=function(){_op();const L=$('plL');if(!L)return;const b=gBtn(GLD.id?`🛡 Gilde [${GLD.tag}] ${GLD.n} öffnen`:'🛡 Gilde gründen oder beitreten',()=>openGuild());b.style.margin='6px 0 6px 8px';L.insertBefore(b,L.children[2]||null);};}
/* Hilferufe von Kameraden erscheinen im Kompass */
{const _qt=questTargets;questTargets=function(){const t=_qt();for(const[,h]of GLD.helps)if(Date.now()-h.at<60000)t.push([h.x,h.z]);return t;};}
/* ---------- Takt: senden und empfangen ---------- */
ANIM.gilden=dt=>{gWrap();if(!room||state==='title')return;
  /* Gildenbund */
  const bund=!!GLD.id&&gNear(35);if(bund!==GLD.bund){GLD.bund=bund;if(bund)feed('Gildenbund aktiv: +15 % Schaden, +50 % EP','#ffd23a');}
  /* eigenen Bossschaden messen (ohne den Schaden, den Kameraden beigesteuert haben) */
  const b=activeBoss&&activeBoss.hp>0&&activeBoss.name&&activeBoss!==WORLD.sch&&activeBoss!==WORLD.zor?activeBoss:null;
  if(b!==GLD.bossRef){GLD.bossRef=b;GLD.bossHp=b?b.hp:0;GLD.coop=0;GLD.acc=0;}else if(b){const lost=GLD.bossHp-b.hp-GLD.coop;GLD.coop=0;GLD.bossHp=b.hp;if(lost>0&&lost<5000)GLD.acc+=lost;}
  GLD.accT-=dt;if(GLD.accT<=0){GLD.accT=.4;if(GLD.acc>0&&GLD.id&&b){GLD.gh={n:++GLD.ghN,b:clean(b.name).slice(0,40),d:Math.round(GLD.acc)};}GLD.acc=0;
    if(GLD.kAcc>0&&GLD.id){GLD.gk={n:++GLD.gkN,xp:Math.min(3000,Math.round(GLD.kAcc)),x:Math.round(player.pos.x),z:Math.round(player.pos.z)};}GLD.kAcc=0;}
  for(const r of remotes.values()){const pr=r.pr||{};
    const tg=pr.gd?gTagClean(pr.gd.t):'';if(tg!==r.gTag){r.gTag=tg;setTag(r);}
    if(!gMate(r))continue;const first=r.gSeen===undefined;r.gSeen=1;
    if(pr.gs&&pr.gs.t!==r.gsT){r.gsT=pr.gs.t;const m=clean(pr.gs.m).slice(0,120);if(!first&&m)addChat('[Gilde] '+r.name,m,+(pr.gd.h)||.33);}
    if(pr.gp&&pr.gp.t!==r.gpT){r.gpT=pr.gp.t;const h=pr.gp;if(!first&&isFinite(+h.x)&&isFinite(+h.z)){GLD.helps.set(r.name,{x:+h.x,z:+h.z,at:Date.now()});gHelpBanner(r,h);addChat('[Gilde] '+r.name,'braucht Hilfe!',+(pr.gd.h)||.33);}}
    if(pr.gk&&pr.gk.n!==r.gkN){const fresh=r.gkN!==undefined;r.gkN=pr.gk.n;const xp=Math.max(0,Math.min(3000,+pr.gk.xp|0));
      if(fresh&&xp>0&&state==='play'&&Math.hypot((+pr.gk.x)-player.pos.x,(+pr.gk.z)-player.pos.z)<70){const n=Math.max(1,Math.round(xp*.5));feed(`Gildenbeute von ${r.name}`,'#ffd23a');addXp(n);}}
    if(pr.gh&&pr.gh.n!==r.ghN){const fresh=r.ghN!==undefined;r.ghN=pr.gh.n;const ab=activeBoss;
      if(fresh&&ab&&ab.hp>0&&ab.name&&clean(ab.name).slice(0,40)===clean(pr.gh.b)&&gDist(r)<160&&state==='play'){const d=Math.max(1,Math.min(800,+pr.gh.d|0)),h0=ab.hp;if(coopDamage(ab,d,r.name)){GLD.coop+=h0-Math.max(0,ab.hp);if(Math.random()<.3)feed(`${r.name} trifft ${ab.name} (−${d})`,'#ffd23a');}}}
    if(pr.heal&&pr.heal.t!==r.gHealT){const fresh=r.gHealT!==undefined;r.gHealT=pr.heal.t;const d=gDist(r);
      if(fresh&&d<30&&state==='play'&&player.hp<player.maxHp){player.hp=Math.min(player.maxHp,player.hp+(d<14?2:4));flash('#5aff8a',.25);feed(`Gildenheilung von ${r.name}`,'#5aff8a');updHUD();}}}
  for(const[k,h]of GLD.helps)if(Date.now()-h.at>60000)GLD.helps.delete(k);};
/* Aussehen */
{const st=document.createElement('style');st.textContent=`
.gld-head{display:flex;align-items:center;gap:10px;font-family:var(--display);font-size:22px;color:#ffe08a;margin-bottom:4px}
.gld-tag{display:inline-block;padding:1px 7px;border-radius:4px;color:#140820;font:700 13px var(--body);letter-spacing:.08em;margin-right:6px;vertical-align:middle}
.gld-perks{margin:8px 0 0;padding-left:18px;font-size:14px;line-height:1.45;opacity:.9}.gld-perks li{margin:3px 0}
.gld-form{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.gld-in{flex:1;min-width:150px;font:16px var(--body);padding:7px 9px;border-radius:4px;border:1px solid var(--gold);background:#120828;color:var(--paper)}
.gld-sw{display:flex;gap:6px}.gld-c{width:26px;height:26px;border-radius:50%;border:2px solid transparent;cursor:pointer;padding:0}.gld-c.on{border-color:#fff;box-shadow:0 0 8px #fff}
.gld-leave{background:#3a0a14!important}
#gHelp{position:fixed;top:calc(env(safe-area-inset-top,0px) + 64px);left:50%;transform:translateX(-50%);z-index:6;display:flex;gap:8px;align-items:center;padding:8px 12px;border-radius:6px;
  background:rgba(40,10,20,.92);border:2px solid #ffd23a;box-shadow:0 0 18px rgba(255,200,60,.45);font-size:15px;max-width:min(640px,94vw)}
#gHelp[hidden]{display:none}#gHelp .btn{padding:3px 10px;font-size:14px}.gld-x{background:transparent!important;border:0!important}`;document.head.appendChild(st);}
