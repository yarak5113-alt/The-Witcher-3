/* Der Fluch der Sonnenfratze — 05-quests.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ================= QUESTS ================= */
const has=t=>F.sparksGot.includes(t);
const TAGN={forest:'Wald',sumpf:'Sumpf',burg:'Burg'};
Object.assign(player,{lv:1,xp:0,gold:10,pots:2,maxHp:5,dmg:1,up:{sharp:0,hat:0}});
function grant(xp,gold,msg){if(gold){player.gold+=gold;feed(`+${gold} Gold`,'#ffc83d');}if(xp)addXp(xp);if(msg)toast(msg);updHUD();save();}
function spawnMainSpark(x,z,tag){if(has(tag)||pickups.some(p=>p.kind==='main'&&p.tag===tag))return;const g=new THREE.Group();g.position.set(x,H(x,z)+1.6,z);world.add(g);P(G.oct,basic(0xffe27a),g,0,0,0,.8);g.add(glow(0xffaa33,5));
  P(G.cyl,new THREE.MeshBasicMaterial({color:0xffd060,transparent:true,opacity:.25,blending:THREE.AdditiveBlending,depthWrite:false}),g,0,20,0,.6,40,.6);pickups.push({g,kind:'main',tag});}
function mainObj(){if(F.main===0)return'Sprich mit der Sonne auf dem Dach in Butterbühl.';
  if(F.main===1)return F.vs>=4?'Bring die vier Funken zu Sol Glutbart.':`Jag die Rußwichte in Butterbühl: Funken ${F.vs}/4.`;
  if(F.main===2||(F.main===3&&!F.end)){const miss=['forest','sumpf','burg'].filter(t=>!has(t));
    if(F.main===3&&!miss.length)return F.br>=2?'Geh zum Lichtkreis vor dem Sternenschloss im Norden.':'Überquere die Leuchtschlucht im Norden. Meister Umbrath weiß, wie.';
    return'Finde die großen Traumfunken: '+['forest','sumpf','burg'].map(t=>TAGN[t]+(has(t)?' ✓':' ✗')).join(' · ');}
  return'Die Sonne lächelt wieder.';}
function questList(){const q=[{t:'Die Träume der Sonne',tag:'Hauptquest',done:F.end,d:mainObj()}];
  if(F.main>=2||F.talked.knorz)q.push({t:'Knorz in Nöten',tag:'Pilzwald',done:has('forest'),d:F.kn<2?'Vertreib die Glutkobolde, die Knorz umkreisen.':F.kn<3?`Entzünde die Geisterlaternen im Pilzwald (${F.lit.filter(Boolean).length}/3).`:'Hol den Traumfunken aus dem Wurzelschrein.'});
  if(F.main>=2||F.talked.glibb||F.sch)q.push({t:'Die Köchin im Sumpf',tag:'Giftsumpf',done:has('sumpf'),d:F.sch?'Heb den Funken bei Schleimgurgels Kessel auf.':'Zerstöre die drei Schleimtürme und besiege Schleimgurgel im Osten.'});
  if(F.talked.morwen||F.keys||F.main>=2)q.push({t:'Die Burg des Drachen',tag:'Aschenmark',done:has('burg'),d:F.zor?'Heb den Funken im Thronhof auf.':F.gate?'Besiege Zorgrimm im Thronhof. Er ist nur verwundbar, wenn seine Augen glühen.':`Erbeute die Torschlüssel der Hauptleute (${F.keys}/2) und öffne das Fallgitter.`});
  if(F.br||F.talked.umbrath)q.push({t:'Der schlafende Fluss',tag:'Leuchtschlucht',done:F.br>=2,d:F.br>=2?'Die Lichtbrücke steht.':'Berühre am Abgrund die drei Runensteine in der richtigen Folge: Mond, dann Auge, dann Stern. Rätsel: was nachts wacht, was alles sieht, was vom Himmel fällt.'});
  if(F.cat)q.push({t:'Mietze ist weg',tag:'Nebenquest',done:F.cat>=3,d:F.cat===1?'Oma Kruste vermisst ihre Katze. Sie läuft gern Richtung Pilzwald und klettert auf Pilze.':'Bring Mietze zu Oma Kruste zurück.'});
  if(F.mu)q.push({t:'Bodos Pilzbräu',tag:'Nebenquest',done:F.mu>=2,d:`Sammle Leuchtpilze im Pilzwald und im Giftsumpf (${Math.min(6,F.muN)}/6).`});
  if(F.bat)q.push({t:'Flatterplage',tag:'Nebenquest',done:F.bat>=2,d:`Glibb will Ruhe zum Angeln. Fledermäuse besiegt: ${Math.min(5,F.batN)}/5.`});
  if(F.bo)q.push({t:'Gerds Kopfgeld',tag:'Nebenquest',done:F.bo>=2,d:`Besiege Kreaturen in der Wildnis: ${Math.min(10,F.boN)}/10.`});
  if(F.sw)q.push({t:'Morwens Schwert',tag:'Nebenquest',done:F.sw>=2,d:F.swGot?'Bring Sir Morwen sein Schwert.':'Sein Schwert steckt in einem Grab im Osten von Aschenmark.'});
  if(F.pp)q.push({t:'Post für Butterbühl',tag:'Stadt',done:F.pp>=2,d:F.ppN>=5?'Bring die Briefe zu Postbote Pips am Marktplatz.':`Sammle die verlorenen Briefe in der Stadt (${Math.min(5,F.ppN)}/5): Kathedrale, Arena, Park, Kornmarkt, Akademie.`});
  if(F.st)q.push({t:'Sternsplitter',tag:'Nebenquest',done:F.st>=2,d:F.stN>=4?'Bring die Splitter zu Astronomin Vega in der Sternenakademie.':`Finde die Sternsplitter in den vier Ecken der Welt (${Math.min(4,F.stN)}/4). Sie leuchten mit einer Lichtsäule.`});
  if(F.talked.brakus)q.push({t:'Arena der Träume',tag:'Stadt',done:false,d:`Gewonnene Runden: ${F.arena}. Sprich mit Arenameister Brakus für Runde ${F.arena+1}.`});
  return q;}
