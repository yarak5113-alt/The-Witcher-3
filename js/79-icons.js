/* Der Fluch der Sonnenfratze — 79-icons.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== 3D-Icons für Schmiedewaffen, Roben und Rüstungen (v4.5.2) =====
   Stäbe hatten schon gerenderte 3D-Bilder, Schwerter, Äxte, Hämmer, Roben und Rüstungen nur flache Strichzeichnungen.
   Waffen nutzen jetzt dieselben Modelle wie in der Hand (models/w_*.glb).
   Roben und Rüstungen werden im Code als kleine 3D-Modelle gebaut, Farbe und Verzierung hängen von der Art ab
   (Leinen, Samt, Runen, Nacht bzw. Leder, Kette, Platte, Runen), der Saum von der Seltenheit. */
const IC3={m:{}};
const ic3M=(k,f)=>IC3.m[k]||(IC3.m[k]=f());
function icVar(n,bases){for(let i=bases.length-1;i>=0;i--)if(n.indexOf(bases[i])>=0)return i;return 0;}
{const _il=itemLook;itemLook=function(it){const k=_il(it);if(!it||it.pot)return k;
  if(it.slot==='stab'&&it.kind&&WPN_MDL[it.kind])return'wp:'+it.kind;
  if(it.slot==='robe'&&!it.kind){const sv={glut:4,stern:5,morgen:6,goetter:7}[it.div?'goetter':it.set];return'rb:'+(sv!==undefined?sv:icVar(it.name||'',SLOTS.robe.bases));}
  if(it.kind==='ruestung')return'ar:'+icVar(it.name||'',SMITH_A.robe.b);
  return k;};}
/* Bild rendern: Modell einpassen, Seltenheitsschein dahinter */
function ic3Draw(slot,r,kind,build,own){const k=slot+r+kind;if(ICON[k])return ICON[k];const rr=icr();if(!rr)return null;
  const g=build(r);if(!g)return null;const[w,h]=ISZ[slot]||[1,1],c=document.createElement('canvas');c.width=w*96;c.height=h*96;
  ICR.sc.add(g);g.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(g),ce=bb.getCenter(new THREE.Vector3()),s=bb.getSize(new THREE.Vector3());
  const hh=Math.max(s.y/2,s.x/2*c.height/c.width)*1.1,hw=hh*c.width/c.height,cam=ICR.cam;cam.left=-hw;cam.right=hw;cam.top=hh;cam.bottom=-hh;
  cam.position.set(ce.x,ce.y,ce.z+20);cam.lookAt(ce);cam.updateProjectionMatrix();rr.setSize(c.width,c.height,false);rr.render(ICR.sc,cam);ICR.sc.remove(g);
  const x=c.getContext('2d'),col=RAR[r].c,gr=x.createRadialGradient(c.width/2,c.height*.42,0,c.width/2,c.height*.42,Math.max(c.width,c.height)*.55);
  gr.addColorStop(0,col+'66');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,c.width,c.height);x.drawImage(rr.domElement,0,0);
  if(own)g.traverse(o=>{if(o.geometry&&!SHARED.has(o.geometry))o.geometry.dispose();});return ICON[k]=c.toDataURL();}
const ic3Lam=(c,e)=>ic3M('l'+c+'_'+(e||0),()=>new THREE.MeshLambertMaterial({color:c,emissive:e||0}));
const ic3Steel=c=>ic3M('s'+c,()=>new THREE.MeshPhongMaterial({color:c,shininess:90,specular:0x9a9aaa}));
const ic3Add=(g,geo,mat,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.rotation.set(rx,ry,rz);g.add(m);return m;};
/* Robe: weiter Körper mit Glockensaum, schräge Ärmel, Kragen, Gürtel, Zierstreifen */
const RB_LOOK=[{c:0xd8c8a0,t:0x9a7a4a,deco:''},{c:0x8a2a4a,t:0xffc84a,deco:'saum'},{c:0x2a5a9a,t:0x7ae8ff,deco:'rune'},{c:0x1c1a3a,t:0xffd84a,deco:'stern'},
  {c:0x5a1408,t:0xff8a2a,deco:'rune'},{c:0x14123a,t:0xb89aff,deco:'stern'},{c:0xfff4d8,t:0xffc83a,deco:'saum'},{c:0x1a5a8a,t:0x7ae8ff,deco:'saum'}];
function ic3Robe(v,r){const L=RB_LOOK[v]||RB_LOOK[0],g=new THREE.Group(),cloth=ic3Lam(L.c),trim=ic3Lam(parseInt(RAR[r].c.slice(1),16)),gold=ic3Lam(L.t,L.deco==='rune'?0x2a6a8a:0);
  const prof=[[0,1.02],[.17,1.02],[.3,.95],[.44,.84],[.4,.5],[.33,.12],[.42,-.4],[.56,-.88],[.62,-1.02],[0,-1.02]].map(([a,b])=>new THREE.Vector2(a,b));
  ic3Add(g,new THREE.LatheGeometry(prof,20),cloth,0,0,0,1,1,.72);
  for(const s of[-1,1]){const sl=ic3Add(g,new THREE.CylinderGeometry(.13,.24,.95,12),cloth,s*.55,.42,0,1,1,.8,0,0,s*.55);
    ic3Add(g,new THREE.TorusGeometry(.24,.04,6,16),trim,s*.78,.03,0,1,1,.8,PI/2,0,s*.55);}
  ic3Add(g,new THREE.TorusGeometry(.19,.05,6,16),trim,0,.98,0,1,1,.72,PI/2,0,0);
  ic3Add(g,new THREE.CylinderGeometry(.345,.345,.09,20),gold,0,.12,0,1,1,.72);ic3Add(g,new THREE.BoxGeometry(.12,.12,.04),gold,0,.12,.25,1,1,1);
  ic3Add(g,new THREE.TorusGeometry(.6,.035,6,28),trim,0,-.97,0,1,1,.72,PI/2,0,0);
  ic3Add(g,new THREE.BoxGeometry(.07,1.9,.02),trim,0,-.02,.335,1,1,1,-.05,0,0);
  if(L.deco==='saum')ic3Add(g,new THREE.TorusGeometry(.55,.025,6,28),gold,0,-.8,0,1,1,.72,PI/2,0,0);
  if(L.deco==='rune')for(let i=0;i<6;i++){const y=-.75+i*.13;ic3Add(g,new THREE.BoxGeometry(.1,.04,.02),gold,(i%2?.18:-.18)*(1+(-.75-y)*-.2),y,.36+(-y)*.03,1,1,1,0,0,i%2?.6:-.6);}
  if(L.deco==='stern'){const st=ic3Lam(0xffe27a,0x6a5000);for(const[x,y]of[[-.2,-.6],[.24,-.35],[-.12,-.15],[.18,-.82],[-.3,-.9],[.1,.55],[-.22,.6]])ic3Add(g,new THREE.OctahedronGeometry(.05),st,x,y,.4+(-y>0?-y*.12:0),1,1,.4);}
  g.rotation.y=-.25;return g;}
