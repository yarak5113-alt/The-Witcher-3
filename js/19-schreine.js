/* Der Fluch der Sonnenfratze — 19-schreine.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===================== SONNENSCHREINE 2.3: Monumente statt Steinklötze =====================
   Gestufte Plattform, sechs Säulen mit schwebenden Runenkristallen, eine schwebende Sonne mit Strahlenkranz und
   – sobald der Schrein entdeckt ist – eine Lichtsäule bis in den Himmel, die man von weitem sieht.
   Beim Entdecken erwacht der Schrein mit Druckwelle und Chor, beim Beten steigt ein Lichtwirbel auf. */
const SHR3=[];
{const _ba=buildAll;buildAll=function(...a){SHR3.length=0;return _ba(...a);};}
const SHRM={
  gold:()=>M('shGold',()=>lam({color:0xffc040,emissive:0x6a3a00})),
  orbOn:()=>M('shOrbOn',()=>new THREE.MeshBasicMaterial({color:0xffb030})),
  orbOff:()=>M('shOrbOff',()=>lam({color:0x8a6a50,emissive:0x1a0a00})),
  crysOn:()=>M('shCrysOn',()=>new THREE.MeshBasicMaterial({color:0xffe08a})),
  crysOff:()=>M('shCrysOff',()=>lam({color:0x5a5060})),
  add:c=>M('shAdd'+c,()=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.22,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false})),
};
function shrineIdx(x,z){return SHRINES.findIndex(s=>Math.abs(s[1]-x)<.5&&Math.abs(s[2]-z)<.5);}
shrine=function(x,z){reserve(x,z,10);const g=grp(x,z,R(0,6)),st=stM(),gd=SHRM.gold();
  /* gestufte Plattform mit Goldrand */
  P(G.cyl,st,g,0,-.4,0,5.4,1.4,5.4);P(G.cyl,st,g,0,.35,0,4,.5,4);P(G.cyl,st,g,0,.75,0,2.7,.4,2.7);
  P(G.torus,gd,g,0,.32,0,5.4,5.4,.35).rotation.x=PI/2;P(G.torus,gd,g,0,.97,0,2.7,2.7,.3).rotation.x=PI/2;
  const disc=P(G.circ,SHRM.add(0xffb040),g,0,.99,0,2.4);disc.rotation.x=-PI/2;
  /* sechs Säulen mit Runenkristallen */
  const crys=[];for(let i=0;i<6;i++){const a=i/6*TAU,px=Math.sin(a)*4.5,pz=Math.cos(a)*4.5;
    P(G.tap,st,g,px,2.7,pz,.5,4.8,.5);P(G.box,st,g,px,5.25,pz,1.1,.35,1.1);P(G.box,gd,g,px,.5,pz,1.1,.3,1.1);
    const c=P(G.oct,SHRM.crysOff(),g,px,6.3,pz,.35,.6,.35);c.userData.a=a;crys.push(c);
    const wp=new THREE.Vector3(px,0,pz).applyAxisAngle(_UPV,g.rotation.y);props.push({x:x+wp.x,z:z+wp.z,r:.7});}
  /* Altar und schwebende Sonne mit Strahlenkranz */
  P(G.cyl,st,g,0,1.6,0,.9,1.4,.9);P(G.box,gd,g,0,2.35,0,2,.2,2);
  const sun=new THREE.Group();sun.position.y=4.3;g.add(sun);const orb=P(G.sph,SHRM.orbOff(),sun,0,0,0,.95);
  const rays=new THREE.Group();sun.add(rays);for(let i=0;i<10;i++){const a=i/10*TAU,c=P(G.cone,gd,rays,Math.sin(a)*1.35,Math.cos(a)*1.35,0,.18,.7,.18);c.rotation.z=-a;}
  const r1=P(G.torus,gd,sun,0,0,0,1.7,1.7,.5),r2=P(G.torus,gd,sun,0,0,0,2.1,2.1,.4);r2.rotation.x=PI/2;
  const halo=glow(0xffa030,3);sun.add(halo);
  /* Lichtsäule und schwebende Funken, erst nach der Entdeckung */
  const beam=P(G.cyl,SHRM.add(0xffc860),g,0,34,0,.8,60,.8);beam.visible=false;const beam2=P(G.cyl,SHRM.add(0xffe0a0),g,0,34,0,.35,60,.35);beam2.visible=false;
  const motes=[];for(let i=0;i<6;i++){const m=glow(0xffd070,.6);m.visible=false;g.add(m);motes.push(m);}
  props.push({x,z,r:1.1});
  const S={g,x,z,i:shrineIdx(x,z),on:null,sun,orb,rays,r1,r2,halo,crys,beam,beam2,disc,motes,cd:0,wake:-1,pray:-1,ph:(x*12.9898+z*78.233)%TAU};SHR3.push(S);
  inter.push({x,z,r:3.4,label:'Am Sonnenschrein beten',fn:()=>shrinePray(S)});};
function shrineLit(S){return S.i<0||(F.shr||[0]).includes(S.i);}
function shrineSet(S,on){S.on=on;S.orb.material=on?SHRM.orbOn():SHRM.orbOff();for(const c of S.crys)c.material=on?SHRM.crysOn():SHRM.crysOff();
  S.beam.visible=S.beam2.visible=on;for(const m of S.motes)m.visible=on;S.halo.scale.setScalar(on?7:3);S.disc.material.opacity=on?.3:.08;}
