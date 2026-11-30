/* Der Fluch der Sonnenfratze — 69-hauptstory.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Eroberungen gehören zur Hauptgeschichte (v4.5) =====
   Bisher standen die vier Eroberungen als Nebenquests im Buch, obwohl jede den nächsten Akt freischaltet. Die Hauptgeschichte bestand nur aus Bosskämpfen.
   Jetzt sind sie eigene Kapitel. Daraus ergeben sich 14 Kapitel:
    1 Träume der Sonne · 2 Räuberschanze · 3 Lange Nacht · 4 Glutkönigin · 5 Koboldnest · 6 Pakt von Aschwend · 7 Auge im Berg
    8 Titan · 9 Dösbucht · 10 Leviathan · 11 Sternenfresser · 12 Sternwarte · 13 Unding · 14 Zorn des Olymp
   Die alten Kapitelnummern in Texten, Bannern und Kartennamen werden hier einmal zentral umgerechnet. */
const STORY=['Die Träume der Sonne','Die Räuberschanze','Die lange Nacht','Die Glutkönigin','Das Koboldnest','Der Pakt von Aschwend','Das Auge im Berg',
  'Der Titan hinter dem Berg','Die Dösbucht','Der Leviathan','Der Sternenfresser','Die gefallene Sternwarte','Das Unding','Der Zorn des Olymp'];
const STORY_OLD={2:3,3:4,4:6,5:7,6:8,7:10,8:11,9:13,10:14};
const stChap=t=>{const i=STORY.indexOf(t);return i<0?0:i+1;};
const stRe=s=>typeof s!=='string'?s:s.replace(/(Kapitel|KAPITEL) (\d+)/g,(m,w,n)=>w+' '+(STORY_OLD[n]||n));
CHAP.length=0;CHAP.push(...STORY);
/* Questbuch: Eroberungen als Hauptquest mit Kapitelnummer, erledigte bleiben in der Zeitleiste sichtbar */
{const _ql=questList;questList=function(){const q=_ql();
  for(const d of CQ.defs)if(cqS(d.id)>=5&&!q.some(e=>e.t===d.n))q.push({t:d.n,tag:'Eroberung · '+d.tag,done:true,d:'Erobert.'});
  for(const e of q){const k=stChap(e.t);if(!k)continue;
    if(/^Eroberung · /.test(e.tag))e.tag=`Hauptquest · Kapitel ${k} · Eroberung · ${e.tag.slice(12)}`;
    else if(/^Hauptquest/.test(e.tag)){const rest=(/Kapitel \d+(.*)$/.exec(e.tag)||[,''])[1];e.tag=`Hauptquest · Kapitel ${k}${rest}`;}}
  return q;};}
/* Banner und Meldungen: alte Nummern umrechnen, Eroberungen als Kapitel ankündigen */
const STQ={in:0};
{const _t=toast;toast=function(t){t=stRe(t);
  const m=/^(Eroberung abgeschlossen|Neue Eroberung): ([^(]+?)(\s*\(.*)?$/.exec(t||'');
  if(m){const k=stChap(m[2]);if(k)t=m[1]==='Neue Eroberung'?`Neue Hauptquest: ${m[2]}`:`Kapitel ${k} abgeschlossen: ${m[2]}`;}
  STQ.in++;try{return _t(t);}finally{STQ.in--;}};}
{const _qb=questBanner;questBanner=function(k,t){if(!STQ.in){k=stRe(k);if(/^(Neue )?Eroberung$/.test(k)&&stChap(t))k=`Neue Hauptquest · Kapitel ${stChap(t)}`;else if(k==='Eroberung')k='Hauptquest · Eroberung';}return _qb(k,t);};}
{const _ab=agBanner;agBanner=function(t,sub,...r){return _ab(stRe(t),sub,...r);};}
for(const p of MAP_POI)if(typeof p[0]==='string')p[0]=stRe(p[0]);
