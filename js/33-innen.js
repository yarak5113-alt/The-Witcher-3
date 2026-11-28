/* Der Fluch der Sonnenfratze — 33-innen.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===================== BEGEHBARE GEBÄUDE =====================
   Innenräume liegen abseits der Karte (x ≥ 6400, je Raum 150 m versetzt). Eine Tür draußen bringt dich hinein, eine Tür drinnen wieder hinaus.
   Wände sind eine nach innen gedrehte Kiste (BackSide): Gerät die Kamera hinter eine Wand, sieht sie trotzdem in den Raum.
   Räume: Rathaus von Butterbühl (Bürgermeister Quirin, Ratsschreiberin Edeltraud), Gasthaus „Zum Schiefen Krug“ (Wirt Bartholomäus),
   in Aschwend das Haus des Vorstehers (Brandolf Aschenbart) und die Kapelle mit dem Paktfeuer.
   Nebenquests: „Die verschwundene Steuerkasse“ (Edeltraud) und „Das Fass der Fässer“ (Wirt). Blender-Figuren: npc_quirin, npc_edeltraud, npc_wirt, npc_brandolf, npc_hilde. */
const IR={on:null,rooms:{},back:null,list:[]},ROOMX=6400;
Object.assign(NPC_MDL,{quirin:'npc_quirin',quirin_in:'npc_quirin',edeltraud:'npc_edeltraud',wirt:'npc_wirt',brandolf:'npc_brandolf',hilde_esse:'npc_hilde'});
{const _ii=inInt;inInt=function(){return _ii()||!!IR.on;};}
{const _c=constrain;constrain=function(p){if(p.x>6000){const r=IR.rooms[IR.on];if(r){p.x=Math.max(r.x-r.w/2+.8,Math.min(r.x+r.w/2-.8,p.x));p.z=Math.max(r.z-r.d/2+.8,Math.min(r.z+r.d/2-.8,p.z));}return;}_c(p);};}
{const _rt=regionTarget;regionTarget=function(){if(IR.on){const r=IR.rooms[IR.on];tgt.top.set(r.fog);tgt.mid.set(r.fog);tgt.bot.set(r.fog);tgt.sc.set('#ffd080');tgt.fog.set(r.fog);tgt.sp=tgt.st=tgt.storm=0;tgt.fn=30;tgt.ff=120;
  if(curReg!==r.name){curReg=r.name;$('region').textContent=curReg;}return;}_rt();};}
/* ---------- Texturen ---------- */
function irTex(t,rx,ry){const c=t.clone();c.wrapS=c.wrapT=THREE.RepeatWrapping;c.repeat.set(rx,ry);c.needsUpdate=true;return c;}
const IRT={planks:()=>tex('irPlanks',128,128,g=>{for(let i=0;i<8;i++){const v=90+((i*37)%40);g.fillStyle=`rgb(${v+30},${v},${v-30})`;g.fillRect(0,i*16,128,16);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,i*16+15,128,1);
      for(let k=0;k<3;k++){g.fillRect(((i*53+k*41)%128),i*16,1,15);}for(let k=0;k<30;k++){g.fillStyle=`rgba(40,20,10,${Math.random()*.2})`;g.fillRect(Math.random()*128,i*16+Math.random()*15,8+Math.random()*20,1);}}}),
  ashwall:()=>tex('irAsh',128,128,g=>{g.fillStyle='#3a3230';g.fillRect(0,0,128,128);for(let y=0;y<128;y+=16)for(let x=(y/16%2)*16;x<128;x+=32){const v=50+Math.random()*30|0;g.fillStyle=`rgb(${v+6},${v},${v-4})`;g.fillRect(x+1,y+1,30,14);}
      for(let k=0;k<60;k++){g.fillStyle=`rgba(0,0,0,${Math.random()*.4})`;g.fillRect(Math.random()*128,Math.random()*128,Math.random()*20,Math.random()*30);}}),
  stone:()=>tex('irStone',128,128,g=>{g.fillStyle='#6a6470';g.fillRect(0,0,128,128);for(let y=0;y<128;y+=21)for(let x=(y/21%2)*20;x<128;x+=40){const v=90+Math.random()*40|0;g.fillStyle=`rgb(${v},${v-4},${v+8})`;g.fillRect(x+1,y+1,38,19);}})};
