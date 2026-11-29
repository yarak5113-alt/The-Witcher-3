/* Der Fluch der Sonnenfratze — 48-olymp.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Kapitel 10: Der Zorn des Olymp =====
   Nach dem Unding (ab Stufe 48): Die Götter haben Fennick bemerkt. Hermes landet auf dem Marktplatz und bringt ihn auf den Olymp.
   Zeus fürchtet eine Weissagung („Ein Sterblicher mit Hut bringt den Himmel ins Wanken“) und schickt seine Brüder und seinen Sohn:
   Ares im Kriegsfeld, Poseidon im Meerestempel, Hades in der Unterwelt. Danach kämpft Zeus selbst auf dem Gipfel.
   F.ol: 1 Hermes getroffen · 2 Zeus hat gesprochen (Prüfungen offen, F.olG.ares/poseidon/hades) · 3 alle drei besiegt · 4 Zeus besiegt, Kapitel fertig.
   Göttergaben (F.olG): Zorn des Ares (mehr Schaden, noch mehr bei wenig Leben), Gezeitenschild des Poseidon (alle 12 s halber Schaden),
   Seelenernte des Hades (Heilung bei jedem Sieg), Donnerkeil des Zeus (Volltreffer rufen einen Blitz), dazu die Flügelsandalen des Hermes. */
const OL_LV=48,NG={ze:'Zeus',ar:'Ares',po:'Poseidon',ha:'Hades',he:'Hermes'};
CHAP.splice(CHAP.indexOf('Die Sonnenfratze'),0,'Der Zorn des Olymp');
{const _ff=freshFlags;freshFlags=function(){return Object.assign(_ff(),{ol:0,olG:{}});};}
Object.assign(NPC_MDL,{hermes:'npc_hermes',hermes_ol:'npc_hermes',zeus_ol:'gott_zeus'});
const olG=()=>F.olG||(F.olG={});
const olD=f=>Math.max(1,Math.ceil(player.maxHp*f))/(1+player.lv*.035);
const HERM={x:16,z:-22};
const OL3=['ares','poseidon','hades'];
const ol3Done=()=>OL3.every(k=>olG()[k]);
/* ---------- Göttergaben ---------- */
const GIFT={ares:{n:'Zorn des Ares',d:'+5 % Schaden, unter halben Herzen +15 %'},poseidon:{n:'Gezeitenschild',d:'Alle 12 s wird ein Treffer halbiert'},hades:{n:'Seelenernte',d:'Jeder Sieg heilt 3 % deiner Herzen'},zeus:{n:'Donnerkeil',d:'Volltreffer rufen alle 2,5 s einen Blitz'}};
{const _hm=hitMul;hitMul=function(e){const m=_hm(e);return olG().ares?m*(player.hp<player.maxHp*.5?1.15:1.05):m;};}
const OLS={tide:0,zeus:0};
{const _h=hurt;hurt=function(n){if(olG().poseidon&&OLS.tide<=0&&state==='play'&&n>0){OLS.tide=12;n=n*.5;burst(player.pos.clone().setY(1.2),0x5ad8ff);feed('Gezeitenschild!','#5ad8ff');}_h(n);};}
{const _k=killE;killE=function(e){const r=_k.apply(this,arguments);if(olG().hades&&e&&e.type!=='static'){player.hp=Math.min(player.maxHp,player.hp+Math.max(1,Math.ceil(player.maxHp*.03)));}return r;};}
{const _oh=onHit;onHit=function(e,v,crit){const r=_oh.apply(this,arguments);if(crit&&olG().zeus&&OLS.zeus<=0&&e&&e.hp>0&&e.type!=='static'){OLS.zeus=2.5;const p=e.g.position;olBoltFx(p.x,p.z,0x9ad8ff);
    setTimeout(()=>{if(e.hp>0)spellHit(e,Math.round(totalDmg()*dmgMul()*1.5),p.clone().setY(p.y+(e.hitY||1)));},60);}return r;};}
function hermesSandals(){return{id:RPG.uid++,slot:'socken',r:5,kind:'socken',col:'weiss',name:'Flügelsandalen des Hermes',st:{spd:14,def:8},lvl:13,val:20000};}
/* ---------- Kapitel-Fluss ---------- */
function olObj(){switch(F.ol|0){case 0:return player.lv<OL_LV?`Hermes wartet auf dem Marktplatz (Karte: „Hermes · Zum Olymp“). Er holt dich erst ab Stufe ${OL_LV} ab – du bist Stufe ${player.lv}.`:'Sprich mit Hermes auf dem Marktplatz. Er bringt dich zum Olymp.';case 1:return'Sprich auf dem Olymp mit Zeus vor seinem Thron.';
  case 2:{const g=olG();return`Besteh die Götter: Ares im Kriegsfeld ${g.ares?'✓':'○'}, Poseidon im Meerestempel ${g.poseidon?'✓':'○'}, Hades in der Unterwelt ${g.hades?'✓':'○'}.`;}
  case 3:return'Alle drei sind besiegt. Tritt vor Zeus. Diesmal kämpft er selbst.';}return'Der Olymp hat dich anerkannt.';}
{const _ql=questList;questList=function(){const q=_ql();if((F.ol|0)>=1||(F.ud|0)>=4)q.splice(0,0,{t:'Der Zorn des Olymp',tag:'Hauptquest · Kapitel 10',done:(F.ol|0)>=4,d:olObj()});
  const gs=Object.keys(GIFT).filter(k=>olG()[k]);if(gs.length)q.push({t:'Göttergaben',tag:'Segen · Olymp',done:false,d:gs.map(k=>`${GIFT[k].n}: ${GIFT[k].d}`).join(' · ')});return q;};}
{const _qt=questTargets;questTargets=function(){const tq=trackedQ();if(tq&&tq.t==='Der Zorn des Olymp'){if(!IR.on)return[[HERM.x,HERM.z]];return[];}return _qt();};}
{const _mf=markFor;markFor=function(id){if(id==='hermes'&&(F.ud|0)>=4&&!(F.ol|0))return'!';if(id==='zeus_ol'&&((F.ol|0)===1||(F.ol|0)===3))return'!';return _mf(id);};}
/* ---------- Hermes auf dem Marktplatz ---------- */
function hermesBuild(){if((F.ud|0)<4||(npcs.hermes&&npcs.hermes.g&&npcs.hermes.g.parent))return;const v=namedVillager(HERM.x,HERM.z,200,1.2);npc('hermes',NG.he+', der Götterbote',v,()=>talkHermes());
  const lb=labelSprite('Hermes · Zum Olymp','#bfe0ff',300);lb.position.set(0,4.2,0);v.add(lb);}
