/* Der Fluch der Sonnenfratze — 81-splitter.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Der rote Faden: zwölf Splitter der Fratze (v4.6) =====
   Kapitel 1: Als Sol aufwacht, löst sich eine schwarze Maske von seinem Gesicht und zerspringt in zwölf Splitter.
   Die Maske war nie Sols eigener Albtraum, sondern das Gesicht des Kronos, das von unten durch die Sonne gedrückt hat.
   Kapitel 2 bis 13: Hinter jedem großen Gegner steckt ein Splitter. Nach dem Kapitel bekommt Fennick ihn, und die Stimme aus der Tiefe meldet sich.
   Kapitel 14 (Olymp): Zeus' Thron war das letzte Siegel über dem Tartaros. Nach seinem Sturz erwacht Kronos. Kapitel 15 „Der Weltenträger“ folgt.
   Alte Spielstände bekommen die Splitter schon geschaffter Kapitel ohne Szene und einmal eine kurze Erinnerung, die den Faden erklärt.
   Szenen starten erst, wenn das Spiel 3 s ohne Dialog läuft, damit sie nicht in Abschlussdialoge der Kapitel hineinplatzen. */
const SPV='Stimme aus der Tiefe';
const SPL=[null,
  {t:'Die Träume der Sonne',done:()=>!!F.end,sum:'Sol Glutbart hatte seine Träume an Drachenkönig Zorgrimm verloren. Fennick holte die vier Funken zurück, und Sol wachte freundlich auf. Dabei zersprang eine schwarze Maske auf seinem Gesicht in zwölf Splitter.',
   sc:[[N.nar,'Als Sol lächelt, löst sich etwas von seinem Gesicht. Ein Schatten wie eine Maske aus Ruß, mit einem Grinsen, das nicht seins ist.'],[N.nar,'Die Maske zerspringt in zwölf schwarze Splitter. Sie fliegen in alle Richtungen davon und versinken im Land.'],
     [N.sol,'Huch. Das … war nicht von mir. Das hat mir jemand ins Gesicht gedrückt. Von unten.'],[N.fen,'Von unten? Unter uns ist doch nur Erde.'],
     [N.sol,'Eben. Halt die Augen offen, kleiner Zauberer. Wo so ein Splitter landet, wacht etwas auf, das besser geschlafen hätte.']]},
  {t:'Die Räuberschanze',done:()=>cqS('schanze')>=5,sum:'Hauptmann Rostzahns Räuber hatten die Schanze westlich von Butterbühl besetzt. Fennick hat sie vertrieben und Rostzahns Splitter gefunden.',
   sc:[[N.nar,'Aus Rostzahns zerbeultem Helm rollt ein schwarzer Splitter. Er ist kalt wie ein Stein aus einem Brunnen.'],[N.fen,'Darum war der Kerl so gierig. Das Ding flüstert, wenn man es festhält.'],
     [SPV,'Mehr. Mehr Gold, mehr Land, mehr Zeit. Ihr Sterblichen wollt immer mehr. Ich verstehe euch so gut.']]},
  {t:'Die lange Nacht',done:()=>(F.c2|0)>=6,sum:'Meister Orlo war in der Schattengruft gefangen. Fennick brach drei Schattensiegel, besiegte Nachtfürst Varkhul und brachte Orlo nach Hause.',
   sc:[[N.nar,'Wo der Nachtfürst zerfallen ist, schwebt ein Splitter in der Luft und saugt das letzte Dunkel auf.'],['Meister Orlo','So einer lag unter meinem Kerker. Ich dachte, es wäre Kohle. Es hat mir im Schlaf die Jahre vorgezählt.'],
     [SPV,'Hundert Jahre Nacht. Für mich ist das ein Wimpernschlag.']]},
  {t:'Die Glutkönigin',done:()=>(F.c3|0)>=5,sum:'Die Drachenglut führte Fennick in die Drachenfeste. Dort stellte er Ignara, die Glutkönigin, Zorgrimms Schwester, auf ihrem Goldberg.',
   sc:[[N.nar,'In der Glut der Königin liegt ein Splitter, schwarz, mit einem goldenen Riss.'],[N.fen,'Ignara hat ihr Gold nicht nur aus Gier gehortet. Sie hat es über etwas aufgehäuft. Über ein Loch im Boden.'],
     [SPV,'Drachen spüren mich am besten. Sie schlafen so nah am Boden.']]},
  {t:'Das Koboldnest',done:()=>cqS('nest')>=5,sum:'Zunderzwicks Kobolde hatten Zwergin Brikkas alte Drachenschmiede am Glutpass besetzt. Fennick hat sie zurückerobert.',
   sc:[[N.nar,'Zunderzwick hatte den Splitter in seine Esse eingeschmiedet. Das Feuer darin brannte schwarz.'],['Zwergin Brikka','Damit hat er geschmiedet? Kein Wunder, dass jede Klinge aus der Esse von allein nach Blut gesucht hat.'],
     [SPV,'Hörst du es unter deinen Stiefeln knirschen, kleiner Hut?']]},
  {t:'Der Pakt von Aschwend',done:()=>(F.pk|0)>=6,sum:'Aschwend war verbrannt, das Paktfeuer aus und die Glocke still. Fennick bezwang den Glöckner und entfachte das Paktfeuer neu.',
   sc:[[N.nar,'In der gesprungenen Glocke von Aschwend steckt ein Splitter, genau dort, wo der Klöppel hätte schlagen sollen.'],['Vorsteher Brandolf','Darum hat die Glocke nicht mehr geläutet. Irgendwas wollte, dass der Wachberg aufwacht.'],
     [SPV,'Der Berg sollte wach sein. Er hat für mich hinausgeschaut.']]},
  {t:'Das Auge im Berg',done:()=>(F.c5|0)>=6,sum:'Der Wachberg hatte ein Auge geöffnet. Mit dem Lidstein des Laubriesen und Orlos Runentor kam Fennick in den Berg und schläferte das Wachende Auge ein.',
   sc:[[N.nar,'Als das Wachende Auge zufällt, löst sich eine schwarze Träne aus dem Lid. Ein Splitter.'],[N.fen,'Das Auge hat nicht übers Land geschaut. Es hat nach unten geschaut.'],
     [SPV,'Klug. Zu klug für einen Hut.']]},
  {t:'Der Titan hinter dem Berg',done:()=>(F.c6|0)>=2,sum:'Das Auge gehörte dem Titanen Grauwacht, der unter dem Berg lag. Er stand auf, und Fennick besiegte ihn über den Wolken.',
   sc:[[N.nar,'Im Herzen des gefallenen Titanen steckt ein Splitter, groß wie eine Faust.'],['Meister Orlo','Die Titanen haben einmal einem König gedient. Einem, der tief unten schläft, seit die Götter ihn gestürzt haben.'],
     [SPV,'Grauwacht. Mein treuer Grauwacht. Hundert Jahre hat er an der Tür gelauscht.'],[N.fen,'An welcher Tür?']]},
  {t:'Die Dösbucht',done:()=>cqS('bucht')>=5,sum:'Krake-Koras Salzratten hatten die Dösbucht besetzt. Fennick hat sie verjagt. In ihrer Fracht lagen Schuppen, so groß wie Wagenräder.',
   sc:[[N.nar,'In Krake-Koras Schatzkiste liegt zwischen den Schuppen ein Splitter. Er tropft, obwohl er trocken ist.'],['Hafenwirtin Ebba','Den hat sie als Köder benutzt. Seitdem kam das Ding im Krötensee jede Nacht näher an die Boote.'],
     [SPV,'Das Meer erinnert sich an mich. Es war schon da, als ich die Zeit in der Hand hielt.']]},
  {t:'Der Leviathan',done:()=>(F.lev|0)>=4,sum:'Im Krötensee fraß eine Seeschlange, so lang wie ein Dorf, die Boote. Fennick besiegte den Leviathan von einem Floß aus.',
   sc:[[N.nar,'Als der Leviathan versinkt, treibt ein Splitter auf dem Wasser. Er geht nicht unter, egal wie oft die Wellen über ihn schlagen.'],['Hafenmeisterin Gesine','Der war in seinem Schlund. Der Leviathan hat ihn nicht gefressen. Der Splitter hat den Leviathan gefressen.'],
     [SPV,'Du bist fleißig. Fast so fleißig wie die Zeit.']]},
  {t:'Der Sternenfresser',done:()=>(F.c4|0)>=5,sum:'Die Sterne verschwanden. Fennick schloss drei Leerrisse, stieg die Himmelstreppe hinauf und ließ Nimmersatt, den Sternenfresser, im Himmelsschlund platzen.',
   sc:[[N.nar,'Aus den Resten von Nimmersatt fällt ein Splitter, schwer wie ein ganzer Stern.'],['Astronomin Vega','Er hat die Sterne nicht aus Hunger gefressen. Er hat sie gefressen, damit es dunkel wird. Damit niemand sieht, was unten passiert.'],
     [SPV,'Fast. Fast wäre der Himmel blind gewesen.']]},
  {t:'Die gefallene Sternwarte',done:()=>cqS('warte')>=5,sum:'Die alte Sternwarte im Nordwesten war vom Himmel gestürzt, und der Splitterwächter hauste darin. Fennick hat sie befreit.',
   sc:[[N.nar,'Der Splitterwächter zerfällt. Übrig bleibt, was ihm den Namen gab: ein Splitter, der leise tickt wie eine Uhr.'],['Astronomin Vega','Er tickt. Rückwärts.'],
     [SPV,'Du hörst es also auch. Meine Zeit läuft zurück. Zurück zu dem Tag, an dem mein Sohn mich eingesperrt hat.']]},
  {t:'Das Unding',done:()=>(F.ud|0)>=4,sum:'Durch das Loch, das Nimmersatt in den Himmel gerissen hatte, fiel etwas, das es nicht geben dürfte. Fennick besiegte das Unding in seinem Riss.',
   sc:()=>splN()>=12?[[N.nar,'Das Unding zerfällt in Würfel. Der letzte Würfel ist ein Splitter. Der zwölfte.'],[N.nar,'Alle zwölf Splitter in Fennicks Tasche werden gleichzeitig warm.'],
     [SPV,'Zwölf. Alle Risse geschlossen, sagst du dir? Nein. Du hast sie nur eingesammelt. Für mich. Ein einziges Siegel hält noch.'],[N.fen,'Welches Siegel?'],
     [SPV,'Das auf dem höchsten Berg. Das, das Blitze wirft.']]
    :[[N.nar,'Das Unding zerfällt in Würfel. Der letzte Würfel ist ein Splitter.'],[N.nar,'Die Splitter in Fennicks Tasche werden gleichzeitig warm, als würden sie einander rufen.'],
     [SPV,'Noch nicht alle, kleiner Hut. Aber bald. Und dann hält nur noch ein einziges Siegel: das auf dem höchsten Berg.']]},
  {t:'Der Zorn des Olymp',done:()=>(F.ol|0)>=4,sum:'Zeus fürchtete eine Weissagung über einen Sterblichen mit Hut und schickte Ares, Poseidon und Hades. Fennick besiegte sie alle und zuletzt Zeus selbst. Damit fiel das letzte Siegel, und Kronos erwachte.',
   sc:[['Zeus','Du hast mich besiegt. Dann ist es also wahr.'],['Zeus','Die Weissagung sprach nie davon, dass du den Himmel stürzt. Sie sagte: Ein Sterblicher mit Hut wird den Himmel tragen.'],
     ['Zeus','Ich habe meinen Vater Kronos in den Tartaros gesperrt, tief unter eure Welt. Mein Thron war das letzte Siegel über seinem Gefängnis.'],
     [N.nar,'Die Erde bebt. Unter dem Olymp öffnet sich ein Spalt, und aus ihm steigt ein Lachen, so alt wie die Zeit.'],
     ['Kronos','Danke, kleiner Hut. Meine Scherben eingesammelt und meinen Sohn gestürzt. Mehr habe ich nie gebraucht.'],
     ['Zeus','Ohne einen Träger zerfällt die Welt. Wir Götter sind dafür zu schwach geworden. Du nicht.'],[N.fen,'Ich? Ich hab doch nur einen Hut.'],['Zeus','Eben.']]}];
