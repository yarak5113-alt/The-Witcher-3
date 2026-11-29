/* Der Fluch der Sonnenfratze — 56-goetterwelt.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Kapitel 10: Die Götterwelt (offene Welt) =====
   Zwei echte offene Gebiete mit eigenem Gelände weit außerhalb der Karte (x ≈ 14000):
   · Die Unterwelt (z < 0): ein riesiger Trichter. Unten die grauen Asphodeloswiesen, in der Mitte die Insel des Hades, rundherum der Styx.
     An der Trichterwand windet sich der Schlund als Felspfad spiralförmig bis zum Rand hinauf. Oben wartet das Licht der Oberwelt.
   · Der Olymp (z > 0): Olivenhaine, die Bucht des Poseidon und der Berg, um den sich der Götterpfad zweimal bis zum Gipfel windet.
   Geschichte (F.ol): 1 Zeus richtet auf dem Gipfel über Fennick · 2 in die Unterwelt verbannt (Obolen F.olOb, Fähre F.olFe, Kerberos F.olKe,
   Hades, Seelenfeuer im Schlund F.owLit) · 3 aus der Unterwelt geklettert (Poseidon öffnet die Flutwand, Ares den Schildwall) · 4 Zeus besiegt.
   Höhen kommen aus einem vorberechneten 2,5-m-Raster je Gebiet; H() liest es ab x > 13000. constrain() hält Spieler und Gegner im Gebiet,
   lässt niemanden Steilwände hinauf, nicht ins tiefe Wasser und nicht über den Styx. Eigene Karte, Minikarte, Himmel, Licht und Rücksetzpunkte.
   Die Götterkämpfe selbst bleiben in ihren Arenen (48-olymp); die Tore dazu stehen jetzt in der offenen Welt. */
const OWX=14000;
const OW={reg:null,nav:false,B:{},cs:{},amb:[],adds:[],lp:new WeakMap(),ferry:null,pend:0,t:0,boss:null,side:'out',h:{},campT:0,kdeco:null};
const OWD={
  uw:{id:'uw',cx:OWX,cz:-1000,S:1000,N:401,C:{R0:200,BW:60,turns:1.5,Ht:60,th0:-PI/2,sg:1},mc:[0,0]},
  ol:{id:'ol',cx:OWX,cz:1000,S:1000,N:401,C:{R0:300,BW:80,turns:2,Ht:80,th0:0,sg:-1},mc:[0,-80]}};
Object.assign(NPC_MDL,{hermes_c:'npc_hermes',hermes_s:'npc_hermes',zeus_ow:'gott_zeus',ares_ow:'gott_ares',poseidon_ow:'gott_poseidon',hades_ow:'gott_hades'});
{const _ff=freshFlags;freshFlags=function(){return Object.assign(_ff(),{olOb:0,olObC:{},olFe:0,olKe:0,olEl:0,olHc:0,owLit:{},owCp:{},owR:null});};}
/* ---------- Gelände ---------- */
function owNz(x,z){return Math.sin(x*.031+Math.cos(z*.027)*1.3)*Math.cos(z*.029-.7)+.5*Math.sin(x*.071-z*.053)+.25*Math.sin(x*.17+z*.13);}
/* Spiralpfad: q zählt die Windungen. Innerhalb einer Windung ist der Pfad quer flach, am Rand steigt eine Felswand zur nächsten Windung. */
function owSpiral(r,th,C){let tn=((th-C.th0)/TAU)%1;if(tn<0)tn+=1;const q=C.sg*(r-C.R0)/C.BW-tn,n=Math.floor(q);if(n<0)return null;const f=q-n,T=n+tn;
  if(T>=C.turns)return{h:C.turns*C.Ht,T:C.turns,f,e:0,top:1};const Tn=Math.min(T+1,C.turns),e=smooth(.78,1,f);return{h:T*C.Ht+e*(Tn-T)*C.Ht,T,f,e};}
function owSp(id,T,f){const D=OWD[id],C=D.C,th=C.th0+(((T%1)+1)%1)*TAU,r=C.R0+C.sg*C.BW*(T+(f===undefined?.4:f));return[D.mc[0]+Math.sin(th)*r,D.mc[1]+Math.cos(th)*r];}
function owFnUW(lx,lz){const C=OWD.uw.C,r=Math.hypot(lx,lz),sp=owSpiral(r,Math.atan2(lx,lz),C),nz=owNz(lx,lz);let h;
  if(!sp){h=.8+.9*nz+.5*Math.sin(lx*.05)*Math.cos(lz*.043);const isl=1-smooth(84,95,r),moat=smooth(88,99,r)*(1-smooth(117,126,r));h=h*(1-isl)+isl*(3.6+.6*nz);h-=moat*(5.5+h);}
  else h=sp.h+(sp.e>.02?sp.e*(1-sp.e)*24*nz:.35*nz);
  const e=Math.max(Math.abs(lx),Math.abs(lz))-455;if(e>0)h=Math.max(h,C.turns*C.Ht+e*4);return h;}
function owFnOL(lx,lz){const D=OWD.ol,C=D.C,mx=lx-D.mc[0],mz=lz-D.mc[1],r=Math.hypot(mx,mz),sp=owSpiral(r,Math.atan2(mx,mz),C),nz=owNz(lx,lz);
  if(sp){let h=sp.h+(sp.e>.02?sp.e*(1-sp.e)*28*nz:.3*nz);if(sp.top)h+=.6*Math.max(0,1-r/60);return h;}
  let h=2.6+2.4*nz+1.6*Math.sin(lx*.012+1)*Math.cos(lz*.01);h*=.3+.7*smooth(C.R0+4,C.R0+70,r);
  const sx=lx+28*Math.sin(lz*.013),sea=smooth(305,395,sx);h=h*(1-sea)-7.5*sea;
  const e=Math.max(Math.abs(lx),Math.abs(lz))-430;if(e>0&&!(lx>300&&sea>.4))h+=e*.9+4*Math.max(0,nz)*Math.min(1,e/20);return h;}
function owGrid(D){if(D.g)return D;const N=D.N,a=new Float32Array(N*N),cs=D.S/(N-1),x0=-D.S/2,fn=D.id==='uw'?owFnUW:owFnOL;
  for(let j=0;j<N;j++)for(let i=0;i<N;i++)a[j*N+i]=fn(x0+i*cs,x0+j*cs);D.g=a;D.cs=cs;D.x0=x0;return D;}
function owH(X,Z){const D=Z<0?OWD.uw:OWD.ol;if(!D.g)owGrid(D);const N=D.N,fx=(X-D.cx-D.x0)/D.cs,fz=(Z-D.cz-D.x0)/D.cs;
  if(!(fx>=0&&fz>=0&&fx<N-1&&fz<N-1))return 200;const i=fx|0,j=fz|0,u=fx-i,v=fz-j,a=D.g,k=j*N+i;return(a[k]*(1-u)+a[k+1]*u)*(1-v)+(a[k+N]*(1-u)+a[k+N+1]*u)*v;}
{const _H=H;H=function(X,Z){return X>13000?owH(X,Z):_H(X,Z);};}
function owSlope(lx,lz,id){const D=OWD[id],x=D.cx+lx,z=D.cz+lz;return Math.hypot(owH(x+2,z)-owH(x-2,z),owH(x,z+2)-owH(x,z-2))/4;}
const owW=(id,p)=>[OWD[id].cx+p[0],OWD[id].cz+p[1]];
/* ---------- Bewegung: Gebietsgrenze, Hindernisse, Steilwände, tiefes Wasser, Styx ---------- */
function owConstrain(p){const D=p.z<0?OWD.uw:OWD.ol,hs=D.S/2-8;p.x=Math.max(D.cx-hs,Math.min(D.cx+hs,p.x));p.z=Math.max(D.cz-hs,Math.min(D.cz+hs,p.z));
  pgEnsure();for(let it=0;it<2;it++){const near=PG.get(Math.floor(p.x/PGC)*4096+Math.floor(p.z/PGC));if(near)for(const o of near){const dx=p.x-o.x,dz=p.z-o.z;if(Math.abs(dx)>o.r+1||Math.abs(dz)>o.r+1)continue;
    const d=Math.hypot(dx,dz);if(d<o.r+.6&&d>0){p.x=o.x+dx/d*(o.r+.6);p.z=o.z+dz/d*(o.r+.6);}}}
  const L=OW.lp.get(p);
  if(D.id==='uw'&&!OW.ferry){const lx=p.x-D.cx,lz=p.z-D.cz,r=Math.hypot(lx,lz)||1;if(r>92&&r<124){const pr=L?Math.hypot(L.x-D.cx,L.z-D.cz):r,to=pr<108?92:124;p.x=D.cx+lx/r*to;p.z=D.cz+lz/r*to;}}
  if(!L){OW.lp.set(p,{x:p.x,z:p.z});return;}
  const h0=owH(L.x,L.z),ok=(x,z)=>{const d=Math.hypot(x-L.x,z-L.z);if(d>8)return true;const h1=owH(x,z);return!(h1-h0>.05+1.7*d)&&!(h1<-1.7&&h1<h0);};
  if(!ok(p.x,p.z)){if(ok(p.x,L.z))p.z=L.z;else if(ok(L.x,p.z))p.x=L.x;else{p.x=L.x;p.z=L.z;}}L.x=p.x;L.z=p.z;}
{const _c=constrain;constrain=function(p){if(p.x<13000){_c(p);return;}owConstrain(p);};}
{const _ii=inInt;inInt=function(){return _ii()||(!!OW.reg&&!OW.nav);};}
{const _in=ANIM.innen;if(_in)ANIM.innen=dt=>{if(!IR.on&&player.pos.x>13000)return;if(!IR.on&&OW.pend&&F&&F.owR&&player.pos.x>1700&&state==='play'){OW.pend=0;owGo(F.owR,owCp(F.owR),{ry:PI});return;}_in(dt);};}
{const _q=ANIM.questui;if(_q)ANIM.questui=dt=>{OW.nav=!!OW.reg&&!IR.on;try{_q(dt);}finally{OW.nav=false;}};}
{const _tb=toggleBroom;toggleBroom=function(){if(OW.reg&&!riding){toast('Hier trägt dich kein Besen. Die Götter sehen das nicht gern.');return;}_tb();};}
/* ---------- Orte ---------- */
const OL_SUM=[0,-40],OL_ZEUS=[0,-112],OL_ZEUS_OUT=[0,-96],OL_ARR=[-322,352],OL_CAMP=[-312,338],OL_TEMPLE=[316,236],UW_LAND=[0,165],UW_DOOR=[0,-6],UW_GATE=[0,-14];
const owKF=()=>owSp('ol',.5,.35),owUwExit=()=>owSp('uw',1.45,.4);
const OWC={
  uw:[{id:'u1',n:'Lager am Aschenhang',p:[-150,70],ens:[['skel',3],['ghost',1]],cap:1},{id:'u2',n:'Das Knochenfeld',p:[140,80],ens:[['skel',2],['ghost',2]],cap:1},
    {id:'u3',n:'Die stillen Weiden',p:[40,-168],ens:[['ghost',2],['furie',2]],cap:1},{id:'u4',n:'Ufer der Seufzer',p:[-90,-110],ens:[['furie',2],['skel',1]]},
    {id:'u5',n:'Wachposten im Schlund',T:.45,ens:[['skel',3],['furie',1]],need:()=>olG().hades},{id:'u6',n:'Krähennest',T:1.1,ens:[['furie',3],['skel',2]],need:()=>olG().hades}],
  ol:[{id:'o1',n:'Hain der Wächter',p:[-200,250],ens:[['hoplit',3]]},{id:'o2',n:'Strand der Bucht',p:[262,300],ens:[['hoplit',2],['harpy',2]]},
    {id:'o3',n:'Alter Steinbruch',p:[-380,0],ens:[['koloss',1],['hoplit',2]]},{id:'o4',n:'Olivenhang',p:[150,390],ens:[['harpy',3]]},
    {id:'o5',n:'Erste Kehre',T:.28,f:.22,ens:[['hoplit',3],['harpy',1]],need:()=>olG().poseidon},{id:'o6',n:'Lager vor dem Kriegsfeld',T:.44,f:.2,ens:[['hoplit',3],['koloss',1]],need:()=>olG().poseidon},
    {id:'o7',n:'Nebelkehre',T:.92,f:.22,ens:[['harpy',2],['hoplit',2]],need:()=>olG().ares},{id:'o8',n:'Bronzetreppe',T:1.28,f:.22,ens:[['hoplit',3],['koloss',1]],need:()=>olG().ares},
    {id:'o9',n:'Wolkenkante',T:1.66,f:.22,ens:[['harpy',3],['hoplit',2]],need:()=>olG().ares}]};
