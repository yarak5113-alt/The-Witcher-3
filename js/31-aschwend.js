/* Der Fluch der Sonnenfratze — 31-aschwend.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===================== ASCHWEND: DAS VERGLÜHTE DORF (ab Stufe 50) =====================
   Ein ausgebranntes Dorf nördlich der Schlucht, hinter einem Palisadenring und einem Aschenschleier. Erst ab Stufe 50 kommt man hinein.
   Der Graue Fluch: Im Dorf zählt die Ausrüstung beim Schaden nicht (nur Grundschaden, Talente und Können), Gegner treffen mit einem festen
   Anteil deiner Herzen, und ihre Lebenspunkte richten sich nach deinem Grundschaden. Egal, wie stark du draußen bist: Hier bist du wieder klein.
   Glutsteine: rasten heilt, füllt die Glutflaschen (Taste H statt Tränke) und lässt alle Gegner zurückkehren.
   Wer stirbt, verliert die getragene Glutasche an der Todesstelle und wacht am letzten Glutstein auf. Wer sie zurückholt, bekommt sie wieder.
   Gegner: Aschenbürger (taumeln bei Treffern), Aschenritter (lassen sich nicht unterbrechen, Doppelschlag), der Glöckner (Boss).
   Mit Glutasche kauft man bei der Kerzenfrau Glutflaschen und einzigartige Ausrüstung. Modelle aus Blender: aschhaus, kapelle, glutstein, aschtor, a_buerger, a_ritter, gloeckner. */
{const _ff=freshFlags;freshFlags=function(){return Object.assign(_ff(),{agA:0,agM:3,agF:3,agCp:0,agLit:0,agB:0,agP:null,agBuy:{}});};F=freshFlags();}
const AG_LV=50,VC={x:450,z:-1140},VR=56;
const ASH={in:false,ng:false,list:[],boss:null,stones:[],pile:null,wave:[],parts:null,ban:null,was:false,wallT:0,shop:null};
const N7={kf:'Die Kerzenfrau',gl:'Der Glöckner von Aschwend'};
function agW(lx,lz){return[VC.x+lx,VC.z+lz];}
function inAsh(){return !inInt()&&Math.hypot(player.pos.x-VC.x,player.pos.z-VC.z)<VR+1;}
const agPD=()=>Math.max(1,(player.dmg+tal('brand'))*dmgMul());
/* ---------- Bau ---------- */
function agPlace(name,lx,lz,ry,fb,col){const[x,z]=agW(lx,lz),y=Hm(x,z),g=new THREE.Group();g.position.set(x,(isFinite(y)?y:0)-.35,z);g.rotation.y=ry||0;world.add(g);
  let f=null;if(fb)f=fb(g);withMdl(name,m=>{if(!g.parent)return;if(f)f.visible=false;g.add(m.clone(true));});if(col)for(const[a,b,r]of col){const s=Math.sin(ry||0),c=Math.cos(ry||0);props.push({x:x+a*c+b*s,z:z-a*s+b*c,r});}return g;}