function irMat(k,map,rx,ry,extra){return M('ir'+k,()=>lam(Object.assign({map:irTex(map,rx,ry),side:THREE.BackSide},extra||{})));}
/* ---------- Möbel (lokale Raumkoordinaten) ---------- */
const irWood=()=>M('irWood',()=>lam({map:T.bark?irTex(T.bark(1,1),1,1):null,color:0x8a6040})),irDark=()=>M('irDark',()=>lam({color:0x3a2418}));
function irCol(R_,x,z,r){props.push({x:R_.x+x,z:R_.z+z,r});}
function irTable(R_,g,x,z,w,d){const m=irWood();P(G.box,m,g,x,.95,z,w,.12,d);for(const sx of[-1,1])for(const sz of[-1,1])P(G.box,irDark(),g,x+sx*(w/2-.15),.45,z+sz*(d/2-.15),.12,.9,.12);irCol(R_,x,z,Math.max(w,d)/2*.8);}
function irChair(g,x,z,ry){const c=new THREE.Group();c.position.set(x,0,z);c.rotation.y=ry;g.add(c);P(G.box,irWood(),c,0,.5,0,.5,.08,.5);P(G.box,irWood(),c,0,.95,-.22,.5,.9,.06);for(const sx of[-1,1])for(const sz of[-1,1])P(G.box,irDark(),c,sx*.2,.25,sz*.2,.06,.5,.06);}
function irShelf(R_,g,x,z,ry){const s=new THREE.Group();s.position.set(x,0,z);s.rotation.y=ry;g.add(s);P(G.box,irDark(),s,0,1.6,0,2.4,3.2,.5);
  const cols=[0x8a2a2a,0x2a4a8a,0x2a6a3a,0x8a6a2a,0x5a2a6a,0x6a4a2a];for(let r=0;r<4;r++){P(G.box,irWood(),s,0,.3+r*.75,.05,2.3,.06,.45);for(let k=0;k<9;k++){const h=.45+((k*7+r*3)%5)*.05;P(G.box,M('irBk'+((k+r)%6),()=>lam({color:cols[(k+r)%6]})),s,-1+k*.25,.33+r*.75+h/2,.08,.18,h,.3);}}irCol(R_,x,z,1.3);}
function irBanner(g,x,y,z,ry,col){const b=P(G.plane,M('irBan'+(col||0),()=>lam({map:bannerTex(),color:col||0xffffff,side:THREE.DoubleSide})),g,x,y,z,1.4,2.8);b.rotation.y=ry;}
function irChandelier(g,x,y,z,col=0xffc070){const c=new THREE.Group();c.position.set(x,y,z);g.add(c);P(G.torus,M('irIron',()=>lam({color:0x2a2420})),c,0,0,0,1.2,1.2,1).rotation.x=PI/2;P(G.cyl,M('irIron',()=>lam({color:0x2a2420})),c,0,1.5,0,.04,3,.04);
  for(let k=0;k<8;k++){const a=k/8*TAU;P(G.cyl,M('irWax',()=>lam({color:0xf0e8d0})),c,Math.sin(a)*1.2,.2,Math.cos(a)*1.2,.06,.3,.06);const f=glow(col,.9);f.position.set(Math.sin(a)*1.2,.48,Math.cos(a)*1.2);c.add(f);}
  const l=new THREE.PointLight(col,1.1,26,1.6);l.position.y=-.5;c.add(l);return c;}
function irFire(R_,g,x,z,ry,col=0xff8030){const f=new THREE.Group();f.position.set(x,0,z);f.rotation.y=ry;g.add(f);const st=M('irStoneB',()=>lam({map:irTex(IRT.stone(),2,2)}));
  P(G.box,st,f,0,1.6,-.2,3.2,3.2,.8);P(G.box,M('irSoot',()=>lam({color:0x0a0806})),f,0,.9,.25,1.8,1.6,.2);P(G.box,st,f,0,3.4,0,3.6,.4,1.2);
  const gl=glow(col,3.2);gl.position.set(0,.8,.35);f.add(gl);for(let k=0;k<3;k++)P(G.cyl,irDark(),f,-.4+k*.4,.25,.4,.12,.9,.12).rotation.z=PI/2;const l=new THREE.PointLight(col,1.3,20,1.6);l.position.set(0,1.2,1.2);f.add(l);f.userData.gl=gl;irCol(R_,x,z,1.8);return f;}