const OWK={uw:[{id:'k1',T:.25,amb:[['skel',2],['furie',1]]},{id:'k2',T:.6,amb:[['furie',2],['skel',2]]},{id:'k3',T:.95,amb:[['skel',3],['furie',2]]},{id:'k4',T:1.25,amb:[['furie',3],['skel',2]]}],
  ol:[{id:'a0',p:[-300,326]},{id:'a1',T:.3,amb:[['hoplit',2],['harpy',1]]},{id:'a2',T:.8,amb:[['hoplit',3],['harpy',1]]},{id:'a3',T:1.3,amb:[['harpy',2],['hoplit',3]]},{id:'a4',T:1.82,amb:[['koloss',1],['hoplit',2],['harpy',2]]}]};
const owCampPos=(id,c)=>c.p||owSp(id,c.T,c.f);
const owKPos=(id,k)=>k.p||owSp(id,k.T,.4);
function owCp(id){const c=F.owCp&&F.owCp[id];if(c)return c;if(id==='uw')return UW_LAND;return(F.ol|0)<=1||(F.ol|0)>=4?OL_SUM:OL_ARR;}
/* ---------- Werkzeuge ---------- */
const owTintC=new Map();
function owTint(o,hex,k){const tc=new THREE.Color(hex);o.traverse(m=>{if(!m.isMesh||!m.material)return;const one=mm=>{if(!mm.color||/^glow_/.test(mm.name||''))return mm;const key=mm.uuid+'|'+hex+'|'+k;let c=owTintC.get(key);if(!c){c=mm.clone();c.color.lerp(tc,k);owTintC.set(key,c);}return c;};
  m.material=Array.isArray(m.material)?m.material.map(one):one(m.material);});}
function owPut(par,m,x,z,s,ry,y,tint){withMdl(m,()=>{const o=mdlClone(m);if(!o)return;o.position.set(x,y===undefined?owH(x,z):y,z);o.scale.setScalar(s||1);o.rotation.y=ry||0;if(tint)owTint(o,tint[0],tint[1]);par.add(o);});}
function owPd(){return Math.max(1,totalDmg()*dmgMul());}
const owXp=f=>Math.round(xpNeed(player.lv)*f);
function owHint(k,t){if(OW.h[k])return;OW.h[k]=1;toast(t);}
function owBlast(src,x,z,r,delay,f,col,fx){dyMark(x,0,z,r,delay/1000);setTimeout(()=>{if(!src||src.hp<=0||!OW.reg)return;const y=owH(x,z);if(fx)fx(x,z,y);else burst(new THREE.Vector3(x,y+1,z),col||0xff7a2a);
  if(state==='play'&&Math.hypot(player.pos.x-x,player.pos.z-z)<r+.3&&player.pos.y-y<3)hurt(olD(f));},delay);}
/* ---------- Gegner ---------- */
function owFurie(x,z,o){o=o||{};const e=mdlEnemy('furie',x,z,{kind:'furie',name:o.name||'Furie',hp:Math.round(owPd()*5),r:1.5,hitY:1.6,speed:7.5,dmg:2,xp:owXp(.022),gold:70,ai:owFurieAI,fbH:2.6,fbW:1.2});
  const s=o.sc||1.2;e.g.scale.setScalar(s);e.bs=s;e.ph=R(0,6);e.g.position.y+=5;withMdl('furie',()=>{e.wL=e.g.getObjectByName('wingL');e.wR=e.g.getObjectByName('wingR');if(o.tint)owTint(e.g,o.tint,.5);});return e;}
function owFurieAI(e,dt,d){if(e.slowT>0)e.slowT-=dt;if(!wake(e,d,40)||d>120)return;const p=e.g.position,pp=player.pos;e.t+=dt;e.ph+=dt;
  if(e.wL&&e.wR){const f=Math.sin(e.ph*(e.st==='dive'?18:9))*.55;e.wL.rotation.z=f;e.wR.rotation.z=-f;}
  if(e.st==='walk'){const a=Math.atan2(p.x-pp.x,p.z-pp.z)+dt*.8,tx=pp.x+Math.sin(a)*12,tz=pp.z+Math.cos(a)*12,dx=tx-p.x,dz=tz-p.z,l=Math.hypot(dx,dz)||1,sp=Math.min(l,e.speed*dt*(e.slowT>0?.5:1));
    p.x+=dx/l*sp;p.z+=dz/l*sp;constrain(p);p.y+=((Math.max(owH(p.x,p.z),pp.y)+5.5+Math.sin(e.ph*2)*.6)-p.y)*Math.min(1,dt*3);faceTo(e,pp.x,pp.z);
    if(e.t>2.8){e.t=0;e.st='aim';e.tx=pp.x;e.tz=pp.z;dyMark(e.tx,0,e.tz,2.8,.85);owHint('fu','Furien stoßen herab! Raus aus dem Kreis.');}}
  else if(e.st==='aim'){faceTo(e,e.tx,e.tz);p.y+=1.2*dt;if(e.t>.85){e.st='dive';e.t=0;e.sx=p.x;e.sy=p.y;e.sz=p.z;sfx('swing');}}
  else if(e.st==='dive'){const k=Math.min(1,e.t/.42);p.x=e.sx+(e.tx-e.sx)*k;p.z=e.sz+(e.tz-e.sz)*k;p.y=e.sy+(owH(e.tx,e.tz)+1-e.sy)*k;
    if(k>=1){e.st='rise';e.t=0;burst(p.clone().setY(p.y+.5),0xff3a2a);if(state==='play'&&Math.hypot(pp.x-e.tx,pp.z-e.tz)<3&&pp.y-p.y<3)hurt(olD(.07));}}
  else if(e.st==='rise'){p.y+=5*dt;if(e.t>1.1){e.st='walk';e.t=0;}}}
function owHoplit(x,z){const e=mdlEnemy('hoplit',x,z,{kind:'hoplit',name:'Bronzewächter',hp:Math.round(owPd()*8),r:1.3,hitY:1.7,speed:4.6,dmg:2,xp:owXp(.025),gold:80,ai:owHoplitAI,fbH:2.6,fbW:.9});
  e.g.scale.setScalar(1.3);e.bs=1.3;return e;}
function owHoplitAI(e,dt,d){if(e.slowT>0)e.slowT-=dt;if(!wake(e,d,30)||d>100){e.shield=false;return;}const p=e.g.position,pp=player.pos;e.t+=dt;
  const fx=Math.sin(e.g.rotation.y),fz=Math.cos(e.g.rotation.y),dot=((pp.x-p.x)*fx+(pp.z-p.z)*fz)/(d||1);
  e.shield=(e.st==='walk'||e.st==='wind')&&dot>.35&&d<14;if(e.shield&&d<4)owHint('hop','Bronzewächter fangen von vorn alles mit dem Schild ab. Triff sie nach ihrem Stoß, von der Seite oder mit Zaubern!');
  if(e.armLN)e.armLN.rotation.x=e.shield?-1.2:e.armLN.rotation.x*.9;
  if(e.st==='walk'){faceTo(e,pp.x,pp.z);stepTo(e,pp.x,pp.z,e.speed,dt,3.2);const w=Math.sin(time*8+e.ph)*.45;if(e.legLN){e.legLN.rotation.x=w;e.legRN.rotation.x=-w;}if(e.armRN)e.armRN.rotation.x=-.5;
    if(d<6&&e.t>1.1){e.st='wind';e.t=0;}}
  else if(e.st==='wind'){faceTo(e,pp.x,pp.z);if(e.armRN)e.armRN.rotation.x=Math.max(-2.2,e.armRN.rotation.x-dt*5);if(e.t>.6){e.st='thrust';e.t=0;e.hit=0;e.dv={x:fx,z:fz};sfx('swing');if(e.armRN)e.armRN.rotation.x=-1.4;}}
  else if(e.st==='thrust'){p.x+=e.dv.x*15*dt;p.z+=e.dv.z*15*dt;constrain(p);const gy=owH(p.x,p.z);p.y=gy;if(!e.hit&&d<2.8&&state==='play'){e.hit=1;hurt(olD(.08));}if(e.t>.32){e.st='rec';e.t=0;}}
  else if(e.st==='rec'){if(e.armRN)e.armRN.rotation.x*=.9;if(e.t>1.2){e.st='walk';e.t=0;}}}
function owSpawn(kind,x,z){const pd=owPd();let e;
  switch(kind){
  case'skel':e=skelE(x,z,{name:'Schattenkrieger',hp:Math.round(pd*6),dmg:2,xp:owXp(.02),gold:60});break;
  case'ghost':e=ghostE(x,z,{name:'Verlorene Seele',hp:Math.round(pd*4.5),dmg:2,xp:owXp(.02),gold:50});break;
  case'furie':e=owFurie(x,z);break;
  case'harpy':e=owFurie(x,z,{name:'Sturmharpyie',tint:0xe0c890,sc:1.1});break;
  case'hoplit':e=owHoplit(x,z);break;
  case'koloss':e=golemE(x,z,{name:'Bronzekoloss',hp:Math.round(pd*26),dmg:3,xp:owXp(.08),gold:300});e.g.scale.setScalar(1.25);e.bs=1.25;withMdl('golem',()=>owTint(e.g,0xc08a40,.55));break;
  default:e=skelE(x,z,{name:'Schattenhauptmann',hp:Math.round(pd*20),dmg:3,xp:owXp(.08),gold:350,elite:1});e.g.scale.setScalar(1.45);e.bs=1.45;{const a=glow(0x3aff8a,5);a.position.y=2.2;e.g.add(a);}}
  e.noRespawn=1;e.ow=1;return e;}
function owKill(list){for(const e of list)if(e&&e.hp>0){e.hp=0;e.noXp=1;world.remove(e.g);}}
function owSpawnCamp(c,cx,cz,st){const D=OWD[OW.reg],cap=c.cap&&!(F.olObC||{})[c.id];st.on=1;st.al=[];let i=0;const tot=c.ens.reduce((a,b)=>a+b[1],0)+(cap?1:0);
  const put=k=>{const an=i/tot*TAU+R(-.3,.3),rr=k==='cap'?0:R(4,9);i++;const e=owSpawn(k,D.cx+cx+Math.sin(an)*rr,D.cz+cz+Math.cos(an)*rr);st.al.push(e);if(k==='cap')e.onDie=()=>owObol(c);};
  for(const[k,n]of c.ens)for(let q=0;q<n;q++)put(k);if(cap)put('cap');}
function owObol(c){F.olObC=F.olObC||{};if(F.olObC[c.id])return;F.olObC[c.id]=1;F.olOb=Math.min(3,(F.olOb|0)+1);sfx('coin');burst(player.pos.clone().setY(player.pos.y+2),0xffd040);
  toast(`Obolus erbeutet (${F.olOb}/3)`+(F.olOb>=3?'. Bring sie Charon an den Styx!':''));save();}
function owAmbush(pos,list){for(const[k,n]of list)for(let q=0;q<n;q++){const an=R(0,TAU),rr=R(9,14),x=pos.x+Math.sin(an)*rr,z=pos.z+Math.cos(an)*rr,e=owSpawn(k,x,z);e.aggro=1;e.aggroT=1e9;OW.amb.push(e);
  burst(new THREE.Vector3(x,owH(x,z)+1.5,z),OW.reg==='uw'?0x3aff8a:0xffd040);}sfx('roar');CB.shake=Math.max(CB.shake,.5);}
function owCamps(dt){OW.campT-=dt;if(OW.campT>0)return;OW.campT=.5;const id=OW.reg,D=OWD[id];
  for(const c of OWC[id]){const st=OW.cs[c.id]||(OW.cs[c.id]={al:[],clr:-1e9,on:0}),[cx,cz]=owCampPos(id,c),d=Math.hypot(player.pos.x-D.cx-cx,player.pos.z-D.cz-cz);
    st.al=st.al.filter(e=>e.hp>0);if(st.on&&!st.al.length){st.on=0;st.clr=OW.t;}
    if(!st.on&&d<150&&OW.t-st.clr>150&&(!c.need||c.need()))owSpawnCamp(c,cx,cz,st);
    else if(st.on&&d>240){owKill(st.al);st.al=[];st.on=0;}}
  OW.amb=OW.amb.filter(e=>e.hp>0);OW.adds=OW.adds.filter(e=>e.hp>0);}
function owDespawn(){for(const k in OW.cs)owKill(OW.cs[k].al);OW.cs={};owKill(OW.amb);OW.amb=[];owKill(OW.adds);OW.adds=[];
  if(OW.boss&&OW.boss.hp>0){owKill([OW.boss]);if(activeBoss===OW.boss){activeBoss=null;$('boss').hidden=true;}}OW.boss=null;}
