/* Der Fluch der Sonnenfratze — 60-goetterzorn.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Götterzorn: Geschossmuster für Zeus, Hades, Ares und Poseidon =====
   Zusätzlich zu ihren eigenen Angriffen weben die vier Götter dichte Muster aus Kugeln und Strahlen, immer mit Lücken:
   Zeus: Blitzgitter (zwischen die Linien stellen), Donnerkreuz (drehende Strahlen, drüberspringen), Funkenringe, Sternenkäfig.
   Poseidon: Wellenwände mit wandernder Lücke, Blasenspirale, Gischtfächer, Mahlstrom vom Rand.
   Hades: Seelenkäfig, Knochenstacheln in Reihen, Doppelspirale, jagende Totenköpfe.
   Ares: Speerwände, Klingenwirbel (fliegen raus und kommen zurück), Salven, Kriegskreuz.
   Kugeln fliegen in Hüfthöhe: Mit einem Sprung kommt man über einzelne Kugeln. Hohe Blitzstrahlen kann man nicht überspringen.
   Jede Phase wird dichter und schneller. Nach jedem Muster folgt eine kurze Pause; die Erschöpfungsfenster der Götter bleiben. */
const GZ={b:[],beams:[],q:[],clk:0,cd:5,last:null,e:null,said:{},mats:{}};
const GZ_GEO=new THREE.SphereGeometry(1,10,8),GZ_BOX=new THREE.BoxGeometry(1,1,1);
function gzMat(col,op){const k=col+':'+(op||1);return GZ.mats[k]||(GZ.mats[k]=new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:op||.95,blending:(op||1)<.9?THREE.AdditiveBlending:THREE.NormalBlending,depthWrite:false}));}
function gzSay(k,t){if(GZ.said[k])return;GZ.said[k]=1;toast(t);}
function gzRoom(){const G_=GODS[GD.id];return G_&&IR.rooms[G_.room];}
function gzAt(dt,fn){GZ.q.push({at:GZ.clk+dt,fn});}
/* ---------- Kugeln ---------- */
function gzShot(x,z,vx,vz,col,o){o=o||{};const m=new THREE.Mesh(GZ_GEO,gzMat(col));const s=o.s||.5;m.scale.set(s,s,o.sz||s);m.position.set(x,o.y||1.1,z);world.add(m);
  const b={m,x,z,y:o.y||1.1,vx,vz,t:0,life:o.life||7,wait:o.wait||0,acc:o.acc||0,home:o.home||0,spin:o.spin||0,f:o.f||.06,r:o.r||s,ret:o.ret,orb:o.orb,el:!!o.sz};b.m.visible=true;GZ.b.push(b);return b;}
function gzRing(x,z,n,sp,col,o){o=o||{};const off=o.off||0,gap=o.gap||0,ga=o.ga||0;for(let k=0;k<n;k++){if(gap&&((k-ga+n)%n)<gap)continue;const a=off+k/n*TAU;gzShot(x+Math.sin(a)*(o.r0||0),z+Math.cos(a)*(o.r0||0),Math.sin(a)*sp,Math.cos(a)*sp,col,o);}}
/* ---------- Strahlen ---------- */
function gzBeam(x,z,ang,len,col,o){o=o||{};const m=new THREE.Mesh(GZ_BOX,gzMat(col,.25));m.visible=true;world.add(m);
  const B={m,x,z,ang,len,col,t:0,warn:o.warn||.9,dur:o.dur||.35,w:o.w||1.6,tall:!!o.tall,rot:o.rot||0,follow:o.follow||null,f:o.f||.1,hit:0};GZ.beams.push(B);gzBeamPose(B);return B;}
function gzBeamPose(B){const live=B.t>=B.warn,h=live?(B.tall?14:1.6):.08,w=live?B.w:.35;if(B.follow){B.x=B.follow.g.position.x;B.z=B.follow.g.position.z;}
  B.m.scale.set(B.len,h,w);B.m.rotation.y=B.ang-PI/2;B.m.position.set(B.x+Math.sin(B.ang)*B.len/2,live?h/2:.1,B.z+Math.cos(B.ang)*B.len/2);
  B.m.material=live?gzMat(B.col,.85):gzMat(B.col,.25+.2*Math.sin(time*20));}
