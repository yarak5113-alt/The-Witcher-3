/* Der Fluch der Sonnenfratze — 17-kapitel3.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===================== AKT 3: DIE GLUTKÖNIGIN — DIE DRACHENFESTE ===================== */
/* Felsentor hinter Zorgrimms Thronhof. Drinnen (abseits der Karte bei x≈2600): Torhalle → Glutschlucht → Hort mit der Drachin Ignara. */
{const _ff=freshFlags;freshFlags=function(){return Object.assign(_ff(),{c3:0,feK:0,gs:[],ms:[]});};F=freshFlags();}
const FE={on:false,x:2600,built:false,list:[],gates:[],stage:0,marks:[],eT:0},FEB={x0:2561,x1:2639,z0:-233,z1:-2};
const N3={ig:'Ignara, die Glutkönigin',mond:'Der Mond'};
const feR=(x0,x1,z0,z1)=>({x0:FE.x+x0,x1:FE.x+x1,z0,z1,fe:1});
function feBlockers(){return[feR(-27,-25,-62,1),feR(25,27,-62,1),feR(-25,-4,-62,-60),feR(4,25,-62,-60),
  feR(-27,-25,-155,-60),feR(25,27,-155,-60),feR(-4.6,-3.4,-142,-72),feR(3.4,4.6,-142,-72),feR(-25,-4.6,-142,-72),feR(4.6,25,-142,-72),
  feR(-40,-4,-155,-153),feR(4,40,-155,-153),feR(-42,-40,-236,-153),feR(40,42,-236,-153),feR(-10,10,-229,-219)];}
function feProps(){const X=FE.x,o=[];for(const z of[-10,-22,-34,-46])for(const s of[-1,1])o.push({x:X+s*13,z,r:1.7,fe:1});
  for(const[x,z]of[[-26,-14],[26,-14],[-30,-40],[30,-40],[-26,-66],[26,-66]])o.push({x:X+x,z:z-154,r:2.3,fe:1});return o;}
/* ---------- Felsentor in der Oberwelt ---------- */
function buildFesteTor(){WORLD.glut=null;WORLD.moonS=null;const z=1430,y=H(0,1420);const g=new THREE.Group();g.position.set(0,(isFinite(y)?y:0)+2.4,z);g.rotation.y=PI;world.add(g);WORLD.feTor=g;
  const fb=P(G.box,M('feFb',()=>lam({map:T.dark(4,4),color:0x8a7468})),g,0,20,-8,60,40,16);withMdl('f_tor',m=>{if(WORLD.feTor!==g)return;fb.visible=false;g.add(m.clone(true));});
  for(const s of[-1,1]){const f=glow(0xff6020,7);f.position.set(s*13.5,11.5,6);g.add(f);flick.push(f);}
  inter.push({x:0,z:1417,r:10,label:'Das Felsentor',fn:()=>enterFeste()});blockers.push({x0:-36,x1:36,z0:1423,z1:1438});if(F.c3===2)spawnGlut();}
function spawnGlut(){if(WORLD.glut||F.c3!==2||(F.gs||[]).length<3)return;const x=0,z=1398,y=H(x,z);const g=new THREE.Group();g.position.set(x,(isFinite(y)?y:0)+3.6,z);world.add(g);
  P(G.oct,M('glutM',()=>lam({color:0xffa040,emissive:0xff4000})),g,0,0,0,.6,1,.6);g.add(glow(0xff6020,4));
  P(G.cyl,new THREE.MeshBasicMaterial({color:0xff6020,transparent:true,opacity:.25,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}),g,0,40,0,.7,80,.7);pickups.push({g,kind:'glut'});WORLD.glut=g;}
PICK.glut=()=>{WORLD.glut=null;if(F.c3!==2)return;F.c3=3;flash('#ff8030',.5);dialog([[N.nar,'Die Drachenglut pulsiert in Fennicks Hand wie ein zweites Herz. Sie ist warm, aber sie brennt nicht.'],[N.fen,'Jetzt zum Felsentor hinter dem Thron. Hoffentlich klopft man da nicht einfach.']],()=>toast('Hauptquest aktualisiert: Die Glutkönigin'));};
/* ---------- Innenräume ---------- */
function feBuild(){if(FE.built)return;FE.built=true;const grp=new THREE.Group(),X=FE.x;FE.grp=grp;scene.add(grp);
  const put=(n,x,z,ry=0)=>{const h=new THREE.Group();h.position.set(x,0,z);h.rotation.y=ry;grp.add(h);withMdl(n,m=>h.add(m.clone(true)));return h;};
  put('f_halle',X,0);put('f_schlucht',X,-62);put('f_hort',X,-154);FE.portal=put('d_portal',X,-1.2,PI);
  FE.gates=[{z:-61},{z:-154}].map(o=>Object.assign(o,{g:put('d_tor',X,o.z),y:0}));
  for(const[x,z,c,i]of[[X-14,-15,0xff7a30,1.6],[X+14,-45,0xff7a30,1.6],[X,-100,0xff5010,2.4],[X-15,-185,0xffa040,1.8],[X+15,-215,0xffa040,1.8],[X,-220,0x9ad0ff,1.4]]){const l=new THREE.PointLight(c,i,60,2);l.position.set(x,8,z);grp.add(l);}
  if(!THREE.GLTFLoader||location.protocol==='file:'){const wm=lam({color:0x4a3a38}),fm=lam({color:0x3a2e2c});P(G.box,fm,grp,X,-.25,-117,80,.5,234);for(const b of feBlockers())P(G.box,wm,grp,(b.x0+b.x1)/2,5,(b.z0+b.z1)/2,b.x1-b.x0,10,b.z1-b.z0);}
  grp.visible=false;}
