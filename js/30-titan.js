/* Der Fluch der Sonnenfratze — 30-titan.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===================== KAPITEL 6: DER TITAN HINTER DEM BERG =====================
   Das Wachende Auge hat nicht aus Neugier gestarrt: Es hat einen Titanen bewacht, der hinter dem Wachberg schläft. Kaum schläft das Auge, steht er auf.
   Wichtelschenke (Ende von Kapitel 5) → der Titan erhebt sich hinter dem Berg → Orlo am Runentor schießt Fennick in den Himmel
   → Kampf auf einer Wolkeninsel über den Wolken (abseits der Karte bei x≈5200) → zurück zum Runentor.
   F.c6: 0 offen · 1 Titan erwacht, zu Orlo · 2 besiegt
   Kampf: Der Titan ist gepanzert. Schlägt er mit der Faust auf die Insel, bleibt die Faust kurz liegen: Dann sind die Kristallknöchel verwundbar.
   Ab 30 % setzt Orlo nach jedem Doppelschlag einen Runenkreis: Wer hineintritt, wird hochgeschleudert und trifft das Sternenherz.
   Modell aus Blender: titan (Empties armL/armR = Schultern, foreL/foreR = Ellbogen, headN, core). Die Arme werden im Spiel per Zwei-Knochen-IK bewegt. */
{const _ff=freshFlags;freshFlags=function(){return Object.assign(_ff(),{c6:0,tiK:0});};F=freshFlags();}
const N6={ti:'Grauwacht, der Bergtitan'},TI_LV=26;
const TI={on:false,X:5200,Z:-62,R:20,built:false,list:[],ow:null,owK:1,fly:null,pad:null,boss:null,f:null,dead:0,shT:0};
const TOW=(()=>{const[x,z]=k5W(WB,0,-172);return{x,z,ry:Math.atan2(-x,-z)};})();
CHAP.push('Der Titan hinter dem Berg');
{const _ii=inInt;inInt=function(){return _ii()||TI.on;};}
{const _c=constrain;constrain=function(p){if(p.x>5000){const dx=p.x-TI.X,dz=p.z-TI.Z,d=Math.hypot(dx,dz),r=TI.R-.6;if(d>r){p.x=TI.X+dx/d*r;p.z=TI.Z+dz/d*r;}return;}_c(p);};}
{const _rt=regionTarget;regionTarget=function(){if(TI.on){tgt.top.set('#2a3a9a');tgt.mid.set('#7a8ae0');tgt.bot.set('#e0c8f0');tgt.sc.set('#fff0c0');tgt.fog.set('#c8c0ec');tgt.sp=1;tgt.st=0;tgt.storm=0;tgt.fn=160;tgt.ff=700;
  if(curReg!=='Über den Wolken'){curReg='Über den Wolken';$('region').textContent=curReg;}return;}_rt();};}
function tiNodes(c){const n=k=>c.getObjectByName(k);return{armL:n('armL'),armR:n('armR'),foreL:n('foreL'),foreR:n('foreR'),head:n('headN'),core:n('core')};}
/* ---------- Der Titan hinter dem Wachberg (Oberwelt) ---------- */
function owTitan(){if(TI.ow&&TI.ow.parent)return;const g=new THREE.Group(),y=H(TOW.x,TOW.z);g.userData.y0=isFinite(y)?y:0;g.position.set(TOW.x,g.userData.y0-70,TOW.z);
  g.rotation.y=TOW.ry;g.scale.setScalar(11);world.add(g);TI.ow=g;
  withMdl('titan',m=>{if(!g.parent)return;const c=m.clone(true);c.traverse(o=>{if(o.isMesh&&o.material){o.material=o.material.clone();o.material.fog=false;}});g.add(c);g.userData.N=tiNodes(c);});}
