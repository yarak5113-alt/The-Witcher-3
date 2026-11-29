/* Der Fluch der Sonnenfratze — 51-handel.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Handel zwischen Spielern =====
   Spielerliste (Taste P oder „online“-Knopf): neben jedem Spieler steht „Handeln“. Der andere bekommt eine Einladung und nimmt an oder lehnt ab.
   Im Handelsfenster legt jeder bis zu 8 Gegenstände aus dem Rucksack und Gold hinein. Ändert einer sein Angebot, werden beide Bestätigungen zurückgesetzt.
   Erst wenn beide dasselbe Angebot bestätigt haben, tauscht jeder Spieler seine Seite: eigene Sachen raus, fremde rein.
   Daten über Firebase (nur wenn das Spiel mit Firebase online ist): sonne/handel/inv/<spieler> (Einladung), sonne/handel/t/<schlüssel> (laufender Handel).
   Fremde Gegenstände werden gesäubert: nur bekannte Felder, bekannte Werte, begrenzte Zahlen. Ein Handel wird nur einmal angewendet (F.trDone). */
const TR={key:null,side:null,peer:null,pnm:'',data:null,t:0,inv:0,open:false,applying:false,pend:null};
const TR_MAX=8,TR_GOLD=1e7;
const trBase=()=>FB_URL.replace(/\/+$/,'')+'/sonne/handel';
const trOn=()=>!!(room&&room.fb&&room.me);
async function trGet(p){try{const r=await fetch(trBase()+p+'.json',{cache:'no-store'});return await r.json();}catch(e){return null;}}
function trPut(p,v){return fetch(trBase()+p+'.json',{method:'PUT',body:JSON.stringify(v)}).catch(()=>{});}
function trDel(p){return fetch(trBase()+p+'.json',{method:'DELETE'}).catch(()=>{});}
/* ---------- fremde Gegenstände säubern ---------- */
const TR_KEYS=['slot','r','name','lvl','val','set','kind','col','base'];
function trClean(it){if(!it||typeof it!=='object')return null;const slot=String(it.slot||'');if(!SLOTS[slot]||['buff','pet','setb'].includes(slot))return null;
  const o={};for(const k of TR_KEYS){const v=it[k];if(v===undefined||v===null)continue;if(typeof v==='number'){if(isFinite(v))o[k]=Math.max(-1e7,Math.min(1e7,v));}else if(typeof v==='string')o[k]=clean(v).slice(0,60);else if(typeof v==='boolean')o[k]=v;}
  o.slot=slot;o.r=Math.max(0,Math.min(RAR.length-1,o.r|0));o.name=o.name||'Gegenstand';o.lvl=Math.max(1,Math.min(20,o.lvl|0||1));o.val=Math.max(0,Math.min(1e6,o.val|0));
  const st={};if(it.st&&typeof it.st==='object')for(const k in it.st){if(!AFF[k])continue;const v=+it.st[k];if(isFinite(v))st[k]=Math.max(-500,Math.min(500,Math.round(v)));}o.st=st;
  if(it.ench&&typeof it.ench==='object'&&typeof ENCH!=='undefined'&&ENCH[it.ench.t])o.ench={t:it.ench.t,lv:Math.max(1,Math.min(3,it.ench.lv|0))};
  o.id=+it.id||0;return o;}
const trSideHash=s=>!s?'':(s.gold|0)+':'+(s.items||[]).map(i=>i.id).join(',');
const trComb=d=>trSideHash(d&&d.a)+'|'+trSideHash(d&&d.b);
const trMine=()=>TR.data&&TR.data[TR.side];
const trTheirs=()=>TR.data&&TR.data[TR.side==='a'?'b':'a'];
function trInvItems(){return RPG.inv.filter(it=>it&&!['buff','pet','setb'].includes(it.slot));}
/* ---------- Einladen und Annehmen ---------- */
async function trInvite(peer,nm){if(!trOn()){toast('Handeln geht nur, wenn du online bist.');return;}if(TR.key){toast('Du handelst schon.');return;}
  const key='t'+Date.now().toString(36)+room.me;TR.key=key;TR.side='a';TR.peer=peer;TR.pnm=clean(nm).slice(0,20)||'Spieler';
  const d={a:{id:room.me,nm:myName(),items:[],gold:0,ok:'',done:0},b:null,st:'wait',t:Date.now()};TR.data=d;await trPut('/t/'+key,d);
  await trPut('/inv/'+peer,{from:room.me,nm:myName(),key,t:Date.now()});toast(`Handelsanfrage an ${TR.pnm} geschickt …`);trUI();}
