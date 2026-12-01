/* Der Fluch der Sonnenfratze — 77-ruestung.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Rüstung sieht man (v4.12) =====
   Hut, Robe und Amulett waren bisher unsichtbar. Jetzt hat jedes Teil ein eigenes Design am Helden:
   Hut: Feder (Filzhut), Bommel (Spitzhut), Stern (Sternenhut), Sichelmond (Mondhut). Robe: Saumfarbe (Leinen), Samtkragen mit Goldknöpfen (Samt),
   leuchtendes Runenband (Runen), Sternenumhang (Nacht). Amulett: Kupfer, Silber mit Stein, Mondstein, Sonnenscheibe.
   Sets bekommen ganze Looks: Paktglut (Flammen), Sternenwirker (kreisende Sterne), Morgenrot (Sonnenstrahlen), und die Götterrüstung
   (Ares: roter Helmkamm, Poseidon: Schuppen-Schulterstücke und Meeresumhang, Hades: Seelenflamme mit Irrlichtern).
   Die Seltenheit färbt Bänder und Steine, ab Legendär glüht es. Andere Spieler sehen das Design auch (Feld 6 im Aussehens-Text). */
const ARM_D={
  hut:{feder:{a:0},spitz:{a:0},stern:{a:0xffe070},mond:{a:0xbfe0ff},glut:{m:0xff6a3a,a:0xff6a1a},stern2:{m:0x6a9aff,a:0x5af0ff},morgen:{m:0xfff4d0,a:0xffd040},ares:{m:0xe05a3a,a:0xff3a2a}},
  robe:{leinen:{a:0},samt:{a:0x6a1a8a},runen:{a:0},nacht:{a:0x1a1a4a},glut:{a:0xff6a1a,c:0x3a0a06},stern2:{a:0x5af0ff,c:0x101a40},morgen:{a:0xffd040,c:0xfff4d8},poseidon:{a:0x5ad8ff,c:0x0a4a5a}},
  amu:{kupfer:{a:0xc87a40},silber:{a:0xd8e0f0},mond:{a:0xbfe0ff},sonne:{a:0xffd040},glut:{a:0xff6a1a},stern2:{a:0x5af0ff},morgen:{a:0xffe070},hades:{a:0x5aff9a}}};
const ARM_SET={glut:'glut',stern:'stern2',morgen:'morgen'},ARM_DIV={ares:'ares',poseidon:'poseidon',hades:'hades'};
const ARM_NAME={hut:[['Filzhut','feder'],['Spitzhut','spitz'],['Sternenhut','stern'],['Mondhut','mond']],robe:[['Leinenrobe','leinen'],['Samtrobe','samt'],['Runenrobe','runen'],['Nachtrobe','nacht']],
  amu:[['Kupfer','kupfer'],['Silber','silber'],['Mondstein','mond'],['Sonnen','sonne']]};
function armId(it){if(!it||!ARM_D[it.slot])return'';const T_=ARM_D[it.slot];
  if(it.div&&T_[ARM_DIV[it.div]])return ARM_DIV[it.div];if(it.set&&T_[ARM_SET[it.set]])return ARM_SET[it.set];
  const n=String(it.name||'');for(const[s,id]of ARM_NAME[it.slot])if(n.includes(s))return id;
  return ARM_NAME[it.slot][Math.max(0,Math.min(3,Math.floor(((it.lvl|0)-1)/1.2)))][1];}
const armCode=it=>{const id=armId(it);return id?id+'.'+Math.max(0,Math.min(RAR.length-1,it.r|0)):'';};
function myArmLook(){const e=RPG.eq||{};return['hut','robe','amu'].map(s=>armCode(e[s])).join(',');}

/* --- Maße der Figur aus den benannten Teilen des Modells lesen --- */
const ARM_HAT=/^(hatCone|brim|hatBand|helm|helmRim|hoodTop|hoodBack|crest|hatTip|coif)$/,ARM_TORSO=/^(robeTop|chest|torso|doublet|corset)$/;
function armBox(space,re){const b=new THREE.Box3(),t=new THREE.Box3(),inv=new THREE.Matrix4();space.updateMatrixWorld(true);inv.copy(space.matrixWorld).invert();let n=0;
  space.traverse(o=>{if(!o.isMesh||!re.test(o.name))return;if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();t.copy(o.geometry.boundingBox).applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld));b.union(t);n++;});
  return n?b:null;}