function buildAsh(){ASH.stones=[];const X=VC.x,Z=VC.z;k5Clear(X,Z,VR+6);
  /* Aschenboden, folgt dem Gelände */
  {const geo=new THREE.RingGeometry(.01,VR+5,72,40);geo.rotateX(-PI/2);const p=geo.attributes.position;
    for(let i=0;i<p.count;i++){const x=X+p.getX(i),z=Z+p.getZ(i),h=Hm(x,z);p.setY(i,(isFinite(h)?h:0)+.12);p.setX(i,x);p.setZ(i,z);}geo.computeVertexNormals();
    const gm=tex('agGround',128,128,g=>{g.fillStyle='#4a4440';g.fillRect(0,0,128,128);for(let k=0;k<900;k++){const v=40+Math.random()*60|0;g.fillStyle=`rgb(${v+8},${v},${v-4})`;g.fillRect(Math.random()*128,Math.random()*128,2,2);}
      for(let k=0;k<40;k++){g.fillStyle=`rgba(255,${90+Math.random()*60|0},20,${.25+Math.random()*.4})`;g.fillRect(Math.random()*128,Math.random()*128,1,1);}});
    gm.wrapS=gm.wrapT=THREE.RepeatWrapping;gm.repeat.set(16,16);
    const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({map:gm,polygonOffset:true,polygonOffsetFactor:-2}));world.add(m);ASH.ground=m;}
  /* Palisadenring mit Lücke für das Tor (Norden, +z) */
  {const n=300,cy=new THREE.CylinderGeometry(.32,.38,1,6),co=new THREE.ConeGeometry(.34,.9,6),mat=M('agStake',()=>lam({map:T.bark?T.bark(1,2):null,color:0x3a3230,emissive:0x0a0604}));
    const ib=new THREE.InstancedMesh(cy,mat,n),it=new THREE.InstancedMesh(co,mat,n),m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e3=new THREE.Euler(),v=new THREE.Vector3(),s=new THREE.Vector3();let k=0;
    for(let i=0;i<n;i++){const a=i/n*TAU;if(Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))<.11)continue;const r=VR+Math.sin(i*1.7)*.3,x=X+Math.sin(a)*r,z=Z+Math.cos(a)*r,g=Hm(x,z),h=4.5+Math.sin(i*2.3)*1.2+(i%7===0?-2.2:0);
      e3.set(Math.sin(i*3.1)*.06,0,Math.cos(i*2.7)*.06);q.setFromEuler(e3);v.set(x,g+h/2-.5,z);s.set(1,h,1);m4.compose(v,q,s);ib.setMatrixAt(k,m4);v.set(x,g+h-.5+.45,z);s.set(1,1,1);m4.compose(v,q,s);it.setMatrixAt(k,m4);k++;}
    ib.count=it.count=k;world.add(ib,it);
    for(let i=0;i<120;i++){const a=i/120*TAU;if(Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))<.12)continue;props.push({x:X+Math.sin(a)*VR,z:Z+Math.cos(a)*VR,r:1.8});}}
  agPlace('aschtor',0,VR,0,g=>P(G.box,stM(),g,0,4.5,0,11,9,2.4),[[-4.2,0,1.6],[4.2,0,1.6]]);
  /* Aschenschleier im Tor */
  {const[x,z]=agW(0,VR-1.2),y=Hm(x,z);const c=document.createElement('canvas');c.width=64;c.height=128;const t=new THREE.CanvasTexture(c);ASH.vC=c;ASH.vT=t;
    const m=new THREE.Mesh(new THREE.PlaneGeometry(7,7.6),new THREE.MeshBasicMaterial({map:t,transparent:true,opacity:.85,depthWrite:false,side:THREE.DoubleSide,color:0xb8aca0}));m.position.set(x,y+3.6,z);world.add(m);ASH.veil=m;}
  /* Häuser und Kapelle */
  for(const[lx,lz,ry]of[[-14,38,PI/2],[14,36,-PI/2],[-16,20,PI/2],[17,19,-PI/2],[-15,3,PI/2],[18,1,-PI/2],[-31,27,PI*.6],[31,30,-PI*.55],[-33,-5,PI*.4],[32,-17,-PI*.4],[-26,-27,PI*.2],[24,-34,-PI*.15],[-40,12,PI/2],[40,10,-PI/2]])
    agPlace('aschhaus',lx,lz,ry,g=>P(G.box,stM(),g,0,1.8,0,8,3.6,6),[[-2.4,-.8,2.6],[2.4,-.8,2.6],[0,1.2,2.4]]);
  agPlace('kapelle',0,-40,0,g=>P(G.box,stM(),g,0,5,0,11,10,14),[[-3,4,4],[3,4,4],[-3,-2,4],[3,-2,4],[0,-6,4],[0,-9.5,3.6],[-2.4,-11.5,1.8],[2.4,-11.5,1.8]]);
  /* Glutsteine */
  for(const[k,lx,lz]of[[0,6,44],[1,-7,10]]){const[x,z]=agW(lx,lz),g=agPlace('glutstein',lx,lz,0,g=>P(G.cone,M('agGs',()=>lam({color:0x5a5450,emissive:0x2a0a00})),g,0,.8,0,.8,1.6,.8),[[0,0,.9]]);
    g.position.y+=.35;const gl=glow(0xff7020,4);gl.position.y=1.2;g.add(gl);const l=new THREE.PointLight(0xff7a30,1.1,18,2);l.position.y=1.6;g.add(l);
    const st={k,x,z,g,gl,l};ASH.stones.push(st);inter.push({x,z,r:2.6,label:'Am Glutstein rasten',fn:()=>agRest(st)});}
  /* die Kerzenfrau */
  {const[x,z]=agW(-5,47),o=new THREE.Group();const y=Hm(x,z);o.position.set(x,(isFinite(y)?y:0),z);o.rotation.y=PI*.8;world.add(o);
    const fb=P(G.cone,M('agKf',()=>lam({color:0x5a5048})),o,0,1,0,.5,2,.5);withMdl('npc_oma',m=>{if(!o.parent)return;fb.visible=false;const c=m.clone(true);c.traverse(q=>{if(q.isMesh&&q.material&&!Array.isArray(q.material)){q.material=q.material.clone();if(q.material.color)q.material.color.multiplyScalar(.55).lerp(new THREE.Color(0x8a8480),.35);}});o.add(c);});
    for(let k=0;k<6;k++){const a=k/6*TAU,c=P(G.cyl,M('agWax',()=>lam({color:0xe8dcc0,emissive:0x2a2010})),o,Math.sin(a)*1.1,.2,Math.cos(a)*1.1,.06,.4,.06);const f=glow(0xffa040,.6);f.position.set(Math.sin(a)*1.1,.48,Math.cos(a)*1.1);o.add(f);}
    npc('kerzenfrau',N7.kf,o,()=>talkKerzenfrau(),3);}
  /* Gras und Blumen im Dorf entfernen */
  ASH.ng=true;}
{const _ba=buildAll;buildAll=function(...a){ASH.ng=false;const r=_ba(...a);buildAsh();grassC={x:1e9,z:1e9};return r;};}
{const _cb=cityBlocked;cityBlocked=function(x,z){if(ASH.ng&&Math.hypot(x-VC.x,z-VC.z)<VR+4)return true;return _cb(x,z);};}
MAP_POI.push(['Aschwend (ab Stufe 50)',VC.x,VC.z,'danger']);
/* Stimmung: grauer Himmel, Nebel, fallende Asche */
{const _rt=regionTarget;regionTarget=function(){const d=Math.hypot(player.pos.x-VC.x,player.pos.z-VC.z);if(!inInt()&&d<VR+30){tgt.top.set('#1a1614');tgt.mid.set('#4a403a');tgt.bot.set('#8a7464');tgt.sc.set('#ff8a40');tgt.fog.set('#4a423c');tgt.sp=0;tgt.st=0;tgt.storm=0;tgt.fn=8;tgt.ff=d<VR?95:150;
  if(curReg!=='Aschwend'){curReg='Aschwend';$('region').textContent=curReg;}return;}_rt();};}