function enterFeste(){
  if(F.c3<3){dialog(F.c3>=1?[[N.fen,'Das Tor ist mit Drachenglut versiegelt. Die Wächterstatuen starren mich an, als wüssten sie, dass ich keinen Schlüssel habe.']]:[[N.fen,'Ein Tor im Fels, so hoch wie ein Kirchturm. Es ist warm, als würde dahinter etwas atmen.']]);return;}
  if(player.lv<22){dialog([[N.fen,'Die Glut in meiner Hand flackert und wird kalt. Dahinter wartet etwas, das mich in einem Happs verschluckt. Erst Stufe 22.']]);toast(`Die Drachenfeste: ab Stufe 22 (du bist Stufe ${player.lv})`);return;}
  feBuild();if(riding)toggleBroom();FE.on=true;FE.grp.visible=true;FE.stage=0;FE.list=[];FE.eT=0;FE.w0=FE.w1=FE.brood=0;
  blockers.push(...feBlockers());FE.props=feProps();props.push(...FE.props);
  for(const gt of FE.gates){gt.open=false;gt.y=0;gt.g.position.y=0;gt.blk={x0:FE.x-4,x1:FE.x+4,z0:gt.z-1,z1:gt.z+1,fe:1};blockers.push(gt.blk);}
  FE.exitI={x:FE.x,z:-4,r:4.5,label:'Die Drachenfeste verlassen',fn:()=>leaveFeste(true)};inter.push(FE.exitI);
  player.pos.set(FE.x,0,-17);player.vy=0;player.rot=PI;camYaw=0;player.check.copy(player.pos);
  feSpawn(0);flash('#200800',.8);beep(90,.9,'sawtooth',.07);toast('Die Drachenfeste');save();
  if(!F.feK)dialog([[N.nar,'Hinter dem Felsentor öffnet sich eine Halle, so groß, dass das Echo erst nach drei Herzschlägen zurückkommt.'],['Ritter der Glut','Ein Eindringling! Für die Königin!']]);}
function feE(e,o){Object.assign(e,o);e.max=e.hp;e.noRespawn=1;e.aggro=1;e.aggroT=1e9;e.lootTier=8;return e;}
function feSpawn(i){const X=FE.x,L=[];
  if(i===0){for(let k=0;k<4;k++)L.push(feE(knightE(X-12+k*8,-30-(k%2)*6,false),{hp:420,dmg:2,xp:110,gold:40}));
    for(const s of[-1,1])L.push(feE(knightE(X+s*6,-48,true),{hp:700,dmg:3,xp:200,gold:80,elite:1}));
    for(let k=0;k<4;k++)L.push(feE(goblinE(X-15+k*10,-18,'glut'),{hp:220,dmg:2,xp:60,gold:20}));}
  else if(i===1){for(let k=0;k<4;k++)L.push(feE(skelE(X+(k%2?2:-2),-84-k*14,{}),{hp:480,dmg:2,xp:120,gold:40}));
    for(let k=0;k<4;k++)L.push(feE(batE(X+R(-8,8),6,-90-k*12),{hp:140,dmg:2,xp:50,gold:15}));
    for(const s of[-1,1])L.push(feE(golemE(X+s*12,-147,{}),{hp:2000,dmg:3,xp:420,gold:140}));}
  else if(i===2){const b=dragonE(X,-205);b.onDie=()=>feVictory(b);L.push(b);}
  else if(i===3){const b=feE(knightE(X,-52,true),{name:'Hauptmann Brandor',hp:2600,dmg:3,xp:700,gold:250,elite:1});bigE(b,1.8);L.push(b);showBoss(b);
    for(let k=0;k<3;k++)L.push(feE(knightE(X-10+k*10,-50,false),{hp:420,dmg:2,xp:110,gold:40}));}
  else if(i===4){for(let k=0;k<3;k++)L.push(feE(skelE(X+R(-3,3),-130+k*6,{}),{hp:480,dmg:2,xp:120,gold:40}));L.push(feE(golemE(X,-80,{}),{hp:2200,dmg:3,xp:420,gold:140}));}
  else if(i===5){for(let k=0;k<4;k++)L.push(feE(goblinE(X-18+k*12,-180,'glut'),{hp:260,dmg:2,xp:60,gold:20}));}
  else if(i===6){for(let k=0;k<3;k++)L.push(feE(batE(X+R(-12,12),7,-200+R(-8,8)),{hp:160,dmg:2,xp:50,gold:15}));}
  for(const e of L)e.room=i>=5?2:i===3?0:i===4?1:i;FE.list.push(...L);}
