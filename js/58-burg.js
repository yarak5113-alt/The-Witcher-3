/* Der Fluch der Sonnenfratze — 58-burg.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Zorgrimms Burg aufgehübscht =====
   Drachenkönig Zorgrimm war ein Haufen Kugeln. Jetzt steht dort die Blender-Figur „zorgrimm“ (rote Schuppen, Leopardenkrone, Hörner, Kiefer als Empty „jaw“).
   Die alten Teile bleiben als unsichtbare Trefferform; Augenleuchten und Augenfarbe (eyeM) arbeiten weiter wie bisher.
   Mauern, Zinnen und gotische Türme bekommen eine helle Burgsteintextur statt der fast schwarzen, und im Thronhof brennen zwei warme Lichter. */
function burgTex(rx,ry){const t=tex('burgStein',128,128,(g,w,h)=>{g.fillStyle='#3a3440';g.fillRect(0,0,w,h);
  for(let y=0;y<8;y++)for(let x=0;x<4;x++){const l=34+Math.random()*16|0;g.fillStyle=`hsl(${R(255,285)|0},9%,${l}%)`;g.fillRect(x*32+(y%2)*16+1,y*16+1,30,14);
    g.fillStyle='rgba(255,255,255,.07)';g.fillRect(x*32+(y%2)*16+1,y*16+1,30,2);g.fillStyle='rgba(0,0,0,.22)';g.fillRect(x*32+(y%2)*16+1,y*16+13,30,2);}
  for(let k=0;k<40;k++){g.fillStyle=`rgba(${Math.random()<.5?'20,10,30':'60,30,20'},${R(.1,.3)})`;g.fillRect(R(0,w),R(0,h),R(2,10),R(2,14));}});
  const c=t.clone();c.wrapS=c.wrapT=THREE.RepeatWrapping;c.repeat.set(rx,ry);c.needsUpdate=true;return c;}
function burgSkin(){const set=(k,rx,ry,col)=>{const m=MC[k];if(!m||m.userData.burg)return;m.map=burgTex(rx,ry);m.color.setHex(col||0xffffff);m.userData.burg=1;m.needsUpdate=true;};
  set('wallM2',30,4);set('wallM3',10,4);set('dk',1,4,0xe8e0f0);}
{const _ba=buildAsh;buildAsh=function(...a){const r=_ba(...a);try{burgSkin();
  for(const[x,y,z]of[[0,26,1320],[0,18,1230]]){const l=new THREE.PointLight(0xffa860,1.3,170,1.2);l.position.set(x,y,z);world.add(l);}}catch(e){console.error(e);}return r;};}
{const _bz=buildZorgrimm;buildZorgrimm=function(...a){const r=_bz(...a);const b=WORLD.zor;if(!b)return r;const g=b.g;
  withMdl('zorgrimm',()=>{if(WORLD.zor!==b||g.userData.zm)return;g.userData.zm=1;const keep=new Set(b.eyes);for(const c of g.children)if(!keep.has(c))c.visible=false;
    const m=mdlClone('zorgrimm');if(!m)return;g.add(m);const j=m.getObjectByName('jaw');if(j)b.jaw=j;
    m.traverse(o=>{if(o.isMesh&&o.material&&o.material.name==='zg_eye')o.material=b.eyeM;});});return r;};}