/* ---------- Kerberos ---------- */
function owKerb(){const D=OWD.uw,x=D.cx,z=D.cz+42;const e=mdlEnemy('kerberos',x,z,{kind:'kerb',name:'Kerberos, Wächter der Unterwelt',hp:Math.max(60000,Math.round(owPd()*240)),r:5,hitY:5,speed:6,dmg:2,
    xp:owXp(1.2),gold:6000,ai:owKerbAI,elite:1,fbH:7,fbW:5});
  e.g.scale.setScalar(2.1);e.bs=2.1;e.home={x,z};e.cd=2;e.ph=1;e.st='sleep';e.t=0;e.noDyn=1;e.keep=1;e.mv=0;e.bite=[0,0,0];e.onDie=owKerbDie;e.g.rotation.y=0;
  withMdl('kerberos',()=>{owTint(e.g,0x8a6a5a,.3);e.heads=[0,1,2].map(i=>e.g.getObjectByName('head'+i));e.jaws=[0,1,2].map(i=>e.g.getObjectByName('jaw'+i));e.tail=e.g.getObjectByName('tail');});OW.boss=e;return e;}
function owKerbReset(){const e=OW.boss;if(!e||e.hp<=0)return;e.hp=e.max;e.g.position.set(e.home.x,owH(e.home.x,e.home.z),e.home.z);e.st='sleep';e.t=0;e.cd=2;e.ph=1;e.g.rotation.set(0,0,0);
  if(activeBoss===e){activeBoss=null;$('boss').hidden=true;}owKill(OW.adds);OW.adds=[];}
function owKerbAnim(e,dt){const w=Math.sin(time*7)*.5*e.mv;if(e.armLN){e.armLN.rotation.x=w;e.armRN.rotation.x=-w;}if(e.legLN){e.legLN.rotation.x=-w;e.legRN.rotation.x=w;}
  if(e.heads)e.heads.forEach((h,i)=>{if(h)h.rotation.x=Math.sin(time*2.2+i*1.7)*.12;});
  if(e.jaws)e.jaws.forEach((j,i)=>{if(!j)return;if(e.bite[i]>0){e.bite[i]-=dt;j.rotation.x=Math.sin((1-e.bite[i]/.35)*PI)*.7;}else j.rotation.x=.08+Math.sin(time*3+i)*.05;});
  if(e.tail)e.tail.rotation.y=Math.sin(time*4)*.35;}
function owKerbAI(e,dt,d){const p=e.g.position,pp=player.pos,D=OWD.uw,isl=Math.hypot(pp.x-D.cx,pp.z-D.cz)<93;owKerbAnim(e,dt);
  if(e.st==='sleep'){e.mv=0;if(isl&&d<48&&state==='play'){e.st='walk';e.t=0;e.aggro=1;showBoss(e);sfx('roar');CB.shake=Math.max(CB.shake,.8);flash('#ff7a2a',.3);
      if(!F.olKeI){F.olKeI=1;setTimeout(()=>{if(e.hp>0)dialog([[N.nar,'Drei Köpfe heben sich gleichzeitig. Drei Nasen schnüffeln. Drei Mäuler grinsen.'],['Kerberos','WUFF. WUFF. WUFF.'],[N.fen,'Guter Hund? Gute … Hunde?']]);},300);}}return;}
  if(!isl){owKerbReset();return;}
  e.t+=dt;e.cd-=dt;const ph=e.hp>e.max*.66?1:e.hp>e.max*.33?2:3;
  if(ph!==e.ph){e.ph=ph;flash('#ff7a2a',.4);sfx('roar');CB.shake=Math.max(CB.shake,.9);toast(ph===2?'Kerberos heult! Verlorene Seelen eilen herbei.':'Kerberos rast! Alle drei Köpfe speien Feuer.');owKerbHowl(e);}
  if(e.st==='wind'){e.mv=0;godFace(e,e.jx1,e.jz1,dt,6);if(e.t>1){e.st='jump';e.t=0;e.jx0=p.x;e.jz0=p.z;sfx('roar');}return;}
  if(e.st==='jump'){const k=Math.min(1,e.t/.75);p.x=e.jx0+(e.jx1-e.jx0)*k;p.z=e.jz0+(e.jz1-e.jz0)*k;constrain(p);p.y=owH(p.x,p.z)+Math.sin(k*PI)*7;
    if(k>=1){p.y=owH(p.x,p.z);e.st='tired';e.t=0;sfx('boom');CB.shake=Math.max(CB.shake,1.2);burst(p.clone().setY(p.y+1),0xff7a2a);
      if(state==='play'&&Math.hypot(pp.x-p.x,pp.z-p.z)<6.8){hurt(olD(.15));if(typeof dyKnock==='function')dyKnock(p.x,p.z,22);}owHint('kt','Kerberos rappelt sich nach dem Sprung auf. Jetzt zuschlagen!');}return;}
  if(e.st==='tired'){e.mv=0;e.g.rotation.z=Math.sin(time*5)*.05;if(e.t>2.4){e.st='walk';e.t=0;e.g.rotation.z=0;}return;}
  if(e.st==='act'){e.mv=0;if(e.t>e.actT){e.st='walk';e.t=0;}return;}
  godFace(e,pp.x,pp.z,dt,2.6);if(d>8){const sp=e.speed*(ph===3?1.25:1)*dt;p.x+=(pp.x-p.x)/d*sp;p.z+=(pp.z-p.z)/d*sp;constrain(p);p.y=owH(p.x,p.z);e.mv=1;}else e.mv=0;
  if(e.cd<=0){e.n=(e.n||0)+1;if(e.n%4===0){e.st='tired';e.t=0;e.cd=1.4;toast('Kerberos hechelt. Jetzt!');return;}
    const pool=ph===1?['biss','feuer','sprung','biss']:ph===2?['biss','feuer','sprung','heulen','biss']:['feuer3','biss','sprung','feuer3','heulen'];e.cd=[2.4,2.1,1.7][ph-1];owKerbAttack(e,pick(pool));}}
function owKerbAttack(e,a){const p=e.g.position,pp=player.pos,ry=e.g.rotation.y;e.st='act';e.t=0;e.actT=1.2;
  switch(a){
  case'biss':e.actT=1.7;[-.45,0,.45].forEach((o,i)=>{const an=ry+o,x=p.x+Math.sin(an)*7.5,z=p.z+Math.cos(an)*7.5;owBlast(e,x,z,3.6,650+i*320,.1,0xff5a2a);setTimeout(()=>{if(e.hp>0){e.bite[i]=.35;sfx('growl');}},480+i*320);});
    owHint('kb','Kerberos beißt mit allen drei Köpfen nacheinander. Raus aus den Kreisen!');break;
  case'feuer':case'feuer3':{e.actT=2.2;for(const o of a==='feuer3'?[-.55,0,.55]:[0]){const an=ry+o;for(let k=1;k<=7;k++){const dd=5+k*3.4;owBlast(e,p.x+Math.sin(an)*dd,p.z+Math.cos(an)*dd,2.4+k*.25,1000+k*90,.11,0xff7a2a,(x,z,y)=>{
      for(let q=0;q<2;q++){const s=glow(0xff8a2a,4);s.position.set(x+R(-1,1),y+1+R(0,1.5),z+R(-1,1));world.add(s);setTimeout(()=>world.remove(s),380);}burst(new THREE.Vector3(x,y+1,z),0xff6a1a);});}}
    sfx('fire');owHint('kf','Feueratem! Geh seitlich aus der Bahn.');break;}
  case'sprung':e.st='wind';e.jx1=pp.x;e.jz1=pp.z;dyMark(pp.x,0,pp.z,6.8,1.75);owHint('ks','Kerberos duckt sich zum Sprung … weg da!');break;
  default:owKerbHowl(e);}}
function owKerbHowl(e){if(OW.adds.filter(o=>o.hp>0).length>=5)return;sfx('roar');for(let k=0;k<3;k++){const an=R(0,TAU),x=e.g.position.x+Math.sin(an)*9,z=e.g.position.z+Math.cos(an)*9;
  const o=ghostE(x,z,{name:'Verlorene Seele',hp:Math.round(owPd()*4),xp:20,gold:5});o.aggro=1;o.aggroT=1e9;o.noRespawn=1;OW.adds.push(o);burst(new THREE.Vector3(x,owH(x,z)+2,z),0x3aff8a);}}
function owKerbDie(e){owKill(OW.adds);OW.adds=[];F.olKe=1;const B=OW.B.uw;e.g.rotation.set(0,e.g.rotation.y,1.35);e.g.position.y=owH(e.g.position.x,e.g.position.z)+1.2;if(B)B.g.add(e.g);OW.kdeco=e.g;OW.boss=null;
  flash('#ffffff',1);sfx('levelup');CB.slow=.25;CB.slowT=1.2;
  setTimeout(()=>dialog([[N.nar,'Kerberos kippt zur Seite. Drei Zungen hängen heraus. Er ist nicht tot. Nur beleidigt.'],[N.fen,'Gute Hunde.'],['Kerberos','… wuff.'],
    [N.nar,'Hinter ihm schwingt das Tor zum Palast des Hades auf. Ein kalter, grüner Wind weht heraus.']],()=>{dropItem(makeItem(13,4),e.g.position.x+4,e.g.position.z+6);grant(0,4000,'');
      if(typeof agBanner==='function')agBanner('KERBEROS BESIEGT','Das Tor zum Palast des Hades steht offen','#ff9a5a',3.5);save();}),1400);}
/* ---------- Bau der Gebiete ---------- */
function owMats(){return{bark:M('bark',()=>lam({map:T.bark(1,2)})),rock:M('wildRock',()=>lam({map:T.stone(1),color:0xffffff})),flat:M('owFlat',()=>lam({color:0xffffff})),
  glowF:M('owGlowF',()=>lam({color:0xffffff,emissive:0x1a3a2a})),marble:M('owMarble',()=>lam({color:0xf2eee6})),leaf:M('owLeaf',()=>windMat({map:T.bush(1),color:0xffffff},.05)),
  cone:M('owCone',()=>windMat({color:0xffffff},.03)),tuft:M('owTuft',()=>windMat({color:0xffffff},.3)),bone:M('owBone',()=>lam({color:0xe8dcc0})),cryst:M('owCryst',()=>lam({color:0x6affa0,emissive:0x1a8a4a}))};}
function owInst(B,A,geos,mats){for(const k in A){const a=A[k];if(!a.m.length)continue;B.g.add(instRaw(geos[k],mats[k],a.m,a.c));}}
function owTerrain(B,D,tint){const tt=T.terr().clone();tt.wrapS=tt.wrapT=THREE.RepeatWrapping;tt.repeat.set(110,110);tt.needsUpdate=true;
  B.g.add(terrain(D.S,D.S,D.cx,D.cz,300,300,owH,vc({map:tt}),(x,z,y,c)=>tint(x-D.cx,z-D.cz,y,c)));}
function owMapImg(D,tint){const n=360,c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d'),im=g.createImageData(n,n),col=new THREE.Color();
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const lx=-D.S/2+(i+.5)*D.S/n,lz=-D.S/2+(j+.5)*D.S/n,y=owH(D.cx+lx,D.cz+lz);tint(lx,lz,y,col);
    const sh=Math.max(.55,Math.min(1.25,1+(owH(D.cx+lx-3,D.cz+lz-3)-y)*.08)),k=(j*n+i)*4;im.data[k]=Math.min(255,col.r*255*sh);im.data[k+1]=Math.min(255,col.g*255*sh);im.data[k+2]=Math.min(255,col.b*255*sh);im.data[k+3]=255;}
  g.putImageData(im,0,0);return c;}
function owTintUW(lx,lz,y,c){const r=Math.hypot(lx,lz),s=owSlope(lx,lz,'uw'),n=owNz(lx*1.7,lz*1.7);
  if(r<126&&r>86&&y<-1){c.setRGB(.05,.16,.1);return;}
  if(s>.9){const v=.17+.05*n;c.setRGB(v,v*.88,v*1.05);if(Math.sin(lx*.31+lz*.17+n*3)>.9)c.setRGB(.16,.48,.28);return;}
  if(r<93){c.setRGB(.2+.03*n,.18+.02*n,.23+.03*n);return;}
  if(y>3){c.setRGB(.34+.04*n,.31+.03*n,.3+.03*n);return;}
  const a=Math.max(0,owNz(lx*.6+40,lz*.6));c.setRGB(.28+.12*a+.03*n,.31+.14*a+.03*n,.29+.1*a+.03*n);}