function owTick(dt){const want=F.c6===1&&F.c5>=6;
  if(!want){if(TI.ow){world.remove(TI.ow);TI.ow=null;}if(camera.far!==520&&!TI.on){camera.far=520;camera.updateProjectionMatrix();}return;}
  owTitan();const g=TI.ow,far=inInt()?520:1300;if(camera.far!==far){camera.far=far;camera.updateProjectionMatrix();}
  if(TI.owK<1){TI.owK=Math.min(1,TI.owK+dt/9);CB.shake=Math.max(CB.shake,.35*(1-TI.owK)+.1);if(Math.random()<dt*2)sfx('rumble');}
  const k=TI.owK,e=1-Math.pow(1-k,3);g.position.y=g.userData.y0-70-430*(1-e);
  const N=g.userData.N;if(N&&N.armL){const s=Math.sin(time*.35);N.armL.rotation.x=-.1+s*.12;N.armR.rotation.x=-.1-s*.12;N.foreL.rotation.x=-.2+s*.08;N.foreR.rotation.x=-.2-s*.08;
    N.head.rotation.y=Math.sin(time*.2)*.25;N.head.rotation.x=.12+Math.sin(time*.5)*.04;}}
function titanRise(){if(F.c6)return;F.c6=1;TI.owK=0;owTitan();save();sfx('rumble');CB.shake=Math.max(CB.shake,.8);flash('#2a1a40',.5);
  camYaw=Math.atan2(-(TOW.x-player.pos.x),-(TOW.z-player.pos.z));camPitch=.08;
  dialog([[N5.fi,'Moment mal. Wenn der Berg jetzt schläft … wer passt dann auf das auf, was er bewacht hat?'],
    [N5.pu,'Was er bewacht hat? Fitzli, das ist ein Berg. Berge bewachen nichts. Berge sind einfach … da.'],
    [N.nar,'Der Boden bebt. Die Karten rutschen vom Tisch. Hinter dem Wachberg schiebt sich etwas in den Himmel: eine Schulter, auf der ein ganzer Wald wächst, ein Kopf mit einer Krone aus Hörnern, zwei Augen wie Schmiedefeuer.'],
    [N5.ro,'… Das ist kein Berg.'],
    [N6.ti,'HUNDERT JAHRE hat mich das Auge angestarrt. Hundert Jahre konnte ich keinen Finger rühren. Und jetzt … schläft es.'],
    [N6.ti,'Ich trage den Himmel ab, Stein für Stein, Stern für Stern, bis er so still ist wie mein Grab.'],
    [N2.or,'(Eine Rune leuchtet vor Fennick in der Luft, und Orlos Stimme kommt heraus.) Fennick! Komm sofort zum Runentor! Am Boden kommst du nicht an ihn heran. Ich schieße dich hoch!'],
    [N.fen,'Schießen? Was heißt hier schießen?']],()=>{toast('Neue Hauptquest: Der Titan hinter dem Berg');updHUD();save();});}
/* Ende von Kapitel 5 führt direkt hierher; alte Spielstände starten das Erwachen beim nächsten Gespräch mit Pumpernickel */
{const _tw=talkWichtel;talkWichtel=function(id){if(id==='pumpernickel'&&F.c5>=6&&!F.c6){titanRise();return;}_tw(id);};}
/* Orlo wartet am Runentor und schießt Fennick hoch */
{const _ot=orloTick;orloTick=function(){if(F.c6===1&&F.c5>=6){const o=npcs.orlo;if(!o)return;if(!K5.orloHome){K5.orloHome=o.g.position.clone();const[x,z]=k5W(RTOR,-6,7);const y=H(x,z);o.g.position.set(x,isFinite(y)?y:0,z);o.g.rotation.y=RTOR.ry;}return;}_ot();};}
{const _to=talkOrlo;talkOrlo=function(){if(F.c6===1&&F.c5>=6){orloLaunch();return;}_to();};}
function orloLaunch(){if(player.lv<TI_LV){dialog(say(N2.or,`Da oben bläst er dich mit einem Atemzug von der Insel. Komm mit Stufe ${TI_LV} wieder, dann schieße ich dich hoch.`));toast(`Der Titan: ab Stufe ${TI_LV} (du bist Stufe ${player.lv})`);return;}
  dialog((F.tiT?[[N2.or,'Noch einmal? Arme an den Körper!']]:[[N2.or,'Da oben, über den Wolken, ist er verwundbar. Wenn er mit der Faust auf die Wolkeninsel haut, bleibt die Faust kurz liegen. Hau auf die Kristallknöchel!'],
    [N2.or,'Und wenn er schwach wird, setze ich dir einen Runenkreis. Stell dich hinein, dann schleudere ich dich direkt an sein Herz. Es ist ein Stern, den er vor tausend Jahren verschluckt hat.'],
    [N.fen,'Und wie komme ich da hoch?'],[N2.or,'Arme an den Körper. Knie zusammen. Nicht schreien, das bringt nichts.'],
    [N.nar,'Orlo stößt den Stab auf den Boden. Unter Fennick leuchtet eine Rune auf, und dann ist der Boden plötzlich sehr, sehr weit weg.']]),
    ()=>{F.tiT=1;if(riding)toggleBroom();TI.fly={mode:'launch',t:0,from:player.pos.clone()};player.inv=4;sfx('wake');flash('#9ad8ff',.6);});}