function agParts(dt){if(!ASH.parts){const n=500,g=new THREE.BufferGeometry(),a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=R(-30,30);a[i*3+1]=R(0,25);a[i*3+2]=R(-30,30);}g.setAttribute('position',new THREE.BufferAttribute(a,3));
    ASH.parts=new THREE.Points(g,new THREE.PointsMaterial({color:0xb0a8a0,size:.18,transparent:true,opacity:.8,depthWrite:false}));ASH.parts.frustumCulled=false;scene.add(ASH.parts);}
  const on=Math.hypot(player.pos.x-VC.x,player.pos.z-VC.z)<VR+20&&!inInt();ASH.parts.visible=on;if(!on)return;ASH.parts.position.set(player.pos.x,player.pos.y-4,player.pos.z);
  const p=ASH.parts.geometry.attributes.position;for(let i=0;i<p.count;i++){let y=p.getY(i)-dt*(1+(i%5)*.3);if(y<0)y+=25;p.setY(i,y);p.setX(i,p.getX(i)+Math.sin(time*.7+i)*dt*.5);}p.needsUpdate=true;}
function agVeil(dt){if(!ASH.vC)return;ASH.wallT+=dt;if(ASH.wallT<.08)return;ASH.wallT=0;const g=ASH.vC.getContext('2d');g.clearRect(0,0,64,128);
  for(let k=0;k<70;k++){const x=Math.random()*64,y=(Math.random()*128+time*30)%128,v=120+Math.random()*80|0;g.fillStyle=`rgba(${v},${v-8},${v-16},${.15+Math.random()*.35})`;g.fillRect(x,y,2+Math.random()*4,6+Math.random()*14);}ASH.vT.needsUpdate=true;}
/* Zutritt erst ab Stufe 50: der Schleier und der Ring lassen niemanden durch */
function agGate(){const d=Math.hypot(player.pos.x-VC.x,player.pos.z-VC.z);if(player.lv>=AG_LV||d>VR+.5||inInt())return;
  const k=(VR+1)/(d||1);player.pos.x=VC.x+(player.pos.x-VC.x)*k;player.pos.z=VC.z+(player.pos.z-VC.z)*k;if(riding)toggleBroom();
  if(time-(ASH.gT||-9)>4){ASH.gT=time;toast(`Der Aschenschleier stößt dich zurück. Aschwend: ab Stufe ${AG_LV} (du bist Stufe ${player.lv})`);sfx('zap');}}
/* ---------- Große Schriftzüge ---------- */
function agBanner(t,sub,col,dur=3.2){let b=$('agBan');if(!b){b=document.createElement('div');b.id='agBan';b.style.cssText='position:fixed;left:0;right:0;top:38%;text-align:center;pointer-events:none;z-index:60;opacity:0;transition:opacity .8s';document.body.appendChild(b);}
  b.innerHTML=`<div style="font:700 64px/1.1 Georgia,serif;letter-spacing:.18em;color:${col};text-shadow:0 0 18px #000,0 0 4px #000">${t}</div>${sub?`<div style="font:18px Georgia,serif;color:#d8ccc0;margin-top:8px;text-shadow:0 0 8px #000">${sub}</div>`:''}`;
  b.style.background='linear-gradient(transparent,rgba(0,0,0,.65) 30%,rgba(0,0,0,.65) 70%,transparent)';b.style.padding='26px 0';requestAnimationFrame(()=>b.style.opacity=1);clearTimeout(ASH.banT);ASH.banT=setTimeout(()=>b.style.opacity=0,dur*1000);}
