/* Der Fluch der Sonnenfratze — 24-kapitel5.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===================== KAPITEL 5: DAS AUGE IM BERG =====================
   Seit die Sterne zurück sind, hat der Wachberg im Südwesten ein Auge geöffnet und starrt übers Land.
   Wichtelschenke „Zum Gezinkten Ass“ (Pumpernickel) → Laubriese im Pilzwald (Lidstein) → Meister Orlo → Runentor am Fuß des Bergs
   → Augenkammer im Berg (abseits der Karte bei x≈4600) → das Wachende Auge → zurück zu den Wichteln.
   F.c5: 0 offen · 1 Laubriese · 2 zu Orlo · 3 Runentor · 4 in den Berg · 5 zurück zu den Wichteln · 6 fertig
   Modelle aus Blender: wachberg, runentor, schenke, wichtel_a/b/c, laubriese, augenkammer, auge. Materialien „glow_…“ leuchten vollhell. */
{const _ff=freshFlags;freshFlags=function(){return Object.assign(_ff(),{c5:0,lbK:0,auK:0});};F=freshFlags();}
const N5={pu:'Wichtelwirt Pumpernickel',kl:'Wichtel Klabaster',fi:'Wichtel Fitzli',ro:'Wichtel Rumpelbart',lb:'Der Laubriese',au:'Das Wachende Auge'};
const WB={x:-1300,z:1300,ry:Math.atan2(1,-1)},RTOR={x:-1181,z:1181,ry:Math.atan2(1,-1)},SCH={x:-900,z:1050,ry:Math.atan2(900,-1050)},LBP={x:-1050,z:-150},AK_LV=24;
const AK={on:false,x:4600,built:false,list:[],stage:0},AKB={x0:4568,x1:4632,z0:-82,z1:-16};
const K5={m:null,gate:null,lb:null,marks:[],orloHome:null,lk:0,_v:new THREE.Vector3()};
function inInt(){return DG.on||FE.on||SK.on||AK.on;}
/* lokale Koordinaten eines gedrehten Ortes in Weltkoordinaten */
function k5W(c,lx,lz){const s=Math.sin(c.ry),co=Math.cos(c.ry);return[c.x+lx*co+lz*s,c.z-lx*s+lz*co];}
/* Materialien „glow_…“ aus Blender vollhell zeichnen (Runen, Augen, Feuer, Laternen, Pilze) */
{const _gp=glbPrep;glbPrep=function(r){_gp(r);r.traverse(o=>{if(!o.isMesh||!o.material||!/^glow_/.test(o.material.name||''))return;const m=o.material;
  const nm=new THREE.MeshBasicMaterial({map:m.map||null,color:m.map?new THREE.Color(0xffffff):m.color.clone().add(m.emissive||new THREE.Color(0))});nm.name=m.name;o.material=nm;});return r;};}
{const _c=constrain;constrain=function(p){if(p.x>4200){p.x=Math.max(AKB.x0,Math.min(AKB.x1,p.x));p.z=Math.max(AKB.z0,Math.min(AKB.z1,p.z));return;}_c(p);};}
{const _rt=regionTarget;regionTarget=function(){if(AK.on){tgt.top.set('#020604');tgt.mid.set('#0a1a12');tgt.bot.set('#1a2a1a');tgt.sc.set('#7aff9a');tgt.fog.set('#0a140c');tgt.sp=tgt.st=tgt.storm=0;tgt.fn=40;tgt.ff=200;
  if(curReg!=='Im Wachberg'){curReg='Im Wachberg';$('region').textContent=curReg;}return;}_rt();};}
/* Moosgestalten: bekannte Gegner, grün überwuchert */
const MOSSC=new THREE.Color(0x2a6a3a),MMAT=new Map();
function mossify(e,mdl){const f=()=>e.g.traverse(o=>{if(!o.isMesh||!o.material||Array.isArray(o.material)||o.material.blending===THREE.AdditiveBlending)return;let v=MMAT.get(o.material);
    if(!v){v=o.material.clone();if(v.color)v.color.lerp(MOSSC,.55);if(v.emissive)v.emissive.setHex(0x0a2a10);MMAT.set(o.material,v);}o.material=v;});
  if(mdl)withMdl(mdl,f);else f();const s=glow(0x5aff8a,2);s.position.y=e.hitY/(e.g.scale.x||1);e.g.add(s);return e;}
function mE(e,o,mdl){owE(e,o);e.lootTier=9;return mossify(e,mdl);}
const MOSS={skel:(x,z,o)=>mE(skelE(x,z,{}),Object.assign({name:'Moosknochen',hp:700,dmg:3,xp:170,gold:50},o),'skelett'),
  golem:(x,z,o)=>mE(golemE(x,z,{}),Object.assign({name:'Moosgolem',hp:2800,dmg:3,xp:560,gold:180},o),'golem')};