let hermesT=0;ANIM.hermesKommt=()=>{if((F.ud|0)>=4&&!hermesT){hermesT=1;setTimeout(()=>{try{hermesBuild();}catch(e){console.error(e);}},4000);}};
{const _ba=buildAll;buildAll=function(...a){const r=_ba(...a);try{hermesBuild();}catch(e){console.error(e);}return r;};}
function olUp(){IR.rooms.olymp.out={x:HERM.x+2,z:HERM.z+3,ry:0};flash('#ffffff',1);sfx('wake');enterRoom('olymp');}
function talkHermes(){const n=NG.he,c=F.ol|0;
  if(!c){if(player.lv<OL_LV){dialog([[n,'Na sieh mal an. Der kleine Hut, über den oben alle reden.'],[n,`Noch nicht. Mit Stufe ${OL_LV} hole ich dich ab. Vorher pustet dich Papa einfach vom Berg.`]]);return;}
    dialog([[N.nar,'Ein Windstoß, ein Glitzern, und plötzlich steht da ein schlanker Mann mit Flügeln an Hut und Sandalen. Er kaut auf einem Apfel.'],[n,'Hermes. Götterbote. Schnellster Mann der Welt. Du bist Fennick, richtig? Der mit dem Sternenfresser. Und dem Würfel.'],
      [N.fen,'Das Unding. Ja. Und du bist … ein Gott?'],[n,'Einer von vielen. Und alle reden gerade über dich. Mein Vater am lautesten.'],[n,'Es gibt da eine alte Weissagung. Die drei Schicksalsschwestern haben gesagt: „Ein Sterblicher mit Hut bringt den Himmel ins Wanken.“'],
      [N.fen,'Es gibt viele Leute mit Hut.'],[n,'Aber nur einer hat einen Sternenfresser platzen lassen. Zeus will dich sehen. Jetzt. Und glaub mir: Man lässt Zeus nicht warten. Halt dich fest!']],
      ()=>{F.ol=1;toast('Kapitel 10: Der Zorn des Olymp');if(typeof agBanner==='function')agBanner('KAPITEL 10','Der Zorn des Olymp','#bfe0ff',3.5);save();setTimeout(olUp,600);});return;}
  dialog([[n,c>=4?'Der Olymp steht dir offen, Held mit Hut. Hoch?':'Bereit? Ich bring dich hoch. Halt den Hut fest.']],()=>setTimeout(olUp,300));}
/* ---------- Texturen ---------- */
function olFloorTex(){return tex('olFloor',128,128,(g,w,h)=>{g.fillStyle='#eeeae2';g.fillRect(0,0,w,h);for(let i=0;i<60;i++){g.strokeStyle=`rgba(150,140,130,${Math.random()*.25})`;g.beginPath();g.moveTo(Math.random()*w,Math.random()*h);g.lineTo(Math.random()*w,Math.random()*h);g.stroke();}
  g.strokeStyle='rgba(200,160,60,.8)';g.lineWidth=3;g.strokeRect(1.5,1.5,w-3,h-3);g.lineWidth=1;g.strokeStyle='rgba(200,160,60,.45)';g.strokeRect(10,10,w-20,h-20);});}
function olWarTex(){return tex('olWar',128,128,(g,w,h)=>{g.fillStyle='#6a4a3a';g.fillRect(0,0,w,h);for(let i=0;i<300;i++){const v=70+Math.random()*50|0;g.fillStyle=`rgba(${v+30},${v},${v-20},.5)`;g.fillRect(Math.random()*w,Math.random()*h,2,2);}
  for(let i=0;i<8;i++){g.fillStyle='rgba(120,20,10,.25)';g.beginPath();g.arc(Math.random()*w,Math.random()*h,4+Math.random()*10,0,7);g.fill();}});}
function olSandTex(){return tex('olSand',128,128,(g,w,h)=>{g.fillStyle='#d8c8a0';g.fillRect(0,0,w,h);for(let i=0;i<400;i++){g.fillStyle=`rgba(${150+Math.random()*80|0},${140+Math.random()*60|0},110,.4)`;g.fillRect(Math.random()*w,Math.random()*h,1,1);}
  g.strokeStyle='rgba(90,200,220,.35)';g.lineWidth=2;for(let i=0;i<4;i++){g.beginPath();g.arc(w/2,h/2,12+i*16,0,7);g.stroke();}});}
function olHellTex(){return tex('olHell',128,128,(g,w,h)=>{g.fillStyle='#14101a';g.fillRect(0,0,w,h);for(let i=0;i<40;i++){g.strokeStyle=`rgba(60,255,140,${Math.random()*.35})`;g.lineWidth=1+Math.random()*2;g.beginPath();let x=Math.random()*w,y=Math.random()*h;g.moveTo(x,y);
  for(let k=0;k<4;k++){x+=(Math.random()-.5)*30;y+=(Math.random()-.5)*30;g.lineTo(x,y);}g.stroke();}});}
function olSky(top,bot,stars){return tex('olSky'+top+bot,128,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,top);gr.addColorStop(1,bot);g.fillStyle=gr;g.fillRect(0,0,w,h);
  if(stars)for(let i=0;i<120;i++){g.fillStyle=`rgba(200,255,220,${Math.random()*.6})`;g.fillRect(Math.random()*w,Math.random()*h,1,1);}
  else for(let i=0;i<34;i++){g.fillStyle=`rgba(255,255,255,${.2+Math.random()*.35})`;g.beginPath();g.ellipse(Math.random()*w,h*.35+Math.random()*h*.6,10+Math.random()*30,4+Math.random()*8,0,0,7);g.fill();}});}
const olPut=(g,m,x,z,s,ry,y)=>withMdl(m,()=>{const o=mdlClone(m);o.position.set(x,y||0,z);o.scale.setScalar(s||1);o.rotation.y=ry||0;g.add(o);});
/* ---------- Der Olymp (Hub) ---------- */
const OL_AR={kriegsfeld:{god:'ares',at:[-46,-6]},meerestempel:{god:'poseidon',at:[46,-6]},unterwelt:{god:'hades',at:[-34,36]},gipfel:{god:'zeus',at:[0,-38]}};
irRoom({id:'olymp',name:'Der Olymp',w:140,d:140,h:90,fog:'#d8e8ff',wall:()=>olSky('#3a6ad8','#fff4e0'),floor:olFloorTex,
  deco:(R_,g)=>{g.add(new THREE.HemisphereLight(0xffffff,0xb0c0e0,.55));const dl=new THREE.DirectionalLight(0xfff4e0,.45);dl.position.set(30,80,40);g.add(dl);
    olPut(g,'olymp_thron',0,-56,1.6);irCol(R_,0,-56,9);
    const fz=(x,z)=>Math.atan2(-x,-z);
    olPut(g,'olymp_tempel',-50,-8,1.15,fz(-50,-8)+PI*0);irCol(R_,-50,-8,12);olPut(g,'olymp_tempel',50,-8,1.15,fz(50,-8));irCol(R_,50,-8,12);
    olPut(g,'hades_tor',-36,40,1.1,fz(-36,40));for(const s of[-1,1])irCol(R_,-36+s*4,40-s*3.6,1.6);
    for(let i=0;i<14;i++){const a=i/14*TAU+.1,x=Math.sin(a)*62,z=Math.cos(a)*62;if(z>50&&Math.abs(x)<14)continue;olPut(g,'olymp_saeule',x,z,1.2);irCol(R_,x,z,1.2);}
    for(let i=0;i<10;i++){const a=i/10*TAU;olPut(g,'olymp_wolke',Math.sin(a)*R(30,60),Math.cos(a)*R(30,60),R(2,3.5),R(0,TAU),R(28,50));}
    for(let i=0;i<8;i++){const a=i/8*TAU+.3;olPut(g,'olymp_wolke',Math.sin(a)*67,Math.cos(a)*67,R(1.6,2.4),R(0,TAU),-1);}
    const lab=(t,c,x,z)=>{const l=labelSprite(t,c,300);l.position.set(x,9,z);g.add(l);};
    lab('Kriegsfeld des Ares','#ff8a6a',-38,-4);lab('Meerestempel des Poseidon','#7af0ff',38,-4);lab('Tor zur Unterwelt','#7dff9a',-30,34);
    for(const[k,A]of Object.entries(OL_AR)){if(k==='gipfel')continue;const c=A.god==='ares'?0xff6a3a:A.god==='poseidon'?0x5ad8ff:0x3aff8a;const gl=glow(c,9);gl.position.set(A.at[0],3,A.at[1]);g.add(gl);R_['gl'+k]=gl;
      inter.push({x:R_.x+A.at[0],z:R_.z+A.at[1],r:3.6,label:A.god==='ares'?'Ins Kriegsfeld':A.god==='poseidon'?'In den Meerestempel':'Hinab in die Unterwelt',fn:()=>olEnter(k)});}
    const ze=irNpc(R_,'zeus_ol',NG.ze+', Vater der Götter',0,-44,0,()=>talkZeus(),210);ze.scale.setScalar(3.1);ze.userData.mh=9;R_.zeus=ze;
    irNpc(R_,'hermes_ol',NG.he,8,58,PI,()=>talkHermesOl(),200);},
  tick:(R_,dt)=>{for(const k of['kriegsfeld','meerestempel','unterwelt']){const gl=R_['gl'+k];if(gl)gl.visible=(F.ol|0)>=2&&!olG()[OL_AR[k].god];}if(R_.zeus)R_.zeus.visible=!GD.e;},
  enter:()=>{if((F.ol|0)===1&&!F.olIn){F.olIn=1;setTimeout(()=>dialog([[N.nar,'Wolken unter den Füßen. Marmor, so weiß, dass es in den Augen kitzelt. Säulen mit Feuer obendrauf. Und ganz hinten ein Thron, so groß wie ein Haus.'],[NG.he,'Willkommen auf dem Olymp. Fass nichts an. Papa sitzt da hinten.']]),900);}}});
