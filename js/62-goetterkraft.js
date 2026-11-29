/* Der Fluch der Sonnenfratze — 62-goetterkraft.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Götterkraft: jeder Gott hat etwas ganz Eigenes =====
   Poseidon, Herr der Wellen: Brandung (echte Riesenwellen rollen durch den Tempel, im richtigen Moment drüberspringen) und ab Phase 2 eine Strömung, die dich ständig abdrängt.
   Zeus, Herr des Himmels: Gewitterwolke (sie verfolgt dich und schlägt alle Sekunde ein, also immer in Bewegung bleiben) und Sternenblitz (Blitze springen von Säule zu Säule als Stern).
   Hades, Herr der Toten: Finsternis (die Arena wird schwarz, du siehst nur noch einen kleinen Kreis um dich, darin jagen Seelen) und Totenhände (sie greifen aus dem Boden dort, wo du gerade warst).
   Ares, Herr des Krieges: Kampfring (ein Feuerring sperrt dich mit ihm ein, raus brennt) und Schildwurf (sein Schild prallt von den Wänden ab und kehrt zu ihm zurück). */
const GK={waves:[],clouds:[],ring:null,dark:null,shields:[],trail:null,cur:{a:0,on:0}};
/* ---------- POSEIDON: Brandung ---------- */
const GK_WM={body:new THREE.MeshBasicMaterial({color:0x2a9ad8,transparent:true,opacity:.62,depthWrite:false}),foam:new THREE.MeshBasicMaterial({color:0xe8fbff,transparent:true,opacity:.9,depthWrite:false})};
function gkWave(R_,side,sp,f){const H_=R_.w/2,dirs=[[0,1],[0,-1],[1,0],[-1,0]],[dx,dz]=dirs[side],g=new THREE.Group();
  const len=R_.w+4,body=new THREE.Mesh(GZ_BOX,GK_WM.body),foam=new THREE.Mesh(GZ_BOX,GK_WM.foam),back=new THREE.Mesh(GZ_BOX,GK_WM.body);
  body.scale.set(len,2.1,2.2);body.position.y=1.05;foam.scale.set(len,.45,1.4);foam.position.set(0,2.2,.5);back.scale.set(len,1,4);back.position.set(0,.5,-3);g.add(back,body,foam);
  g.rotation.y=Math.atan2(dx,dz);const sx=R_.x-dx*(H_+2),sz=R_.z-dz*(H_+2);g.position.set(sx,0,sz);world.add(g);
  GK.waves.push({g,foam,x:sx,z:sz,dx,dz,sp,f,t:0,hit:0,max:R_.w+6});sfx('rumble');}
GZP.brandung=(e,R_,ph)=>{const n=2+ph,s0=R(0,4)|0;for(let i=0;i<n;i++)gzAt(i*(ph===3?1.25:1.6),()=>{gkWave(R_,(s0+i*(ph===3?1:2))%4,11+ph*1.5,.11);if(ph===3&&i%2)gkWave(R_,(s0+i+2)%4,11,.11);});
  gzSay('brandung','Poseidons Brandung! Riesenwellen rollen durch den Tempel. Spring genau dann, wenn die Welle dich erreicht.');return n*(ph===3?1.25:1.6)+3;};
/* ---------- ZEUS: Gewitterwolke, Sternenblitz ---------- */
function gkCloud(e,off){const g=new THREE.Group();for(let k=0;k<6;k++)P(G.sph,M('gkCloud',()=>new THREE.MeshBasicMaterial({color:0x2a3048,transparent:true,opacity:.78,depthWrite:false})),g,R(-2.5,2.5),R(-.4,.6),R(-2.5,2.5),R(1.6,2.6),R(1,1.5),R(1.6,2.6));
  const gl=glow(0x9ad8ff,7);gl.position.y=-.8;g.add(gl);const pp=player.pos;g.position.set(pp.x+off,16,pp.z+off);world.add(g);GK.clouds.push({e,g,gl,t:0,k:.6+Math.random()*.3,life:6.5});}