/* Warnkreise (Wurzeln, Blick des Auges) */
function k5Mark(x,z,r,dur,o={}){const g=new THREE.Group(),d=new THREE.Mesh(TEL_G.disc,TEL_M),rg=new THREE.Mesh(TEL_G.ring,TEL_R);d.rotation.x=rg.rotation.x=-PI/2;g.add(d,rg);g.scale.setScalar(r);
  const y=H(x,z);g.position.set(x,(isFinite(y)?y:0)+.12,z);world.add(g);K5.marks.push({g,d,t:0,dur,x,z,r,dmg:o.dmg||3,col:o.col||0x5aff8a});}
function k5Marks(dt){for(let i=K5.marks.length-1;i>=0;i--){const m=K5.marks[i];m.t+=dt;m.d.scale.setScalar(Math.min(1,m.t/m.dur));
  if(m.t>=m.dur){world.remove(m.g);K5.marks.splice(i,1);for(let j=0;j<3;j++)burst(new THREE.Vector3(m.x+R(-1,1)*m.r*.5,m.g.position.y+R(.5,2),m.z+R(-1,1)*m.r*.5),j%2?m.col:0xffffff);sfx('boom');
    if(Math.hypot(player.pos.x-m.x,player.pos.z-m.z)<m.r+.4&&player.pos.y-m.g.position.y<3)hurt(m.dmg);}}}
/* ---------- Oberwelt: Wachberg, Runentor, Wichtelschenke ---------- */
function k5Place(name,c,fb,fn){const y=H(c.x,c.z),g=new THREE.Group();g.position.set(c.x,isFinite(y)?y:0,c.z);g.rotation.y=c.ry||0;world.add(g);
  if(fb)fb(g);withMdl(name,m=>{if(!g.parent)return;if(g.userData.fb)g.userData.fb.visible=false;const cl=m.clone(true);g.add(cl);if(fn)fn(cl,g);});return g;}
/* Bauplatz freiräumen: Bäume, Büsche und Gras (Instanzen) an der Stelle ausblenden, ihre Kollisionen entfernen; der Rest der Welt bleibt unverändert */
function k5Clear(x,z,r){const m4=new THREE.Matrix4(),zero=new THREE.Matrix4().makeScale(0,0,0),v=new THREE.Vector3();
  for(const c of CHUNKS){const im=c.m;if(!im||!im.isInstancedMesh||Math.hypot(c.x-x,c.z-z)>CK*1.5+r)continue;im.updateMatrixWorld();let ch=false;
    for(let i=0;i<im.count;i++){im.getMatrixAt(i,m4);v.setFromMatrixPosition(m4).applyMatrix4(im.matrixWorld);if(Math.hypot(v.x-x,v.z-z)<r){im.setMatrixAt(i,zero);ch=true;}}if(ch)im.instanceMatrix.needsUpdate=true;}
  props=props.filter(o=>!(o.r<3&&Math.hypot(o.x-x,o.z-z)<r));}