/* ---------- Die Wolkeninsel ---------- */
function skyBuild(){if(TI.built)return;TI.built=true;const X=TI.X,Z=TI.Z,R_=TI.R,grp=new THREE.Group();TI.grp=grp;scene.add(grp);
  const isle=M('tiIsle',()=>lam({map:T.stone(4,4),color:0xd8d0f0})),rock=M('tiRock',()=>lam({map:T.stone(2,2),color:0x9a90c8}));
  const cloud=M('tiCloud',()=>lam({color:0xffffff,emissive:0x8a80b0})),cloud2=M('tiCloud2',()=>lam({color:0xf0e8ff,emissive:0x6a60a0,transparent:true,opacity:.92}));
  const rune=M('tiRune',()=>new THREE.MeshBasicMaterial({color:0x8ae0ff,transparent:true,opacity:.85,side:THREE.DoubleSide}));
  const top=P(new THREE.CylinderGeometry(R_+1,R_-3,5,48),isle,grp,X,-2.5,Z);top.material=isle;
  const und=P(G.cone,rock,grp,X,-17,Z,R_-3,25,R_-3);und.rotation.x=PI;
  for(const[r0,r1]of[[R_-3.2,R_-2.6],[R_*.45,R_*.45+.5],[3,3.4]]){const m=new THREE.Mesh(new THREE.RingGeometry(r0,r1,64),rune);m.rotation.x=-PI/2;m.position.set(X,.06,Z);grp.add(m);}
  for(let k=0;k<12;k++){const a=k/12*TAU,m=P(G.box,rune,grp,X+Math.sin(a)*R_*.72,.07,Z+Math.cos(a)*R_*.72,.5,.02,3);m.rotation.y=a;}
  for(let k=0;k<30;k++){const a=k/30*TAU+R(-.05,.05),r=R_+R(.5,3.5);P(G.sph,k%2?cloud:cloud2,grp,X+Math.sin(a)*r,R(-2.5,-.5),Z+Math.cos(a)*r,R(2.5,4.5),R(1.4,2.4),R(2.5,4.5));}
  const sea=P(G.circ,M('tiSea',()=>new THREE.MeshBasicMaterial({color:0xf2ecff})),grp,X,-26,Z,900,900,1);sea.rotation.x=-PI/2;
  for(let k=0;k<70;k++){const a=R(0,TAU),r=R(45,420);P(G.sph,k%3?cloud:cloud2,grp,X+Math.sin(a)*r,-26+R(-2,6),Z+Math.cos(a)*r,R(14,40),R(5,12),R(14,40));}
  for(let k=0;k<9;k++){const a=R(0,TAU),r=R(70,190),x=X+Math.sin(a)*r,z=Z+Math.cos(a)*r,y=R(-8,45),s=R(4,10);P(G.cyl,isle,grp,x,y,z,s,1.5,s);const c=P(G.cone,rock,grp,x,y-s*1.1,z,s*.9,s*2,s*.9);c.rotation.x=PI;}
  /* Orlo schwebt auf einer Runenscheibe am Rand */
  const og=new THREE.Group();og.position.set(X+R_*.55,0,Z+R_+5);og.rotation.y=-.5+PI;grp.add(og);
  const od=P(new THREE.CylinderGeometry(2.2,1.6,.5,20),rock,og,0,1.6,0);od.material=rock;{const m=new THREE.Mesh(new THREE.RingGeometry(1.6,2,32),rune);m.rotation.x=-PI/2;m.position.y=1.9;og.add(m);}
  og.add(glow(0x8ae0ff,6));if(WORLD.orlo){const c=WORLD.orlo.clone(true);c.position.set(0,1.85,0);c.rotation.set(0,PI,0);og.add(c);}TI.og=og;
  /* der Titan steht in den Wolken vor der Insel */
  const tg=new THREE.Group();tg.position.set(X,-50,Z-40);tg.scale.setScalar(2.4);grp.add(tg);TI.tg=tg;
  const fb=new THREE.Group();tg.add(fb);P(G.sph,stM(),fb,0,22,0,12,16,9);P(G.sph,stM(),fb,0,35,1,4.5);
  withMdl('titan',m=>{fb.visible=false;const c=m.clone(true);tg.add(c);TI.N=tiNodes(c);const gl=glow(0xbff0ff,14);gl.position.set(0,24,8.5);c.add(gl);
    for(const s of['L','R']){const g2=glow(0xbff0ff,6);g2.position.set(s==='L'?-11.5:11.5,8,4);TI.N['fore'+s].add(g2);}});
  for(const[x,y,z,c,i]of[[0,30,-20,0xbff0ff,1.6],[0,25,20,0xfff0c0,1.2]]){const l=new THREE.PointLight(c,i,120,1.5);l.position.set(X+x,y,Z+z);grp.add(l);}
  grp.visible=false;}