/* ---------- Muster ---------- */
const GZP={
  /* ===== ZEUS ===== */
  gitter:(e,R_,ph)=>{const H_=R_.w/2-1,col=0xbfe8ff;for(let i=0;i<(ph===3?4:3);i++)gzAt(i*1.15,()=>{const vert=i%2===0,off=R(-3,3),step=ph===3?5.2:6;
      for(let s=-H_+off;s<=H_;s+=step){if(vert)gzBeam(R_.x+s,R_.z-H_,0,2*H_,col,{tall:true,warn:.95,dur:.3,w:1.3,f:.1});else gzBeam(R_.x-H_,R_.z+s,PI/2,2*H_,col,{tall:true,warn:.95,dur:.3,w:1.3,f:.1});}
      gzAt(.95,()=>{sfx('thunder');flash('#e8f4ff',.15);});});
    gzSay('gitter','Blitzgitter! Stell dich zwischen die leuchtenden Linien, bevor sie einschlagen.');return 4.8;},
  kreuz:(e,R_,ph)=>{const n=ph+1,a0=R(0,TAU),sp=(ph===3?1.15:.85)*(Math.random()<.5?1:-1);for(let k=0;k<n;k++)gzBeam(0,0,a0+k/n*TAU,44,0x9ad8ff,{follow:e,warn:1,dur:4.6,rot:sp,w:1.2,f:.09});
    gzSay('kreuz','Donnerkreuz! Die Strahlen drehen sich. Lauf mit ihnen oder spring im letzten Moment drüber.');return 5.8;},
  funken:(e,R_,ph)=>{const p=e.g.position;for(let i=0;i<3+ph;i++)gzAt(i*.55,()=>gzRing(p.x,p.z,14+ph*3,8+ph,0xe8f6ff,{off:i*.2,wait:.45,home:ph===3?.5:0,s:.45}));sfx('zap');return 3.6;},
  kaefig:(e,R_,ph)=>{const pp=player.pos;gzRing(pp.x,pp.z,28,-5.5,0xffe8a0,{r0:12,gap:4,ga:R(0,28)|0,wait:1.1,s:.5,life:3});if(ph===3)gzAt(1.2,()=>gzRing(player.pos.x,player.pos.z,24,-6,0xbfe8ff,{r0:12,gap:4,ga:R(0,24)|0,wait:.9,s:.5,life:3}));
    gzSay('kaefig','Ein Käfig aus Sternen schließt sich um dich! Lauf durch die Lücke oder spring über den Ring.');return ph===3?4.6:3.4;},
  /* ===== POSEIDON ===== */
  wand:(e,R_,ph)=>{const H_=R_.w/2-1,col=0x5ad8ff,nw=4+ph,ph0=R(0,TAU);const sx=Math.random()<.5;for(let i=0;i<nw;i++)gzAt(i*(1.05-ph*.1),()=>{const gc=Math.sin(ph0+i*.9)*(H_-6);
      for(let s=-H_;s<=H_;s+=2.1){if(Math.abs(s-gc)<3.4)continue;if(sx)gzShot(R_.x+s,R_.z-H_,0,9+ph,col,{s:.6});else gzShot(R_.x-H_,R_.z+s,9+ph,0,col,{s:.6});}sfx('mshot');});
    gzSay('wand','Wellenwände! Die Lücke wandert. Bleib in ihr.');return nw*(1.05-ph*.1)+2.5;},
  blasen:(e,R_,ph)=>{const p=e.g.position;let a=R(0,TAU);for(let i=0;i<22;i++)gzAt(i*.14,()=>{for(let k=0;k<ph+1;k++){const an=a+k/(ph+1)*TAU;gzShot(p.x+Math.sin(an)*4,p.z+Math.cos(an)*4,Math.sin(an)*2.5,Math.cos(an)*2.5,0x9af0ff,{s:.85,acc:1.5,life:6});}a+=.31;});
    gzSay('blasen','Blasenspirale! Die Blasen werden immer schneller. Weich früh aus.');return 4.4;},
  gischt:(e,R_,ph)=>{const p=e.g.position;for(let i=0;i<30;i++)gzAt(i*.1,()=>{const base=Math.atan2(player.pos.x-p.x,player.pos.z-p.z),a=base+Math.sin(i*.25)*1.1;for(const s of[-.12,0,.12])gzShot(p.x,p.z,Math.sin(a+s)*15,Math.cos(a+s)*15,0x7af0ff,{s:.4});});
    return 4.2;},
  mahlstrom:(e,R_,ph)=>{const n=30,H_=R_.w/2-2;for(let w=0;w<ph;w++)gzAt(w*1.3,()=>{const g0=R(0,n)|0;for(let k=0;k<n;k++){if(((k-g0+n)%n)<4)continue;const a=k/n*TAU;gzShot(R_.x+Math.sin(a)*H_,R_.z+Math.cos(a)*H_,-Math.sin(a)*6,-Math.cos(a)*6,0x2a9ad8,{s:.6,spin:.35,life:6,wait:.5});}sfx('rumble');});
    gzSay('mahlstrom','Mahlstrom! Das Meer strömt vom Rand nach innen. Such die Lücke im Wirbel.');return 2.5+ph*1.3;},
  /* ===== HADES ===== */
  seelen:(e,R_,ph)=>{for(let i=0;i<(ph===3?2:1);i++)gzAt(i*1.4,()=>{const pp=player.pos;gzRing(pp.x,pp.z,26,-5,0x3aff8a,{r0:11,gap:4,ga:R(0,26)|0,wait:1,s:.5,life:3});sfx('hum');});
    gzSay('seelen','Seelenkäfig! Grüne Seelen umzingeln dich. Raus durch die Lücke oder drüberspringen.');return ph===3?4.6:3.4;},
  knochen:(e,R_,ph)=>{const H_=R_.w/2-2;for(let l=0;l<2+ph;l++)gzAt(l*.6,()=>{const pp=player.pos,a=R(0,TAU),sx=pp.x+Math.sin(a)*H_*.8,sz=pp.z+Math.cos(a)*H_*.8,dx=pp.x-sx,dz=pp.z-sz,L=Math.hypot(dx,dz)||1;
      for(let k=0;k<14;k++)gzAt(k*.07,()=>{const x=sx+dx/L*k*3.2,z=sz+dz/L*k*3.2;if(Math.abs(x-R_.x)<H_&&Math.abs(z-R_.z)<H_)bdMark(x,z,1.7,.6,.07,0xd8ffe0,false);});});
    gzSay('knochen','Knochenstacheln brechen in Reihen aus dem Boden! Geh quer zur Reihe.');return 2.5+ph*.6;},
  doppel:(e,R_,ph)=>{const p=e.g.position;let a=0;for(let i=0;i<30;i++)gzAt(i*.12,()=>{for(const d of[1,-1])for(let k=0;k<ph;k++){const an=d*a+k/ph*TAU;gzShot(p.x,p.z,Math.sin(an)*9,Math.cos(an)*9,d>0?0x3aff8a:0x9affc0,{s:.45});}a+=.27;});
    gzSay('doppel','Doppelspirale! Zwei Spiralen drehen gegeneinander. Bleib weit weg, dort sind die Lücken größer.');return 4.6;},
  schaedel:(e,R_,ph)=>{const p=e.g.position;for(let k=0;k<3+ph*2;k++)gzAt(k*.3,()=>{const a=R(0,TAU);gzShot(p.x+Math.sin(a)*3,p.z+Math.cos(a)*3,Math.sin(a)*5,Math.cos(a)*5,0xb0ffb0,{s:.75,home:1.7,life:5,f:.08});});sfx('growl');
    gzSay('schaedel','Totenköpfe jagen dich! Lauf Haken, sie drehen nur langsam.');return 4.2;},
  /* ===== ARES ===== */
  speere:(e,R_,ph)=>{const H_=R_.w/2-1;for(let v=0;v<3+ph;v++)gzAt(v*.9,()=>{const ax=v%2===0,dir=Math.random()<.5?1:-1,gc=R(-H_+5,H_-5);
      for(let s=-H_;s<=H_;s+=2.6){if(Math.abs(s-gc)<3)continue;if(ax)gzShot(R_.x-dir*H_,R_.z+s,dir*(14+ph*2),0,0xffa040,{sz:1.6,s:.32});else gzShot(R_.x+s,R_.z-dir*H_,0,dir*(14+ph*2),0xffa040,{sz:1.6,s:.32});}sfx('swing');});
    gzSay('speere','Speerwände! Such die Lücke in jeder Reihe oder spring drüber.');return (3+ph)*.9+2;},
  klingen:(e,R_,ph)=>{const n=6+ph*2;for(let k=0;k<n;k++){const b=gzShot(0,0,0,0,0xff6a2a,{sz:1.2,s:.35,life:4.4,orb:{e,a:k/n*TAU,sp:(ph===3?2.6:2)*(k%2&&ph===3?-1:1)}});b.orb.r=2;}
    gzSay('klingen','Klingenwirbel! Die Klingen fliegen raus und kommen zurück. Halte Abstand oder geh ganz nah ran.');return 5;},
  salve:(e,R_,ph)=>{const p=e.g.position;for(let i=0;i<2+ph;i++)gzAt(i*.4,()=>{const L=bdLead(.7),a=Math.atan2(L.x-p.x,L.z-p.z);for(let k=-3;k<=3;k++)gzShot(p.x,p.z,Math.sin(a+k*.13)*20,Math.cos(a+k*.13)*20,0xffc080,{sz:1.3,s:.32});sfx('mshot');});return 2.8+ph*.4;},
  kriegskreuz:(e,R_,ph)=>{const a0=R(0,TAU),sp=1.5*(Math.random()<.5?1:-1);for(let k=0;k<ph+1;k++)gzBeam(0,0,a0+k/(ph+1)*TAU,40,0xff5a2a,{follow:e,warn:.9,dur:3.4,rot:sp,w:1.2,f:.09});
    gzSay('kriegskreuz','Kriegskreuz! Glühende Klingen drehen sich um Ares. Spring drüber!');return 4.6;}};