function buildK5(){K5.m=K5.gate=null;K5.gnomes=[];
  k5Clear(SCH.x,SCH.z,14);k5Clear(RTOR.x,RTOR.z,13);{const[x,z]=k5W(WB,0,142);k5Clear(x,z,32);}k5Clear(LBP.x,LBP.z,10);
  /* Wachberg: Ersatzform ist ein großer Felskegel */
  K5.mg=k5Place('wachberg',WB,g=>{g.userData.fb=P(G.cone,stM(),g,0,105,0,110,210,110);},cl=>{K5.m={iris:cl.getObjectByName('iris'),lidU:cl.getObjectByName('lidU'),lidD:cl.getObjectByName('lidD')};});
  K5.mg.position.y-=3;props.push({x:WB.x,z:WB.z,r:120});
  /* Burgruine am Fuß: Türme und Mauer sind fest */
  for(const[lx,lz,r]of[[-28,130,6],[28,130,6],[-12,129,3.2],[12,129,3.2],[-22,128,2.6],[-16,128,2.6],[-6,128,2.6],[6,128,2.6],[16,128,2.6],[22,128,2.6]]){const[x,z]=k5W(WB,lx,lz);props.push({x,z,r});}
  /* Runentor */
  K5.gg=k5Place('runentor',RTOR,null,cl=>{K5.gate=cl.getObjectByName('swirl');});
  {const gl=glow(0x9ad8ff,12);gl.position.y=6.6;K5.gg.add(gl);K5.ggl=gl;}
  for(const s of[-1,1]){const[x,z]=k5W(RTOR,s*10.5,-2.5);props.push({x,z,r:1.9});}
  inter.push({x:RTOR.x,z:RTOR.z,r:8,label:'Das Runentor',fn:()=>useGate()});
  /* Wichtelschenke mit vier Kartenspielern */
  const sg=k5Place('schenke',SCH,null,null);K5.sg=sg;
  for(let i=-4;i<=4;i+=2){const[x,z]=k5W(SCH,i,-6.6);props.push({x,z,r:1.3});}
  for(const s of[-1,1])for(const lz of[-5,-3,-1,1]){const[x,z]=k5W(SCH,s*8.7,lz);props.push({x,z,r:.9});}
  {const[x,z]=k5W(SCH,0,0);props.push({x,z,r:1.7});}
  for(const[lx,lz]of[[-7,4.5],[-7,2.9],[7.2,4.6]]){const[x,z]=k5W(SCH,lx,lz);props.push({x,z,r:.8});}
  const who=[['pumpernickel',N5.pu,'wichtel_a'],['klabaster',N5.kl,'wichtel_b'],['fitzli',N5.fi,'wichtel_c'],['rumpelbart',N5.ro,'wichtel_a']];
  who.forEach(([id,name,mdl],k)=>{const a=k*PI/2+PI/4,lx=Math.sin(a)*2.1,lz=Math.cos(a)*2.1,[x,z]=k5W(SCH,lx,lz);
    const o=new THREE.Group();o.position.set(x,sg.position.y+.42,z);o.rotation.y=a+PI+SCH.ry;o.userData.mh=2.4;world.add(o);
    const fb=P(G.cone,M('wiFb',()=>lam({color:0xc0302a})),o,0,1.6,0,.3,1,.3);withMdl(mdl,m=>{if(!o.parent)return;fb.visible=false;o.add(m.clone(true));});
    npc(id,name,o,()=>talkWichtel(id),3);K5.gnomes.push(o);});
  {const l=new THREE.PointLight(0xff9040,1.4,26,2);const[x,z]=k5W(SCH,0,-4);l.position.set(x,sg.position.y+3,z);world.add(l);}}
{const _ba=buildAll;buildAll=function(...a){K5.ng=false;const r=_ba(...a);buildK5();K5.ng=true;grassC={x:1e9,z:1e9};return r;};}
/* kein Gras durch den Schenkenboden und auf den Bauplätzen (erst nach dem Weltaufbau aktiv, damit die Welt gleich bleibt) */
{const _cb=cityBlocked;cityBlocked=function(x,z){if(K5.ng){if(Math.hypot(x-SCH.x,z-SCH.z)<11||Math.hypot(x-RTOR.x,z-RTOR.z)<8)return true;}return _cb(x,z);};}
MAP_POI.push(['Der Wachberg',WB.x,WB.z,'danger'],['Runentor',RTOR.x,RTOR.z,'poi'],['Wichtelschenke „Zum Gezinkten Ass“',SCH.x,SCH.z,'poi']);
/* Auge des Bergs: offen seit Kapitel 4 und bis es eingeschläfert ist; die Iris folgt dem Spieler */
function k5Anim(dt){const M_=K5.m;if(M_&&M_.lidU){const open=F.c4>=5&&F.c5<5;K5.lk+=((open?0:1)-K5.lk)*Math.min(1,dt*1.5);
    const blink=open&&(time%9)<.18?1:0,k=Math.max(K5.lk,blink);M_.lidU.rotation.x=2.82*k;M_.lidD.rotation.x=-2.82*k;
    if(open&&M_.iris&&!inInt()){K5._v.copy(player.pos);K5._v.y+=1.5;M_.iris.lookAt(K5._v);}}
  const on=F.c5>=4;if(K5.gate){K5.gate.visible=on;if(on)K5.gate.rotation.z-=dt*1.2;}if(K5.ggl)K5.ggl.visible=on;}