/* Zwei-Knochen-IK im lokalen Raum des Titanen: Oberarm (Schulter→Ellbogen, 10) und Unterarm (Ellbogen→Faust, 11), zur Not gedehnt */
const TI_DOWN=new THREE.Vector3(0,-1,0),_tv=new THREE.Vector3(),_te=new THREE.Vector3(),_tb=new THREE.Vector3();
function tiIK(A,Fo,S,T,side){const a=10,b=11;_tv.copy(T).sub(S);let L=_tv.length()||1,k=1;if(L>(a+b)*.97)k=Math.min(1.5,L/((a+b)*.97));const A_=a*k,B_=b*k;L=Math.min(L,(A_+B_)*.999);_tv.normalize();
  _tb.set(side*.7,.5,-.6);_tb.addScaledVector(_tv,-_tb.dot(_tv)).normalize();const ca=Math.max(-1,Math.min(1,(A_*A_+L*L-B_*B_)/(2*A_*L))),sa=Math.sqrt(1-ca*ca);
  _te.copy(S).addScaledVector(_tv,A_*ca).addScaledVector(_tb,A_*sa);
  A.quaternion.setFromUnitVectors(TI_DOWN,_tv.copy(_te).sub(S).normalize());A.scale.set(1,k,1);
  Fo.position.copy(_te);Fo.quaternion.setFromUnitVectors(TI_DOWN,_tv.copy(T).sub(_te).normalize());Fo.scale.set(1,k,1);}
const TI_S={L:new THREE.Vector3(-11.5,30,0),R:new THREE.Vector3(11.5,30,0)};
function tiFist(s,dt){const f=TI.f[s],N=TI.N,side=s==='L'?-1:1;if(!N||!N.armL)return;f.t+=dt;const S=TI_S[s];
  const idle=_twv.set(side*13,10.5+Math.sin(time*.8+side)*.8,7);let want=idle,rate=3;
  if(f.st==='raise'){want=_twv.set(side*14,40,6);rate=4;if(f.t>1.2){f.st='fall';f.t=0;}}
  else if(f.st==='fall'){want=f.loc;rate=16;if(f.t>.35){f.st='rest';f.t=0;const w=f.wp;CB.shake=Math.max(CB.shake,.7);sfx('boom');for(let k=0;k<6;k++)burst(new THREE.Vector3(w.x+R(-5,5),R(.5,2.5),w.z+R(-5,5)),k%2?0xffffff:0x9ad8ff);}}
  else if(f.st==='rest'){want=f.loc;rate=16;if(f.t>f.rest){f.st='lift';f.t=0;}}
  else if(f.st==='lift'){rate=2.5;if(f.t>1){f.st='idle';f.t=0;}}
  f.cur.lerp(want,Math.min(1,dt*rate));tiIK(N['arm'+s],N['fore'+s],S,f.cur,side);}
