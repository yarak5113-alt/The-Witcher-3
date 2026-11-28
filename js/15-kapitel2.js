/* Der Fluch der Sonnenfratze — 15-kapitel2.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===================== KAPITEL 2: DIE LANGE NACHT ===================== */
/* Nach dem Erwachen der Sonne: Fennicks verschollener Meister Orlo, drei Schattensiegel mit Wächtern,
   Sir Morwens Erinnerung, die Schattengruft und Orlos Rückkehr. Dazu acht Tagebuchseiten in der Welt. */
{const _ff=freshFlags;freshFlags=function(){return Object.assign(_ff(),{c2:0,sg:[0,0,0],pg:[]});};F=freshFlags();}
const N2={or:'Meister Orlo',st:'Stimme im Dunkeln',va:'Nachtfürst Varkhul'};
const SEALS=[
 {n:'Eisgolem Hrimgar',reg:'Frostzacken',x:-1130,z:-1120,kind:'golem',hp:2600,s:1.25,
  vis:[[N2.st,'… Fennick? Nein. Ich träume schon wieder. Hier unten träumt man viel, und nichts davon ist warm.'],[N.nar,'Das Siegel im Eis zerspringt. Für einen Herzschlag riecht die Luft nach Pfeifentabak, wie früher in der Werkstatt.']]},
 {n:'Schattenhexe Morra',reg:'Pilzwald',x:-1010,z:-80,kind:'ghost',hp:1500,s:1.6,
  vis:[[N2.st,'… Der Hut. Trägst du ihn noch? Gut. Er schützt vor Schatten. Ein bisschen. Hauptsächlich vor Regen.'],[N.nar,'Die Pilze ringsum leuchten heller, als hätten sie die ganze Zeit den Atem angehalten.']]},
 {n:'Knochenkönig Grausud',reg:'Giftsumpf',x:1080,z:-40,kind:'skel',hp:2100,s:1.8,
  vis:[[N2.st,'… Varkhul frisst Träume, so wie Bodo Bier trinkt. Gierig und ohne Manieren. Bring ihm keine mit.'],[N.nar,'Der Sumpf blubbert erleichtert. Irgendwo quakt ein Frosch, zum ersten Mal seit Jahren.']]}];
const PAGES=[
 {x:8,z:-150,t:'Der Hut',b:'Heute habe ich Fennick meinen alten Sternenhut geschenkt. Er rutscht ihm bis über die Nase. Er wird hineinwachsen. Ich hoffe, ich bin dann noch da, um es zu sehen.'},
 {x:-912,z:-212,t:'Flüstern im Wald',b:'Der Wurzelschrein flüstert nachts. Knorz sagt, er hat Angst vor Licht und vor Dunkelheit. Langsam glaube ich, er ist der Klügste von uns allen.'},
 {x:60,z:-735,t:'Umbrath',b:'Umbrath behauptet, die Lichtbrücke trägt nur, wer Rätsel liebt. Ich habe die Runen mit Kreide nummeriert. Er hat drei Tage nicht mit mir geredet. Herrlich ruhige Tage.'},
 {x:14,z:-1268,t:'Ein Schatten am Mond',b:'Vom Sternenschloss aus sah ich es deutlich: Ein Schatten wandert über den Mond und frisst Sterne. Nicht viele. Einen pro Nacht. Wie ein Feinschmecker.'},
 {x:880,z:110,t:'Das zweite Herz',b:'Drei Siegel binden die Schattengruft an unsere Welt. Eines liegt hier im Sumpf. Ich spüre es pochen wie ein zweites Herz. Ein sehr schlecht gelauntes Herz.'},
 {x:280,z:1045,t:'Zorgrimm hört zu',b:'Zorgrimm hört zu, wenn die Nacht flüstert. Ich habe ihn gewarnt. Er hat gelacht. Nur einer seiner Ritter hat nicht gelacht. Morwen hieß er, glaube ich.'},
 {x:-835,z:-1075,t:'Das dritte Siegel',b:'Das Siegel im Eis lässt sich nicht brechen, nicht von mir. Ich bin alt geworden. Der Golem, der es bewacht, leider nicht.'},
 {x:1104,z:1104,t:'Vor der Gruft',b:'Ich gehe hinein. Wer das hier findet: Varkhul nährt sich von gestohlenen Träumen. Ohne seine Siegel ist er nur ein Schatten in einer zu großen Rüstung. Fennick, falls du das bist: Zieh den Hut tiefer. Und hab keine Angst.'}];