function feOpen(i){const gt=FE.gates[i];if(!gt||gt.open)return;gt.open=true;blockers=blockers.filter(b=>b!==gt.blk);beep(180,.7,'square',.05);}
function feMark(x,z,r,dur,fn){const g=new THREE.Group(),d=new THREE.Mesh(TEL_G.disc,TEL_M),rg=new THREE.Mesh(TEL_G.ring,TEL_R);d.rotation.x=rg.rotation.x=-PI/2;g.add(d,rg);g.scale.setScalar(r);g.position.set(x,.15,z);world.add(g);FE.marks.push({g,d,t:0,dur,fn,x,z,r});}
function feTick(dt){if(!FE.on)return;if(player.pos.x<2300){leaveFeste(false);return;}
  for(const gt of FE.gates){const ty=gt.open?8.6:0;gt.y+=(ty-gt.y)*Math.min(1,dt*1.5);gt.g.position.y=gt.y;}
  for(let i=FE.marks.length-1;i>=0;i--){const m=FE.marks[i];m.t+=dt;m.d.scale.setScalar(Math.min(1,m.t/m.dur));if(m.t>=m.dur){world.remove(m.g);FE.marks.splice(i,1);
    for(let k=0;k<3;k++)burst(new THREE.Vector3(m.x+R(-1,1)*m.r*.5,R(.5,2),m.z+R(-1,1)*m.r*.5),k%2?0xff6020:0xffc040);beep(80,.3,'sawtooth',.05);
    if(Math.hypot(player.pos.x-m.x,player.pos.z-m.z)<m.r+.4&&player.pos.y<3)hurt(3);if(m.fn)m.fn(m);}}
  const alive=i=>FE.list.some(e=>e.room===i&&e.hp>0);
  if(FE.stage===0&&!alive(0)){if(!FE.w0){FE.w0=1;feSpawn(3);dialog([['Hauptmann Brandor','Ihr habt meine Wache erschlagen. Gut. Dann muss ich nicht mehr so tun, als bräuchte ich sie.'],[N.fen,'Der ist ja doppelt so groß wie die anderen. Seitlich ausweichen, seitlich ausweichen …']]);}
    else{FE.stage=1;feOpen(0);toast('Das Gitter zur Glutschlucht hebt sich …');}}
  if(FE.stage===1&&player.pos.z<-66){FE.stage=2;feSpawn(1);toast('Die Glutschlucht: Weich den Lavafontänen aus!');}
  if(FE.stage>=2&&FE.stage<4&&player.pos.z<-68&&player.pos.z>-150){FE.eT-=dt;if(FE.eT<=0){FE.eT=R(1.1,1.9);const z=player.pos.z+R(-6,6)+CB.pv.z*.8,x=FE.x+R(-3,3);feMark(x,Math.min(-72,Math.max(-142,z)),2.6,1.3);}}
  if(FE.stage===2&&!alive(1)&&!FE.w1){FE.w1=1;feSpawn(4);toast('Aus der Lava kriechen weitere Wächter!');CB.shake=Math.max(CB.shake,.4);}
  if(FE.stage===4){const b=FE.list.find(e=>e.kind==='dragon');if(b&&b.hp>0){if(b.phase>=2&&!FE.brood){FE.brood=1;feSpawn(5);toast('Ignaras Brut schlüpft aus der Glut!');}if(b.phase===3&&FE.brood===1){FE.brood=2;feSpawn(6);}}}
  if(FE.stage===2&&!alive(1)){FE.stage=3;feOpen(1);toast('Der Weg zum Hort ist frei. Es riecht nach Gold und Rauch.');}
  if(FE.stage===3&&player.pos.z<-162){FE.stage=4;feSpawn(2);
    dialog([[N3.ig,'Noch ein Dieb. Sie kommen immer, wegen des Goldes. Und keiner geht je wieder.'],[N3.ig,'Mein Bruder Zorgrimm war ein Hitzkopf. Ich bin das Feuer selbst.'],[N3.mond,'… Hilfe … bitte … ich bin so müde vom Glänzen …']]);}
  for(const e of FE.list)if(e.hp>0&&e.g.position.y<-4){e.hp=0;world.remove(e.g);burst(e.g.position.clone(),0xff6020);}}
function leaveFeste(byPortal){if(!FE.on)return;FE.on=false;if(FE.grp)FE.grp.visible=false;
  for(const e of FE.list)if(e.hp>0){e.hp=0;world.remove(e.g);}FE.list=[];for(const m of FE.marks)world.remove(m.g);FE.marks=[];
  blockers=blockers.filter(b=>!b.fe);props=props.filter(o=>!o.fe);inter=inter.filter(i=>i!==FE.exitI&&i!==FE.exit2);if(FE.p2){FE.grp.remove(FE.p2);FE.p2=null;}
  if(activeBoss&&activeBoss.kind==='dragon'){activeBoss=null;$('boss').hidden=true;}shots.forEach(s=>world.remove(s.m));shots=[];
  if(byPortal){const y=H(0,1420);player.pos.set(0,(isFinite(y)?y:0)+.5,1420);player.vy=0;player.rot=0;camYaw=PI;player.check.copy(player.pos);flash('#000',.6);toast('Zurück im Thronhof');}save();}