function irCarpet(g,x,z,w,d,col){const c=P(G.plane,M('irCarp'+col,()=>lam({color:col,polygonOffset:true,polygonOffsetFactor:-2})),g,x,.05,z,w,d);c.rotation.x=-PI/2;const b=P(G.plane,M('irCarpB'+col,()=>lam({color:0xd8a838})),g,x,.015,z,w+.3,d+.3);b.rotation.x=-PI/2;}
function irBarrel(R_,g,x,z,s=1){P(G.cyl,irWood(),g,x,.6*s,z,.5*s,1.2*s,.5*s);for(const y of[.2,1])P(G.torus,M('irIron',()=>lam({color:0x2a2420})),g,x,y*s,z,.52*s,.52*s,.6).rotation.x=PI/2;irCol(R_,x,z,.6*s);}
function irWindow(g,x,y,z,ry,col=0xffd88a){const w=P(G.plane,basic(col),g,x,y,z,1.4,2.2);w.rotation.y=ry;const f=P(G.box,irDark(),g,x,y,z,1.6,.1,.05);f.rotation.y=ry;const f2=P(G.box,irDark(),g,x,y,z,.1,2.4,.05);f2.rotation.y=ry;}
function irPainting(g,x,y,z,ry,map,w=3,h=2){const p=P(G.plane,lam({map}),g,x,y,z,w,h);p.rotation.y=ry;const f=P(G.box,M('irGoldF',()=>lam({color:0xb08a2a})),g,x,y,z-Math.cos(ry)*.03,w+.2,h+.2,.05);f.rotation.y=ry;}
/* ---------- Räume ---------- */
function irRoom(def){const i=IR.list.length,R_=Object.assign({x:ROOMX,z:-i*150},def);IR.rooms[def.id]=R_;IR.list.push(R_);return R_;}
function irBuild(R_){const g=new THREE.Group();g.position.set(R_.x,0,R_.z);scene.add(g);g.visible=false;R_.g=g;
  const w=irMat(R_.id+'W',R_.wall(),R_.w/4,R_.h/4),f=irMat(R_.id+'F',R_.floor(),R_.w/3,R_.d/3),c=irMat(R_.id+'C',IRT.planks(),R_.w/4,R_.d/4,{color:0x6a4a30});
  const box=new THREE.Mesh(new THREE.BoxGeometry(R_.w,R_.h,R_.d),[w,w,c,f,w,w]);box.position.y=R_.h/2;g.add(box);
  for(let k=-2;k<=2;k++)P(G.box,irDark(),g,k*R_.w/5,R_.h-.25,0,.35,.4,R_.d);
  /* Tür nach draußen */
  P(G.plane,M('irDoor',()=>lam({map:T.bark?irTex(T.bark(1,1),1,2):null,color:0x6a4028})),g,0,1.6,R_.d/2-.06,2.2,3.2).rotation.y=PI;
  P(G.box,irDark(),g,0,3.3,R_.d/2-.1,2.8,.3,.2);for(const s of[-1,1])P(G.box,irDark(),g,s*1.25,1.6,R_.d/2-.1,.3,3.3,.2);
  inter.push({x:R_.x,z:R_.z+R_.d/2-1.3,r:2,label:'Hinausgehen',fn:()=>leaveRoom()});
  const amb=new THREE.PointLight(0xffd8a0,.7,60,1.2);amb.position.set(0,R_.h-1,0);g.add(amb);
  R_.deco(R_,g);}
