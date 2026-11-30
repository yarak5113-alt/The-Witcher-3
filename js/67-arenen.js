/* Der Fluch der Sonnenfratze — 67-arenen.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Die Götterarenen werden echte Orte =====
   Bisher waren die vier Arenen Kästen: Wände mit aufgemaltem Himmel und eine Holzdecke. Jetzt sind Wände und Decke weg, darüber spannt sich ein echter Himmel,
   und rundherum liegt eine Landschaft. Der Kampfbereich bleibt gleich groß (unsichtbare Grenze), sein Rand ist sichtbar gestaltet.
   Zeus, Gipfel des Olymp: über einem Wolkenmeer, ferne Schneegipfel, Tempel und Thron. Feature: schwebende Wolkeninseln, auf die man springen kann.
     Auf einer Wolke treffen dich keine Bodenwellen. Wird eine Wolke dunkel und knistert, fährt gleich ein Blitz hinein: runter da!
   Ares, Kriegsfeld: verbrannte Ebene bei Abendrot, Palisaden, Feuerbecken, Wracks von Streitwagen, Banner, Rauchsäulen.
   Poseidon, Meerestempel: Tempelinsel im offenen Meer, Felsen, Korallen, Muscheln, Seetang, ein versunkener Mast, Möwen.
   Hades, Thronsaal: riesige Höhle, Tropfsteine, Ketten, Knochen, ein grüner Fluss rund um die Arena, schwebende Seelenlichter. */
const AR={inv:new THREE.MeshBasicMaterial({visible:false}),cfg:{
  gipfel:{sky:['#0e2a78','#4a86d8','#cfe0f8'],fog:'#9ab4dc',fn:80,ff:460,amb:0,floor:0x9a988f},
  kriegsfeld:{sky:['#2a0a10','#a83a1a','#ffb060'],fog:'#7a3a22',fn:55,ff:360,amb:0xffc8a0},
  meerestempel:{sky:['#1250c0','#5ab8f0','#d0f0ff'],fog:'#7ac4e4',fn:90,ff:500,amb:0,floor:0xa89870},
  unterwelt:{sky:['#020604','#06140c','#0a2a16'],fog:'#06140c',fn:28,ff:170,amb:0x6aff9a}}};
function arSkyTex(id,c){const t=tex('arSky'+id,4,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,c[0]);gr.addColorStop(.55,c[1]);gr.addColorStop(1,c[2]);g.fillStyle=gr;g.fillRect(0,0,w,h);});t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearFilter;return t;}
function arSky(R_,g,C){const m=new THREE.Mesh(new THREE.SphereGeometry(330,32,16),new THREE.MeshBasicMaterial({map:arSkyTex(R_.id,C.sky),side:THREE.BackSide,fog:false,depthWrite:false}));m.renderOrder=-5;g.add(m);return m;}
function arGround(g,col,r,y){const m=new THREE.Mesh(new THREE.CircleGeometry(r,48),new THREE.MeshLambertMaterial({color:col}));m.rotation.x=-PI/2;m.position.y=y;g.add(m);return m;}
/* Kasten öffnen: Wände, Decke, Balken und Holztür ausblenden, Boden behalten */
function arOpen(R_){const g=R_.g;for(const c of g.children){if(c.isMesh&&Array.isArray(c.material)&&c.material.length===6){c.material=c.material.map((m,i)=>i===3?m:AR.inv);const fc=AR.cfg[R_.id]&&AR.cfg[R_.id].floor;if(fc&&c.material[3].color)c.material[3].color.setHex(fc);continue;}
    if(c.isMesh&&(c.position.y>R_.h-1||(Math.abs(c.position.z-R_.d/2)<.4&&c.position.y<4)))c.visible=false;}
  /* Ausgang: leuchtender Bogen statt Holztür */
  const ex=new THREE.Group();ex.position.set(0,0,R_.d/2-.6);g.add(ex);const st=M('arExit',()=>lam({color:0xd8d0c0}));for(const s of[-1.6,1.6])P(G.cyl,st,ex,s,1.8,0,.3,3.6,.3);P(G.box,st,ex,0,3.7,0,3.8,.35,.5);
  const gl=glow(0xffe8a0,3);gl.position.y=2;ex.add(gl);}