/* ---------- Die Drachin ---------- */
function dragonE(x,z){return mdlEnemy('drache',x,z,{kind:'dragon',name:N3.ig,hp:12000,r:5,hitY:6,dmg:3,xp:5000,gold:1500,ai:dragonAI,fbH:12,fbW:7,elite:1,lootTier:9,st:'walk',cd:3,flyT:22});}
function dragonAI(e,dt,d){const p=e.g.position,pp=player.pos;if(activeBoss!==e){activeBoss=e;$('boss').hidden=false;$('bossName').textContent=e.name;updHUD();}
  if(!e.N&&e.g.getObjectByName('jaw')){e.N={};for(const n of['neck','head','jaw','wingL','wingR','tail','legL','legR','legBL','legBR'])e.N[n]=e.g.getObjectByName(n);}
  const N=e.N||{},ph=e.hp>e.max*.6?1:e.hp>e.max*.25?2:3,fw=new THREE.Vector3(Math.sin(e.g.rotation.y),0,Math.cos(e.g.rotation.y));e.t+=dt;e.cd-=dt;e.flyT-=dt;
  if(ph!==e.phase){if(e.phase&&ph===2){e.st='rise';e.t=0;toast('Ignara erhebt sich in die Luft!');}if(ph===3){toast('Ignara rast vor Zorn!');flash('#ff3020',.3);beep(60,.8,'sawtooth',.08);}e.phase=ph;}
  const flap=(s,a)=>{if(N.wingL){N.wingL.rotation.z=Math.sin(time*s)*a;N.wingR.rotation.z=-Math.sin(time*s)*a;}};if(N.tail)N.tail.rotation.y=Math.sin(time*1.7)*.35;
  const jaw=v=>{if(N.jaw)N.jaw.rotation.x+=(v-N.jaw.rotation.x)*Math.min(1,dt*10);};
  const legs=on=>{const w=on?Math.sin(time*5)*.35:0;if(N.legL){N.legL.rotation.x=w;N.legR.rotation.x=-w;N.legBL.rotation.x=-w;N.legBR.rotation.x=w;}};
  const mouth=()=>p.clone().addScaledVector(fw,13).setY(p.y+10.5);
  if(e.st==='walk'){flap(2,.1);jaw(0);faceTo(e,pp.x,pp.z);const dd=stepTo(e,pp.x,pp.z,ph===3?6:4.4,dt,10);legs(dd>10.5);p.y=0;
    if(e.cd<=0){const dx=pp.x-p.x,dz=pp.z-p.z,beh=(dx*fw.x+dz*fw.z)/Math.max(d,1e-3)<-.2;
      e.atk=d<11&&beh?'tail':d<13?'bite':d<30?'breath':'bite';if(ph>=2&&e.flyT<=0){e.st='rise';e.t=0;return;}
      e.st='wind';e.t=0;e.cd=ph===3?1.1:1.8;beep(e.atk==='breath'?110:150,.3,'sawtooth',.06);}}
  else if(e.st==='wind'){const I=telInfo(e);if(e.atk!=='tail')faceTo(e,pp.x,pp.z);legs(false);jaw(e.atk==='tail'?0:.5);if(N.neck)N.neck.rotation.x=-.25*(e.t/I.dur);flap(3,.18);
    if(e.t>=I.dur){if(N.neck)N.neck.rotation.x=0;const c=p.clone().addScaledVector(fw,I.f);
      if(e.atk==='breath'){e.st='breathe';e.t=0;}
      else{e.st='walk';e.t=0;if(Math.hypot(pp.x-c.x,pp.z-c.z)<I.r&&pp.y<4)hurt(e.atk==='bite'?e.dmg+1:e.dmg);CB.shake=Math.max(CB.shake,.3);beep(70,.3,'square',.07);if(e.atk==='tail'&&N.tail)N.tail.rotation.y=2.4;}}}
  else if(e.st==='breathe'){jaw(.7);e.bt=(e.bt||0)-dt;if(e.bt<=0){e.bt=.07;const m=mouth(),dir=fw.clone().applyAxisAngle(_UPV,R(-.35,.35));dir.y=-.33;enemyShot(m,dir.normalize().multiplyScalar(24),0xff7020,1.3,0,2);}
    if(e.t>1.4){e.st='walk';e.t=0;}}
  else if(e.st==='rise'){flap(7,.6);legs(false);p.y=Math.min(14,p.y+dt*9);if(p.y>=14){e.st='air';e.t=0;e.rt=0;}}
  else if(e.st==='air'){flap(6,.55);jaw(.4);const cx=FE.x,cz=-195,a=time*.5;p.x+=(cx+Math.sin(a)*18-p.x)*Math.min(1,dt*1.2);p.z+=(cz+Math.cos(a)*18-p.z)*Math.min(1,dt*1.2);faceTo(e,pp.x,pp.z);p.y=14+Math.sin(time*2)*.8;
    e.rt-=dt;if(e.rt<=0){e.rt=ph===3?1.1:1.6;for(let k=0;k<(ph===3?4:3);k++){const x=pp.x+CB.pv.x*.8+R(-5,5),z=pp.z+CB.pv.z*.8+R(-5,5);feMark(x,z,3.2,1.2);
      const m=mouth();enemyShot(m,new THREE.Vector3(x,0,z).sub(m).multiplyScalar(1/1.2),0xff5010,1.4,.01,0);}}
    if(e.t>8){e.st='land';e.t=0;e.lx=pp.x;e.lz=pp.z;e.atk='slam';}}
  else if(e.st==='land'){flap(5,.4);p.x+=(e.lx-p.x)*Math.min(1,dt*2);p.z+=(e.lz-p.z)*Math.min(1,dt*2);p.y=Math.max(0,p.y-dt*12);
    if(!e.lm){e.lm=1;feMark(e.lx,e.lz,9,1.2);}if(p.y<=0&&e.t>1.2){e.lm=0;e.st='walk';e.t=0;e.flyT=ph===3?16:24;e.cd=2;CB.shake=Math.max(CB.shake,.5);}}}
{const _ti=telInfo;telInfo=function(e){if(e.kind==='dragon')return e.atk==='breath'?{r:10,f:15,dur:1.1}:e.atk==='tail'?{r:11,f:-3,dur:.9}:{r:6,f:10,dur:.8};return _ti(e);};}
function feVictory(b){const c=b.g.position;F.feK=(F.feK|0)+1;for(let i=0;i<3;i++)dropItem(makeItem(9,Math.max(2,rollRar(.4))),c.x,c.z);
  if(F.feK===1)dropItem({id:RPG.uid++,slot:'robe',r:4,name:'Glutschuppen-Rüstung',st:{hp:6,def:18,dmg:4,regen:30},lvl:9,val:4000},c.x,c.z);
  for(const e of FE.list)if(e.hp>0&&e!==b){e.hp=0;world.remove(e.g);}
  FE.exit2={x:FE.x,z:-195,r:4,label:'Zurück in den Thronhof',fn:()=>leaveFeste(true)};inter.push(FE.exit2);
  const pg=new THREE.Group();pg.position.set(FE.x,0,-195);FE.grp.add(pg);FE.p2=pg;withMdl('d_portal',m=>pg.add(m.clone(true)));
  flash('#e8f4ff',.8);beep(523,.6,'sine',.08);setTimeout(()=>beep(784,.9,'sine',.08),250);toast('Ignara ist besiegt!');
  const first=F.c3===3;dialog(first?[[N3.ig,'Mein … Gold …'],[N.nar,'Der eiserne Käfig über dem Thron zerspringt. Der Mond schwebt heraus, blinzelt und gähnt so groß, dass die Halle silbern wird.'],
    [N3.mond,'Danke, kleiner Zauberer. Sieben Jahre in einem Goldhaufen. Ich habe jede Münze gezählt. Es sind einundachtzigtausendzweihundertvier.'],[N3.mond,'Ich würde ja sofort aufsteigen, aber ich bin ganz blass. Sieben Jahre ohne Himmel. Ich muss erst wieder Licht trinken.'],
    [N3.mond,'Es gibt drei alte Mondorte: die Leuchtschlucht, den Schrein vor dem Sternenschloss und den Steinkreis. Trag mich hin, an jedem trinke ich ein wenig Licht.'],
    [N3.mond,'Ignaras Nachhut wird es merken. Drachendiener riechen Silber. Danach bringst du mich zu Sol. Sie wird schimpfen, weil ich so lange weg war. Sie schimpft immer.']]
    :[[N.nar,'Ignara zerfällt zu Glut. In den Goldbergen knistert es schon wieder. Drachen kommen immer zurück.']],()=>{if(first){F.c3=4;F.ms=[];toast('Hauptquest aktualisiert: Trag den Mond zu den drei Mondorten');}save();});}
