/* Der Fluch der Sonnenfratze — 52-leviathan.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Kapitel 5: Der Leviathan =====
   Nach dem Bergtitan (ab Stufe 48, Kapitel 7): Im Krötensee bei Krötenhafen ist eine Seeschlange aufgetaucht, so lang wie ein Dorf. Sie frisst Boote.
   F.lev: 0 offen (nach F.pk>=6: nach Krötenhafen) · 1 drei Leuchtfeuer am Ufer entzünden (F.levF.a/b/c, jedes lockt Ertrunkene an)
          · 2 der Leviathan steigt auf: vom Steg aufs Floß · 3 besiegt, zurück zu Hafenmeisterin Gesine · 4 fertig, danach öffnet der Wachberg sein Auge (Kapitel 6).
   Kampf auf einem Floß mitten im echten Krötensee (seit v4.6, vorher ein eigener Raum), der Kopf taucht rundherum auf. Biss quer übers Floß, Flutwelle, Wasserstrahl,
   Abtauchen (der Schatten jagt dich, dann bricht er von unten durch), Fangarme am Floßrand, im letzten Drittel Trümmerregen.
   Modelle: leviathan (Kopf mit Hals und Kiefer „jaw“), lev_arm (Fangarm), lev_bogen (Körperbogen). */
