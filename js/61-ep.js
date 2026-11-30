/* Der Fluch der Sonnenfratze — 61-ep.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Gleichmäßiges Leveln =====
   Bisher gaben manche Gegner feste EP (früh riesig, später fast nichts) und manche Belohnungen mehrere Level auf einmal.
   Jetzt bringt jeder Sieg einen Anteil des aktuellen Levels, der in einem festen Rahmen bleibt:
   normale Gegner 2–12 %, Elite 6–30 %, Bosse 30–100 % eines Levels. Keine Einzelbelohnung (Quest, Kapitel) gibt mehr als 1,5 Level. */
const EPB={k:null};
function epBoss(e){return e===activeBoss||!!(e.name&&e.elite&&e.noRespawn&&(e.max||0)>=1500&&!e.mini)||['nimm','titan','god','sfr','ud','lev','kerb','auge','dragon','lord'].includes(e.kind);}
{const _k=killE;killE=function(e){EPB.k=e&&!e.noXp&&e.type!=="static"?e:null;try{return _k.apply(this,arguments);}finally{EPB.k=null;}};}
{const _a=addXp;addXp=function(n){const need=xpNeed(player.lv);let v=n;
  if(EPB.k){const e=EPB.k;EPB.k=null;const[lo,hi]=epBoss(e)?[.3,1]:e.elite?[.06,.3]:[.02,.12];v=Math.max(need*lo,Math.min(need*hi,n));}
  else v=Math.min(n,need*1.5);return _a(Math.max(1,Math.round(v*(1+.06*tal('staub')))));};}