const _twv=new THREE.Vector3();
/* Faust auf die Insel schlagen lassen: Weltziel → lokal (Faustmitte 2.8 Einheiten über dem Boden) */
function tiSlam(s,x,z,rest){const f=TI.f[s];if(f.st!=='idle')return false;const d=Math.hypot(x-TI.X,z-TI.Z),m=TI.R-4;if(d>m){x=TI.X+(x-TI.X)/d*m;z=TI.Z+(z-TI.Z)/d*m;}
  f.wp=new THREE.Vector3(x,0,z);TI.tg.updateMatrixWorld();f.loc=TI.tg.worldToLocal(new THREE.Vector3(x,2.8*2.4,z));f.st='raise';f.t=0;f.rest=rest;k5Mark(x,z,7,1.55,{dmg:4,col:0x9ad8ff});return true;}
function tiE(){const g=new THREE.Group();g.position.set(TI.X,7.6,TI.Z-22);world.add(g);
  const e=addEnemy(g,{kind:'titan',name:N6.ti,hp:32000,r:4,hitY:0,dmg:4,xp:12000,gold:3600,ai:titanAI,elite:1,lootTier:9,noRespawn:1,aggro:1,aggroT:1e9,shield:true,noAim:0,t:0,cd:4,st:'intro',sm:0,keep:1});
  return e;}
/* Trefferpunkt folgt der liegenden Faust, sonst sitzt er gepanzert am Sternenherz */
function tiTarget(e){let best=null;for(const s of['L','R']){const f=TI.f[s];if(f.st==='rest'&&(!best||f.t<best.t))best=f;}
  if(best&&!TI.dead){e.g.position.set(best.wp.x,0,best.wp.z);e.r=6.5;e.hitY=3;e.shield=false;}
  else{e.g.position.set(TI.X,7.6,TI.Z-21.6);e.r=4;e.hitY=0;e.shield=true;}}
function titanAI(e,dt,d){e.kb=null;e.t+=dt;if(!TI.on||TI.dead){return;}tiTarget(e);if(activeBoss!==e)showBoss(e);
  if(e.st==='intro'){if(e.t>2){e.st='fight';e.t=0;}return;}
  const ph=e.hp>e.max*.6?1:e.hp>e.max*.3?2:3;
  if(ph!==e.phase){if(e.phase){flash('#bff0ff',.4);CB.shake=Math.max(CB.shake,.6);sfx('roar');
      if(ph===2){dialog([[N6.ti,'Du kratzt an mir wie ein Spatz an einem Felsen. Wächter! Holt ihn von meiner Wolke!']]);tiSummon(2);}
      else dialog([[N6.ti,'Mein Herz … es brennt …'],[N2.or,'(von seiner Runenscheibe) Er wird schwach! Nach jedem Doppelschlag setze ich dir einen Runenkreis. Rein da, und ich schleudere dich an sein Herz!']]);}e.phase=ph;}
  e.cd-=dt;e.sm+=dt;if(ph>=2&&e.sm>24){e.sm=0;if(TI.list.filter(x=>x.hp>0&&x.summon).length<2)tiSummon(ph===3?2:1);}
  if(e.cd>0||TI.f.L.st!=='idle'||TI.f.R.st!=='idle')return;const pp=player.pos,r=Math.random(),rest=ph===3?4:5;
  const lead=(k)=>[pp.x+CB.pv.x*k,pp.z+CB.pv.z*k];
  if(ph===3&&r<.4||ph<3&&r<.18){/* Doppelschlag */const[x,z]=lead(.4);tiSlam('L',x-6,z,rest);tiSlam('R',x+6,z,rest);TI.dbl=1;if(!TI.dT){TI.dT=1;toast('Beide Fäuste! Raus aus den Kreisen!');}e.cd=7;}
  else if(r<.62){const[x,z]=lead(.5);tiSlam(x<TI.X?'L':'R',x,z,rest);if(!TI.sT){TI.sT=1;toast('Die Faust bleibt liegen: hau auf die Kristallknöchel!');}e.cd=ph===3?2.2:3;}
  else if(r<.82||ph===1){/* Felsregen aus den Händen */const from=new THREE.Vector3(TI.X,34,TI.Z-30);for(let k=0;k<(ph===1?5:7);k++){const tx=pp.x+R(-6,6),tz=pp.z+R(-6,6),fl=1.6,v=new THREE.Vector3(tx-from.x,0,tz-from.z).multiplyScalar(1/fl);v.y=(pp.y-from.y+.5*20*fl*fl)/fl;enemyShot(from.clone().add(new THREE.Vector3(R(-6,6),0,0)),v,0xbfa8ff,1.8,20,3);}sfx('mshot');e.cd=ph===3?1.8:2.6;}
  else{/* Sturmatem: Kreisreihe vom Mund über die Insel */const mx=TI.X,mz=TI.Z-R_I(),dx=pp.x-mx,dz=pp.z-mz,l=Math.hypot(dx,dz)||1;for(let k=0;k<9;k++){const t=6+k*4.2;k5Mark(mx+dx/l*t,mz+dz/l*t,2.8,.8+k*.12,{dmg:3,col:0xbff0ff});}sfx('zap');if(!TI.bT){TI.bT=1;toast('Sturmatem! Raus aus der Linie!');}e.cd=2.4;}}
