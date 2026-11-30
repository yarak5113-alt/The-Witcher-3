/* Der Fluch der Sonnenfratze — 30-titan.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===================== KAPITEL 7: DER TITAN HINTER DEM BERG =====================
   Das Auge im Wachberg war nie das Auge des Bergs: Es war das Auge des Titanen Grauwacht, der seit hundert Jahren unter dem Fels liegt und durch den Berg
   in die Welt geschaut hat. Kaum ist es eingeschläfert, reißt er es aus dem Fels und steht auf.
   Wichtelschenke (Ende von Kapitel 6) → der Titan erhebt sich hinter dem Berg, das Auge fehlt im Berg → Orlo am Runentor schießt Fennick in den Himmel
   → Kampf auf einer Wolkeninsel über den Wolken (abseits der Karte bei x≈5200) → zurück zum Runentor.
   F.c6: 0 offen · 1 Titan erwacht, zu Orlo · 2 besiegt
   Kampf in drei Phasen. Lebenspunkte und Schaden richten sich nach dem Spieler (wie in Aschwend), damit gute Ausrüstung ihn nicht zum Spaziergang macht.
   Der Titan ist gepanzert; nur liegende Fäuste (Kristallknöchel) und, ab Phase 2, sein Auge über Orlos Runenkreise sind verwundbar.
   Phase 1: Faustschläge, Felsregen. Phase 2 (Gewitter): dazu Augenstrahl, Sternschnuppen, Wolkenwächter. Phase 3 (Blutrot): alles schneller, Doppelschläge.
   Modell aus Blender: titan (Empties armL/armR = Schultern, foreL/foreR = Ellbogen, headN, core, eyeN mit eiris/elidU/elidD). Zwei-Knochen-IK für die Arme. */
{const _ff=freshFlags;freshFlags=function(){return Object.assign(_ff(),{c6:0,tiK:0});};F=freshFlags();}
const N6={ti:'Grauwacht, der Bergtitan'},TI_LV=42;
const TI={on:false,X:5200,Z:-62,R:26,built:false,list:[],ow:null,owK:1,fly:null,pad:null,boss:null,f:null,dead:0,ph:1,intro:0,bolts:[],mets:[],beam:null,lt:3};
const TS=4.2,TY=8-24*TS-24,TZ=TI.Z-TI.R-2-7.6*TS-15;
const TOW=(()=>{const[x,z]=k5W(WB,0,-172);return{x,z,ry:Math.atan2(-x,-z)};})();
{const _ii=inInt;inInt=function(){return _ii()||TI.on;};}
{const _c=constrain;constrain=function(p){if(p.x>5000){const dx=p.x-TI.X,dz=p.z-TI.Z,d=Math.hypot(dx,dz),r=TI.R-.6;if(d>r){p.x=TI.X+dx/d*r;p.z=TI.Z+dz/d*r;}return;}_c(p);};}
{const _rt=regionTarget;regionTarget=function(){if(TI.on){const ph=TI.dead?1:TI.ph;
    if(ph===1){tgt.top.set('#2a3a9a');tgt.mid.set('#7a8ae0');tgt.bot.set('#e0c8f0');tgt.sc.set('#fff0c0');tgt.fog.set('#c8c0ec');}
    else if(ph===2){tgt.top.set('#06061a');tgt.mid.set('#2a2a5a');tgt.bot.set('#6a5a9a');tgt.sc.set('#bff0ff');tgt.fog.set('#3a3a6a');}
    else{tgt.top.set('#1a0204');tgt.mid.set('#6a0a10');tgt.bot.set('#e05a2a');tgt.sc.set('#ffb060');tgt.fog.set('#6a1a14');}
    tgt.sp=ph===1?1:0;tgt.st=ph===2?1:0;tgt.storm=0;tgt.fn=160;tgt.ff=700;
  if(curReg!=='Über den Wolken'){curReg='Über den Wolken';$('region').textContent=curReg;}return;}_rt();};}
function tiNodes(c){const n=k=>c.getObjectByName(k);return{armL:n('armL'),armR:n('armR'),foreL:n('foreL'),foreR:n('foreR'),head:n('headN'),core:n('core'),eye:n('eyeN'),iris:n('eiris'),lidU:n('elidU'),lidD:n('elidD'),root:c};}
function tiLids(N,k){if(N&&N.lidU){N.lidU.rotation.x=2.82*k;N.lidD.rotation.x=-2.82*k;}}
/* ---------- Der Titan hinter dem Wachberg (Oberwelt) ---------- */
function owTitan(){if(TI.ow&&TI.ow.parent)return;const g=new THREE.Group(),y=H(TOW.x,TOW.z);g.userData.y0=isFinite(y)?y:0;g.position.set(TOW.x,g.userData.y0-110,TOW.z);
  g.rotation.y=TOW.ry;g.scale.setScalar(16);world.add(g);TI.ow=g;
  withMdl('titan',m=>{if(!g.parent)return;const c=m.clone(true);c.traverse(o=>{if(o.isMesh&&o.material){o.material=o.material.clone();o.material.fog=false;}});g.add(c);g.userData.N=tiNodes(c);});}
/* das Auge ist aus dem Berg verschwunden: leere, dunkle Höhle mit offenen Lidern */
function owSocket(){const M_=K5.m;if(!M_||!K5.mg)return;const gone=F.c6>=1;if(K5.sock===gone)return;K5.sock=gone;
  for(const k of['ball','iris','irisD']){const o=K5.mg.getObjectByName(k);if(o)o.visible=!gone;}
  if(gone&&!K5.hole){const ir=M_.iris;if(ir){const p=new THREE.Vector3();ir.getWorldPosition(p);const h=new THREE.Mesh(new THREE.SphereGeometry(26,16,12),new THREE.MeshBasicMaterial({color:0x05030a}));h.position.copy(p);h.scale.set(1,1,.35);
      h.quaternion.copy(K5.mg.quaternion);world.add(h);K5.hole=h;}}
  if(K5.hole)K5.hole.visible=gone;}
function owTick(dt){owSocket();if(F.c6>=1&&K5.m&&K5.m.lidU){K5.m.lidU.rotation.x=0;K5.m.lidD.rotation.x=0;}
  const want=F.c6===1&&F.c5>=6;
  if(!want){if(TI.ow){world.remove(TI.ow);TI.ow=null;}if(camera.far!==520&&!TI.on){camera.far=520;camera.updateProjectionMatrix();}return;}
  owTitan();const g=TI.ow,far=inInt()?520:1500;if(camera.far!==far){camera.far=far;camera.updateProjectionMatrix();}
  if(TI.owK<1){TI.owK=Math.min(1,TI.owK+dt/11);CB.shake=Math.max(CB.shake,.5*(1-TI.owK)+.15);if(Math.random()<dt*3)sfx('rumble');}
  const k=TI.owK,e=1-Math.pow(1-k,3);g.position.y=g.userData.y0-110-650*(1-e);
  const N=g.userData.N;if(N&&N.armL){const s=Math.sin(time*.35);N.armL.rotation.x=-.1+s*.12;N.armR.rotation.x=-.1-s*.12;N.foreL.rotation.x=-.2+s*.08;N.foreR.rotation.x=-.2-s*.08;
    N.head.rotation.y=Math.sin(time*.2)*.25;N.head.rotation.x=.12+Math.sin(time*.5)*.04;tiLids(N,(time%7)<.2?1:0);
    if(N.iris&&k>=1){K5._v.copy(player.pos);K5._v.y+=1.5;N.iris.lookAt(K5._v);}}}