const rk=()=>M('arRock',()=>lam({color:0x6a6670,flatShading:true}));
const AR_BUILD={
  gipfel:(R_,g)=>{/* Wolkenmeer unter dem Gipfel */
    const sea=arGround(g,0xf4f8ff,320,-9);sea.material=new THREE.MeshLambertMaterial({color:0xc8d4ea,emissive:0x1a2438});
    const cm=M('arCloud',()=>new THREE.MeshLambertMaterial({color:0xdde6f4,emissive:0x1e2a40,transparent:true,opacity:.92}));
    for(let i=0;i<70;i++){const a=R(0,TAU),r=R(48,260),s=R(6,18);const c=P(G.sph,cm,g,Math.sin(a)*r,-8+R(-1,3),Math.cos(a)*r,s,s*.45,s*R(.8,1.4));R_.arC.push({m:c,a,r,sp:R(.004,.012)});}
    /* ferne Schneegipfel */
    const sn=M('arSnow',()=>lam({color:0xdfe6f4,flatShading:true})),rkm=M('arPeak',()=>lam({color:0x7a7f90,flatShading:true}));
    for(let i=0;i<14;i++){const a=i/14*TAU+R(-.1,.1),r=R(150,250),h=R(40,90);P(G.cone,rkm,g,Math.sin(a)*r,-10+h/2,Math.cos(a)*r,h*.5,h,h*.5);P(G.cone,sn,g,Math.sin(a)*r,-10+h*.82,Math.cos(a)*r,h*.2,h*.36,h*.2);}
    /* Rand des Gipfels: Marmorkante, darunter Fels */
    const W=R_.w/2;P(G.cyl,rk(),g,0,-5.06,0,W*1.45,10,W*1.45);for(let i=0;i<24;i++){const a=i/24*TAU,x=Math.sin(a)*W*1.02,z=Math.cos(a)*W*1.02;if(Math.abs(x)<4&&z>0)continue;P(G.box,M('arMarb',()=>lam({color:0xf0ece4})),g,x,.5,z,3.2,1,1.2).rotation.y=a;}
    olPut(g,'olymp_tempel',0,-W-34,2.6);olPut(g,'olymp_thron',0,-W+3,1.4);
    /* Wolkeninseln zum Draufspringen */
    R_.cp=[];const pm=new THREE.MeshLambertMaterial({color:0xffffff,emissive:0x8a9ab8,transparent:true,opacity:.95});
    for(let i=0;i<4;i++){const grp=new THREE.Group();g.add(grp);const mat=pm.clone();for(let k=0;k<5;k++){const a=k/5*TAU;P(G.sph,mat,grp,Math.sin(a)*2.2,0,Math.cos(a)*2.2,2.6,1.1,2.6);}P(G.sph,mat,grp,0,.3,0,3.4,1.3,3.4);
      const sp=glow(0xfff8e0,6);sp.position.y=-.6;grp.add(sp);R_.cp.push({g:grp,mat,a:i/4*TAU+.4,r:i%2?14:22,sp:(i%2?.12:-.09),y:2.3,ch:0,cd:R(8,14),gl:sp});}},
  kriegsfeld:(R_,g)=>{arGround(g,0x5a3626,320,-.04);const W=R_.w/2;
    /* tiefe Abendsonne */
    const sun=glow(0xff7a2a,90);sun.position.set(-60,20,-260);g.add(sun);
    /* ferne brennende Ruinen und Berge */
    for(let i=0;i<16;i++){const a=i/16*TAU,r=R(140,240),h=R(30,70);P(G.cone,M('arWarM',()=>lam({color:0x3a1e18,flatShading:true})),g,Math.sin(a)*r,h/2-2,Math.cos(a)*r,h*.6,h,h*.6);}
    for(let i=0;i<8;i++){const a=R(0,TAU),r=R(70,130),x=Math.sin(a)*r,z=Math.cos(a)*r;P(G.box,M('arRuin',()=>lam({color:0x4a3a34})),g,x,4,z,R(6,12),8,R(2,4)).rotation.y=R(0,3);
      const f=glow(0xff6a20,10);f.position.set(x,9,z);g.add(f);flick.push(f);R_.arS.push({x,z,y:10,g});}
    /* Palisade als Arenarand, Lücke am Ausgang */
    const wd=M('arLog',()=>lam({color:0x4a2e1c}));for(let i=0;i<90;i++){const a=i/90*TAU,x=Math.sin(a)*(W+2),z=Math.cos(a)*(W+2);if(Math.abs(x)<4&&z>0)continue;const h=R(3,4.6);P(G.cyl,wd,g,x,h/2,z,.45,h,.45);P(G.cone,wd,g,x,h+.4,z,.45,.8,.45);}
    /* Feuerbecken, Banner, Streitwagen, Schilde */
    for(let i=0;i<6;i++){const a=i/6*TAU+.26,x=Math.sin(a)*(W-3),z=Math.cos(a)*(W-3);P(G.cyl,M('arIron',()=>lam({color:0x2a2a30})),g,x,1,z,.9,2,.9);const f=glow(0xff7a2a,4);f.position.set(x,2.6,z);g.add(f);flick.push(f);
      const b=P(G.box,M('arBan',()=>lam({color:0xa01a10,side:THREE.DoubleSide})),g,x*1.12,6,z*1.12,1.6,3.4,.05);b.rotation.y=a;P(G.cyl,wd,g,x*1.12,4,z*1.12,.12,8,.12);}
    for(let i=0;i<4;i++){const a=R(0,TAU),r=R(18,30),x=Math.sin(a)*r,z=Math.cos(a)*r;const c=new THREE.Group();c.position.set(x,0,z);c.rotation.set(R(-.2,.2),R(0,3),R(.3,.7));g.add(c);
      P(G.box,M('arCart',()=>lam({color:0x6a4426})),c,0,.8,0,2,1,3);P(G.torus,M('arIron',()=>lam({color:0x2a2a30})),c,1.2,1,0,1,1,.6).rotation.y=PI/2;}
    for(let i=0;i<14;i++){const x=R(-W+4,W-4),z=R(-W+4,W-4);if(Math.hypot(x,z)<10)continue;const s=P(G.cyl,M('arShield',()=>lam({color:0xb88a3a})),g,x,.12,z,.9,.12,.9);s.rotation.set(R(-.3,.3),0,R(-.3,.3));}},
  meerestempel:(R_,g)=>{const W=R_.w/2;
    /* offenes Meer und Strand */
    const sea=new THREE.Mesh(new THREE.CircleGeometry(330,48),new THREE.MeshLambertMaterial({color:0x1a8ac8,emissive:0x0a3a5a,transparent:true,opacity:.95}));sea.rotation.x=-PI/2;sea.position.y=-.35;g.add(sea);R_.ocean=sea;
    const beach=new THREE.Mesh(new THREE.RingGeometry(W*1.02,W*1.22,48),new THREE.MeshLambertMaterial({color:0xb8a478}));beach.rotation.x=-PI/2;beach.position.y=-.1;g.add(beach);
    const foam=new THREE.Mesh(new THREE.RingGeometry(W*1.21,W*1.27,64),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.7}));foam.rotation.x=-PI/2;foam.position.y=-.3;g.add(foam);R_.foam=foam;
    /* Inseln, Felsen, versunkener Mast, großer Bogen hinter Poseidon */
    for(let i=0;i<10;i++){const a=R(0,TAU),r=R(90,220),s=R(8,20);const m=P(G.dode||G.oct,rk(),g,Math.sin(a)*r,s*.2,Math.cos(a)*r,s,s*.7,s);m.rotation.set(R(0,3),R(0,3),R(0,3));
      if(i%2){for(let k=0;k<3;k++)P(G.cone,M('arPalmL',()=>lam({color:0x3aa848})),g,Math.sin(a)*r+R(-3,3),s*.8+2,Math.cos(a)*r+R(-3,3),.4,5,.4);}}
    for(const s of[-1,1])P(G.cyl,M('arMarb',()=>lam({color:0xf0ece4})),g,s*14,12,-W-26,2.2,26,2.2);P(G.box,M('arMarb',()=>lam({color:0xf0ece4})),g,0,25.5,-W-26,34,3,4.4);
    {const m=P(G.cyl,M('arMast',()=>lam({color:0x5a3a22})),g,60,6,-40,.5,16,.5);m.rotation.z=.4;P(G.box,M('arSailT',()=>lam({color:0xd8ccb0,side:THREE.DoubleSide})),g,57,9,-40,.05,5,5).rotation.z=.4;}
    /* Korallen, Muscheln, Seetang am Arenarand */
    const cc=[0xff6a8a,0xffa04a,0xc070ff,0x5ad8c8];for(let i=0;i<40;i++){const a=R(0,TAU),r=W*R(.95,1.18),x=Math.sin(a)*r,z=Math.cos(a)*r;if(Math.abs(x)<4&&z>0)continue;
      if(i%3===0){const k=P(G.cyl,M('arKelp',()=>lam({color:0x2a8a4a})),g,x,1.6,z,.12,3.2,.12);k.rotation.z=R(-.2,.2);R_.arW.push({m:k,p:R(0,9),kelp:1});}
      else P(G.cone,M('arCoral'+(i%4),()=>lam({color:cc[i%4]})),g,x,.5,z,R(.3,.6),R(.8,1.6),R(.3,.6));}
    for(let i=0;i<8;i++){const a=R(0,TAU),r=W*R(1.02,1.15);P(G.sph,M('olShell',()=>lam({color:0xffd8c8,emissive:0x302010})),g,Math.sin(a)*r,.2,Math.cos(a)*r,R(.6,1.2),.4,R(.6,1.2));}
    /* Möwen */
    for(let i=0;i<7;i++){const m=new THREE.Group();g.add(m);for(const s of[-1,1]){const w=P(G.box,M('arGull',()=>basic(0xffffff)),m,s*.5,0,0,1,.05,.3);w.rotation.z=s*.3;}R_.arG.push({m,a:R(0,TAU),r:R(30,80),y:R(14,26),sp:R(.15,.3)*(i%2?1:-1)});}},
  unterwelt:(R_,g)=>{const W=R_.w/2;arGround(g,0x0a0a0e,200,-.05);
    /* Höhlenwände und Tropfsteine */
    for(let i=0;i<40;i++){const a=i/40*TAU,r=R(68,95),s=R(12,26);const m=P(G.dode||G.oct,M('arCave',()=>lam({color:0x1a1820,flatShading:true})),g,Math.sin(a)*r,s*.6,Math.cos(a)*r,s,s*R(1.4,2.4),s);m.rotation.set(R(0,3),R(0,3),R(0,3));}
    for(let i=0;i<46;i++){const a=R(0,TAU),r=R(8,85),l=R(6,20);const t=P(G.cone,M('arCave',()=>lam({color:0x1a1820,flatShading:true})),g,Math.sin(a)*r,46-l/2,Math.cos(a)*r,R(.8,2.4),l,R(.8,2.4));t.rotation.x=PI;}
    P(G.sph,M('arDome',()=>new THREE.MeshLambertMaterial({color:0x0a0a10,side:THREE.BackSide})),g,0,10,0,110,52,110);
    /* grüner Fluss rund um die Arena */
    const riv=new THREE.Mesh(new THREE.RingGeometry(W*1.05,W*1.35,64),new THREE.MeshBasicMaterial({color:0x1aff6a,transparent:true,opacity:.35,depthWrite:false}));riv.rotation.x=-PI/2;riv.position.y=.05;g.add(riv);R_.riv=riv;
    /* Ketten, Knochen, Seelenlichter */
    for(let i=0;i<10;i++){const a=R(0,TAU),r=R(12,W),x=Math.sin(a)*r,z=Math.cos(a)*r;for(let k=0;k<10;k++)P(G.torus,M('arChain',()=>lam({color:0x3a3a42})),g,x,44-k*1.1,z,.35,.35,.35).rotation.y=k%2?PI/2:0;}
    for(let i=0;i<20;i++){const a=R(0,TAU),r=W*R(.9,1.05),x=Math.sin(a)*r,z=Math.cos(a)*r;if(Math.abs(x)<4&&z>0)continue;P(G.sph,M('arBone',()=>lam({color:0xd8d0b8})),g,x,.3,z,R(.4,.9),.3,R(.4,.9));}
    for(let i=0;i<18;i++){const s=glow(0x6aff9a,R(1.2,2.4));g.add(s);R_.arW.push({m:s,a:R(0,TAU),r:R(10,60),y:R(4,24),p:R(0,9),sp:R(.1,.3)});}}};
{const _ib=irBuild;irBuild=function(R_){const r=_ib.apply(this,arguments);try{const C=AR.cfg[R_.id];if(C&&AR_BUILD[R_.id]){Object.assign(R_,{arC:[],arW:[],arG:[],arS:[]});arOpen(R_);arSky(R_,R_.g,C);R_.fog=C.fog;AR_BUILD[R_.id](R_,R_.g);
  if(C.amb){const hl=new THREE.HemisphereLight(C.amb,0x303040,.35);R_.g.add(hl);}}}catch(e){console.error(e);}return r;};}