/* ---------- Der Graue Fluch ---------- */
{const _rd=rollDmg;rollDmg=function(e,pos,mult){if(inAsh()){const td=totalDmg();mult=(mult===undefined?1:mult)*Math.min(1,(player.dmg+tal('brand'))/Math.max(1,td));}return _rd(e,pos,mult);};}
function agHurt(frac){hurt(Math.max(1,Math.ceil(player.maxHp*frac)));}
/* Tod im Dorf: kein Brunnen von Butterbühl, sondern der letzte Glutstein */
{const _h=hurt;hurt=function(n){if(!inAsh()||state!=='play'){_h(n);return;}player.hp+=1e5;_h(n);player.hp-=1e5;updHUD();if(player.hp<=0)agDeath();};}
function agDeath(){state='cine';$('prompt').hidden=true;sfx('roar');flash('#000',.9);const lost=F.agP;
  if(F.agA>0)F.agP={x:player.pos.x,z:player.pos.z,n:F.agA};else F.agP=null;F.agA=0;agPileMk();
  agBanner('VERGLÜHT',lost&&lost.n?`${lost.n} Glutasche sind verweht.`:F.agP?'Deine Glutasche liegt, wo du gefallen bist.':'',' #b0201a'.trim(),3);
  setTimeout(()=>{const st=ASH.stones[F.agCp]||ASH.stones[0];player.hp=player.maxHp;RPG.mp=maxMp();F.agF=F.agM;
    if(st){player.pos.set(st.x+1.8,Hm(st.x+1.8,st.z+1.8)+.3,st.z+1.8);}player.vy=0;player.check.copy(player.pos);shots.forEach(s=>world.remove(s.m));shots=[];
    agRespawn(false);state='play';updHUD();save();flash('#2a1408',.7);toast('Du erwachst am Glutstein');},3000);}
function agPileMk(){if(ASH.pile){world.remove(ASH.pile.g);const i=pickups.indexOf(ASH.pile);if(i>=0)pickups.splice(i,1);ASH.pile=null;}const P_=F.agP;if(!P_)return;
  const g=new THREE.Group(),y=Hm(P_.x,P_.z);g.position.set(P_.x,(isFinite(y)?y:0)+.9,P_.z);world.add(g);g.add(glow(0x40ff90,3));P(G.oct,basic(0x8affc0),g,0,0,0,.25);P(G.cyl,SKMAT.add(0x40ff90),g,0,6,0,.15,12,.15);
  ASH.pile={g,kind:'ashpile'};pickups.push(ASH.pile);}
PICK.ashpile=()=>{if(!F.agP)return;F.agA+=F.agP.n;feed(`+${F.agP.n} Glutasche zurückgeholt`,'#8affc0');flash('#40ff90',.3);sfx('chime');F.agP=null;ASH.pile=null;updHUD();save();};
/* Glutflaschen statt Tränke */
{const _p=potion;potion=function(){if(!inAsh()){_p();return;}if(state!=='play')return;if(F.agF<=0){toast('Keine Glutflaschen mehr. Raste an einem Glutstein.');return;}if(player.hp>=player.maxHp){toast('Du bist schon gesund');return;}
  F.agF--;player.hp=Math.min(player.maxHp,player.hp+Math.ceil(player.maxHp*.45));flash('#ff8a30',.3);sfx('chime');burst(hero.position.clone().setY(hero.position.y+1.5),0xff8a30);feed(`Glutflasche (${F.agF}/${F.agM} übrig)`,'#ff8a30');updHUD();save();};}
/* ---------- Glutsteine ---------- */
function agRest(st){if(state!=='play')return;const first=!(F.agLit&(1<<st.k));F.agLit|=1<<st.k;F.agCp=st.k;player.hp=player.maxHp;RPG.mp=maxMp();F.agF=F.agM;
  for(let k=0;k<6;k++)burst(new THREE.Vector3(st.x+R(-1,1),Hm(st.x,st.z)+R(.5,2),st.z+R(-1,1)),k%2?0xff7020:0xffd060);sfx('wake');flash('#ff7020',.3);
  if(first)agBanner('GLUTSTEIN ENTZÜNDET','Hier wachst du auf, wenn du fällst.','#ffb060');else toast('Du rastest am Glutstein. Die Asche regt sich wieder.');
  agRespawn(true);updHUD();save();}
/* ---------- Gegner ---------- */
const AGE={
  b:{m:'a_buerger',n:'Aschenbürger',hp:8,sp:3.4,rng:2.1,wind:.55,frac:.24,rec:.9,stag:1,ash:140,xp:900,r:.8,hy:1.3,h:2.2},
  r:{m:'a_ritter',n:'Aschenritter',hp:22,sp:2.7,rng:3.3,wind:.95,frac:.42,rec:1.2,stag:0,ash:520,xp:2600,r:1.1,hy:1.9,h:3.4,combo:1}};