function owTintOL(lx,lz,y,c){const D=OWD.ol,s=owSlope(lx,lz,'ol'),n=owNz(lx*1.7,lz*1.7),mx=lx-D.mc[0],mz=lz-D.mc[1],r=Math.hypot(mx,mz);
  if(y<-.6){c.setRGB(.36+.05*n,.52,.56);return;}
  if(y<1.2&&lx>250){c.setRGB(.88,.82,.64);return;}
  if(s>.9){const v=.56+.06*n+.07*Math.sin(y*.55+n*1.5)+.04*Math.sin(y*2.1);c.setRGB(v,v*.95,v*.88);return;}
  if(y>150&&r<160){const t=(Math.floor(lx/6)+Math.floor(lz/6))&1;c.setRGB(.8+.04*n-t*.05,.78+.04*n-t*.05,.74+.03*n-t*.04);return;}
  if(r<D.C.R0-2&&y>.5){const sp=owSpiral(r,Math.atan2(mx,mz),D.C);if(sp&&!sp.top){const w=sp.f<.5?0:Math.min(1,(sp.f-.5)*4);c.setRGB(.76+.05*n-w*.3,.72+.05*n-w*.14,.62+.04*n-w*.3);return;}}
  c.setHSL(.17+.04*n+.03*owNz(lx*.3,lz*.3),.38+.08*n,.42+.06*n);}
function owNear(Z,x,z){for(const q of Z)if(Math.hypot(x-q[0],z-q[1])<q[2])return true;return false;}
function owVeg(B,id,Z,rule){const D=OWD[id],A={},col=new THREE.Color();const add=(k,a,c)=>{(A[k]=A[k]||{m:[],c:[]}).m.push(a);A[k].c.push(c===undefined?0xffffff:c);};
  const hsl=(h,s,l)=>col.setHSL(h,s,l).getHex(),prop=(lx,lz,r)=>props.push({x:D.cx+lx,z:D.cz+lz,r});
  for(let gz=-458;gz<=458;gz+=4)for(let gx=-458;gx<=458;gx+=4){const lx=gx+R(-1.8,1.8),lz=gz+R(-1.8,1.8);if(owNear(Z,lx,lz))continue;const x=D.cx+lx,z=D.cz+lz,y=owH(x,z);rule(lx,lz,x,y,z,owSlope(lx,lz,id),add,hsl,prop);}
  return A;}
function owNpc(B,id,name,p,hue,s,ry,talk){const D=OWD[B.id],v=namedVillager(D.cx+p[0],D.cz+p[1],hue,s);v.rotation.y=ry||0;B.g.add(v);npc(id,name,v,talk,s>2?6:3.5);v.userData.mh=s>2?s*2.9:3.4;return v;}
function owPortal(B,p,col,label,fn){const D=OWD[B.id],x=D.cx+p[0],z=D.cz+p[1],y=owH(x,z),g=new THREE.Group();g.position.set(x,y,z);B.g.add(g);
  const rg=new THREE.Mesh(new THREE.TorusGeometry(2.4,.22,8,32),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false}));rg.position.y=2.8;g.add(rg);
  const fl=new THREE.Mesh(new THREE.CircleGeometry(2.3,32),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.28,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));fl.position.y=2.8;g.add(fl);
  const gl=glow(col,6);gl.position.y=2.8;g.add(gl);B.spin.push(rg,fl);inter.push({x,z,r:3.6,label,fn});return g;}
function owFire(B,p,col,s){const D=OWD[B.id],x=D.cx+p[0],z=D.cz+p[1],y=owH(x,z),g=new THREE.Group();g.position.set(x,y,z);B.g.add(g);
  P(G.cyl,B.id==='uw'?M('owBraz',()=>lam({color:0x2a2830})):M('owBrazO',()=>lam({color:0xb08a50})),g,0,.55*(s||1),0,.8*(s||1),1.1*(s||1),.8*(s||1));const fl=glow(col,3.2*(s||1));fl.position.y=1.6*(s||1);g.add(fl);flick.push(fl);props.push({x,z,r:.9*(s||1)});return g;}
function owKfire(B,k){const id=B.id,D=OWD[id],pt=owKPos(id,k),uw=id==='uw',g=owFire(B,pt,uw?0x3aff8a:0xffb040,1.3),fl=g.children[g.children.length-1];fl.visible=!!(F.owLit&&F.owLit[k.id]);
  const x=D.cx+pt[0],z=D.cz+pt[1];inter.push({x,z,r:3.6,label:uw?'Am Seelenfeuer rasten':'Am Altar rasten',fn:()=>owLight(id,k,fl,pt,g)});B.kf.push({k,fl});}
function owLight(id,k,fl,pt,g){F.owLit=F.owLit||{};F.owCp=F.owCp||{};F.owCp[id]=[pt[0]+2.6,pt[1]+2.6];const first=!F.owLit[k.id];F.owLit[k.id]=1;fl.visible=true;
  burst(g.position.clone().setY(g.position.y+2),id==='uw'?0x3aff8a:0xffb040);sfx('chime');player.hp=player.maxHp;updHUD();save();
  toast(first&&k.amb?(id==='uw'?'Seelenfeuer entzündet. Hier wachst du wieder auf. Achtung, etwas kommt!':'Altar entzündet. Hier wachst du wieder auf. Achtung, Hinterhalt!'):'Rast am Feuer: Herzen voll, Rücksetzpunkt gespeichert.');
  if(first&&k.amb)setTimeout(()=>{if(OW.reg===id)owAmbush(g.position,k.amb);},700);}
/* Sperren: leuchtende Wand quer über den Pfad, Hindernisse in einer Reihe */
function owBar(B,T,col,open,msg){const id=B.id,D=OWD[id],a=owSp(id,T,-.04),b=owSp(id,T,.82),ax=D.cx+a[0],az=D.cz+a[1],bx=D.cx+b[0],bz=D.cz+b[1],dx=bx-ax,dz=bz-az,L=Math.hypot(dx,dz),my=owH((ax+bx)/2,(az+bz)/2);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(L,10),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.4,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));
  m.position.set((ax+bx)/2,my+5,(az+bz)/2);m.rotation.y=Math.atan2(-dz,dx);B.g.add(m);const pr=[];for(let s=0;s<=L;s+=2.4){const o={x:ax+dx*s/L,z:az+dz*s/L,r:1.6};pr.push(o);}
  const bar={m,pr,open,msg,done:false};if(open()){m.visible=false;bar.done=true;}else props.push(...pr);B.bars.push(bar);}
function owBarTick(B){for(const b of B.bars){if(b.done){continue;}b.m.material.opacity=.32+Math.sin(OW.t*3)*.1;if(b.open()){b.done=true;b.m.visible=false;props=props.filter(o=>!b.pr.includes(o));
  burst(b.m.position.clone(),0xffffff);sfx('gate');if(b.msg)toast(b.msg);}}}
function owBuild(id){if(OW.B[id])return OW.B[id];const D=OWD[id];owGrid(D);const g=new THREE.Group();world.add(g);const B={id,g,spin:[],kf:[],bars:[],souls:[],poi:[]};OW.B[id]=B;
  const mr=Math.random;Math.random=rng(id==='uw'?20261129:20261130);try{if(id==='uw')owBuildUW(B);else owBuildOL(B);}catch(err){console.error(err);}finally{Math.random=mr;}
  return B;}
function owBuildUW(B){const D=OWD.uw,g=B.g,mt=owMats(),W=p=>owW('uw',p);
  owTerrain(B,D,owTintUW);B.map=owMapImg(D,owTintUW);
  g.add(new THREE.HemisphereLight(0x5aff9a,0x0a1a10,.35));
  /* Styx */
  const sty=new THREE.Mesh(new THREE.RingGeometry(86,128,120,1),new THREE.MeshBasicMaterial({color:0x0e3a24,transparent:true,opacity:.9,depthWrite:false,side:THREE.DoubleSide}));sty.rotation.x=-PI/2;sty.position.set(D.cx,-1.3,D.cz);g.add(sty);B.styx=sty;
  for(let i=0;i<46;i++){const s=glow(i%3?0x5aff9a:0xc8ffd8,R(1.2,2.6)),a=R(0,TAU),r=R(96,120);s.position.set(D.cx+Math.sin(a)*r,-.6,D.cz+Math.cos(a)*r);g.add(s);B.souls.push({s,a,r,v:R(.02,.06)*(Math.random()<.5?-1:1),ph:R(0,6)});}
  /* Insel und Palast */
  owPut(g,'olymp_tempel',D.cx,D.cz-42,2.3,0,undefined,[0x16141e,.78]);for(let i=-1;i<=1;i+=2)props.push({x:D.cx+i*10,z:D.cz-42,r:13});
  owPut(g,'hades_tor',D.cx,D.cz-14,1.45,0,undefined,null);for(const s of[-1,1])props.push({x:D.cx+s*6.2,z:D.cz-14,r:1.8});
  for(let i=0;i<12;i++){const a=i/12*TAU+.13,x=Math.sin(a)*74,z=Math.cos(a)*74;if(z>60&&Math.abs(x)<20)continue;owPut(g,'olymp_saeule',D.cx+x,D.cz+z,1.3,0,undefined,[0x1a1820,.75]);props.push({x:D.cx+x,z:D.cz+z,r:1.3});}
  for(let k=0;k<5;k++)for(const s of[-1,1])owFire(B,[s*8,78-k*16],0x3aff8a,1);
  const pl=new THREE.PointLight(0x3aff8a,1.6,120,1.2);pl.position.set(D.cx,20,D.cz-20);g.add(pl);
  inter.push({x:D.cx+UW_DOOR[0],z:D.cz+UW_DOOR[1],r:4.5,label:'Den Palast des Hades betreten',fn:()=>{if(!F.olKe){toast('Kerberos lässt dich nicht vorbei.');return;}
    if(olG().hades){toast('Hades hat das Tor von innen zugesperrt. Er ist beleidigt.');return;}owArena('unterwelt',[0,2],0);}});
  /* Anleger */
  for(const z of[127,90]){const pz=P(G.box,M('owPier',()=>lam({map:T.bark(1,2),color:0x8a6a4a})),g,D.cx,z>100?.1:3.4,D.cz+z+(z>100?2:-2),4,.4,8);}
  const ch=new THREE.Group();g.add(ch);OW.side=Math.hypot(player.pos.x-D.cx,player.pos.z-D.cz)<93?'in':'out';ch.position.set(D.cx,-.9,D.cz+(OW.side==='in'?98:116));ch.rotation.y=OW.side==='in'?0:PI;
  withMdl('charon',()=>{const o=mdlClone('charon');if(o){o.scale.setScalar(1.25);ch.add(o);}});npc('charon','Charon, der Fährmann',ch,()=>talkCharon(),11);ch.userData.mh=4.6;B.ch=ch;
  /* Elpis und Traumtor */
  const el=new THREE.Group();el.position.set(D.cx+5,owH(D.cx+5,D.cz+158)+2.2,D.cz+158);g.add(el);const eg=glow(0xfff2b0,2.6);el.add(eg);el.add(glow(0xffffff,.9));npc('elpis','Elpis, die Hoffnung',el,()=>talkElpis(),4);el.userData.mh=1.6;B.el=el;B.elY=el.position.y;
  const sp=glow(0xfff2b0,1.6);sp.visible=false;g.add(sp);B.spark=sp;
  owPortal(B,[-6,176],0xc8b0ff,'Durch das Traumtor nach Butterbühl',()=>owHome());
  /* Lager */
  for(const c of OWC.uw){const p=owCampPos('uw',c);owFire(B,p,0x3aff8a,1.1);for(let k=0;k<4;k++){const a=k/4*TAU+.4,x=p[0]+Math.sin(a)*6,z=p[1]+Math.cos(a)*6,X=D.cx+x,Z=D.cz+z,y=owH(X,Z);
    P(G.cyl,mt.bone,g,X,y+1.3,Z,.12,2.6,.12);P(G.sph,mt.bone,g,X,y+2.75,Z,.32,.38,.32);}B.poi.push([c.n,p[0],p[1],'camp']);}
  /* Schlund: Siegel, Seelenfeuer, Ausgang */
  owBar(B,.07,0x3aff8a,()=>!!olG().hades,'Das Siegel am Schlund ist gebrochen. Kämpf dich hinauf!');
  for(const k of OWK.uw)owKfire(B,k);
  const ex=owUwExit(),exg=owPortal(B,ex,0xffffff,'Ins Licht der Oberwelt steigen',()=>owEscape());const beam=new THREE.Mesh(G.cyl,new THREE.MeshBasicMaterial({color:0xfff8e0,transparent:true,opacity:.25,blending:THREE.AdditiveBlending,depthWrite:false}));
  beam.scale.set(3,260,3);beam.position.y=130;exg.add(beam);
  /* Pflanzen, Knochen, Kristalle */
  const Z=[[0,165,10],[0,128,10],[0,92,8],[0,40,30],[0,-30,32],[...ex,10],...OWC.uw.map(c=>[...owCampPos('uw',c),12]),...OWK.uw.map(k=>[...owKPos('uw',k),6]),[...owSp('uw',.07,.4),14]];
  const A=owVeg(B,'uw',Z,(lx,lz,x,y,z,s,add,hsl,prop)=>{const r=Math.hypot(lx,lz),rd=Math.random();
    if(s>1.1&&rd<.04&&r>190){add('crag',[x,y-1,z,R(3,6),R(4,9),R(3,6),R(0,6),R(-.4,.4),R(-.4,.4)],0x2a2630);return;}
    if(s>.95){if(rd<.022)add('cryst',[x,y,z,R(.4,1),R(1.5,4),R(.4,1),R(0,6),R(-.5,.5),R(-.5,.5)],hsl(R(.36,.42),.8,R(.45,.6)));return;}
    if(r<93){if(r>30&&rd<.008){const h=R(6,12);add('dead',[x,y+h*.5,z,.3,h,.3,R(0,6),R(-.1,.1),R(-.1,.1)],0x14101a);prop(lx,lz,.5);}else if(rd<.02)add('rock',[x,y+.3,z,R(.6,1.6),R(.4,.9),R(.6,1.6),R(0,6)],0x2a2630);return;}
    if(y<-1)return;
    if(y>3){if(rd<.09&&owSpiral(r,Math.atan2(lx,lz),OWD.uw.C)?.f<.08)add('rock',[x,y+.4,z,R(1,1.8),R(.6,1.2),R(1,1.8),R(0,6)],0x3a3438);else if(rd<.012){const h=R(5,10);add('dead',[x,y+h*.5,z,.25,h,.25,R(0,6),R(-.12,.12),R(-.12,.12)],0x1a1418);prop(lx,lz,.45);}
      else if(rd<.03)add('bone',[x,y+.15,z,R(.3,.7),R(.15,.3),R(.3,.7),R(0,6)]);return;}
    const a=owNz(lx*.6+40,lz*.6);
    if(a>.05)for(let q=0;q<3;q++){if(Math.random()>.55)continue;const fx=x+R(-1.8,1.8),fz=z+R(-1.8,1.8),fy=owH(fx,fz),h=R(.5,1.1);add('stem',[fx,fy+h*.5,fz,.03,h,.03,0,R(-.15,.15),R(-.15,.15)],0x6a7a68);add('bloom',[fx,fy+h,fz,R(.12,.2),R(.12,.2),R(.12,.2),R(0,6)],hsl(R(.1,.16),R(.1,.3),R(.78,.92)));}
    if(rd<.01){const h=R(7,14);add('dead',[x,y+h*.5,z,.3,h,.3,R(0,6),R(-.1,.1),R(-.1,.1)],0x1a1418);for(let q=0;q<3;q++)add('branch',[x,y+h*R(.5,.85),z,.12,h*.3,.12,R(0,6),R(-1.1,1.1),R(-1.1,1.1)],0x1a1418);prop(lx,lz,.5);}
    else if(rd<.02)add('bone',[x,y+.15,z,R(.3,.8),R(.15,.35),R(.3,.8),R(0,6)]);else if(rd<.028)add('rock',[x,y+.3,z,R(.6,1.8),R(.4,1),R(.6,1.8),R(0,6)],0x2e2a30);
    else if(r>185&&rd<.06)add('stal',[x,y+2,z,R(.6,1.2),R(3,6),R(.6,1.2),R(0,6)],0x2a2430);});
  owInst(B,A,{cryst:G.oct,dead:G.tap,branch:G.cone6,rock:G.dode,bone:G.dode,stem:G.cone4,bloom:G.oct,stal:G.cone,crag:G.dode},{cryst:mt.cryst,dead:mt.bark,branch:mt.bark,rock:mt.rock,bone:mt.bone,stem:mt.flat,bloom:mt.glowF,stal:mt.rock,crag:mt.rock});
  B.poi.push(['Traumtor · Elpis',0,170,'town'],['Charons Anleger',0,128,'city'],['Palast des Hades',0,-38,'danger'],['Kerberos',0,42,'danger'],['Der Schlund (Aufstieg)',...owSp('uw',.07,.4),'danger'],['Licht der Oberwelt',...ex,'town']);
  OWK.uw.forEach((k,i)=>B.poi.push([`Seelenfeuer ${i+1}`,...owKPos('uw',k),'water']));}