function titanRise(){if(F.c6)return;F.c6=1;TI.owK=0;owTitan();save();sfx('rumble');sfx('roar');CB.shake=Math.max(CB.shake,1);flash('#2a1a40',.6);
  camYaw=Math.atan2(-(TOW.x-player.pos.x),-(TOW.z-player.pos.z));camPitch=.06;
  dialog([[N5.fi,'Moment mal. Das Auge im Berg … wem hat das eigentlich gehört? Berge haben doch keine Augen.'],
    [N5.pu,'Fitzli, das ist ein Wachberg. Der hat eben ein Auge. Das ist so wie … wie …'],
    [N.nar,'Der Boden bricht. Die Karten fliegen vom Tisch. Am Wachberg reißt der Fels auf, genau dort, wo das Auge war, und das Auge ist weg. Zurück bleibt ein schwarzes Loch im Stein.'],
    [N.nar,'Dann schiebt sich hinter dem Berg etwas in den Himmel, höher als der Gipfel, höher als die Wolken: Schultern, auf denen ganze Wälder wachsen, eine Krone aus Hörnern und mitten im Gesicht ein grünes Auge, das ihr alle kennt.'],
    [N5.ro,'… Das war nie ein Berg.'],
    [N6.ti,'MEIN AUGE. Hundert Jahre lag ich unter dem Fels, und durch den Berg habe ich die Welt gesehen. Hundert Jahre habe ich gewartet. Und ihr … ihr habt es ZUGEDRÜCKT.'],
    [N6.ti,'Jetzt sehe ich wieder. Und was ich sehe, trage ich ab. Stein für Stein. Stern für Stern.'],
    [N2.or,'(Eine Rune leuchtet vor Fennick in der Luft, und Orlos Stimme kommt heraus.) Fennick! Komm sofort zum Runentor! Am Boden kommst du nicht an ihn heran. Ich schieße dich hoch!'],
    [N.fen,'Schießen? Was heißt hier schießen?']],()=>{toast('Neue Hauptquest: Der Titan hinter dem Berg');updHUD();save();});}
/* Ende von Kapitel 6 führt direkt hierher; alte Spielstände starten das Erwachen beim nächsten Gespräch mit Pumpernickel */
{const _tw=talkWichtel;talkWichtel=function(id){if(id==='pumpernickel'&&F.c5>=6&&!F.c6){titanRise();return;}_tw(id);};}
/* Orlo wartet am Runentor und schießt Fennick hoch */
{const _ot=orloTick;orloTick=function(){if(F.c6===1&&F.c5>=6){const o=npcs.orlo;if(!o)return;if(!K5.orloHome){K5.orloHome=o.g.position.clone();const[x,z]=k5W(RTOR,-6,7);const y=H(x,z);o.g.position.set(x,isFinite(y)?y:0,z);o.g.rotation.y=RTOR.ry;}return;}_ot();};}
{const _to=talkOrlo;talkOrlo=function(){if(F.c6===1&&F.c5>=6){orloLaunch();return;}_to();};}
function orloLaunch(){if(player.lv<TI_LV){dialog(say(N2.or,`Da oben bläst er dich mit einem Atemzug von der Insel. Komm mit Stufe ${TI_LV} wieder, dann schieße ich dich hoch.`));toast(`Der Titan: ab Stufe ${TI_LV} (du bist Stufe ${player.lv})`);return;}
  dialog((F.tiT?[[N2.or,'Noch einmal? Arme an den Körper!']]:[[N2.or,'Er trägt eine Haut aus Fels, da prallt alles ab. Aber wenn er mit der Faust auf die Wolkeninsel haut, bleibt die Faust kurz liegen. Hau auf die Kristallknöchel!'],
    [N2.or,'Und sein Auge. Das Auge ist das Einzige an ihm, das nicht aus Stein ist. Wenn er wütend wird, setze ich dir Runenkreise. Stell dich hinein, dann schleudere ich dich mitten hinein.'],
    [N.fen,'Ins AUGE? Das ist eklig.'],[N2.or,'Das ist Magie, Fennick. Magie ist oft eklig. Arme an den Körper. Knie zusammen. Nicht schreien, das bringt nichts.'],
    [N.nar,'Orlo stößt den Stab auf den Boden. Unter Fennick leuchtet eine Rune auf, und dann ist der Boden plötzlich sehr, sehr weit weg.']]),
    ()=>{F.tiT=1;if(riding)toggleBroom();TI.fly={mode:'launch',t:0,from:player.pos.clone()};player.inv=4;sfx('wake');flash('#9ad8ff',.6);});}
