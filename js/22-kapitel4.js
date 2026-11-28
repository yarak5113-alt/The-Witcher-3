/* Der Fluch der Sonnenfratze — 22-kapitel4.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===================== AKT 4: DER STERNENFRESSER =====================
   Nach Akt 3 verschwinden Sterne. Vega (Sternenakademie) schickt Fennick zu Eremit Frostbart (Frostzacken).
   Drei Leerrisse schließen → die Himmelstreppe in den Frostzacken trägt wieder → Himmelsschlund (abseits der Karte bei x≈3400):
   Sternenpforte (Mott, der Sternzähler) → Sternenbrücke (fallende Sterne, Sternengolems) → Schlund mit Nimmersatt, dem Sternenfresser.
   F.c4: 0 offen · 1 zu Frostbart · 2 Leerrisse · 3 Himmelstreppe · 4 zurück zu Vega · 5 fertig */
{const _ff=freshFlags;freshFlags=function(){return Object.assign(_ff(),{c4:0,lr:[],skK:0});};F=freshFlags();}
const N4={ve:'Astronomin Vega',fb:'Eremit Frostbart',ni:'Nimmersatt, der Sternenfresser',mo:'Mott, der Sternzähler'};
const SK={on:false,x:3400,built:false,list:[],gates:[],stage:0,marks:[],eT:0,amb:2},SKB={x0:3353,x1:3447,z0:-244,z1:-2};
const STAIR={x:-1080,z:-1150},SK_LV=46;
const RISSE=[{n:'Rissbewahrer Grumm',ort:'im Pilzwald',x:-1000,z:-300,k:'golem',say:'Hier riecht es nach Pilzen und nach Angst. Ich mag beides.'},
  {n:'Rissbewahrerin Sela',ort:'bei Krötenhafen',x:1100,z:-400,k:'knight',say:'Der Meister hat Hunger. Und wenn der Meister Hunger hat, essen wir mit.'},
  {n:'Rissbewahrer Hohl',ort:'in den Südwiesen',x:-700,z:500,k:'skel',say:'Hinter mir ist nichts. Gar nichts. Willst du mal reinschauen?'}];
function inInt(){return DG.on||FE.on||SK.on;}
/* Grenzen und Himmel im Himmelsschlund */
{const _c=constrain;constrain=function(p){if(p.x>3200){p.x=Math.max(SKB.x0,Math.min(SKB.x1,p.x));p.z=Math.max(SKB.z0,Math.min(SKB.z1,p.z));return;}_c(p);};}
{const _rt=regionTarget;regionTarget=function(){if(SK.on){tgt.top.set('#000004');tgt.mid.set('#0a0628');tgt.bot.set('#1c0c4a');tgt.sc.set('#9ad8ff');tgt.fog.set('#0a0624');tgt.sp=0;tgt.st=1;tgt.storm=0;tgt.fn=70;tgt.ff=360;
  if(curReg!=='Himmelsschlund'){curReg='Himmelsschlund';$('region').textContent=curReg;}return;}_rt();};}
/* ---------- Leergestalten: bekannte Gegner, aber aus dunklem Sternenstoff ---------- */
const VOIDC=new THREE.Color(0x3a1a8a),VMAT=new Map();
function voidMat(m){let v=VMAT.get(m);if(!v){v=m.clone();if(v.color)v.color.lerp(VOIDC,.7);if(v.emissive)v.emissive.setHex(0x2a0a70);VMAT.set(m,v);}return v;}
function voidify(e,mdl){const f=()=>e.g.traverse(o=>{if(o.isMesh&&o.material&&!Array.isArray(o.material)&&o.material.blending!==THREE.AdditiveBlending)o.material=voidMat(o.material);});
  if(mdl)withMdl(mdl,f);else f();const s=glow(0x9a6aff,2.4);s.position.y=e.hitY/(e.g.scale.x||1);e.g.add(s);return e;}
function vE(e,o,mdl){owE(e,o);e.lootTier=9;return voidify(e,mdl);}
const VOID={
  wraith:(x,z,o)=>vE(ghostE(x,z,{}),Object.assign({name:'Leerling',hp:520,dmg:2,xp:140,gold:45},o),'geist'),
  skel:(x,z,o)=>vE(skelE(x,z,{}),Object.assign({name:'Leerknochen',hp:620,dmg:3,xp:150,gold:45},o),'skelett'),
  knight:(x,z,cap,o)=>vE(knightE(x,z,!!cap),Object.assign(cap?{hp:1200,dmg:3,xp:280,gold:90,elite:1}:{hp:580,dmg:2,xp:140,gold:45},o)),
  golem:(x,z,o)=>vE(golemE(x,z,{}),Object.assign({name:'Sternengolem',hp:2600,dmg:3,xp:520,gold:170},o),'golem'),
  bat:(x,y,z)=>vE(batE(x,y,z),{hp:200,dmg:2,xp:60,gold:18})};
/* ---------- Oberwelt: Leerrisse und Himmelstreppe ---------- */
const LR={g:[],live:[],stair:null};
const SKMAT={
  crys:()=>M('skCrys',()=>lam({color:0x6a4aff,emissive:0x2a1a8a})),
  floor:()=>M('skFloor',()=>lam({color:0x1c1236,emissive:0x0a0420})),
  edge:()=>M('skEdge',()=>new THREE.MeshBasicMaterial({color:0x7ad0ff})),
  step:()=>M('skStep',()=>new THREE.MeshBasicMaterial({color:0xbfe8ff})),
  black:()=>M('skBlack',()=>new THREE.MeshBasicMaterial({color:0x020008,side:THREE.DoubleSide})),
  star:()=>M('skStar',()=>new THREE.MeshBasicMaterial({color:0xfff2b0})),
  add:c=>M('skAdd'+c,()=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.3,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}))};