function owKerbDeco(B){if(OW.kdeco)return;const D=OWD.uw,g=new THREE.Group();g.position.set(D.cx,owH(D.cx,D.cz+42)+1.2,D.cz+42);g.rotation.z=1.35;g.scale.setScalar(2.1);B.g.add(g);
  withMdl('kerberos',()=>{const o=mdlClone('kerberos');if(o){owTint(o,0x8a6a5a,.3);g.add(o);}});OW.kdeco=g;props.push({x:D.cx,z:D.cz+42,r:4});}
function owBuildOL(B){const D=OWD.ol,g=B.g,mt=owMats(),mc=D.mc,W=p=>owW('ol',p);
  owTerrain(B,D,owTintOL);B.map=owMapImg(D,owTintOL);
  const dl=new THREE.DirectionalLight(0xfff0d8,.35);dl.position.set(D.cx+200,400,D.cz+300);g.add(dl);
  const sea=new THREE.Mesh(G.plane,new THREE.MeshBasicMaterial({color:0x2a86c4,transparent:true,opacity:.82,depthWrite:false}));sea.rotation.x=-PI/2;sea.scale.set(480,1100,1);sea.position.set(D.cx+560,-.9,D.cz);g.add(sea);B.sea=sea;
  /* Wolken um den Berg */
  for(let i=0;i<16;i++){const a=i/16*TAU+R(0,.3),r=R(310,420);owPut(g,'olymp_wolke',D.cx+mc[0]+Math.sin(a)*r,D.cz+mc[1]+Math.cos(a)*r,R(3,5.5),R(0,TAU),R(70,140));}
  for(let i=0;i<8;i++){const a=i/8*TAU;owPut(g,'olymp_wolke',D.cx+mc[0]+Math.sin(a)*R(170,210),D.cz+mc[1]+Math.cos(a)*R(170,210),R(2.5,4),R(0,TAU),R(150,175));}
  /* Gipfel: Thron, Tempel, Säulen */
  const sy=owH(D.cx+mc[0],D.cz+mc[1]);
  owPut(g,'olymp_thron',D.cx,D.cz-130,2.1,0,sy);props.push({x:D.cx,z:D.cz-131,r:10});
  for(const s of[-1,1]){owPut(g,'olymp_tempel',D.cx+s*62,D.cz-104,1.35,s<0?PI/2-.3:-PI/2+.3,sy);props.push({x:D.cx+s*62,z:D.cz-104,r:13});}
  for(let i=0;i<18;i++){const a=i/18*TAU+.17,x=mc[0]+Math.sin(a)*96,z=mc[1]+Math.cos(a)*96;if(z>-10&&Math.abs(x)<22)continue;owPut(g,'olymp_saeule',D.cx+x,D.cz+z,1.3,0,owH(D.cx+x,D.cz+z));props.push({x:D.cx+x,z:D.cz+z,r:1.3});}
  for(const s of[-1,1])for(let k=0;k<4;k++)owFire(B,[s*10,-20-k*22],0xffb040,1.2);
  B.zeus=owNpc(B,'zeus_ow',NG.ze+', Vater der Götter',OL_ZEUS,210,3.1,0,()=>talkZeusOW());
  B.gods=[owNpc(B,'ares_ow',NG.ar,[-24,-98],10,2.5,.4,()=>dialog(say(NG.ar,'Lass mich ihn zerquetschen, Vater! Nur ein kleines bisschen!'))),
    owNpc(B,'poseidon_ow',NG.po,[24,-98],190,2.5,-.4,()=>dialog(say(NG.po,'Hrrrm. Ein Hut auf dem Olymp. Was kommt als Nächstes, Stiefel?'))),
    owNpc(B,'hades_ow',NG.ha,[-40,-80],140,2.4,.7,()=>dialog(say(NG.ha,'Ich zähle Seelen, weißt du. Deine fehlt mir noch.')))];
  owNpc(B,'hermes_s',NG.he,[16,-56],200,1.2,PI*.9,()=>talkHermesSum());
  owPortal(B,[26,-34],0xbfe0ff,'Durch das Wolkentor nach Butterbühl',()=>owHome());
  /* Lager des Hermes am Fuß */
  owNpc(B,'hermes_c',NG.he,OL_CAMP,200,1.2,.8,()=>talkHermesCamp());owFire(B,[OL_CAMP[0]+5,OL_CAMP[1]+3],0xffa040,.9);
  owPortal(B,[OL_CAMP[0]-24,OL_CAMP[1]-14],0xbfe0ff,'Durch das Wolkentor nach Butterbühl',()=>owHome());
  for(let k=0;k<3;k++){const x=OL_CAMP[0]+8+k*6,z=OL_CAMP[1]-9;P(G.cone4,M('owTent',()=>lam({color:0xe8dcc0})),g,D.cx+x,owH(D.cx+x,D.cz+z)+1.4,D.cz+z,2.4,2.8,2.4).rotation.y=.78;props.push({x:D.cx+x,z:D.cz+z,r:2});}
  /* Meerestempel und Kriegsfeld */
  owPut(g,'olymp_tempel',D.cx+OL_TEMPLE[0]+22,D.cz+OL_TEMPLE[1],1.6,-PI/2);props.push({x:D.cx+OL_TEMPLE[0]+22,z:D.cz+OL_TEMPLE[1],r:14});
  for(let i=0;i<6;i++)owPut(g,'olymp_saeule',D.cx+OL_TEMPLE[0]+44+i*7,D.cz+OL_TEMPLE[1]-22+(i%2)*44,1.1,0,owH(D.cx+OL_TEMPLE[0]+44+i*7,D.cz+OL_TEMPLE[1]-22+(i%2)*44)-1);
  const tg=owPortal(B,OL_TEMPLE,0x5ad8ff,'Den Meerestempel betreten (Poseidon)',()=>{if((F.ol|0)<3)return;if(olG().poseidon){toast('Poseidon trocknet sich ab. Er will dich nicht sehen.');return;}owArena('meerestempel',[OL_TEMPLE[0]-8,OL_TEMPLE[1]],-PI/2);});
  const kf=owKF(),kx=D.cx+kf[0],kz=D.cz+kf[1],ky=owH(kx,kz),th=Math.atan2(kf[0]-mc[0],kf[1]-mc[1]),tx=Math.cos(th),tz=-Math.sin(th);
  for(const s of[-1,1]){owPut(g,'olymp_saeule',kx+tx*s*9,kz+tz*s*9,1.6,0,ky);props.push({x:kx+tx*s*9,z:kz+tz*s*9,r:1.6});}
  const lin=P(G.box,M('owBronze',()=>lam({color:0xb07a3a})),g,kx,ky+12.5,kz,21,1.6,2.4);lin.rotation.y=th+PI/2;
  for(const s of[-1,1]){const bn=P(G.plane,M('owBan',()=>lam({color:0xa01a1a,side:THREE.DoubleSide})),g,kx+tx*s*5,ky+8,kz+tz*s*5,2.2,6);bn.rotation.y=th;}
  owPortal(B,kf,0xff6a3a,'Das Kriegsfeld betreten (Ares)',()=>{if(olG().ares){toast('Ares schmollt in seinem Zelt.');return;}owArena('kriegsfeld',[kf[0]+tx*0+Math.sin(th)*6,kf[1]+Math.cos(th)*6],th);});
  /* Sperren und Altäre */
  owBar(B,.06,0x5ad8ff,()=>!!olG().poseidon,'Die Flutwand am Götterpfad fällt in sich zusammen. Der Weg nach oben ist frei!');
  owBar(B,.62,0xffb040,()=>!!olG().ares,'Der Schildwall auf dem Kriegsfeld öffnet sich. Weiter zum Gipfel!');
  for(const k of OWK.ol)owKfire(B,k);
  for(const c of OWC.ol){const p=owCampPos('ol',c);owFire(B,p,0xffa040,.9);B.poi.push([c.n,p[0],p[1],'camp']);}
  /* Pflanzen: Olivenbäume, Zypressen, Macchia, Mohn und Lavendel, Säulenreste */
  const Z=[[...OL_CAMP,16],[...OL_ARR,8],[0,-80,150],[...OL_TEMPLE,30],[...kf,22],...OWC.ol.map(c=>[...owCampPos('ol',c),10]),...OWK.ol.map(k=>[...owKPos('ol',k),6]),[...owSp('ol',.06,.4),12],[...owSp('ol',.62,.4),12]];
  const A=owVeg(B,'ol',Z,(lx,lz,x,y,z,s,add,hsl,prop)=>{if(s>1.1&&y>4&&Math.hypot(lx-mc[0],lz-mc[1])<OWD.ol.C.R0-4&&Math.random()<.05){add('crag',[x,y-1,z,R(3,7),R(4,10),R(3,7),R(0,6),R(-.4,.4),R(-.4,.4)],hsl(.09,.04,R(.6,.74)));return;}if(y<.4||s>.9)return;const rd=Math.random(),mx=lx-mc[0],mz=lz-mc[1],r=Math.hypot(mx,mz),ramp=r<OWD.ol.C.R0&&y>2;
    if(ramp){const sp=owSpiral(r,Math.atan2(mx,mz),OWD.ol.C);if(!sp||sp.top)return;
      if(sp.f<.07&&rd<.12){add('rock',[x,y+.4,z,R(1.2,2.2),R(.7,1.3),R(1.2,2.2),R(0,6)],hsl(.1,.05,R(.72,.84)));return;}
      if(sp.f>.7&&sp.f<.79&&rd<.18){add('rock',[x,y+.8,z,R(1.6,3.2),R(1.2,2.6),R(1.6,3.2),R(0,6)],hsl(.1,.05,R(.6,.74)));return;}
      if(sp.f>.5&&rd<.014){const h=R(9,15);add('cyp',[x,y+h*.5,z,R(.9,1.3),h,R(.9,1.3),R(0,6)],hsl(R(.3,.36),R(.35,.5),R(.14,.2)));prop(lx,lz,.6);return;}
      if(rd<.025){add('bush',[x,y+.4,z,R(.8,1.6),R(.6,1),R(.8,1.6),R(0,6)],hsl(R(.22,.3),.4,R(.38,.48)));return;}
      if(rd<.06)add('flower',[x,y+.25,z,.16,.16,.16,R(0,6)],Math.random()<.5?0xd8302a:0x9a6ad8);else if(rd<.16)add('tuft',[x,y+.3,z,R(.2,.35),R(.4,.8),R(.2,.35),R(0,6)],hsl(R(.15,.2),.5,R(.42,.55)));return;}
    if(Math.max(Math.abs(lx),Math.abs(lz))>440){if(rd<.03)add('rock',[x,y+.6,z,R(1.5,3.5),R(1,2),R(1.5,3.5),R(0,6)],hsl(.1,.05,R(.66,.8)));return;}
    if(y<1.4&&lx>250)return;
    const grove=owNz(lx*.45+12,lz*.45-30);
    if(grove>.2&&rd<.045){const h=R(4.5,7.5);add('trunk',[x,y+h*.28,z,R(.32,.45),h*.56,R(.32,.45),R(0,6),R(-.15,.15),R(-.15,.15)]);for(let q=0;q<4;q++){const a=q/4*TAU+R(0,1),rr=q?h*R(.2,.32):0;
      add('crown',[x+Math.sin(a)*rr,y+h*R(.66,.86),z+Math.cos(a)*rr,h*R(.24,.32),h*R(.16,.22),h*R(.24,.32),R(0,6)],hsl(R(.2,.26),R(.18,.28),R(.56,.66)));}prop(lx,lz,.6);return;}
    if(rd<.006){const h=R(10,17);add('cyp',[x,y+h*.5,z,R(.9,1.3),h,R(.9,1.3),R(0,6)],hsl(R(.3,.36),R(.35,.5),R(.14,.2)));prop(lx,lz,.6);return;}
    if(rd<.004){const lie=Math.random()<.5,h=R(3,6);add('col',[x,y+(lie?.7:h*.5),z,.75,h,.75,R(0,6),lie?PI/2:0,0],0xf0ece0);prop(lx,lz,1);return;}
    if(rd<.03){add('bush',[x,y+.4,z,R(.8,1.8),R(.6,1.1),R(.8,1.8),R(0,6)],hsl(R(.2,.3),.42,R(.38,.48)));return;}
    if(rd<.036){add('rock',[x,y+.3,z,R(.6,1.6),R(.4,1),R(.6,1.6),R(0,6)],hsl(.1,.05,R(.72,.86)));return;}
    if(rd<.1)for(let q=0;q<2;q++)add('flower',[x+R(-1.5,1.5),y+.25,z+R(-1.5,1.5),.15,.15,.15,R(0,6)],grove<-.3?0x9a6ad8:Math.random()<.6?0xd8302a:0xf4e8a0);
    else if(rd<.3)add('tuft',[x,y+.3,z,R(.2,.35),R(.4,.9),R(.2,.35),R(0,6)],hsl(R(.13,.19),.5,R(.42,.56)));});
  owInst(B,A,{trunk:G.tap,crown:G.dode,cyp:G.cone,col:G.cyl,bush:G.dode,rock:G.dode,flower:G.oct,tuft:G.cone4,crag:G.dode},{trunk:mt.bark,crown:mt.flat,cyp:mt.cone,col:mt.marble,bush:mt.flat,rock:mt.rock,flower:mt.flat,tuft:mt.tuft,crag:mt.rock});
  B.poi.push(['Lager des Hermes',...OL_CAMP,'town'],['Meerestempel des Poseidon',...OL_TEMPLE,'danger'],['Kriegsfeld des Ares',...kf,'danger'],['Thron des Zeus',...OL_ZEUS,'danger'],['Götterpfad',...owSp('ol',.02,.4),'city']);
  OWK.ol.forEach((k,i)=>B.poi.push([i?`Altar ${i}`:'Altar am Lager',...owKPos('ol',k),'water']));}