const C2SEAL=()=>SEALS.map((s,i)=>s.reg+(F.sg[i]?' ✓':' ✗')).join(' · ');
function c2Obj(){switch(F.c2){
  case 1:return'Frag Meister Umbrath an der Leuchtschlucht nach dem Mann mit deinem Hut.';
  case 2:return'Brich die drei Schattensiegel und besiege ihre Wächter: '+C2SEAL();
  case 3:return'Sprich mit Sir Morwen in Aschenmark über die Nacht, in der Orlo verschwand.';
  case 4:return player.lv<20?`Werde stark genug, um Varkhuls Schatten vor der Schattengruft im Südosten zu stellen (Stufe ${player.lv}/20). Gegner in Aschenmark und den Frostzacken bringen am meisten Erfahrung.`:'Geh zur Schattengruft im Südosten. Vor dem Tor hält Varkhuls Schatten Meister Orlo gefangen.';
  case 5:return'Triff Meister Orlo am Brunnen von Butterbühl.';}return'Orlo ist wieder zu Hause.';}
/* ---------- Welt: Siegel, Wächter, Tagebuchseiten, Orlo ---------- */
function buildStory(){WORLD.seals=[];
  SEALS.forEach((s,i)=>{const y=H(s.x,s.z);if(!isFinite(y))return;try{reserve(s.x,s.z,16);}catch(e){}
    const g=new THREE.Group();g.position.set(s.x,y,s.z);world.add(g);const fb=new THREE.Group();g.add(fb);
    P(G.box,M('sealSt',()=>lam({map:T.dark(1,3),color:0x9a90b0})),fb,0,3.5,0,1.8,7,1.8);P(G.box,M('sealBase',()=>lam({map:T.stone(2,1)})),fb,0,.4,0,4.5,.8,4.5);
    const cr=P(G.oct,M('sealCr',()=>lam({color:0xd8a0ff,emissive:0x7020c0})),g,0,9.9,0,1,1.6,1);const gl=glow(0xb050ff,6);gl.position.y=9.9;g.add(gl);
    withMdl('siegel',m=>{if(!g.parent)return;fb.visible=false;g.add(m.clone(true));});props.push({x:s.x,z:s.z,r:2.6});
    const S={g,cr,gl,i,broken:!!F.sg[i]};WORLD.seals.push(S);if(S.broken){cr.visible=gl.visible=false;return;}
    const ex=s.x+6,ez=s.z+6,o={name:s.n,hp:s.hp,xp:900,gold:260,lootTier:8,dmg:2};
    const e=s.kind==='golem'?golemE(ex,ez,o):s.kind==='ghost'?ghostE(ex,ez,Object.assign(o,{speed:6.5})):skelE(ex,ez,Object.assign(o,{speed:5}));
    e.g.scale.setScalar(s.s);e.bs=s.s;e.r*=s.s;e.hitY*=s.s;e.elite=1;e.mini=s.n;
    const lab=newSprite(0,7,1.75);setSpriteTex(lab,textTex(s.n,320,80,'bold 30px Georgia','#d8a0ff'));world.add(lab);
    e.onDie=()=>{world.remove(lab);breakSeal(i,e);};(WORLD.minis=WORLD.minis||[]).push({e,lab,i:-1});});
  PAGES.forEach((p,i)=>{if(F.pg.includes(i))return;const y=H(p.x,p.z);if(!isFinite(y))return;const g=new THREE.Group();g.position.set(p.x,y+1.1,p.z);world.add(g);
    const pm=M('pageM',()=>lam({color:0xf0e2b8,emissive:0x2a2010}));P(G.box,pm,g,0,0,0,.75,.04,1);P(G.box,pm,g,.08,.05,.05,.7,.04,.95).rotation.y=.2;
    P(G.box,basic(0x6a3aa0),g,0,.08,-.3,.5,.03,.08);g.add(glow(0xc890ff,2.6));pickups.push({g,kind:'page',id:i});});
  WORLD.orlo=null;WORLD.shade=null;if(F.c2>=5)spawnOrlo();}