function questTargets(){const t=[];const NP=id=>npcs[id]?[npcs[id].g.position.x,npcs[id].g.position.z]:null;
  if(F.main===0||(F.main===1&&F.vs>=4))t.push(NP('sol'));
  if(F.main===1&&F.vs<4)enemies.forEach(e=>{if(e.hp>0&&e.villageSoot)t.push([e.g.position.x,e.g.position.z]);});
  if(F.main>=2&&!F.end){if(!has('forest'))t.push(F.kn<2?[-825,-175]:F.kn<3?null:[-1090,-300]);if(F.kn===2)WORLD.lanterns.forEach(e=>{if(!e.lit)t.push([e.g.position.x,e.g.position.z]);});
    if(!has('sumpf'))t.push([900,75]);if(!has('burg'))t.push(F.keys<2?[0,1075]:[0,1380]);
    if(F.main===3&&['forest','sumpf','burg'].every(has))t.push(F.br>=2?[0,-1290]:[70,-750]);}
  pickups.forEach(p=>{if(p.kind==='main'||p.kind==='key'||(p.kind==='letter'&&F.pp===1)||(p.kind==='star'&&F.st===1))t.push([p.g.position.x,p.g.position.z]);});
  if(F.cat===1)t.push([-560,-220]);if(F.cat===2)t.push(NP('kruste'));if(F.sw===1&&!F.swGot)t.push([290,1060]);
  if(F.pp===1&&F.ppN>=5)t.push(NP('pips'));if(F.st===1&&F.stN>=4)t.push(NP('vega'));
  return t.filter(Boolean);}
function markFor(id){switch(id){
  case'sol':return F.main===0||(F.main===1&&F.vs>=4)?(F.main===0?'!':'?'):'';
  case'kruste':return F.cat===0?'!':F.cat===2?'?':'';
  case'bodo':return F.mu===0?'!':F.mu===1&&F.muN>=6?'?':'';
  case'gerd':return F.bo===0?'!':F.bo===1&&F.boN>=10?'?':'';
  case'glibb':return F.bat===0?'!':F.bat===1&&F.batN>=5?'?':'';
  case'knorz':return F.kn===0&&!F.talked.knorz?'!':'';
  case'umbrath':return F.br===0?'!':'';
  case'morwen':return!F.talked.morwen?'!':!F.mo&&F.keys>=2?'?':F.sw===1&&F.swGot?'?':'';
  case'pips':return F.pp===0?'!':F.pp===1&&F.ppN>=5?'?':'';
  case'vega':return F.st===0?'!':F.st===1&&F.stN>=4?'?':'';
  case'brakus':return!F.talked.brakus?'!':'';
  case'ruthilde':return!player.up.broom?'!':'';}return'';}

/* ---------- Gespräche ---------- */
const N={sol:'Sol Glutbart',fen:'Fennick',kn:'Knorz',um:'Meister Umbrath',mo:'Sir Morwen',nar:'Erzähler'};
function talkSol(){
  if(F.main===0)dialog([[N.sol,'Chrrr … mmh? Ein … Hut? Mit einem Jungen drunter?'],[N.sol,'Drachenkönig Zorgrimm … hat meine Träume zerrissen … vier kleine Funken liegen hier im Dorf. Die Rußwichte spielen damit Murmeln …'],[N.sol,'Bring sie mir … bevor ich … ganz … aufwache … chrrr …']],()=>{F.main=1;toast('Neue Quest: Die Träume der Sonne');save();});
  else if(F.main===1&&F.vs<4)dialog(say(N.sol,`Chrrr … noch ${4-F.vs} Funken … die Rußwichte kichern zwischen den Häusern …`));
  else if(F.main===1)dialog([[N.sol,'Ahh … ein Traum von warmem Brot … und von einem Haus, das gerade steht … wie langweilig … wie schön …'],[N.sol,'Drei große Träume fehlen noch. Einer im Pilzwald im Westen. Einer in einem stinkenden Kessel im Osten. Und der größte … in Zorgrimms Burg im Süden, wo der Himmel blutet.'],[N.sol,'Wenn du alle hast … bring sie mir … vom Sternenschloss aus erreichst du mich … ich halte ein Auge offen.']],()=>{F.main=2;setSunMood(WORLD.sun,'peek');grant(30,0,'Hauptquest aktualisiert');});
  else if(F.zor&&!F.end)dialog(say(N.sol,'GRRRAAH! WO SIND MEINE TRÄUME?! ICH VERBRENNE ALLES!'));
  else if(F.end)dialog(say(N.sol,'Guten Morgen, kleiner Zauberer. Jeden Morgen, ab jetzt.'));
  else dialog(say(N.sol,mainObj().replace('Finde die großen Traumfunken','Mmh … meine großen Träume')));}
function talkWilma(){if(!F.talked.wilma2){F.talked.wilma2=1;dialog([['Krämerin Wilma','Ein Zauberlehrling! Kundschaft! Tränke, Schleifsteine für den Zauberstab, Hüte mit Extra-Mut. Alles frisch aus dem Fiebertraum.']],openShop);}else openShop();}
function talkKruste(){
  if(F.cat===0)dialog([['Oma Kruste','Junge! Meine Mietze ist weg. Schwarz wie Ruß, Augen wie Butterblumen.'],['Oma Kruste','Sie läuft immer Richtung Pilzwald und klettert auf die großen Pilze. Bringst du sie mir zurück?']],()=>{F.cat=1;toast('Neue Quest: Mietze ist weg');save();});
  else if(F.cat===1)dialog(say('Oma Kruste','Westlich vom Dorf, am Rand des Pilzwalds. Auf einem Pilz, ich weiß es einfach.'));
  else if(F.cat===2)dialog([['Oma Kruste','Mietze! Du ungezogenes Biest! Danke, Junge. Hier, Gold und zwei Tränke aus meinem Keller. Die sind nur ein bisschen abgelaufen.']],()=>{F.cat=3;player.pots+=2;grant(20,25,'Quest erfüllt: Mietze ist weg');});
  else dialog(say('Oma Kruste','Mietze schläft auf dem Ofen. Sie träumt von Mäusen. Gute Träume, wie es sich gehört.'));}
function catFound(){if(F.cat!==1){dialog(say(N.fen,'Eine schwarze Katze auf einem Pilz. Sie faucht mich an. Sie gehört bestimmt jemandem.'));return;}
  F.cat=2;WORLD.cat.visible=false;beep(1200,.2,'sine');toast('Mietze eingefangen');dialog(say(N.fen,'Komm, Mietze. Oma Kruste wartet. Nein, nicht kratzen. Nicht … au.'));save();}