/* ---------- Gebiet betreten, verlassen, reisen ---------- */
function owEnter(id){const B=owBuild(id);OW.reg=id;F.owR=id;B.g.visible=true;if(riding)toggleBroom();OW.campT=0;
  if(id==='uw'){if(!F.olKe&&!(OW.boss&&OW.boss.hp>0))owKerb();else if(F.olKe)owKerbDeco(B);}}
function owLeave(){const B=OW.B[OW.reg];if(B)B.g.visible=false;owDespawn();OW.reg=null;F.owR=null;}
function owSync(){if(IR.on)return;const reg=player.pos.x>13000?(player.pos.z<0?'uw':'ol'):null;if(reg===OW.reg)return;if(OW.reg)owLeave();if(reg)owEnter(reg);}
function owGo(id,pt,o){o=o||{};const D=OWD[id];owGrid(D);if(IR.on){const R_=IR.rooms[IR.on];R_.g.visible=false;IR.on=null;if(R_.leave)R_.leave(R_);}if(riding)toggleBroom();
  const x=D.cx+pt[0],z=D.cz+pt[1],gy=owH(x,z);player.pos.set(x,gy+(o.drop||.3),z);player.vy=0;player.check.set(x,gy+.3,z);if(o.ry!==undefined){player.rot=o.ry;camYaw=o.ry+PI;}camPitch=.28;
  flash(o.col||'#000',.8);OW.lp.delete(player.pos);owSync();}
function owHome(){if(OW.boss&&OW.boss.hp>0)owKerbReset();const x=HERM.x+2,z=HERM.z+3;player.pos.set(x,H(x,z)+.3,z);player.vy=0;player.check.copy(player.pos);flash('#ffffff',.8);sfx('wake');owSync();save();
  toast('Zurück in Butterbühl. Hermes auf dem Marktplatz bringt dich jederzeit wieder hin.');}
function owTravel(){const c=F.ol|0;sfx('wake');if(c<=1||c>=4)owGo('ol',OL_SUM,{col:'#ffffff',ry:PI});else if(c===2)owGo('uw',owCp('uw'),{col:'#0a2a1a',ry:PI});else owGo('ol',owCp('ol'),{col:'#ffffff',ry:PI*.75});}
function owArena(id,pt,ry){const D=OWD[OW.reg||'ol'],R_=IR.rooms[id];if(!R_)return;R_.out={x:D.cx+pt[0],z:D.cz+pt[1],ry:ry||0};flash('#ffffff',.8);enterRoom(id);}
function owBanish(){F.ol=2;F.owCp=F.owCp||{};F.owCp.uw=UW_LAND;save();flash('#ffffff',1);sfx('thunder');CB.shake=Math.max(CB.shake,1.2);olBoltFx(player.pos.x,player.pos.z,0xe8f6ff);
  if(typeof agBanner==='function')agBanner('VERBANNT','In die Unterwelt, wo ein Hut niemanden gefährdet','#7dff9a',4);
  setTimeout(()=>{owGo('uw',UW_LAND,{drop:70,col:'#000',ry:PI});setTimeout(()=>{if(OW.reg==='uw'&&!F.olEl)talkElpis();},4200);},900);}
function owEscape(){if(!olG().hades){toast('Das Licht ist zu weit weg.');return;}F.ol=Math.max(F.ol|0,3);F.owCp=F.owCp||{};F.owCp.ol=OL_ARR;save();sfx('levelup');
  owGo('ol',OL_ARR,{col:'#ffffff',ry:PI*.75});if(typeof agBanner==='function')agBanner('DER AUFSTIEG','Kämpf dich den Olymp hinauf','#bfe8ff',4);setTimeout(()=>{if(!F.olHc)talkHermesCamp();},1600);}
function owFerry(){const B=OW.B.uw;if(!B||!B.ch||OW.ferry)return;const out=OW.side!=='in';OW.ferry={t:0,z0:out?116:98,z1:out?98:116};B.ch.rotation.y=out?PI:0;state='cine';$('prompt').hidden=true;sfx('hum');}
function owFerryTick(dt){const f=OW.ferry,B=OW.B.uw,D=OWD.uw;if(!f||!B)return;f.t+=dt;const k=smooth(0,1,f.t/4.5),z=f.z0+(f.z1-f.z0)*k;B.ch.position.set(D.cx,-.9+Math.sin(time*2)*.06,D.cz+z);
  player.pos.set(D.cx+.9,B.ch.position.y+.45,D.cz+z);player.vy=0;player.rot=f.z1<f.z0?PI:0;if(typeof hero!=='undefined'&&hero)hero.position.copy(player.pos);
  if(f.t>4.8){OW.ferry=null;const inn=f.z1<f.z0;OW.side=inn?'in':'out';const lz=inn?86:130;player.pos.set(D.cx+2,owH(D.cx+2,D.cz+lz)+.3,D.cz+lz);player.check.copy(player.pos);OW.lp.delete(player.pos);state='play';
    toast(inn?'Die Insel des Hades. Irgendwo bellt etwas. Dreimal.':'Zurück auf den Asphodeloswiesen.');}}
/* Tod in der Götterwelt: Rücksetzpunkt statt Brunnen */
{const _h=hurt;hurt=function(n){if(!OW.reg||state!=='play'){_h(n);return;}player.hp+=1e5;_h(n);player.hp-=1e5;updHUD();if(player.hp<=0)owDeath();};}
function owDeath(){state='cine';$('prompt').hidden=true;flash('#000',1);sfx('rumble');
  setTimeout(()=>{if(IR.on){const R_=IR.rooms[IR.on];R_.g.visible=false;IR.on=null;if(R_.leave)R_.leave(R_);}if(typeof GD!=='undefined'&&GD.e)godClear();if(OW.boss&&OW.boss.hp>0)owKerbReset();
    player.hp=player.maxHp;shots.forEach(s=>world.remove(s.m));shots=[];const id=F.owR||OW.reg||'uw';OW.ferry=null;owGo(id,owCp(id),{ry:PI});state='play';
    toast(id==='uw'?'Elpis leuchtet dich zurück. Du erwachst am letzten Seelenfeuer.':'Du erwachst am letzten Altar.');updHUD();save();},1400);}
{const _ba=buildAll;buildAll=function(...a){const r=_ba(...a);OW.B={};OW.cs={};OW.amb=[];OW.adds=[];OW.reg=null;OW.boss=null;OW.ferry=null;OW.kdeco=null;OW.pend=1;return r;};}
/* ---------- Himmel, Licht, Gebietsnamen ---------- */
function owZone(){const D=OWD[OW.reg],lx=player.pos.x-D.cx,lz=player.pos.z-D.cz,y=player.pos.y;
  if(OW.reg==='uw'){const r=Math.hypot(lx,lz);if(r<93)return'Die Insel des Hades';if(r<127&&y<2)return'Am Styx';const sp=owSpiral(r,Math.atan2(lx,lz),D.C);if(sp&&sp.top)return'Am Rand der Unterwelt';if(sp&&y>2)return'Der Schlund';return'Die Asphodeloswiesen';}
  const mx=lx-D.mc[0],mz=lz-D.mc[1],r=Math.hypot(mx,mz);if(y>150&&r<165)return'Der Gipfel des Olymp';if(r<D.C.R0&&y>4){const k=owKF();return Math.hypot(lx-k[0],lz-k[1])<70?'Das Kriegsfeld':'Der Götterpfad';}
  if(lx>270)return'Die Bucht des Poseidon';return'Die Olivenhaine am Fuß des Olymp';}
{const _rt=regionTarget;regionTarget=function(){if(!OW.reg||IR.on){_rt();return;}
  if(OW.reg==='uw'){tgt.top.set('#010503');tgt.mid.set('#061a10');tgt.bot.set('#0e3a22');tgt.sc.set('#5aff9a');tgt.fog.set('#08180f');tgt.sp=0;tgt.st=.6;tgt.storm=0;tgt.fn=25;tgt.ff=340;}
  else{tgt.top.set('#2a5ad0');tgt.mid.set('#8ab8f0');tgt.bot.set('#fff2dc');tgt.sc.set('#fff4d0');tgt.fog.set('#cfdcee');tgt.sp=0;tgt.st=0;tgt.storm=0;tgt.fn=150;tgt.ff=500;}
  const n=owZone();if(curReg!==n){curReg=n;$('region').textContent=n;}};}
{const _dn=dayNight;dayNight=function(dt){_dn(dt);if(!OW.reg||IR.on)return;const uw=OW.reg==='uw';
  if(skyU){skyU.a.value.copy(cur.top);skyU.b.value.copy(cur.mid);skyU.c.value.copy(cur.bot);skyU.st.value=cur.st;}scene.fog.color.copy(cur.fog);scene.fog.near=cur.fn;scene.fog.far=cur.ff;
  if(hemi){hemi.color.set(uw?0x6a9a80:0xffffff);hemi.groundColor.set(uw?0x10201a:0xa09888);}if(WORLD.dir){WORLD.dir.intensity=uw?.22:.9;WORLD.dir.color.set(uw?0x9affc0:0xfff2dc);}
  if(typeof rainPts!=='undefined'&&rainPts)rainPts.visible=false;if(WORLD.skySun&&WORLD.skySun.g)WORLD.skySun.g.visible=!uw;OW.sunOff=uw;};}