/* ---------- Die Wolkeninsel ---------- */
function skyBuild(){if(TI.built)return;TI.built=true;const X=TI.X,Z=TI.Z,R_=TI.R,grp=new THREE.Group();TI.grp=grp;scene.add(grp);
  const isle=M('tiIsle',()=>lam({map:T.stone(5,5),color:0xd8d0f0})),rock=M('tiRock',()=>lam({map:T.stone(2,2),color:0x9a90c8}));
  const cloud=M('tiCloud',()=>lam({color:0xffffff,emissive:0x8a80b0})),cloud2=M('tiCloud2',()=>lam({color:0xf0e8ff,emissive:0x6a60a0,transparent:true,opacity:.92}));
  const rune=M('tiRune',()=>new THREE.MeshBasicMaterial({color:0x8ae0ff,transparent:true,opacity:.85,side:THREE.DoubleSide}));
  const top=P(new THREE.CylinderGeometry(R_+1,R_-3,5,56),isle,grp,X,-2.5,Z);top.material=isle;
  const und=P(G.cone,rock,grp,X,-20,Z,R_-3,32,R_-3);und.rotation.x=PI;
  for(const[r0,r1]of[[R_-3.2,R_-2.6],[R_*.45,R_*.45+.5],[3,3.4]]){const m=new THREE.Mesh(new THREE.RingGeometry(r0,r1,64),rune);m.rotation.x=-PI/2;m.position.set(X,.06,Z);grp.add(m);}
  for(let k=0;k<12;k++){const a=k/12*TAU,m=P(G.box,rune,grp,X+Math.sin(a)*R_*.72,.07,Z+Math.cos(a)*R_*.72,.5,.02,3);m.rotation.y=a;}
  /* zerbrochene Säulen am Rand */
  for(let k=0;k<8;k++){const a=k/8*TAU+.2;if(Math.abs(Math.atan2(Math.sin(a+PI),Math.cos(a+PI)))<.7)continue;const x=X+Math.sin(a)*(R_-1.5),z=Z+Math.cos(a)*(R_-1.5),h=R(3,9);P(G.cyl,rock,grp,x,h/2,z,1.1,h,1.1);props.push({x,z,r:1.3});}
  for(let k=0;k<36;k++){const a=k/36*TAU+R(-.05,.05),r=R_+R(.5,3.5);P(G.sph,k%2?cloud:cloud2,grp,X+Math.sin(a)*r,R(-2.5,-.5),Z+Math.cos(a)*r,R(2.5,4.5),R(1.4,2.4),R(2.5,4.5));}
  const sea=P(G.circ,M('tiSea',()=>new THREE.MeshLambertMaterial({color:0xf2ecff,emissive:0x6a6080})),grp,X,-40,Z,1100,1100,1);sea.rotation.x=-PI/2;
  for(let k=0;k<80;k++){const a=R(0,TAU),r=R(60,480);P(G.sph,k%3?cloud:cloud2,grp,X+Math.sin(a)*r,-40+R(-2,8),Z+Math.cos(a)*r,R(18,50),R(6,16),R(18,50));}
  for(let k=0;k<10;k++){const a=R(0,TAU),r=R(90,230),x=X+Math.sin(a)*r,z=Z+Math.cos(a)*r,y=R(-8,70),s=R(5,13);P(G.cyl,isle,grp,x,y,z,s,1.5,s);const c=P(G.cone,rock,grp,x,y-s*1.1,z,s*.9,s*2,s*.9);c.rotation.x=PI;}
  /* Orlo schwebt auf einer Runenscheibe am Rand */
  const og=new THREE.Group();og.position.set(X+R_*.55,0,Z+R_+5);og.rotation.y=-.5+PI;grp.add(og);
  const od=P(new THREE.CylinderGeometry(2.2,1.6,.5,20),rock,og,0,1.6,0);od.material=rock;{const m=new THREE.Mesh(new THREE.RingGeometry(1.6,2,32),rune);m.rotation.x=-PI/2;m.position.y=1.9;og.add(m);}
  og.add(glow(0x8ae0ff,6));if(WORLD.orlo){const c=WORLD.orlo.clone(true);c.position.set(0,1.85,0);c.rotation.set(0,PI,0);og.add(c);}TI.og=og;
  /* der Titan steht in den Wolken vor der Insel */
  const tg=new THREE.Group();tg.position.set(X,TY,TZ);tg.scale.setScalar(TS);grp.add(tg);TI.tg=tg;
  const fb=new THREE.Group();tg.add(fb);P(G.sph,stM(),fb,0,22,0,12,16,9);P(G.sph,stM(),fb,0,35,1,4.5);
  withMdl('titan',m=>{fb.visible=false;const c=m.clone(true);c.traverse(o=>{if(o.isMesh&&o.material&&/^glow_tiRune|^glow_tiCore/.test(o.material.name||'')){o.material=o.material.clone();(TI.runeM=TI.runeM||[]).push(o.material);}});
    tg.add(c);TI.N=tiNodes(c);const gl=glow(0xbff0ff,14);gl.position.set(0,24,8.5);c.add(gl);TI.coreGl=gl;
    for(const s of['L','R']){const g2=glow(0xbff0ff,6);g2.position.set(s==='L'?-11.5:11.5,8,4);TI.N['fore'+s].add(g2);}
    if(TI.N.eye){const eg=glow(0x7aff9a,7);eg.position.set(0,35,8);c.add(eg);TI.eyeGl=eg;}});
  for(const[x,y,z,c,i]of[[0,40,-30,0xbff0ff,1.8],[0,25,20,0xfff0c0,1.2]]){const l=new THREE.PointLight(c,i,160,1.4);l.position.set(X+x,y,Z+z);grp.add(l);}
  grp.visible=false;}
/* Zwei-Knochen-IK im lokalen Raum des Titanen: Oberarm (Schulter→Ellbogen, 10) und Unterarm (Ellbogen→Faust, 11), zur Not gedehnt */
const TI_DOWN=new THREE.Vector3(0,-1,0),_tv=new THREE.Vector3(),_te=new THREE.Vector3(),_tb=new THREE.Vector3(),_twv=new THREE.Vector3();
function tiIK(A,Fo,S,T,side){const a=10,b=11;_tv.copy(T).sub(S);let L=_tv.length()||1,k=1;if(L>(a+b)*.97)k=Math.min(1.5,L/((a+b)*.97));const A_=a*k,B_=b*k;L=Math.min(L,(A_+B_)*.999);_tv.normalize();
  _tb.set(side*.7,.5,-.6);_tb.addScaledVector(_tv,-_tb.dot(_tv)).normalize();const ca=Math.max(-1,Math.min(1,(A_*A_+L*L-B_*B_)/(2*A_*L))),sa=Math.sqrt(1-ca*ca);
  _te.copy(S).addScaledVector(_tv,A_*ca).addScaledVector(_tb,A_*sa);
  A.quaternion.setFromUnitVectors(TI_DOWN,_tv.copy(_te).sub(S).normalize());A.scale.set(1,k,1);
  Fo.position.copy(_te);Fo.quaternion.setFromUnitVectors(TI_DOWN,_tv.copy(T).sub(_te).normalize());Fo.scale.set(1,k,1);}
const TI_S={L:new THREE.Vector3(-11.5,30,0),R:new THREE.Vector3(11.5,30,0)};
function tiFist(s,dt){const f=TI.f[s],N=TI.N,side=s==='L'?-1:1;if(!N||!N.armL)return;f.t+=dt;const S=TI_S[s],fast=TI.ph===3?.75:1;
  const idle=_twv.set(side*13,10.5+Math.sin(time*.8+side)*.8,7);let want=idle,rate=3;
  if(f.st==='raise'){want=_twv.set(side*14,42,8);rate=4;if(f.t>1.15*fast){f.st='fall';f.t=0;}}
  else if(f.st==='fall'){want=f.loc;rate=18;if(f.t>.3){f.st='rest';f.t=0;const w=f.wp;CB.shake=Math.max(CB.shake,1);sfx('boom');flash('#ffffff',.15);
    for(let k=0;k<10;k++)burst(new THREE.Vector3(w.x+R(-9,9),R(.5,3),w.z+R(-9,9)),k%2?0xffffff:0x9ad8ff);tiRing(w.x,w.z,0x9ad8ff);}}
  else if(f.st==='rest'){want=f.loc;rate=18;if(f.t>f.rest){f.st='lift';f.t=0;}}
  else if(f.st==='lift'){rate=2.5;if(f.t>1){f.st='idle';f.t=0;}}
  f.cur.lerp(want,Math.min(1,dt*rate));tiIK(N['arm'+s],N['fore'+s],S,f.cur,side);}