function talkHermesOl(){const n=NG.he;dialog([[n,(F.ol|0)<4?'Tipp vom Schnellsten: Ares stürmt geradeaus, Poseidon hasst Leute, die hoch stehen, und von Hades hältst du Abstand. Viel Abstand.':'Du hast Papa auf den Hintern gesetzt. Das erzähle ich noch in tausend Jahren.'],[n,'Soll ich dich runterbringen? Geh einfach durch das Tor hinter mir.']]);}
function talkZeus(){const n=NG.ze,c=F.ol|0;
  if(c===1){dialog([[n,'SO. DAS IST ER ALSO. DER STERBLICHE MIT DEM HUT.'],[N.fen,'Äh. Hallo. Schöner Thron.'],
      [n,'Du hast einen Sternenfresser zerrissen, der älter ist als meine Großeltern. Du hast ein Ding aus dem Nichts erschlagen, das selbst ich nicht ansehen mag.'],
      [n,'Die Schicksalsschwestern haben gesprochen: Ein Sterblicher mit Hut bringt den Himmel ins Wanken. Ich habe einmal Titanen vom Himmel gestoßen, kleiner Mann. Ich warte nicht, bis es wieder passiert.'],
      [N.fen,'Ich will gar nichts ins Wanken bringen! Ich will nur, dass Sol nicht mehr so komisch guckt.'],
      [n,'Das sagen sie alle. Beweise es. Mein Sohn Ares, mein Bruder Poseidon, mein Bruder Hades: Jeder von ihnen wird dich prüfen. Bestehst du, trittst du vor mich.'],
      [n,'Fällst du, bist du nur ein weiterer Hut im Wind.']],()=>{F.ol=2;save();toast('Besteh die drei Götter: Ares, Poseidon, Hades');});return;}
  if(c===2){dialog(say(n,olObj()));return;}
  if(c===3){dialog([[n,'Ares geschlagen. Poseidon nass gemacht. Hades … sogar Hades.'],[n,'Dann bleibt nur noch einer. Komm mit auf den Gipfel, Sterblicher. Dort oben gibt es keine Weissagungen. Nur Donner.']],()=>olEnter('gipfel'));return;}
  if(c>=4){dialog([[n,'Hm. Der Hut. Weißt du, ich habe mir auch einen bestellt. Hera sagt, er steht mir nicht.'],[n,'Geh zu Sol. Die Fratze wartet nicht.']]);return;}
  dialog(say(n,'…'));}
/* ---------- Raumwechsel auf dem Olymp ---------- */
function olGo(id){const back=IR.back||{x:HERM.x+2,z:HERM.z+3,ry:0},cur=IR.rooms[IR.on];IR.rooms[id].out=IR.rooms[id].out||back;if(cur){cur.g.visible=false;IR.on=null;if(cur.leave)cur.leave(cur);}enterRoom(id);IR.back=back;}
function olEnter(k){const A=OL_AR[k];if((F.ol|0)<2){toast('Zeus will dich zuerst sehen.');return;}if(k==='gipfel'){if((F.ol|0)!==3)return;}
  else if(olG()[A.god]){toast(A.god==='ares'?'Ares schmollt in seinem Tempel.':A.god==='poseidon'?'Poseidon trocknet sich ab. Er will dich nicht sehen.':'Hades hat das Tor von innen zugesperrt.');return;}
  flash('#ffffff',.8);olGo(k);}
{const _lr=leaveRoom;leaveRoom=function(){const id=IR.on;if(OL_AR[id]){const at=OL_AR[id].at;olGo('olymp');const H_=IR.rooms.olymp;player.pos.set(H_.x+at[0],0,H_.z+at[1]+(id==='gipfel'?10:5));player.check.copy(player.pos);return;}_lr();};}
/* ---------- Kampfräume ---------- */
function olArena(id,name,w,fog,wall,floor,deco){irRoom({id,name,w,d:w,h:50,fog,wall,floor,deco,enter:R_=>{const k=OL_AR[id].god;if(k==='zeus'?(F.ol|0)===3:!olG()[k])setTimeout(()=>godSpawn(k,R_),1400);},leave:()=>godClear()});}
olArena('kriegsfeld','Das Kriegsfeld des Ares',72,'#5a2a1a',()=>olSky('#2a0a06','#c86a3a'),olWarTex,(R_,g)=>{g.add(new THREE.HemisphereLight(0xffd0b0,0x5a2010,.8));
  for(let i=0;i<30;i++){const x=R(-32,32),z=R(-32,32);if(Math.hypot(x,z)<10)continue;const s=P(G.cyl,M('olSpear',()=>lam({color:0x5a3a20})),g,x,1.2,z,.06,2.6,.06);s.rotation.set(R(-.4,.4),0,R(-.4,.4));}
  for(let i=0;i<8;i++){const a=i/8*TAU;olPut(g,'olymp_saeule',Math.sin(a)*33,Math.cos(a)*33,.9);}const l=new THREE.PointLight(0xff8a4a,1.4,90,1);l.position.set(0,20,0);g.add(l);});