async function trAccept(inv){if(TR.key){trDel('/inv/'+room.me);return;}const d=await trGet('/t/'+inv.key);trDel('/inv/'+room.me);
  if(!d||d.st!=='wait'||!d.a){toast('Die Handelsanfrage ist abgelaufen.');return;}
  TR.key=inv.key;TR.side='b';TR.peer=inv.from;TR.pnm=clean(inv.nm).slice(0,20)||'Spieler';d.b={id:room.me,nm:myName(),items:[],gold:0,ok:'',done:0};d.st='open';TR.data=d;
  await trPut('/t/'+inv.key+'/b',d.b);await trPut('/t/'+inv.key+'/st','open');trUI();}
function trPrompt(inv){if($('trAsk'))return;const w=document.createElement('div');w.id='trAsk';w.className='box';
  w.style.cssText='position:fixed;left:50%;top:22%;transform:translateX(-50%);z-index:80;padding:14px 18px;max-width:92vw;text-align:center';
  const p=document.createElement('p');p.style.margin='0 0 10px';p.textContent=`${clean(inv.nm).slice(0,20)||'Jemand'} möchte mit dir handeln.`;
  const y=document.createElement('button');y.className='btn';y.textContent='Annehmen';const n=document.createElement('button');n.className='btn';n.textContent='Ablehnen';n.style.marginLeft='8px';
  const close=()=>{w.remove();};y.onclick=()=>{close();trAccept(inv);};n.onclick=()=>{close();trDel('/inv/'+room.me);trPut('/t/'+inv.key+'/st','nein');};
  w.append(p,y,n);document.body.appendChild(w);sfx('chime');setTimeout(()=>{if(w.parentNode){close();}},30000);}
/* ---------- Angebot ändern ---------- */
function trSetMine(fn){const m=trMine();if(!m||TR.applying)return;fn(m);m.ok='';const t=trTheirs();if(t)t.ok='';TR.data[TR.side]=m;trPut('/t/'+TR.key+'/'+TR.side,m);trUI();}
function trToggle(it){const m=trMine();if(!m)return;if(m.ok){toast('Nimm erst deine Bestätigung zurück.');return;}
  trSetMine(m=>{m.items=m.items||[];const i=m.items.findIndex(x=>x.id===it.id);if(i>=0)m.items.splice(i,1);else{if(m.items.length>=TR_MAX){toast(`Höchstens ${TR_MAX} Gegenstände.`);return;}m.items.push(trClean(it));}});}
function trGold(v){const m=trMine();if(!m)return;if(m.ok){toast('Nimm erst deine Bestätigung zurück.');return;}const g=Math.max(0,Math.min(player.gold,Math.floor(+v||0)));trSetMine(m=>{m.gold=g;});}
function trConfirm(){const m=trMine(),t=trTheirs();if(!m||!t){toast('Warte, bis der andere da ist.');return;}
  if(m.ok){m.ok='';}else{if((m.gold|0)>player.gold){toast('So viel Gold hast du nicht.');return;}if(!m.items.every(i=>RPG.inv.some(x=>x.id===i.id))){toast('Ein Gegenstand ist nicht mehr im Rucksack.');return;}m.ok=trComb(TR.data);}
  trPut('/t/'+TR.key+'/'+TR.side,m);trUI();}