GZP.gewitter=(e,R_,ph)=>{gkCloud(e,-8);if(ph===3)gkCloud(e,8);sfx('thunder');gzSay('gewitter','Zeus schickt dir eine Gewitterwolke hinterher! Bleib in Bewegung, sie schlägt immer dort ein, wo du gerade bist.');return 7;};
GZP.sternblitz=(e,R_,ph)=>{const n=ph===3?7:5,rr=R_.w/2-4;for(let s=0;s<2+ph;s++)gzAt(s*1.2,()=>{const a0=R(0,TAU);
    for(let i=0;i<n;i++){const a=a0+i/n*TAU,b=a0+((i+2)%n)/n*TAU,x1=R_.x+Math.sin(a)*rr,z1=R_.z+Math.cos(a)*rr,x2=R_.x+Math.sin(b)*rr,z2=R_.z+Math.cos(b)*rr;
      gzBeam(x1,z1,Math.atan2(x2-x1,z2-z1),Math.hypot(x2-x1,z2-z1),0xe8f6ff,{tall:true,warn:1,dur:.3,w:1.2,f:.1});}gzAt(1,()=>{sfx('thunder');flash('#e8f4ff',.18);});});
  gzSay('sternblitz','Sternenblitz! Blitze springen von Säule zu Säule. Stell dich in eine der Lücken des Sterns.');return 3+ph*1.2;};