/* ---------- Mond am Himmel: erst wenn er zu Sol zurückgebracht wurde, und nur nachts ----------
   Blender-Modell „mond“ (blaue Sichel mit Gesicht), immer zur Kamera gedreht, leuchtet selbst (kein Nebel, kein Licht nötig). */
function moonTick(){if(!WORLD.moonS&&F.c3>=5){const g=new THREE.Group();const fb=P(G.sph,new THREE.MeshBasicMaterial({color:0x3444c8,fog:false}),g,0,0,0,14);
    const h=glow(0x3a4aff,150);h.material=h.material.clone();h.material.fog=false;h.material.opacity=.22;h.position.x=-14;g.add(h);const mg=new THREE.Group();mg.scale.setScalar(6.5);g.add(mg);
    withMdl('mond',m=>{if(WORLD.moonS!==g)return;fb.visible=false;const c=m.clone(true);
      c.traverse(o=>{if(!o.isMesh)return;const om=o.material,col=om.map?new THREE.Color(0xffffff):om.color.clone().add(om.emissive||new THREE.Color(0));o.material=new THREE.MeshBasicMaterial({map:om.map||null,color:col,fog:false});});
      c.position.x=-1.5;mg.add(c);});
    world.add(g);WORLD.moonS=g;}
  const m=WORLD.moonS;if(!m)return;m.visible=!inInt()&&isNightNow()&&F.c3>=5;
  if(m.visible){m.position.set(camera.position.x-160,camera.position.y+105,camera.position.z+300);m.lookAt(camera.position);m.rotateZ(Math.sin(time*.25)*.08);}}