function R_I(){return TI.R;}
function tiSummon(n){for(let k=0;k<n;k++){const a=R(0,TAU),x=TI.X+Math.sin(a)*9,z=TI.Z+Math.cos(a)*9,e=nightKnightE(x,z,(Math.random()*4)|0,false);e.summon=1;e.aggro=1;e.aggroT=1e9;e.noRespawn=1;e.name='Wolkenwächter · '+e.name;TI.list.push(e);burst(new THREE.Vector3(x,1.5,z),0xbff0ff);}sfx('wake');}
/* Runenkreis: Orlo schleudert Fennick ans Sternenherz */
function tiPad(){if(TI.pad)return;const a=R(0,TAU),r=R(3,9),x=TI.X+Math.sin(a)*r,z=TI.Z+Math.cos(a)*r,g=new THREE.Group();g.position.set(x,.1,z);TI.grp.add(g);
  const m=new THREE.Mesh(new THREE.RingGeometry(1.6,2.3,40),M('tiPad',()=>new THREE.MeshBasicMaterial({color:0xffe080,side:THREE.DoubleSide,transparent:true,opacity:.95})));m.rotation.x=-PI/2;g.add(m);
  const b=P(G.cyl,SKMAT.add(0xffe080),g,0,8,0,1.6,16,1.6);g.add(glow(0xffe080,7));TI.pad={g,b,x,z,t:0};sfx('chime');toast('Orlo: In den Runenkreis!');}
function tiPadTick(dt){const p=TI.pad;if(!p)return;p.t+=dt;p.g.rotation.y+=dt*2;p.b.scale.x=p.b.scale.z=1.6+Math.sin(time*8)*.2;
  if(p.t>9||TI.dead){TI.grp.remove(p.g);TI.pad=null;return;}
  if(!TI.fly&&Math.hypot(player.pos.x-p.x,player.pos.z-p.z)<2.3&&player.pos.y<2){TI.grp.remove(p.g);TI.pad=null;TI.fly={mode:'strike',t:0,from:player.pos.clone()};player.inv=3;sfx('wake');flash('#ffe080',.4);}}
/* Flüge: Start am Runentor, Sprung ans Herz, Rückweg */
function tiFly(dt){const f=TI.fly;if(!f)return;f.t+=dt;player.vy=0;player.inv=Math.max(player.inv,.5);const p=player.pos;
  if(f.mode==='launch'){const k=Math.min(1,f.t/2.4);p.set(f.from.x,f.from.y+300*k*k,f.from.z);if(Math.random()<.6)burst(p.clone().setY(p.y-1),Math.random()<.5?0x9ad8ff:0xffffff);
    if(f.t>2.4){TI.fly=null;flash('#ffffff',1);enterSky();}return;}
  if(f.mode==='strike'){const to=new THREE.Vector3(TI.X,7.2,TI.Z-17.5),k=Math.min(1,f.t/1.1);p.lerpVectors(f.from,to,k);p.y+=Math.sin(k*PI)*14;player.rot=PI;
    if(Math.random()<.7)burst(p.clone().setY(p.y+1),0xffe080);
    if(k>=1){const e=TI.boss;if(e&&e.hp>0){e.shield=false;e.g.position.set(TI.X,7.6,TI.Z-21.6);e.r=4;e.hitY=0;const c=e.g.position.clone(),v=dealHit(e,16,c,'#ffe080');
        for(let i=0;i<10;i++)burst(c.clone().add(new THREE.Vector3(R(-3,3),R(-3,3),R(0,2))),i%2?0xffffff:0xbff0ff);CB.shake=Math.max(CB.shake,.9);sfx('boom');flash('#bff0ff',.6);feed(`Sternenherz getroffen! ${v|0}`,'#bff0ff');}
      TI.fly={mode:'back',t:0,from:p.clone()};}return;}
  if(f.mode==='back'){const to=new THREE.Vector3(TI.X+R(-1,1),.2,TI.Z+4),k=Math.min(1,f.t/1.2);p.lerpVectors(f.from,to,k);p.y+=Math.sin(k*PI)*8;if(k>=1){TI.fly=null;player.vy=0;player.check.copy(p);}}}