olArena('meerestempel','Der Meerestempel des Poseidon',80,'#1a5a7a',()=>olSky('#0a2a5a','#5ad8e8'),olSandTex,(R_,g)=>{g.add(new THREE.HemisphereLight(0xc8f0ff,0x2a5a6a,.85));
  const sea=new THREE.Mesh(G.plane,new THREE.MeshBasicMaterial({color:0x2a8ab8,transparent:true,opacity:.75,depthWrite:false}));sea.rotation.x=-PI/2;sea.scale.set(80,22,1);sea.position.set(0,.12,-29);g.add(sea);R_.sea=sea;
  const fl=new THREE.Mesh(G.plane,new THREE.MeshBasicMaterial({color:0x3aa0d0,transparent:true,opacity:.55,depthWrite:false}));fl.rotation.x=-PI/2;fl.scale.set(80,80,1);fl.position.y=-1;g.add(fl);R_.flood=fl;
  R_.safe=[[-20,10],[20,10],[0,26]];for(const[x,z]of R_.safe){const m=new THREE.Mesh(new THREE.RingGeometry(3.4,4,40),new THREE.MeshBasicMaterial({color:0xfff2c8,transparent:true,opacity:.75,side:THREE.DoubleSide,depthWrite:false}));m.rotation.x=-PI/2;m.position.set(x,.2,z);g.add(m);
    const sh=P(G.sph,M('olShell',()=>lam({color:0xffd8c8,emissive:0x302010})),g,x,.4,z,.8,.4,.8);}
  for(let i=0;i<6;i++){olPut(g,'olymp_saeule',-36+i*14.4,-16,.8);}const l=new THREE.PointLight(0x7af0ff,1.3,100,1);l.position.set(0,24,0);g.add(l);});
olArena('unterwelt','Die Unterwelt',72,'#0a140e',()=>olSky('#000000','#0a3a1a',true),olHellTex,(R_,g)=>{g.add(new THREE.HemisphereLight(0x8affb0,0x0a0a10,.6));
  for(let i=0;i<10;i++){const a=i/10*TAU;const gl=glow(0x3aff8a,5);gl.position.set(Math.sin(a)*32,2,Math.cos(a)*32);g.add(gl);P(G.cyl,M('olHellP',()=>lam({color:0x1a1622})),g,Math.sin(a)*32,.8,Math.cos(a)*32,.8,1.6,.8);}
  olPut(g,'hades_tor',0,-33,1);const ring=new THREE.Mesh(new THREE.RingGeometry(1,1.06,80),new THREE.MeshBasicMaterial({color:0x3aff8a,transparent:true,opacity:.0,side:THREE.DoubleSide,depthWrite:false}));ring.rotation.x=-PI/2;ring.position.y=.15;g.add(ring);R_.styx=ring;
  const out=new THREE.Mesh(new THREE.RingGeometry(1,60,80),new THREE.MeshBasicMaterial({color:0x1aff6a,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false}));out.rotation.x=-PI/2;out.position.y=.1;g.add(out);R_.styxO=out;
  for(const[x,z,c]of[[0,0,0x3aff8a],[-20,20,0x2aff6a]]){const l=new THREE.PointLight(c,1.2,80,1.1);l.position.set(x,14,z);g.add(l);}});
olArena('gipfel','Der Gipfel des Olymp',80,'#3a4a6a',()=>olSky('#0a1030','#6a7ab8'),olFloorTex,(R_,g)=>{g.add(new THREE.HemisphereLight(0xd0e0ff,0x303050,.75));
  for(let i=0;i<12;i++){const a=i/12*TAU;olPut(g,'olymp_wolke',Math.sin(a)*37,Math.cos(a)*37,R(1.6,2.4),R(0,TAU),-1.5);}
  for(let i=0;i<6;i++){const a=i/6*TAU+.5;olPut(g,'olymp_saeule',Math.sin(a)*30,Math.cos(a)*30,1);}const l=new THREE.PointLight(0xbfe0ff,1.4,100,1);l.position.set(0,26,0);g.add(l);R_.light=l;});
/* ---------- Die Götter im Kampf ---------- */
const GD={e:null,id:null,adds:[],waves:[],won:0,tether:null,whirl:null,flood:0,styx:0,lines:[]};
const GODS={
  ares:{n:'Ares, Gott des Krieges',m:'gott_ares',room:'kriegsfeld',h:7.6,c:0xff5a2a,cs:'#ff7a4a',hp:pd=>Math.max(45000,Math.round(pd*420)),sp:4.4,band:[3.5,6],cd:[2.6,2.2,1.8],
    pool:ph=>ph===1?['hieb','ansturm','speere','hieb']:ph===2?['hieb','ansturm','schild','speere','hopliten']:['ansturm','hieb','schild','speere','hopliten','ansturm'],
    phT:['Ares brüllt! Schattenhopliten antworten.','Ares\' Speer fängt Feuer. Er wird rasend!'],
    intro:[['Ares','Endlich! Ein Gegner, der nicht wegrennt. Noch nicht.'],['Ares','Mein Vater hat Angst vor dir. Ich nicht. Ich hab vor gar nichts Angst. Außer vor Mama.'],[N.fen,'Können wir das nicht ausdiskutieren?'],['Ares','NEIN!']],
    win:[['Ares','Unmöglich. Ein Hut. Ein HUT hat mich umgehauen.'],['Ares','Nimm das hier. Meinen Zorn. Ich hab genug davon.']]},
  poseidon:{n:'Poseidon, Herr der Meere',m:'gott_poseidon',room:'meerestempel',h:13,c:0x3ad8ff,cs:'#5ad8ff',hp:pd=>Math.max(50000,Math.round(pd*450)),sp:3,band:[0,0],cd:[2.8,2.4,2],
    pool:ph=>ph===1?['dreizack','welle','fontaene','dreizack']:ph===2?['dreizack','welle','flut','strudel','fontaene']:['flut','dreizack','strudel','welle','fontaene','dreizack'],
    phT:['Poseidon lässt das Meer steigen! Die Muschelkreise sind sicher.','Poseidon tobt. Die Wellen kommen schneller!'],
    intro:[['Poseidon','Hrrrm. Du bist kleiner, als die Fische erzählt haben.'],['Poseidon','Mein Bruder schickt mich, einen Hut zu ertränken. Lächerlich. Aber Befehl ist Befehl.'],[N.fen,'Ich kann schwimmen! Glaube ich.']],
    win:[['Poseidon','Genug. Genug! Ich bin nass bis in den Bart, und nicht vom Meer.'],['Poseidon','Die Gezeiten sollen dich schützen, kleiner Mann. Du hast es verdient.']]},
  hades:{n:'Hades, Herr der Unterwelt',m:'gott_hades',room:'unterwelt',h:8,c:0x3aff8a,cs:'#5aff9a',hp:pd=>Math.max(50000,Math.round(pd*450)),sp:3.2,band:[10,16],cd:[2.8,2.4,2],float:1.2,
    pool:ph=>ph===1?['seele','feuer','schatten','feuer']:ph===2?['seele','styx','kette','feuer','schatten']:['styx','kette','seele','feuer','schatten','kette'],
    phT:['Der Styx steigt! Bleib in der Mitte!','Hades flackert zwischen den Schatten.'],
    intro:[['Hades','Ah. Der Sterbliche, der nicht stirbt. Du ahnst nicht, wie sehr mich das ärgert.'],['Hades','Ich zähle Seelen, weißt du. Jede einzelne. Deine fehlt mir noch.'],[N.fen,'Und dabei bleibt es auch!']],
    win:[['Hades','Interessant. Du bist zäher als die meisten Toten.'],['Hades','Nimm die Seelenernte. Und komm mich nicht so bald besuchen.']]},
  zeus:{n:'Zeus, Vater der Götter',m:'gott_zeus',room:'gipfel',h:9,c:0x9ad8ff,cs:'#bfe8ff',hp:pd=>Math.max(80000,Math.round(pd*650)),sp:3.6,band:[8,14],cd:[2.6,2.3,1.8],
    pool:ph=>ph===1?['blitz','donner','keil','aegis']:ph===2?['sturm','blitz','regen','keil','donner']:['zorn','sturm','donner','regen','keil','aegis'],
    phT:['Zeus steigt in den Sturm! Achte auf die Blitzbahnen.','Zeus wächst zu voller Größe. DER ZORN DES OLYMP!'],
    intro:[['Zeus','Hier oben bin ich nicht Vater. Nicht König. Nur Donner.'],['Zeus','Zeig mir, Sterblicher, ob die Weissagung lügt.'],[N.fen,'Ich hab wirklich nur einen Hut!']],
    win:null}};