const GZ_POOL={zeus:ph=>ph===1?['gitter','funken','kreuz']:ph===2?['gitter','kreuz','funken','kaefig']:['gitter','kreuz','kaefig','funken','gitter'],
  poseidon:ph=>ph===1?['wand','blasen','gischt']:ph===2?['wand','blasen','gischt','mahlstrom']:['mahlstrom','wand','blasen','gischt'],
  hades:ph=>ph===1?['seelen','doppel','knochen']:ph===2?['seelen','doppel','knochen','schaedel']:['schaedel','seelen','doppel','knochen'],
  ares:ph=>ph===1?['speere','salve','klingen']:ph===2?['speere','salve','klingen','kriegskreuz']:['kriegskreuz','klingen','speere','salve']};
const GZ_NAME={gitter:'Blitzgitter',kreuz:'Donnerkreuz',funken:'Funkenringe',kaefig:'Sternenkäfig',wand:'Wellenwand',blasen:'Blasenspirale',gischt:'Gischtfächer',mahlstrom:'Mahlstrom',
  seelen:'Seelenkäfig',knochen:'Knochenstacheln',doppel:'Doppelspirale',schaedel:'Totenköpfe',speere:'Speerwand',klingen:'Klingenwirbel',salve:'Salve',kriegskreuz:'Kriegskreuz'};