function enterRoom(id){const R_=IR.rooms[id];if(!R_||IR.on)return;if(activeBoss){toast('Nicht mitten im Kampf');return;}if(R_.can&&!R_.can())return;if(riding)toggleBroom();
  if(!R_.g)irBuild(R_);IR.back={x:R_.out.x,z:R_.out.z,ry:R_.out.ry};IR.on=id;R_.g.visible=true;
  player.pos.set(R_.x,0,R_.z+R_.d/2-2.6);player.vy=0;player.rot=PI;camYaw=0;camPitch=.32;player.check.copy(player.pos);flash('#000',.7);sfx('ui');
  if(R_.enter)R_.enter(R_);}
function leaveRoom(){const R_=IR.rooms[IR.on];if(!R_)return;R_.g.visible=false;IR.on=null;const b=IR.back;const y=H(b.x,b.z);player.pos.set(b.x,(isFinite(y)?y:0)+.3,b.z);player.vy=0;player.rot=b.ry;camYaw=b.ry+PI;camPitch=.25;player.check.copy(player.pos);flash('#000',.6);if(R_.leave)R_.leave(R_);save();}
/* Tür draußen: Weltposition aus Gebäudemitte, Drehung und Maßstab (wie in 12-stadt.js) */
function irDoorAt(cx,cz,ry,s,lz){return{x:cx+Math.sin(ry)*lz*s,z:cz+Math.cos(ry)*lz*s,ry};}
const IR_DOORS=[];
function irDoor(id,label,pos,out){IR_DOORS.push({id,label,pos,out});}
{const _ba=buildAll;buildAll=function(...a){const r=_ba(...a);for(const R_ of IR.list){if(R_.g){scene.remove(R_.g);R_.g=null;}}
  for(const D of IR_DOORS){const p=D.pos();inter.push({x:p.x,z:p.z,r:2.6,label:D.label,fn:()=>{const o=D.out();IR.rooms[D.id].out=o;enterRoom(D.id);}});}return r;};}
ANIM.innen=dt=>{if(IR.on){const R_=IR.rooms[IR.on];if(player.pos.x<6000){R_.g.visible=false;IR.on=null;return;}if(R_.tick)R_.tick(R_,dt);if(R_.fire&&R_.fire.userData.gl)R_.fire.userData.gl.scale.setScalar(3+Math.sin(time*9)*.3);}
  else if(state==='play'&&player.pos.x>6000){const b=IR.back||{x:0,z:16,ry:0};const y=H(b.x,b.z);player.pos.set(b.x,(isFinite(y)?y:0)+.3,b.z);player.check.copy(player.pos);}};
/* NPC im Raum: Figur aus Blender über NPC_MDL, Kegelmännchen als Ersatz */
function irNpc(R_,id,name,x,z,ry,talk,hue=40){const v=namedVillager(R_.x+x,R_.z+z,hue,1.2);v.position.y=0;v.rotation.y=ry;(R_.npcs=R_.npcs||[]).push(v);npc(id,name,v,talk,3);return v;}
/* ---------- Rathaus von Butterbühl ---------- */
irRoom({id:'rathaus',name:'Rathaus von Butterbühl',w:22,d:18,h:9,fog:'#3a2a1a',wall:()=>T.wallA(),floor:IRT.planks,
  deco:(R_,g)=>{irCarpet(g,0,1.5,2.6,13,0x8a1a2a);irTable(R_,g,0,-1,7,2.4);for(let k=0;k<4;k++)for(const s of[-1,1])irChair(g,-2.7+k*1.8,-1+s*1.6,s>0?PI:0);
    irTable(R_,g,0,-6.6,3.6,1.6);irChair(g,0,-7.8,0);P(G.box,M('irRed',()=>lam({color:0x8a1a2a})),g,0,1.8,-8.2,1.2,2.2,.2);
    for(const s of[-1,1]){irShelf(R_,g,s*9.6,-3,s>0?-PI/2:PI/2);irShelf(R_,g,s*9.6,2,s>0?-PI/2:PI/2);irBanner(g,s*4,5.5,-8.9,0);irWindow(g,s*10.95,4.5,5,s>0?-PI/2:PI/2);}
    irChandelier(g,-4,6.5,-1);irChandelier(g,4,6.5,-1);
    if(typeof mapBg!=='undefined'&&mapBg)irPainting(g,0,5.6,-8.94,0,new THREE.CanvasTexture(mapBg),4.4,4.4);
    irTable(R_,g,-6.5,4,2.4,1.2);P(G.box,M('irPaper',()=>lam({color:0xf0e8d0})),g,-6.5,1.02,4,1.6,.04,.8);
    irNpc(R_,'quirin_in','Bürgermeister Quirin',0,-7.2,0,()=>talkQuirinIn(),45);irNpc(R_,'edeltraud','Ratsschreiberin Edeltraud',-6.5,3,0,()=>talkEdeltraud(),220);
    irNpc(R_,'ratswache','Ratswache Bodo',7.5,6.5,-PI*.75,()=>dialog(say('Ratswache Bodo',['Ich bewache die Tür. Von innen. Damit keiner rausgeht, ohne sich zu verabschieden.','Der Bürgermeister hat heute wieder seine Kette poliert. Zweimal.','Psst. Edeltraud zählt seit Tagen dieselbe Kasse. Die ist nämlich weg.'][Math.random()*3|0])),200);}});