function godSpawn(id,R_){if(GD.e||IR.on!==GODS[id].room)return;const G_=GODS[id],pd=Math.max(1,totalDmg()*dmgMul());GD.id=id;GD.won=0;
  const z0=id==='poseidon'?-30:-14,e=mdlEnemy(G_.m,R_.x,R_.z+z0,{kind:'god',name:G_.n,hp:G_.hp(pd),r:id==='poseidon'?5:3.2,hitY:G_.h*.6,speed:G_.sp,dmg:2,xp:Math.round(xpNeed(player.lv)*1.5),gold:id==='zeus'?12000:7000,ai:godAI,elite:1,noRespawn:1,aggro:1,aggroT:1e9,fbH:G_.h,fbW:id==='poseidon'?6:3});
  e.noDyn=1;e.cd=3;e.st='walk';e.t=0;e.combo=0;e.hitsT=[];e.gcd=8;e.ph=1;e.arm=0;e.mv=0;e.sc=1;GD.e=e;
  withMdl(G_.m,()=>{const c=e.g.children.filter(o=>o.type==='Group'||o.type==='Object3D').pop();if(!c)return;const bb=new THREE.Box3().setFromObject(c),sz=bb.getSize(new THREE.Vector3());c.scale.multiplyScalar(G_.h/Math.max(.01,sz.y));e.mdl=c;e.base=c.scale.x;});
  const aura=glow(G_.c,G_.h*1.3);aura.position.y=G_.h*.55;e.g.add(aura);e.aura=aura;showBoss(e);sfx('roar');flash(G_.cs,.4);CB.shake=Math.max(CB.shake,.8);
  if(typeof agBanner==='function')agBanner(id==='zeus'?'DER VATER DER GÖTTER':'GÖTTERPRÜFUNG',G_.n,G_.cs,3);setTimeout(()=>{if(GD.e===e)dialog(G_.intro);},1200);}
function godFace(e,tx,tz,dt,sp){const want=Math.atan2(tx-e.g.position.x,tz-e.g.position.z);let d=want-e.g.rotation.y;while(d>PI)d-=TAU;while(d<-PI)d+=TAU;e.g.rotation.y+=Math.max(-sp*dt,Math.min(sp*dt,d));}
function godAnim(e,dt){const w=Math.sin(time*6)*.45*e.mv;if(e.legLN){e.legLN.rotation.x=w;e.legRN.rotation.x=-w;}
  if(e.armRN){if(e.arm>0){e.arm-=dt;e.armRN.rotation.x=-2.5*Math.sin(Math.min(1,1-e.arm/.8)*PI);}else e.armRN.rotation.x*=Math.pow(.02,dt);}
  if(e.armLN)e.armLN.rotation.x=e.blk>0?-1.3:(e.armLN.rotation.x*Math.pow(.05,dt))-w*.3;}
function godAI(e,dt){const G_=GODS[GD.id];if(!G_||IR.on!==G_.room)return;const p=e.g.position,pp=player.pos,dx=pp.x-p.x,dz=pp.z-p.z,dist=Math.hypot(dx,dz)||1;e.t+=dt;e.cd-=dt;e.gcd-=dt;e.mv=0;
  const ph=e.hp>e.max*.66?1:e.hp>e.max*.33?2:3;if(ph!==e.ph){e.ph=ph;flash(G_.cs,.5);sfx('roar');CB.shake=Math.max(CB.shake,1);toast(G_.phT[ph-2]);if(GD.id==='zeus'&&ph===3)e.grow=1;}
  if(e.grow&&e.mdl&&e.sc<1.5){e.sc=Math.min(1.5,e.sc+dt*.4);e.mdl.scale.setScalar(e.base*e.sc);e.hitY=G_.h*.6*e.sc;}
  godAnim(e,dt);
  /* Sonderzustände */
  if(e.st==='dash'){const k=Math.min(1,e.t/1.1),sp=30*dt,ox=p.x,oz=p.z;p.x+=e.dv.x*sp;p.z+=e.dv.z*sp;constrain(p);e.mv=1.6;if(Math.random()<.6)burst(p.clone().setY(1),G_.c);
    if(!e.dh&&Math.hypot(pp.x-p.x,pp.z-p.z)<3.2){e.dh=1;hurt(olD(.18));if(typeof dyKnock==='function')dyKnock(p.x,p.z,24);}
    if(Math.abs(p.x-ox-e.dv.x*sp)>.01||Math.abs(p.z-oz-e.dv.z*sp)>.01){e.st='tired';e.t=-.8;CB.shake=Math.max(CB.shake,1);sfx('boom');burst(p.clone().setY(3),0xffd040);toast('Ares rammt die Wand und sieht Sterne! Jetzt!');return;}
    if(k>=1){e.st='walk';e.t=0;}return;}
  if(e.st==='dwind'){godFace(e,e.dt_.x,e.dt_.z,dt,10);if(e.t>.9){e.st='dash';e.t=0;e.dh=0;sfx('roar');}return;}
  if(e.st==='tired'){if(GD.id==='poseidon')p.y+=(-3.5-p.y)*Math.min(1,dt*3);else if(G_.float)p.y+=(0-p.y)*Math.min(1,dt*3);e.g.rotation.z=Math.sin(time*4)*.08;if(e.t>3.2){e.st='walk';e.t=0;e.g.rotation.z=0;}return;}
  if(e.blk>0){e.blk-=dt;godFace(e,pp.x,pp.z,dt,1.1);const fx=Math.sin(e.g.rotation.y),fz=Math.cos(e.g.rotation.y),dot=(dx*fx+dz*fz)/dist;e.shield=dot>.15;
    if(e.blk<=0){e.shield=false;toast('Ares senkt den Schild.');}return;}
  /* Panzer gegen Dauerfeuer */
  e.hitsT=e.hitsT.filter(t=>time-t<2.5);if(e.st!=='guard'&&e.hitsT.length>=6&&e.gcd<=0){e.st='guard';e.t=0;e.shield=true;e.hitsT=[];if(typeof dyMark==='function')dyMark(p.x,0,p.z,8,2.3);
    toast(GD.id==='poseidon'?'Wasserkuppel! Geh auf Abstand!':GD.id==='hades'?'Schattenmantel! Geh auf Abstand!':GD.id==='zeus'?'Die Ägis! Geh auf Abstand!':'Bronzewall! Geh auf Abstand!');}
  if(e.st==='guard'){if(e.t>2.3){e.st='walk';e.shield=false;e.gcd=10;sfx('boom');CB.shake=Math.max(CB.shake,.7);burst(p.clone().setY(3),G_.c);if(Math.hypot(pp.x-p.x,pp.z-p.z)<8.4){hurt(olD(.16));if(typeof dyKnock==='function')dyKnock(p.x,p.z,20);}}return;}
  /* Bewegung */
  if(GD.id==='poseidon'){const R_=IR.rooms.meerestempel;p.y+=(-1-p.y)*Math.min(1,dt*2);const tx=Math.max(R_.x-30,Math.min(R_.x+30,pp.x));p.x+=Math.sign(tx-p.x)*Math.min(Math.abs(tx-p.x),G_.sp*dt);p.z=R_.z-30;godFace(e,pp.x,pp.z,dt,2);e.mv=.4;}
  else{godFace(e,pp.x,pp.z,dt,5);const[a,b]=G_.band;let mv=0;if(dist>b)mv=1;else if(dist<a)mv=-1;const sp=G_.sp*(ph===3?1.25:1);if(mv){p.x+=dx/dist*sp*dt*mv;p.z+=dz/dist*sp*dt*mv;e.mv=1;}constrain(p);
    if(G_.float)p.y+=(G_.float+Math.sin(time*1.6)*.5-p.y)*Math.min(1,dt*2);else if(GD.id==='zeus')p.y+=((ph===2?3.5:0)+Math.sin(time*1.4)*(ph===2?.6:0)-p.y)*Math.min(1,dt*2);else p.y=0;}
  if(e.cd<=0){e.combo++;if(e.combo%4===0&&GD.id!=='ares'){e.st='tired';e.t=0;e.cd=4.2;toast(GD.id==='poseidon'?'Der Dreizack steckt im Sand fest! Poseidon beugt sich herunter. Jetzt!':GD.id==='hades'?'Hades sammelt neue Seelen und ist schutzlos. Jetzt!':'Zeus muss Luft holen. Jetzt!');return;}
    const a=pick(G_.pool(ph));e.cd=G_.cd[ph-1];godAttack(e,a);}}