ANIM.owSonne=()=>{if(!OW.reg&&OW.sunOff){OW.sunOff=false;if(WORLD.skySun&&WORLD.skySun.g)WORLD.skySun.g.visible=true;}};
/* ---------- Karte und Minikarte ---------- */
{const _cv=clampView;clampView=function(){if(!OW.reg){_cv();return;}const D=OWD[OW.reg];mapView.z=Math.min(24,Math.max(3,mapView.z));const lim=Math.max(0,D.S/2-1500/mapView.z);
  mapView.cx=Math.max(D.cx-lim,Math.min(D.cx+lim,mapView.cx));mapView.cz=Math.max(D.cz-lim,Math.min(D.cz+lim,mapView.cz));};}
{const _om=openMap;openMap=function(){const was=mapOpen;_om();if(!was&&mapOpen&&OW.reg){mapView.z=3;mapView.cx=OWD[OW.reg].cx;mapView.cz=OWD[OW.reg].cz;clampView();drawBigMap();}};}
function owIcon(c,a,b,col,shape,k,lw){c.fillStyle=col;c.strokeStyle='#000';c.lineWidth=lw;c.beginPath();if(shape==='d'){c.moveTo(a,b-k);c.lineTo(a+k,b);c.lineTo(a,b+k);c.lineTo(a-k,b);c.closePath();}else c.arc(a,b,k*.7,0,7);c.fill();c.stroke();}
const owPoiCol=t=>t==='danger'?'#e8402a':t==='water'?'#5affb0':t==='town'||t==='city'?'#ffc83d':t==='camp'?'#ff9a4a':'#e8dcff';
{const _db=drawBigMap;drawBigMap=function(){if(!OW.reg){_db();return;}const B=OW.B[OW.reg],D=OWD[OW.reg],Wd=mc.width,Hh=mc.height,s=mapScale(),dpr=Wd/mc.clientWidth,fs=n=>Math.round(n*dpr)+'px';
  mx.fillStyle=OW.reg==='uw'?'#020604':'#0a1420';mx.fillRect(0,0,Wd,Hh);const[ox,oy]=w2m(D.cx-D.S/2,D.cz-D.S/2);mx.imageSmoothingEnabled=true;if(B&&B.map)mx.drawImage(B.map,ox,oy,D.S*s,D.S*s);
  mx.textAlign='center';mx.textBaseline='middle';
  for(const p of(B&&B.poi)||[]){if(p[3]==='camp'&&mapView.z<4)continue;const[a,b]=w2m(D.cx+p[1],D.cz+p[2]);owIcon(mx,a,b,owPoiCol(p[3]),p[3]==='camp'?'c':'d',(p[3]==='camp'?4:6)*dpr,1.5*dpr);
    mx.font=`${fs(p[3]==='camp'?10:12)} 'Alegreya Sans', sans-serif`;mx.lineWidth=3*dpr;mx.strokeStyle='#000';mx.strokeText(p[0],a,b+13*dpr);mx.fillStyle=p[3]==='danger'?'#ffb0a0':'#fff';mx.fillText(p[0],a,b+13*dpr);}
  for(const[x,z]of questTargets()){const[a,b]=w2m(x,z);mx.strokeStyle='#ffd23a';mx.lineWidth=2*dpr;mx.beginPath();mx.arc(a,b,(7+Math.sin(time*4)*2)*dpr,0,7);mx.stroke();mx.fillStyle='#ffd23a';mx.beginPath();mx.arc(a,b,3*dpr,0,7);mx.fill();}
  for(const m of markers){if(!m.ch||!m.g.parent)continue;const wp=m.g.getWorldPosition(new THREE.Vector3());if(Math.abs(wp.x-D.cx)>D.S/2||Math.abs(wp.z-D.cz)>D.S/2)continue;const[a,b]=w2m(wp.x,wp.z);qBadge(mx,a,b,m.ch,9*dpr,dpr);}
  for(const r of remotes.values()){if(Math.abs(r.tp.x-D.cx)>D.S/2||Math.abs(r.tp.z-D.cz)>D.S/2)continue;const c=CLS[r.cl]||CLS.magier,[a,b]=w2m(r.tp.x,r.tp.z);plArrow(mx,a,b,r.rot,c.c,9*dpr,2*dpr);}
  if(F.wp){const[a,b]=w2m(F.wp[0],F.wp[1]);owIcon(mx,a,b,'#7dffea','d',8*dpr,1.5*dpr);}
  const[pa,pb]=w2m(player.pos.x,player.pos.z);mx.save();mx.translate(pa,pb);mx.rotate(-player.rot+PI);const k=9*dpr;mx.fillStyle='#5ff3ff';mx.strokeStyle='#000';mx.lineWidth=2*dpr;mx.beginPath();mx.moveTo(0,-k);mx.lineTo(k*.7,k*.8);mx.lineTo(-k*.7,k*.8);mx.closePath();mx.fill();mx.stroke();mx.restore();
  mx.font=`${fs(16)} Metamorphous, Georgia`;mx.fillStyle='#ffc83d';mx.fillText(OW.reg==='uw'?'Die Unterwelt':'Der Olymp',Wd/2,16*dpr);
  $('mapInfo').textContent=(OW.reg==='uw'?`Obolen: ${F.olOb|0}/3 · Seelenfeuer: ${OWK.uw.filter(k=>(F.owLit||{})[k.id]).length}/${OWK.uw.length}`:`Altäre: ${OWK.ol.filter(k=>(F.owLit||{})[k.id]).length}/${OWK.ol.length}`)+' · Klick setzt einen Wegpunkt';};}
{const _dm=drawMap;drawMap=function(){if(!OW.reg){_dm();return;}const B=OW.B[OW.reg],D=OWD[OW.reg],s=.5,c=mctx;c.clearRect(0,0,150,150);c.save();c.beginPath();c.arc(75,75,75,0,7);c.clip();c.fillStyle='#000';c.fillRect(0,0,150,150);
  if(B&&B.map){const ppm=B.map.width/D.S,sw=150/s*ppm;c.imageSmoothingEnabled=true;c.drawImage(B.map,(player.pos.x-D.cx+D.S/2)*ppm-sw/2,(player.pos.z-D.cz+D.S/2)*ppm-sw/2,sw,sw,0,0,150,150);}
  const toM=(x,z)=>[75+(x-player.pos.x)*s,75+(z-player.pos.z)*s];
  for(const m of markers){if(!m.ch||!m.g.parent)continue;const wp=m.g.getWorldPosition(new THREE.Vector3()),[a,b]=toM(wp.x,wp.z);if(Math.hypot(a-75,b-75)>68)continue;qBadge(c,a,b,m.ch,6.5,1);}
  for(const[x,z]of questTargets()){let[a,b]=toM(x,z);const dx=a-75,dy=b-75,d=Math.hypot(dx,dy);if(d>66){a=75+dx/d*66;b=75+dy/d*66;}c.fillStyle='#ffd23a';c.strokeStyle='#3a1a00';c.lineWidth=2;c.beginPath();c.arc(a,b,4,0,7);c.fill();c.stroke();}
  if(F.wp){let[a,b]=toM(F.wp[0],F.wp[1]);const dx=a-75,dy=b-75,d=Math.hypot(dx,dy);if(d>66){a=75+dx/d*66;b=75+dy/d*66;}owIcon(c,a,b,'#7dffea','d',6,1.5);}
  for(const r of remotes.values()){const[a,b]=toM(r.tp.x,r.tp.z);if(Math.hypot(a-75,b-75)>64)continue;plArrow(c,a,b,r.rot,(CLS[r.cl]||CLS.magier).c,6,1.5);}
  c.translate(75,75);c.rotate(-player.rot+PI);c.fillStyle='#5ff3ff';c.strokeStyle='#000';c.beginPath();c.moveTo(0,-7);c.lineTo(5,6);c.lineTo(-5,6);c.closePath();c.fill();c.stroke();c.restore();};}
/* ---------- Gespräche ---------- */
function talkElpis(){const n='Elpis';
  if(!F.olEl){F.olEl=1;dialog([[N.nar,'Alles ist grau. Grauer Boden, graue Blumen, grauer Himmel. Nur ein winziges Licht schwirrt vor Fennicks Nase herum.'],[n,'Psst. Hier unten. Nein, kleiner. Noch kleiner.'],[N.fen,'Ein … Glühwürmchen?'],
    [n,'Elpis. Die Hoffnung. Als Pandora damals ihre Kiste zugeknallt hat, bin ich als Einzige drin geblieben. Und irgendwie hier unten gelandet. Lange Geschichte.'],
    [n,'Du willst hier raus, oder? Alle wollen hier raus. Aber du bist der Erste, der dabei einen Hut trägt. Das gefällt mir.'],
    [n,'Der einzige Weg nach oben ist der Schlund: der Felspfad, der sich an der Trichterwand bis zum Rand hinaufwindet. Aber Hades hat ihn mit Seelenfeuer versiegelt. Nur er selbst kann das Siegel lösen.'],
    [n,'Und Hades wohnt auf der Insel mitten im Styx. Über den Styx fährt nur Charon. Und Charon fährt nicht umsonst: drei Obolen, keine Ausnahmen.'],
    [n,'Die Schattenhauptleute in den Lagern auf den Wiesen tragen welche bei sich. Hol sie dir. Ich fliege mit und leuchte dir den Weg.'],[N.fen,'Danke, Elpis.'],
    [n,'Und falls du mal nach Hause musst: Hinter mir steht das Traumtor. Ein Schritt hindurch, und du träumst dich nach Butterbühl. Hermes bringt dich dann wieder her.']],()=>{save();toast('Hol dir drei Obolen von den Schattenhauptleuten. Sie stehen auf der Karte (M).');});return;}
  dialog(say(n,olObj()));}
function talkCharon(){const n='Charon';if(OW.ferry)return;
  if(!F.olFe){if((F.olOb|0)<3){dialog([[n,'Hmm. Lebendig. Das ist ungewöhnlich. Und unhöflich.'],[n,`Drei Obolen für die Überfahrt. Du hast ${F.olOb|0}. Ich kann zählen. Ich zähle seit dreitausend Jahren.`],[N.fen,'Kann ich anschreiben lassen?'],[n,'Nein.']]);return;}
    dialog([[n,'Drei Obolen. Klimper, klimper.'],[n,'Lebende zahlen eigentlich doppelt. Aber du hast einen netten Hut. Steig ein.'],[n,'Und halt die Hände aus dem Wasser. Die Toten beißen.']],()=>{F.olFe=1;save();owFerry();});return;}
  dialog([[n,OW.side==='in'?'Zurück zu den Wiesen? Bezahlt ist bezahlt.':'Rüber zur Insel? Bezahlt ist bezahlt.']],()=>owFerry());}