function talkBodo(){
  if(F.mu===0)dialog([['Brauer Bodo','Mein Pilzbräu macht Helden zäh wie Stiefelleder. Aber mir fehlen Leuchtpilze.'],['Brauer Bodo','Sechs Stück. Die wachsen im Pilzwald und im Giftsumpf, sie leuchten türkis. Bring sie mir, und du kriegst das erste Fass.']],()=>{F.mu=1;toast('Neue Quest: Bodos Pilzbräu');save();});
  else if(F.mu===1&&F.muN<6)dialog(say('Brauer Bodo',`${F.muN} von 6 Pilzen. Das Bräu wartet nicht ewig. Doch, eigentlich schon.`));
  else if(F.mu===1)dialog([['Brauer Bodo','Sechs! Prachtvoll! Trink, Junge. Ja, es blubbert. Nein, das ist normal.'],[N.nar,'Fennick fühlt sich zäher. Ein Herz mehr.']],()=>{F.mu=2;player.maxHp++;player.hp=player.maxHp;grant(25,0,'Quest erfüllt: +1 Herz');});
  else dialog(say('Brauer Bodo','Das nächste Fass braucht noch zehn Jahre. Komm dann wieder.'));}
function talkGerd(){const hint=F.main<2?'Die Sonne auf dem Dach wollte dich sprechen, oder?':!has('forest')?'Im Westen, im Pilzwald, soll ein Wichtel um Hilfe schreien.':!has('sumpf')?'Im Osten brodelt ein Kessel. Die Köchin dort ist gefährlich.':!F.zor?'Aschenmark im Süden. Die Ritter dort haben keine Ehre mehr, nur Rüstung.':'Der Norden. Hinter der Schlucht. Geh.';
  if(F.bo===0)dialog([['Wachmann Gerd','Halt! Ah, nur du. Hör zu: Da draußen wimmelt es von Viechern. Erledige zehn davon, und die Stadtkasse zahlt.'],['Wachmann Gerd',hint]],()=>{F.bo=1;F.boN=0;toast('Neue Quest: Gerds Kopfgeld');save();});
  else if(F.bo===1&&F.boN>=10)dialog(say('Wachmann Gerd','Zehn! Die Stadtkasse ist beeindruckt. Und leerer.'),()=>{F.bo=2;grant(30,50,'Quest erfüllt: Gerds Kopfgeld');});
  else dialog(say('Wachmann Gerd',(F.bo===1?`${F.boN} von 10. `:'')+hint));}
function talkGlibb(){
  if(F.bat===0)dialog([['Angelkobold Glibb','Pssst! Ich angle Blitze. Aber die Fledermäuse fressen mir jeden Köder weg!'],['Angelkobold Glibb','Verscheuch fünf von denen. Dann geb ich dir meine Blitzrune. Macht deinen Zauber spitzer.']],()=>{F.bat=1;F.batN=0;toast('Neue Quest: Flatterplage');save();});
  else if(F.bat===1&&F.batN<5)dialog(say('Angelkobold Glibb',`${F.batN} von 5. Da! Noch eine! Nein, das war ein Blitz.`));
  else if(F.bat===1)dialog(say('Angelkobold Glibb','Ruhe! Herrlich! Hier, die Blitzrune. Dein Zauber trifft jetzt härter.'),()=>{F.bat=2;player.dmg++;grant(30,15,'Quest erfüllt: Zauber +1 Schaden');});
  else dialog(say('Angelkobold Glibb','Gestern hatte ich einen Blitz an der Leine. So groß! Er ist mir entwischt.'));}
function talkKnorz(){
  if(F.kn<2)dialog(say(N.kn,'HIIILFE! Die Kobolde! Sie wollen meinen Hut! Er ist ein Erbstück!'));
  else if(F.kn===2)dialog(say(N.kn,`Die Geisterlaternen! ${3-F.lit.filter(Boolean).length} sind noch dunkel. Schieß hinein oder halt die Hand dran.`));
  else if(!has('forest'))dialog(say(N.kn,'Der Wurzelschrein ist offen! Der Funke liegt drin. Geh du, ich hab Angst vor Schreinen.'));
  else dialog(say(N.kn,'Du bist mein Held. Ich hab ein Lied über dich gedichtet. Es hat nur eine Zeile: Aaaah!'));}
function knorzSaved(){F.kn=2;dialog([[N.kn,'Sind sie weg? Wirklich weg? Oh, du bist mein Held! Ich bin Knorz.'],[N.kn,'Der Traum der Sonne ist in den Wurzelschrein im Westen gefallen. Der öffnet sich nur, wenn die drei Geisterlaternen im Wald brennen.'],[N.kn,'Schieß einfach hinein. Ich würde es selbst machen, aber ich hab Angst vor Licht. Und vor Dunkelheit.']]);grant(20,10);}
function openShrine(){if(F.kn<3){F.kn=3;dialog(say(N.kn,'Die Laternen brennen! Der Wurzelschrein knarzt auf! Ich hab’s gewusst. Na gut, gehofft.'));}WORLD.vineDown=true;spawnMainSpark(-1100,-308,'forest');save();}
/* Große Traumfunken nach dem Laden wieder hinlegen, falls schon freigeschaltet, aber noch nicht aufgehoben */
function respawnSparks(){if(!F)return;if(F.kn>=3&&!has('forest'))spawnMainSpark(-1100,-308,'forest');if(F.sch&&!has('sumpf'))spawnMainSpark(896,75,'sumpf');if(F.zor&&!has('burg'))spawnMainSpark(0,1340,'burg');}
const ORDER=['mond','auge','stern'];let runeSeq=[],runeFails=0;
function talkUmbrath(){
  if(F.br===0)dialog([[N.um,'Ein Lehrling. Mit dem Hut seines Meisters, nehme ich an. Du willst über die Schlucht? Zum Sternenschloss?'],[N.um,'Die Lichtbrücke schläft. Sie erwacht, wenn die drei Runen hier in der rechten Folge berührt werden.'],[N.um,'Hier am Abgrund stehen drei Runensteine: der Mond, das Auge und der Stern. Geh hin und berühre sie (Taste E) in der richtigen Reihenfolge.'],[N.um,'Zuerst das, was nachts wacht. Dann das, was alles sieht. Zuletzt das, was vom Himmel fällt und Wünsche mitnimmt.'],[N.fen,'Also … Mond, Auge, Stern?'],[N.um,'Pfff. Du verdirbst einem jedes Rätsel. Ja.']],()=>{F.br=1;save();toast('Berühre die Runensteine: Mond, dann Auge, dann Stern');});
  else if(F.br===1)dialog([[N.um,'Die drei Runensteine stehen gleich hier am Abgrund. Berühre sie mit E in dieser Reihenfolge: zuerst den Mond, dann das Auge, zuletzt den Stern.'],[N.um,'Dann erwacht die Lichtbrücke, und du kommst über die Schlucht nach Norden.']]);
  else dialog(say(N.um,'Die Brücke trägt dich. Aber pass auf die Fledermäuse auf. Und auf die Sonne, wenn sie aufwacht.'));}
