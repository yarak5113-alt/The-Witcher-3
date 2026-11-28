/* Der Fluch der Sonnenfratze — 32-leistung.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===================== LEISTUNG: WENIGER ZEICHNEN =====================
   1) Blender-Modelle werden wieder nach Sichtkegel aussortiert (vorher immer gezeichnet, auch hinter der Kamera).
   2) Vegetationskacheln: nur Kacheln im Sichtkegel und innerhalb der Nebelgrenze werden gezeichnet.
   3) Sichtweite: Objekte, die ganz im Nebel liegen, werden nicht mehr gezeichnet; kleine Dinge schon früher (kleine Dinge sieht man auf 150 m ohnehin nicht).
      Große Wahrzeichen (Radius ab 25 m) bleiben immer sichtbar. Ausgeblendet wird über Ebenen (layers), damit kein Spielcode, der „visible“ setzt, gestört wird.
   Alle Vegetationskacheln bekommen Instanzfarben (fehlende in Weiß): three.js r128 merkt nicht, wenn sich Kacheln mit und ohne Farben ein Material teilen, und stürzt dann je nach Zeichenreihenfolge ab.
   Lichter werden nie ausgeblendet (eine andere Lichtzahl würde alle Shader neu übersetzen und ruckeln). */
const PERF={list:[],i:0,scanT:0,fr:new THREE.Frustum(),pm:new THREE.Matrix4(),sp:new THREE.Sphere(),bx:new THREE.Box3(),v:new THREE.Vector3(),map:new WeakMap(),ch:null,lo:new THREE.SphereGeometry(1,7,5)};SHARED.add(PERF.lo);
{const _gp=glbPrep;glbPrep=function(r){const o=_gp(r);r.traverse(m=>{if(m.isMesh&&!m.isSkinnedMesh)m.frustumCulled=true;});return o;};}
function pfSkip(o){if(o.isInstancedMesh||o.isLight||o===WORLD.skyM||o.userData.noCull)return true;if(typeof grass!=='undefined'&&o===grass)return true;return false;}
/* Liste der obersten Weltobjekte mit Radius und zeichenbaren Teilen; neu eingehängte Modellteile kommen beim nächsten Durchlauf dazu */
function pfScanStep(){const W=world.children;if(!PERF.next)PERF.next=[],PERF.si=0;const end=Math.min(W.length,PERF.si+350);for(;PERF.si<end;PERF.si++){const o=W[PERF.si];if(pfSkip(o))continue;let it=PERF.map.get(o);
    const parts=[];let spr=false;o.traverse(m=>{if((m.isMesh||m.isSprite||m.isPoints)&&!m.isInstancedMesh){parts.push(m);if(m.isSprite)spr=true;}});if(!parts.length)continue;
    if(!it||it.n!==parts.length){PERF.bx.makeEmpty();for(const m of parts){if(m.isSprite){PERF.v.setFromMatrixPosition(m.matrixWorld);PERF.bx.expandByPoint(PERF.v);continue;}const g=m.geometry;if(!g)continue;if(!g.boundingBox)g.computeBoundingBox();
        const b=g.boundingBox.clone().applyMatrix4(m.matrixWorld);PERF.bx.union(b);}
      if(PERF.bx.isEmpty())continue;const c=PERF.bx.getCenter(new THREE.Vector3());const r=PERF.bx.getSize(PERF.v).length()/2;
      it={o,parts,n:parts.length,ox:c.x-o.position.x,oy:c.y-o.position.y,oz:c.z-o.position.z,r,spr,hid:false};PERF.map.set(o,it);}
    else{it.parts=parts;if(it.hid)for(const m of parts)m.layers.mask=2;}
    PERF.next.push(it);}
  if(PERF.si>=W.length){PERF.list=PERF.next;PERF.next=null;PERF.i=0;PERF.scanT=3;}}
function pfSet(it,h){if(it.hid===h)return;it.hid=h;const k=h?2:1;for(const m of it.parts)m.layers.mask=k;}
function pfTick(dt){if(!world||state==='title')return;const cam=camera.position,ff=scene.fog?scene.fog.far:400;
  if(PERF.next)pfScanStep();else{PERF.scanT-=dt;if(PERF.scanT<=0)pfScanStep();}
  /* Sichtweite: pro Bild ein Sechstel der Liste */
  const L=PERF.list,n=L.length;if(n){const step=Math.ceil(n/6);for(let k=0;k<step;k++){const it=L[PERF.i];PERF.i=(PERF.i+1)%n;if(!it)continue;const o=it.o;
    if(!o.parent){continue;}if(it.r>=25){pfSet(it,false);continue;}
    const d=Math.hypot(o.position.x+it.ox-cam.x,o.position.y+it.oy-cam.y,o.position.z+it.oz-cam.z)-it.r;
    const md=Math.min(ff+12,Math.max(it.spr?200:0,90+it.r*50));pfSet(it,d>md);}}
  /* Vegetationskacheln: Nebelgrenze und Sichtkegel, jedes Bild */
  camera.updateMatrixWorld();PERF.pm.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);PERF.fr.setFromProjectionMatrix(PERF.pm);
  const RR=Math.max(ff,200)+30,hx=CK/2;for(const c of CHUNKS){const m=c.m;if(!m)continue;if(!m.instanceColor){const w=new THREE.Color(1,1,1);for(let i=0;i<m.count;i++)m.setColorAt(i,w);m.instanceColor.needsUpdate=true;}if(c.y===undefined){const h=H(c.x,c.z);c.y=isFinite(h)?h:0;}
    const dx=Math.max(0,Math.abs(c.x-cam.x)-hx),dz=Math.max(0,Math.abs(c.z-cam.z)-hx),cd=Math.hypot(dx,dz);let vis=cd<RR;
    /* Baumkronen: ferne Kacheln mit gröberer Kugel */
    if(m.userData.hi===undefined)m.userData.hi=m.geometry===G.sph;if(m.userData.hi){const w=cd<60?G.sph:PERF.lo;if(m.geometry!==w)m.geometry=w;}
    if(vis){PERF.sp.center.set(c.x,c.y+10,c.z);PERF.sp.radius=CK*.72+40;vis=PERF.fr.intersectsSphere(PERF.sp);}m.visible=vis&&!inInt();}}
ANIM.leistung=dt=>pfTick(dt);