function armDims(B){if(B.armDim!==undefined)return B.armDim;let head=null;for(const k of['armL','armR'])if(B[k]&&B[k].parent){B[k].parent.traverse(o=>{if(!head&&o.name==='head')head=o;});if(head)break;}
  if(!head){B.armDim=null;return null;}const space=head.parent,H_=armBox(space,/^head$/),hat=armBox(space,ARM_HAT)||H_,tor=armBox(space,ARM_TORSO)||armBox(space,/^(robeSkirt|skirt|belt)$/);
  if(!H_||!tor){B.armDim=null;return null;}const c=new THREE.Vector3();H_.getCenter(c);
  const bd=armBox(space,/^beard$/);B.armDim={space,front:bd?Math.max(tor.max.z,bd.max.z):tor.max.z,hx:c.x,hz:c.z,hy:c.y,hr:Math.max(H_.max.x-H_.min.x,H_.max.z-H_.min.z)/2,top:hat.max.y,band:hat===H_?H_.max.y-.05:Math.max(hat.min.y+.06,H_.max.y-.15),
    tTop:tor.max.y,tBot:tor.min.y,tFront:tor.max.z,tBack:tor.min.z,tW:tor.max.x-tor.min.x};return B.armDim;}

/* --- Bauteile --- */
const armMat=(c,e)=>M('arm'+c+'_'+(e||0),()=>lam(e?{color:c,emissive:e}:{color:c}));
const armEm=(c,k)=>new THREE.Color(c).multiplyScalar(k).getHex();
function armTint(B,re,col,root){if(col==null)return;root.traverse(o=>{if(!o.isMesh||!re.test(o.name)||o.material.name==='robe'||(B.robeM&&B.robeM.includes(o.material)))return;
  if(!B.armT.some(x=>x.o===o))B.armT.push({o,m:o.material});const m=o.material.clone();m.color=new THREE.Color(col);o.material=m;});}