function levOpen(){return(F.c6|0)>=2||(F.lev|0)>0;}/* v4.2: Kapitel 7, nach dem Bergtitan */
const LEV_LV=48,N10={ge:'Hafenmeisterin Gesine',lev:'Der Leviathan'};
CHAP.splice(CHAP.indexOf('Das Auge im Berg'),0,'Der Leviathan');
{const _ff=freshFlags;freshFlags=function(){return Object.assign(_ff(),{lev:0,levF:{}});};}
Object.assign(NPC_MDL,{gesine:'npc_frau'});
/* v4.2: Der Wachberg öffnet sich wieder direkt nach dem Pakt (Kapitel 5), der Leviathan kommt nach dem Titan (Kapitel 7). */
bergOpen=function(){return(F.pk|0)>=6||(F.c5|0)>0||(F.c4|0)>=5||(F.lev|0)>=4;};
const levD=f=>Math.max(1,Math.ceil(player.maxHp*f))/(1+player.lv*.035);
const LEV={e:null,arms:[],coils:[],waves:[],beam:null,shadow:null,won:0,adds:[],spot:null};
const levF=()=>F.levF||(F.levF={});
const LK=LAKES[1];
function levShore(a,off){return{x:LK[0]+Math.sin(a)*(LK[2]+off),z:LK[1]+Math.cos(a)*(LK[2]+off)};}
const LEVB=[Object.assign({id:'a',n:'Leuchtfeuer am Schilf'},levShore(3.6,9)),Object.assign({id:'b',n:'Leuchtfeuer an der Klippe'},levShore(5.4,9)),Object.assign({id:'c',n:'Leuchtfeuer am Nordufer'},levShore(.35,9))];
function levDock(){const s=levShore(1.63,6);return{x:s.x,z:s.z,sx:s.x+6};}
/* ---------- Kapitel-Fluss ---------- */
function levObj(){switch(F.lev|0){case 0:return player.lv<LEV_LV?`Werde stark genug für Krötenhafen (Stufe ${player.lv}/${LEV_LV}).`:'In Krötenhafen am Krötensee frisst etwas Boote. Sprich mit Hafenmeisterin Gesine.';
  case 1:{const f=levF();return`Entzünde die drei Leuchtfeuer am Krötensee: ${LEVB.map(b=>(f[b.id]?'✓ ':'○ ')+b.n.replace('Leuchtfeuer ','')).join(', ')}.`;}
  case 2:return'Der Leviathan ist aufgetaucht! Auf dem Krötensee liegt ein Floß. Wate hinüber und steig auf.';case 3:return'Erzähl Hafenmeisterin Gesine vom Sieg.';}return'Der Krötensee ist still. Und im Südwesten hat der Wachberg ein Auge geöffnet.';}
{const _ql=questList;questList=function(){const q=_ql();if(levOpen())q.splice(0,0,{t:'Der Leviathan',tag:'Hauptquest · Kapitel 7',done:(F.lev|0)>=4,d:levObj()});return q;};}
{const _qt=questTargets;questTargets=function(){const tq=trackedQ();if(tq&&tq.t==='Der Leviathan'){const c=F.lev|0;
    if(c===0||c===3)return npcs.gesine?[[npcs.gesine.g.position.x,npcs.gesine.g.position.z]]:[];if(c===1)return LEVB.filter(b=>!levF()[b.id]).map(b=>[b.x,b.z]);if(c===2)return[[LEVA.x,LEVA.z]];return[];}return _qt();};}
{const _mf=markFor;markFor=function(id){if(id==='gesine'&&levOpen()&&(((F.lev|0)===0&&player.lv>=LEV_LV)||(F.lev|0)===3))return'!';return _mf(id);};}
function talkGesine(){const n=N10.ge,c=F.lev|0;
  if(!levOpen()){dialog(say(n,'Krötenhafen! Fisch, Frösche, Fiete. Mehr gibt es hier nicht. Zum Glück.'));return;}
  if(!c){if(player.lv<LEV_LV){dialog([[n,'Du bist der, der den Titan schlafen gelegt hat? Dann weißt du, wie sich Angst anfühlt. Hier ist es gerade genauso.'],[n,`Da draußen im See ist etwas, so lang wie ein Dorf. Komm mit Stufe ${LEV_LV} wieder, sonst bist du nur ein Happen.`]]);return;}
    dialog([[n,'Fennick? Der Titanenbezwinger? Den Göttern sei Dank. Oder den Kröten. Hauptsache, du bist da.'],[N.fen,'Was ist passiert?'],
      [n,'Seit der Titan hinter dem Berg gewütet hat, ist der Krötensee unruhig. Vorgestern ist ein Kopf aufgetaucht, so groß wie ein Haus. Mit Zähnen wie Zaunpfähle.'],
      [n,'Der Leviathan. Meine Großmutter hat von ihm erzählt: Er schläft unter dem See, seit der Wachberg schläft. Wenn einer aufwacht, wacht auch der andere auf.'],
      [n,'Er frisst Boote. Drei schon. Fietes Lieblingsboot auch, und Fiete redet seitdem nur noch mit seinen Fischen.'],
      [n,'Am Ufer stehen drei alte Leuchtfeuer. Brennen alle drei, kommt der Leviathan an die Oberfläche. Dann kann man ihn stellen. Aber die Ertrunkenen hüten die Feuer.'],
      [N.fen,'Ertrunkene. Natürlich.']],()=>{F.lev=1;F.levF=F.levF||{};toast('Kapitel 7: Der Leviathan');if(typeof agBanner==='function')agBanner('KAPITEL 7','Der Leviathan','#5af0e8',3.5);levBuild();save();});return;}
  if(c===1||c===2){dialog(say(n,levObj()));return;}
  if(c===3){dialog([[n,'Er ist weg? Wirklich weg? Fiete! FIETE! Komm raus, der Leviathan ist weg!'],[N.nar,'Aus einer Hütte kommt ein alter Fischer, sieht auf den stillen See und fängt an zu weinen. Dann zu lachen. Dann beides.'],
      [n,'Nimm das. Eine Schuppe von ihm, sie lag heute Morgen am Steg. Sie glänzt, als hätte sie den ganzen See getrunken.'],
      [n,'Aber Fennick … als er unterging, hat im Südwesten der Boden gezittert. Die Wichtel in der Schenke „Zum Gezinkten Ass“ sagen, der Wachberg hat ein Auge aufgemacht.'],
      [N.fen,'Ein Berg. Mit einem Auge. Natürlich.']],()=>{F.lev=4;const it=makeItem(11,4,'amu');it.name='Leviathanschuppe';it.st.def=(it.st.def||0)+6;addItem(it);
        grant(Math.round(xpNeed(player.lv)*1.4),4000,'Kapitel 7 abgeschlossen: Der Leviathan');if(typeof agBanner==='function')agBanner('KAPITEL 7 GESCHAFFT','Der Leviathan','#5af0e8',3.5);
        setTimeout(()=>{if(typeof questBanner==='function')questBanner('Neue Hauptquest · Kapitel 8','Der Sternenfresser');toast('Neue Hauptquest: Der Sternenfresser. Astronomin Vega an der Sternenakademie zählt die Sterne, und es werden weniger.');},4000);save();});return;}
  dialog(say(n,'Der See ist still. Fiete fischt wieder. Alles gut.'));}