/* Blender-Modell einsetzen; die Ersatzformen (fb) verschwinden, sobald das Modell geladen ist */
function k4Mdl(name,parent,fb,fn){withMdl(name,m=>{if(!parent.parent&&parent!==SK.grp)return;if(fb)fb.visible=false;const c=m.clone(true);parent.add(c);if(fn)fn(c);});}
function buildRisse(){LR.g=[];LR.live=[];
  RISSE.forEach((r,i)=>{const y=H(r.x,r.z),g=new THREE.Group();g.position.set(r.x,isFinite(y)?y:0,r.z);world.add(g);const fb=new THREE.Group();g.add(fb);
    const sc=P(G.circ,SKMAT.add(0x6a2aff),fb,0,.15,0,7);sc.rotation.x=-PI/2;
    const rift=new THREE.Group();rift.position.y=5;fb.add(rift);
    P(G.circ,SKMAT.black(),rift,0,0,0,2.6,4.2,1);P(G.torus,SKMAT.add(0xb070ff),rift,0,0,0,2.9,4.6,.7);P(G.torus,SKMAT.add(0x60c0ff),rift,0,0,0,3.4,5.2,.35);
    rift.add(glow(0x8a40ff,13));const sh=new THREE.Group();rift.add(sh);
    for(let k=0;k<10;k++){const a=k/10*TAU;P(G.oct,SKMAT.crys(),sh,Math.sin(a)*5.5,Math.cos(a)*5.5,0,.3,.6,.3);}
    const beam=P(G.cyl,SKMAT.add(0x7a3aff),g,0,30,0,.7,50,.7);const L={g,rift,sh,beam,col:-1};LR.g[i]=L;
    k4Mdl('leerriss',g,fb,c=>{const rf=c.getObjectByName('rift'),s=c.getObjectByName('sh');if(!rf||!s)return;rf.add(glow(0x8a40ff,14));const gl=glow(0xb070ff,9);gl.position.y=.6;c.add(gl);L.rift=rf;L.sh=s;});});}
function buildStair(){const y=H(STAIR.x,STAIR.z),g=new THREE.Group();g.position.set(STAIR.x,isFinite(y)?y:0,STAIR.z);world.add(g);const st=stM();
  const fb=new THREE.Group();g.add(fb);
  P(G.cyl,st,fb,0,-.3,0,8,1.2,8);P(G.cyl,st,fb,0,.35,0,5.5,.4,5.5);
  for(let i=0;i<7;i++){const a=i/7*TAU,h=i%3?2.2:4.2;const m=P(G.box,st,fb,Math.sin(a)*7,h/2,Math.cos(a)*7,1.3,h,1);m.rotation.y=a;m.rotation.z=(i%2?.08:-.06);props.push({x:STAIR.x+Math.sin(a)*7,z:STAIR.z+Math.cos(a)*7,r:.9});}
  /* zerbrochene alte Stufen, die in der Luft enden */
  for(let i=0;i<4;i++){const a=i*.5;P(G.box,st,fb,Math.sin(a)*4.6,1+i*1.1,Math.cos(a)*4.6,2.6,.4,1.4).rotation.y=a;}
  const lit=new THREE.Group();fb.add(lit);const steps=[];
  for(let i=0;i<30;i++){const a=i*.5,r=4.6,s=P(G.box,SKMAT.step(),lit,Math.sin(a)*r,1+i*1.6,Math.cos(a)*r,2.6,.35,1.4);s.rotation.y=a;s.userData.y=s.position.y;steps.push(s);}
  const portal=new THREE.Group();portal.position.y=3.6;lit.add(portal);P(G.torus,SKMAT.add(0xd0f0ff),portal,0,0,0,2.5,3.3,.4);
  /* Leuchtteile gehören zu beiden Varianten: Portalfläche, Lichtsäule, Schein an jeder vierten Stufe */
  const fx=new THREE.Group();g.add(fx);const pd=new THREE.Group();pd.position.y=3.6;fx.add(pd);P(G.circ,SKMAT.add(0x9ad8ff),pd,0,0,0,2.4,3.2,1);pd.add(glow(0x9ad8ff,10));
  P(G.cyl,SKMAT.add(0x9ad8ff),fx,0,40,0,.9,70,.9);const glows=[];for(let i=0;i<30;i+=4){const gl=glow(0x9ad8ff,4);fx.add(gl);glows.push([gl,i]);}
  const S={g,lit,fx,pd,steps,portal,glows};LR.stair=S;props.push({x:STAIR.x,z:STAIR.z,r:.5});
  k4Mdl('himmelstreppe',g,fb,c=>{const l=c.getObjectByName('lit'),p=c.getObjectByName('portal');if(!l||!p)return;
    const st2=[];for(let i=0;i<30;i++){const s=c.getObjectByName('step'+i);if(s){s.userData.y=s.position.y;st2.push(s);}}S.lit=l;S.portal=p;S.steps=st2;});
  inter.push({x:STAIR.x,z:STAIR.z,r:9,label:'Die Himmelstreppe',fn:()=>enterSK()});}
{const _ba=buildAll;buildAll=function(...a){const r=_ba(...a);buildRisse();buildStair();patchFrostbart();return r;};}
function lrAnim(dt){LR.g.forEach((L,i)=>{if(!L)return;const vis=F.c4===2&&(!F.lr.includes(i)||L.col>=0);L.g.visible=vis;if(!vis)return;
    L.rift.rotation.y+=dt*.35;L.sh.rotation.z+=dt*(LR.live[i]?1.6:.6);const pul=1+Math.sin(time*3+i)*.05;
    if(L.col>=0){L.col+=dt;const k=Math.max(0,1-L.col/1.4);L.rift.scale.set(k*pul,k*pul,k);L.beam.scale.x=L.beam.scale.z=.7*k;if(L.col>1.6)L.col=-1;}
    else{L.rift.scale.setScalar(pul);L.beam.scale.x=L.beam.scale.z=.7;}});
  const S=LR.stair;if(S){const on=F.c4>=3;S.lit.visible=S.fx.visible=on;if(on&&Math.hypot(camera.position.x-STAIR.x,camera.position.z-STAIR.z)<400){
    S.steps.forEach((s,k)=>{s.position.y=s.userData.y+Math.sin(time*1.4+k*.6)*.18;});S.portal.rotation.y+=dt*.7;S.pd.rotation.y=S.portal.rotation.y;
    for(const[gl,i]of S.glows){const s=S.steps[i];if(s)gl.position.copy(s.position);}}}}