/* ---------- Gespräche ---------- */
function talkWichtel(id){const pu=N5.pu;
  if(id!=='pumpernickel'){const n={klabaster:N5.kl,fitzli:N5.fi,rumpelbart:N5.ro}[id];
    dialog(say(n,F.c5>=6?['Spielst du mit? Wir spielen um Bucheckern. Klabaster schummelt.','Seit der Berg schläft, gewinne ich wieder. Zufall.','Prost, Großer!'][Math.random()*3|0]
      :['Psst. Ich hab drei Asse. Sag nichts.','Der Berg guckt. Guck nicht zurück, das mag er nicht.','Pumpernickel verliert absichtlich. Wir wissen das alle.'][Math.random()*3|0]));return;}
  if(F.c4<5){dialog(say(pu,'Psst, Großer, wir spielen. Komm später wieder, wenn der Himmel aufgeräumt ist.'));return;}
  if(F.c5===0){dialog([[pu,'Na sieh mal an, ein Großer! Setz dich, aber nicht auf Fitzli. Der quengelt.'],
    [pu,'Wir sind Bergwichtel. Hundert Jahre haben wir im Wachberg Glimmer gegraben. Der Berg hat geschlafen, und wir haben leise gegraben.'],
    [N5.fi,'Dann kamen die Sterne zurück, alle auf einmal, so hell. Und der Berg hat das Auge aufgemacht.'],
    [N5.ro,'Jetzt guckt er. Den ganzen Tag. Die ganze Nacht. Man kann nicht mal mehr in Ruhe schummeln.'],
    [pu,'Wir spielen aus, wer zurückgeht und ihn wieder zum Schlafen bringt. Ich verliere schon seit drei Tagen absichtlich. Klappt nicht.'],
    [pu,'Aber du! Zum Einschlafen braucht der Berg seinen Lidstein. Den hat der Laubriese im Pilzwald verschluckt. Also den Stein. Nicht den Berg.'],
    [N.fen,'Riese besiegen, Stein holen, Berg ins Bett bringen. Klingt nach einem ganz normalen Dienstag.']],()=>{F.c5=1;toast('Neue Hauptquest: Das Auge im Berg');save();});return;}
  if(F.c5===5){dialog([[pu,'Er schläft! Hörst du das? Er schnarcht! Das ist das schönste Geräusch seit hundert Jahren.'],[N5.ro,'Und jetzt guckt keiner mehr beim Kartenspielen.'],[N5.fi,'Klabaster, leg das Ass zurück.'],[N5.kl,'Welches Ass?'],
    [pu,'Für dich, Großer: das Schönste, was wir je aus dem Berg geholt haben. Und ein Platz an unserem Tisch, für immer.']],
    ()=>{F.c5=6;addItem({id:RPG.uid++,slot:'amu',r:4,name:'Wichtelglimmer-Amulett',st:{mp:24,krit:18,gold:40,regen:50,hp:4},lvl:10,val:9000});grant(2500,1200,'Kapitel 5 abgeschlossen: Das Auge im Berg');
      setTimeout(()=>{const E=$('end');E.querySelector('h1').textContent='Der Berg schläft';E.querySelector('p').textContent='Der Wachberg schnarcht so laut, dass im Pilzwald die Hüte wackeln. Die Wichtel graben wieder Glimmer, leise, und spielen abends Karten. Klabaster schummelt. Pumpernickel verliert. Und irgendwo hinter den Hörnern des Bergs träumt ein Auge von Sternen.';state='menu';E.hidden=false;},2500);});return;}
  dialog(say(pu,F.c5===1?'Der Laubriese wohnt auf der Lichtung im Westen des Pilzwalds. Er sieht aus wie ein Busch, bis er aufsteht.'
    :F.c5===2?'Der Lidstein summt ja! Bring ihn zu Meister Orlo, der kennt sich mit Runen aus. Wir Wichtel nur mit Karten.'
    :F.c5<5?'Das Runentor steht am Fuß des Wachbergs, unter der alten Burg. Orlo wartet dort.':'Setz dich, Großer. Du bist dran mit Geben.'));}
{const _to=talkOrlo;talkOrlo=function(){if(F.c5===2){dialog([[N2.or,'Ein Lidstein! Den hab ich seit meiner Lehrzeit nicht mehr gesehen. Damit hat man früher Berge schlafen gelegt, die zu neugierig wurden.'],
    [N2.or,'Am Fuß des Wachbergs steht ein altes Runentor. Es führt hinein, bis vor das Auge. Ich gehe vor und mache es auf.'],[N.fen,'Du kommst mit? Freiwillig?'],
    [N2.or,'Ich war sieben Jahre in einem Käfig, Fennick. Ich nehme jedes Abenteuer, das eine Tür hat.']],()=>{F.c5=3;toast('Hauptquest aktualisiert: Das Runentor');save();});return;}
  if(F.c5===3){openGate();return;}
  if(F.c5===4||F.c5===5){dialog(say(N2.or,F.c5===4?'Wenn das Auge die Lider schließt, prallt alles ab. Warte, bis es wieder guckt, dann zuschlagen. Und weich dem grünen Blick aus.':'Hörst du das Schnarchen? Gute Arbeit. Ich bleibe noch ein bisschen hier und lese die Runen.'));return;}
  _to();};}
function openGate(){if(player.lv<AK_LV){dialog(say(N2.or,`Das Tor würde dich gleich wieder ausspucken. Im Berg wartet etwas, das sehr genau hinsieht. Komm mit Stufe ${AK_LV} wieder.`));toast(`Der Wachberg: ab Stufe ${AK_LV} (du bist Stufe ${player.lv})`);return;}
  dialog([[N2.or,'Halt dich fest.'],[N.nar,'Orlo hebt den Stab. Eine Rune nach der anderen leuchtet auf, und in der Mitte des Rings dreht sich ein Wirbel aus Sternenstaub.'],
    [N2.or,'Wenn das Auge die Lider schließt, prallt jeder Hieb ab. Wenn es offen ist, hau zu. Und dann leg ihm den Lidstein auf.']],
    ()=>{F.c5=4;flash('#9ad8ff',.7);sfx('wake');toast('Hauptquest aktualisiert: Betritt den Wachberg');save();});}