function enterSky(){skyBuild();TI.on=true;TI.grp.visible=true;TI.dead=0;TI.list=[];TI.pad=null;TI.dbl=0;camera.far=520;camera.updateProjectionMatrix();
  TI.f={L:{st:'idle',t:0,cur:new THREE.Vector3(-13,10,7)},R:{st:'idle',t:0,cur:new THREE.Vector3(13,10,7)}};
  if(TI.tg){TI.tg.position.set(TI.X,-50,TI.Z-40);TI.tg.rotation.set(0,0,0);}
  player.pos.set(TI.X,24,TI.Z+8);player.vy=0;player.rot=PI;camYaw=0;camPitch=.3;player.check.set(TI.X,0,TI.Z+8);
  const b=tiE();b.onDie=()=>tiVictory(b);TI.boss=b;TI.list.push(b);sfx('roar');CB.shake=Math.max(CB.shake,.6);save();
  dialog(F.tiK?[[N6.ti,'Du schon wieder. Diesmal werfe ich dich bis zum Mond.']]:[[N.nar,'Fennick fliegt durch die Wolken, höher und höher, und landet mit einem Plumps auf einer Insel aus Wolkenstein. Unter ihm ein Meer aus Watte. Vor ihm ein Gesicht, so groß wie ein Dorf.'],
    [N6.ti,'Ein Fuchs. Auf meiner Wolke. Man schickt mir einen FUCHS.'],[N.fen,'Einen sehr wütenden Fuchs. Mit Schwert.'],
    [N2.or,'(von seiner Runenscheibe am Rand) Achte auf die Fäuste! Wenn eine liegen bleibt, hau auf die Kristallknöchel!']]);}
function leaveSky(win){if(!TI.on)return;TI.on=false;if(TI.grp)TI.grp.visible=false;for(const e of TI.list)if(e.hp>0){e.hp=0;world.remove(e.g);}else if(e.g.parent)world.remove(e.g);TI.list=[];TI.boss=null;TI.fly=null;
  if(TI.pad){TI.grp.remove(TI.pad.g);TI.pad=null;}for(const m of K5.marks)world.remove(m.g);K5.marks=[];if(activeBoss&&activeBoss.kind==='titan'){activeBoss=null;$('boss').hidden=true;}
  shots.forEach(s=>world.remove(s.m));shots=[];if(win){akToGate();}save();}
function tiVictory(b){TI.dead=.001;F.tiK=(F.tiK|0)+1;const first=F.c6===1;flash('#ffffff',.9);sfx('levelup');CB.shake=Math.max(CB.shake,1);toast('Grauwacht ist besiegt!');
  for(const e of TI.list)if(e.hp>0&&e!==b){e.hp=0;world.remove(e.g);}
  const c=new THREE.Vector3(TI.X,0,TI.Z);for(let i=0;i<3;i++)dropItem(makeItem(9,Math.max(2,rollRar(.55))),c.x+R(-4,4),c.z+R(-4,4));
  if(F.tiK===1)dropItem({id:RPG.uid++,slot:'stab',r:4,name:'Titanenfaust',st:{dmg:30,krit:16,hp:6,spd:6},lvl:10,val:12000},c.x,c.z+3);
  TI.exitI={x:TI.X,z:TI.Z,r:3.5,label:'Zurück auf die Erde',fn:()=>{inter=inter.filter(i=>i!==TI.exitI);flash('#ffffff',1);leaveSky(true);if(first)tiEpilog();}};inter.push(TI.exitI);
  dialog(first?[[N6.ti,'Der Stern … in meiner Brust … er geht aus …'],[N6.ti,'Gut. Er war so schwer. Tausend Jahre … so schwer …'],
    [N.nar,'Der Titan sinkt in die Wolken, langsam, wie ein Riese, der sich nach einem langen Tag ins Bett legt. Aus seiner Brust steigt ein kleiner Stern auf und fliegt davon, hinauf zu den anderen.'],
    [N2.or,'Das war der letzte. Der allerletzte Stern, der noch gefehlt hat. Fennick … du hast den Himmel vollständig gemacht.'],[N.fen,'Kann ich jetzt runter? Mir ist ein bisschen schlecht.'],
    [N2.or,'In der Mitte der Insel. Ich fange dich auf. Wahrscheinlich.']]:[[N.nar,'Der Titan sinkt wieder in die Wolken. Er schnarcht schon, bevor er ganz unten ist.']],()=>save());}