function trCancel(msg){if(TR.key){trPut('/t/'+TR.key+'/st','abbr');}trEnd(msg||'Handel abgebrochen.');}
function trEnd(msg){const k=TR.key;Object.assign(TR,{key:null,side:null,peer:null,data:null,applying:false});const P=$('trP');if(P)P.hidden=true;if(state==='menu'&&TR.open)state='play';TR.open=false;if(msg)toast(msg);}
/* ---------- Abschluss: jede Seite tauscht nur ihre eigenen Sachen ---------- */
function trApply(d){const m=d[TR.side],t=d[TR.side==='a'?'b':'a'];F.trDone=F.trDone||[];if(F.trDone.includes(TR.key)){return true;}
  const mine=(m.items||[]).map(i=>RPG.inv.find(x=>x.id===i.id));if(mine.some(x=>!x)||(m.gold|0)>player.gold)return false;
  const got=(t.items||[]).map(trClean).filter(Boolean).slice(0,TR_MAX);
  for(const x of mine)RPG.inv.splice(RPG.inv.indexOf(x),1);player.gold-=Math.max(0,m.gold|0);
  for(const it of got){it.id=RPG.uid++;if(invFits(it))RPG.inv.push(it);else dropItem(it,player.pos.x,player.pos.z);}
  player.gold=Math.min(TR_GOLD,player.gold+Math.max(0,Math.min(TR_GOLD,t.gold|0)));
  F.trDone.push(TR.key);if(F.trDone.length>40)F.trDone.splice(0,F.trDone.length-40);if(typeof markBadges==='function')markBadges();recomputeStats();updHUD();save();
  sfx('levelup');if(typeof agBanner==='function')agBanner('HANDEL ABGESCHLOSSEN',`${got.length} Gegenstände und ${t.gold|0} Gold von ${TR.pnm}`,'#ffc83d',3.5);return true;}
async function trPoll(){if(!TR.key||!trOn())return;const d=await trGet('/t/'+TR.key);if(!TR.key)return;
  if(!d){trEnd(TR.applying?'':'Der Handel ist beendet.');return;}
  if(d.st==='wait'&&Date.now()-(+d.t||0)>45000){trCancel(`${TR.pnm} hat nicht geantwortet.`);return;}
  if(d.st==='abbr'||d.st==='nein'){trEnd(d.st==='nein'?`${TR.pnm} hat abgelehnt.`:`${TR.pnm} hat den Handel abgebrochen.`);return;}
  /* eigene Seite behält den lokalen Stand, damit ein langsamer Server nichts überschreibt */
  const mine=TR.data&&TR.data[TR.side];TR.data=d;if(mine)d[TR.side]=Object.assign({},d[TR.side]||{},{items:mine.items,gold:mine.gold,ok:mine.ok,done:mine.done});
  if(d.a&&d.b){const c=trComb(d);if(d.a.ok===c&&d.b.ok===c){const m=d[TR.side];if(!m.done){TR.applying=true;const ok=trApply(d);if(!ok){trCancel('Der Handel ging nicht: Dir fehlt etwas aus deinem Angebot.');return;}
        m.done=1;await trPut('/t/'+TR.key+'/'+TR.side,m);}
      const o=d[TR.side==='a'?'b':'a'];if(m.done&&o.done){if(TR.side==='a')trDel('/t/'+TR.key);trEnd('');return;}}}
  if(TR.open)trUI();}
async function trInbox(){if(!trOn()||TR.key)return;const inv=await trGet('/inv/'+room.me);if(!inv||typeof inv!=='object'||!inv.key)return;
  if(Date.now()-(+inv.t||0)>60000){trDel('/inv/'+room.me);return;}if(state==='play'||state==='menu')trPrompt(inv);}
/* Echte Zeit statt Spielzeit: auch bei wenig Bildern pro Sekunde oder im Menü wird abgefragt */
setInterval(()=>{if(trOn()&&TR.key)trPoll();},800);setInterval(()=>{if(trOn()&&!TR.key)trInbox();},2500);
/* ---------- Fenster ---------- */
function trItemRow(it,onClick,sel){const d=document.createElement('div');d.className='shop';d.style.cursor=onClick?'pointer':'default';if(sel)d.style.outline='2px solid var(--gold)';
  const a=document.createElement('div');const b=document.createElement('b');b.style.color=RAR[it.r]?RAR[it.r].c:'#fff';b.textContent=it.name;const p=document.createElement('p');
  try{p.textContent=`${RAR[it.r].n} · ${SLOTS[it.slot].n} · ${statLines(it).join(', ')}`;}catch(e){p.textContent='';}a.append(b,p);d.appendChild(a);if(onClick)d.onclick=onClick;return d;}