function useGate(){if(F.c5<3){dialog(say(N.fen,F.c4>=5?'Ein Ring aus Runensteinen. Die Zeichen sind kalt. Ohne jemanden, der Runen lesen kann, rührt sich hier nichts.':'Ein alter Ring aus Runensteinen. Moos überall. Wer hat den hier hingestellt?'));return;}
  if(F.c5===3){openGate();return;}enterAK();}
/* Orlo steht während des Kapitels am Runentor */
function orloTick(){const o=npcs.orlo;if(!o)return;const at=F.c5>=3&&F.c5<=5;
  if(at&&!K5.orloHome){K5.orloHome=o.g.position.clone();const[x,z]=k5W(RTOR,-6,7);const y=H(x,z);o.g.position.set(x,isFinite(y)?y:0,z);o.g.rotation.y=RTOR.ry;}
  else if(!at&&K5.orloHome){o.g.position.copy(K5.orloHome);K5.orloHome=null;}}
/* ---------- Der Laubriese ---------- */
function laubE(x,z){const e=mdlEnemy('laubriese',x,z,{kind:'laub',name:N5.lb,hp:5600,r:3,hitY:4,speed:2.8,dmg:3,xp:1800,gold:420,ai:laubAI,fbH:7,fbW:3,elite:1,lootTier:9});e.noRespawn=1;e.aggro=1;e.aggroT=1e9;return e;}
function laubAI(e,dt,d){if(e.slowT>0)e.slowT-=dt;if(!wake(e,d,45)||d>140)return;if(activeBoss!==e)showBoss(e);const p=e.g.position,pp=player.pos;e.t+=dt;e.rt=(e.rt||0)+dt;
  if(e.st==='walk'){faceTo(e,pp.x,pp.z);stepTo(e,pp.x,pp.z,e.hp<e.max*.5?3.6:e.speed,dt,4.5);const w=Math.sin(time*3.5)*.4;if(e.legLN){e.legLN.rotation.x=w;e.legRN.rotation.x=-w;}if(e.armLN){e.armLN.rotation.x=-w*.6;e.armRN.rotation.x=w*.6;}
    if(d<7.5){e.st='wind';e.t=0;}
    else if(e.t>3.2&&d<45){e.t=0;const from=p.clone();from.y+=6;const fl=1.3,v=pp.clone().sub(from).multiplyScalar(1/fl);v.y=(pp.y-from.y+.5*20*fl*fl)/fl;enemyShot(from,v,0x3aff5a,1.8,20,2);sfx('growl');}}
  else if(e.st==='wind'){faceTo(e,pp.x,pp.z);if(e.armRN){e.armRN.rotation.x=Math.max(-2.8,e.armRN.rotation.x-dt*3);e.armLN.rotation.x=e.armRN.rotation.x;}
    if(e.t>1.1){e.st='slam';e.t=0;if(e.armRN){e.armRN.rotation.x=-.6;e.armLN.rotation.x=-.6;}const c=p.clone().add(new THREE.Vector3(Math.sin(e.g.rotation.y)*4,0,Math.cos(e.g.rotation.y)*4));
      for(let k=0;k<4;k++)burst(c.clone().add(new THREE.Vector3(R(-2,2),R(.5,2),R(-2,2))),k%2?0x3aff5a:0x8a5a2a);CB.shake=Math.max(CB.shake,.45);sfx('boom');if(Math.hypot(pp.x-c.x,pp.z-c.z)<6.5&&pp.y-c.y<2.5)hurt(e.dmg+1);}}
  else if(e.st==='slam'&&e.t>1){e.st='walk';e.t=0;}
  if(e.rt>(e.hp<e.max*.5?6:9)){e.rt=0;if(!e.rT){e.rT=1;toast('Wurzeln brechen aus dem Boden! Raus aus den Kreisen!');}for(let k=0;k<4;k++)k5Mark(pp.x+CB.pv.x*.8+R(-5,5),pp.z+CB.pv.z*.8+R(-5,5),2.6,1.2,{col:0x8a5a2a});}}
function lbTick(){if(F.c5!==1||K5.lb||Math.hypot(player.pos.x-LBP.x,player.pos.z-LBP.z)>60)return;const e=laubE(LBP.x,LBP.z);K5.lb=e;showBoss(e);sfx('roar');CB.shake=Math.max(CB.shake,.5);
  dialog([[N.nar,'Ein Busch auf der Lichtung steht auf. Er ist sehr groß. Und er hat Zähne.'],[N5.lb,'Wer trampelt durch mein Moos? Ich bin der Wald, und der Wald hat Hunger.'],[N.fen,'Alle haben hier Hunger. Gibt es in diesem Land eigentlich irgendwen, der satt ist?']]);
  e.onDie=()=>{K5.lb=null;F.lbK=(F.lbK|0)+1;const c=e.g.position;const g=new THREE.Group();g.position.set(c.x,c.y+1.4,c.z);world.add(g);
    P(G.oct,M('lidStone',()=>lam({color:0x8a84a8,emissive:0x1a3a2a})),g,0,0,0,.7,1,.7);g.add(glow(0x7aff9a,5));P(G.cyl,SKMAT.add(0x7aff9a),g,0,30,0,.5,60,.5);pickups.push({g,kind:'lidstein'});
    for(let i=0;i<2;i++)dropItem(makeItem(9,Math.max(2,rollRar(.4))),c.x,c.z);};}
