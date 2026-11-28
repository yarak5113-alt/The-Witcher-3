/* Der Fluch der Sonnenfratze — 20-spielzeit.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===================== SPIELZEIT =====================
   F.pt zählt die Sekunden, in denen das Spiel offen ist und nicht auf dem Titelbildschirm steht (wird mit dem Spielstand gespeichert).
   Spielstände von vor Version 2.3 hatten keine Zeitmessung: Für sie wird die bisherige Zeit einmalig aus den gesammelten EP geschätzt (F.ptE=1, Anzeige mit „ca.“). */
{const _ff=freshFlags;freshFlags=function(){return Object.assign(_ff(),{pt:0,ptE:0,ptI:0});};}
function ptEstimate(){let xp=player.xp||0;for(let l=1;l<player.lv;l++)xp+=xpNeed(l);return Math.max(600,Math.round(xp*4.5));}
function fmtPT(s){s=Math.floor(s||0);const h=Math.floor(s/3600),m=Math.floor(s%3600/60);return(F.ptE?'ca. ':'')+(h?`${h} Std. ${m} Min.`:m?`${m} Min.`:'unter 1 Min.');}
ANIM.spielzeit=dt=>{if(state==='title'||!F)return;
  if(!F.ptI){F.ptI=1;if(!F.pt&&(player.lv>1||F.main>0||player.xp>0)){F.pt=ptEstimate();F.ptE=1;}}
  if(!document.hidden)F.pt=(F.pt||0)+Math.min(dt,.25);};
/* Anzeige im Profil (Einstellungen) und auf dem Endbildschirm */
{const _rp=renderPro;renderPro=function(L){_rp(L);L.appendChild(el('h3','','Spielzeit'));
  L.appendChild(el('p','',fmtPT(F.pt)+(F.ptE?' (die Zeit vor Version 2.3 ist aus deinen Erfahrungspunkten geschätzt, ab jetzt wird genau gezählt)':'')));};}
{const ob=new MutationObserver(()=>{const E=$('end');if(!E||E.hidden)return;E.querySelectorAll('.end-pt').forEach(x=>x.remove());const p=E.querySelector('p');if(p){const d=el('p','end-pt','Spielzeit: '+fmtPT(F.pt));d.style.opacity='.75';p.after(d);}});
  const E=$('end');if(E)ob.observe(E,{attributes:true,attributeFilter:['hidden']});}