function gzClear(){for(const b of GZ.b)world.remove(b.m);for(const B of GZ.beams)world.remove(B.m);GZ.b=[];GZ.beams=[];GZ.q=[];GZ.e=null;GZ.busy=0;}
function gzSegD(B,px,pz){const ux=Math.sin(B.ang),uz=Math.cos(B.ang),rx=px-B.x,rz=pz-B.z,t=Math.max(0,Math.min(B.len,rx*ux+rz*uz));return Math.hypot(rx-ux*t,rz-uz*t);}
ANIM.goetterzorn=dt=>{if(state!=='play')return;const e=GD.e;if(!e||e.hp<=0||!GODS[GD.id]||IR.on!==GODS[GD.id].room){if(GZ.b.length||GZ.beams.length||GZ.q.length)gzClear();return;}
  if(GZ.e!==e){gzClear();GZ.e=e;GZ.cd=6;}GZ.clk+=dt;const R_=gzRoom(),pp=player.pos,H_=R_.w/2+4,ph=e.ph||1;
  for(let i=GZ.q.length-1;i>=0;i--)if(GZ.q[i].at<=GZ.clk){const q=GZ.q[i];GZ.q.splice(i,1);try{q.fn();}catch(err){console.error(err);}}
  /* Muster planen */
  if(GZ.busy>0){GZ.busy-=dt;e.cd+=dt*.55;}
  else if(e.st==='walk'){GZ.cd-=dt*(ph===3?1.45:ph===2?1.2:1);if(GZ.cd<=0){const pool=GZ_POOL[GD.id](ph).filter(a=>a!==GZ.last),a=pick(pool);GZ.last=a;const d=GZP[a](e,R_,ph);
      GZ.busy=d;GZ.cd=R(3,4.5);const p=e.g.position;dmgNum(p.clone().setY(p.y+(e.hitY||5)+3),GZ_NAME[a]+'!',false,GODS[GD.id].cs);e.arm=.8;}}
  /* Kugeln */
  for(let i=GZ.b.length-1;i>=0;i--){const b=GZ.b[i];b.t+=dt;if(b.t>b.life){world.remove(b.m);GZ.b.splice(i,1);continue;}
    if(b.orb){const O=b.orb,op=O.e.g.position;O.a+=O.sp*dt;const k=b.t/b.life;O.r=2+Math.sin(k*PI)*17;b.x=op.x+Math.sin(O.a)*O.r;b.z=op.z+Math.cos(O.a)*O.r;b.m.rotation.y=O.a;}
    else if(b.t>=b.wait){if(b.acc){const f=1+b.acc*dt;b.vx*=f;b.vz*=f;}
      if(b.spin){const c=Math.cos(b.spin*dt),s=Math.sin(b.spin*dt),vx=b.vx*c-b.vz*s;b.vz=b.vx*s+b.vz*c;b.vx=vx;}
      if(b.home){const sp=Math.hypot(b.vx,b.vz)||1,want=Math.atan2(pp.x-b.x,pp.z-b.z);let cur=Math.atan2(b.vx,b.vz),d=want-cur;while(d>PI)d-=TAU;while(d<-PI)d+=TAU;cur+=Math.max(-b.home*dt,Math.min(b.home*dt,d));b.vx=Math.sin(cur)*sp;b.vz=Math.cos(cur)*sp;}
      b.x+=b.vx*dt;b.z+=b.vz*dt;if(b.el)b.m.rotation.y=Math.atan2(b.vx,b.vz);}
    else b.m.scale.setScalar((b.r)*(.6+.4*Math.sin(time*25)));
    b.m.position.set(b.x,b.y,b.z);
    if(Math.abs(b.x-R_.x)>H_||Math.abs(b.z-R_.z)>H_){world.remove(b.m);GZ.b.splice(i,1);continue;}
    if(b.t>=b.wait&&Math.hypot(b.x-pp.x,b.z-pp.z)<b.r+.55&&Math.abs(b.y-(pp.y+.9))<1.2){hurt(olD(b.f));world.remove(b.m);GZ.b.splice(i,1);}}
  /* Strahlen */
  for(let i=GZ.beams.length-1;i>=0;i--){const B=GZ.beams[i];B.t+=dt;if(B.t>=B.warn&&B.rot)B.ang+=B.rot*dt;gzBeamPose(B);
    if(B.t>=B.warn&&!B.snd){B.snd=1;if(B.tall)burst(new THREE.Vector3(B.x,1,B.z),B.col);}
    if(B.t>=B.warn&&gzSegD(B,pp.x,pp.z)<B.w/2+.45&&(B.tall||pp.y<1.5))hurt(olD(B.f));
    if(B.t>B.warn+B.dur){world.remove(B.m);GZ.beams.splice(i,1);}}};
{const _gc=godClear;godClear=function(){gzClear();return _gc.apply(this,arguments);};}