/* Staubring beim Aufschlag (nur Schau) */
function tiRing(x,z,col){const g=new THREE.Mesh(new THREE.RingGeometry(.85,1,40),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.8,side:THREE.DoubleSide,depthWrite:false}));g.rotation.x=-PI/2;g.position.set(x,.3,z);TI.grp.add(g);TI.bolts.push({g,t:0,ring:1});}
/* Faust auf die Insel: Weltziel → lokal (Faustmitte 2.8 Einheiten über dem Boden) */
/* Anteil der Herzen. 16-kampf rechnet die Stufe noch drauf, deshalb hier wieder herausteilen (sonst wird aus 42 % auf Stufe 42 ein Sofort-K.o.) */
const tiDmg=f=>Math.max(1,Math.ceil(player.maxHp*f))/(1+player.lv*.035);
function tiSlam(s,x,z,rest){const f=TI.f[s];if(f.st!=='idle')return false;const d=Math.hypot(x-TI.X,z-TI.Z),m=TI.R-6;if(d>m){x=TI.X+(x-TI.X)/d*m;z=TI.Z+(z-TI.Z)/d*m;}
  f.wp=new THREE.Vector3(x,0,z);TI.tg.updateMatrixWorld();f.loc=TI.tg.worldToLocal(new THREE.Vector3(x,2.8*TS,z));f.st='raise';f.t=0;f.rest=rest;
  k5Mark(x,z,9.5,1.15*(TI.ph===3?.75:1)+.3,{dmg:tiDmg(.3),col:TI.ph===3?0xff5a3a:0x9ad8ff});return true;}
function tiE(){const g=new THREE.Group();g.position.set(TI.X,8,TZ+7.6*TS);world.add(g);const pd=Math.max(1,totalDmg()*dmgMul());
  const e=addEnemy(g,{kind:'titan',name:N6.ti,hp:Math.max(40000,Math.round(pd*320)),r:4,hitY:0,dmg:4,xp:Math.round(xpNeed(player.lv)*1.5),gold:5000,ai:titanAI,elite:1,lootTier:9,noRespawn:1,aggro:1,aggroT:1e9,shield:true,noAim:0,t:0,cd:3,st:'intro',sm:0,keep:1});
  return e;}
/* Weltposition des Auges */
const _tep=new THREE.Vector3();
function tiEyePos(){if(TI.N&&TI.N.eye){TI.N.eye.getWorldPosition(_tep);_tep.z+=2.7*TS*.8;return _tep;}return _tep.set(TI.X,TY+35*TS,TZ+7*TS);}
/* Trefferpunkt folgt der liegenden Faust, sonst sitzt er gepanzert am Auge */
function tiTarget(e){let best=null;for(const s of['L','R']){const f=TI.f[s];if(f.st==='rest'&&(!best||f.t<best.t))best=f;}
  if(best&&!TI.dead){e.g.position.set(best.wp.x,0,best.wp.z);e.r=9;e.hitY=4;e.shield=false;}
  else{e.g.position.copy(tiEyePos());e.r=6;e.hitY=0;e.shield=true;}}
function titanAI(e,dt,d){e.kb=null;e.t+=dt;if(!TI.on||TI.dead){return;}tiTarget(e);if(activeBoss!==e)showBoss(e);
  if(e.st==='intro'){if(TI.intro>=6){e.st='fight';e.t=0;}return;}
  const ph=e.hp>e.max*.66?1:e.hp>e.max*.33?2:3;
  if(ph!==TI.ph){TI.ph=ph;flash(ph===2?'#bff0ff':'#ff3020',.6);CB.shake=Math.max(CB.shake,1.2);sfx('roar');sfx('boom');CB.slow=.3;CB.slowT=.8;
    if(ph===2){dialog([[N6.ti,'Du kratzt an mir wie ein Spatz an einem Felsen. HIMMEL! Verdunkle dich!'],[N.nar,'Der Himmel wird schwarz. Blitze zucken durch die Wolken, und von oben fallen Sterne.'],
        [N2.or,'(von seiner Runenscheibe) Jetzt ist er wütend, und wütend macht er das Auge weit auf! Ich setze dir Runenkreise. Ab ins Auge mit dir!']]);tiSummon(2);}
    else{dialog([[N6.ti,'GENUG!'],[N.nar,'Die Runen auf seinem Körper glühen rot. Der Himmel brennt. Die Wolkeninsel bebt unter seinen Fäusten.'],[N2.or,'Halt durch, Fennick! Er hat nicht mehr viel!']]);
      if(TI.runeM)for(const m of TI.runeM)m.color.setHex(0xff4a2a);tiSummon(2);}
    return;}
  e.cd-=dt;e.sm+=dt;if(ph>=2&&e.sm>20){e.sm=0;if(TI.list.filter(x=>x.hp>0&&x.summon).length<3)tiSummon(ph===3?2:1);}
  if(e.cd>0||TI.f.L.st!=='idle'||TI.f.R.st!=='idle'||TI.beam)return;const pp=player.pos,r=Math.random(),rest=ph===3?2.4:ph===2?2.8:3.2;
  const lead=(k)=>[pp.x+CB.pv.x*k,pp.z+CB.pv.z*k];
  if(ph>=2&&r<(ph===3?.38:.25)){/* Doppelschlag, danach Runenkreis */const[x,z]=lead(.4);tiSlam('L',x-9,z,rest);tiSlam('R',x+9,z,rest);TI.dbl=1;if(!TI.dT){TI.dT=1;toast('Beide Fäuste! Raus aus den Kreisen!');}e.cd=ph===3?4:5;}
  else if(r<.58){const[x,z]=lead(.5);tiSlam(x<TI.X?'L':'R',x,z,rest);if(!TI.sT){TI.sT=1;toast('Die Faust bleibt liegen: hau auf die Kristallknöchel!');}
    if(ph===3&&Math.random()<.5)setTimeout(()=>{if(TI.on&&!TI.dead&&state==='play'){const[x2,z2]=lead(.5);tiSlam(x2<TI.X?'R':'L',x2,z2,rest);}},700);e.cd=ph===3?1.6:2.4;}
  else if(ph>=2&&r<.78){tiBeam();e.cd=ph===3?2.2:3;}
  else{/* Felsregen aus den Händen */const from=new THREE.Vector3(TI.X,26,TZ+30);const n=ph===1?6:ph===2?8:11;for(let k=0;k<n;k++){const tx=pp.x+R(-7,7),tz=pp.z+R(-7,7),fl=1.5,v=new THREE.Vector3(tx-from.x,0,tz-from.z).multiplyScalar(1/fl);v.y=(pp.y-from.y+.5*20*fl*fl)/fl;
      enemyShot(from.clone().add(new THREE.Vector3(R(-14,14),R(-3,3),0)),v,ph===3?0xff7a4a:0xbfa8ff,2.2,20,tiDmg(.1));}sfx('mshot');if(!TI.rT){TI.rT=1;toast('Felsregen! Lauf!');}e.cd=ph===3?1.6:2.4;}}
/* Augenstrahl: das Auge lädt auf, dann fegt ein Strahl quer über die Insel */
function tiBeam(){const pp=player.pos,ep=tiEyePos().clone(),dx=pp.x-ep.x,dz=pp.z-ep.z,l=Math.hypot(dx,dz)||1,px=-dz/l,pz=dx/l,s=Math.random()<.5?1:-1;
  const m=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,1,10,1,true),new THREE.MeshBasicMaterial({color:0x7aff9a,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));m.visible=false;TI.grp.add(m);
  const gl=glow(0x7aff9a,6);TI.grp.add(gl);gl.visible=false;
  TI.beam={t:0,m,gl,a:new THREE.Vector3(pp.x-px*s*24,0,pp.z-pz*s*24),b:new THREE.Vector3(pp.x+px*s*24,0,pp.z+pz*s*24),hit:0};sfx('zap');if(!TI.bT){TI.bT=1;toast('Sein Auge glüht! Der Strahl fegt über die Insel: roll durch oder spring!');}}