const OW_ARRIVE=()=>[[N.nar,'Fennick zieht sich durch einen Felsspalt. Licht. Echtes Licht. Es riecht nach Oliven und Meer. Und über ihm, höher als alle Wolken, steht der Olymp.'],
  [NG.he,'DU?! Du bist aus der Unterwelt geklettert? Das hat noch keiner geschafft! Na gut, Orpheus fast. Aber der hat sich umgedreht.'],
  [N.fen,'Ich hab mich nicht umgedreht. Ich hatte zu viel Angst vor dem, was hinter mir war.'],
  [NG.he,'Papa wird schäumen. Hör zu: Der Götterpfad windet sich zweimal um den Berg bis zum Gipfel. Unten an der Bucht im Osten wohnt Onkel Poseidon. Er hat den Pfad mit einer Flutwand gesperrt.'],
  [NG.he,'Auf halber Höhe hält mein Bruder Ares das Kriegsfeld. Und ganz oben … na, du weißt, wer ganz oben sitzt.'],
  [NG.he,'Ich darf dir nicht helfen. Offiziell. Inoffiziell: Hier am Lager steht ein Wolkentor nach Butterbühl. Und die Altäre am Weg merken sich, wo du warst.']];
function talkHermesCamp(){const n=NG.he;if(!F.olHc&&(F.ol|0)>=3){F.olHc=1;dialog(OW_ARRIVE(),()=>{save();toast(olG().poseidon?'Steig den Götterpfad hinauf.':'Fordere Poseidon im Meerestempel an der Bucht heraus.');});return;}
  dialog([[n,!olG().poseidon?'Onkel Poseidon wohnt im Meerestempel an der Bucht im Osten. Er hasst Leute, die hoch stehen.':!olG().ares?'Ares stürmt geradeaus und hasst Wände. Lass ihn dagegen rennen.':'Oben wartet Papa. Ich drück dir die Daumen. Heimlich.'],
    [n,'Das Wolkentor hier bringt dich nach Butterbühl, wenn du eine Pause brauchst.']]);}
function talkHermesSum(){const n=NG.he,c=F.ol|0;dialog([[n,c<=1?'Benimm dich. Papa hat heute schlechte Laune. Eigentlich hat er immer schlechte Laune.':c>=4?'Du hast Papa auf den Hintern gesetzt. Das erzähle ich noch in tausend Jahren.':'Wie bist du so schnell hier hoch gekommen? Ach, egal.'],
  [n,'Das Wolkentor neben mir bringt dich nach Butterbühl.']]);}
function talkZeusOW(){const n=NG.ze,c=F.ol|0;
  if(c<=1){dialog([[n,'SO. DAS IST ER ALSO. DER STERBLICHE MIT DEM HUT.'],[N.fen,'Äh. Hallo. Schöner Berg.'],
    [n,'Du hast einen Sternenfresser zerrissen, der älter ist als meine Großeltern. Du hast ein Ding aus dem Nichts erschlagen, das selbst ich nicht ansehen mag.'],
    [n,'Die Schicksalsschwestern haben gesprochen: Ein Sterblicher mit Hut bringt den Himmel ins Wanken. Ich habe einmal Titanen vom Himmel gestoßen, kleiner Mann. Ich warte nicht, bis es wieder passiert.'],
    [N.fen,'Ich will gar nichts ins Wanken bringen! Ich will nur, dass Sol nicht mehr so komisch guckt.'],[NG.ar,'Lass mich ihn zerquetschen, Vater! Nur ein kleines bisschen!'],[NG.po,'Ertränken wäre sauberer.'],
    [n,'Ruhe! Niemand zerquetscht hier irgendwen. Ich bin ein gerechter Gott.'],
    [n,'Aber frei herumlaufen lasse ich dich auch nicht. Es gibt einen Ort, an dem ein Hut nichts ins Wanken bringen kann. Dort gefährdest du niemanden. Nicht uns. Und nicht deine Leute unten in Butterbühl.'],
    [NG.ha,'Bruder … du meinst doch nicht etwa …'],[n,'Doch. Die Unterwelt. Er gehört dir, Hades.'],[NG.ha,'Wie großzügig. Ich mochte Hüte schon immer.'],
    [NG.he,'Papa, das ist ein bisschen viel für einen Hut …'],[n,'SCHWEIG, HERMES.'],
    [N.nar,'Zeus hebt die Hand. Ein Blitz. Der Marmor unter Fennicks Füßen zerspringt wie dünnes Eis, und er fällt. Und fällt. Und fällt.']],()=>owBanish());return;}
  if(c===3){if(!olG().poseidon||!olG().ares){dialog(say(n,'Wie bist du hier heraufgekommen? Egal. Erst Poseidon und Ares.'));return;}
    dialog([[n,'Du. DU. Aus der Unterwelt geklettert. An meinem Bruder vorbei, an seinem Hund vorbei, an Poseidon und an Ares vorbei.'],[N.fen,'Ich hab ja gesagt: Ich will nur Sol helfen.'],
      [n,'Dann zeig mir, ob die Weissagung lügt. Komm mit auf den Gipfel über dem Gipfel. Dort oben gibt es keine Weissagungen. Nur Donner.']],()=>owArena('gipfel',OL_ZEUS_OUT,PI));return;}
  if(c>=4){dialog([[n,'Hm. Der Hut. Weißt du, ich habe mir auch einen bestellt. Hera sagt, er steht mir nicht.'],[n,'Geh zu Sol. Die Fratze wartet nicht.']]);return;}
  dialog(say(n,'…'));}
/* Hermes auf dem Marktplatz bringt dich an den richtigen Ort */
olUp=function(){owTravel();};
{const _th=talkHermes;talkHermes=function(){const c=F.ol|0;
  if(c===2){dialog([[NG.he,'Runter in die Unterwelt? Eigentlich darf ich da keine Lebenden absetzen.'],[NG.he,'Aber ich hab dich nie gesehen. Und du mich auch nicht. Halt den Hut fest.']],()=>setTimeout(owTravel,300));return;}
  if(c===3){dialog([[NG.he,'Zurück an den Fuß des Olymp? Na los. Papa guckt gerade woanders hin.']],()=>setTimeout(owTravel,300));return;}_th();};}
/* Nach einem Götterkampf (Aufruf aus godWin in 48-olymp) */
function owGodWon(id){if(id==='hades')setTimeout(()=>dialog([[NG.ha,'Du willst wieder hinauf? Meinetwegen. Ich habe das Siegel am Schlund gelöst.'],[NG.ha,'Aber der Weg ist lang, und meine Furien sind nachtragend.'],
    [NG.ha,'Wir sehen uns wieder, Hut. Alle sehen sich irgendwann bei mir.']],()=>toast('Verlass den Palast und kämpf dich den Schlund hinauf. Der Aufstieg beginnt im Westen der Wiesen.')),900);
  else if(id==='poseidon')setTimeout(()=>toast('Die Flutwand am Götterpfad ist gefallen. Steig den Berg hinauf!'),1200);
  else if(id==='ares')setTimeout(()=>toast('Der Schildwall ist offen. Weiter zum Gipfel!'),1200);}
/* ---------- Quest ---------- */
olObj=function(){const c=F.ol|0,g=olG();
  if(c===0)return player.lv<OL_LV?`Hermes wartet auf dem Marktplatz (Karte: „Hermes · Zum Olymp“). Er holt dich erst ab Stufe ${OL_LV} ab – du bist Stufe ${player.lv}.`:'Sprich mit Hermes auf dem Marktplatz. Er bringt dich zum Olymp.';
  if(c===1)return'Tritt auf dem Gipfel des Olymp vor Zeus und seinen Thron.';
  if(c===2){if(!g.hades){if(!F.olFe)return(F.olOb|0)<3?`Zeus hat dich in die Unterwelt verbannt. Hol dir Charons Fährgeld: Besiege die Schattenhauptleute in den Lagern der Asphodeloswiesen (Obolen ${F.olOb|0}/3).`:'Du hast drei Obolen. Bezahl Charon am Anleger im Süden des Styx.';
      if(!F.olKe)return'Setz mit Charon zur Insel über und besiege Kerberos, den Wächter vor dem Palast.';return'Betritt den Palast des Hades und stell dich dem Herrn der Unterwelt.';}
    const n=OWK.uw.filter(k=>(F.owLit||{})[k.id]).length;return`Das Siegel ist gebrochen. Kämpf dich den Schlund hinauf (Seelenfeuer ${n}/${OWK.uw.length}). Ganz oben wartet das Licht der Oberwelt.`;}
  if(c===3){if(!g.poseidon)return'Du stehst am Fuß des Olymp. Poseidon versperrt den Götterpfad mit einer Flutwand: Fordere ihn im Meerestempel an der Bucht heraus.';
    if(!g.ares)return'Steig den Götterpfad hinauf. Auf halber Höhe hält Ares das Kriegsfeld und seinen Schildwall.';return'Ganz oben wartet Zeus. Tritt vor seinen Thron.';}
  return'Der Olymp hat dich anerkannt.';};
function owTarget(){const c=F.ol|0,g=olG(),W=(id,p)=>owW(id,p),H0=[HERM.x,HERM.z];
  if(c===0)return H0;if(c>=4)return null;if(c===1)return OW.reg==='ol'?W('ol',OL_ZEUS):H0;
  if(c===2){if(OW.reg!=='uw')return H0;let t,isl;
    if(!g.hades){if(!F.olFe&&(F.olOb|0)<3){let best=null,bd=1e9;for(const k of OWC.uw){if(!k.cap||(F.olObC||{})[k.id])continue;const p=W('uw',owCampPos('uw',k)),d=Math.hypot(p[0]-player.pos.x,p[1]-player.pos.z);if(d<bd){bd=d;best=p;}}return best;}
      if(!F.olFe)return W('uw',[0,128]);t=F.olKe?UW_DOOR:[0,42];isl=true;}
    else{const k=OWK.uw.find(k=>!(F.owLit||{})[k.id]);t=k?owKPos('uw',k):owUwExit();isl=false;}
    const D=OWD.uw,pin=Math.hypot(player.pos.x-D.cx,player.pos.z-D.cz)<93;if(pin!==isl)return W('uw',pin?[0,88]:[0,128]);return W('uw',t);}
  if(OW.reg!=='ol')return H0;if(!g.poseidon)return W('ol',OL_TEMPLE);if(!g.ares)return W('ol',owKF());return W('ol',OL_ZEUS);}
{const _qt=questTargets;questTargets=function(){const tq=trackedQ();if((tq&&tq.t==='Der Zorn des Olymp')||(OW.reg&&(F.ol|0)>=1&&(F.ol|0)<=3)){const t=owTarget();return t?[t]:[];}return _qt();};}
{const _mf=markFor;markFor=function(id){const c=F.ol|0,g=olG();
  if(id==='zeus_ow')return c===1||(c===3&&g.ares&&g.poseidon)?'!':'';if(id==='elpis')return!F.olEl&&c===2?'!':'';if(id==='charon')return c===2&&!F.olFe&&(F.olOb|0)>=3?'!':'';
  if(id==='hermes_c')return c===3&&!F.olHc?'!':'';if(id==='hermes_s'||id==='ares_ow'||id==='poseidon_ow'||id==='hades_ow')return'';return _mf(id);};}
/* ---------- Takt ---------- */
ANIM.goetterwelt=dt=>{if(state==='title'||!F)return;
  if(OW.pend){OW.pend=0;if(F.owR&&!IR.on&&player.pos.x>1700&&player.pos.x<13000)owGo(F.owR,owCp(F.owR),{ry:PI});}
  owSync();if(!OW.reg)return;const B=OW.B[OW.reg];if(!B)return;OW.t+=dt;
  for(const o of B.spin){o.rotation.y+=dt*.8;}owBarTick(B);
  if(OW.reg==='uw'){if(B.styx)B.styx.material.color.setHSL(.4,.6,.1+Math.sin(OW.t*.8)*.02);
    for(const s of B.souls){s.a+=s.v*dt;s.s.position.x=OWD.uw.cx+Math.sin(s.a)*s.r;s.s.position.z=OWD.uw.cz+Math.cos(s.a)*s.r;s.s.position.y=-.6+Math.sin(OW.t*1.5+s.ph)*.4;}
    if(B.el)B.el.position.y=B.elY+Math.sin(OW.t*2)*.3;
    if(B.spark){B.spark.visible=!!F.olEl&&!IR.on;if(B.spark.visible){const a=OW.t*1.3,tx=player.pos.x+Math.sin(a)*1.6,tz=player.pos.z+Math.cos(a)*1.6;B.spark.position.x+=(tx-B.spark.position.x)*Math.min(1,dt*3);B.spark.position.z+=(tz-B.spark.position.z)*Math.min(1,dt*3);B.spark.position.y+=(player.pos.y+2.6+Math.sin(a*2)*.3-B.spark.position.y)*Math.min(1,dt*3);}}
    owFerryTick(dt);}
  else{if(B.sea)B.sea.material.opacity=.8+Math.sin(OW.t*.7)*.03;const on=(F.ol|0)===1;if(B.gods)for(const v of B.gods){v.visible=on;}
    if(!on&&B.gods&&!B.godsGone){B.godsGone=1;inter=inter.filter(i=>!(i.id==='ares_ow'||i.id==='poseidon_ow'||i.id==='hades_ow'));}}
  if(state==='play')owCamps(dt);};
