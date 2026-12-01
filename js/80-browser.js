/* Der Fluch der Sonnenfratze — 80-browser.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Noch mehr Browser-Tasten sperren (v4.5.2) =====
   06-engine sperrt schon Rechtsklick, Zoom und einzelne Kürzel. Hier kommt dazu:
   - Jede Kombination mit Strg, Alt oder Cmd tut im Spiel nichts mehr im Browser (in Eingabefeldern bleibt alles normal).
   - F1 bis F10 sind gesperrt, F5 (Neu laden) und F12 bleiben.
   - Strg+W, Strg+T und Strg+N lässt der Browser keine Seite abfangen. Deshalb öffnet F11 ein eigenes Vollbild mit Tastatursperre:
     dort gehen alle Tasten ans Spiel, auch diese. Zum Verlassen Esc gedrückt halten.
   - Wer die Seite mitten im Spiel schließen will, wird vorher gefragt. */
{const KEEP=new Set(['F5','F12']);
  addEventListener('keydown',e=>{if(isField(e.target))return;const c=e.code;
    if(c==='F11'){e.preventDefault();bwFull();return;}
    if(KEEP.has(c)||(e.ctrlKey&&c==='F5'))return;
    if(/^F([1-9]|10)$/.test(c)){e.preventDefault();return;}
    if((e.ctrlKey||e.metaKey||e.altKey)&&!['ControlLeft','ControlRight','ShiftLeft','ShiftRight','AltLeft','AltRight','MetaLeft','MetaRight'].includes(c)&&c!=='KeyR')e.preventDefault();},{capture:true});}
function bwFull(){const d=document.documentElement;
  if(document.fullscreenElement){document.exitFullscreen().catch(()=>{});return;}
  if(!d.requestFullscreen){toast('Dein Browser kann kein Vollbild');return;}
  d.requestFullscreen({navigationUI:'hide'}).then(()=>{if(navigator.keyboard&&navigator.keyboard.lock)navigator.keyboard.lock().then(()=>toast('Vollbild: alle Tasten gehören dem Spiel. Zum Verlassen Esc gedrückt halten.')).catch(()=>toast('Vollbild an. Dein Browser sperrt Strg+W hier leider nicht.'));
    else toast('Vollbild an. Dein Browser sperrt Strg+W hier leider nicht.');}).catch(()=>{});}
addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&navigator.keyboard&&navigator.keyboard.unlock)navigator.keyboard.unlock();});
/* Nachfragen beim Schließen mitten im Spiel */
addEventListener('beforeunload',e=>{if(typeof state!=='undefined'&&state==='play'&&$('title').hidden){try{save();}catch(_){}e.preventDefault();e.returnValue='';}});
/* Einmaliger Hinweis */
ANIM.bwHint=()=>{if(state!=='play'||!F)return;delete ANIM.bwHint;try{if(localStorage.getItem('bwHint'))return;localStorage.setItem('bwHint','1');}catch(_){return;}
  setTimeout(()=>toast('Tipp: F11 startet das Vollbild. Dort lösen auch Strg+W und Strg+T nichts mehr im Browser aus.'),9000);};