/* ---------- Welt: Gesine, Leuchtfeuer, Steg ---------- */
function levNpc(){const dk=levDock();const v=namedVillager(dk.sx+12,dk.z+12,190,1.2);npc('gesine',N10.ge,v,()=>talkGesine());}
function levBuild(){for(const o of LEV.world||[])world.remove(o);LEV.world=[];const dk=levDock();
  if(!levOpen())return;
  for(const b of LEVB){const y=H(b.x,b.z),gy=isFinite(y)?y:0,g=new THREE.Group();g.position.set(b.x,gy,b.z);world.add(g);LEV.world.push(g);
    P(G.cyl,stM(),g,0,1.5,0,1.1,3,1.1);P(G.cyl,stM(),g,0,3.2,0,1.4,.4,1.4);const lit=!!levF()[b.id];
    const f=glow(lit?0xffb040:0x3a4a5a,lit?6:2);f.position.y=4.2;g.add(f);b.g=g;b.f=f;
    if((F.lev|0)>=1&&!lit)inter.push({x:b.x,z:b.z,r:3.2,label:'Leuchtfeuer entzünden',fn:()=>levLight(b)});}
  LEV.raft=null;LEV.dockG=null;if((F.lev|0)>=2)levRaftBuild();}
{const _ba=buildAll;buildAll=function(...a){Object.assign(LEV,{on:0,e:null,arms:[],waves:[],beam:null,shadow:null,coils:[],won:0});const r=_ba(...a);try{LEV.world=[];levNpc();levBuild();}catch(e){console.error(e);}return r;};}
function levLight(b){if(levF()[b.id]||LEV.adds.some(e=>e.hp>0))return;LEV.spot=b;const n=3+Object.keys(levF()).length;
  for(let k=0;k<n;k++){const a=k/n*TAU,x=b.x+Math.sin(a)*8,z=b.z+Math.cos(a)*8;const e=skelE(x,z,{name:'Ertrunkener',hp:Math.round(Math.max(600,totalDmg()*dmgMul()*7)),xp:Math.round(xpNeed(player.lv)*.04),gold:80,noRespawn:1,aggro:1,aggroT:1e9});
    if(typeof rpgEnemy==='function')try{rpgEnemy(e);}catch(_){}e.hp=e.max=Math.round(Math.max(600,totalDmg()*dmgMul()*7));LEV.adds.push(e);burst(new THREE.Vector3(x,1,z),0x5af0e8);}
  toast('Ertrunkene steigen aus dem Schilf!');sfx('roar');}
ANIM.levWelt=dt=>{if(LEV.spot&&LEV.adds.length&&LEV.adds.every(e=>e.hp<=0)){const b=LEV.spot;LEV.spot=null;LEV.adds=[];levF()[b.id]=1;if(b.f){b.f.material.color.setHex(0xffb040);b.f.scale.setScalar(6);}
    sfx('chime');burst(new THREE.Vector3(b.x,4,b.z),0xffb040);toast(`${b.n} brennt!`);
    if(LEVB.every(o=>levF()[o.id])&&(F.lev|0)===1){F.lev=2;CB.shake=Math.max(CB.shake,1);sfx('roar');setTimeout(()=>{toast('Der See kocht! Gesine hat ein Floß in die Seemitte gezogen. Wate hinüber und steig auf.');levBuild();},1500);}save();}
  if(LEV.dockG)LEV.dockG.rotation.y+=dt;};
/* ---------- Kampf auf dem echten Krötensee ----------
   v4.6: Früher führte der Steg in einen eigenen Raum mit endlosem Meer. Jetzt liegt das Floß mitten im Krötensee.
   Man watet hinüber und steigt auf, dann taucht der Leviathan auf. Während des Kampfes hält das Floß dich fest, danach watet man einfach zurück ans Ufer.
   Der Wasserspiegel liegt bei LEV_WY, die Floßoberfläche bei LEV_RY. Der Kopf kreist im Abstand LEV_C um die Floßmitte. */