function olAlive(e){return GD.e===e&&e.hp>0&&state!=='dead';}
function olBlast(e,x,z,r,delay,f,col,fx){if(typeof dyMark==='function')dyMark(x,0,z,r,delay/1000);setTimeout(()=>{if(!olAlive(e))return;if(fx)fx(x,z);else burst(new THREE.Vector3(x,1,z),col);if(Math.hypot(player.pos.x-x,player.pos.z-z)<r+.3&&state==='play')hurt(olD(f));},delay);}
function olBoltFx(x,z,col){const m=new THREE.Mesh(G.cyl,new THREE.MeshBasicMaterial({color:col||0xe8f6ff,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false}));m.scale.set(.5,40,.5);m.position.set(x,20,z);world.add(m);
  const gl=glow(col||0x9ad8ff,6);gl.position.set(x,1,z);world.add(gl);setTimeout(()=>{world.remove(m);world.remove(gl);},220);burst(new THREE.Vector3(x,1,z),col||0x9ad8ff);sfx('thunder');}
function olWave(e,col,sp,f){const p=e.g.position,m=new THREE.Mesh(new THREE.RingGeometry(.9,1,64),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.85,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));
  m.rotation.x=-PI/2;m.position.set(p.x,.4,p.z);world.add(m);GD.waves.push({m,t:0,x:p.x,z:p.z,hit:0,sp:sp||12,f:f||.13});sfx('boom');}