function tiBeamTick(dt){const B=TI.beam;if(!B)return;B.t+=dt;const ch=1.1,sw=TI.ph===3?1.3:1.8;if(TI.eyeGl)TI.eyeGl.scale.setScalar(7+(B.t<ch?B.t*30:20));
  if(B.t<ch){if(Math.random()<.5)burst(tiEyePos().clone(),0x7aff9a);return;}
  const k=Math.min(1,(B.t-ch)/sw),p=_tv.lerpVectors(B.a,B.b,k);const d=Math.hypot(p.x-TI.X,p.z-TI.Z);if(d>TI.R+2){p.x=TI.X+(p.x-TI.X)/d*(TI.R+2);p.z=TI.Z+(p.z-TI.Z)/d*(TI.R+2);}
  const ep=tiEyePos(),dir=_te.copy(p).sub(ep),L=dir.length();B.m.visible=B.gl.visible=true;B.m.position.copy(ep).addScaledVector(dir,.5);B.m.scale.set(1,L,1);B.m.quaternion.setFromUnitVectors(_UPV,dir.normalize());B.gl.position.copy(p).setY(.5);
  if(Math.random()<.8)burst(p.clone().setY(.4),Math.random()<.5?0x7aff9a:0xffffff);CB.shake=Math.max(CB.shake,.25);
  if(!B.hit&&Math.hypot(player.pos.x-p.x,player.pos.z-p.z)<2.6&&player.pos.y<1.4){B.hit=1;hurt(tiDmg(.24));}
  if(k>=1){TI.grp.remove(B.m);TI.grp.remove(B.gl);TI.beam=null;if(TI.eyeGl)TI.eyeGl.scale.setScalar(7);}}
/* Gewitter (Phase 2+): Blitze in die Wolken und fallende Sterne auf die Insel */
function tiStorm(dt){if(TI.dead||TI.ph<2||TI.intro<6)return;TI.lt-=dt;
  if(TI.lt<=0){TI.lt=R(1.2,3.5);const a=R(0,TAU),r=R(50,220),x=TI.X+Math.sin(a)*r,z=TI.Z+Math.cos(a)*r;const m=P(G.box,M('tiBolt',()=>new THREE.MeshBasicMaterial({color:0xe8f4ff,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false})),TI.grp,x,40,z,1.2,180,1.2);
    m.rotation.z=R(-.15,.15);TI.bolts.push({g:m,t:0});flash(TI.ph===3?'#ffb0a0':'#e8f0ff',.18);sfx('boom');}
  if(Math.random()<dt*(TI.ph===3?.9:.5)){const x=player.pos.x+R(-10,10),z=player.pos.z+R(-10,10),d=Math.hypot(x-TI.X,z-TI.Z);if(d<TI.R-2){const dur=1.5;k5Mark(x,z,3.6,dur,{dmg:tiDmg(.14),col:0xffe080});
      const g=new THREE.Group();g.add(glow(0xffe080,5));P(G.sph,basic(0xfff0c0),g,0,0,0,.8);g.position.set(x+30,70,z-20);TI.grp.add(g);TI.mets.push({g,x,z,t:0,dur});}}}
function tiFx(dt){for(let i=TI.bolts.length-1;i>=0;i--){const b=TI.bolts[i];b.t+=dt;if(b.ring){const s=1+b.t*40;b.g.scale.set(s,s,1);b.g.material.opacity=Math.max(0,.8-b.t*1.2);if(b.t>.7){TI.grp.remove(b.g);TI.bolts.splice(i,1);}}else if(b.t>.15){TI.grp.remove(b.g);TI.bolts.splice(i,1);}}
  for(let i=TI.mets.length-1;i>=0;i--){const m=TI.mets[i];m.t+=dt;const k=Math.min(1,m.t/m.dur);m.g.position.set(m.x+30*(1-k),70*(1-k)+.5,m.z-20*(1-k));if(Math.random()<.6)burst(m.g.position.clone(),0xffe080);if(k>=1){TI.grp.remove(m.g);TI.mets.splice(i,1);}}}
function tiSummon(n){for(let k=0;k<n;k++){const a=R(0,TAU),x=TI.X+Math.sin(a)*11,z=TI.Z+Math.cos(a)*11,e=nightKnightE(x,z,(Math.random()*4)|0,TI.ph===3);e.summon=1;e.aggro=1;e.aggroT=1e9;e.noRespawn=1;e.name='Wolkenwächter · '+e.name;TI.list.push(e);burst(new THREE.Vector3(x,1.5,z),0xbff0ff);}sfx('wake');}
/* Runenkreis: Orlo schleudert Fennick ins Auge */
function tiPad(){if(TI.pad)return;const a=R(0,TAU),r=R(3,12),x=TI.X+Math.sin(a)*r,z=TI.Z+Math.cos(a)*r,g=new THREE.Group();g.position.set(x,.1,z);TI.grp.add(g);
  const m=new THREE.Mesh(new THREE.RingGeometry(1.6,2.3,40),M('tiPad',()=>new THREE.MeshBasicMaterial({color:0xffe080,side:THREE.DoubleSide,transparent:true,opacity:.95})));m.rotation.x=-PI/2;g.add(m);
  const b=P(G.cyl,SKMAT.add(0xffe080),g,0,8,0,1.6,16,1.6);g.add(glow(0xffe080,7));TI.pad={g,b,x,z,t:0};sfx('chime');toast('Orlo: In den Runenkreis! Ab ins Auge!');}
function tiPadTick(dt){const p=TI.pad;if(!p)return;p.t+=dt;p.g.rotation.y+=dt*2;p.b.scale.x=p.b.scale.z=1.6+Math.sin(time*8)*.2;
  if(p.t>7||TI.dead){TI.grp.remove(p.g);TI.pad=null;return;}
  if(!TI.fly&&Math.hypot(player.pos.x-p.x,player.pos.z-p.z)<2.3&&player.pos.y<2){TI.grp.remove(p.g);TI.pad=null;TI.fly={mode:'strike',t:0,from:player.pos.clone()};player.inv=3;sfx('wake');flash('#ffe080',.4);}}