const SP={q:[],calm:0,t:0};
{const _ba=buildAll;buildAll=function(...a){SP.q.length=0;SP.calm=0;return _ba(...a);};}
{const _ff=freshFlags;freshFlags=function(){return Object.assign(_ff(),{spl:[],splM:0,splS:{}});};}
const splN=()=>(F.spl||[]).filter(k=>k>=2&&k<=13).length;
function splFx(){try{flash('#8a5aff',.45);burst(hero.position.clone().setY(hero.position.y+1.5),0x8a5aff);if(typeof sfx==='function')sfx('wake');}catch(e){}}
function splPlay(k){const S=SPL[k];F.splS=F.splS||{};F.splS[k]=1;
  if(k>=2&&k<=13&&!F.spl.includes(k))F.spl.push(k);splFx();save();
  dialog(typeof S.sc==='function'?S.sc():S.sc,()=>{if(k>=2&&k<=13){const n=splN();toast(`Splitter der Fratze: ${n}/12`);if(typeof agBanner==='function')agBanner('SPLITTER '+n+' / 12',S.t,'#b89aff',2.6);}
    if(k===14){if(typeof questBanner==='function')questBanner('Neue Hauptquest · Kapitel 15','Der Weltenträger');CB.shake=Math.max(CB.shake||0,.8);}save();updHUD();});}