const LEV_R=13,LEV_C=24,LEV_WY=-1.1,LEV_RY=-.7,LEVA={x:LK[0],z:LK[1]};
function levRaftBuild(){const g=new THREE.Group();g.position.set(LEVA.x,LEV_RY,LEVA.z);world.add(g);LEV.world.push(g);LEV.raft=g;
  const wood=M('levRaft',()=>lam({map:T.bark?T.bark(1,1):null,color:0x8a6040}));P(G.cyl,wood,g,0,-.3,0,LEV_R,.6,LEV_R);
  for(let k=0;k<14;k++){const a=k/14*TAU;P(G.cyl,wdM(),g,Math.sin(a)*(LEV_R-.4),.9,Math.cos(a)*(LEV_R-.4),.18,1.8,.18);}
  for(let k=0;k<6;k++){const a=k/6*TAU+.3;P(G.box,wdM(),g,Math.sin(a)*LEV_R*.55,.2,Math.cos(a)*LEV_R*.55,1.2,.4,1.2);}
  P(G.cyl,wdM(),g,0,6,0,.35,12,.35);P(G.plane,M('levSail',()=>lam({color:0xe8e0c8,side:THREE.DoubleSide})),g,.4,7,0,.05,6,5).rotation.y=PI/2;props.push({x:LEVA.x,z:LEVA.z,r:.8});
  if((F.lev|0)===2){const rg=P(G.torus,M('levRing',()=>basic(0x5af0e8)),g,0,.15,0,2.6,2.6,.5);rg.rotation.x=PI/2;const gl=glow(0x5af0e8,8);gl.position.y=1;g.add(gl);LEV.dockG=rg;}}
/* Auf dem Floß stehen können, im Kampf nicht herunterfallen */
{const _h=Hm;Hm=function(x,z){const h=_h(x,z);if(LEV.raft&&Math.abs(x-LEVA.x)<LEV_R&&Math.abs(z-LEVA.z)<LEV_R&&Math.hypot(x-LEVA.x,z-LEVA.z)<LEV_R-.2)return isFinite(h)?Math.max(h,LEV_RY):LEV_RY;return h;};}
{const _c=constrain;constrain=function(p){_c(p);if(LEV.on&&p===player.pos){const dx=p.x-LEVA.x,dz=p.z-LEVA.z,d=Math.hypot(dx,dz),m=LEV_R-1.2;if(d>m&&d<LEV_R+6){p.x=LEVA.x+dx/d*m;p.z=LEVA.z+dz/d*m;}}};}/* weiter weg = Teleport (Tod, Besen): nicht zurückziehen, der Kampf bricht ab */
function levOnRaft(){return Math.hypot(player.pos.x-LEVA.x,player.pos.z-LEVA.z)<LEV_R-1.5&&Math.abs(player.pos.y-LEV_RY)<.6;}
function levStart(){if(LEV.on||LEV.e||(F.lev|0)!==2)return;LEV.on=1;LEV.won=0;if(LEV.dockG){LEV.dockG.visible=false;}
  for(let k=0;k<3;k++){const h=new THREE.Group();h.position.set(LEVA.x,LEV_WY,LEVA.z);world.add(h);LEV.coils.push({h,a:k/3*TAU,sp:.15+k*.05,ph:k});
    withMdl('lev_bogen',()=>{const o=mdlClone('lev_bogen');if(!o||!h.parent)return;o.scale.setScalar(1.4);o.position.set(0,-2,0);h.add(o);});}
  CB.shake=Math.max(CB.shake,.8);sfx('rumble');dialog([[N10.ge,'(vom Ufer) Halt dich fest, Fennick! Er kommt!']],()=>setTimeout(levSpawn,900));}