/* Rüstung: Brustpanzer mit Schulterstücken, Gürtel und Stein in Seltenheitsfarbe */
const AR_LOOK=[{c:0x8a5a30,m:0,band:0x5a3a1a},{c:0x9aa0ac,m:1,band:0x6a6a74,ring:1},{c:0xaab0bc,m:1,band:0x8a6a3a},{c:0x3a3e52,m:1,band:0x2a2a36,rune:1}];
function ic3Armor(v,r){const L=AR_LOOK[v]||AR_LOOK[0],g=new THREE.Group(),met=L.m?ic3Steel(L.c):ic3Lam(L.c),band=ic3Lam(L.band),gem=ic3Lam(parseInt(RAR[r].c.slice(1),16),0x333333);
  const prof=[[0,.95],[.2,.95],[.42,.86],[.5,.6],[.46,.2],[.38,-.25],[.42,-.62],[.44,-.8],[0,-.8]].map(([a,b])=>new THREE.Vector2(a,b));
  ic3Add(g,new THREE.LatheGeometry(prof,20),met,0,0,0,1,1,.68);
  for(const s of[-1,1]){ic3Add(g,new THREE.SphereGeometry(.28,14,10,0,TAU,0,PI/2),met,s*.55,.78,0,1,.9,1,0,0,s*-.35);ic3Add(g,new THREE.TorusGeometry(.27,.03,6,16),band,s*.55,.78,0,1,1,1,PI/2,0,s*-.35);}
  ic3Add(g,new THREE.CylinderGeometry(.4,.4,.12,20),band,0,-.3,0,1,1,.7);ic3Add(g,new THREE.BoxGeometry(.16,.14,.05),ic3Lam(0xd8b060),0,-.3,.28,1,1,1);
  if(L.ring)for(const y of[.3,.05,-.55])ic3Add(g,new THREE.TorusGeometry(.45,.015,4,24),band,0,y,0,1,1,.68,PI/2,0,0);
  else if(L.m)for(const y of[.38,.1])ic3Add(g,new THREE.BoxGeometry(.7,.025,.02),band,0,y,.33,1,1,1);
  else for(const y of[.5,.2,-.55])ic3Add(g,new THREE.BoxGeometry(.06,.05,.02),band,.12,y,.34,1,1,1);
  if(L.rune)for(let i=0;i<5;i++)ic3Add(g,new THREE.BoxGeometry(.05,.16,.02),ic3Lam(0x7ae8ff,0x2a8aaa),-.2+i*.1,.45-(i%2)*.1,.33,1,1,1,0,0,i%2?.4:-.4);
  ic3Add(g,new THREE.OctahedronGeometry(.08),gem,0,.55,.33,1,1,.5);g.rotation.y=-.25;return g;}
/* Waffe: dasselbe Modell wie in der Hand, schräg gestellt */
function ic3Weapon(kind){const m=WPN_MDL[kind];if(!MDL[m]){if(!IC3['w'+m]){IC3['w'+m]=1;withMdl(m,()=>{for(const k in ICON)if(k.includes('wp:'))delete ICON[k];try{if(!$('invP').hidden)renderInv();}catch(e){}});}return null;}
  const g=new THREE.Group(),o=mdlClone(m);g.add(o);g.updateMatrixWorld(true);const s=new THREE.Box3().setFromObject(o).getSize(new THREE.Vector3());
  /* längste Achse nach oben drehen, dann leicht schräg */
  if(s.z>s.y&&s.z>=s.x)o.rotation.x=-PI/2;else if(s.x>s.y)o.rotation.z=PI/2;g.rotation.set(.15,.6,-.35);return g;}
{const _ii=itemIcon;itemIcon=function(slot,r,kind){if(typeof kind==='string'){const[a,b]=kind.split(':');
    try{if(a==='rb'){const u=ic3Draw(slot,r,kind,rr=>ic3Robe(+b,rr),true);if(u)return u;return _ii(slot,r,undefined);}
      if(a==='ar'){const u=ic3Draw(slot,r,kind,rr=>ic3Armor(+b,rr),true);if(u)return u;return _ii(slot,r,'ruestung');}
      if(a==='wp'){const u=ic3Draw(slot,r,kind,()=>ic3Weapon(b),false);if(u)return u;return _ii(slot,r,b);}}catch(e){console.error(e);}}
  return _ii(slot,r,kind);};}
