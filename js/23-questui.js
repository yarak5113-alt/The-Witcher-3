/* Der Fluch der Sonnenfratze — 23-questui.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===================== QUEST-OBERFLÄCHE 2.4 =====================
   Tracker oben rechts: das aktuelle Kapitel der Hauptgeschichte mit Fortschrittsbalken, darunter die verfolgte bzw. nächste Nebenquest,
   und ein Kompasspfeil mit Entfernung zum nächsten Ziel. Questbuch: Kapitel-Zeitleiste, Nebenquests als Karten, Erledigtes eingeklappt.
   Neue und aktualisierte Quests erscheinen als Banner statt als kleine Einblendung. */
const CHAP=['Die Träume der Sonne','Die lange Nacht','Die Glutkönigin','Der Pakt von Aschwend','Das Auge im Berg','Der Titan hinter dem Berg','Der Sternenfresser'];
const qMain=q=>/^Hauptquest/.test(q.tag);
const qChap=q=>{const m=/Kapitel (\d+)/.exec(q.tag);return m?+m[1]:1;};
const qProg=d=>{const m=/(\d+)\s*\/\s*(\d+)/.exec(d||'');return m&&+m[2]>0?Math.min(1,+m[1]/+m[2]):null;};
const qEsc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* aktuelles Kapitel: verfolgte Hauptquest, sonst das höchste noch offene Kapitel */
/* v4.5: das NIEDRIGSTE offene Kapitel, für das die Stufe reicht. Alte Spielstände (z. B. Leviathan schon begonnen, Auge noch nicht) zeigten sonst Kapitel 7, obwohl Kapitel 5 noch offen ist. */
const qGated=q=>{const m=/Stufe (\d+)\s*\/\s*(\d+)/.exec(q.d||'');return!!m&&+m[1]<+m[2];};
function curMain(qs){const tq=trackedQ();if(tq&&qMain(tq))return tq;const open=qs.filter(q=>qMain(q)&&!q.done).sort((a,b)=>qChap(a)-qChap(b));return open.find(q=>!qGated(q))||open[0]||null;}
function qBar(d,cls){const p=qProg(d);return p===null?'':`<div class="${cls}"><i style="width:${Math.round(p*100)}%"></i></div>`;}
{const _u=updHUD;updHUD=function(){_u();if(!F)return;const qs=questList(),tq=trackedQ(),m=curMain(qs);
  const side=tq&&!qMain(tq)?tq:qs.find(q=>!qMain(q)&&!q.done);let h='';
  if(m)h+=`<div class="tq main${tq===m||(tq&&tq.t===m.t)?' trk':''}"><div class="tq-k">Kapitel ${qChap(m)} · Hauptquest</div><div class="tq-t">${tq&&tq.t===m.t?'◎ ':'◆ '}${qEsc(m.t)}</div><div class="tq-d">${qEsc(m.d)}</div>${qBar(m.d,'tq-bar')}</div>`;
  else h+=`<div class="tq main"><div class="tq-k">Hauptgeschichte</div><div class="tq-t">✦ Alle Kapitel abgeschlossen</div><div class="tq-d">Erkunde die Welt, Bosse kommen wieder.</div></div>`;
  if(side)h+=`<div class="tq side${tq&&tq.t===side.t?' trk':''}"><div class="tq-k">${qEsc(side.tag)}</div><div class="tq-t">${tq&&tq.t===side.t?'◎ ':''}${qEsc(side.t)}</div><div class="tq-d">${qEsc(side.d)}</div>${qBar(side.d,'tq-bar')}</div>`;
  h+=`<div class="tq-nav" id="tqNav" hidden><span class="tq-arr" id="tqArr">▲</span><span id="tqDist"></span></div>`;
  $('track').innerHTML=h;QUI.navT=0;};}
/* Kompass: Richtung relativ zur Kamera und Entfernung zum nächsten Ziel */
const QUI={navT:0,fw:new THREE.Vector3(),last:''};
ANIM.questui=dt=>{QUI.navT-=dt;if(QUI.navT>0||state==='title')return;QUI.navT=.15;const nav=$('tqNav');if(!nav)return;
  if(inInt()||!F){nav.hidden=true;return;}let ts=[];try{ts=questTargets().filter(Boolean);}catch(e){}
  let best=null,bd=1e9;for(const t of ts){const d=Math.hypot(t[0]-player.pos.x,t[1]-player.pos.z);if(d<bd){bd=d;best=t;}}
  if(!best||bd<6){nav.hidden=true;return;}nav.hidden=false;camera.getWorldDirection(QUI.fw);const fx=QUI.fw.x,fz=QUI.fw.z,tx=best[0]-player.pos.x,tz=best[1]-player.pos.z;
  const a=Math.atan2(-tx*fz+tz*fx,tx*fx+tz*fz);$('tqArr').style.transform=`rotate(${a.toFixed(3)}rad)`;
  $('tqDist').textContent=(bd>=1000?(bd/1000).toFixed(1).replace('.',',')+' km':Math.round(bd/5)*5+' m')+' bis zum Ziel';};