function olShots(e,n,sp,col,f,spread,y){const from=e.g.position.clone().setY(e.g.position.y+(y||GODS[GD.id].h*.6)),base=leadDir(from,sp,1);for(let k=0;k<n;k++)enemyShot(from,base.clone().applyAxisAngle(_UPV,(k-(n-1)/2)*(spread||.15)).multiplyScalar(sp),col,1.2,0,olD(f));sfx('mshot');}
function olHint(k,t){GD.h=GD.h||{};if(GD.h[k])return;GD.h[k]=1;toast(t);}
function godAttack(e,a){const G_=GODS[GD.id],R_=IR.rooms[G_.room],p=e.g.position,pp=player.pos;e.arm=.8;
  switch(a){
  /* Ares */
  case'hieb':{const fx=Math.sin(e.g.rotation.y),fz=Math.cos(e.g.rotation.y);olBlast(e,p.x+fx*4,p.z+fz*4,4.6,750,.17,G_.c);if(e.ph===3)setTimeout(()=>{if(olAlive(e))olWave(e,0xff6a2a,13,.12);},800);sfx('swing');break;}
  case'ansturm':{const dx=pp.x-p.x,dz=pp.z-p.z,l=Math.hypot(dx,dz)||1;e.dv={x:dx/l,z:dz/l};e.dt_={x:pp.x,z:pp.z};e.st='dwind';e.t=0;e.arm=0;
    for(let k=1;k<=5;k++)if(typeof dyMark==='function')dyMark(p.x+e.dv.x*k*5,0,p.z+e.dv.z*k*5,2.6,.9);olHint('ansturm','Ares senkt den Kopf … Ansturm! Weich zur Seite aus. Lass ihn gegen die Wand rennen!');break;}
  case'speere':{for(let k=0;k<7;k++){const an=k/7*TAU,r=k?R(2.5,5):0;olBlast(e,pp.x+Math.sin(an)*r,pp.z+Math.cos(an)*r,2.4,1100+k*90,.12,0xffa040,(x,z)=>{const s=P(G.cyl,M('olSpearF',()=>basic(0xffc080)),world,x,1.3,z,.12,2.6,.12);setTimeout(()=>world.remove(s),400);burst(new THREE.Vector3(x,1,z),0xff8a3a);});}sfx('zap');olHint('speere','Speerregen! Raus aus den Kreisen.');break;}
  case'schild':{e.blk=4.5;e.arm=0;olHint('schild','Ares hebt den Schild. Von vorn prallt alles ab. Geh hinter ihn!');sfx('clang');break;}
  case'hopliten':{if(GD.adds.filter(o=>o.hp>0).length>=4){godAttack(e,'speere');return;}for(let k=0;k<3;k++){const an=R(0,TAU),x=p.x+Math.sin(an)*7,z=p.z+Math.cos(an)*7,o=ghostE(x,z,{name:'Schattenhoplit',hp:Math.round(Math.max(1,totalDmg()*dmgMul())*6),xp:20,gold:5});o.noRespawn=1;o.aggro=1;o.aggroT=1e9;GD.adds.push(o);burst(new THREE.Vector3(x,2,z),0xff4a2a);}toast('Schattenhopliten!');break;}
  /* Poseidon */
  case'dreizack':{const dx=pp.x-p.x,dz=pp.z-p.z,base=Math.atan2(dx,dz);for(const s of[-.22,0,.22])for(let k=1;k<=6;k++){const an=base+s,d=6+k*5;olBlast(e,p.x+Math.sin(an)*d,p.z+Math.cos(an)*d,2.3,1000+k*70,.14,0x5ad8ff);}sfx('zap');olHint('dreizack','Dreizack! Drei Bahnen. Stell dich dazwischen.');break;}
  case'welle':{olWave(e,0x5ad8ff,e.ph===3?15:12,.14);olHint('welle','Flutwelle! Spring drüber!');break;}
  case'fontaene':{olShots(e,e.ph===1?9:13,19,0x7af0ff,.09,.13,8);break;}
  case'flut':{if(GD.flood>0){godAttack(e,'welle');return;}GD.flood=7.5;olHint('flut','Das Meer steigt! Rein in einen Muschelkreis!');sfx('rumble');break;}
  case'strudel':{if(GD.whirl){godAttack(e,'dreizack');return;}const m=new THREE.Mesh(new THREE.RingGeometry(.5,6,40,1,0,5.5),new THREE.MeshBasicMaterial({color:0x2a9ad8,transparent:true,opacity:.6,side:THREE.DoubleSide,depthWrite:false}));m.rotation.x=-PI/2;m.position.set(pp.x,.18,pp.z);world.add(m);
    GD.whirl={m,x:pp.x,z:pp.z,t:0};olHint('strudel','Strudel! Lauf gegen den Sog an.');break;}
  /* Hades */
  case'seele':{if(GD.tether){godAttack(e,'feuer');return;}const m=new THREE.Mesh(G.cyl,new THREE.MeshBasicMaterial({color:0x3aff8a,transparent:true,opacity:.7,blending:THREE.AdditiveBlending,depthWrite:false}));world.add(m);GD.tether={m,t:0,tick:0};
    olHint('seele','Hades saugt an deiner Seele! Lauf weit weg, bis die Kette reißt.');sfx('hum');break;}
  case'feuer':{for(let k=0;k<12;k++){const an=k*.8+R(0,.3),d=3+k*2.2;olBlast(e,p.x+Math.sin(an)*d,p.z+Math.cos(an)*d,2.4,700+k*120,.12,0x3aff8a);}sfx('fire');break;}
  case'schatten':{if(GD.adds.filter(o=>o.hp>0).length>=4){godAttack(e,'feuer');return;}for(let k=0;k<3;k++){const an=R(0,TAU),x=p.x+Math.sin(an)*7,z=p.z+Math.cos(an)*7,o=ghostE(x,z,{name:'Verlorene Seele',hp:Math.round(Math.max(1,totalDmg()*dmgMul())*6),xp:20,gold:5});o.noRespawn=1;o.aggro=1;o.aggroT=1e9;GD.adds.push(o);burst(new THREE.Vector3(x,2,z),0x3aff8a);}toast('Verlorene Seelen steigen auf!');break;}
  case'kette':{GD.pull={t:0,x:p.x,z:p.z};olHint('kette','Seelenkette! Er zieht dich heran. Gleich kommt der Stoß: spring!');setTimeout(()=>{if(olAlive(e))olWave(e,0x3aff8a,13,.15);},1500);sfx('clang');break;}
  case'styx':{if(GD.styx>0){godAttack(e,'kette');return;}GD.styx=9;olHint('styx','Der Styx flutet die Ränder! Bleib in der Mitte!');sfx('rumble');break;}
  /* Zeus */
  case'blitz':{const n=e.ph===3?7:5;for(let k=0;k<n;k++)setTimeout(()=>{if(!olAlive(e))return;const x=player.pos.x+R(-1.5,1.5),z=player.pos.z+R(-1.5,1.5);olBlast(e,x,z,2.6,800,.13,0x9ad8ff,(x,z)=>olBoltFx(x,z));},k*380);olHint('blitz','Blitze! Bleib in Bewegung.');break;}
  case'donner':{olWave(e,0xbfe8ff,14,.14);flash('#e8f4ff',.3);olHint('donner','Donnerschlag! Spring über die Welle!');break;}
  case'keil':{for(let v=0;v<3;v++)setTimeout(()=>{if(olAlive(e))olShots(e,1,32,0xe8f6ff,.12,0);},v*300);break;}
  case'aegis':{e.st='guard';e.t=0;e.shield=true;e.hitsT=[];if(typeof dyMark==='function')dyMark(p.x,0,p.z,8,2.3);toast('Die Ägis! Zeus wird unverwundbar. Geh auf Abstand!');break;}
  case'sturm':{const an=R(0,PI),cx=pp.x,cz=pp.z,ux=Math.sin(an),uz=Math.cos(an),vx=-uz,vz=ux;for(const off of[-7,0,7])for(let k=-6;k<=6;k++){const x=cx+vx*off+ux*k*4,z=cz+vz*off+uz*k*4;
      if(Math.abs(x-R_.x)>38||Math.abs(z-R_.z)>38)continue;olBlast(e,x,z,2,1000+Math.abs(k)*40,.15,0x9ad8ff,(x,z)=>olBoltFx(x,z));}olHint('sturm','Blitzbahnen! Stell dich zwischen die Linien.');break;}
  case'regen':{for(let k=0;k<14;k++)olBlast(e,R_.x+R(-34,34),R_.z+R(-34,34),3,900+k*110,.12,0x9ad8ff,(x,z)=>olBoltFx(x,z));olBlast(e,pp.x,pp.z,3,1000,.12,0x9ad8ff,(x,z)=>olBoltFx(x,z));break;}
  case'zorn':{godAttack(e,'blitz');setTimeout(()=>{if(olAlive(e))godAttack(e,'donner');},1400);setTimeout(()=>{if(olAlive(e))godAttack(e,'keil');},2400);break;}}}
{const _oh=onHit;onHit=function(e,v,crit){const r=_oh.apply(this,arguments);if(e&&e===GD.e)e.hitsT.push(time);return r;};}
/* Schilde von Göttern und Unding halten auch Flächenzauber auf */
{const _sp=spellHit;spellHit=function(e,d,pos){if(e&&e.shield&&e.hp>0&&(e.kind==='god'||e.kind==='ud')){burst((pos||e.g.position).clone(),0xffd040);return;}_sp(e,d,pos);};}
ANIM.olymp=dt=>{if(OLS.tide>0)OLS.tide-=dt;if(OLS.zeus>0)OLS.zeus-=dt;
  for(let i=GD.waves.length-1;i>=0;i--){const w=GD.waves[i];w.t+=dt;const r=.5+w.t*w.sp;w.m.scale.set(r,r,1);w.m.material.opacity=Math.max(0,.85-w.t*.22);
    const d=Math.hypot(player.pos.x-w.x,player.pos.z-w.z);if(!w.hit&&Math.abs(d-r)<1.1&&player.pos.y<1.1&&state==='play'){w.hit=1;hurt(olD(w.f));}if(r>48||!GD.e){world.remove(w.m);GD.waves.splice(i,1);}}
  const e=GD.e;if(!e)return;const G_=GODS[GD.id],R_=IR.rooms[G_.room];
  if(IR.on!==G_.room){godClear();return;}
  /* Poseidon: Flut und Strudel */
  if(R_.flood){if(GD.flood>0){GD.flood-=dt;const up=GD.flood>6?0:GD.flood>1?1:GD.flood;R_.flood.position.y+=((up?.55:-1)-R_.flood.position.y)*Math.min(1,dt*2.5);
      if(GD.flood<6&&GD.flood>1&&state==='play'){const safe=R_.safe.some(([x,z])=>Math.hypot(player.pos.x-R_.x-x,player.pos.z-R_.z-z)<4);GD.fT=(GD.fT||0)-dt;if(!safe&&GD.fT<=0){GD.fT=.8;hurt(olD(.06));}}}
    else R_.flood.position.y+=(-1-R_.flood.position.y)*Math.min(1,dt*2);}
  if(GD.whirl){const W=GD.whirl;W.t+=dt;W.m.rotation.z+=dt*4;const dx=W.x-player.pos.x,dz=W.z-player.pos.z,d=Math.hypot(dx,dz)||1;if(d<14&&state==='play'){player.pos.x+=dx/d*Math.min(d,6.5*dt);player.pos.z+=dz/d*Math.min(d,6.5*dt);constrain(player.pos);}
    if(d<2.2&&(W.hT=(W.hT||0)-dt)<=0){W.hT=.6;hurt(olD(.06));}if(W.t>6){world.remove(W.m);GD.whirl=null;}}
  /* Hades: Seelenkette, Zug, Styx */
  if(GD.tether){const T_=GD.tether;T_.t+=dt;const a=e.g.position.clone().setY(e.g.position.y+5),b=player.pos.clone().setY(player.pos.y+1.2),dir=b.clone().sub(a),L=dir.length();
    T_.m.position.copy(a).addScaledVector(dir,.5);T_.m.scale.set(.25,L,.25);T_.m.quaternion.setFromUnitVectors(_UPV,dir.normalize());T_.m.material.opacity=.5+Math.sin(time*20)*.2;
    const hd=Math.hypot(player.pos.x-e.g.position.x,player.pos.z-e.g.position.z);T_.tick-=dt;if(T_.tick<=0&&state==='play'){T_.tick=.5;hurt(olD(.04));e.hp=Math.min(e.max,e.hp+e.max*.006);}
    if(hd>22||T_.t>5){world.remove(T_.m);GD.tether=null;if(hd>22)toast('Die Kette reißt!');}}
  if(GD.pull){GD.pull.t+=dt;const dx=GD.pull.x-player.pos.x,dz=GD.pull.z-player.pos.z,d=Math.hypot(dx,dz)||1;if(d>4&&state==='play'){player.pos.x+=dx/d*14*dt;player.pos.z+=dz/d*14*dt;constrain(player.pos);}if(GD.pull.t>1)GD.pull=null;}
  if(R_.styx){if(GD.styx>0){GD.styx-=dt;const k=GD.styx>7?(9-GD.styx)/2:GD.styx<1.5?GD.styx/1.5:1,r=34-22*k;R_.styx.scale.set(r,r,1);R_.styx.material.opacity=.9*Math.min(1,k*2);R_.styxO.scale.set(r/1,r/1,1);
      R_.styxO.material.opacity=.32*Math.min(1,k*2);const d=Math.hypot(player.pos.x-R_.x,player.pos.z-R_.z);GD.sT=(GD.sT||0)-dt;if(k>.6&&d>r&&GD.sT<=0&&state==='play'){GD.sT=.7;hurt(olD(.07));}}
    else{R_.styx.material.opacity=0;R_.styxO.material.opacity=0;}}
  if(GD.id==='hades'&&e.ph===3&&e.st==='walk'&&(GD.blinkT=(GD.blinkT||4)-dt)<=0){GD.blinkT=R(4,6);const p=e.g.position;burst(p.clone().setY(3),0x3aff8a);const an=R(0,TAU);p.x=R_.x+Math.sin(an)*R(8,20);p.z=R_.z+Math.cos(an)*R(8,20);burst(p.clone().setY(3),0x3aff8a);sfx('zap');}
  if(R_.light&&GD.id==='zeus')R_.light.intensity=1.2+(Math.random()<.02?3:0);
  if(e.hp<=0&&!GD.won){GD.won=1;godWin();}};