irDoor('rathaus','Rathaus betreten',()=>{const d=irDoorAt(-61,-61,Math.atan2(61,61),1.4,6.6);return d;},()=>irDoorAt(-61,-61,Math.atan2(61,61),1.4,9.6));
/* ---------- Gasthaus „Zum Schiefen Krug“ ---------- */
irRoom({id:'krug',name:'Gasthaus „Zum Schiefen Krug“',w:20,d:16,h:7,fog:'#3a2414',wall:()=>T.wallC(),floor:IRT.planks,
  deco:(R_,g)=>{P(G.box,irWood(),g,-3,1.1,-5.2,9,2.2,1.1);P(G.box,irDark(),g,-3,2.25,-5.2,9.3,.12,1.4);irCol(R_,-3,-5.2,1.2);irCol(R_,-6,-5.2,1.2);irCol(R_,0,-5.2,1.2);
    for(let k=0;k<5;k++)irBarrel(R_,g,-7+k*2,-7.3,.9);for(let k=0;k<6;k++){P(G.cyl,M('irMug',()=>lam({color:0xa07040})),g,-6+k*1.4,2.45,-5,.12,.26,.12);}
    R_.fire=irFire(R_,g,8.6,-3,-PI/2);for(const[x,z]of[[-4,1.5],[1,2],[5,4],[-6,5.2]]){irTable(R_,g,x,z,1.8,1.8);for(let k=0;k<4;k++){const a=k/4*TAU;P(G.cyl,irWood(),g,x+Math.sin(a)*1.4,.35,z+Math.cos(a)*1.4,.3,.7,.3);}}
    irChandelier(g,0,5.2,0,0xffb060);for(const s of[-1,1])irWindow(g,s*9.95,3,2,s>0?-PI/2:PI/2,0xffc070);
    irNpc(R_,'wirt','Wirt Bartholomäus',-3,-6.4,0,()=>talkWirt(),30);
    irNpc(R_,'gast1','Zecher Hannes',-4,2.9,PI,()=>dialog(say('Zecher Hannes',['Hast du gehört? In Aschwend läuten keine Glocken mehr. Die läuteten jede Nacht. Jetzt ist es so still, dass ich nicht schlafen kann.','Ein Bier noch, dann gehe ich heim. Das sage ich seit drei Tagen.','Bartholomäus hat das beste Bier im Land. Hatte. Bis die Räuber das Goldbräu-Fass geklaut haben.'][Math.random()*3|0])),150);
    irNpc(R_,'gast2','Würfelspielerin Mimi',5,5.4,PI*.9,()=>dialog(say('Würfelspielerin Mimi',['Ich würfle um Kekse. Willst du? Nein? Feigling.','Die Wichtel im Südwesten schummeln beim Kartenspielen. Hier wird ehrlich gewürfelt. Fast.','Wenn du nach Aschwend gehst, nimm dir was Warmes mit. Oder was Kaltes. Kommt drauf an, wer dich gerade anzündet.'][Math.random()*3|0])),330);
    irNpc(R_,'barde','Barde Florentin',7,-1,-PI/2,()=>dialog(say('Barde Florentin',['♪ Es war ein Fuchs mit einem Schwert, der hat die Sonn’ geweckt … ♪ Gefällt dir? Ist über dich.','Ich schreibe ein Lied über den Titanen. Mir fehlt nur ein Reim auf „Grauwacht“. „Traumnacht“? „Baumpracht“?'][Math.random()*2|0])),280);}});