function armBuild(B,cls,code,add,anim){const D=armDims(B);if(!D)return;const sp=D.space,[hc,rc,ac]=String(code||'').split(',');
  const parse=c=>{if(!c)return null;const[id,r]=c.split('.');return{id,r:Math.max(0,Math.min(RAR.length-1,+r||0))};};
  const glowOn=r=>r>=3;
  /* ----- Hut ----- */
  const h=parse(hc);if(h&&ARM_D.hut[h.id]){const d=ARM_D.hut[h.id],rc_=RAR[h.r].h,acc=d.a||(h.id==="feder"&&!h.r?0xe05a3a:rc_);
    armTint(B,/^(hatBand|hatBuckle|helmRim|hatStar|hoodPin|mossBand|plume\d)$/,acc,sp);if(d.m)armTint(B,/^(hatCone|brim|helm|hoodTop|hoodTail|hatTip|coif|crest)$/,d.m,sp);
    const top=new THREE.Vector3(D.hx,D.top,D.hz),s=Math.max(.6,D.hr/.3);
    const P_=(geo,mat,x,y,z,sx,sy,sz,par)=>{const m=P(geo,mat,par||sp,x,y,z,sx,sy,sz);B.rlookA.push(m);return m;};
    if(h.id==='feder'){const f=P_(G.cone,armMat(acc,armEm(acc,.25)),D.hx+D.hr*.9,D.band+.35*s,D.hz-.05,.1*s,1*s,.04*s);f.rotation.z=-.45;}
    else if(h.id==='spitz'){P_(G.sph,armMat(acc,armEm(acc,.3)),top.x,top.y+.06,top.z,.11*s,.11*s,.11*s);}
    else if(h.id==='stern'){const st=P_(G.oct,armMat(acc,armEm(acc,.7)),top.x,top.y+.18*s,top.z,.13*s,.18*s,.05*s);anim.push(t=>{st.rotation.y=t*1.5;});if(glowOn(h.r)){const g=glow(acc,.9*s);g.position.copy(st.position);add(g,sp);}}
    else if(h.id==='mond'){const m=P_(G.torus,armMat(acc,armEm(acc,.6)),D.hx,D.band+.12*s,D.hz+D.hr*.95,.16*s,.16*s,.25*s);m.geometry=new THREE.TorusGeometry(1,.22,6,14,PI*1.25);m.rotation.z=PI*.62;}
    else if(h.id==='glut'){for(let i=0;i<7;i++){const a=i/7*TAU,f=P_(G.cone,armMat(0xff8a2a,0xc03a00),D.hx+Math.sin(a)*D.hr*1.05,D.band+.16*s,D.hz+Math.cos(a)*D.hr*1.05,.07*s,(.3+.12*(i%2))*s,.07*s);anim.push(t=>{f.scale.y=(.3+.12*(i%2)+.06*Math.sin(t*9+i))*s;});}
      const g=glow(0xff6a1a,1.4*s);g.position.set(D.hx,D.band+.2*s,D.hz);add(g,sp);}
    else if(h.id==='stern2'){const ring=new THREE.Group();ring.position.set(D.hx,D.top+.25*s,D.hz);add(ring,sp);for(let i=0;i<3;i++){const a=i/3*TAU,st=P(G.oct,armMat(0xbff8ff,0x2a9ab0),ring,Math.sin(a)*D.hr*1.4,0,Math.cos(a)*D.hr*1.4,.07*s,.1*s,.07*s);const g=glow(0x5af0ff,.5*s);st.add(g);g.scale.divideScalar(.08*s);}
      anim.push(t=>{ring.rotation.y=t*1.2;ring.position.y=D.top+.25*s+Math.sin(t*2)*.05;});}
    else if(h.id==='morgen'){const halo=new THREE.Group();halo.position.set(D.hx,D.hy+.1,D.hz-D.hr*1.15);add(halo,sp);
      for(let i=0;i<12;i++){const a=i/12*TAU,r_=P(G.cone4,armMat(0xffe070,0xa06000),halo,Math.sin(a)*D.hr*1.5,Math.cos(a)*D.hr*1.5,0,.05*s,(i%2?.22:.34)*s,.02*s);r_.rotation.z=-a;}
      const g=glow(0xffd040,2.2*s);halo.add(g);anim.push(t=>{halo.rotation.z=t*.4;});}
    else if(h.id==='ares'){for(let i=0;i<7;i++){const a=(i/6-.5)*PI*.95;P_(G.box,armMat(0xd82a1a,0x400800),D.hx,D.top+.05*s+Math.cos(a)*.16*s,D.hz+Math.sin(a)*D.hr*1.05,.06*s,.26*s,.14*s).rotation.x=a;}
      for(const sx of[-1,1]){const w=P_(G.cone,armMat(0xe0a040,0x402000),D.hx+sx*D.hr*1.02,D.band+.1*s,D.hz,.05*s,.3*s,.05*s);w.rotation.z=-sx*.9;}
      const g=glow(0xff3a2a,1.2*s);g.position.set(D.hx,D.top+.2*s,D.hz);add(g,sp);}
    if(glowOn(h.r)&&!['stern','glut','stern2','morgen','ares'].includes(h.id)){const g=glow(acc,.7*s);g.position.copy(top).setY(top.y+.1);add(g,sp);}}
  /* ----- Robe ----- */
  const r=parse(rc);if(r&&ARM_D.robe[r.id]){const d=ARM_D.robe[r.id],rc_=RAR[r.r].h,acc=d.a||rc_,tw=Math.max(.5,D.tW),s=tw/.9;
    armTint(B,/^(sash|belt|collar|hem|fringe|tabardF|tabardB|capeCollar|furCollar|rope|bandolier|tassets|gorget)$/,acc,sp);
    const P_=(geo,mat,x,y,z,sx,sy,sz,par)=>{const m=P(geo,mat,par||sp,x,y,z,sx,sy,sz);B.rlookA.push(m);return m;};
    const cape=(col,stars,em)=>{if(B.noCape)return;armTint(B,/^cape$/,col,sp);if(cls==='strolch')return;const g=new THREE.Group();g.position.set(D.hx,D.tTop-.02,D.tBack-.04);add(g,sp);
      const c=P(G.plane,M('armCape'+col,()=>lam({color:col,emissive:em||0,side:THREE.DoubleSide})),g,0,-(D.tTop-.35)/2,0,tw*1.1,D.tTop-.35,1);c.rotation.y=PI;
      if(stars)for(let i=0;i<9;i++){const p=glow(stars,.18+.1*(i%3));p.position.set((((i*37)%10)/10-.5)*tw,-.2-((i*53)%10)/10*(D.tTop-.6),-.03);g.add(p);}
      anim.push((t,spd)=>{g.rotation.x=.08+Math.min(.5,spd*.05)+Math.sin(t*2.3)*.03;});};
    const pauld=(mat,spikes,fin)=>{for(const k of['armL','armR']){const A=B[k];if(!A)continue;const sx=k==='armL'?-1:1;let has=false;A.traverse(o=>{if(/^pauldron/.test(o.name))has=true;});
      if(has){armTint(B,/^pauldron/,mat.color.getHex(),A);continue;}const p=P_(G.cap,mat,sx*.03,.02,0,.17*s,.13*s,.19*s,A);
      if(spikes)for(let i=0;i<3;i++){const c=P_(G.cone,mat,sx*(.04+i*.06),.14*s,(i-1)*.08,.035*s,.16*s,.035*s,A);c.rotation.z=-sx*.4;}
      if(fin)for(let i=0;i<3;i++){const c=P_(G.cap,mat,sx*.08,.0-i*.07,0,.15*s-.02*i,.08*s,.17*s-.02*i,A);c.rotation.z=sx*(.5+.25*i);}}};
    if(r.id==='samt'){for(let i=0;i<3;i++)P_(G.sph,armMat(0xffd040,0x403000),D.hx,D.tTop-.14-i*.14,D.tFront+.01,.035,.035,.025);}
    else if(r.id==='runen'){const b=P_(G.torus,armMat(rc_,armEm(rc_,.8)),D.hx,D.tBot+.1,(D.tFront+D.tBack)/2,tw*.47,(D.tFront-D.tBack)*.55,.12);b.rotation.x=PI/2;
      if(glowOn(r.r)){const g=glow(rc_,.8*s);g.position.set(D.hx,D.tBot+.08,D.tFront+.05);add(g,sp);}}
    else if(r.id==='nacht'){cape(0x14143a,0xbfd8ff);}
    else if(r.id==='glut'){pauld(armMat(0x3a0a06,0xa02a00),true);cape(0x3a0a06,0xff6a1a,0x200400);}
    else if(r.id==='stern2'){pauld(armMat(0x1a2a5a,0x1a6a8a),true);cape(0x101a40,0x9af8ff,0x040a20);}
    else if(r.id==='morgen'){pauld(armMat(0xfff0c0,0x806020),true);cape(0xfff4d8,0xffd040,0x403010);}
    else if(r.id==='poseidon'){pauld(armMat(0x2a9ab0,0x0a3a4a),false,true);cape(0x0a4a5a,0x9af0ff,0x021a20);
      const tr=new THREE.Group();tr.position.set(D.hx,D.tTop-.25,D.tFront+.02);add(tr,sp);const gm=armMat(0xffd040,0x403000);P(G.box,gm,tr,0,-.06,0,.025,.2,.02);for(const x of[-.06,0,.06])P(G.cone4,gm,tr,x,.06,0,.025,.08,.02);P(G.box,gm,tr,0,.02,0,.14,.02,.02);}}
  /* ----- Amulett ----- */
  const a=parse(ac);if(a&&ARM_D.amu[a.id]){const d=ARM_D.amu[a.id],rc_=RAR[a.r].h,acc=d.a||rc_;
    let pend=null;sp.traverse(o=>{if(o.name==='pendant'||o.name==='brooch'||o.name==='hoodPin')pend=pend||o;});
    const ts=Math.max(1,D.tW/.6),py=D.tTop-.22*ts,pz=D.front+.03,am=new THREE.Group();am.position.set(D.hx,py,pz);am.scale.setScalar(1.5*ts);add(am,sp);if(pend&&pend.name==='pendant'){B.armHide.push(pend);pend.visible=false;}
    const ch=armMat(a.id==='kupfer'?0xa06030:0xd8c890);for(const sx of[-1,1]){const c=P(G.cyl,ch,am,sx*.07,.1,-.02,.008,.24,.008);c.rotation.z=sx*.55;}
    const gem=c=>armMat(c,armEm(c,a.r>=2?.7:.35));
    if(a.id==='kupfer'||a.id==='silber'){const disc=P(G.cyl,armMat(acc,armEm(acc,.15)),am,0,0,0,.07,.02,.07);disc.rotation.x=PI/2;P(G.oct,gem(rc_),am,0,0,.015,.03,.03,.015);}
    else if(a.id==='mond'){const m=P(G.torus,gem(acc),am,0,0,0,.07,.07,.2);m.geometry=new THREE.TorusGeometry(1,.3,6,12,PI*1.3);m.rotation.z=PI*.85;}
    else if(a.id==='sonne'||a.id==='morgen'){const disc=P(G.cyl,gem(acc),am,0,0,0,.065,.02,.065);disc.rotation.x=PI/2;for(let i=0;i<8;i++){const t=i/8*TAU,c=P(G.cone4,gem(acc),am,Math.sin(t)*.1,Math.cos(t)*.1,0,.018,.05,.01);c.rotation.z=-t;}}
    else if(a.id==='glut'){const g=P(G.oct,gem(0xff6a1a),am,0,0,0,.06,.09,.04);anim.push(t=>{g.rotation.y=t*2;});}
    else if(a.id==='stern2'){const g=P(G.oct,gem(0x9af8ff),am,0,0,0,.05,.1,.03);anim.push(t=>{g.rotation.y=t*2.5;});}
    else if(a.id==='hades'){const g=P(G.oct,gem(0x5aff9a),am,0,0,0,.055,.09,.04);const wisp=[];for(let i=0;i<3;i++){const w=glow(0x5aff9a,.22);w.material=w.material.clone();am.add(w);wisp.push(w);}
      anim.push(t=>{g.rotation.y=t*1.5;wisp.forEach((w,i)=>{const k=(t*.6+i/3)%1;w.position.set(Math.sin(t*2+i*2)*.08,k*.5,.02);w.material.opacity=1-k;});});}
    if(a.r>=3||['glut','stern2','morgen','hades'].includes(a.id)){const g=glow(acc,.45);g.position.z=.03;am.add(g);}}}