function lrTick(){if(F.c4!==2)return;
  RISSE.forEach((r,i)=>{const L=LR.live[i];
    if(L){if(L.list.some(e=>e.hp>0))return;LR.live[i]=null;if(F.lr.includes(i))return;F.lr.push(i);if(LR.g[i])LR.g[i].col=0;const n=F.lr.length;
      flash('#cfe4ff',.6);CB.shake=Math.max(CB.shake||0,.4);sfx('chime');for(let k=0;k<6;k++)burst(new THREE.Vector3(r.x+R(-3,3),player.pos.y+R(2,7),r.z+R(-3,3)),k%2?0x9a6aff:0xbfe8ff);
      dialog(n<3?[[N.nar,'Der Riss schnurrt zusammen wie ein Vorhang, den jemand zuzieht. Heute Nacht fällt hier kein Stern.'],[N.fen,`Noch ${3-n}. Hoffentlich sind die anderen Risse kleiner.`]]
        :[[N.nar,'Der letzte Riss schließt sich. Weit im Nordwesten, über den Frostzacken, leuchtet eine Treppe aus Sternenlicht auf, Stufe für Stufe, bis in die Wolken.'],[N.fen,'Eine Treppe in den Himmel. Natürlich. Warum auch nicht.']],
        ()=>{if(n>=3){F.c4=3;toast('Hauptquest aktualisiert: Die Himmelstreppe');}else toast(`Leerrisse geschlossen: ${n}/3`);save();});return;}
    if(F.lr.includes(i)||Math.hypot(player.pos.x-r.x,player.pos.z-r.z)>55)return;
    const at=d=>{const t=R(0,TAU);return[r.x+Math.sin(t)*d,r.z+Math.cos(t)*d];},list=[];let b;
    if(r.k==='golem'){b=VOID.golem(r.x,r.z+6,{name:r.n,hp:3400,xp:1000,gold:300,elite:1});bigE(b,1.4);}
    else if(r.k==='knight'){b=VOID.knight(r.x,r.z+6,true,{name:r.n,hp:3000,xp:1000,gold:300});bigE(b,1.9);}
    else{b=VOID.skel(r.x,r.z+6,{name:r.n,hp:3000,xp:1000,gold:300,elite:1});bigE(b,1.7);}
    list.push(b);for(let k=0;k<3;k++){const[x,z]=at(12);list.push(VOID.wraith(x,z));}for(let k=0;k<3;k++){const[x,z]=at(10);list.push(VOID.skel(x,z));}
    LR.live[i]={list};showBoss(b);flash('#6a2aff',.4);sfx('roar');
    dialog([[N.nar,'Der Riss reißt weiter auf, und Leerlinge quellen heraus wie Tinte aus einem umgestoßenen Fass.'],[r.n,r.say]]);});}
/* Frostbart spricht über eine Lambda im Weltaufbau, deshalb wird sein Gespräch nach dem Aufbau umgehängt */
function patchFrostbart(){const n=npcs.frostbart;if(!n||n.p4)return;const t0=n.talk;n.p4=1;n.talk=()=>talkFrostbart(t0);const it=inter.find(i=>i.id==='frostbart');if(it)it.fn=()=>{F.talked.frostbart=1;n.talk();};}
function talkFrostbart(t0){const n=N4.fb;
  if(F.c4===1){dialog([[n,'Du kommst wegen der Sterne. Das seh ich dir an. Du guckst wie einer, dem man was geklaut hat.'],
    [n,'Jede Nacht geht über dem Gipfel ein Maul auf. Schwarz wie Tinte, mit Zähnen aus Kälte. Es heißt Nimmersatt. Es leckt die Sterne vom Himmel wie Zuckerguss von einem Kuchen.'],
    [n,'Wo es frisst, reißt die Welt. Drei Leerrisse sind schon aufgegangen: einer im Pilzwald, einer bei Krötenhafen, einer unten in den Südwiesen. Da kriechen Leerlinge heraus.'],
    [n,'Schließ die Risse. Dann hat Nimmersatt keinen Halt mehr bei uns, und die alte Himmelstreppe westlich von meiner Hütte trägt wieder. Sie führt direkt vor sein Maul.'],
    [N.fen,'Direkt vor sein Maul. Wunderbar. Genau da wollte ich schon immer hin.']],()=>{F.c4=2;F.lr=F.lr||[];toast('Hauptquest aktualisiert: Schließ die drei Leerrisse');save();});return;}
  if(F.c4===2){const k=3-(F.lr||[]).length;dialog(say(n,`Noch ${k} ${k===1?'Riss':'Risse'}. Du erkennst sie an der lila Lichtsäule. Und daran, dass es dort nach gar nichts riecht.`));return;}
  if(F.c4===3){dialog(say(n,player.lv<SK_LV?`Die Treppe steht, aber oben ist es kalt und hungrig. Komm mit Stufe ${SK_LV} wieder, sonst frisst er dich als Nachtisch.`:'Die Treppe steht. Westlich von meiner Hütte, auf dem flachen Felsen. Nimm warme Socken mit.'));return;}
  if(F.c4>=4){dialog(say(n,'Ich hab heute Nacht neunzehn neue Sterne gezählt. Die alten sind zurück und haben Freunde mitgebracht.'));return;}
  t0();}
/* ---------- Himmelsschlund: Innenräume ---------- */
const skR=(x0,x1,z0,z1)=>({x0:SK.x+x0,x1:SK.x+x1,z0,z1,sk:1});
function skBlockers(){return[skR(-27,-25,-62,0),skR(25,27,-62,0),skR(-25,-6,-62,-60),skR(6,25,-62,-60),
  skR(-8,-6,-152,-60),skR(6,8,-152,-60),skR(-48,-6,-154,-152),skR(6,48,-154,-152)];}