function godClear(){const e=GD.e;if(e&&e.hp>0){e.hp=0;world.remove(e.g);}for(const o of GD.adds)if(o.hp>0){o.hp=0;world.remove(o.g);}GD.adds=[];for(const w of GD.waves)world.remove(w.m);GD.waves=[];
  if(GD.tether){world.remove(GD.tether.m);GD.tether=null;}if(GD.whirl){world.remove(GD.whirl.m);GD.whirl=null;}GD.pull=null;GD.flood=0;GD.styx=0;
  const R1=IR.rooms.meerestempel,R2=IR.rooms.unterwelt;if(R1&&R1.flood)R1.flood.position.y=-1;if(R2&&R2.styx){R2.styx.material.opacity=0;R2.styxO.material.opacity=0;}
  GD.e=null;GD.won=0;if(activeBoss&&activeBoss.kind==='god'){activeBoss=null;$('boss').hidden=true;}}
function godWin(){const id=GD.id,G_=GODS[id],e=GD.e;for(const o of GD.adds)if(o.hp>0){o.hp=0;world.remove(o.g);}GD.adds=[];if(GD.tether){world.remove(GD.tether.m);GD.tether=null;}if(GD.whirl){world.remove(GD.whirl.m);GD.whirl=null;}GD.flood=0;GD.styx=0;
  flash('#ffffff',1);sfx('levelup');CB.slow=.25;CB.slowT=1.2;
  setTimeout(()=>{GD.e=null;GD.won=0;if(activeBoss&&activeBoss.kind==='god'){activeBoss=null;$('boss').hidden=true;}
    if(id==='zeus'){zeusFall();return;}
    olG()[id]=1;dialog(G_.win,()=>{const R_=IR.rooms[G_.room];dropItem(makeItem(13,4),R_.x,R_.z-4);grant(Math.round(xpNeed(player.lv)*.8),5000,'');
      if(typeof agBanner==='function')agBanner('GÖTTERGABE',GIFT[id].n+' · '+GIFT[id].d,G_.cs,4);
      if(ol3Done()&&(F.ol|0)===2){F.ol=3;setTimeout(()=>toast('Alle drei Götter sind besiegt. Zeus erwartet dich vor seinem Thron.'),4200);}save();});},1500);}
function zeusFall(){const n=NG.ze;dialog([[N.nar,'Zeus sinkt auf ein Knie. Der Donner verstummt. Zum ersten Mal seit sehr langer Zeit ist es auf dem Olymp ganz still.'],
    [n,'… Genug.'],[n,'Weißt du, warum ich Angst vor dir hatte, Fennick? Nicht wegen der Weissagung. Wegen dem, was an Sols Gesicht frisst.'],
    [n,'Die Fratze ist ein Splitter aus dem Nichts, wie dein Unding. Sie frisst Göttliches. Ich kann sie nicht berühren. Keiner von uns kann das. Aber du.'],
    [n,'Ein Sterblicher mit Hut bringt den Himmel ins Wanken. Vielleicht ist das gar keine Drohung. Vielleicht ist es eine Bitte.'],
    [N.fen,'Dann … helft ihr mir?'],[n,'Wir geben dir, was wir haben. Mein Donnerkeil soll in deinen Händen knistern. Und mein Sohn Hermes hat dir etwas für die Füße.'],
    [NG.he,'Meine zweitbesten Sandalen! Die besten behalte ich. Sei nicht beleidigt.'],[n,'Und jetzt geh. Sol wartet. Und wenn du die Fratze besiegst, kleiner Hut, dann trinken wir Nektar auf dich.']],
    ()=>{olG().zeus=1;F.ol=4;const it=hermesSandals();if(invFits(it))addItem(it);else dropItem(it,player.pos.x,player.pos.z);
      grant(Math.round(xpNeed(player.lv)*3),15000,'Kapitel 10 abgeschlossen: Der Zorn des Olymp');if(typeof agBanner==='function')agBanner('KAPITEL 10 GESCHAFFT','Göttergabe: Donnerkeil · Flügelsandalen des Hermes','#bfe8ff',4.5);save();
      setTimeout(()=>toast(player.lv>=SO_LV?'Sol Glutbart ruft dich von seinem Dach in Butterbühl. Etwas stimmt nicht mit seinem Gesicht.':`Werde Stufe ${SO_LV}. Dann ruft dich Sol Glutbart.`),5000);});}
MAP_POI.push(['Hermes · Zum Olymp',HERM.x,HERM.z,'city']);
