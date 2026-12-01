/* Der Fluch der Sonnenfratze — 75-fehler.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Fehler melden (v4.10) =====
   Einstellungen (P) → Tab „Fehler melden“: Text eingeben, auf Wunsch Spielinfos anhängen (Version, Stufe, Ort, Kapitel, letzte Skriptfehler), absenden.
   Meldungen landen in der Firebase-Datenbank unter sonne/bugs. Dafür braucht die Datenbank einmalig eine Regel (siehe README).
   Klappt das nicht (Regel fehlt, offline), kann man die Meldung als GitHub-Issue öffnen. Höchstens eine Meldung pro Minute. */
const BUG={errs:[],last:0,draft:'',info:true};
addEventListener('error',e=>{BUG.errs.push(`${e.message} @${String(e.filename||'').split('/').pop()}:${e.lineno}`);if(BUG.errs.length>5)BUG.errs.shift();});
addEventListener('unhandledrejection',e=>{BUG.errs.push('Promise: '+String(e.reason&&e.reason.message||e.reason).slice(0,160));if(BUG.errs.length>5)BUG.errs.shift();});
function bugInfo(){const p=player.pos,K=['main','c2','c3','c4','c5','c6','pk','lev','ud','ol'],k={};if(F)for(const x of K)if(F[x])k[x]=F[x];
  return{v:typeof CHANGELOG!=='undefined'?CHANGELOG[0].v:'?',lv:player.lv,cls:player.cls,pos:[Math.round(p.x),Math.round(p.y),Math.round(p.z)],
    raum:IR.on||'',zustand:state,boss:activeBoss?activeBoss.name:'',kap:k,fehler:BUG.errs.slice(),browser:navigator.userAgent.slice(0,140),gfx:typeof GFX!=='undefined'?GFX:''};}
function bugIssueUrl(txt,info){const body=txt+(info?'\n\n```json\n'+JSON.stringify(info,null,1)+'\n```':'');
  return'https://github.com/yarak5113-alt/The-Witcher-3/issues/new?labels=bug&title='+encodeURIComponent('Fehler: '+txt.split('\n')[0].slice(0,70))+'&body='+encodeURIComponent(body.slice(0,1800));}
async function bugSend(txt,withInfo,out){const info=withInfo?bugInfo():null,rec={t:Date.now(),txt:txt.slice(0,1500),n:(customName()||'').slice(0,20),info};
  if(!FB_URL){out(false,rec);return;}
  try{const r=await fetch(FB_URL.replace(/\/+$/,'')+'/sonne/bugs.json',{method:'POST',body:JSON.stringify(rec)});out(r.ok,rec);}catch(e){out(false,rec);}}
function renderBug(L){L.appendChild(el('h3','','Fehler melden'));
  L.appendChild(el('p','sk-help','Etwas kaputt? Beschreib kurz, was passiert ist und wo. Kleine Fehler werden direkt behoben, größere Änderungen erst nach Absprache.'));
  const ta=document.createElement('textarea');ta.maxLength=1500;ta.rows=6;ta.placeholder='Zum Beispiel: Im Leviathan-Kampf falle ich durchs Floß, wenn ich springe.';ta.value=BUG.draft;
  ta.style.cssText='width:100%;box-sizing:border-box;resize:vertical;font:inherit;padding:8px;border-radius:8px;background:rgba(0,0,0,.35);color:inherit;border:1px solid rgba(255,255,255,.25)';
  ta.addEventListener('keydown',e=>e.stopPropagation());ta.addEventListener('keyup',e=>e.stopPropagation());ta.addEventListener('input',()=>{BUG.draft=ta.value;});L.appendChild(ta);
  const lab=el('label','');lab.style.cssText='display:flex;gap:8px;align-items:center;margin:8px 0';const cb=document.createElement('input');cb.type='checkbox';cb.checked=BUG.info;cb.onchange=()=>{BUG.info=cb.checked;};
  lab.appendChild(cb);lab.appendChild(el('span','','Spielinfos mitschicken (Version, Stufe, Ort, Kapitel, letzte Fehlermeldungen)'));L.appendChild(lab);
  const row=el('div','row2'),send=el('button','opt','Absenden'),msg=el('p','sk-help','');send.type='button';row.appendChild(send);L.appendChild(row);L.appendChild(msg);
  send.onclick=()=>{const txt=ta.value.trim();if(txt.length<5){msg.textContent='Bitte beschreib den Fehler in ein paar Worten.';return;}
    if(Date.now()-BUG.last<60000){msg.textContent='Danke! Eine Meldung pro Minute reicht. Gleich wieder.';return;}
    send.disabled=true;msg.textContent='Wird gesendet …';
    bugSend(txt,cb.checked,(ok,rec)=>{send.disabled=false;
      if(ok){BUG.last=Date.now();BUG.draft='';ta.value='';msg.textContent='Danke! Die Meldung ist angekommen.';toast('Fehler gemeldet. Danke!');return;}
      msg.textContent='Die Meldung konnte nicht gespeichert werden. Du kannst sie stattdessen auf GitHub einreichen (dafür brauchst du ein GitHub-Konto):';
      const a=document.createElement('a');a.href=bugIssueUrl(rec.txt,rec.info);a.target='_blank';a.rel='noopener';a.textContent='Als GitHub-Issue öffnen';a.className='opt';a.style.display='inline-block';msg.appendChild(document.createElement('br'));msg.appendChild(a);});};}
{const _rs=renderSet;renderSet=function(){const bug=setTab==='bug';if(bug)setTab='ctl';_rs();if(bug)setTab='bug';const L=$('setL'),tb=L.querySelector('.set-tabs');if(!tb)return;
  const b=el('button','set-tab'+(bug?' on':''),'Fehler melden');b.type='button';b.setAttribute('aria-pressed',bug);b.onclick=()=>{setTab='bug';renderSet();};tb.appendChild(b);
  if(bug){for(const x of tb.querySelectorAll('.set-tab'))if(x!==b){x.classList.remove('on');x.setAttribute('aria-pressed','false');}while(tb.nextSibling)tb.nextSibling.remove();renderBug(L);}};}