const SK_PIL=[[-14,-14],[14,-14],[-14,-32],[14,-32],[-14,-50],[14,-50]],SK_SPI=[[-38,-165],[38,-165],[-42,-200],[42,-200],[-38,-235],[38,-235],[-18,-240],[18,-240]];
function skProps(){const o=[];for(const[x,z]of SK_PIL)o.push({x:SK.x+x,z,r:1.6,sk:1});for(const[x,z]of SK_SPI)o.push({x:SK.x+x,z,r:1.9,sk:1});return o;}
function skBuild(){if(SK.built)return;SK.built=true;const grp=new THREE.Group(),X=SK.x;SK.grp=grp;scene.add(grp);
  const fl=SKMAT.floor(),ed=SKMAT.edge(),cr=SKMAT.crys(),fb=new THREE.Group();grp.add(fb);
  /* Räume aus Blender (s_pforte, s_bruecke, s_schlund); fb sind die Ersatzformen, bis alle drei geladen sind */
  {const h=new THREE.Group();h.position.set(X,0,0);grp.add(h);let n=0;for(const nm of['s_pforte','s_bruecke','s_schlund'])k4Mdl(nm,h,null,()=>{if(++n===3)fb.visible=false;});}
  const slab=(cx,cz,w,d,deep)=>{P(G.box,fl,fb,cx,-.5,cz,w,1,d);const c=P(G.cone,fl,fb,cx,-1-deep/2,cz,Math.min(w,d)*.45,deep,Math.min(w,d)*.45);c.rotation.x=PI;
    for(const s of[-1,1]){P(G.box,ed,fb,cx+s*w/2,.03,cz,.25,.08,d);P(G.box,ed,fb,cx,.03,cz+s*d/2,w,.08,.25);}};
  slab(X,-31,50,60,30);slab(X,-106,12,92,12);slab(X,-198,96,92,45);
  /* Runenkreise in der Arena */
  for(const r of[14,26,38]){const t=new THREE.Mesh(new THREE.RingGeometry(r-.35,r,72),SKMAT.add(0x7ad0ff));t.rotation.x=-PI/2;t.position.set(X,.06,-198);fb.add(t);}
  for(let k=0;k<8;k++){const a=k/8*TAU,t=new THREE.Mesh(new THREE.RingGeometry(1.4,1.8,6),SKMAT.add(0xb090ff));t.rotation.x=-PI/2;t.position.set(X+Math.sin(a)*32,.07,-198+Math.cos(a)*32);fb.add(t);}
  for(const[x,z]of SK_PIL){P(G.oct,cr,fb,X+x,4,z,1.2,8,1.2);const g=glow(0x9a6aff,4);g.position.set(X+x,8.5,z);grp.add(g);}
  for(const[x,z]of SK_SPI){P(G.oct,cr,fb,X+x,7,z,1.6,14,1.6);const g=glow(0x7ad0ff,6);g.position.set(X+x,15.5,z);grp.add(g);}
  /* schwebende Felsen, Sternenhimmel rundum und Nebel */
  for(let i=0;i<46;i++){let x,z;do{x=R(-170,170);z=R(60,-320);}while(Math.abs(x)<60&&z<20&&z>-260);const s=R(2,9),m=P(G.oct,fl,grp,X+x,R(-40,35),z,s,s*R(.8,1.6),s);m.rotation.set(R(0,3),R(0,3),R(0,3));}
  {const n=4000,pos=new Float32Array(n*3);for(let i=0;i<n;i++){const u=R(-1,1),a=R(0,TAU),r=R(220,380),q=Math.sqrt(1-u*u);pos[i*3]=X+Math.cos(a)*q*r;pos[i*3+1]=u*r;pos[i*3+2]=-120+Math.sin(a)*q*r;}
    const gm=new THREE.BufferGeometry();gm.setAttribute('position',new THREE.BufferAttribute(pos,3));
    const pt=new THREE.Points(gm,new THREE.PointsMaterial({color:0xffffff,size:2,sizeAttenuation:false,fog:false}));pt.frustumCulled=false;grp.add(pt);}
  for(const[x,y,z,c,s]of[[-180,40,-200,0x5a2aff,260],[200,-30,-60,0xff3aa0,200],[60,90,-330,0x2a8aff,240],[-120,-70,40,0x8a3aff,200]]){const g=glow(c,s);g.position.set(X+x,y,z);g.material=g.material.clone();g.material.opacity=.45;g.material.fog=false;grp.add(g);}
  for(const[x,z,c,i]of[[0,-20,0x9a6aff,1.4],[0,-45,0x7ad0ff,1.2],[0,-105,0x7ad0ff,1.6],[-25,-185,0x9a6aff,1.8],[25,-215,0x7ad0ff,1.8],[0,-198,0xd0b0ff,1.4]]){const l=new THREE.PointLight(c,i,70,2);l.position.set(X+x,9,z);grp.add(l);}
  /* Ausgangsportal und zwei Lichtwände als Tore */
  const pg=new THREE.Group();pg.position.set(X,3.6,-1.5);grp.add(pg);P(G.circ,SKMAT.add(0x9ad8ff),pg,0,0,0,2.4,3.2,1);P(G.torus,SKMAT.add(0xd0f0ff),pg,0,0,0,2.5,3.3,.4);pg.add(glow(0x9ad8ff,9));SK.portal=pg;
  SK.gates=[{z:-61},{z:-152}].map(o=>{const m=new THREE.MeshBasicMaterial({color:0x7ad0ff,transparent:true,opacity:.45,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
    o.m=m;o.w=P(G.box,m,grp,X,4,o.z,12,8,.4);return o;});
  grp.visible=false;}
function enterSK(){
  if(F.c4<3){dialog(F.c4>=1?[[N.fen,'Die alten Stufen enden einfach in der Luft. Frostbart meint, sie tragen erst wieder, wenn die Leerrisse zu sind.']]:[[N.fen,'Eine Treppe, die nirgendwo hinführt. Die Stufen hören einfach in der Luft auf. Wer baut denn so was?']]);return;}
  if(player.lv<SK_LV){dialog([[N.fen,'Ich setze einen Fuß auf die erste Lichtstufe, und von oben weht ein Hunger herunter, der mir die Knie weich macht. Erst Stufe '+SK_LV+'.']]);toast(`Der Himmelsschlund: ab Stufe ${SK_LV} (du bist Stufe ${player.lv})`);return;}
  skBuild();if(riding)toggleBroom();SK.on=true;SK.grp.visible=true;SK.stage=0;SK.list=[];SK.eT=0;SK.w0=SK.w1=0;
  blockers.push(...skBlockers());SK.props=skProps();props.push(...SK.props);
  for(const gt of SK.gates){gt.open=false;gt.k=1;gt.m.opacity=.45;gt.w.visible=true;gt.blk={x0:SK.x-6,x1:SK.x+6,z0:gt.z-1,z1:gt.z+1,sk:1};blockers.push(gt.blk);}
  SK.exitI={x:SK.x,z:-4,r:4.5,label:'Den Himmelsschlund verlassen',fn:()=>leaveSK(true)};inter.push(SK.exitI);
  player.pos.set(SK.x,0,-17);player.vy=0;player.rot=PI;camYaw=0;player.check.copy(player.pos);
  skSpawn(0);flash('#cfe4ff',.8);sfx('wake');toast('Der Himmelsschlund');save();
  if(!F.skK)dialog([[N.nar,'Oben auf der Himmelstreppe gibt es keinen Boden mehr, nur Inseln aus dunklem Kristall, die im Nichts schweben. Ringsum funkeln Sterne. Viel zu wenige.'],['Leerling','Ein Warmer! Ein Warmer auf der Treppe!']]);}
function skSpawn(i){const X=SK.x,L=[];
  if(i===0){for(let k=0;k<3;k++)L.push(VOID.knight(X-10+k*10,-38));for(let k=0;k<3;k++)L.push(VOID.wraith(X-12+k*12,-50));}
  else if(i===1){const b=VOID.knight(X,-50,true,{name:N4.mo,hp:3600,xp:900,gold:320});bigE(b,1.9);L.push(b);showBoss(b);for(const s of[-1,1])L.push(VOID.wraith(X+s*12,-46));}
  else if(i===2){for(let k=0;k<4;k++)L.push(VOID.skel(X+(k%2?2.5:-2.5),-80-k*16));for(let k=0;k<4;k++)L.push(VOID.bat(X+R(-5,5),6,-88-k*14));}
  else if(i===3){for(const s of[-1,1])L.push(VOID.golem(X+s*2,-120+s*14));}
  else if(i===4){const b=nimmE(X,-212);b.onDie=()=>skVictory(b);L.push(b);}
  for(const e of L)e.room=i<2?0:i<4?1:2;SK.list.push(...L);}
function skOpen(i){const gt=SK.gates[i];if(!gt||gt.open)return;gt.open=true;blockers=blockers.filter(b=>b!==gt.blk);sfx('gate');}
/* Warnkreise; mit star:true fällt dazu ein Stern vom Himmel */
function skMark(x,z,r,dur,o={}){const g=new THREE.Group(),d=new THREE.Mesh(TEL_G.disc,TEL_M),rg=new THREE.Mesh(TEL_G.ring,TEL_R);d.rotation.x=rg.rotation.x=-PI/2;g.add(d,rg);g.scale.setScalar(r);g.position.set(x,.12,z);world.add(g);
  let s=null;if(o.star){s=glow(0xfff0b0,5);s.position.set(x,45,z);world.add(s);}SK.marks.push({g,d,s,t:0,dur,x,z,r,dmg:o.dmg||3});}
function skTick(dt){if(!SK.on)return;if(player.pos.x<3200){leaveSK(false);return;}
  for(const gt of SK.gates){if(gt.open&&gt.k>0){gt.k=Math.max(0,gt.k-dt*1.2);gt.m.opacity=.45*gt.k;gt.w.scale.y=gt.k;if(!gt.k)gt.w.visible=false;}else if(!gt.open)gt.m.opacity=.35+Math.sin(time*3)*.1;}
  if(SK.portal)SK.portal.rotation.y+=dt*.6;
  for(let i=SK.marks.length-1;i>=0;i--){const m=SK.marks[i];m.t+=dt;const k=Math.min(1,m.t/m.dur);m.d.scale.setScalar(k);if(m.s)m.s.position.y=45*(1-k)+.5;
    if(m.t>=m.dur){world.remove(m.g);if(m.s)world.remove(m.s);SK.marks.splice(i,1);for(let j=0;j<3;j++)burst(new THREE.Vector3(m.x+R(-1,1)*m.r*.5,R(.5,2),m.z+R(-1,1)*m.r*.5),j%2?0x9ad8ff:0xfff0b0);sfx('boom');
      if(Math.hypot(player.pos.x-m.x,player.pos.z-m.z)<m.r+.4&&player.pos.y<3)hurt(m.dmg);}}
  const alive=i=>SK.list.some(e=>e.room===i&&e.hp>0);
  if(SK.stage===0&&!alive(0)){if(!SK.w0){SK.w0=1;skSpawn(1);dialog([[N4.mo,'Viertausendsiebenhundertneunundsiebzig. Viertausendsiebenhundertachtzig … Du störst. Ich zähle, was der Meister schon gegessen hat.'],[N.fen,'Vega zählt die, die noch da sind. Ihr zwei würdet euch blendend verstehen.']]);}
    else{SK.stage=1;skOpen(0);toast('Die Lichtwand zur Sternenbrücke erlischt …');}}
  if(SK.stage===1&&player.pos.z<-66){SK.stage=2;skSpawn(2);toast('Die Sternenbrücke: Pass auf die fallenden Sterne auf!');}
  if(SK.stage>=2&&SK.stage<4&&player.pos.z<-66&&player.pos.z>-150){SK.eT-=dt;if(SK.eT<=0){SK.eT=R(1,1.7);const z=player.pos.z+R(-6,6)+CB.pv.z*.8;skMark(SK.x+R(-3,3),Math.min(-68,Math.max(-148,z)),2.6,1.3,{star:1});}}
  if(SK.stage===2&&!alive(1)){if(!SK.w1){SK.w1=1;skSpawn(3);toast('Aus Sternenstaub formen sich Sternengolems!');CB.shake=Math.max(CB.shake,.4);}else{SK.stage=3;skOpen(1);toast('Der Weg zum Schlund ist frei. Es ist sehr still dahinter.');}}
  if(SK.stage===3&&player.pos.z<-160){SK.stage=4;skSpawn(4);
    dialog([[N4.ni,'Mmmh. Ein kleiner Zauberer. Riecht nach Sonne. Und ein bisschen nach Mond.'],[N4.ni,'Weißt du, wie Sterne schmecken? Wie der erste Schnee. Wie ein Versprechen. Ich höre erst auf, wenn der Himmel leer ist.'],[N.fen,'Dann hör jetzt auf. Du hast dich schon genug vollgestopft.']]);}
  SK.amb-=dt;if(SK.amb<=0){SK.amb=R(2,5);sfx('twinkle');}}
function leaveSK(byPortal){if(!SK.on)return;SK.on=false;if(SK.grp)SK.grp.visible=false;
  for(const e of SK.list)if(e.hp>0){e.hp=0;world.remove(e.g);}SK.list=[];for(const m of SK.marks){world.remove(m.g);if(m.s)world.remove(m.s);}SK.marks=[];
  blockers=blockers.filter(b=>!b.sk);props=props.filter(o=>!o.sk);inter=inter.filter(i=>i!==SK.exitI&&i!==SK.exit2);if(SK.p2){SK.grp.remove(SK.p2);SK.p2=null;}
  if(activeBoss&&(activeBoss.kind==='nimm'||activeBoss.name===N4.mo)){activeBoss=null;$('boss').hidden=true;}shots.forEach(s=>world.remove(s.m));shots=[];
  if(byPortal)skToStair();save();}
function skToStair(){const y=H(STAIR.x,STAIR.z+12);player.pos.set(STAIR.x,(isFinite(y)?y:0)+.5,STAIR.z+12);player.vy=0;player.rot=0;camYaw=PI;player.check.copy(player.pos);flash('#000',.6);toast('Zurück in den Frostzacken');}
/* ---------- Nimmersatt, der Sternenfresser ---------- */
function nimmE(x,z){const g=new THREE.Group();g.position.set(x,0,z);world.add(g);
  const body=new THREE.Group();body.position.y=5.5;g.add(body);
  P(G.sph,SKMAT.black(),body,0,0,0,4);const shell=P(G.sph,SKMAT.add(0x6a2aff),body,0,0,0,4.5);shell.material=shell.material.clone();shell.material.opacity=.18;
  const ring=P(G.torus,SKMAT.add(0x9a5aff),body,0,0,0,5.8,5.8,.6);ring.rotation.x=PI/2;
  const maw=new THREE.Group();maw.position.z=3.6;body.add(maw);P(G.circ,M('nmMaw',()=>new THREE.MeshBasicMaterial({color:0x8ae0ff,side:THREE.DoubleSide})),maw,0,0,0,2.1);
  const tm=M('nmTooth',()=>new THREE.MeshBasicMaterial({color:0xf0f0ff}));for(let k=0;k<12;k++){const a=k/12*TAU,c=P(G.cone,tm,maw,Math.sin(a)*2.3,Math.cos(a)*2.3,.15,.28,.9,.28);c.rotation.z=PI-a;}
  maw.add(glow(0x8ae0ff,7));
  const em=M('nmEye',()=>new THREE.MeshBasicMaterial({color:0xff40c0}));for(const s of[-1,1]){P(G.sph,em,body,s*1.5,2,3.2,.45);const gl=glow(0xff40c0,1.6);gl.position.set(s*1.5,2,3.4);body.add(gl);}
  const crys=new THREE.Group();body.add(crys);for(let k=0;k<8;k++){const a=k/8*TAU,c=P(G.oct,SKMAT.star(),crys,Math.sin(a)*7.5,Math.sin(a*2)*.8,Math.cos(a)*7.5,.45,.8,.45);const gl=glow(0xfff0a0,2.4);c.add(gl);}
  const tend=[];for(let k=0;k<6;k++){const a=k/6*TAU,pv=new THREE.Group();pv.position.set(Math.sin(a)*2.4,-2.6,Math.cos(a)*2.4);body.add(pv);P(G.tap,M('nmTend',()=>lam({color:0x2a0a5a,emissive:0x3a0a8a})),pv,0,-2.4,0,.35,4.8,.35);tend.push(pv);}
  body.add(glow(0x7a3aff,24));
  const e=addEnemy(g,{kind:'nimm',name:N4.ni,hp:16000,r:5,hitY:5.5,dmg:3,xp:7000,gold:2000,ai:nimmAI,elite:1,lootTier:9,noRespawn:1,aggro:1,aggroT:1e9,st:'idle',t:0,cd:3,sm:0,nv:0,N:{body,maw,crys,tend,ring}});
  /* Blender-Modell: Körper, Maul, Krone, Halo, Kristallkranz und Tentakel; die Ersatzform verschwindet */
  withMdl('nimmersatt',m=>{if(!g.parent)return;const c=m.clone(true),G2=n=>c.getObjectByName(n);const B=G2('body');if(!B)return;body.visible=false;g.add(c);
    const mw=G2('maw'),cr=G2('crys');mw.add(glow(0x8ae0ff,8));B.add(glow(0x7a3aff,26));for(const s of[-1,1]){const gl=glow(0xff40c0,1.8);gl.position.set(s*1.45,2.05,3.7);B.add(gl);}
    cr.children.forEach(o=>{if(!o.geometry)return;o.geometry.computeBoundingSphere();const gl=glow(0xfff0a0,2.4);gl.position.copy(o.geometry.boundingSphere.center);o.add(gl);});const td=[];for(let k=0;k<6;k++){const t=G2('tend'+k);if(t)td.push(t);}
    e.N={body:B,maw:mw,crys:cr,tend:td,ring:G2('ring')};});
  return e;}
function nimmAI(e,dt,d){const p=e.g.position,pp=player.pos,N=e.N;if(activeBoss!==e)showBoss(e);
  e.t+=dt;e.cd-=dt;e.sm+=dt;e.nv+=dt;const ph=e.hp>e.max*.6?1:e.hp>e.max*.3?2:3;
  if(ph!==e.phase){if(e.phase){toast(ph===2?'Nimmersatt reißt den Himmel auf: Sterne fallen!':'Nimmersatt wird rasend vor Hunger!');flash(ph===2?'#6a8aff':'#c040ff',.35);CB.shake=Math.max(CB.shake,.5);sfx('roar');}e.phase=ph;}
  const fw=new THREE.Vector3(Math.sin(e.g.rotation.y),0,Math.cos(e.g.rotation.y));
  N.body.position.y+=((e.st==='pull'?4.3:5.5)+Math.sin(time*1.6)*.5-N.body.position.y)*Math.min(1,dt*4);
  N.ring.rotation.z+=dt*(.6+ph*.35);N.crys.rotation.y+=dt*(ph===3?1.7:.8);N.crys.children.forEach(c=>c.rotation.y+=dt*2);
  N.tend.forEach((t,k)=>{t.rotation.x=Math.sin(time*2+k)*.35;t.rotation.z=Math.cos(time*1.7+k*1.3)*.35;});
  N.maw.scale.setScalar(e.st==='pull'?1.35+Math.sin(time*22)*.12:1+Math.sin(time*3)*.06);
  faceTo(e,pp.x,pp.z);const mouth=()=>p.clone().addScaledVector(fw,4.2).setY(N.body.position.y);
  if(e.st==='idle'){stepTo(e,pp.x,pp.z,ph===3?4.4:3,dt,11);p.y=0;
    if(ph>=2&&e.sm>16){e.sm=0;const n=SK.list.filter(x=>x.hp>0&&x.summon).length;for(let k=0;k<Math.min(2,4-n);k++){const a=R(0,TAU),w=VOID.wraith(p.x+Math.sin(a)*9,p.z+Math.cos(a)*9,{hp:380,xp:40,gold:8});w.summon=1;w.room=2;SK.list.push(w);burst(w.g.position.clone().setY(2),0x9a6aff);}}
    if(ph===3&&e.nv>7){e.nv=0;const from=p.clone().setY(N.body.position.y);for(let k=0;k<20;k++){const a=k/20*TAU+time;enemyShot(from,new THREE.Vector3(Math.sin(a),0,Math.cos(a)).multiplyScalar(13),0xbfa0ff,1.1,0,2);}sfx('mshot');}
    if(e.cd<=0){const r=Math.random();e.atk=ph>=2&&r<.33?'rain':r<.66?'fan':'pull';e.t=0;e.k=0;
      if(e.atk==='pull'){e.st='pull';skMark(p.x,p.z,8,2.6,{dmg:4});if(!e.pT){e.pT=1;toast('Nimmersatt saugt dich an! Lauf weg vom Schlund!');}sfx('roar');}
      else if(e.atk==='rain'){e.st='rain';for(let k=0;k<(ph===3?6:5);k++)skMark(pp.x+CB.pv.x*.9+R(-6,6),pp.z+CB.pv.z*.9+R(-6,6),3,1.3,{star:1});sfx('zap');}
      else e.st='fan';}}
  else if(e.st==='fan'){const n=ph===1?2:3;if(e.t>=e.k*.55&&e.k<n){e.k++;const from=mouth(),base=leadDir(from,20,1),c=ph===1?7:9;
      for(let k=0;k<c;k++)enemyShot(from,base.clone().applyAxisAngle(_UPV,(k-(c-1)/2)*.14).multiplyScalar(20),0x9ae0ff,1.2,0,2);sfx('mshot');}
    if(e.t>n*.55+.4){e.st='idle';e.cd=ph===3?1.6:2.4;}}
  else if(e.st==='pull'){const dx=p.x-pp.x,dz=p.z-pp.z,l=Math.hypot(dx,dz);if(l>2&&pp.y<4){const s=(ph===3?5.2:4.4)*dt/l;pp.x+=dx*s;pp.z+=dz*s;constrain(pp);}
    if(Math.random()<dt*14){const a=R(0,TAU),q=p.clone().add(new THREE.Vector3(Math.sin(a)*R(8,14),R(1,6),Math.cos(a)*R(8,14)));burst(q,0x9a6aff);}
    if(e.t>2.6){e.st='idle';e.cd=2;CB.shake=Math.max(CB.shake,.4);}}
  else if(e.st==='rain'){stepTo(e,pp.x,pp.z,2,dt,11);p.y=0;if(e.t>1.5){e.st='idle';e.cd=ph===3?1.4:2.2;}}}
function skVictory(b){const c=b.g.position;F.skK=(F.skK|0)+1;for(let i=0;i<3;i++)dropItem(makeItem(9,Math.max(2,rollRar(.5))),c.x,c.z);
  if(F.skK===1)dropItem({id:RPG.uid++,slot:'hut',r:4,name:'Krone der heimgekehrten Sterne',st:{hp:9,def:20,krit:12,regen:50},lvl:10,val:8000},c.x,c.z);
  for(const e of SK.list)if(e.hp>0&&e!==b){e.hp=0;world.remove(e.g);}
  SK.exit2={x:SK.x,z:-198,r:4,label:'Zurück in die Frostzacken',fn:()=>leaveSK(true)};inter.push(SK.exit2);
  const pg=new THREE.Group();pg.position.set(SK.x,3.6,-198);SK.grp.add(pg);SK.p2=pg;P(G.circ,SKMAT.add(0x9ad8ff),pg,0,0,0,2.4,3.2,1);P(G.torus,SKMAT.add(0xd0f0ff),pg,0,0,0,2.5,3.3,.4);pg.add(glow(0x9ad8ff,9));
  /* die gefressenen Sterne fliegen zurück an den Himmel */
  SK.free=[];for(let i=0;i<60;i++){const s=glow(i%3?0xfff0b0:0x9ad8ff,R(1.5,3.5));s.position.set(c.x+R(-3,3),R(3,8),c.z+R(-3,3));world.add(s);SK.free.push({s,v:new THREE.Vector3(R(-8,8),R(14,30),R(-8,8)),t:0});}
  flash('#ffffff',.9);sfx('levelup');setTimeout(()=>sfx('wake'),300);toast('Nimmersatt ist besiegt!');
  const first=F.c4===3;dialog(first?[[N4.ni,'Nicht … satt …'],[N.nar,'Nimmersatt platzt wie eine überreife Pflaume. Aus ihm strömen Sterne, hunderte, tausende, und schießen zurück an den Himmel wie Funken aus einem Lagerfeuer.'],
    [N3.mond,'Fennick! Ich seh es von hier! Der ganze Himmel glitzert wieder!'],[N.fen,'Von hier? Wo bist du denn?'],[N3.mond,'Oben. Von hier aus ist alles unten. Geh zu Vega. Sie wird weinen. Sie weint immer, wenn etwas schön ist.']]
    :[[N.nar,'Nimmersatt zerfällt zu Sternenstaub. Irgendwo im Nichts knurrt schon wieder ein Magen.']],()=>{if(first){F.c4=4;toast('Hauptquest aktualisiert: Erzähl Vega von den Sternen');}save();});}
function skFree(dt){if(!SK.free)return;for(let i=SK.free.length-1;i>=0;i--){const f=SK.free[i];f.t+=dt;f.s.position.addScaledVector(f.v,dt);f.v.y+=dt*6;if(f.t>4){world.remove(f.s);SK.free.splice(i,1);}}}
/* ---------- Geschichte ---------- */
{const _tv=talkVega;talkVega=function(){const n=N4.ve;
  if(sfOpen()&&F.c4===0){dialog([...(F.c6>=2?[[n,'Fennick! Hast du ihn gesehen, den Stern aus der Brust des Titanen? Eine einzige Nacht hat er geleuchtet. Dann war er weg. Einfach weg.']]:[]),[n,'Fennick! Gut, dass du kommst. Ich zähle jede Nacht die Sterne. Vorgestern waren es viertausendachthundertzwölf.'],
    [n,'Gestern viertausendsiebenhundertneunzig. Heute fehlen schon wieder elf. Und es sind immer die hellsten.'],[N.fen,'Vielleicht verstecken sie sich nur hinter einer Wolke?'],
    [n,'Elf Sterne hinter einer Wolke? Nein. Da frisst jemand. Der Mond hat es auch gemerkt. Er ist ganz nervös und geht neuerdings zwei Minuten zu früh auf.'],
    [n,'Eremit Frostbart wohnt oben in den Frostzacken, näher am Himmel als jeder andere. Wenn einer gesehen hat, was da oben passiert, dann er.']],
    ()=>{F.c4=1;toast('Neue Hauptquest: Der Sternenfresser');save();});return;}
  if(F.c4===4){dialog([[n,'Viertausendachthundertzwölf. Viertausendachthundertdreizehn … Fennick, es sind sogar mehr als vorher!'],
    [n,'Ein paar ganz kleine neue sind dazugekommen. Ich glaube, Nimmersatt hat Sternenkinder ausgespuckt.'],[N.fen,'Krieg ich einen benannt?'],
    [n,'Den hellsten neuen. Ab heute heißt er Fennicks Funke. Und das hier ist für dich: geschmiedet aus Sternenstaub, den ich vom Dach der Akademie gekehrt habe.']],
    ()=>{F.c4=5;addItem({id:RPG.uid++,slot:'stab',r:4,name:'Stab der heimgekehrten Sterne',st:{dmg:16,krit:20,mp:20,spd:10},lvl:10,val:9000});grant(2000,1000,'Kapitel 7 abgeschlossen: Der Sternenfresser');
      setTimeout(()=>{const E=$('end');E.querySelector('h1').textContent='Der Himmel ist wieder voll';E.querySelector('p').textContent='Vega zählt jede Nacht, und jede Nacht stimmt die Zahl. Der Mond gibt mit Fennicks Funke an, als wäre es sein eigener. Und hoch über den Frostzacken steht die Himmelstreppe noch immer. Irgendwo dahinter knurrt ein Magen. Komm zurück, wann immer du willst.';state='menu';E.hidden=false;},2500);});return;}
  if(F.c4>=1&&F.c4<4&&!(F.st===0||(F.st===1&&F.stN>=4))){dialog(say(n,['Heute Nacht fehlen wieder sieben. Bitte beeil dich.','Frostbart hat ein Fernrohr aus Eiszapfen. Frag nicht, wie das funktioniert.','Wenn du ihn findest, den Fresser: Sterne sind nicht zum Essen da. Sag ihm das.'][F.c4-1]));return;}
  _tv();};}
function c4Obj(){switch(F.c4){case 0:return'Sprich mit Astronomin Vega in der Sternenakademie. Mit den Sternen stimmt etwas nicht.';case 1:return'Frag Eremit Frostbart in den Frostzacken, was mit den Sternen passiert.';
  case 2:{const n=(F.lr||[]).length;return`Schließ die drei Leerrisse (${n}/3): ${RISSE.filter((r,i)=>!F.lr.includes(i)).map(r=>r.ort).join(', ')}.`;}
  case 3:return player.lv<SK_LV?`Werde stark genug für die Himmelstreppe (Stufe ${player.lv}/${SK_LV}).`:'Steig die Himmelstreppe in den Frostzacken hinauf und besiege Nimmersatt.';
  case 4:return'Erzähl Astronomin Vega in der Sternenakademie, dass die Sterne zurück sind.';}return'Der Himmel ist wieder voll.';}
{const _ql=questList;questList=function(){const q=_ql();if(sfOpen())q.splice(1,0,{t:'Der Sternenfresser',tag:'Hauptquest · Kapitel 7',done:F.c4>=5,d:c4Obj()});return q;};}
{const _mf=markFor;markFor=function(id){if(id==='vega'&&sfOpen()&&F.c4===0)return'!';if(id==='frostbart'&&F.c4===1)return'!';if(id==='vega'&&F.c4===4)return'?';return _mf(id);};}
function c4Targets(){const NP=id=>npcs[id]?[npcs[id].g.position.x,npcs[id].g.position.z]:null;switch(F.c4){case 0:return sfOpen()?[NP('vega')]:[];case 1:return[NP('frostbart')];
  case 2:return RISSE.filter((r,i)=>!F.lr.includes(i)).map(r=>[r.x,r.z]);case 3:return[[STAIR.x,STAIR.z]];case 4:return[NP('vega')];}return[];}
{const _qt=questTargets;questTargets=function(){const tq=trackedQ();if(tq&&tq.t==='Der Sternenfresser')return c4Targets().filter(Boolean);const t=_qt();if(!tq)t.push(...c4Targets().filter(Boolean));return t;};}
ANIM.kapitel4=dt=>{lrAnim(dt);skFree(dt);if(state!=='play')return;
  /* Spielstand im Himmelsschlund geladen: sicher an die Treppe stellen */
  if(!SK.on&&player.pos.x>3200&&player.pos.x<4200){skToStair();return;}skTick(dt);lrTick();};
MAP_POI.push(['Himmelstreppe',STAIR.x,STAIR.z,'danger']);
SFX.twinkle=()=>{const f=R(1400,2600);sTone(f,1.2,{v:.014,a:.25,wet:.85,pan:R(-.6,.6)});sTone(f*1.5,1,{v:.008,a:.3,wet:.9,t:.12});};