const AG_B=[[2,32],[-4,29],[10,26],[-10,22],[0,15],[12,9],[-12,6],[5,4],[-21,30],[23,23],[-24,14],[25,-6]],AG_R=[[0,22],[-12,-4],[12,-8]];
function agEnemy(t,lx,lz){const D=AGE[t],[x,z]=agW(lx,lz);const e=mdlEnemy(D.m,x,z,{kind:'agE',name:D.n,hp:Math.round(D.hp*agPD()),r:D.r,hitY:D.hy,speed:D.sp,dmg:1,xp:D.xp,gold:30,ai:agAI,fbH:D.h,fbW:.8,lootTier:9,D,home:{x,z},st:'idle',t:0,aggroT:0});
  e.g.rotation.y=PI;withMdl(D.m,()=>{e.armN=e.g.getObjectByName('arm');});e.onDie=()=>{F.agA+=D.ash;feed(`+${D.ash} Glutasche`,'#ffb060');updHUD();};e.hp0=e.hp;return e;}
function agAI(e,dt,d){const D=e.D,p=e.g.position,pp=player.pos;e.t+=dt;e.kb=null;if(d>120){e.g.visible=false;return;}e.g.visible=true;
  if(e.hp<e.hp0){e.hp0=e.hp;e.aggro=1;if(D.stag&&(e.st==='wind'||e.st==='chase')){e.st='stag';e.t=0;}}
  const arm=e.armN,swing=k=>{if(arm)arm.rotation.x=k;};
  if(e.st==='idle'){p.y=Hm(p.x,p.z)+Math.sin(time*1.3+p.x)*.03;if(d<(D.stag?15:19)||e.aggro){e.st='chase';e.aggro=1;sfx('growl');}return;}
  if(d>45&&e.st!=='ret'){e.st='ret';}
  if(e.st==='ret'){stepTo(e,e.home.x,e.home.z,D.sp,dt,.5);faceTo(e,e.home.x,e.home.z);if(Math.hypot(p.x-e.home.x,p.z-e.home.z)<1){e.st='idle';e.aggro=0;e.hp=e.max;e.hp0=e.hp;}return;}
  if(e.st==='stag'){swing(.3);p.y=Hm(p.x,p.z);if(e.t>.45){e.st='chase';e.t=0;}return;}
  if(e.st==='chase'){faceTo(e,pp.x,pp.z);stepTo(e,pp.x,pp.z,D.sp,dt,D.rng*.8);p.y+=Math.abs(Math.sin(time*7+p.x))*.08;swing(Math.sin(time*5)*.2);
    if(d<D.rng+.3&&e.t>.4){e.st='wind';e.t=0;e.cmb=0;}return;}
  if(e.st==='wind'){const w=e.cmb?D.wind*.5:D.wind;const k=Math.min(1,e.t/w);swing(-2.3*k);const a=Math.atan2(pp.x-p.x,pp.z-p.z);let da=a-e.g.rotation.y;da=Math.atan2(Math.sin(da),Math.cos(da));e.g.rotation.y+=da*Math.min(1,dt*2.5);
    if(e.t>w){e.st='hit';e.t=0;const fx=Math.sin(e.g.rotation.y),fz=Math.cos(e.g.rotation.y);p.x+=fx*.8;p.z+=fz*.8;constrain(p);p.y=Hm(p.x,p.z);
      const dx=pp.x-p.x,dz=pp.z-p.z,dd=Math.hypot(dx,dz);sfx('swing');if(dd<D.rng+.5&&(dx*fx+dz*fz)/(dd||1)>.25&&Math.abs(pp.y-p.y)<2.2)agHurt(e.cmb?D.frac*.75:D.frac);}return;}
  if(e.st==='hit'){swing(Math.min(1.1,-2.3+e.t*18));if(e.t>.25){if(D.combo&&!e.cmb&&Math.random()<.45&&d<D.rng+1.5){e.st='wind';e.t=0;e.cmb=1;}else{e.st='rec';e.t=0;}}return;}
  if(e.st==='rec'){swing(1.1-e.t);if(e.t>D.rec){e.st='chase';e.t=0;}}}
/* ---------- Der Glöckner ---------- */
function agBossE(){const[x,z]=agW(0,-26);const e=mdlEnemy('gloeckner',x,z,{kind:'agBoss',name:N7.gl,hp:Math.round(150*agPD()),r:2.6,hitY:3.5,speed:2.4,dmg:1,xp:60000,gold:900,ai:glAI,fbH:7,fbW:3,elite:1,lootTier:9,st:'sleep',t:0,cd:2,home:{x,z},aggroT:0});
  e.g.rotation.y=0;withMdl('gloeckner',()=>{e.armN=e.g.getObjectByName('arm');});e.onDie=()=>glVictory(e);return e;}
function glWave(e){const g=new THREE.Mesh(new THREE.RingGeometry(.9,1,48),M('agWave',()=>new THREE.MeshBasicMaterial({color:0xffa050,transparent:true,opacity:.8,side:THREE.DoubleSide,depthWrite:false})));g.rotation.x=-PI/2;
  const p=e.g.position;g.position.set(p.x,p.y+.4,p.z);world.add(g);ASH.wave.push({g,r:1,x:p.x,z:p.z,y:p.y,hit:false});}