function rune(s){if(F.br===0){F.br=1;save();toast('Reihenfolge: Mond, dann Auge, dann Stern');dialog(say(N.fen,'Ein Runenstein. In den anderen sind ein Mond, ein Auge und ein Stern geritzt. Umbrath, der alte Zauberer hier am Abgrund, meint: zuerst der Mond, dann das Auge, dann der Stern.'));return;}if(F.br>=2||runeSeq.includes(s))return;const r=WORLD.runes[s];
  if(ORDER[runeSeq.length]===s){runeSeq.push(s);r.mat.emissive.setHex(0x30a0ff);r.gl.visible=true;beep(600+runeSeq.length*200,.3,'sine',.07);
    if(runeSeq.length===3){F.br=2;WORLD.rise=0;flash('#5ff3ff',.5);toast('Die Lichtbrücke erwacht');for(let k=0;k<5;k++){const t=bridge[3+k*2];if(t){const b=batE(t.x+R(-3,3),4,t.z);b.noRespawn=1;}}grant(40,0);
      dialog(say(N.um,'Sieh an. Die Brücke steht. Jetzt lauf, bevor sie es sich anders überlegt.'));}}
  else{runeFails++;runeSeq=[];for(const k in WORLD.runes){WORLD.runes[k].mat.emissive.setHex(0);WORLD.runes[k].gl.visible=false;}flash('#ff2040',.4);toast('Falsch! Die Runen erlöschen. Richtig ist: Mond, dann Auge, dann Stern');beep(110,.4,'square',.06);
    batE(player.pos.x+3,player.pos.y+4,player.pos.z-4);batE(player.pos.x-3,player.pos.y+4,player.pos.z-4);}}
function talkMorwen(){
  if(!F.mo&&F.keys<2)dialog([[N.mo,'Ein Kind? Hier? Hör zu. Ich bin Sir Morwen. Ich war Zorgrimms Ritter, bis ich mich weigerte, die Sonne zu bestehlen.'],[N.mo,'Die zwei Hauptleute mit dem roten Federbusch tragen die Schlüssel zum Fallgitter. Einer passt auch zu meinem Käfig.'],[N.mo,'Sie holen weit aus, bevor sie zuschlagen. Ihr Visier glüht dann auf. Weich in dem Moment zurück.']]);
  else if(!F.mo)dialog([[N.mo,'Frei! Nach sieben Jahren! Nimm meinen Segen.'],[N.nar,'Fennicks Herzen sind wieder voll.'],[N.mo,'Eine Bitte noch: Mein Schwert steckt in einem Grab im Osten von hier. Zorgrimm hat es dort verscharrt. Bringst du es mir?'],[N.mo,'Und im Thronhof: Zorgrimm reißt das Maul auf, bevor er neu Feuer holt. Nur dann ist er verwundbar.']],()=>{F.mo=1;F.sw=1;WORLD.freeBars=true;player.hp=player.maxHp;grant(30,0,'Neue Quest: Morwens Schwert');});
  else if(F.sw===1&&F.swGot)dialog([[N.mo,'Mein Schwert! Es hat sieben Jahre in der Erde gewartet und ist nicht einmal rostig. Wie ich.'],[N.nar,'Morwen schlägt Fennick zum Ehrenritter. Ein Herz mehr.']],()=>{F.sw=2;player.maxHp++;player.hp=player.maxHp;grant(40,30,'Quest erfüllt: +1 Herz');});
  else dialog(say(N.mo,F.zor?'Zorgrimm ist gefallen. Ich hätte nie gedacht, dass ich das erlebe.':'Der Thronhof liegt hinter dem Fallgitter im Süden. Mögen deine Zauber spitz sein.'));}
function openGate(){if(F.gate)return;if(F.keys<2){dialog(say(N.fen,`Zwei Schlösser. Ich habe ${F.keys} Schlüssel. Die Hauptleute mit dem roten Federbusch tragen sie.`));return;}
  F.gate=1;blockers=blockers.filter(b=>b!==WORLD.gateB);WORLD.gateUp=true;beep(150,.6,'sawtooth',.06);toast('Das Fallgitter hebt sich');save();}
function finale(){if(F.end)return;if(!F.zor){dialog(say(N.fen,'Der Lichtkreis schläft. Die Sonne schläft auch noch. Erst brauche ich alle ihre Träume.'));return;}
  const miss=['forest','sumpf','burg'].filter(t=>!has(t));if(miss.length){dialog(say(N.fen,'Mir fehlen noch Funken: '+miss.map(t=>TAGN[t]).join(', ')+'.'));return;}
  dialog([[N.fen,'Herr Sonne! Hier! Ich hab sie alle! Jeden einzelnen!'],[N.nar,'Fennick hebt die Hände. Die Traumfunken steigen auf wie ein Schwarm goldener Bienen und fliegen in das rote Gesicht.'],[N.sol,'… … oh. Warmes Brot. Morgentau. Ein schiefes Haus. Ein kleiner Zauberer mit viel zu großem Hut …'],[N.sol,'Ich glaube, ich bin jetzt richtig wach. Und gar nicht mehr wütend. Danke, Fennick Sternenhut.']],()=>{
    F.end=1;F.main=4;spawnSkySun('happy');if(WORLD.sun)setSunMood(WORLD.sun,'happy');flash('#ffd080',.9);beep(523,.4,'sine',.08);setTimeout(()=>beep(659,.4,'sine',.08),180);setTimeout(()=>beep(784,.7,'sine',.08),360);
    grant(100,100);setTimeout(()=>{state='menu';$('end').hidden=false;},3500);});}