function levSpawn(){if(LEV.e||!LEV.on)return;const R_=LEVA;const pd=Math.max(1,totalDmg()*dmgMul());LEV.won=0;LEV.ang=PI;
  const e=mdlEnemy('leviathan',R_.x,R_.z-LEV_C,{kind:'lev',name:N10.lev,hp:Math.max(22000,Math.round(pd*380)),r:4,hitY:13,speed:0,dmg:2,xp:Math.round(xpNeed(player.lv)*1.3),gold:5000,ai:levAI,elite:1,noRespawn:1,aggro:1,aggroT:1e9,fbH:16,fbW:4});
  e.noDyn=1;e.cd=3;e.st='up';e.t=0;e.combo=0;e.hitsT=[];e.gcd=8;e.ph=1;e.y0=LEV_WY-18;e.g.position.y=LEV_WY-18;LEV.e=e;
  withMdl('leviathan',()=>{const c=e.g.children.filter(o=>o.type==='Group'||o.type==='Object3D').pop();if(!c)return;const bb=new THREE.Box3().setFromObject(c),sz=bb.getSize(new THREE.Vector3());c.scale.multiplyScalar(17/Math.max(.01,sz.y));e.jaw=c.getObjectByName('jaw');});
  const aura=glow(0x5af0e8,14);aura.position.y=13;e.g.add(aura);showBoss(e);sfx('roar');CB.shake=Math.max(CB.shake,1);
  dialog([[N.nar,'Das Wasser wölbt sich. Dann bricht es auf, und ein Kopf steigt heraus, so hoch wie der Mast. Zwei gelbe Augen. Barteln, die wie Seile peitschen.'],[N10.lev,'GRRROOOOOOOHHHH.'],[N.fen,'Ich nehme an, verhandeln ist keine Option.']]);}
function levPlace(e,a){const R_=LEVA;e.g.position.x=R_.x+Math.sin(a)*LEV_C;e.g.position.z=R_.z+Math.cos(a)*LEV_C;LEV.ang=a;}
function levAI(e,dt){const R_=LEVA,p=e.g.position,pp=player.pos;e.t+=dt;e.cd-=dt;e.gcd-=dt;
  const ph=e.hp>e.max*.66?1:e.hp>e.max*.33?2:3;if(ph!==e.ph){e.ph=ph;flash('#5af0e8',.5);sfx('roar');CB.shake=Math.max(CB.shake,1);toast(ph===2?'Fangarme greifen nach dem Floß!':'Der Leviathan tobt! Trümmer regnen herab.');}
  e.g.rotation.y=Math.atan2(pp.x-p.x,pp.z-p.z);if(e.jaw)e.jaw.rotation.x=e.st==='lunge'||e.st==='roar'?.5:Math.max(0,Math.sin(time*2))*.12;
  if(e.st==='up'){p.y+=(LEV_WY-p.y)*Math.min(1,dt*1.6);e.shield=p.y<LEV_WY-4;if(e.t>1.6){e.st='idle';e.t=0;e.shield=false;}return;}
  if(e.st==='down'){p.y+=(LEV_WY-20-p.y)*Math.min(1,dt*2);e.shield=true;if(e.t>1.2){e.st='under';e.t=0;LEV.shadow=levShadow();}return;}
  if(e.st==='under'){const S=LEV.shadow;if(S){const dx=pp.x-S.m.position.x,dz=pp.z-S.m.position.z,d=Math.hypot(dx,dz)||1;if(e.t<2.6){S.m.position.x+=dx/d*Math.min(d,9*dt);S.m.position.z+=dz/d*Math.min(d,9*dt);}
      else if(!S.mk){S.mk=1;if(typeof dyMark==='function')dyMark(S.m.position.x,LEV_RY,S.m.position.z,4.2,1);toast('Er kommt von unten! Weg da!');}
      if(e.t>3.6){const x=S.m.position.x,z=S.m.position.z;world.remove(S.m);LEV.shadow=null;burst(new THREE.Vector3(x,LEV_RY+2,z),0x5af0e8);sfx('boom');CB.shake=Math.max(CB.shake,1.2);
        if(Math.hypot(pp.x-x,pp.z-z)<4.4&&state==='play'){hurt(levD(.2));if(typeof dyKnock==='function')dyKnock(x,z,22);}
        const a=Math.atan2(x-R_.x,z-R_.z);levPlace(e,a);p.y=LEV_WY-6;e.st='tired';e.t=0;e.shield=false;toast('Der Leviathan hängt erschöpft am Floßrand. Jetzt!');}}return;}
  if(e.st==='tired'){p.y+=(LEV_WY-5-p.y)*Math.min(1,dt*3);e.g.rotation.x=.25;if(e.t>3.4){e.g.rotation.x=0;e.st='idle';e.t=0;}return;}
  if(e.st==='lunge'){const k=Math.min(1,e.t/.5),a=LEV.ang,R0=LEV_C,R1=6,r=k<.5?R0-(R0-R1)*k*2:R1+(R0-R1)*(k-.5)*2;e.g.position.x=R_.x+Math.sin(a)*r;e.g.position.z=R_.z+Math.cos(a)*r;
    if(!e.lh&&k>.35&&k<.65&&Math.hypot(pp.x-p.x,pp.z-p.z)<5&&state==='play'){e.lh=1;hurt(levD(.17));}if(k>=1){e.st='idle';e.t=0;levPlace(e,a);}return;}
  /* Schuppenpanzer gegen Dauerfeuer */
  e.hitsT=e.hitsT.filter(t=>time-t<2.5);if(e.st!=='guard'&&e.hitsT.length>=6&&e.gcd<=0){e.st='guard';e.t=0;e.shield=true;e.hitsT=[];toast('Schuppenpanzer! Gleich kommt eine Welle!');}
  if(e.st==='guard'){if(e.t>2.2){e.st='idle';e.shield=false;e.gcd=10;levWave(e,.15);}return;}
  p.y+=(LEV_WY+Math.sin(time*1.2)*.6-p.y)*Math.min(1,dt*2);
  /* langsam ums Floß kreisen */
  LEV.ang+=dt*(ph===3?.22:.14);levPlace(e,LEV.ang);
  if(e.cd<=0){e.combo++;if(e.combo%4===0){e.st='tired';e.t=0;e.cd=4.2;toast('Der Leviathan schnappt nach Luft und senkt den Kopf aufs Floß. Jetzt!');return;}
    const pool=ph===1?['biss','welle','strahl','biss']:ph===2?['biss','tauchen','arme','strahl','welle']:['tauchen','regen','biss','arme','strahl','regen'];
    let a=pick(pool);if(a==='arme'&&LEV.arms.filter(o=>o.hp>0).length>=3)a='biss';if(a==='strahl'&&LEV.beam)a='welle';e.cd=ph===3?2.3:2.9;levAttack(e,a);}}
