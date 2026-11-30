/* Der Fluch der Sonnenfratze — 65-nachholen.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Verpasste Akte nachholen =====
   Die Akte in der Mitte (Pakt, Auge im Berg, Titan, Leviathan, Sternenfresser, Unding) sind neu sortiert, und einige kamen erst später ins Spiel.
   Bisher öffnete sich jeder nur direkt nach seinem Vorgänger. Wer schon weiter war, kam nie an den Anfang zurück.
   Jetzt öffnet sich ein Akt auch, sobald man irgendeinen späteren Akt schon begonnen hat. Er steht dann im Questbuch mit dem Hinweis „nachholen“.
   Die Mindeststufe gilt weiter, eine Obergrenze gibt es nicht. */
const NH={};
/* Fortschritt in der neuen Reihenfolge: 4 Pakt · 5 Auge · 6 Titan · 7 Leviathan · 8 Sternenfresser · 9 Unding · 10 Olymp */
function nhStarted(k){return k===4?(F.pk|0)>0:k===5?(F.c5|0)>0:k===6?(F.c6|0)>0:k===7?(F.lev|0)>0:k===8?(F.c4|0)>0:k===9?(F.ud|0)>0:k===10?(F.ol|0)>0:false;}
function nhDone(k){return k===4?(F.pk|0)>=6:k===5?(F.c5|0)>=6:k===6?(F.c6|0)>=2:k===7?(F.lev|0)>=4:k===8?(F.c4|0)>=5:k===9?(F.ud|0)>=4:k===10?(F.ol|0)>=4:false;}
function nhLater(k){for(let j=k+1;j<=10;j++)if(nhStarted(j))return true;return false;}
function nhMissed(k){return !nhDone(k)&&nhLater(k);}
/* Freischaltungen: normaler Weg ODER ein späterer Akt läuft schon */
{const _b=bergOpen;bergOpen=function(){return _b()||nhLater(5);};}
{const _l=levOpen;levOpen=function(){return _l()||nhLater(7);};}
{const _s=sfOpen;sfOpen=function(){return _s()||nhLater(8);};}
/* Titan: wer das Auge schon geschafft hat, aber nie den Titan gesehen hat, bekommt ihn über Pumpernickel */
{const _mf=markFor;markFor=function(id){if(id==='pumpernickel'&&(F.c5|0)>=6&&!(F.c6|0))return'!';if(id==='vega'&&(F.c4|0)>=5&&!(F.ud|0)&&player.lv>=UD_LV&&nhLater(9))return'!';return _mf(id);};}
/* Questbuch: Hinweise für Akte, die man noch nicht begonnen hat, und „nachholen“-Markierung */
{const _ql=questList;questList=function(){const q=_ql();
  if((F.c5|0)>=6&&!(F.c6|0))q.splice(1,0,{t:'Der Titan hinter dem Berg',tag:'Hauptquest · Kapitel 6',done:false,d:player.lv<TI_LV?`Werde stark genug (Stufe ${player.lv}/${TI_LV}), dann sprich mit Wichtel Pumpernickel in der Wichtelschenke.`:'Sprich mit Wichtel Pumpernickel in der Wichtelschenke. Hinter dem Berg regt sich etwas.'});
  if((F.c4|0)>=5&&!(F.ud|0))q.splice(1,0,{t:'Das Unding',tag:'Hauptquest · Kapitel 9',done:false,d:player.lv<UD_LV?`Werde stark genug (Stufe ${player.lv}/${UD_LV}), dann sprich mit Astronomin Vega an der Sternenakademie.`:'Sprich mit Astronomin Vega an der Sternenakademie. Wo Nimmersatt geplatzt ist, stimmt etwas nicht.'});
  const K={'Der Pakt von Aschwend':4,'Das Auge im Berg':5,'Der Titan hinter dem Berg':6,'Der Leviathan':7,'Der Sternenfresser':8,'Das Unding':9};
  for(const e of q){const k=K[e.t];if(k&&!e.done&&nhMissed(k)&&!/nachholen/.test(e.tag))e.tag+=' · nachholen';}
  return q;};}
{const _qt=questTargets;questTargets=function(){const tq=trackedQ();if(tq&&npcs.pumpernickel&&tq.t==='Der Titan hinter dem Berg'&&(F.c5|0)>=6&&!(F.c6|0)){const g=npcs.pumpernickel.g.position;return[[g.x,g.z]];}
  if(tq&&npcs.vega&&tq.t==='Das Unding'&&!(F.ud|0)){const g=npcs.vega.g.position;return[[g.x,g.z]];}return _qt();};}
/* Einmaliger Hinweis nach dem Laden */
ANIM.nachholen=()=>{if(NH.said||state!=='play'||!F)return;NH.said=1;const L=[];const N_={4:'Der Pakt von Aschwend',5:'Das Auge im Berg',6:'Der Bergtitan',7:'Der Leviathan',8:'Der Sternenfresser',9:'Das Unding'};
  for(let k=4;k<=9;k++)if(nhMissed(k)||(k===6&&(F.c5|0)>=6&&!(F.c6|0)&&nhLater(6)))L.push(N_[k]);
  if(L.length)setTimeout(()=>toast(`Du kannst verpasste Akte nachholen: ${L.join(', ')}. Sie stehen im Questbuch.`),4000);};