/* Flüge: Start am Runentor, Sprung ins Auge, Rückweg */
function tiFly(dt){const f=TI.fly;if(!f)return;f.t+=dt;player.vy=0;player.inv=Math.max(player.inv,.5);const p=player.pos;
  if(f.mode==='launch'){const k=Math.min(1,f.t/2.4);p.set(f.from.x,f.from.y+300*k*k,f.from.z);if(Math.random()<.6)burst(p.clone().setY(p.y-1),Math.random()<.5?0x9ad8ff:0xffffff);
    if(f.t>2.4){TI.fly=null;flash('#ffffff',1);enterSky();}return;}
  if(f.mode==='strike'){const ep=tiEyePos(),to=_te.set(ep.x,ep.y-1.5,ep.z+3),k=Math.min(1,f.t/1.4);p.lerpVectors(f.from,to,k*k*(3-2*k));p.y+=Math.sin(k*PI)*10;player.rot=PI;camPitch=Math.max(.02,.35-k*.3);
    if(Math.random()<.8)burst(p.clone().setY(p.y+1),0xffe080);
    if(k>=1){const e=TI.boss;if(e&&e.hp>0){e.shield=false;e.g.position.copy(ep);e.r=6;e.hitY=0;const c=e.g.position.clone(),v=dealHit(e,18,c,'#7aff9a');
        for(let i=0;i<16;i++)burst(c.clone().add(new THREE.Vector3(R(-4,4),R(-4,4),R(0,3))),i%2?0xffffff:0x7aff9a);CB.shake=Math.max(CB.shake,1.4);CB.slow=.2;CB.slowT=.7;sfx('boom');sfx('roar');flash('#7aff9a',.7);
        feed(`Mitten ins Auge! ${v|0}`,'#7aff9a');TI.blink=1.6;}
      TI.fly={mode:'back',t:0,from:p.clone()};}return;}
  if(f.mode==='back'){const to=_te.set(TI.X+R(-1,1),.2,TI.Z+6),k=Math.min(1,f.t/1.3);p.lerpVectors(f.from,to,k);p.y+=Math.sin(k*PI)*8;if(k>=1){TI.fly=null;player.vy=0;player.check.copy(p);camPitch=.3;}}}
function enterSky(){skyBuild();TI.on=true;TI.grp.visible=true;TI.dead=0;TI.list=[];TI.pad=null;TI.dbl=0;TI.ph=1;TI.intro=0;TI.blink=0;camera.far=700;camera.updateProjectionMatrix();
  if(TI.runeM)for(const m of TI.runeM)m.color.setHex(/Core/.test(m.name)?0xbff0ff:0x6ad8ff);
  TI.f={L:{st:'idle',t:0,cur:new THREE.Vector3(-13,10,7)},R:{st:'idle',t:0,cur:new THREE.Vector3(13,10,7)}};
  if(TI.tg){TI.tg.position.set(TI.X,TY-120,TZ);TI.tg.rotation.set(0,0,0);}
  player.pos.set(TI.X,24,TI.Z+10);player.vy=0;player.rot=PI;camYaw=0;camPitch=.05;player.check.set(TI.X,0,TI.Z+10);
  const b=tiE();b.onDie=()=>tiVictory(b);TI.boss=b;TI.list.push(b);sfx('rumble');CB.shake=Math.max(CB.shake,.6);save();
  dialog(F.tiK?[[N6.ti,'Du schon wieder. Diesmal werfe ich dich bis zum Mond.']]:[[N.nar,'Fennick fliegt durch die Wolken, höher und höher, und landet mit einem Plumps auf einer Insel aus Wolkenstein. Unter ihm ein Meer aus Watte.'],
    [N.nar,'Dann teilen sich die Wolken. Etwas steigt aus ihnen herauf, und es hört nicht auf zu steigen: ein Gürtel aus Fels, eine Brust mit einem Stern darin, Schultern voller Bäume. Und ganz oben öffnet sich ein grünes Auge, so groß wie ein Haus.'],
    [N6.ti,'Ein Fuchs. Auf meiner Wolke. Man schickt mir einen FUCHS.'],[N.fen,'Einen sehr wütenden Fuchs. Mit Schwert.'],
    [N2.or,'(von seiner Runenscheibe am Rand) Achte auf die Fäuste! Wenn eine liegen bleibt, hau auf die Kristallknöchel!']]);}
/* Auftritt: der Titan steigt aus den Wolken, das Auge geht auf (läuft auch während des Dialogs) */
function tiIntro(dt){if(!TI.on||TI.intro>=6||!TI.tg)return;TI.intro+=dt;const k=Math.min(1,TI.intro/6),e=1-Math.pow(1-k,3);TI.tg.position.y=TY-120*(1-e);
  CB.shake=Math.max(CB.shake,.6*(1-k)+.1);if(Math.random()<dt*2)sfx('rumble');if(Math.random()<dt*8)burst(new THREE.Vector3(TI.X+R(-40,40),R(-30,-5),TZ+R(-10,20)),0xffffff);
  tiLids(TI.N,k<.75?1:1-(k-.75)/.25);if(TI.intro>=6){sfx('roar');CB.shake=Math.max(CB.shake,1);flash('#7aff9a',.35);}}
function leaveSky(win){if(!TI.on)return;TI.on=false;if(TI.grp)TI.grp.visible=false;for(const e of TI.list)if(e.hp>0){e.hp=0;world.remove(e.g);}else if(e.g.parent)world.remove(e.g);TI.list=[];TI.boss=null;TI.fly=null;
  if(TI.pad){TI.grp.remove(TI.pad.g);TI.pad=null;}if(TI.beam){TI.grp.remove(TI.beam.m);TI.grp.remove(TI.beam.gl);TI.beam=null;}for(const b of TI.bolts)TI.grp.remove(b.g);TI.bolts=[];for(const m of TI.mets)TI.grp.remove(m.g);TI.mets=[];
  for(const m of K5.marks)world.remove(m.g);K5.marks=[];if(activeBoss&&activeBoss.kind==='titan'){activeBoss=null;$('boss').hidden=true;}
  shots.forEach(s=>world.remove(s.m));shots=[];if(win){akToGate();}save();}
function tiVictory(b){TI.dead=.001;F.tiK=(F.tiK|0)+1;const first=F.c6===1;flash('#ffffff',1);sfx('roar');sfx('levelup');CB.shake=Math.max(CB.shake,1.5);CB.slow=.15;CB.slowT=1.4;toast('Grauwacht ist besiegt!');
  if(TI.beam){TI.grp.remove(TI.beam.m);TI.grp.remove(TI.beam.gl);TI.beam=null;}
  for(const e of TI.list)if(e.hp>0&&e!==b){e.hp=0;world.remove(e.g);}tiRing(TI.X,TI.Z,0xffffff);
  const c=new THREE.Vector3(TI.X,0,TI.Z);for(let i=0;i<4;i++)dropItem(makeItem(9,Math.max(3,rollRar(.6))),c.x+R(-5,5),c.z+R(-5,5));
  if(F.tiK===1)dropItem({id:RPG.uid++,slot:'stab',r:4,name:'Titanenfaust',st:{dmg:40,krit:18,hp:8,spd:6},lvl:12,val:16000},c.x,c.z+3);
  TI.exitI={x:TI.X,z:TI.Z,r:3.5,label:'Zurück auf die Erde',fn:()=>{inter=inter.filter(i=>i!==TI.exitI);flash('#ffffff',1);leaveSky(true);if(first)tiEpilog();}};inter.push(TI.exitI);
  setTimeout(()=>dialog(first?[[N6.ti,'Mein Auge … es wird … so schwer …'],[N6.ti,'Hundert Jahre … habe ich geschaut. Vielleicht … ist es gut … wenn ich jetzt … schlafe.'],
    [N.nar,'Das grüne Auge schließt sich. Der Titan kippt nach hinten, langsam, so langsam, als hätte die Welt Zeit für ihn, und versinkt im Wolkenmeer. Aus seiner Brust steigt ein Stern auf und fliegt davon, hinauf zu den anderen.'],
    [N2.or,'Ein Stern. Tausend Jahre hat er ihn in der Brust getragen. Sieh nur, wie er fliegt …'],[N2.or,'… und sieh dir den Himmel an, Fennick. Da oben fehlen welche. Viele. Geh zu Vega in die Sternenakademie, wenn wir unten sind.'],[N.fen,'Kann ich jetzt runter? Mir ist ein bisschen schlecht.'],
    [N2.or,'In der Mitte der Insel. Ich fange dich auf. Wahrscheinlich.']]:[[N.nar,'Der Titan sinkt wieder in die Wolken. Er schnarcht schon, bevor er ganz unten ist.']],()=>save()),1600);}