/* Erinnerung für Spielstände, die schon weiter sind */
function splRecall(n){dialog([[N.nar,'Eine Erinnerung, die Fennick bisher nicht verstanden hat: Als Sol damals aufwachte, zersprang eine schwarze Maske auf seinem Gesicht in zwölf Splitter.'],
  [N.nar,`Jeder große Feind, dem Fennick seitdem begegnet ist, trug einen davon in sich. ${n} Splitter hat er schon, ohne es zu merken.`],
  [SPV,'Du sammelst meine Scherben ein, kleiner Hut? Sammle nur. Jede, die du aufhebst, macht das Loch unter dir ein bisschen größer.']],
  ()=>{toast(`Splitter der Fratze: ${n}/12. Du findest sie im Questbuch.`);save();});}
ANIM.splitter=dt=>{if(!F||state==='title')return;SP.t+=dt;if(SP.t<.5)return;const step=SP.t;SP.t=0;
  if(!Array.isArray(F.spl))F.spl=[];F.splS=F.splS||{};
  if(!F.splM){F.splM=1;let n=0;for(let k=2;k<=13;k++)if(SPL[k].done()){F.splS[k]=1;if(!F.spl.includes(k)){F.spl.push(k);n++;}}
    /* nur wer schon weiter als Kapitel 1 ist, bekommt die Erinnerung; sonst läuft die normale Szene von Kapitel 1 */
    if(n>0){F.splS[1]=1;SP.q.push(()=>splRecall(splN()));}save();}
  for(let k=1;k<=14;k++)if(!F.splS[k]&&SPL[k].done()&&!SP.q.some(f=>f.k===k)){const f=()=>splPlay(k);f.k=k;SP.q.push(f);}
  if(state!=='play'||activeBoss){SP.calm=0;return;}SP.calm+=step;if(SP.calm<3||!SP.q.length)return;SP.calm=0;const f=SP.q.shift();f();};