PICK.lidstein=()=>{if(F.c5!==1)return;F.c5=2;flash('#7aff9a',.5);sfx('chime');dialog([[N.nar,'Aus dem Laub des Riesen rollt ein glatter grauer Stein. Auf ihm leuchtet eine Rune, die aussieht wie ein geschlossenes Auge.'],[N.fen,'Der Lidstein. Jetzt zu Orlo.']],
  ()=>{toast('Hauptquest aktualisiert: Bring den Lidstein zu Meister Orlo');save();});};
/* ---------- Im Wachberg: die Augenkammer ---------- */
function akBuild(){if(AK.built)return;AK.built=true;const X=AK.x,grp=new THREE.Group();AK.grp=grp;scene.add(grp);
  const fb=new THREE.Group();grp.add(fb);P(G.box,M('akFb',()=>lam({color:0x3a4a3a})),fb,X,-.5,-50,100,1,100);
  const h=new THREE.Group();h.position.set(X,0,0);grp.add(h);withMdl('augenkammer',m=>{fb.visible=false;h.add(m.clone(true));});
  const gt=new THREE.Group();gt.position.set(X,0,-10);gt.rotation.y=PI;grp.add(gt);withMdl('runentor',m=>{const c=m.clone(true);gt.add(c);const s=c.getObjectByName('swirl');if(s)AK.swirl=s;});
  for(const[x,z,c,i]of[[0,-24,0x7aff9a,1.4],[-22,-55,0x9a6aff,1.5],[22,-55,0x7aff9a,1.5],[0,-75,0xbfe8ff,1.8]]){const l=new THREE.PointLight(c,i,70,2);l.position.set(X+x,10,z);grp.add(l);}
  grp.visible=false;}
function enterAK(){if(F.c5<4)return;if(player.lv<AK_LV){toast(`Der Wachberg: ab Stufe ${AK_LV} (du bist Stufe ${player.lv})`);return;}
  akBuild();if(riding)toggleBroom();AK.on=true;AK.grp.visible=true;AK.stage=0;AK.list=[];
  AK.exitI={x:AK.x,z:-15,r:4.5,label:'Den Wachberg verlassen',fn:()=>leaveAK(true)};inter.push(AK.exitI);
  player.pos.set(AK.x,0,-22);player.vy=0;player.rot=PI;camYaw=0;player.check.copy(player.pos);
  const X=AK.x;for(let k=0;k<4;k++)AK.list.push(MOSS.skel(X-15+k*10,-48-(k%2)*6));for(const s of[-1,1])AK.list.push(MOSS.golem(X+s*14,-62));
  const b=augeE(X,-88);b.onDie=()=>akVictory(b);AK.boss=b;AK.list.push(b);
  flash('#0a2a10',.8);sfx('rumble');toast('Im Wachberg');save();
  dialog(F.auK?[[N.nar,'Das Auge schläft. Noch. In den Ecken der Kammer knirscht Moos.']]:[[N.nar,'Der Wirbel spuckt Fennick in eine riesige Höhle. Moos hängt von der Decke, Pilze glimmen blau. Und an der Wand gegenüber ist ein Lid, groß wie ein Scheunentor.'],[N.fen,'Es schläft gerade. Gut. Ganz leise jetzt …'],['Moosknochen','KLAPPER!']]);}
function leaveAK(byGate){if(!AK.on)return;AK.on=false;if(AK.grp)AK.grp.visible=false;for(const e of AK.list)if(e.hp>0){e.hp=0;world.remove(e.g);}AK.list=[];AK.boss=null;
  inter=inter.filter(i=>i!==AK.exitI&&i!==AK.exit2);for(const m of K5.marks)world.remove(m.g);K5.marks=[];
  if(activeBoss&&activeBoss.kind==='auge'){activeBoss=null;$('boss').hidden=true;}shots.forEach(s=>world.remove(s.m));shots=[];
  if(byGate)akToGate();save();}
function akToGate(){const[x,z]=k5W(RTOR,0,12);const y=H(x,z);player.pos.set(x,(isFinite(y)?y:0)+.5,z);player.vy=0;player.rot=RTOR.ry;camYaw=RTOR.ry+PI;player.check.copy(player.pos);flash('#000',.6);toast('Zurück am Runentor');}
function akTick(dt){if(!AK.on)return;if(player.pos.x<4200){leaveAK(false);return;}if(AK.swirl)AK.swirl.rotation.z-=dt*1.2;
  const b=AK.boss;if(AK.stage===0&&b&&!AK.list.some(e=>e!==b&&e.hp>0&&!e.summon)){AK.stage=1;b.st='wake';b.t=0;CB.shake=Math.max(CB.shake,.6);sfx('roar');
    dialog([[N.nar,'Die Höhle bebt. Das Lid an der Wand zittert, hebt sich, und dahinter rollt ein grünes Auge heran, so groß wie ein Haus.'],[N5.au,'… Ich sehe dich. Ich sehe alles. Hundert Jahre habe ich geschlafen und nichts gesehen. Jetzt will ich nie wieder blinzeln.'],[N.fen,'Ich hab da einen Stein, der sieht das anders.']]);}}