function spawnOrlo(){if(WORLD.orlo||!world)return;const x=-6,z=9;
  const v=namedVillager(x,z,232,1.2,v=>{P(G.cone,M('orloHat',()=>lam({map:T.robe(1),color:0x8a7aff})),v,0,3.05,0,.55,1.6,.55);P(G.cone,M('beard2',()=>lam({color:0xc8c8d8})),v,0,1.1,.25,.3,.8,.25).rotation.x=PI;});
  v.rotation.y=PI*.8;WORLD.orlo=v;npc('orlo',N2.or,v,()=>talkOrlo(),4);}
function breakSeal(i,e){if(F.sg[i])return;F.sg[i]=1;const S=(WORLD.seals||[])[i],s=SEALS[i];
  if(S){S.broken=true;S.cr.visible=S.gl.visible=false;burst(S.g.position.clone().setY(S.g.position.y+9.9),0xb050ff);}
  flash('#b050ff',.55);beep(196,.5,'sawtooth',.07);setTimeout(()=>beep(131,.8,'sine',.07),250);
  const c=e.g.position;dropItem(makeItem(7,Math.max(1,rollRar(.25))),c.x,c.z);
  const n=F.sg.filter(Boolean).length;toast(`Schattensiegel ${n}/3 gebrochen`);
  const lines=F.c2>=1?s.vis.slice():[[N.nar,'Das Siegel zerspringt mit einem Geräusch wie brechendes Eis. Tief unter der Erde, irgendwo im Südosten, knurrt etwas.']];
  if(F.c2===2&&n===3)lines.push([N.nar,'Alle drei Siegel sind gebrochen. Im Südosten bebt die Erde über der Schattengruft.'],[N.fen,'Sir Morwen war damals in Zorgrimms Burg. Wenn jemand weiß, was in jener Nacht geschah, dann er.']);
  dialog(lines,()=>{if(F.c2===2&&n===3){F.c2=3;toast('Hauptquest aktualisiert: Die lange Nacht');}grant(250,120);});save();}
PICK.page=s=>{if(F.pg.includes(s.id))return;F.pg.push(s.id);const p=PAGES[s.id],n=F.pg.length;flash('#c890ff',.3);
  dialog([['Orlos Tagebuch',`„${p.t}“ — ${p.b}`]],()=>{toast(`Tagebuchseite ${n}/${PAGES.length}`);if(n===PAGES.length){player.maxHp++;player.hp=player.maxHp;grant(200,150,'Orlos Tagebuch vollständig: +1 Herz');}else grant(25,0);});};