/* ---------- Geschichte ---------- */
{const _to=talkOrlo;talkOrlo=function(){if(F.c2>=6&&F.c3===0){dialog([[N2.or,'Fennick. Ist dir aufgefallen, dass nachts Sterne leuchten, aber kein Mond?'],[N2.or,'Seit sieben Jahren geht er nicht mehr auf. Ich dachte immer, Varkhul hätte ihn gestohlen. Aber Varkhul frisst Träume, keine Himmelskörper.'],
    [N2.or,'Zorgrimm hatte eine ältere Schwester: Ignara, die Glutkönigin. Drachen horten alles, was glänzt. Und nichts glänzt schöner als der Mond.'],
    [N2.or,'Ihr Hort liegt tief in der Drachenfeste. Der Eingang ist das Felsentor hinter Zorgrimms Thronhof. Es ist versiegelt. Sir Morwen hat einmal erzählt, wie Zorgrimm es öffnete.']],
    ()=>{F.c3=1;toast('Neue Hauptquest: Die Glutkönigin');save();});return;}
  if(F.c3>=1&&F.c3<5){dialog(say(N2.or,['Drachen sind eitel. Wenn sie Feuer holen, reißen sie das Maul auf und schauen nach oben. Dann: zur Seite!','Ignara fliegt, wenn sie wütend wird. Achte auf die roten Kreise am Boden.','Bring den Mond heim. Sol ist unausstehlich, wenn sie allein am Himmel ist.'][Math.floor(Math.random()*3)]));return;}
  _to();};}
{const _tm=talkMorwen;talkMorwen=function(){if(F.c3===1){dialog([[N.mo,'Das Felsentor. Zorgrimm hat es mit seinem Feuer geöffnet. Er hielt die Hand an das Siegel, und die Glut in ihm hat es aufgeschmolzen.'],
    [N.mo,'Sein Herzfeuer ist nicht ganz erloschen. Auf dem Podest im Thronhof, wo er fiel, glimmt noch ein Rest Drachenglut. Aber er ist zu schwach, um das Siegel zu schmelzen.'],
    [N.mo,'Ignara schickt Glutboten durchs Land. Sie treiben Gold für ihren Hort ein und tragen dabei ihr Feuer in sich. Drei habe ich gesehen: einen bei den Frostzacken, eine bei Hinkelhain, einen am Giftsumpf.'],
    [N.mo,'Besiege sie. Ihre Funken fliegen zur Glut im Thronhof zurück, und dann brennt sie heiß genug. Die Wegmarken auf deiner Karte zeigen dir, wo sie sind.'],
    [N.mo,'Ich komme nicht mit hinein. Sieben Jahre Käfig waren genug Burg für ein ganzes Leben.']],()=>{F.c3=2;F.gs=F.gs||[];spawnGlut();toast('Hauptquest aktualisiert: Jage die drei Glutboten');save();});return;}
  if(F.c3===2||F.c3===3){dialog(say(N.mo,F.c3===2?((F.gs||[]).length<3?`Noch ${3-(F.gs||[]).length} Glutboten. Sie stehen in den Ecken des Landes und zählen Gold. Wer Gold zählt, passt nicht auf.`:'Die Glut liegt im Thronhof, vor dem Podest. Du kannst sie nicht verfehlen. Sie leuchtet wie ein Leuchtturm.'):'Die Feste ist voller Ritter der Glut. Sie holen weit aus. Weich zur Seite, dann schlag zu.'));return;}
  _tm();};}
{const _ts=talkSol;talkSol=function(){if(F.c3===4&&(F.ms||[]).length<3){dialog([[N.sol,'Ist das … nein. Der ist ja ganz blass! So kann er doch nicht an den Himmel.'],[N3.mond,'Ich trinke noch Licht. Noch '+(3-(F.ms||[]).length)+' Mondorte.']]);return;}if(F.c3===4){dialog([[N.sol,'Da bist du ja! Wo warst du sieben Jahre lang? Weißt du, wie langweilig es ist, allein über den Himmel zu laufen?'],
    [N3.mond,'In einem Goldhaufen. Es war schrecklich. Und glänzend.'],[N.sol,'Fennick, du hast mir meine Träume zurückgebracht, deinen Meister befreit und jetzt auch noch meinen kleinen Bruder.'],[N3.mond,'Kleine Schwester.'],[N.sol,'Kleinen Mond. Hier, nimm das. Ein Stück von uns beiden.']],
    ()=>{F.c3=5;addItem({id:RPG.uid++,slot:'amu',r:4,name:'Sonne-und-Mond-Amulett',st:{hp:5,mp:15,krit:12,regen:60,dmg:3},lvl:9,val:5000});grant(1500,800,'Kapitel 3 abgeschlossen: Die Glutkönigin');
      setTimeout(()=>{const E=$('end');E.querySelector('h1').textContent='Der Mond geht wieder auf';E.querySelector('p').textContent='Sol läuft bei Tag über den Himmel, der Mond bei Nacht, und manchmal, in der Dämmerung, treffen sie sich und streiten. Die Drachenfeste steht noch, und in ihren Goldbergen knistert es. Komm zurück, wann immer du willst: Ignara wartet. Und die Schattengruft auch.';state='menu';E.hidden=false;},2500);});return;}
  _ts();};}