/* Questbuch */
renderLog=function(){const tq=trackedQ(),qs=questList(),m=curMain(qs);
  const btn=(q,i)=>q.done?'':`<button class="btn qtb" type="button" data-i="${i}">${tq&&tq.t===q.t?'Nicht mehr verfolgen':'Verfolgen'}</button>`;
  let h=`<p class="qhint">${tq?`Du verfolgst: <b>${qEsc(tq.t)}</b>. Nur ihre Ziele erscheinen auf Karte, Minikarte und Kompass.`:'Du verfolgst alle Quests. Wähle eine aus, damit nur ihre Ziele auf der Karte erscheinen.'}</p>`;
  h+='<h3 class="qb-h">Hauptgeschichte</h3><div class="chaps">';
  CHAP.forEach((t,k)=>{const i=qs.findIndex(q=>q.t===t),q=qs[i];const st=!q?'lock':q.done?'done':'act';
    h+=`<div class="ch ${st}${tq&&q&&tq.t===q.t?' trk':''}"><div class="num">${st==='done'?'✓':k+1}</div><div class="cb"><div class="st">Kapitel ${k+1} · ${st==='lock'?'Noch verborgen':st==='done'?'Abgeschlossen':q===m?'Aktuell':'Offen'}</div>
      <div class="ct">${st==='lock'?'???':qEsc(t)}</div>${st==='act'?`<p>${qEsc(q.d)}</p>${qBar(q.d,'qbar')}${btn(q,i)}`:''}</div></div>`;});
  h+='</div>';
  const open=qs.map((q,i)=>[q,i]).filter(([q])=>!qMain(q)&&!q.done),done=qs.map((q,i)=>[q,i]).filter(([q])=>!qMain(q)&&q.done);
  h+=`<h3 class="qb-h">Nebenquests <span>${open.length} offen</span></h3>`;
  h+=open.length?open.map(([q,i])=>`<div class="qc${tq&&tq.t===q.t?' trk':''}"><div class="qc-k">${qEsc(q.tag)}</div><div class="qc-t">${tq&&tq.t===q.t?'◎ ':''}${qEsc(q.t)}</div><p>${qEsc(q.d)}</p>${qBar(q.d,'qbar')}${btn(q,i)}</div>`).join(''):'<p class="qhint">Gerade keine offenen Nebenquests. Sprich mit Leuten in Butterbühl und unterwegs.</p>';
  if(done.length)h+=`<details class="qdone"><summary>Erledigt (${done.length})</summary>${done.map(([q])=>`<div class="qd">✓ ${qEsc(q.t)} <span>${qEsc(q.tag)}</span></div>`).join('')}</details>`;
  h+=`<p class="qstat">Stufe ${player.lv} · Zauberschaden ${player.dmg} · ${player.maxHp} Herzen · Erkundet: ${Object.keys(seen).length}/${REG.length} Regionen${F.pt!==undefined&&typeof fmtPT==='function'?' · Spielzeit: '+fmtPT(F.pt):''}</p>`;
  $('logL').innerHTML=h;
  $('logL').querySelectorAll('.qtb').forEach(b=>b.onclick=()=>{const q=qs[+b.dataset.i];F.trk=F.trk===q.t?null:q.t;sfx('ui');feed(F.trk?`Verfolge: ${q.t}`:'Verfolge alle Quests','#ffd23a');save();updHUD();drawMap();renderLog();});};
/* Banner für neue und aktualisierte Quests */
{const _t=toast;toast=function(t){const m=/^(Neue Hauptquest|Hauptquest aktualisiert|Kapitel \d+ abgeschlossen|Neue Quest|Quest erfüllt)\s*:\s*(.+)$/.exec(t||'');if(!m){_t(t);return;}questBanner(m[1],m[2]);};}
function questBanner(k,t){let b=$('qban');if(!b){b=document.createElement('div');b.id='qban';document.body.appendChild(b);}
  const main=/Hauptquest|Kapitel/.test(k),fin=/abgeschlossen|erfüllt/.test(k);b.className=(main?'main':'side')+(fin?' fin':'');
  b.innerHTML=`<div class="qk">${fin?'✦ ':''}${qEsc(k)}${fin?' ✦':''}</div><div class="qt">${qEsc(t)}</div>`;b.classList.remove('show');void b.offsetWidth;b.classList.add('show');
  clearTimeout(QUI.bt);QUI.bt=setTimeout(()=>b.classList.remove('show'),main?3600:2600);if(typeof sfx==='function')sfx(main?'chime':'ui');updHUD();}