/* ---------- Gespräche ---------- */
{const _ts=talkSol;talkSol=function(){if(!F.end){_ts();return;}
  if(F.c2===0)dialog([[N.sol,'Guten Morgen, kleiner Zauberer. Ich bin so wach wie seit hundert Jahren nicht mehr.'],[N.sol,'Aber eins muss ich dir erzählen. Mein letzter Traum, kurz vor dem Aufwachen, war kalt. Ganz kalt.'],
    [N.sol,'Ich sah einen alten Mann in einer Gruft aus Schatten. Er trug einen Hut wie deinen, nur ohne Hut. Also, ohne den Hut. Er rief deinen Namen.'],
    [N.fen,'Meister Orlo! Er ist vor sieben Jahren verschwunden. Alle sagen, er sei tot.'],[N.sol,'Tote rufen keine Namen. Frag den alten Grummel an der Leuchtschlucht. Umbrath kennt die Nacht besser als ich. Ich schlafe ja meistens durch.']],
    ()=>{F.c2=1;toast('Neue Hauptquest: Die lange Nacht');save();});
  else if(F.c2<6)dialog(say(N.sol,'Ich halte ein Auge auf die Nacht. Beide Augen sogar. '+c2Obj()));
  else dialog(say(N.sol,'Orlo hat mir ein Pfeifchen angeboten. Ich habe abgelehnt. Ich rauche schon genug.'));};}
{const _tu=talkUmbrath;talkUmbrath=function(){
  if(F.c2===1)dialog([[N.um,'Orlo Sternenhut. Mein alter Rivale. Ein Mann, der Runen mit Kreide nummeriert. Barbarisch.'],
    [N.um,'Vor sieben Jahren ging er in die Schattengruft im Südosten, um den Nachtfürsten Varkhul zu bannen. Er kam nicht zurück.'],
    [N.um,'Varkhul war es, der Zorgrimm einflüsterte, die Träume der Sonne zu stehlen. Ohne Sonne wird die Nacht ewig, und in einer ewigen Nacht ist er König.'],
    [N.um,'Drei Schattensiegel binden seine Gruft an unsere Welt: eines im Eis der Frostzacken, eines tief im Pilzwald, eines im Giftsumpf. Jedes hat einen Wächter.'],
    [N.um,'Solange die Siegel stehen, schöpft Varkhul Kraft aus ihnen. Brich sie, Lehrling. Und dann sieh nach, ob in der Gruft noch jemand Kreide braucht.']],
    ()=>{F.c2=F.sg.every(Boolean)?3:2;toast('Hauptquest aktualisiert: Die lange Nacht');save();});
  else if(F.c2===2)dialog(say(N.um,'Die Siegel: '+C2SEAL()+'. Die Wächter sind keine Fledermäuse. Nimm Tränke mit.'));
  else if(F.c2>=3&&F.c2<6)dialog(say(N.um,F.c2===5?'Orlo lebt? Hmpf. Sag ihm, ich habe die Kreide weggewischt.':'Die Siegel sind gebrochen. Ich spüre es in den Knochen. Oder es ist das Wetter.'));
  else _tu();};}
{const _tm=talkMorwen;talkMorwen=function(){
  if(F.c2===3)dialog([[N.mo,'Orlo Sternenhut. Ja. Ich erinnere mich an die Nacht, in der er zur Burg kam.'],
    [N.mo,'Er wollte Zorgrimm warnen. Varkhul stand im Schatten hinter dem Thron, ich habe ihn selbst gesehen. Zorgrimm hat Orlo ausgeliefert, als wäre er ein Sack Kohlen.'],
    [N.mo,'An jenem Abend habe ich mein Schwert niedergelegt. Darum der Käfig. Ich habe es nie bereut.'],
    [N.mo,'Nimm das hier. Es ist das Einzige, was ich aus meiner Ritterzeit behalten habe. Möge es dich in der Gruft beschützen.'],[N.nar,'Morwen reicht Fennick ein verbeultes Amulett mit einem eingeritzten Sonnenwappen.']],
    ()=>{F.c2=4;addItem({id:RPG.uid++,slot:'amu',r:3,name:'Morwens Ehrenwort',st:{hp:3,def:12,regen:25,mp:6},lvl:7,val:900});grant(150,0,'Hauptquest aktualisiert: Die lange Nacht');});
  else if(F.c2===4)dialog(say(N.mo,player.lv<20?'Varkhuls Schatten wird dich zerreißen, wenn du jetzt gehst. Werde stärker. Stufe 20, mindestens.':'Du bist bereit. Die Gruft liegt im Südosten, sein Schatten wartet vor dem Tor. Bring Orlo heim.'));
  else _tm();};}