/* Weitere Sicht in den Arenen */
{const _rt=regionTarget;regionTarget=function(){_rt();if(IR.on&&AR.cfg[IR.on]){const C=AR.cfg[IR.on];tgt.fog.set(C.fog);tgt.fn=C.fn;tgt.ff=C.ff;}};}
/* Wolkeninseln auf dem Gipfel: begehbar */
{const _h=Hm;Hm=function(x,z){const h=_h(x,z);if(IR.on==='gipfel'){const R_=IR.rooms.gipfel;if(R_&&R_.cp)for(const c of R_.cp){const p=c.g.position;if(Math.hypot(x-R_.x-p.x,z-R_.z-p.z)<3.6)return Math.max(isFinite(h)?h:0,c.y);}}return h;};}
ANIM.arenen=dt=>{const id=IR.on;if(!id||!AR.cfg[id])return;const R_=IR.rooms[id];if(!R_||!R_.g)return;
  if(id==='gipfel'){for(const c of R_.arC){c.a+=c.sp*dt;c.m.position.x=Math.sin(c.a)*c.r;c.m.position.z=Math.cos(c.a)*c.r;}
    const pp=player.pos,fight=GD.e&&GD.e.hp>0&&state==='play';
    for(const c of R_.cp||[]){c.a+=c.sp*dt;const x=Math.sin(c.a)*c.r,z=Math.cos(c.a)*c.r;const ox=c.g.position.x,oz=c.g.position.z;c.g.position.set(x,c.y-.6+Math.sin(time*1.4+c.r)*.15,z);
      const on=Math.hypot(pp.x-R_.x-x,pp.z-R_.z-z)<3.6&&pp.y>c.y-.4;if(on&&state==='play'){pp.x+=x-ox;pp.z+=z-oz;if(!AR.saidC){AR.saidC=1;toast('Du stehst auf einer Wolke! Hier oben erreichen dich die Schockwellen nicht. Aber wird sie dunkel, spring runter.');}}
      if(fight){c.cd-=dt;if(c.cd<=0&&!c.ch){c.ch=2.6;c.cd=R(9,15);}}
      if(c.ch>0){c.ch-=dt;const k=1-c.ch/2.6;c.mat.color.setRGB(1-k*.65,1-k*.62,1-k*.5);c.mat.emissive.setRGB(.2-k*.15,.25-k*.2,.35-k*.2);if(Math.random()<dt*14)burst(new THREE.Vector3(R_.x+x+R(-3,3),c.y+R(0,1.5),R_.z+z+R(-3,3)),0x9ad8ff);
        if(c.ch<=0){if(typeof olBoltFx==='function')olBoltFx(R_.x+x,R_.z+z,0xe8f6ff);if(on&&state==='play')hurt(olD(.12));c.mat.color.setRGB(1,1,1);c.mat.emissive.setRGB(.54,.6,.72);}}}
    if(!AR.saidC0&&fight){AR.saidC0=1;setTimeout(()=>toast('Tipp: Spring auf die schwebenden Wolken, dort erreichen dich Zeus’ Bodenwellen nicht.'),6000);}}
  else if(id==='meerestempel'){if(R_.foam)R_.foam.scale.setScalar(1+Math.sin(time*1.3)*.015);if(R_.ocean)R_.ocean.position.y=-.35+Math.sin(time*.9)*.08;
    for(const s of R_.arG){s.a+=s.sp*dt;s.m.position.set(Math.sin(s.a)*s.r,s.y+Math.sin(time*2+s.r)*.6,Math.cos(s.a)*s.r);s.m.rotation.y=s.a+(s.sp>0?PI/2:-PI/2);for(const w of s.m.children)w.rotation.z=Math.sign(w.position.x)*(.3+Math.sin(time*9+s.r)*.4);}
    for(const w of R_.arW)if(w.kelp)w.m.rotation.z=Math.sin(time*1.5+w.p)*.25;}
  else if(id==='unterwelt'){for(const w of R_.arW){if(w.kelp)continue;w.a+=w.sp*dt;w.m.position.set(Math.sin(w.a)*w.r,w.y+Math.sin(time+w.p)*1.5,Math.cos(w.a)*w.r);}if(R_.riv)R_.riv.material.opacity=.3+Math.sin(time*2)*.08;}
  else if(id==='kriegsfeld'){for(const s of R_.arS)if(Math.random()<dt*3)burst(new THREE.Vector3(R_.x+s.x+R(-2,2),s.y+R(0,6),R_.z+s.z+R(-2,2)),0x3a2a24);}};