/* ---------- Das Wachende Auge ---------- */
function augeE(x,z){const g=new THREE.Group();g.position.set(x,0,z);world.add(g);
  const fb=new THREE.Group();g.add(fb);P(G.sph,M('auFb',()=>new THREE.MeshBasicMaterial({color:0xf0dce8})),fb,0,14,0,8);const ir=new THREE.Group();ir.position.y=14;fb.add(ir);P(G.circ,M('auFbI',()=>new THREE.MeshBasicMaterial({color:0x2ad06a})),ir,0,0,7.2,4);
  const e=addEnemy(g,{kind:'auge',name:N5.au,hp:18000,r:9,hitY:14,dmg:3,xp:8000,gold:2400,ai:augeAI,elite:1,lootTier:9,noRespawn:1,aggro:1,aggroT:1e9,st:'sleep',shield:true,t:0,cd:3,bt:0,sm:0,lk:1,N:{iris:ir}});
  withMdl('auge',m=>{if(!g.parent)return;fb.visible=false;const c=m.clone(true);g.add(c);e.N={iris:c.getObjectByName('iris'),lidU:c.getObjectByName('lidU'),lidD:c.getObjectByName('lidD')};const gl=glow(0x5aff8a,22);gl.position.set(0,14,4);c.add(gl);});
  return e;}
function augeAI(e,dt,d){const p=e.g.position,pp=player.pos,N=e.N||{};p.set(AK.x,0,-88);e.kb=null;e.t+=dt;
  const setLids=dt2=>{e.lk+=((e.st==='sleep'||e.st==='blink'?1:0)-e.lk)*Math.min(1,dt2*3);if(N.lidU){N.lidU.rotation.x=2.82*e.lk;N.lidD.rotation.x=-2.82*e.lk;}};
  if(e.st==='sleep'){e.shield=true;setLids(dt);return;}
  if(activeBoss!==e)showBoss(e);
  if(N.iris){K5._v.copy(pp);K5._v.y+=1.5;N.iris.lookAt(K5._v);}
  if(e.st==='wake'){e.shield=true;setLids(dt*.4);e.lk=Math.max(0,e.lk-dt*.5);if(N.lidU){N.lidU.rotation.x=2.82*e.lk;N.lidD.rotation.x=-2.82*e.lk;}if(e.t>2.2){e.st='open';e.shield=false;e.t=0;e.cd=2;}return;}
  const ph=e.hp>e.max*.6?1:e.hp>e.max*.3?2:3;e.cd-=dt;e.bt+=dt;e.sm+=dt;
  if(ph!==e.phase){if(e.phase){toast(ph===2?'Das Auge wird wütend: der Blick wird schneller!':'Das Auge rast: es sieht jetzt überall hin!');flash('#5aff8a',.35);CB.shake=Math.max(CB.shake,.5);sfx('roar');}e.phase=ph;}
  setLids(dt);
  if(e.st==='blink'){e.shield=true;if(e.t>2.6){e.st='open';e.shield=false;e.t=0;}return;}
  if(e.bt>(ph===3?10:13)){e.bt=0;e.st='blink';e.t=0;e.shield=true;if(!e.bT){e.bT=1;toast('Das Auge schließt die Lider: jetzt prallt alles ab!');}
    const n=AK.list.filter(x=>x.hp>0&&x.summon).length;for(let k=0;k<Math.min(2,4-n);k++){const s=MOSS.skel(AK.x+R(-18,18),R(-60,-40),{hp:420,xp:40,gold:8});s.summon=1;s.aggro=1;AK.list.push(s);burst(s.g.position.clone().setY(1),0x5aff8a);}return;}
  if(e.cd>0)return;const from=new THREE.Vector3(p.x,14,p.z+8);const r=Math.random();
  if(r<.4){/* grüner Blick: eine Kreisreihe vom Auge zum Spieler */const dx=pp.x-p.x,dz=pp.z-(p.z+8),l=Math.hypot(dx,dz)||1,n=ph===3?10:8;
    for(let k=1;k<=n;k++){const t=k/n*(l+6);k5Mark(p.x+dx/l*t,p.z+8+dz/l*t,2.4,.7+k*.1,{col:0x5aff8a});}sfx('zap');if(!e.gT){e.gT=1;toast('Der grüne Blick! Raus aus der Linie!');}}
  else if(r<.75){/* Tränen: Bogenschüsse */for(let k=0;k<(ph===1?4:6);k++){const tx=pp.x+R(-5,5),tz=pp.z+R(-5,5),fl=1.3,v=new THREE.Vector3(tx-from.x,0,tz-from.z).multiplyScalar(1/fl);v.y=(pp.y-from.y+.5*20*fl*fl)/fl;enemyShot(from,v,0x5aff8a,1.3,20,2);}sfx('mshot');}
  else{/* Fächer */const n=ph===1?9:13,base=leadDir(from,18,1);for(let k=0;k<n;k++)enemyShot(from,base.clone().applyAxisAngle(_UPV,(k-(n-1)/2)*.12).multiplyScalar(18),0xbfffd0,1.1,0,2);sfx('mshot');}
  e.cd=ph===3?1.3:ph===2?1.8:2.3;}