function levShadow(){const R_=LEVA,m=new THREE.Mesh(new THREE.CircleGeometry(4,32),new THREE.MeshBasicMaterial({color:0x02101a,transparent:true,opacity:.6,depthWrite:false}));m.rotation.x=-PI/2;
  const a=R(0,TAU);m.position.set(R_.x+Math.sin(a)*LEV_R*.6,LEV_RY+.06,R_.z+Math.cos(a)*LEV_R*.6);world.add(m);return{m};}
function levWave(e,f){const p=e.g.position,R_=LEVA,m=new THREE.Mesh(new THREE.RingGeometry(.9,1,64),new THREE.MeshBasicMaterial({color:0x7af0ff,transparent:true,opacity:.85,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));
  m.rotation.x=-PI/2;m.position.set(p.x,LEV_RY+.25,p.z);world.add(m);LEV.waves.push({m,t:0,x:p.x,z:p.z,hit:0,f});sfx('boom');if(!LEV.wT){LEV.wT=1;toast('Flutwelle! Spring drüber!');}}
function levAttack(e,a){const R_=LEVA,p=e.g.position,pp=player.pos;
  if(a==='biss'){LEV.ang=Math.atan2(pp.x-R_.x,pp.z-R_.z);levPlace(e,LEV.ang);for(let k=1;k<=5;k++){const r=LEV_C-k*3.6;if(typeof dyMark==='function')dyMark(R_.x+Math.sin(LEV.ang)*r,LEV_RY,R_.z+Math.cos(LEV.ang)*r,2.8,.9);}
    e.st='roar';setTimeout(()=>{if(LEV.e===e&&e.hp>0&&e.st==='roar'){e.st='lunge';e.t=0;e.lh=0;sfx('roar');}},900);if(!LEV.bT){LEV.bT=1;toast('Er holt aus zum Biss! Weich zur Seite aus.');}}
  else if(a==='welle')levWave(e,.14);
  else if(a==='strahl'){const s=Math.random()<.5?1:-1,dx=pp.x-p.x,dz=pp.z-p.z,l=Math.hypot(dx,dz)||1,px=-dz/l,pz=dx/l;
    const m=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,1,10,1,true),new THREE.MeshBasicMaterial({color:0x9af0ff,transparent:true,opacity:.8,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));m.visible=false;world.add(m);
    LEV.beam={t:0,m,a:new THREE.Vector3(pp.x-px*s*18,LEV_RY,pp.z-pz*s*18),b:new THREE.Vector3(pp.x+px*s*18,LEV_RY,pp.z+pz*s*18),hit:0};sfx('zap');if(!LEV.sT){LEV.sT=1;toast('Wasserstrahl! Spring drüber oder roll durch.');}}
  else if(a==='tauchen'){e.st='down';e.t=0;sfx('rumble');toast('Der Leviathan taucht ab …');}
  else if(a==='arme'){const pd=Math.max(1,totalDmg()*dmgMul());for(let k=0;k<2;k++){const an=Math.atan2(pp.x-R_.x,pp.z-R_.z)+(k?1:-1)*R(.6,1.2),x=R_.x+Math.sin(an)*(LEV_R+1.5),z=R_.z+Math.cos(an)*(LEV_R+1.5);
      const o=mdlEnemy('lev_arm',x,z,{kind:'levArm',name:'Fangarm',hp:Math.round(Math.max(1500,pd*9)),r:1.6,hitY:3,dmg:2,xp:30,gold:20,noRespawn:1,aggro:1,aggroT:1e9,fbH:7,fbW:1.4,ai:levArmAI});
      o.noDyn=1;o.cd=R(1,2);withMdl('lev_arm',()=>{const c=o.g.children.filter(q=>q.type==='Group'||q.type==='Object3D').pop();if(c)c.scale.setScalar(1.2);});LEV.arms.push(o);burst(new THREE.Vector3(x,LEV_WY+2,z),0x5af0e8);}sfx('roar');}
  else if(a==='regen'){for(let k=0;k<10;k++){const an=R(0,TAU),r=R(0,LEV_R-2),x=k<2?pp.x:R_.x+Math.sin(an)*r,z=k<2?pp.z:R_.z+Math.cos(an)*r;if(typeof dyMark==='function')dyMark(x,LEV_RY,z,2.4,1+k*.08);
      setTimeout(()=>{if(LEV.e!==e)return;burst(new THREE.Vector3(x,LEV_RY+1,z),0x8a6040);sfx('boom');if(Math.hypot(player.pos.x-x,player.pos.z-z)<2.6&&state==='play')hurt(levD(.11));},1000+k*80);}toast('Trümmerregen!');}}