/* ---------- Neue Stadtfiguren ---------- */
function talkPips(){const n='Postbote Pips';
  if(F.pp===0)dialog([[n,'Katastrophe! Ein Windstoß hat meine Posttasche geleert. Fünf Briefe liegen jetzt irgendwo in der Stadt.'],[n,'Einer bei der Kathedrale, einer bei der Arena, einer im Stadtpark, einer am Kornmarkt und einer bei der Sternenakademie. Die Stadt ist einfach zu groß geworden!']],()=>{F.pp=1;toast('Neue Quest: Post für Butterbühl');save();});
  else if(F.pp===1&&F.ppN<5)dialog(say(n,`${F.ppN} von 5 Briefen. Einer ist ein Liebesbrief. Ich verrate nicht, an wen.`));
  else if(F.pp===1)dialog([[n,'Alle fünf! Du bist schneller als jede Brieftaube.'],[N.nar,'Pips drückt Fennick einen Beutel Gold und einen Heiltrank in die Hand.']],()=>{F.pp=2;player.pots++;grant(35,45,'Quest erfüllt: Post für Butterbühl');});
  else dialog(say(n,'Heute nur Rechnungen. Die verliere ich absichtlich.'));}
function talkVega(){const n='Astronomin Vega';
  if(F.st===0)dialog([[n,'Pssst, Lehrling. Als Zorgrimm die Träume der Sonne zerriss, fielen auch vier Sterne vom Himmel. In die vier Ecken der Welt.'],[n,'Man sieht ihre Lichtsäulen von weit her. Einer liegt auf dem Gipfel der Frostzacken, jenseits der Leuchtschlucht im Nordwesten. Ein zweiter ebenfalls hinter der Schlucht, ganz im Nordosten. Die anderen im fernen Südosten und Südwesten.'],[n,'Bring mir die Splitter, und ich fasse sie dir in etwas Schönes.']],()=>{F.st=1;toast('Neue Quest: Sternsplitter');save();});
  else if(F.st===1&&F.stN<4)dialog(say(n,`${F.stN} von 4 Splittern. Tipp: Ruthilde am Kornmarkt verkauft Reisebesen. Die Welt ist groß.`));
  else if(F.st===1)dialog([[n,'Alle vier! Sie summen. Hörst du das? Nein? Egal.'],[N.nar,'Vega fasst die Splitter in ein Amulett und legt es Fennick in die Hand.']],()=>{F.st=2;addItem({id:RPG.uid++,slot:'amu',r:3,name:'Amulett der vier Sterne',st:{mp:10,krit:12,regen:40,dmg:2},lvl:4,val:350});grant(80,60,'Quest erfüllt: Sternsplitter');});
  else dialog(say(n,'Heute Nacht zähle ich die Sterne. Es sind wieder alle da.'));}
const BROOM_P=2500;/* Preis des Reisebesens */
function talkRuthilde(){const n='Besenmacherin Ruthilde';
  if(player.up.broom){dialog(say(n,'Flieg nicht zu tief über Aschenmark, sonst riecht der Besen ewig nach Rauch.'));return;}
  if(player.gold>=BROOM_P)dialog([[n,'Die Welt ist riesig geworden, Kind. Zu Fuß bist du alt, bevor du ankommst.'],[n,`Ein Reisebesen, frisch gebunden, für ${BROOM_P} Gold. Mit B steigst du auf und wieder ab. Abgemacht!`]],()=>{player.gold-=BROOM_P;player.up.broom=1;beep(1000,.2,'triangle');toast('Reisebesen gekauft: B zum Fliegen');updHUD();save();});
  else dialog([[n,`Ein Reisebesen kostet ${BROOM_P} Gold. Du hast ${player.gold}. Komm wieder, wenn dein Beutel klimpert.`]]);}
function talkBrakus(){const n='Arenameister Brakus';
  if(arenaRun){dialog(say(n,'Kämpf, Lehrling! Die Menge will Funken sehen!'));return;}
  dialog([[n,F.arena?`Runde ${F.arena+1}? Die Gegner werden härter. Drei Wellen. Wer die Arena verlässt, verliert.`:'Willkommen in der Arena der Träume! Drei Wellen Gegner, Gold und Beute für den Sieger. Wer die Arena verlässt, hat verloren.'],[n,'Bereit? Dann rein mit dir, in die Mitte des Sandes!']],()=>startArena());}
let arenaRun=null;
function startArena(){if(arenaRun)return;arenaRun={wave:0,alive:0,lvl:F.arena+1,list:[],wait:1};toast(`Runde ${arenaRun.lvl}: Geh in die Mitte der Arena`);}
function nextWave(){const a=arenaRun,A=WORLD.arena;if(!a||!A)return;a.wave++;if(a.wave>3){arenaEnd(true);return;}
  toast(`Welle ${a.wave}/3`);beep(330,.3,'square',.06);const n=2+a.wave*2+Math.min(6,a.lvl-1);
  for(let i=0;i<n;i++){const an=i/n*TAU,x=A.x+Math.sin(an)*17,z=A.z+Math.cos(an)*17;let e;
    if(a.wave===1)e=goblinE(x,z,['glut','gruen','frost'][i%3]);else if(a.wave===2)e=i%2?batE(x,H(x,z)+5,z):goblinE(x,z,'glut');else e=knightE(x,z,i===0);
    rpgEnemy(e);e.hp=e.max=Math.round(e.hp*(1+.35*(a.lvl-1)));e.noRespawn=1;a.alive++;a.list.push(e);e.onDie=()=>{if(arenaRun===a)a.alive--;};}}
function arenaEnd(win){const a=arenaRun;arenaRun=null;if(!a)return;for(const e of a.list)if(e.hp>0){e.hp=0;world.remove(e.g);}
  if(win){F.arena=Math.max(F.arena,a.lvl);const A=WORLD.arena;dropItem(makeItem(Math.min(5,1+a.lvl),Math.min(3,1+Math.floor(a.lvl/2))),A.x,A.z);flash('#ffd080',.5);grant(30+a.lvl*15,40+a.lvl*25,`Arena-Runde ${a.lvl} gewonnen!`);}
  else toast('Du hast die Arena verlassen. Runde verloren.');}