function akVictory(b){F.auK=(F.auK|0)+1;const c=new THREE.Vector3(AK.x,1,-70);for(let i=0;i<3;i++)dropItem(makeItem(9,Math.max(2,rollRar(.5))),c.x,c.z);
  if(F.auK===1)dropItem({id:RPG.uid++,slot:'robe',r:4,name:'Mantel des Wachenden Auges',st:{def:24,hp:8,krit:14,spd:10},lvl:10,val:9000},c.x,c.z);
  for(const e of AK.list)if(e.hp>0&&e!==b){e.hp=0;world.remove(e.g);}
  AK.exit2={x:AK.x,z:-66,r:4,label:'Zurück zum Runentor',fn:()=>leaveAK(true)};inter.push(AK.exit2);{const gl=glow(0x9ad8ff,8);gl.position.set(AK.x,2,-66);AK.grp.add(gl);}
  flash('#ffffff',.8);sfx('levelup');toast('Das Wachende Auge ist besiegt!');
  const first=F.c5===4;dialog(first?[[N5.au,'So … müde … Hundert Jahre … und ich habe nur … Moos gesehen …'],[N.nar,'Fennick legt den Lidstein auf das große Lid. Die Rune darauf glimmt grün, und das Auge schließt sich langsam, ganz langsam, wie bei einem Kind, das noch nicht schlafen will.'],
    [N.nar,'Dann schnarcht der Berg.'],[N.fen,'Gute Nacht, großer Berg. Und jetzt zu den Wichteln.']]
    :[[N.nar,'Das Auge fällt wieder in den Schlaf. Es murmelt etwas von Sternen.']],()=>{if(first){F.c5=5;toast('Hauptquest aktualisiert: Erzähl es den Wichteln');}save();});}
/* ---------- Questbuch, Marker, Karte ---------- */
function c5Obj(){switch(F.c5){case 0:return'Im Südwesten hat ein Berg ein Auge geöffnet. Frag die Wichtel in der Schenke „Zum Gezinkten Ass“.';case 1:return'Besiege den Laubriesen auf der Lichtung im Westen des Pilzwalds und hol den Lidstein.';
  case 2:return'Bring den Lidstein zu Meister Orlo.';case 3:return player.lv<AK_LV?`Werde stark genug für den Wachberg (Stufe ${player.lv}/${AK_LV}).`:'Triff Orlo am Runentor am Fuß des Wachbergs.';
  case 4:return'Geh durch das Runentor in den Wachberg und bring das Wachende Auge zum Schlafen.';case 5:return'Erzähl Wichtelwirt Pumpernickel, dass der Berg schläft.';}return'Der Berg schläft.';}
{const _ql=questList;questList=function(){const q=_ql();if(F.c4>=5)q.splice(1,0,{t:'Das Auge im Berg',tag:'Hauptquest · Kapitel 5',done:F.c5>=6,d:c5Obj()});return q;};}
{const _mf=markFor;markFor=function(id){if(id==='pumpernickel'&&F.c4>=5&&F.c5===0)return'!';if(id==='pumpernickel'&&F.c5===5)return'?';if(id==='orlo'&&F.c5===2)return'!';return _mf(id);};}
function c5Targets(){const NP=id=>npcs[id]?[npcs[id].g.position.x,npcs[id].g.position.z]:null;switch(F.c5){case 0:return F.c4>=5?[NP('pumpernickel')]:[];case 1:return[[LBP.x,LBP.z]];case 2:return[NP('orlo')];case 3:case 4:return[[RTOR.x,RTOR.z]];case 5:return[NP('pumpernickel')];}return[];}
{const _qt=questTargets;questTargets=function(){const tq=trackedQ();if(tq&&tq.t==='Das Auge im Berg')return c5Targets().filter(Boolean);const t=_qt();if(!tq)t.push(...c5Targets().filter(Boolean));return t;};}
ANIM.kapitel5=dt=>{k5Anim(dt);if(state!=='play')return;
  if(!AK.on&&player.pos.x>4200){akToGate();return;}
  k5Marks(dt);akTick(dt);lbTick();orloTick();};