function armClear(B){for(const x of B.rlookA||[])if(x.parent)x.parent.remove(x);for(const x of B.armObj||[])if(x.parent)x.parent.remove(x);
  for(const t of B.armT||[])t.o.material=t.m;for(const o of B.armHide||[])o.visible=true;B.rlookA=[];B.armObj=[];B.armT=[];B.armHide=[];B.armAnim=[];}
function armApply(B,cls,code,noCape,refs){armClear(B);B.noCape=noCape;B.robeM=refs&&refs.robe&&refs.robe.userData.glb?Object.values(refs.robe.userData.glb):[];try{armBuild(B,cls,code,(m,par)=>{par.add(m);B.armObj.push(m);},B.armAnim);}catch(e){console.warn('Rüstung',e);}}
/* eigener Held */
let ARM_LP=null;
ANIM.ruestungLook=dt=>{const B=hero.userData&&hero.userData.body;if(!B||typeof RPG==='undefined'||!RPG.eq)return;const code=myArmLook(),nc=!!RPG.eq.ruecken,key=code+'#'+player.cls+'#'+nc;
  if(B.armK!==key){B.armK=key;armApply(B,player.cls,code,nc,HEROL);}const p=player.pos,sp_=ARM_LP?Math.hypot(p.x-ARM_LP.x,p.z-ARM_LP.z)/Math.max(dt,.001):0;ARM_LP=p.clone();for(const f of B.armAnim||[])f(time,Math.min(20,sp_));};
/* andere Spieler: Feld 6 im Aussehens-Text */
{const _ml=myLook;myLook=function(){return(_ml()+'|'+myArmLook()).slice(0,200);};}
ANIM.ruestungFremd=dt=>{if(typeof remotes==='undefined')return;for(const r of remotes.values()){if(!r||!r.g)continue;const B=r.g.userData.body;if(!B)continue;
  const parts=String(r.pr&&r.pr.eq||'').slice(0,200).split('|'),code=(parts[5]||'').slice(0,60),cls=(r.g.userData.refs||{}).cls||'magier',key=code+'#'+cls+'#'+!!parts[4];
  if(B.armK!==key){B.armK=key;armApply(B,cls,code,!!parts[4],r.g.userData.refs);}for(const f of B.armAnim||[])f(time,0);}};