function tiEpilog(){F.c6=2;grant(4000,2000,'Kapitel 6 abgeschlossen: Der Titan hinter dem Berg');updHUD();
  setTimeout(()=>{const E=$('end');E.querySelector('h1').textContent='Der Himmel ist vollständig';E.querySelector('p').textContent='Grauwacht schläft unter den Wolken, und diesmal passt niemand auf ihn auf, weil niemand muss. Über dem Wachberg leuchtet ein neuer Stern, ein bisschen größer als die anderen. Die Wichtel nennen ihn „Fennicks Ass“. Klabaster behauptet, er hätte ihn zuerst gesehen.';state='menu';E.hidden=false;},2500);}
function tiDeadTick(dt){if(!TI.dead||!TI.tg)return;TI.dead+=dt;const k=Math.min(1,TI.dead/8);TI.tg.position.y=-50-90*k*k;TI.tg.rotation.x=-.25*k;TI.tg.rotation.z=.12*k;
  if(TI.dead<8&&Math.random()<dt*6)burst(new THREE.Vector3(TI.X+R(-25,25),R(-10,20),TI.Z-40+R(-8,8)),Math.random()<.5?0xffffff:0xbff0ff);}
function skyTick(dt){tiFly(dt);if(!TI.on){if(player.pos.x>5000&&!TI.fly)akToGate();return;}if(player.pos.x<5000&&!TI.fly){leaveSky(false);return;}
  if(TI.f&&!TI.dead){tiFist('L',dt);tiFist('R',dt);
    if(TI.dbl&&TI.f.L.st==='rest'&&TI.f.R.st==='rest'){TI.dbl=0;if(TI.boss&&TI.boss.hp<TI.boss.max*.3)tiPad();}}
  tiPadTick(dt);tiDeadTick(dt);if(TI.og)TI.og.position.y=Math.sin(time*1.3)*.4;
  if(TI.N&&TI.N.head&&!TI.dead){const hx=player.pos.x-TI.X;TI.N.head.rotation.y=Math.max(-.5,Math.min(.5,hx*.02));TI.N.head.rotation.x=.25+Math.sin(time*.6)*.03;}}
/* ---------- Questbuch, Marker, Kompass ---------- */
function c6Obj(){if(F.c6===1)return player.lv<TI_LV?`Werde stark genug für den Titanen (Stufe ${player.lv}/${TI_LV}), dann geh zu Orlo am Runentor.`:'Geh zu Meister Orlo am Runentor. Er schießt dich in den Himmel, zum Titanen.';return'Grauwacht schläft unter den Wolken.';}
{const _ql=questList;questList=function(){const q=_ql();if(F.c6>=1)q.splice(1,0,{t:'Der Titan hinter dem Berg',tag:'Hauptquest · Kapitel 6',done:F.c6>=2,d:c6Obj()});return q;};}
{const _mf=markFor;markFor=function(id){if(id==='orlo'&&F.c6===1)return'!';return _mf(id);};}
{const _qt=questTargets;questTargets=function(){const tq=trackedQ(),t6=F.c6===1?[[RTOR.x,RTOR.z]]:[];if(tq&&tq.t==='Der Titan hinter dem Berg')return t6;const t=_qt();if(!tq)t.push(...t6);return t;};}
ANIM.titan=dt=>{owTick(dt);if(state!=='play'){if(TI.on&&TI.N&&TI.f&&!TI.dead){tiFist('L',dt);tiFist('R',dt);}return;}skyTick(dt);};
