/* Der Fluch der Sonnenfratze — 50-wartung.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Wartungsmodus =====
   WARTUNG=true sperrt das Spiel: Ein Bildschirm liegt über allem, Start und Weiterspielen tun nichts.
   Zum Testen trotzdem spielen: an die Adresse ?dev anhängen (z. B. index.html?dev). Zum Freigeben WARTUNG=false setzen. */
const WARTUNG=false;
const WARTUNG_TXT='Wir bauen gerade neue Kapitel, Wälder und Dörfer ein. Schau bald wieder vorbei!';
if(WARTUNG&&!/[?&]dev\b/.test(location.search)){
  const w=document.createElement('div');w.id='wartung';
  w.style.cssText='position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:16px;background:radial-gradient(circle at 50% 40%,#2a1a50,#0a0618);color:#f0e8d0;font:18px Georgia,serif';
  w.innerHTML='<div style="font-size:64px">🛠️</div><h1 style="margin:0;font-size:38px;color:#ffd060;letter-spacing:2px">Wartungsarbeiten</h1><p style="max-width:520px;margin:0;line-height:1.5"></p><p style="margin:0;opacity:.6;font-size:14px">Der Fluch der Sonnenfratze</p>';
  w.querySelector('p').textContent=WARTUNG_TXT;document.body.appendChild(w);
  for(const id of['startBtn','contBtn']){const b=$(id);if(b){b.onclick=null;b.disabled=true;}}
  startGame=function(){};openClassPick=function(){};
  addEventListener('keydown',e=>{e.stopImmediatePropagation();},true);}
