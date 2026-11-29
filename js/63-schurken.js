/* Der Fluch der Sonnenfratze — 63-schurken.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Gesuchte Kobold-Schurken sehen nach Anführern aus =====
   Glutkönig Funkenzahn, Brummfrost und Sumpfhexer Quaxl waren nur vergrößerte normale Kobolde mit flachen, halb im Kopf steckenden Augen.
   Jetzt: echte glühende Augen (vorgezogen, leuchtend, mit Lichthof, flackern) und je ein eigenes Erkennungszeichen:
   Funkenzahn eine goldene Flammenkrone, Glutrisse und aufsteigende Funken; Brummfrost eine Eiszackenkrone und Frosthauch; Quaxl ein Hexenhut und Giftblasen. */
const SKT={glut:{eye:0xffd84a,halo:0xff7a1a,fx:0xff6a10},frost:{eye:0xe8fbff,halo:0x7ad8ff,fx:0xbfefff},gruen:{eye:0xd8ff6a,halo:0x7dff4a,fx:0x9aff5a}};
function skEyes(e,T){const g=e.g,eyes=[];for(const c of g.children.slice()){if(!c.isMesh||!c.material||!c.material.color)continue;const h=c.material.color.getHex();
    if(h===0xffd02a){c.material=new THREE.MeshBasicMaterial({color:T.eye});c.position.z=.53;c.scale.setScalar(.14);const gl=glow(T.halo,.75);gl.position.copy(c.position);gl.position.z+=.05;g.add(gl);eyes.push({m:c,gl});}
    else if(h===0x000000&&c.scale.x<.08){c.position.z=.66;c.scale.set(.03,.11,.03);}}
  return eyes;}
function skCrown(e,k){const g=new THREE.Group();g.position.y=2.08;e.g.add(g);
  if(k==='glut'){const gold=M('skGold',()=>lam({color:0xffc83d,emissive:0x6a3a00}));P(G.cyl,gold,g,0,0,0,.42,.16,.42);
    for(let i=0;i<6;i++){const a=i/6*TAU;P(G.cone,gold,g,Math.sin(a)*.38,.22,Math.cos(a)*.38,.09,.36,.09);const f=glow(0xff7a1a,.7);f.position.set(Math.sin(a)*.38,.48,Math.cos(a)*.38);g.add(f);}
    P(G.oct,basic(0xff3020),g,0,.1,.42,.09,.13,.06);
    /* Glutrisse im Gesicht */
    for(const[x,y]of[[-.32,1.9],[.3,1.45],[-.12,1.32]])P(G.box,basic(0xff8a2a),e.g,x,y,.5,.06,.18,.02).rotation.z=R(-.8,.8);}
  else if(k==='frost'){const ice=M('skIce',()=>lam({color:0xbfefff,emissive:0x1a4a6a,transparent:true,opacity:.85}));
    for(let i=0;i<7;i++){const a=i/7*TAU;P(G.cone,ice,g,Math.sin(a)*.36,.25+(i%2)*.12,Math.cos(a)*.36,.08,.5+(i%2)*.25,.08);}}
  else{const hat=M('skHat',()=>lam({color:0x2a4a1a}));P(G.cyl,hat,g,0,-.05,0,.85,.06,.85);const tip=P(G.cone,hat,g,0,.55,-.08,.42,1.2,.42);tip.rotation.x=-.25;
    P(G.cyl,M('skBand',()=>lam({color:0x8a3aa0})),g,0,.06,0,.47,.12,.47);}
  return g;}
function skUpgrade(w){const e=w.e;if(!e||e.type!=='goblin'||e.g.userData.sk)return;e.g.userData.sk=1;const k=MINIS[w.i].k,T=SKT[k];if(!T)return;
  e.sk={k,T,eyes:skEyes(e,T),crown:skCrown(e,k),t:R(0,9)};}
{const _bm=buildMinis;buildMinis=function(...a){const r=_bm(...a);try{for(const w of WORLD.minis||[])skUpgrade(w);}catch(err){console.error(err);}return r;};}
ANIM.schurken=dt=>{for(const w of WORLD.minis||[]){const e=w.e;if(!e||!e.sk||e.hp<=0||!e.g.visible)continue;const S=e.sk;S.t+=dt;
  const f=1+Math.sin(S.t*11)*.12+Math.sin(S.t*23)*.08;for(const o of S.eyes)o.gl.scale.setScalar(.75*f*(e.aggroT>0?1.35:1));
  if(S.crown&&S.k==='glut')for(const c of S.crown.children)if(c.isSprite)c.scale.setScalar(.7*(1+Math.sin(S.t*14+c.position.x*9)*.25));
  if(Math.random()<dt*(S.k==='gruen'?3:5)){const p=e.g.position,s=e.bs;burst(new THREE.Vector3(p.x+R(-.6,.6)*s,p.y+R(.6,2.2)*s,p.z+R(-.6,.6)*s),S.T.fx);}}};
