/* Der Fluch der Sonnenfratze — 84-vega.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Vega nach der Geschichte (v4.16) =====
   Wer Sternsplitter, Sternenfresser, Sternwarte und Unding erledigt hat, landete bei Vega im allerersten Dialog des Spiels
   und hörte nur noch „Es sind wieder alle da.“. Jetzt öffnet sie ein Gesprächsmenü: plaudern (je nach Stand der Geschichte),
   direkt zur Kosmischen Esse in der Sternwarte der Akademie, und Zauberrollen für Sternenzauber, die man noch nicht kennt. */
const VEGA_SP=['kette','sternregen','zeitblase','kugelblitz','loch','goetterblitz'];
const vegaIdle=()=>(F.st|0)>=2&&(F.c4|0)>=5&&(F.ud|0)>=4&&(typeof cqS!=='function'||cqS('warte')>=5);
function vegaChat(){const n=N4.ve,w=F.wt|0,o=F.ol|0;
  const L=w>=4?[[n,'Seit du die Welt trägst, stehen die Sterne ganz still. Als würden sie dir zuschauen.'],[n,'Ich zähle trotzdem jede Nacht. Viertausendachthundertzwölf, und Fennicks Funke. Der leuchtet jetzt heller als alle anderen.'],[N.fen,'Das liegt bestimmt am Hut.'],[n,'Bestimmt.']]
    :o>=4?[[n,'Unter dem Olymp ist ein Loch aufgegangen. Meine Fernrohre zeigen dort nur Schwärze. Und die Zeit tickt komisch: Meine Sanduhr ist heute zweimal hintereinander durchgelaufen.'],[n,'Hermes weiß mehr. Er steht auf dem Marktplatz und tut so, als hätte er keine Angst.']]
    :[[n,'Der Riss ist zu, die Sternwarte gehört wieder der Akademie, und Nimmersatt ist nur noch ein schlechter Traum.'],[n,'Aber über dem Olymp flackert der Himmel. Wenn du Hermes triffst, frag ihn, was da oben los ist.']];
  dialog(L,()=>vegaMenu());}
function vegaEsse(){const R_=IR.rooms.sternwarte;if(!R_){toast('Die Sternwarte ist gerade nicht erreichbar');return;}
  const o=irDoorAt(140,-140,Math.atan2(-140,140),1,13.6);R_.out=o;$('shopP').hidden=true;state='play';flash('#9af0ff',.5);enterRoom('sternwarte');}
function vegaMenu(){const n=N4.ve;const rows=()=>{const r=[
    {n:'Plaudern',c:'#ffe27a',d:'Was gibt es Neues am Himmel?',p:'Reden',ok:()=>true,buy:()=>{$('shopP').hidden=true;state='play';vegaChat();}},
    {n:'Zur Kosmischen Esse',c:'#9af0ff',d:F.skEl&&Object.keys(F.skEl).length>=4?'Die Sternenwirker-Rüstung ist vollständig. Die Esse glüht trotzdem gern.':`Vega bringt dich hinauf in die Sternwarte der Akademie. Sternenkerne: ${F.skKern|0}.`,p:'Hinauf',ok:()=>true,buy:vegaEsse}];
    for(const id of VEGA_SP){const s=XSP[id];if(!s||zbLearned(id)||!zbAvail(id))continue;
      r.push({n:'Zauberrolle: '+s.n,c:s.c,d:`${s.d} · ab Stufe ${s.lv}`,p:s.p+' Gold',ok:()=>player.gold>=s.p&&player.lv>=s.lv&&!zbLearned(id),buy:()=>{player.gold-=s.p;zbLearn(id,'kauf');updHUD();save();}});}
    return r;};
  agShopUI('Astronomin Vega','Bis später, Vega',rows);}
{const _tv=talkVega;talkVega=function(){if(!vegaIdle())return _tv();dialog([[N4.ve,['Fennick! Komm, setz dich. Die Sterne laufen heute nicht weg.','Ah, der Held mit dem Hut. Was darf es sein?','Schon wieder du? Gut. Ich hab gerade einen neuen Stern entdeckt. Er sieht aus wie ein Käse.'][Math.floor(Math.random()*3)]]],()=>vegaMenu());};}