function arenaTick(){const A=WORLD.arena,a=arenaRun;if(!a||!A)return;const d=Math.hypot(player.pos.x-A.x,player.pos.z-A.z);
  if(a.wait){if(d<16){a.wait=0;nextWave();}else if(d>A.r+60){arenaRun=null;}return;}
  if(d>A.r+10){arenaEnd(false);return;}
  if(a.alive<=0&&!a.pend){a.pend=1;setTimeout(()=>{if(arenaRun===a){a.pend=0;nextWave();}},1800);}}

/* ---------- Händlerin ---------- */
const SHOP=[{id:'pot',n:'Heiltrank',d:'Füllt 3 Herzen. Taste H.',p:()=>12,ok:()=>true,buy:()=>player.pots++},
 {id:'sharp',n:'Zauberstab schleifen',d:'Dein Zauber macht +1 Schaden.',p:()=>50+player.up.sharp*50,ok:()=>player.up.sharp<2,buy:()=>{player.up.sharp++;player.dmg++;}},
 {id:'hat',n:'Hut mit Extra-Mut',d:'Ein Herz mehr. Passt angeblich jedem.',p:()=>80,ok:()=>!player.up.hat,buy:()=>{player.up.hat=1;player.maxHp++;player.hp++;}}];
function openShop(){state='menu';$('shopP').querySelector('h2').textContent='Wilmas Wunderkram';$('shopX').textContent='Tschüss, Wilma';renderShop();$('shopP').hidden=false;}
function renderShop(){$('shopL').innerHTML=`<p style="margin:0 0 6px">Dein Gold: <b style="color:var(--gold)">${player.gold}</b></p>`+SHOP.map(s=>`<div class="shop"><div><b>${s.n}</b><p>${s.d}</p></div><button class="btn" data-id="${s.id}" ${!s.ok()||player.gold<s.p()?'disabled':''}>${s.ok()?s.p()+' Gold':'Ausverkauft'}</button></div>`).join('');
  $('shopL').querySelectorAll('button').forEach(b=>b.onclick=()=>{const s=SHOP.find(x=>x.id===b.dataset.id);if(player.gold>=s.p()&&s.ok()){player.gold-=s.p();s.buy();beep(1000,.12,'triangle');updHUD();save();renderShop();}});}
$('shopX').onclick=()=>{$('shopP').hidden=true;state='play';};
function toggleLog(){if(state==='menu'&&!$('logP').hidden){$('logP').hidden=true;state='play';return;}if(state!=='play')return;state='menu';
  renderLog();$('logP').hidden=false;}
function renderLog(){const tq=trackedQ(),qs=questList();
  $('logL').innerHTML=`<p class="qhint">${tq?`Du verfolgst: <b>${tq.t}</b>. Nur deren Ziele erscheinen auf Karte und Minikarte.`:'Du verfolgst alle Quests. Wähle eine aus, damit nur ihre Ziele auf der Karte erscheinen.'}</p>`+
    qs.map((q,i)=>`<div class="q ${q.done?'done':''}${tq&&tq.t===q.t?' trk':''}"><h3>${tq&&tq.t===q.t?'◎ ':''}${q.t}<span class="tag">${q.tag}</span></h3><p>${q.done?'Erledigt.':q.d}</p>${q.done?'':`<button class="btn qtb" type="button" data-i="${i}">${tq&&tq.t===q.t?'Nicht mehr verfolgen':'Verfolgen'}</button>`}</div>`).join('')+
    `<p style="font-size:13px;opacity:.75;margin-top:10px">Stufe ${player.lv} · Zauberschaden ${player.dmg} · ${player.maxHp} Herzen · Erkundet: ${Object.keys(seen).length}/${REG.length} Regionen</p>`;
  $('logL').querySelectorAll('.qtb').forEach(b=>b.onclick=()=>{const q=qs[+b.dataset.i];F.trk=F.trk===q.t?null:q.t;beep(880,.1,'triangle');feed(F.trk?`Verfolge: ${q.t}`:'Verfolge alle Quests','#ffd23a');save();updHUD();drawMap();renderLog();});}
function trackedQ(){if(!F||!F.trk)return null;const q=questList().find(q=>q.t===F.trk);if(!q||q.done){F.trk=null;return null;}return q;}
$('logX').onclick=()=>toggleLog();
const seen={};

/* ---------- Spielstand ---------- */
const SKEY='sonnenfluch-ow-v1';
function save(){try{localStorage.setItem(SKEY,JSON.stringify({v:2,F,seen,rpg:rpgSave(),p:{cls:player.cls,sk:player.skins,lv:player.lv,xp:player.xp,gold:player.gold,pots:player.pots,maxHp:player.maxHp,dmg:player.dmg,hp:player.hp,up:player.up,x:player.pos.x,z:player.pos.z}}));localStorage.setItem('sf-ts',String(Date.now()));}catch(e){}accQueue();}

/* ---------- Konten: Firebase Authentication (REST, kein SDK) + Spielstand in der Realtime Database ----------
   Einrichten: FB_KEY = Web-API-Schlüssel (Firebase-Konsole → Projekteinstellungen → Allgemein),
   unter Authentication die Anmeldemethode „E-Mail/Passwort“ aktivieren, Datenbankregeln siehe README. */
const FB_KEY='AIzaSyCsuP08ryh6ubw8pjdg8bFLkkfuqPz7k5g';
const ACC={u:null,tok:null,exp:0,ref:null,name:'',busy:false,pend:false,lastUp:0,timer:0};
const ACC_DOMAIN='spieler.sonnenfratze.example';
function accMail(n){n=String(n||'').trim();if(n.includes('@'))return n.toLowerCase();
  const s=n.toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/[^a-z0-9._-]/g,'');return s?s+'@'+ACC_DOMAIN:'';}
const accShown=n=>String(n||'').includes('@')?String(n).split('@')[0]:String(n||'');
const ACC_ERR={EMAIL_EXISTS:'Diesen Namen gibt es schon. Melde dich an oder nimm einen anderen.',EMAIL_NOT_FOUND:'Name oder Passwort stimmt nicht.',INVALID_PASSWORD:'Name oder Passwort stimmt nicht.',
  INVALID_LOGIN_CREDENTIALS:'Name oder Passwort stimmt nicht.',INVALID_EMAIL:'Bitte einen Namen aus Buchstaben und Zahlen oder eine gültige E-Mail eingeben.',MISSING_PASSWORD:'Bitte ein Passwort eingeben.',
  WEAK_PASSWORD:'Das Passwort braucht mindestens 6 Zeichen.',TOO_MANY_ATTEMPTS_TRY_LATER:'Zu viele Versuche. Bitte warte kurz.',OPERATION_NOT_ALLOWED:'Konten sind in Firebase noch nicht freigeschaltet (E-Mail/Passwort aktivieren).',
  USER_DISABLED:'Dieses Konto ist gesperrt.',API_KEY_INVALID:'Der Firebase-Schlüssel im Spiel ist ungültig.'};