/* Kapitel 15 als Vorschau im Questbuch */
STORY.push('Der Weltenträger');CHAP.push('Der Weltenträger');
{const _ql=questList;questList=function(){const q=_ql();if((F.ol|0)>=4)q.splice(1,0,{t:'Der Weltenträger',tag:'Hauptquest · Kapitel 15',done:false,
  d:'Kronos ist aus dem Tartaros erwacht, und die Welt bekommt Risse. Wie es weitergeht, erzählt das nächste Update.'});return q;};}
/* Questbuch: Splitter-Anzeige und „Was bisher geschah“ */
{const st=document.createElement('style');st.textContent='.spl-box{margin:8px 0 14px;padding:10px 12px;border:1px solid #5a4a8a;border-radius:8px;background:rgba(60,40,110,.25)}.spl-row{display:flex;gap:5px;flex-wrap:wrap;margin:6px 0}.spl-row i{width:16px;height:22px;clip-path:polygon(50% 0,100% 40%,70% 100%,25% 100%,0 35%);background:#2a2440;display:inline-block}.spl-row i.on{background:linear-gradient(#d8c0ff,#6a3aff);box-shadow:0 0 6px #9a6aff}.spl-box p{margin:4px 0;font-size:13px;opacity:.85}.wbg .qd{margin:6px 0;line-height:1.35}.wbg .qd b{color:#ffd23a}';document.head.appendChild(st);}
{const _rl=renderLog;renderLog=function(){_rl();try{if(!F)return;const n=splN(),ch=$('logL').querySelector('.chaps');if(!ch)return;
  let h=`<div class="spl-box"><div><b>Splitter der Fratze</b> · ${n}/12</div><div class="spl-row">${Array.from({length:12},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</div>`;
  h+=F.end?`<p>${n<12?'Hinter jedem großen Gegner steckt einer. Eine Stimme aus der Tiefe zählt mit.':(F.ol|0)>=4?'Alle zwölf sind gesammelt, das letzte Siegel ist gefallen. Kronos ist erwacht.':'Alle zwölf sind gesammelt. Ein letztes Siegel hält noch, ganz oben auf dem Olymp.'}</p><p>Aus allen zwölf Splittern entsteht am Ende die Rüstung des Weltenträgers.</p>`:'<p>Noch weißt du nichts davon.</p>';
  const done=[];for(let k=1;k<=14;k++)if(F.splS&&F.splS[k])done.push(k);
  if(done.length)h+=`<details class="qdone wbg"><summary>Was bisher geschah (${done.length})</summary>${done.map(k=>`<div class="qd"><b>Kapitel ${k} · ${qEsc(SPL[k].t)}</b><br>${qEsc(SPL[k].sum)}</div>`).join('')}</details>`;
  ch.insertAdjacentHTML('afterend',h+'</div>');}catch(e){console.error(e);}};}