irDoor('krug','Gasthaus betreten',()=>irDoorAt(61,61,Math.atan2(-61,-61),1.4,5.0),()=>irDoorAt(61,61,Math.atan2(-61,-61),1.4,6.8));
/* ---------- Nebenquests ---------- */
{const _ff=freshFlags;freshFlags=function(){return Object.assign(_ff(),{sq1:0,sq2:0});};F=freshFlags();}
const SQ1={x:-588,z:548},SQ2={x:632,z:1008};
function sqTier(){return Math.max(1,Math.min(10,1+(player.lv/6|0)));}
function talkEdeltraud(){const n='Ratsschreiberin Edeltraud';
  if(!F.sq1){dialog([[n,'Ach, du bist das. Gut. Ich brauche jemanden, der sich nicht vor Kobolden fürchtet.'],[n,'Die Steuerkasse der Stadt ist weg. Gestohlen. Die Spur führt ins Koboldlager im Westen, hinter Wackelfurt.'],
    [n,'Bring sie zurück, und die Stadt zeigt sich erkenntlich. Ich habe es schriftlich. Dreifach.']],()=>{F.sq1=1;sqSpawn();toast('Neue Nebenquest: Die verschwundene Steuerkasse');save();});return;}
  if(F.sq1===1){dialog(say(n,'Die Kasse ist im Koboldlager. Sie ist schwer und quietscht. Du kannst sie nicht verfehlen.'));return;}
  if(F.sq1===2){dialog([[n,'Die Steuerkasse! Und sie ist … fast voll. Die Kobolde haben nur die Kupfermünzen genommen. Kobolde mögen Kupfer.'],[n,'Hier, deine Belohnung. Unterschreib hier. Und hier. Und hier.']],
    ()=>{F.sq1=3;player.gold+=1500;feed('+1500 Gold','#ffc83d');addItem(makeItem(sqTier(),3,'hut'));grant(Math.round(xpNeed(player.lv)*.4),0,'Nebenquest erledigt: Die verschwundene Steuerkasse');});return;}
  dialog(say(n,['Die Kasse stimmt wieder. Bis auf einen Kupferling. Der ärgert mich.','Wusstest du, dass Butterbühl eintausendundvier Häuser hat? Ich habe sie gezählt. Zweimal.'][Math.random()*2|0]));}
function talkWirt(){const n='Wirt Bartholomäus';
  if(!F.sq2){dialog([[n,'Willkommen im Schiefen Krug! Setz dich, wo der Tisch nicht wackelt. Also nirgends.'],[n,'Ich hätte dir gern ein Goldbräu gezapft. Das beste Bier im ganzen Land, hundert Jahre im Fass gereift. Aber die Räuber im Südosten haben das Fass geklaut.'],
    [n,'Holst du es zurück? Ich schenke dir meinen Ehrenhut. Und Freibier. Für immer. Also für heute.']],()=>{F.sq2=1;sqSpawn();toast('Neue Nebenquest: Das Fass der Fässer');save();});return;}
  if(F.sq2===1){dialog(say(n,'Das Räuberlager liegt im Südosten, hinter Hinkelhain. Das Fass hat einen goldenen Reif. Riecht man drei Hügel weit.'));return;}
  if(F.sq2===2){dialog([[n,'MEIN FASS! Hundert Jahre, und kein Tropfen fehlt. Na gut, zwei Tropfen. Die Räuber haben gekostet.'],[n,'Hier, mein Ehrenhut. Den hat schon mein Großvater getragen, und der war auch rund.']],
    ()=>{F.sq2=3;const it=makeItem(sqTier(),3,'hut');it.name='Ehrenhut des Schiefen Krugs';addItem(it);player.gold+=800;feed('+800 Gold','#ffc83d');grant(Math.round(xpNeed(player.lv)*.4),0,'Nebenquest erledigt: Das Fass der Fässer');});return;}
  dialog(say(n,['Ein Goldbräu? Kommt sofort! … Kommt gleich. … Kommt.','Seit das Fass zurück ist, singt Florentin noch lauter.'][Math.random()*2|0]));}