function c3Obj(){switch(F.c3){case 1:return'Frag Sir Morwen in Aschenmark, wie man das Felsentor hinter Zorgrimms Thronhof öffnet.';case 2:return(F.gs||[]).length<3?`Besiege die drei Glutboten (${(F.gs||[]).length}/3): bei den Frostzacken, bei Hinkelhain und am Giftsumpf.`:'Hol die Drachenglut vom Podest im Thronhof.';
  case 3:return player.lv<22?`Werde stark genug für die Drachenfeste (Stufe ${player.lv}/22).`:'Betritt die Drachenfeste durch das Felsentor, kämpf dich zum Hort durch und besiege Ignara.';case 4:return(F.ms||[]).length<3?`Trag den Mond zu den alten Mondorten (${(F.ms||[]).length}/3): Leuchtschlucht, Schrein vor dem Sternenschloss, Steinkreis.`:'Bring den Mond zu Sol Glutbart nach Butterbühl.';}return'Der Mond geht wieder auf.';}
{const _ql=questList;questList=function(){const q=_ql();if(F.c3)q.splice(1,0,{t:'Die Glutkönigin',tag:'Hauptquest · Kapitel 3',done:F.c3>=5,d:c3Obj()});return q;};}
{const _mf=markFor;markFor=function(id){if(id==='orlo'&&F.c2>=6&&F.c3===0)return'!';if(id==='morwen'&&F.c3===1)return'!';if(id==='sol'&&F.c3===4)return'?';return _mf(id);};}
function c3Targets(){const NP=id=>npcs[id]?[npcs[id].g.position.x,npcs[id].g.position.z]:null;switch(F.c3){case 0:return F.c2>=6?[NP('orlo')]:[];case 1:return[NP('morwen')];case 2:return(F.gs||[]).length<3?GBOTEN.filter((b,i)=>!F.gs.includes(i)).map(b=>[b.x,b.z]):[[0,1398]];case 3:return[[0,1417]];case 4:return(F.ms||[]).length<3?MONDORTE.filter((m,i)=>!F.ms.includes(i)).map(m=>[m.x,m.z]):[NP('sol')];}return[];}
{const _qt=questTargets;questTargets=function(){const tq=trackedQ();if(tq&&tq.t==='Die Glutkönigin')return c3Targets().filter(Boolean);const t=_qt();if(!tq)t.push(...c3Targets().filter(Boolean));return t;};}
ANIM.feste=dt=>{moonTick();if(state==='play'){feTick(dt);gbTick();msTick();}};
MAP_POI.push(['Drachenfeste (Felsentor)',0,1440,'danger']);
/* ---------- Akt 3, erweitert: Glutboten und Mondorte ---------- */
function bigE(e,sc){const k=sc/e.g.scale.x;e.g.scale.setScalar(sc);e.bs=sc;e.r*=k;e.hitY*=k;return e;}
function showBoss(e){activeBoss=e;$('boss').hidden=false;$('bossName').textContent=e.name;updHUD();}
function owE(e,o){Object.assign(e,o);e.max=e.hp;e.noRespawn=1;e.aggro=1;e.aggroT=1e9;e.lootTier=8;return e;}
const GBOTEN=[{n:'Schwelbrand der Glutbote',x:-802,z:-1042,k:'golem',say:'Gold! Gib dein Gold her, kleiner Zauberer. Ignara zählt jede Münze, und mir fehlen noch dreihundert.'},
  {n:'Funkenkralle die Glutbotin',x:712,z:812,k:'knight',say:'Hinkelhain zahlt seinen Tribut in Hühnern. Die Königin hasst Hühner. Ich nehme stattdessen dich.'},
  {n:'Aschenmaul der Glutbote',x:798,z:58,k:'skel',say:'Im Sumpf rostet alles, nur das Feuer nicht. Ich bin das Feuer. Na ja, ein Funke davon.'}];
const MONDORTE=[{n:'Leuchtschlucht',x:45,z:-770,say:'Hier hat mich früher jeder Glühwurm gegrüßt. Ach, das kitzelt. Mehr Licht!'},
  {n:'Schrein vor dem Sternenschloss',x:30,z:-1180,say:'Die Sterne haben mich vermisst. Sie sagen es nicht, aber sie funkeln lauter.'},
  {n:'Steinkreis',x:600,z:-575,say:'Die alten Steine haben meinen Lauf gezählt, Nacht für Nacht. Jetzt bin ich wieder ganz. Bring mich zu Sol!'}];