/* ---------- HADES: Finsternis, Totenhände ---------- */
function gkDark(on){let d=$('gkDark');if(!d){d=document.createElement('div');d.id='gkDark';d.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:5;opacity:0;transition:opacity .7s;background:radial-gradient(circle at 50% 60%,rgba(0,0,0,0) 0,rgba(0,0,0,0) 11%,rgba(2,8,4,.93) 24%,rgba(0,0,0,.98) 60%)';document.body.appendChild(d);}d.style.opacity=on?'1':'0';}
GZP.finsternis=(e,R_,ph)=>{GK.dark={t:0,dur:7.5};gkDark(true);sfx('hum');const p=e.g.position;
  for(let k=0;k<4+ph*2;k++)gzAt(.8+k*.7,()=>{const a=R(0,TAU),pp=player.pos;gzShot(pp.x+Math.sin(a)*16,pp.z+Math.cos(a)*16,-Math.sin(a)*4,-Math.cos(a)*4,0x9affc0,{s:.6,home:1.3,life:5,f:.08});});
  gzSay('finsternis','Hades löscht das Licht! Du siehst nur noch einen kleinen Kreis. Hör auf die Seelen und bleib in Bewegung.');return 8;};
GZP.haende=(e,R_,ph)=>{GK.trail={t:0,dur:5+ph,k:0,hist:[]};gzSay('haende','Totenhände greifen dort aus dem Boden, wo du eben noch warst! Bleib nicht stehen.');return 6+ph;};
/* ---------- ARES: Kampfring, Schildwurf ---------- */
GZP.kampfring=(e,R_,ph)=>{const p=e.g.position,pp=player.pos,cx=(p.x+pp.x)/2,cz=(p.z+pp.z)/2;
  const m=new THREE.Mesh(new THREE.CylinderGeometry(1,1,3.2,64,1,true),new THREE.MeshBasicMaterial({color:0xff6a20,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
  m.position.set(cx,1.6,cz);world.add(m);GK.ring={m,x:cx,z:cz,t:0,r:30,min:ph===3?9:11,dur:8,hT:0};sfx('fire');CB.shake=Math.max(CB.shake,.5);
  gzSay('kampfring','Ares zieht einen Kampfring aus Feuer um euch beide! Bleib drin, der Rand brennt. Jetzt heißt es Zweikampf.');return 9;};
function gkShield(e,ph){const p=e.g.position,g=new THREE.Group();P(G.cyl,M('gkShield',()=>lam({color:0xc8862a,emissive:0x5a2a00})),g,0,0,0,1.5,.25,1.5);
  const sp=P(G.cyl,M('gkShieldB',()=>lam({color:0xffd060,emissive:0x6a4a00})),g,0,.15,0,.5,.2,.5);g.add(glow(0xff8a3a,3.5));g.position.set(p.x,1.2,p.z);world.add(g);
  const L=bdLead(.6),a=Math.atan2(L.x-p.x,L.z-p.z)+R(-.15,.15),v=17+ph*2;GK.shields.push({e,g,x:p.x,z:p.z,vx:Math.sin(a)*v,vz:Math.cos(a)*v,b:0,max:2+ph,ret:0,t:0,hT:0});sfx('swing');}
GZP.schildwurf=(e,R_,ph)=>{gkShield(e,ph);if(ph===3)gzAt(.8,()=>gkShield(e,ph));gzSay('schildwurf','Ares wirft seinen Schild! Er prallt von den Wänden ab und fliegt zu ihm zurück. Spring drüber oder roll weg.');return 5;};
Object.assign(GZ_NAME,{brandung:'Brandung',gewitter:'Gewitterwolke',sternblitz:'Sternenblitz',finsternis:'Finsternis',haende:'Totenhände',kampfring:'Kampfring',schildwurf:'Schildwurf'});
/* Eigene Kräfte kommen oft dran (doppelt im Topf) */
{const z=GZ_POOL.zeus,po=GZ_POOL.poseidon,h=GZ_POOL.hades,a=GZ_POOL.ares;
  GZ_POOL.zeus=ph=>[...z(ph),'gewitter','gewitter',...(ph>=2?['sternblitz','sternblitz']:['sternblitz'])];
  GZ_POOL.poseidon=ph=>[...po(ph),'brandung','brandung','brandung'];
  GZ_POOL.hades=ph=>[...h(ph),'haende','haende',...(ph>=2?['finsternis','finsternis']:['finsternis'])];
  GZ_POOL.ares=ph=>[...a(ph),'schildwurf','schildwurf',...(ph>=2?['kampfring','kampfring']:['kampfring'])];}
/* ---------- Aufräumen ---------- */
function gkClear(){for(const w of GK.waves)world.remove(w.g);for(const c of GK.clouds)world.remove(c.g);for(const s of GK.shields)world.remove(s.g);if(GK.ring)world.remove(GK.ring.m);
  GK.waves=[];GK.clouds=[];GK.shields=[];GK.ring=null;GK.trail=null;if(GK.dark){GK.dark=null;}gkDark(false);GK.cur.on=0;}
{const _c=gzClear;gzClear=function(){gkClear();return _c.apply(this,arguments);};}
/* ---------- Ticken ---------- */
ANIM.goetterkraft=dt=>{if(state!=='play')return;const e=GD.e;if(!e||e.hp<=0||!GODS[GD.id]||IR.on!==GODS[GD.id].room){if(GK.waves.length||GK.clouds.length||GK.ring||GK.dark||GK.shields.length)gkClear();return;}
  const pp=player.pos,R_=gzRoom(),H_=R_.w/2,ph=e.ph||1;
  /* Poseidons Strömung ab Phase 2 */
  if(GD.id==='poseidon'&&ph>=2){if(!GK.cur.on){GK.cur.on=1;gzSay('stroemung','Eine Strömung zieht durch den Tempel und drängt dich ab! Lauf dagegen an.');}GK.cur.a+=dt*.25;const s=(ph===3?2.2:1.5)*dt;
    pp.x+=Math.sin(GK.cur.a)*s;pp.z+=Math.cos(GK.cur.a)*s;constrain(pp);if(Math.random()<dt*8)burst(new THREE.Vector3(pp.x+R(-6,6),.3,pp.z+R(-6,6)),0x9af0ff);}
  /* Wellen */
  for(let i=GK.waves.length-1;i>=0;i--){const w=GK.waves[i];w.t+=dt;const d=w.t*w.sp;w.g.position.set(w.x+w.dx*d,0,w.z+w.dz*d);w.foam.position.y=2.2+Math.sin(time*9)*.12;
    if(Math.random()<dt*25)burst(new THREE.Vector3(w.g.position.x+(w.dz?R(-H_,H_):0),2.3,w.g.position.z+(w.dx?R(-H_,H_):0)),0xe8fbff);
    const rel=(pp.x-w.g.position.x)*w.dx+(pp.z-w.g.position.z)*w.dz;if(!w.hit&&rel<1.2&&rel>-1.4&&pp.y<1.5){w.hit=1;hurt(olD(w.f));if(typeof dyKnock==='function')dyKnock(pp.x-w.dx,pp.z-w.dz,20);}
    if(d>w.max){world.remove(w.g);GK.waves.splice(i,1);}}
  /* Gewitterwolken */
  for(let i=GK.clouds.length-1;i>=0;i--){const c=GK.clouds[i];c.t+=dt;const g=c.g.position,sp=ph===3?8.5:7;const dx=pp.x-g.x,dz=pp.z-g.z,l=Math.hypot(dx,dz);if(l>.3){g.x+=dx/l*Math.min(l,sp*dt);g.z+=dz/l*Math.min(l,sp*dt);}
    c.gl.scale.setScalar(7+Math.sin(time*30)*1.5*(c.k<.3?1:0));c.k-=dt;if(c.k<=0&&c.t<c.life){c.k=ph===3?.8:1;olBlast(e,g.x,g.z,2.8,520,.1,0x9ad8ff,(x,z)=>olBoltFx(x,z));}
    if(c.t>c.life+.8){world.remove(c.g);GK.clouds.splice(i,1);}}
  /* Finsternis */
  if(GK.dark){GK.dark.t+=dt;if(GK.dark.t>GK.dark.dur){GK.dark=null;gkDark(false);}}
  /* Totenhände: greifen die Stelle von vor 0,6 s */
  if(GK.trail){const T=GK.trail;T.t+=dt;T.hist.push({x:pp.x,z:pp.z,t:T.t});while(T.hist.length&&T.hist[0].t<T.t-.6)T.hist.shift();T.k-=dt;
    if(T.k<=0&&T.t>.6){T.k=ph===3?.3:.4;const h=T.hist[0];bdMark(h.x,h.z,2,.55,.08,0x6aff9a,false);}if(T.t>T.dur)GK.trail=null;}
  /* Kampfring */
  if(GK.ring){const G_=GK.ring;G_.t+=dt;G_.r=Math.max(G_.min,30-G_.t*10);G_.m.scale.set(G_.r,1+Math.sin(time*12)*.08,G_.r);G_.m.material.opacity=G_.t>G_.dur-.6?Math.max(0,(G_.dur-G_.t)/.6*.55):.55;
    const dx=pp.x-G_.x,dz=pp.z-G_.z,d=Math.hypot(dx,dz)||1;G_.hT-=dt;if(G_.t>1&&d>G_.r-.6){if(G_.hT<=0){G_.hT=.5;hurt(olD(.07));}pp.x-=dx/d*8*dt;pp.z-=dz/d*8*dt;constrain(pp);}
    if(Math.random()<dt*20){const a=R(0,TAU);burst(new THREE.Vector3(G_.x+Math.sin(a)*G_.r,R(.3,3),G_.z+Math.cos(a)*G_.r),0xff6a20);}
    if(G_.t>G_.dur){world.remove(G_.m);G_.m.geometry.dispose();GK.ring=null;}}
  /* Schilde */
  for(let i=GK.shields.length-1;i>=0;i--){const s=GK.shields[i];s.t+=dt;s.g.rotation.y+=dt*14;const ep=s.e.g.position;
    if(s.ret){const dx=ep.x-s.x,dz=ep.z-s.z,l=Math.hypot(dx,dz)||1,v=22;s.vx=dx/l*v;s.vz=dz/l*v;if(l<2.5||s.t>9){world.remove(s.g);GK.shields.splice(i,1);continue;}}
    s.x+=s.vx*dt;s.z+=s.vz*dt;const lim=H_-1.5;
    if(!s.ret){let bo=0;if(Math.abs(s.x-R_.x)>lim){s.vx=-s.vx;s.x=R_.x+Math.sign(s.x-R_.x)*lim;bo=1;}if(Math.abs(s.z-R_.z)>lim){s.vz=-s.vz;s.z=R_.z+Math.sign(s.z-R_.z)*lim;bo=1;}
      if(bo){s.b++;sfx('clang');CB.shake=Math.max(CB.shake,.25);burst(new THREE.Vector3(s.x,1.2,s.z),0xffa040);if(s.b>s.max)s.ret=1;}}
    s.g.position.set(s.x,1.2,s.z);s.hT-=dt;if(s.hT<=0&&Math.hypot(pp.x-s.x,pp.z-s.z)<2&&pp.y<1.6){s.hT=.8;hurt(olD(.12));if(typeof dyKnock==='function')dyKnock(s.x,s.z,16);}}};