function tiEpilog(){F.c6=2;grant(6000,3000,'Kapitel 6 abgeschlossen: Der Titan hinter dem Berg');updHUD();
  setTimeout(()=>{if(typeof questBanner==='function')questBanner('Neue Hauptquest · Kapitel 7','Der Leviathan');dialog([[N.nar,'Grauwacht schläft unter den Wolken, das grüne Auge fest geschlossen. Über dem Wachberg leuchtet für eine Nacht ein neuer Stern.'],[N.nar,'Am nächsten Morgen klopft ein Bote aus Krötenhafen an, ganz im Osten am Krötensee. Klitschnass und weiß wie Kreide.'],['Bote','Im See ist etwas aufgetaucht, so lang wie ein Dorf! Es frisst Boote! Hafenmeisterin Gesine bittet um Hilfe!'],[N.fen,'Ein Seeungeheuer. Natürlich.']],()=>{toast('Neue Hauptquest: Der Leviathan');save();});},2500);}
function tiDeadTick(dt){if(!TI.dead||!TI.tg)return;TI.dead+=dt;const k=Math.min(1,TI.dead/10);TI.tg.position.y=TY-160*k*k;TI.tg.rotation.x=-.45*k;TI.tg.rotation.z=.15*k;tiLids(TI.N,Math.min(1,TI.dead/2));
  if(TI.coreGl)TI.coreGl.scale.setScalar(14+TI.dead*6);if(TI.dead<10&&Math.random()<dt*10)burst(new THREE.Vector3(TI.X+R(-50,50),R(-20,40),TZ+R(-15,15)),Math.random()<.5?0xffffff:0xbff0ff);
  if(TI.dead<10&&Math.random()<dt*1.5){CB.shake=Math.max(CB.shake,.5);sfx('rumble');}}
function skyTick(dt){tiFly(dt);if(!TI.on){if(player.pos.x>5000&&player.pos.x<6000&&!TI.fly)akToGate();return;}if(player.pos.x<5000&&!TI.fly){leaveSky(false);return;}
  if(TI.f&&!TI.dead){tiFist('L',dt);tiFist('R',dt);
    if(TI.dbl&&TI.f.L.st==='rest'&&TI.f.R.st==='rest'){TI.dbl=0;if(TI.boss&&TI.ph>=2)tiPad();}}
  tiBeamTick(dt);tiStorm(dt);tiPadTick(dt);tiDeadTick(dt);if(TI.og)TI.og.position.y=Math.sin(time*1.3)*.4;
  if(TI.N&&TI.N.head&&!TI.dead){const hx=player.pos.x-TI.X;TI.N.head.rotation.y=Math.max(-.4,Math.min(.4,hx*.015));TI.N.head.rotation.x=.18+Math.sin(time*.6)*.03;
    if(TI.N.iris){K5._v.copy(player.pos);K5._v.y+=1.5;TI.N.iris.lookAt(K5._v);}
    if(TI.intro>=6){TI.blink=Math.max(0,(TI.blink||0)-dt);tiLids(TI.N,TI.blink>0?Math.min(1,TI.blink):(time%6)<.15?1:0);}}}
/* ---------- Questbuch, Marker, Kompass ---------- */
function c6Obj(){if(F.c6===1)return player.lv<TI_LV?`Werde stark genug für den Titanen (Stufe ${player.lv}/${TI_LV}), dann geh zu Orlo am Runentor.`:'Geh zu Meister Orlo am Runentor. Er schießt dich in den Himmel, zum Titanen.';return'Grauwacht schläft unter den Wolken.';}
{const _ql=questList;questList=function(){const q=_ql();if(F.c6>=1)q.splice(1,0,{t:'Der Titan hinter dem Berg',tag:'Hauptquest · Kapitel 6',done:F.c6>=2,d:c6Obj()});return q;};}
{const _mf=markFor;markFor=function(id){if(id==='orlo'&&F.c6===1)return'!';return _mf(id);};}
{const _qt=questTargets;questTargets=function(){const tq=trackedQ(),t6=F.c6===1?[[RTOR.x,RTOR.z]]:[];if(tq&&tq.t==='Der Titan hinter dem Berg')return t6;const t=_qt();if(!tq)t.push(...t6);return t;};}
ANIM.titan=dt=>{owTick(dt);tiIntro(dt);if(TI.on)tiFx(dt);if(state!=='play'){if(TI.on&&TI.N&&TI.f&&!TI.dead){tiFist('L',dt);tiFist('R',dt);}if(TI.dead)tiDeadTick(dt);return;}skyTick(dt);};

/* ===== v3.2: Der Titan wehrt sich =====
   Abschütteln: wer zu gierig auf eine liegende Faust einprügelt, wird von einer Bebenwelle weggeschleudert (Ring vorher sichtbar).
   Wischschlag: eine Faust fegt eine Druckwelle quer über die Insel. Drüberspringen oder durchrollen.
   Wutschrei: nach jedem Treffer ins Auge kneift er es zu und schickt eine Schockwelle vom Rand nach innen. */
const TD={hits:[],ccd:0,kb:null,sw:null,waves:[],flyWas:null,swcd:6};
{const _oh=onHit;onHit=function(e,v,crit){const r=_oh.apply(this,arguments);if(e&&e.kind==='titan')TD.hits.push(time);return r;};}
function tdKnock(fx,fz,pow){const pp=player.pos,dx=pp.x-fx,dz=pp.z-fz,l=Math.hypot(dx,dz)||1;TD.kb={x:dx/l,z:dz/l,t:.4,p:pow};if('vy' in player)player.vy=Math.max(player.vy||0,9);}
function tdShake(e){for(const s of['L','R']){const f=TI.f[s];if(f.st!=='rest')continue;const w=f.wp;
    k5Mark(w.x,w.z,10,.75,{dmg:tiDmg(.1),col:0xffa040});TD.shk={s,t:0,x:w.x,z:w.z};TD.ccd=TI.ph===3?6:8;TD.hits=[];sfx('roar');
    if(!TD.sT){TD.sT=1;toast('Die Faust bebt! Der Titan schüttelt dich gleich ab. Raus aus dem Ring!');}return;}}