const GB={live:[],ms:null};
function gbTick(){if(F.c3!==2||!F.gs)return;GBOTEN.forEach((b,i)=>{if(F.gs.includes(i)||GB.live[i])return;if(Math.hypot(player.pos.x-b.x,player.pos.z-b.z)>65)return;
  let e;if(b.k==='golem'){e=owE(golemE(b.x,b.z,{}),{name:b.n,hp:3200,dmg:3,xp:900,gold:260,elite:1});bigE(e,1.35);for(let k=0;k<3;k++)owE(goblinE(b.x+R(-8,8),b.z+R(-8,8),'glut'),{hp:260,dmg:2,xp:60,gold:20});}
  else if(b.k==='knight'){e=owE(knightE(b.x,b.z,true),{name:b.n,hp:2800,dmg:3,xp:900,gold:260,elite:1});bigE(e,1.8);for(let k=0;k<3;k++)owE(knightE(b.x+R(-9,9),b.z+R(-9,9),false),{hp:420,dmg:2,xp:110,gold:40});}
  else{e=owE(skelE(b.x,b.z,{}),{name:b.n,hp:2600,dmg:3,xp:900,gold:260,elite:1});bigE(e,1.6);for(let k=0;k<4;k++)owE(skelE(b.x+R(-8,8),b.z+R(-8,8),{}),{hp:480,dmg:2,xp:120,gold:40});}
  GB.live[i]=e;showBoss(e);flash('#ff6020',.35);beep(80,.6,'sawtooth',.08);dialog([[b.n,b.say]]);
  e.onDie=()=>{GB.live[i]=null;if(!F.gs.includes(i))F.gs.push(i);const n=F.gs.length;burst(e.g.position.clone().setY(e.g.position.y+3),0xff8030);
    dialog(n<3?[[N.nar,'Ein Funke löst sich aus dem Glutboten und saust davon, nach Süden, Richtung Thronhof.'],[N.fen,`Noch ${3-n}. Hoffentlich zählen die anderen auch gerade Gold.`]]
      :[[N.nar,'Der letzte Funke zischt über das Land. Weit im Süden, im Thronhof, flammt die Drachenglut auf wie ein Leuchtfeuer.'],[N.fen,'Jetzt ist sie heiß genug. Zurück zum Thronhof!']],
      ()=>{spawnGlut();toast(n<3?`Glutboten besiegt: ${n}/3`:'Hauptquest aktualisiert: Hol die Drachenglut');save();});};});}
function msTick(){if(F.c3!==4||!F.ms||F.ms.length>=3)return;
  if(GB.ms){const w=GB.ms;if(w.list.some(e=>e.hp>0))return;const m=MONDORTE[w.i];GB.ms=null;if(!F.ms.includes(w.i))F.ms.push(w.i);
    const c=player.pos.clone().setY(player.pos.y+3);for(let k=0;k<4;k++)burst(c.clone().add(new THREE.Vector3(R(-2,2),R(0,2),R(-2,2))),0xbfe0ff);flash('#cfe4ff',.6);beep(784,.6,'sine',.07);
    dialog([[N3.mond,m.say]],()=>{toast(F.ms.length<3?`Mondorte: ${F.ms.length}/3`:'Hauptquest aktualisiert: Bring den Mond zu Sol');save();});return;}
  MONDORTE.forEach((m,i)=>{if(GB.ms||F.ms.includes(i)||Math.hypot(player.pos.x-m.x,player.pos.z-m.z)>16)return;const L=[],x=m.x,z=m.z,at=r=>{const t=R(0,TAU);return[x+Math.sin(t)*r,z+Math.cos(t)*r];};
    if(i===0){for(let k=0;k<5;k++){const[p,q]=at(14);L.push(owE(batE(p,H(p,q)+R(4,7),q),{hp:160,dmg:2,xp:50,gold:15}));}for(let k=0;k<2;k++){const[p,q]=at(16);L.push(owE(skelE(p,q,{}),{hp:480,dmg:2,xp:120,gold:40}));}}
    else if(i===1){for(let k=0;k<3;k++){const[p,q]=at(16);L.push(owE(knightE(p,q,false),{hp:420,dmg:2,xp:110,gold:40}));}const[p,q]=at(18);L.push(owE(knightE(p,q,true),{hp:900,dmg:3,xp:200,gold:80,elite:1}));}
    else{const[p,q]=at(18);const g=owE(golemE(p,q,{}),{name:'Glutwächter',hp:2600,dmg:3,xp:500,gold:160,elite:1});L.push(g);showBoss(g);for(let k=0;k<3;k++){const[u,v]=at(14);L.push(owE(goblinE(u,v,'glut'),{hp:260,dmg:2,xp:60,gold:20}));}}
    GB.ms={i,list:L};flash('#ff5020',.3);beep(80,.6,'sawtooth',.08);
    dialog([[N3.mond,'Oh, schön, hier … Moment. Es wird warm. Das ist nicht mein Licht.'],[N.nar,'Ignaras Nachhut hat das Silber gerochen.']]);});}