function talkOrlo(){
  if(F.c2===5)dialog([[N2.or,'Fennick. Du bist gewachsen. Der Hut passt dir jetzt fast.'],[N2.or,'Sieben Jahre in einem Käfig aus Schatten. Weißt du, was das Schlimmste war? Varkhul summt. Die ganze Zeit. Falsch.'],
    [N.fen,'Ich hab dein Tagebuch gefunden. Also … Teile davon.'],[N2.or,'Dann weißt du ja, dass ich Umbrath nicht leiden kann. Gut. Ein Geheimnis weniger.'],
    [N2.or,'Ich habe nichts mehr, was ich dir beibringen könnte. Nur noch das hier. Mein Sternenhut. Der echte. Der, den du trägst, war der Ersatzhut.'],
    [N.nar,'Orlo setzt Fennick einen Hut auf, der nach Sternenstaub und ein wenig nach Pfeifentabak riecht.'],
    [N2.or,'Varkhul wird wiederkehren. Das tut er immer. Aber jetzt weiß er, wer ihn aufhält.']],
    ()=>{F.c2=6;addItem({id:RPG.uid++,slot:'hut',r:4,name:'Orlos Sternenhut',st:{hp:5,mp:12,krit:15,regen:40,def:10},lvl:9,val:3000});grant(500,300,'Kapitel 2 abgeschlossen: Die lange Nacht');
      setTimeout(()=>{const E=$('end');E.querySelector('h1').textContent='Die lange Nacht ist vorbei';E.querySelector('p').textContent='Meister Orlo sitzt wieder am Brunnen von Butterbühl, raucht Pfeife und streitet mit Umbrath per Brieftaube. Die Schattengruft steht noch, und manchmal summt es darin. Falsch. Erkunde die Welt weiter, sammle die restlichen Seiten seines Tagebuchs oder fordere den Nachtfürsten erneut heraus.';state='menu';E.hidden=false;},2500);});
  else dialog(say(N2.or,['Umbrath hat mir einen Brief geschrieben. Drei Seiten über Kreide. Ich antworte mit vier.','Die Sonne grüßt mich jeden Morgen. Man gewöhnt sich daran.','Wenn du alle Seiten meines Tagebuchs findest, lies sie bitte nicht laut vor. Besonders nicht die über Umbrath.'][Math.floor(Math.random()*3)]));}
/* ---------- Gruft: Varkhul stärker mit intakten Siegeln, Orlo nach dem Sieg ---------- */
{const _le=lordE;lordE=function(x,z){const e=_le(x,z);const open=F.sg.filter(b=>!b).length;if(open){e.hp=e.max=Math.round(e.hp*(1+.25*open));setTimeout(()=>toast(`${open} Schattensiegel stärken den Nachtfürsten!`),2500);}return e;};}
{const _dv=dgVictory;dgVictory=function(b){_dv(b);if(F.c2!==4)return;
  dq.push([N.nar,'Hinter dem Thron hängt ein Käfig aus Schatten. Mit dem Nachtfürsten zerfällt auch er.'],[N2.or,'… Wer da? Ist das … mein Hut?'],[N.fen,'Meister Orlo!'],
    [N2.or,'Fennick? Bei allen Sternen. Lass uns hier verschwinden, bevor er sich wieder zusammensetzt. Wir sehen uns am Brunnen in Butterbühl.']);
  dcb=()=>{F.c2=5;spawnOrlo();toast('Hauptquest aktualisiert: Die lange Nacht');save();};};}
/* ---------- Questbuch, Marker, Ziele ---------- */
{const _ql=questList;questList=function(){const q=_ql();
  if(F.c2)q.splice(1,0,{t:'Die lange Nacht',tag:'Hauptquest · Kapitel 2',done:F.c2>=6,d:c2Obj()});
  if(F.pg.length)q.push({t:'Orlos Tagebuch',tag:'Chronik',done:F.pg.length>=PAGES.length,d:`Seiten gefunden: ${F.pg.length}/${PAGES.length}. Sie leuchten violett und liegen in jeder Region eine. Die gefundenen Seiten stehen unten im Questbuch.`});
  return q;};}
{const _mf=markFor;markFor=function(id){
  if(id==='sol'&&F.end&&F.c2===0)return'!';if(id==='umbrath'&&F.c2===1)return'!';if(id==='morwen'&&F.c2===3)return'!';if(id==='orlo')return F.c2===5?'?':'';return _mf(id);};}