function agWaves(dt){for(let i=ASH.wave.length-1;i>=0;i--){const w=ASH.wave[i];w.r+=dt*10;w.g.scale.set(w.r,w.r,1);w.g.material.opacity=Math.max(0,.85-w.r/34);
  const d=Math.hypot(player.pos.x-w.x,player.pos.z-w.z);if(!w.hit&&Math.abs(d-w.r)<.9&&player.pos.y-Hm(player.pos.x,player.pos.z)<.7){w.hit=true;agHurt(.33);}
  if(w.r>32){world.remove(w.g);ASH.wave.splice(i,1);}}}
function glAI(e,dt,d){const p=e.g.position,pp=player.pos,arm=e.armN;e.t+=dt;e.kb=null;p.y=Hm(p.x,p.z);
  if(e.st==='sleep'){if(arm)arm.rotation.x=.15;if(d<17||e.hp<e.max){e.st='wake';e.t=0;sfx('roar');CB.shake=Math.max(CB.shake,.5);showBoss(e);
      dialog(F.agBs?[[N7.gl,'Wieder … du …']]:[[N.nar,'Vor der Kapelle richtet sich ein Buckel auf. Kerzen flackern darauf. Eine Glocke, so groß wie ein Fass, schleift an einer Kette über den Boden.'],[N7.gl,'Die Glocke … hat geläutet … als das Dorf brannte. Niemand … hat sie gehört.'],[N7.gl,'Jetzt hört man sie. Bis ans Ende der Welt.']],()=>{F.agBs=1;});}return;}
  if(activeBoss!==e&&d<60)showBoss(e);
  if(e.st==='wake'){if(e.t>1.5){e.st='walk';e.t=0;e.cd=1.2;}return;}
  if(d>60){stepTo(e,e.home.x,e.home.z,3,dt,.5);faceTo(e,e.home.x,e.home.z);if(Math.hypot(p.x-e.home.x,p.z-e.home.z)<1){e.st='sleep';e.hp=e.max;if(activeBoss===e){activeBoss=null;$('boss').hidden=true;}}return;}
  const ph=e.hp>e.max*.5?1:2;if(ph!==e.ph2){if(e.ph2){toast('Der Glöckner läutet Sturm!');flash('#ff7020',.4);sfx('roar');for(const[lx,lz]of[[-8,-14],[8,-14]]){const s=agEnemy('b',lx,lz);s.aggro=1;s.st='chase';s.noRespawn=1;s.summon=1;ASH.list.push(s);burst(s.g.position.clone().setY(s.g.position.y+1),0xff7020);}}e.ph2=ph;}
  const sp=ph===2?1.25:1;
  if(e.st==='walk'){faceTo(e,pp.x,pp.z);stepTo(e,pp.x,pp.z,e.speed*sp,dt,3.5);if(arm)arm.rotation.x=Math.sin(time*2)*.25;e.cd-=dt;
    if(e.cd<=0){const r=Math.random();e.t=0;if(d<6&&r<.45){e.st='spin';}else if(r<.75){e.st='slam';const fx=Math.sin(e.g.rotation.y),fz=Math.cos(e.g.rotation.y);e.sx=p.x+fx*4.5;e.sz=p.z+fz*4.5;k5Mark(e.sx,e.sz,4.6,1.15/sp,{dmg:Math.ceil(player.maxHp*.55),col:0xff7020});}
      else{e.st='toll';}}return;}
  if(e.st==='slam'){const w=1.15/sp;if(arm)arm.rotation.x=e.t<w?-2.6*Math.min(1,e.t/(w*.8)):Math.min(.6,-2.6+(e.t-w)*25);if(e.t>w+.9){e.st='walk';e.cd=(ph===2?1.1:1.8)+R(0,.6);}return;}
  if(e.st==='spin'){const w=.85/sp;if(e.t<w){if(arm)arm.rotation.x=-1.4;e.g.rotation.y-=dt*1.5;if(!e.spT){e.spT=1;toast('Rundschwung! Roll weg!');}}
    else if(e.t<w+.7){e.g.rotation.y+=dt*12;if(!e.spH&&e.t>w+.15){e.spH=1;if(d<7.2)agHurt(.45);sfx('swing');}}else{e.spH=0;e.st='walk';e.cd=1.4;}return;}
  if(e.st==='toll'){const w=1.3/sp;if(arm)arm.rotation.x=-1.2-Math.sin(e.t*9)*.6;if(e.t>w&&!e.tl){e.tl=1;glWave(e);sfx('boom');CB.shake=Math.max(CB.shake,.5);if(ph===2)setTimeout(()=>{if(e.hp>0&&ASH.in)glWave(e);},700);if(!e.tT){e.tT=1;toast('Die Glockenwelle! Spring oder roll hindurch!');}}
    if(e.t>w+1){e.tl=0;e.st='walk';e.cd=1.5;}}}