function tdSweepStart(){const side=player.pos.x<TI.X?1:-1,s=side<0?'L':'R',f=TI.f[s];if(f.st!=='idle')return false;
  const z=Math.max(TI.Z-TI.R+4,Math.min(TI.Z+TI.R-4,player.pos.z)),half=Math.sqrt(Math.max(16,TI.R*TI.R-(z-TI.Z)*(z-TI.Z)))-1;
  const warn=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({color:0xff5a3a,transparent:true,opacity:.35,depthWrite:false,side:THREE.DoubleSide}));
  warn.rotation.x=-PI/2;warn.position.set(TI.X,.15,z);warn.scale.set(half*2,5,1);TI.grp.add(warn);
  const wall=new THREE.Mesh(G.box,new THREE.MeshBasicMaterial({color:0xbff0ff,transparent:true,opacity:.75,blending:THREE.AdditiveBlending,depthWrite:false}));wall.scale.set(1.4,1.2,7);wall.visible=false;TI.grp.add(wall);
  TD.sw={s,side,t:0,z,a:TI.X+side*half,b:TI.X-side*half,warn,wall,hit:0};f.st='sweep';f.t=0;sfx('roar');
  if(!TD.wT){TD.wT=1;toast('Er holt zum Wischschlag aus! Spring über die Druckwelle oder roll durch!');}return true;}
function tdSweepTick(dt){const W=TD.sw;if(!W)return;W.t+=dt;const wind=1.2,run=TI.ph===3?1.1:1.5,k=Math.max(0,Math.min(1,(W.t-wind)/run));
  W.warn.material.opacity=W.t<wind?.2+.25*Math.abs(Math.sin(W.t*10)):Math.max(0,.35-(W.t-wind));
  const x=W.a+(W.b-W.a)*k;
  if(W.t>=wind){W.wall.visible=true;W.wall.position.set(x,.6,W.z);if(Math.random()<.7)burst(new THREE.Vector3(x,R(.3,2),W.z+R(-3,3)),Math.random()<.5?0xbff0ff:0xffffff);CB.shake=Math.max(CB.shake,.2);
    const pp=player.pos;if(!W.hit&&Math.abs(pp.x-x)<1.6&&Math.abs(pp.z-W.z)<3.8&&pp.y<1.2){W.hit=1;TD.swHits=(TD.swHits|0)+1;hurt(tiDmg(.18));tdKnock(x-W.side*3,pp.z,18);}}
  if(k>=1){TI.grp.remove(W.warn);TI.grp.remove(W.wall);const f=TI.f[W.s];f.st='lift';f.t=0;TD.sw=null;}}
/* Faust folgt dem Wischschlag (lokaler Raum des Titanen) */
{const _tf=tiFist;tiFist=function(s,dt){const W=TD.sw,f=TI.f[s];if(!W||W.s!==s||f.st!=='sweep'||!TI.N||!TI.N.armL)return _tf(s,dt);
  const wind=1.2,run=TI.ph===3?1.1:1.5,k=Math.max(0,Math.min(1,(W.t-wind)/run)),x=W.t<wind?W.a+W.side*6:W.a+(W.b-W.a)*k;
  TI.tg.updateMatrixWorld();const want=TI.tg.worldToLocal(new THREE.Vector3(x,(W.t<wind?4.4:3.2)*TS,W.z));f.cur.lerp(want,Math.min(1,dt*(W.t<wind?3:14)));tiIK(TI.N['arm'+s],TI.N['fore'+s],TI_S[s],f.cur,s==='L'?-1:1);};}
/* Wutschrei: Schockwelle vom Rand nach innen */
function tdWave(){const m=new THREE.Mesh(new THREE.RingGeometry(.94,1,64),new THREE.MeshBasicMaterial({color:0xff7a4a,transparent:true,opacity:.85,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));
  m.rotation.x=-PI/2;m.position.set(TI.X,.4,TI.Z);TI.grp.add(m);TD.waves.push({m,t:0,hit:0});sfx('boom');CB.shake=Math.max(CB.shake,.8);
  if(!TD.uT){TD.uT=1;toast('Wutschrei! Eine Schockwelle rollt vom Rand heran. Spring drüber!');}}
function tdWaves(dt){for(let i=TD.waves.length-1;i>=0;i--){const w=TD.waves[i];w.t+=dt;const r=Math.max(.5,TI.R+2-w.t*(TI.ph===3?13:10));w.m.scale.set(r,r,1);
  const d=Math.hypot(player.pos.x-TI.X,player.pos.z-TI.Z);if(!w.hit&&Math.abs(d-r)<1.1&&player.pos.y<1.1){w.hit=1;hurt(tiDmg(.15));}
  if(r<=.5){TI.grp.remove(w.m);TD.waves.splice(i,1);}}}
{const _ai=titanAI;titanAI=function(e,dt,d){_ai(e,dt,d);if(!TI.on||TI.dead||e.st!=='fight')return;
  TD.ccd-=dt;TD.swcd-=dt;TD.hits=TD.hits.filter(t=>time-t<2.5);
  if(TD.hits.length>=(TI.ph===3?6:8)&&TD.ccd<=0)tdShake(e);
  if(TD.shk){TD.shk.t+=dt;if(TD.shk.t>.75){const f=TI.f[TD.shk.s],pp=player.pos;if(Math.hypot(pp.x-TD.shk.x,pp.z-TD.shk.z)<10.5)tdKnock(TD.shk.x,TD.shk.z,24);if(f.st==='rest'){f.st='lift';f.t=0;}TD.shk=null;}}
  if(!TD.sw&&TD.swcd<=0&&e.cd>0&&e.cd<.6&&TI.f.L.st==='idle'&&TI.f.R.st==='idle'&&!TI.beam&&Math.random()<(TI.ph===1?.35:.5)){if(tdSweepStart()){e.cd=Math.max(e.cd,2.8);TD.swcd=TI.ph===3?7:10;}}
  const fl=TI.fly&&TI.fly.mode==='strike';if(TD.flyWas&&!fl){setTimeout(()=>{if(TI.on&&!TI.dead){tdWave();if(TI.ph>=2)setTimeout(()=>{if(TI.on&&!TI.dead)tdWave();},1300);}},900);}TD.flyWas=fl;};}
ANIM.titanDef=dt=>{if(!TI.on||state!=='play'){return;}tdSweepTick(dt);tdWaves(dt);
  if(TD.kb&&TD.kb.t>0){TD.kb.t-=dt;player.pos.x+=TD.kb.x*TD.kb.p*dt;player.pos.z+=TD.kb.z*TD.kb.p*dt;constrain(player.pos);}
  if(TI.dead&&(TD.sw||TD.waves.length)){if(TD.sw){TI.grp.remove(TD.sw.warn);TI.grp.remove(TD.sw.wall);TD.sw=null;}for(const w of TD.waves)TI.grp.remove(w.m);TD.waves=[];}};
{const _es=enterSky;enterSky=function(...a){if(TD.sw){TI.grp&&TI.grp.remove(TD.sw.warn);TI.grp&&TI.grp.remove(TD.sw.wall);}for(const w of TD.waves)TI.grp&&TI.grp.remove(w.m);
  Object.assign(TD,{hits:[],ccd:0,kb:null,sw:null,waves:[],flyWas:null,swcd:6,shk:null});return _es(...a);};}