/* Kasse und Fass liegen in der Welt, solange die Quest läuft */
const SQP={k:null,f:null};
function sqSpawn(){if(F.sq1===1&&!(SQP.k&&SQP.k.g.parent)){const g=new THREE.Group(),y=H(SQ1.x,SQ1.z);g.position.set(SQ1.x,(isFinite(y)?y:0)+.6,SQ1.z);world.add(g);P(G.box,M('sqChest',()=>lam({color:0x6a4020})),g,0,0,0,1,.7,.7);P(G.box,M('sqGold',()=>lam({color:0xffc83d,emissive:0x3a2a00})),g,0,.36,0,1.04,.1,.74);g.add(glow(0xffd040,2.5));SQP.k={g,kind:'steuerkasse'};pickups.push(SQP.k);}
  if(F.sq2===1&&!(SQP.f&&SQP.f.g.parent)){const g=new THREE.Group(),y=H(SQ2.x,SQ2.z);g.position.set(SQ2.x,(isFinite(y)?y:0)+.7,SQ2.z);world.add(g);P(G.cyl,M('sqBar',()=>lam({color:0x8a5a2a})),g,0,0,0,.55,1.2,.55);P(G.torus,M('sqGold',()=>lam({color:0xffc83d,emissive:0x3a2a00})),g,0,0,0,.57,.57,.6).rotation.x=PI/2;g.add(glow(0xffd040,2.5));SQP.f={g,kind:'goldfass'};pickups.push(SQP.f);}}
PICK.steuerkasse=()=>{if(F.sq1!==1)return;F.sq1=2;toast('Die Steuerkasse! Zurück zu Edeltraud ins Rathaus.');sfx('chime');save();};
PICK.goldfass=()=>{if(F.sq2!==1)return;F.sq2=2;toast('Das Goldbräu-Fass! Zurück zum Wirt im Schiefen Krug.');sfx('chime');save();};
{const _ba=buildAll;buildAll=function(...a){const r=_ba(...a);SQP.k=SQP.f=null;sqSpawn();return r;};}
{const _ql=questList;questList=function(){const q=_ql();
  if(F.sq1)q.push({t:'Die verschwundene Steuerkasse',tag:'Nebenquest · Rathaus von Butterbühl',done:F.sq1>=3,d:F.sq1===1?'Hol die gestohlene Steuerkasse aus dem Koboldlager im Westen.':F.sq1===2?'Bring die Kasse zu Ratsschreiberin Edeltraud ins Rathaus.':'Erledigt.'});
  if(F.sq2)q.push({t:'Das Fass der Fässer',tag:'Nebenquest · Zum Schiefen Krug',done:F.sq2>=3,d:F.sq2===1?'Hol das Goldbräu-Fass aus dem Räuberlager im Südosten.':F.sq2===2?'Bring das Fass zu Wirt Bartholomäus in den Schiefen Krug.':'Erledigt.'});return q;};}
{const _qt=questTargets;questTargets=function(){const tq=trackedQ(),r=tq&&/Steuerkasse|Fass der/.test(tq.t)?[]:_qt();
  const rat=irDoorAt(-61,-61,Math.atan2(61,61),1.4,6.6),kr=irDoorAt(61,61,Math.atan2(-61,-61),1.4,5);
  if(!tq||tq.t==='Die verschwundene Steuerkasse'){if(F.sq1===1)r.push([SQ1.x,SQ1.z]);if(F.sq1===2)r.push([rat.x,rat.z]);}
  if(!tq||tq.t==='Das Fass der Fässer'){if(F.sq2===1)r.push([SQ2.x,SQ2.z]);if(F.sq2===2)r.push([kr.x,kr.z]);}return r;};}
{const _mf=markFor;markFor=function(id){if(id==='edeltraud')return!F.sq1?'!':F.sq1===2?'?':'';if(id==='wirt')return!F.sq2?'!':F.sq2===2?'?':'';return _mf(id);};}