const accErr=e=>{const m=String(e&&e.message||e);if(/API key not valid/i.test(m))return ACC_ERR.API_KEY_INVALID;const k=Object.keys(ACC_ERR).find(k=>m.startsWith(k));return k?ACC_ERR[k]:'Das hat nicht geklappt ('+m.slice(0,60)+'). Bist du online?';};
async function accPost(url,body,form){const r=await fetch(url,{method:'POST',headers:{'Content-Type':form?'application/x-www-form-urlencoded':'application/json'},body:form?body:JSON.stringify(body)});
  const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error((d.error&&d.error.message)||('HTTP '+r.status));return d;}
function accSet(d,name){ACC.u=d.localId||d.user_id||ACC.u;ACC.tok=d.idToken||d.id_token;ACC.ref=d.refreshToken||d.refresh_token||ACC.ref;ACC.exp=Date.now()+((+(d.expiresIn||d.expires_in)||3600)-120)*1000;
  if(name)ACC.name=name;try{localStorage.setItem('sf-acc',JSON.stringify({ref:ACC.ref,name:ACC.name,u:ACC.u}));}catch(e){}}
async function accToken(){if(!ACC.ref)throw new Error('nicht angemeldet');if(ACC.tok&&Date.now()<ACC.exp)return ACC.tok;
  try{accSet(await accPost('https://securetoken.googleapis.com/v1/token?key='+FB_KEY,'grant_type=refresh_token&refresh_token='+encodeURIComponent(ACC.ref),true));}
  catch(e){if(/TOKEN_EXPIRED|INVALID_REFRESH_TOKEN|USER_NOT_FOUND|USER_DISABLED/.test(e.message))accLogout(true);throw e;}return ACC.tok;}
const accUrl=t=>FB_URL.replace(/\/+$/,'')+'/sonne/konten/'+ACC.u+'/save.json?auth='+encodeURIComponent(t);
async function accDownload(){const r=await fetch(accUrl(await accToken()));if(!r.ok)throw new Error('Laden fehlgeschlagen ('+r.status+')');return r.json();}
async function accUpload(){if(!ACC.u)return;if(ACC.busy){ACC.pend=true;return;}const raw=localStorage.getItem(SKEY);if(!raw)return;ACC.busy=true;ACC.pend=false;
  try{const r=await fetch(accUrl(await accToken()),{method:'PUT',body:JSON.stringify({ts:+localStorage.getItem('sf-ts')||Date.now(),data:raw,name:ACC.name})});
    if(!r.ok)throw new Error(r.status);ACC.lastUp=Date.now();localStorage.setItem('sf-owner',ACC.u);accStatus();}
  catch(e){accStatus('Online-Speichern gerade nicht möglich, wird wiederholt');ACC.pend=true;}
  ACC.busy=false;if(ACC.pend)setTimeout(accUpload,15000);}
function accQueue(){if(!ACC.u||ACC.timer)return;const wait=Math.max(0,20000-(Date.now()-ACC.lastUp));ACC.timer=setTimeout(()=>{ACC.timer=0;accUpload();},wait);}
/* Nach dem Anmelden abgleichen. Neues Gerät: der Online-Stand gewinnt. Gleiches Konto auf diesem Gerät: der neuere Stand gewinnt. */
async function accSync(fresh){const c=await accDownload(),hasLocal=!!loadSave(),lt=+localStorage.getItem('sf-ts')||0,mine=localStorage.getItem('sf-owner')===ACC.u;
  if(c&&c.data&&(fresh?!mine||(+c.ts||0)>=lt:(+c.ts||0)>lt)){localStorage.setItem(SKEY,c.data);localStorage.setItem('sf-ts',String(c.ts||Date.now()));localStorage.setItem('sf-owner',ACC.u);$('contBtn').hidden=!loadSave();return'cloud';}
  if(hasLocal){await accUpload();return'local';}return'none';}
function accStatus(warn){const bar=$('accBar');if(!bar)return;bar.hidden=!FB_KEY||!FB_URL;
  if(ACC.u){$('accTxt').textContent=warn||`Angemeldet als ${accShown(ACC.name)} · Spielstand wird online gespeichert`;$('accBtn').hidden=true;$('accOut').hidden=false;}
  else{$('accTxt').textContent='Nicht angemeldet · Spielstand nur auf diesem Gerät';$('accBtn').hidden=false;$('accOut').hidden=true;}}
function accLogout(silent){if(ACC.u&&!silent)accUpload();ACC.u=ACC.tok=ACC.ref=null;ACC.name='';try{localStorage.removeItem('sf-acc');}catch(e){}accStatus();if(!silent)toast('Abgemeldet. Dein Spielstand bleibt online in deinem Konto.');}
async function accDo(kind){const name=$('accName').value.trim(),pw=$('accPw').value,mail=accMail(name),msg=$('accMsg');
  if(!mail){msg.textContent=ACC_ERR.INVALID_EMAIL;return;}if(pw.length<6){msg.textContent=ACC_ERR.WEAK_PASSWORD;return;}
  msg.style.color='#c8e8ff';msg.textContent=kind==='signUp'?'Konto wird erstellt …':'Anmelden …';$('accIn').disabled=$('accNew').disabled=true;
  try{accSet(await accPost(`https://identitytoolkit.googleapis.com/v1/accounts:${kind==='signUp'?'signUp':'signInWithPassword'}?key=${FB_KEY}`,{email:mail,password:pw,returnSecureToken:true}),name);
    const how=await accSync(true);if(!customName())setCustomName(accShown(name));accStatus();$('accP').hidden=true;$('accPw').value='';
    toast(how==='cloud'?'Angemeldet. Dein Online-Spielstand ist geladen: „Weiterspielen“':kind==='signUp'?'Konto erstellt. Dein Spielstand wird ab jetzt online gespeichert':'Angemeldet');}
  catch(e){msg.style.color='#ffb0a0';msg.textContent=accErr(e);}
  $('accIn').disabled=$('accNew').disabled=false;}