function glVictory(e){F.agB=(F.agB|0)+1;F.agA+=8000;feed('+8000 Glutasche','#ffb060');agBanner('DER GLÖCKNER SCHWEIGT','Die Glocke von Aschwend ist still.','#ffd080',4);sfx('levelup');
  const c=e.g.position;if(F.agB===1){dropItem({id:RPG.uid++,slot:'stab',r:4,name:'Glockenschläger',st:{dmg:52,krit:12,hp:6,spd:-4},lvl:12,val:20000},c.x,c.z);dropItem({id:RPG.uid++,slot:'robe',r:4,name:'Kutte des Glöckners',st:{def:30,hp:14,regen:40},lvl:12,val:18000},c.x+2,c.z);}
  for(let i=0;i<2;i++)dropItem(makeItem(9,Math.max(3,rollRar(.6))),c.x+R(-3,3),c.z+R(-3,3));ASH.boss=null;updHUD();save();}
/* Alle Gegner (neu) aufstellen; der Glöckner bleibt nach dem ersten Sieg still */
function agRespawn(all){for(const e of ASH.list)if(e.hp>0){e.hp=0;world.remove(e.g);}ASH.list=[];for(const w of ASH.wave)world.remove(w.g);ASH.wave=[];
  if(activeBoss&&(activeBoss.kind==='agBoss')){activeBoss=null;$('boss').hidden=true;}
  for(const[x,z]of AG_B)ASH.list.push(agEnemy('b',x,z));for(const[x,z]of AG_R)ASH.list.push(agEnemy('r',x,z));
  if(!F.agB){ASH.boss=agBossE();ASH.list.push(ASH.boss);}}
function agClear(){for(const e of ASH.list)if(e.hp>0){e.hp=0;world.remove(e.g);}ASH.list=[];ASH.boss=null;for(const w of ASH.wave)world.remove(w.g);ASH.wave=[];if(activeBoss&&/^ag/.test(activeBoss.kind||'')){activeBoss=null;$('boss').hidden=true;}}
/* ---------- Die Kerzenfrau ---------- */
const AG_SHOP=[
  {id:'fl',n:'Glutflasche',d:()=>`Eine Glutflasche mehr (jetzt ${F.agM}, höchstens 6).`,p:()=>[2000,4000,8000][F.agM-3]||0,ok:()=>F.agM<6,buy:()=>{F.agM++;F.agF++;}},
  {id:'herz',n:'Glutherz',d:()=>'Amulett, das noch warm ist. +10 Herzen, +20 Schaden, +15 % Krit.',p:()=>9000,ok:()=>!F.agBuy.herz,buy:()=>{F.agBuy.herz=1;addItem({id:RPG.uid++,slot:'amu',r:4,name:'Glutherz',st:{hp:10,dmg:20,krit:15},lvl:12,val:9000});}},
  {id:'klinge',n:'Aschenklinge',d:()=>'Eine Klinge aus gepresster Asche. +45 Schaden, +20 % Krit.',p:()=>15000,ok:()=>!F.agBuy.klinge,buy:()=>{F.agBuy.klinge=1;addItem({id:RPG.uid++,slot:'stab',r:4,name:'Aschenklinge',st:{dmg:45,krit:20,spd:6},lvl:12,val:15000});}},
  {id:'kutte',n:'Graue Kutte',d:()=>'Sie riecht nach Rauch. +12 Herzen, +28 Blocken.',p:()=>12000,ok:()=>!F.agBuy.kutte,buy:()=>{F.agBuy.kutte=1;addItem({id:RPG.uid++,slot:'robe',r:4,name:'Graue Kutte',st:{hp:12,def:28,regen:30},lvl:12,val:12000});}},
  {id:'gold',n:'Asche gegen Gold',d:()=>'1000 Glutasche gegen 1500 Gold.',p:()=>1000,ok:()=>true,buy:()=>{player.gold+=1500;feed('+1500 Gold','#ffc83d');}}];
function talkKerzenfrau(){dialog(F.agKf?say(N7.kf,['Die Asche erinnert sich an jeden, der hier gefallen ist. Auch an dich.','Kerzen? Nein. Die sind für die, die nicht wiederkommen.','Du lebst noch. Wie ungewöhnlich.'][Math.random()*3|0])
  :[[N7.kf,'Oh. Ein Lebendiger. Du hast Glück, dass ich nicht mehr sehe, sonst hätte ich mich erschrocken.'],[N7.kf,'Aschwend ist verbrannt, aber nicht tot. Die Leute laufen noch herum. Sie wissen nur nicht mehr, warum.'],
    [N7.kf,'Hier drin hilft dir deine schöne Rüstung nicht. Der Graue Fluch frisst allen Glanz. Nur, was du kannst, zählt: ausweichen, warten, zuschlagen.'],
    [N7.kf,'Bring mir Glutasche, dann tausche ich. Und rast an den Glutsteinen. Die Toten stehen dann wieder auf, aber das tun sie sowieso.']],()=>{F.agKf=1;agShop();});}