function levArmAI(o,dt){const pp=player.pos,q=o.g.position;o.t=(o.t||0)+dt;o.cd-=dt;q.y=LEV_WY+.6+Math.sin(o.t*2)*.4;const a=Math.atan2(pp.x-q.x,pp.z-q.z);o.g.rotation.y=a;o.g.rotation.x=o.sw>0?.9:Math.sin(o.t*1.5)*.15;
  if(o.sw>0){o.sw-=dt;return;}if(o.cd<=0){o.cd=3.2;const x=q.x+Math.sin(a)*5,z=q.z+Math.cos(a)*5;if(typeof dyMark==='function')dyMark(x,LEV_RY,z,3.6,.9);
    setTimeout(()=>{if(o.hp<=0)return;o.sw=.6;burst(new THREE.Vector3(x,LEV_RY+.6,z),0x5af0e8);sfx('boom');if(Math.hypot(player.pos.x-x,player.pos.z-z)<3.8&&state==='play')hurt(levD(.11));},900);}}
{const _oh=onHit;onHit=function(e,v,crit){const r=_oh.apply(this,arguments);if(e&&e===LEV.e)e.hitsT.push(time);return r;};}
{const _sp=spellHit;spellHit=function(e,d,pos){if(e&&e===LEV.e&&e.shield){burst((pos||e.g.position).clone(),0x5af0e8);return;}_sp(e,d,pos);};}
ANIM.leviathan=dt=>{
  /* Aufs Floß gestiegen: Kampf beginnt. Weit weg (Tod, Reise): Kampf abbrechen, das Floß wartet. */
  if(!LEV.on&&(F.lev|0)===2&&LEV.raft&&state==='play'&&levOnRaft())levStart();
  if(LEV.on&&!LEV.won&&Math.hypot(player.pos.x-LEVA.x,player.pos.z-LEVA.z)>LEV_R+6){levClear();toast('Der Leviathan taucht ab. Das Floß wartet auf dich.');}
  for(const c of LEV.coils){c.a+=dt*c.sp;const r=LEV_C+5;c.h.position.set(LEVA.x+Math.sin(c.a)*r,LEV_WY+Math.sin(time*.8+c.ph)*1.2-.6,LEVA.z+Math.cos(c.a)*r);c.h.rotation.y=c.a+PI/2;}
  if(LEV.raft){LEV.raft.rotation.z=LEV.on?Math.sin(time*.7)*.012:0;if(LEV.dockG&&LEV.dockG.visible)LEV.dockG.rotation.z+=dt;}
  for(let i=LEV.waves.length-1;i>=0;i--){const w=LEV.waves[i];w.t+=dt;const r=.5+w.t*12;w.m.scale.set(r,r,1);w.m.material.opacity=Math.max(0,.85-w.t*.22);
    const d=Math.hypot(player.pos.x-w.x,player.pos.z-w.z);if(!w.hit&&Math.abs(d-r)<1.1&&player.pos.y<LEV_RY+1.1&&state==='play'){w.hit=1;hurt(levD(w.f));}if(r>60||!LEV.e){world.remove(w.m);LEV.waves.splice(i,1);}}
  const B=LEV.beam;if(B){B.t+=dt;const e=LEV.e;if(!e||!LEV.on){world.remove(B.m);LEV.beam=null;}else if(B.t>1){const k=Math.min(1,(B.t-1)/1.5),q=_tv.lerpVectors(B.a,B.b,k),ep=e.g.position.clone().setY(e.g.position.y+15),dir=q.clone().sub(ep),L=dir.length();
      B.m.visible=true;B.m.position.copy(ep).addScaledVector(dir,.5);B.m.scale.set(1,L,1);B.m.quaternion.setFromUnitVectors(_UPV,dir.normalize());if(Math.random()<.7)burst(q.clone().setY(LEV_RY+.6),0x9af0ff);
      if(!B.hit&&Math.hypot(player.pos.x-q.x,player.pos.z-q.z)<2.2&&player.pos.y<LEV_RY+1.3&&state==='play'){B.hit=1;hurt(levD(.18));}if(k>=1){world.remove(B.m);LEV.beam=null;}}}
  const e=LEV.e;if(e&&e.hp<=0&&!LEV.won){LEV.won=1;levWin();}};