async function accReset(){const name=$('accName').value.trim(),msg=$('accMsg');if(!name.includes('@')){msg.textContent='Zurücksetzen geht nur bei Konten mit echter E-Mail-Adresse. Trag sie oben ein.';return;}
  try{await accPost('https://identitytoolkit.googleapis.com/v1/accounts:sendOobCode?key='+FB_KEY,{requestType:'PASSWORD_RESET',email:name.toLowerCase()});msg.style.color='#c8e8ff';msg.textContent='Wir haben dir eine E-Mail zum Zurücksetzen geschickt.';}
  catch(e){msg.style.color='#ffb0a0';msg.textContent=accErr(e);}}
$('accBtn').onclick=()=>{$('accMsg').textContent='';$('accP').hidden=false;setTimeout(()=>$('accName').focus(),50);};
$('accX').onclick=()=>{$('accP').hidden=true;};$('accOut').onclick=()=>accLogout(false);
$('accF').onsubmit=e=>{e.preventDefault();accDo('signIn');};$('accNew').onclick=()=>accDo('signUp');$('accReset').onclick=accReset;
['accName','accPw'].forEach(id=>$(id).addEventListener('keydown',e=>e.stopPropagation()));
addEventListener('pagehide',()=>{if(!ACC.u||!ACC.tok||Date.now()>ACC.exp)return;const raw=localStorage.getItem(SKEY);if(!raw)return;
  try{fetch(accUrl(ACC.tok),{method:'PUT',keepalive:true,body:JSON.stringify({ts:+localStorage.getItem('sf-ts')||Date.now(),data:raw,name:ACC.name})});}catch(e){}});
/* Beim Start: gespeicherte Anmeldung wiederherstellen und den Online-Stand holen */
addEventListener('load',()=>setTimeout(()=>{let s=null;try{s=JSON.parse(localStorage.getItem('sf-acc')||'null');}catch(e){}if(s&&s.ref&&FB_KEY){ACC.ref=s.ref;ACC.u=s.u;ACC.name=s.name||'';accStatus('Anmelden …');
  accToken().then(()=>accSync(false)).then(()=>accStatus()).catch(()=>accStatus(ACC.u?'Offline · wird online gespeichert, sobald wieder Verbindung besteht':''));}else accStatus();},0));/* erst nach allen Skripten: FB_URL steht in 08-online */
function loadSave(){try{const s=JSON.parse(localStorage.getItem(SKEY));return s&&s.F?s:null;}catch(e){return null;}}

/* ---------- Sammelobjekte ---------- */
function chestAt(x,z){const y=H(x,z);if(!isFinite(y))return;const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=R(0,TAU);world.add(g);
  P(G.box,M('chest',()=>lam({color:0x7a4a20})),g,0,.5,0,1.4,1,.9);P(G.box,M('goldk',()=>lam({map:T.gold(1),emissive:0x604000})),g,0,1.05,0,1.45,.12,.95);const e={opened:false};props.push({x,z,r:.8});
  inter.push({obj:g,r:2.5,label:'Truhe öffnen',fn:()=>{e.opened=true;P(G.box,M('chest',()=>0),g,0,1.3,-.4,1.4,.1,.9).rotation.x=-1.2;const gold=10+(Math.random()*25|0);if(Math.random()<.35){player.pots++;feed('+1 Heiltrank','#ff7ab0');}
    if(Math.random()<.25)dropItem(makeItem(regionTier(x,z)),x,z);grant(5,gold);beep(900,.2,'triangle');},once:()=>e.opened});}
/* der vierte Splitter liegt vor dem Wachberg (Kapitel 6), nicht mehr in dessen Felsen */const STARS=[[-1000,-1230],[1250,-1200],[1220,1190],[-1130,1240]];
function buildExtras(){
  const MP=[[-700,-50],[-950,-200],[-875,-375],[-650,-250],[-1050,-100],[800,200],[1000,150],[850,-100],[-760,-330],[980,260]];
  MP.forEach(([x,z],i)=>{if(F.muGot.includes(i))return;const g=new THREE.Group();g.position.set(x,H(x,z),z);world.add(g);P(G.cyl,M('stem',()=>lam({color:0xc8b898})),g,0,.3,0,.12,.6,.12);
    P(G.cap,basic(0x5ff3ff),g,0,.6,0,.4,.3,.4);const gl=glow(0x5ff3ff,1.6);gl.position.y=.7;g.add(gl);pickups.push({g,kind:'mush',id:i,still:1});});
  (WORLD.letterSpots||[]).forEach(([x,z],i)=>{if(F.ppGot.includes(i))return;const g=new THREE.Group();g.position.set(x,H(x,z)+1,z);world.add(g);
    P(G.box,M('letter',()=>lam({color:0xf8f0d8,emissive:0x302818})),g,0,0,0,.8,.06,.55);P(G.box,basic(0xc82020),g,0,.04,0,.18,.05,.18);g.add(glow(0xfff0c0,2.2));pickups.push({g,kind:'letter',id:i});});
  STARS.forEach(([x,z],i)=>{if(F.stGot.includes(i))return;const g=new THREE.Group();g.position.set(x,H(x,z)+1.8,z);world.add(g);P(G.oct,basic(0xbaf4ff),g,0,0,0,.7,1.1,.7);g.add(glow(0x9ae0ff,5));
    P(G.cyl,new THREE.MeshBasicMaterial({color:0x9ae0ff,transparent:true,opacity:.28,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}),g,0,60,0,.9,120,.9);pickups.push({g,kind:'star',id:i});});
  if(F.vs<4)[[80,-100],[-100,-42],[120,60],[-42,120]].slice(F.vs).forEach(([x,z])=>{const e=sootE(x,z);e.villageSoot=1;e.noRespawn=1;e.xp=4;e.onDie=()=>{const p=e.g.position;const g=new THREE.Group();g.position.set(p.x,H(p.x,p.z)+1.4,p.z);world.add(g);P(G.oct,basic(0xffe27a),g,0,0,0,.45);g.add(glow(0xffaa33,2.8));pickups.push({g,kind:'vspark'});};});
  for(let i=0;i<80;i++){const x=R(-1350,1350),z=R(-1350,1350);if(!isFinite(H(x,z))||Math.hypot(x,z)<300||isWater(x,z)||(z>1190&&Math.abs(x)<270))continue;chestAt(x,z);}}