function agShop(){state='menu';$('shopP').querySelector('h2').textContent='Die Kerzenfrau';$('shopX').textContent='Geh mit der Asche';agShopR();$('shopP').hidden=false;}
function agShopR(){$('shopL').innerHTML=`<p style="margin:0 0 6px">Deine Glutasche: <b style="color:#ffb060">${F.agA}</b></p>`+AG_SHOP.map(s=>`<div class="shop"><div><b>${s.n}</b><p>${s.d()}</p></div><button class="btn" data-id="${s.id}" ${!s.ok()||F.agA<s.p()?'disabled':''}>${s.ok()?s.p()+' Asche':'Verkauft'}</button></div>`).join('');
  $('shopL').querySelectorAll('button').forEach(b=>b.onclick=()=>{const s=AG_SHOP.find(x=>x.id===b.dataset.id);if(F.agA>=s.p()&&s.ok()){F.agA-=s.p();s.buy();sfx('chime');updHUD();save();agShopR();}});}
/* Glutasche im HUD, solange man im Dorf ist */
{const _u=updHUD;updHUD=function(){_u();if(!F)return;let el=$('agHud');if(!el){el=document.createElement('div');el.id='agHud';el.style.cssText='position:fixed;right:16px;bottom:96px;font:600 15px Georgia,serif;color:#ffb060;text-shadow:0 0 6px #000;z-index:20;text-align:right;pointer-events:none';document.body.appendChild(el);}
  const on=state!=='title'&&(ASH.in||F.agA>0&&Math.hypot(player.pos.x-VC.x,player.pos.z-VC.z)<VR+40);el.hidden=!on;if(on)el.innerHTML=`🔥 ${F.agA} Glutasche<br><span style="color:#ff8a30">⚗ ${F.agF}/${F.agM} Glutflaschen</span>`;};}
/* ---------- Ablauf ---------- */
ANIM.aschwend=dt=>{agVeil(dt);agParts(dt);if(state!=='play')return;agGate();agWaves(dt);
  const now=inAsh();if(now!==ASH.in){ASH.in=now;if(now){if(!ASH.list.length)agRespawn(true);agPileMk();
      agBanner('ASCHWEND','Der Graue Fluch legt sich auf deine Ausrüstung. Hier zählt nur, was du kannst.','#d8ccc0',4);sfx('rumble');
      if(!F.agIn){F.agIn=1;setTimeout(()=>{if(ASH.in&&state==='play')dialog([[N.fen,'Mein Schwert … fühlt sich an wie ein Stock. Und meine Rüstung wie Pappe.'],[N.fen,'Na gut. Dann eben langsam. Ausweichen. Warten. Zuschlagen.']]);},2500);}}
    else{agClear();}updHUD();}
  if(ASH.in&&ASH.stones)for(const s of ASH.stones){s.gl.scale.setScalar(3.6+Math.sin(time*6+s.k)*.5);s.l.intensity=1+Math.sin(time*9+s.k*2)*.25;}
  if(ASH.veil)ASH.veil.visible=player.lv<AG_LV||Math.hypot(player.pos.x-VC.x,player.pos.z-VC.z)>VR-6;};
/* ---------- Auffindbar machen: Questbuch-Eintrag mit Ziel auf Karte und Kompass (ab Stufe 40) ---------- */
function agObj(){if(!F.agIn)return player.lv<AG_LV?`Nördlich der Schlucht, hinter der Lichtbrücke und weiter nach Osten, liegt ein verglühtes Dorf. Der Schleier lässt dich ab Stufe ${AG_LV} hinein (du bist Stufe ${player.lv}).`:'Nördlich der Schlucht, hinter der Lichtbrücke und weiter nach Osten, liegt ein verglühtes Dorf. Folge dem Kompass.';
  return F.agB?'Der Glöckner schweigt. Die Kerzenfrau tauscht noch immer Glutasche.':'Kämpf dich durch Aschwend und bring den Glöckner vor der Kapelle zum Schweigen.';}
{const _ql=questList;questList=function(){const q=_ql();if(player.lv>=40||F.agIn)q.push({t:'Das verglühte Dorf',tag:'Nebenquest · Aschwend (ab Stufe 50)',done:!!F.agB,d:agObj()});return q;};}
{const _qt=questTargets;questTargets=function(){const tq=trackedQ(),t=F.agB||(player.lv<40&&!F.agIn)?[]:[[VC.x,VC.z+VR+6]];if(tq&&tq.t==='Das verglühte Dorf')return F.agIn?[[VC.x,VC.z]]:t;const r=_qt();if(!tq&&!F.agIn)r.push(...t);return r;};}
/* weitere Orte auf der Karte: die Lichtung des Laubriesen und die Lager am Wegesrand (erst nach dem Weltaufbau bekannt) */
MAP_POI.push(['Lichtung des Laubriesen',LBP.x,LBP.z,'danger']);
{const _ba=buildAll;buildAll=function(...a){for(let i=MAP_POI.length-1;i>=0;i--)if(MAP_POI[i][3]==='camp')MAP_POI.splice(i,1);const r=_ba(...a);
  if(typeof LV!=='undefined'&&LV.camps)for(const c of LV.camps)MAP_POI.push([c.name,c.x,c.z,'camp']);return r;};}