/* Erwachen: Druckwelle, Lichtsäule wächst, Chor */
const SHFX=[];
function shrineWave(S,col=0xffc040,rad=14,dur=1.2){const m=P(G.torus,SHRM.add(col),world,S.x,S.g.position.y+1,S.z,1,1,.6);m.rotation.x=PI/2;m.material=m.material.clone();m.material.opacity=.7;SHFX.push({m,t:0,dur,rad});}
function shrineWake(S){S.wake=0;shrineWave(S,0xffc040,22,1.4);setTimeout(()=>shrineWave(S,0xffe0a0,14,1),250);flash('#ffd080',.7);CB.shake=Math.max(CB.shake||0,.35);
  if(typeof sfx==='function')sfx('wake');const n=SHRINES[S.i]?SHRINES[S.i][0]:'Sonnenschrein';feed('Der '+n+' erwacht!','#ffd23a');}
function shrinePray(S){if(time<S.cd){toast('Der Schrein glimmt noch. Komm später wieder.');return;}if(player.hp>=player.maxHp){toast('Du fühlst dich schon kräftig.');return;}
  S.cd=time+60;player.hp=player.maxHp;flash('#ffd080',.45);shrineWave(S,0xffd070,8,.9);S.pray=0;if(typeof sfx==='function')sfx('pray');else beep(660,.4,'sine',.06);
  toast('Die Sonne wärmt dich. Herzen voll.');updHUD();}
ANIM.shrines=dt=>{const cx=camera.position.x,cz=camera.position.z;
  for(const S of SHR3){const lit=shrineLit(S);if(S.on===null)shrineSet(S,lit);else if(lit&&!S.on){shrineSet(S,true);if(state==='play'&&Math.hypot(player.pos.x-S.x,player.pos.z-S.z)<40)shrineWake(S);}
    const d=Math.hypot(cx-S.x,cz-S.z);if(d>260)continue;const t=time+S.ph;
    S.sun.position.y=4.3+Math.sin(t*1.3)*.25;S.rays.rotation.z+=dt*.6;S.r1.rotation.y+=dt*.9;S.r1.rotation.x=Math.sin(t*.7)*.6;S.r2.rotation.z-=dt*.5;
    for(const c of S.crys){c.rotation.y+=dt*1.5;c.position.y=6.3+Math.sin(t*2+c.userData.a*3)*.18;}
    if(S.on){S.motes.forEach((m,k)=>{const a=t*.6+k/S.motes.length*TAU;m.position.set(Math.sin(a)*3.2,2+((t*.8+k*.37)%1)*5,Math.cos(a)*3.2);});
      const pul=.8+.2*Math.sin(t*2);let h=60;if(S.wake>=0){S.wake+=dt;h=Math.min(60,S.wake*45);if(S.wake>3)S.wake=-1;}
      S.beam.scale.set(.8*pul,Math.max(.01,h),.8*pul);S.beam.position.y=h/2+1;S.beam2.scale.set(.35,Math.max(.01,h),.35);S.beam2.position.y=h/2+1;
      S.halo.scale.setScalar(6.5+Math.sin(t*2.4)*.8+(S.pray>=0&&S.pray<1.5?6*(1-S.pray/1.5):0));if(S.pray>=0){S.pray+=dt;if(S.pray>1.5)S.pray=-1;}}}
  for(let i=SHFX.length-1;i>=0;i--){const f=SHFX[i];f.t+=dt;const k=f.t/f.dur;f.m.scale.set(1+k*f.rad,1+k*f.rad,.6);f.m.material.opacity=.7*(1-k);if(k>=1){world.remove(f.m);f.m.material.dispose();SHFX.splice(i,1);}}};
/* Nach dem Schnellreisen leuchtet der Zielschrein auf */
{const _ft=fastTravel;fastTravel=function(i){const p0=player.pos.clone();_ft(i);if(player.pos.distanceTo(p0)<1)return;const S=SHR3.find(s=>s.i===i);if(S){S.wake=0;shrineWave(S,0xffe0a0,12,1);}};}
/* Klänge für die Schreine */
SFX.wake=()=>{sTone(55,2.5,{v:.3,a:.05,wet:.4});sNoise(1.8,{ft:'lowpass',f:900,to:80,v:.3,a:.02,wet:.5});
  [0,7,12,16,19].forEach((s,k)=>{const f=220*Math.pow(2,s/12);for(const dt of[-7,7])sTone(f,2.6,{type:'sawtooth',v:.03,a:.6,lp:1400,q:1,wet:.7,t:.15+k*.05,vib:5,vibD:f*.006,pan:dt/10});});
  sNoise(2.4,{ft:'highpass',f:6000,v:.04,a:.8,wet:.8});};
SFX.pray=()=>{[0,4,7,11,14].forEach((s,k)=>sTone(523*Math.pow(2,s/12),1.4,{v:.05,t:k*.11,wet:.6}));sTone(262,1.8,{type:'triangle',v:.05,a:.4,wet:.5});sNoise(1.5,{ft:'highpass',f:5000,v:.035,a:.5,wet:.7});};