function levClear(){if(LEV.e&&LEV.e.hp>0){LEV.e.hp=0;world.remove(LEV.e.g);}for(const o of LEV.arms)if(o.hp>0){o.hp=0;world.remove(o.g);}LEV.arms=[];for(const w of LEV.waves)world.remove(w.m);LEV.waves=[];
  if(LEV.beam){world.remove(LEV.beam.m);LEV.beam=null;}if(LEV.shadow){world.remove(LEV.shadow.m);LEV.shadow=null;}LEV.e=null;LEV.won=0;if(activeBoss&&activeBoss.kind==='lev'){activeBoss=null;$('boss').hidden=true;}
  for(const c of LEV.coils)world.remove(c.h);LEV.coils=[];LEV.on=0;if(LEV.dockG)LEV.dockG.visible=(F.lev|0)===2;}
function levWin(){for(const o of LEV.arms)if(o.hp>0){o.hp=0;world.remove(o.g);}LEV.arms=[];if(LEV.shadow){world.remove(LEV.shadow.m);LEV.shadow=null;}flash('#ffffff',1);sfx('levelup');CB.slow=.25;CB.slowT=1.2;F.lev=3;save();
  setTimeout(()=>{LEV.e=null;LEV.won=0;if(activeBoss&&activeBoss.kind==='lev'){activeBoss=null;$('boss').hidden=true;}
    dialog([[N.nar,'Der Leviathan bäumt sich ein letztes Mal auf. Dann sinkt er, langsam, wie ein Baum, der fällt. Das Wasser schließt sich über ihm, und der See wird still.'],[N.fen,'Ruh dich aus, Großer. Du hast lange genug geschlafen. Äh, nein. Andersrum.']],
      ()=>{addItem(makeItem(11,4));for(const c of LEV.coils)world.remove(c.h);LEV.coils=[];LEV.on=0;toast('Der See ist still. Wate zurück ans Ufer zu Hafenmeisterin Gesine.');save();});},1500);}
MAP_POI.push(['Krötensee (Kapitel 7)',LK[0],LK[1],'danger']);