function trUI(){let P=$('trP');if(!P){P=document.createElement('div');P.id='trP';P.className='panel';P.hidden=true;
    P.innerHTML='<div class="box" style="max-width:860px;width:96vw"><h2 id="trH">Handel</h2><p id="trS" style="margin:0 0 8px"></p><div style="display:flex;gap:12px;flex-wrap:wrap"><div style="flex:1;min-width:260px"><h3>Dein Angebot</h3><div id="trMine"></div><div class="row" style="align-items:center;gap:6px;margin:6px 0"><input id="trG" type="number" min="0" step="1" style="width:120px;font:16px var(--body);padding:4px 6px;border-radius:3px;border:1px solid var(--gold);background:#120828;color:var(--paper)"><button class="btn" id="trGB" type="button">Gold setzen</button></div><h3>Dein Rucksack (anklicken)</h3><div id="trInv" style="max-height:34vh;overflow:auto"></div></div><div style="flex:1;min-width:260px"><h3 id="trTh">Angebot</h3><div id="trTheirs"></div></div></div><div class="row"><button class="btn" id="trOk" type="button">Bestätigen</button><button class="btn" id="trX" type="button">Abbrechen</button></div></div>';
    document.body.appendChild(P);for(const ev of['keydown','keyup'])$('trG').addEventListener(ev,e=>e.stopPropagation());
    $('trGB').onclick=()=>trGold($('trG').value);$('trOk').onclick=()=>trConfirm();$('trX').onclick=()=>trCancel();}
  if(!TR.key){P.hidden=true;return;}TR.open=true;state='menu';P.hidden=false;const d=TR.data||{},m=trMine()||{items:[],gold:0},t=trTheirs();const c=trComb(d);
  $('trH').textContent='Handel mit '+TR.pnm;$('trTh').textContent='Angebot von '+TR.pnm;
  $('trS').textContent=!t?`Warte, bis ${TR.pnm} die Anfrage annimmt …`:m.ok===c&&t.ok===c?'Beide haben bestätigt. Tausche …':m.ok===c?`Du hast bestätigt. Warte auf ${TR.pnm}.`:t.ok===c?`${TR.pnm} hat bestätigt. Bestätige, wenn alles passt.`:'Legt eure Sachen hinein und bestätigt beide.';
  const L=$('trMine');L.textContent='';for(const it of m.items||[]){const x=RPG.inv.find(i=>i.id===it.id)||it;L.appendChild(trItemRow(x,()=>trToggle(x),true));}
  const g=document.createElement('p');g.style.margin='4px 0';g.textContent=`Gold: ${m.gold|0}`;L.appendChild(g);if(document.activeElement!==$('trG'))$('trG').value=m.gold|0;
  const I=$('trInv');I.textContent='';for(const it of trInvItems()){const sel=(m.items||[]).some(x=>x.id===it.id);if(!sel)I.appendChild(trItemRow(it,()=>trToggle(it),false));}
  if(!I.children.length){const p=document.createElement('p');p.textContent='Dein Rucksack ist leer. Angelegte Sachen kann man nicht handeln.';I.appendChild(p);}
  const T_=$('trTheirs');T_.textContent='';if(t){for(const it of t.items||[]){const o=trClean(it);if(o)T_.appendChild(trItemRow(o,null,false));}const gp=document.createElement('p');gp.textContent=`Gold: ${t.gold|0}`+(t.ok===c?' · ✓ bestätigt':'');T_.appendChild(gp);}
  $('trOk').textContent=m.ok===c?'Bestätigung zurücknehmen':'Bestätigen';$('trOk').disabled=!t;}
/* „Handeln“ in der Spielerliste */
{const _op=openPlayers;openPlayers=function(){_op();const L=$('plL');if(!L||!trOn()||!remotes.size)return;const h=document.createElement('h3');h.textContent='Handeln';h.style.margin='8px 0 4px';L.appendChild(h);
  for(const[id,r]of remotes){const d=document.createElement('div');d.className='shop';const b=document.createElement('b');b.textContent=r.name||'Spieler';const btn=document.createElement('button');btn.className='btn';btn.textContent='Handeln';
    btn.onclick=()=>{$('plP').hidden=true;state='play';trInvite(id,r.name);};d.append(b,btn);L.appendChild(d);}};}
addEventListener('pagehide',()=>{if(TR.key)try{fetch(trBase()+'/t/'+TR.key+'/st.json',{method:'PUT',body:'"abbr"',keepalive:true});}catch(e){}});