function c2Targets(){const NP=id=>npcs[id]?[npcs[id].g.position.x,npcs[id].g.position.z]:null;
  switch(F.c2){case 0:return F.end?[NP('sol')]:[];case 1:return[NP('umbrath')];case 2:return SEALS.filter((s,i)=>!F.sg[i]).map(s=>[s.x,s.z]);
    case 3:return[NP('morwen')];case 4:return player.lv>=20?[[GRUFT.x,GRUFT.z]]:[];case 5:return[NP('orlo')];}return[];}
{const _qt=questTargets;questTargets=function(){const tq=trackedQ();
  if(tq&&tq.t==='Die lange Nacht')return c2Targets().filter(Boolean);
  if(tq&&tq.t==='Orlos Tagebuch')return pickups.filter(p=>p.kind==='page').map(p=>[p.g.position.x,p.g.position.z]);
  const t=_qt();if(!tq)t.push(...c2Targets().filter(Boolean));return t;};}
{const _rl=renderLog;renderLog=function(){_rl();if(!F.pg.length)return;const d=document.createElement('details');d.className='q';d.style.marginTop='10px';
  d.innerHTML='<summary style="cursor:pointer"><b>Orlos Tagebuch</b> ('+F.pg.length+'/'+PAGES.length+')</summary>'+F.pg.slice().sort((a,b)=>a-b).map(i=>`<p><b>${PAGES[i].t}.</b> ${PAGES[i].b}</p>`).join('');$('logL').appendChild(d);};}
/* Finale von Kapitel 2 (ab Stufe 20): Varkhuls Schatten vor dem Gruft-Tor. Die Gruft selbst bleibt ab Stufe 30. */
function spawnShade(){const x=GRUFT.x+GRUFT.fw.x*20,z=GRUFT.z+GRUFT.fw.z*20,e=lordE(x,z);e.name='Varkhuls Schatten';e.hp=e.max=1600;e.dmg=2;e.xp=1200;e.gold=300;e.lootTier=7;e.bs=.85;e.g.scale.setScalar(.85);e.r*=.85;e.hitY*=.85;
  e.onDie=()=>{WORLD.shade=null;dialog([[N.nar,'Der Schatten zerreißt wie nasser Nebel. Mit ihm zerfällt der Käfig aus Dunkelheit, der neben dem Tor hing.'],[N2.or,'… Wer da? Ist das … mein Hut?'],[N.fen,'Meister Orlo!'],
    [N2.or,'Fennick? Bei allen Sternen. Sein Schatten ist zurück in die Gruft geflohen. Varkhul selbst schläft tief da unten. Eines Tages, wenn du stark genug bist, holen wir ihn uns. Jetzt erst mal: Brunnen, Butterbühl, Pfeife.'],
    [N.nar,'Die Schattengruft öffnet sich ab Stufe 30. Dort wartet der echte Nachtfürst.']],()=>{F.c2=5;spawnOrlo();toast('Hauptquest aktualisiert: Die lange Nacht');save();});};
  WORLD.shade=e;flash('#2a0040',.6);beep(70,.8,'sawtooth',.07);
  dialog([['Varkhuls Schatten','Der Lehrling. Mit dem Hut des alten Narren. Mein Körper schläft tief in der Gruft, aber mein Schatten genügt für dich.'],[N2.or,'Fennick! Lauf nicht weg! Also … lauf schon weg, aber seitlich! Er holt weit aus, bevor er zuschlägt!']]);}
let shadeHint=0;
ANIM.story=()=>{if(state==='play'&&F.c2===4&&!DG.on&&GRUFT.fw&&!WORLD.shade&&Math.hypot(player.pos.x-GRUFT.x,player.pos.z-GRUFT.z)<55){
    if(player.lv>=20)spawnShade();else if(time>shadeHint){shadeHint=time+20;toast(`Varkhuls Schatten lauert am Tor. Komm mit Stufe 20 wieder (du bist Stufe ${player.lv}).`);}}
  if(WORLD.shade&&WORLD.shade.hp>0&&Math.hypot(player.pos.x-GRUFT.x,player.pos.z-GRUFT.z)>140){WORLD.shade.hp=0;world.remove(WORLD.shade.g);WORLD.shade=null;if(activeBoss&&activeBoss.kind==='lord'){activeBoss=null;$('boss').hidden=true;}}
for(const S of WORLD.seals||[])if(!S.broken){S.cr.rotation.y=time*1.2;S.cr.position.y=9.9+Math.sin(time*2+S.i)*.35;}};

function storyReserve(){for(const s of SEALS)reserve(s.x,s.z,16);}

