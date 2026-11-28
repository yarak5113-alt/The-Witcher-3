/* Der Fluch der Sonnenfratze — 25-duester.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===================== FARBSTIL „DÜSTERTRAUM“: die ganze Welt im bösen Märchenstil =====================
   Jede Textur in der Szene (Häuser, Mauern, Dächer, Pflaster, Bäume, Blender-Modelle) bekommt eine überarbeitete Kopie:
   Relief (geprägte Kanten), Glanz an hellen Kanten, dunklere Mitteltöne in Blau-Violett, kräftigere Farben.
   Stein, Mauern, Dächer und Rinde bekommen zusätzlich Moosflecken und Tropfspuren. Der Himmel wird violett und bedrohlich.
   Beim Zurückschalten werden die Originale wieder eingesetzt. Dazu kommt der Bildfilter „mode 3“ aus 21-farbstil.js. */
const DT={on:false,cache:new Map(),ud:new WeakMap(),t:0,scan:0};
const DT_STONE=/^(wall|stone|dark|hall|cobble|roof|iron|path|bark|brick|fst|gst|ash|lava)/i;
function dtKey(img){for(const k in texCache)if(texCache[k]===img)return k;return'';}
const dtHash=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s);};
/* nahtloses Wertrauschen auf einem G×G-Gitter */
function dtNoise(u,v,G,seed){const x=u*G,y=v*G,ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy,sx=fx*fx*(3-2*fx),sy=fy*fy*(3-2*fy);
  const h=(a,b)=>dtHash(((a%G)+G)%G+seed,((b%G)+G)%G+seed*7);return(h(ix,iy)*(1-sx)+h(ix+1,iy)*sx)*(1-sy)+(h(ix,iy+1)*(1-sx)+h(ix+1,iy+1)*sx)*sy;}
function dtProcess(src,key){const sw=src.width||src.naturalWidth||0,sh=src.height||src.naturalHeight||0;if(!sw||!sh||sw>2048)return null;
  const w=Math.min(512,sw),h=Math.min(512,sh),c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');
  let d;try{g.drawImage(src,0,0,w,h);d=g.getImageData(0,0,w,h);}catch(e){return null;}
  const a=d.data,L=new Float32Array(w*h),stone=DT_STONE.test(key),seed=key.length*13+(w%7);
  for(let i=0;i<w*h;i++)L[i]=(a[i*4]*.3+a[i*4+1]*.59+a[i*4+2]*.11)/255;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,o=i*4,xm=(x-1+w)%w,ym=(y-1+h)%h,xp=(x+1)%w,yp=(y+1)%h;
    let r=a[o],gg=a[o+1],b=a[o+2];const em=L[ym*w+xm]-L[yp*w+xp];
    /* Prägung und Glanz */
    r+=em*200;gg+=em*180;b+=em*240;if(em>.06){const k=Math.min(1,(em-.06)*6);r+=k*70;gg+=k*55;b+=k*95;}
    if(stone){/* Moosflecken und Tropfspuren */const u=x/w,v=y/h,n=dtNoise(u,v,5,seed)*.65+dtNoise(u,v,11,seed+3)*.35;
      if(n>.58){const k=Math.min(.85,(n-.58)*3.2);r=r*(1-k)+34*k*(.7+L[i]);gg=gg*(1-k)+92*k*(.7+L[i]);b=b*(1-k)+52*k*(.7+L[i]);}
      const col=dtHash(x+seed,3);if(col>.82){const st=dtHash(x+seed,9)*h,len=h*(.15+.3*dtHash(x,seed));const dy=((y-st)%h+h)%h;if(dy<len){const k=.72+.2*dy/len;r*=k;gg*=k;b*=k;}}}
    /* düster: Mitteltöne dunkler, Richtung Blau-Violett, Farben kräftiger */
    const l=(r*.3+gg*.59+b*.11);r=l+(r-l)*1.35;gg=l+(gg-l)*1.3;b=l+(b-l)*1.4;
    r=r*.82;gg=gg*.76;b=b*1.02+10;const kk=Math.pow(Math.max(0,l/255),.18);r*=kk;gg*=kk;b*=kk;
    a[o]=r<0?0:r>255?255:r;a[o+1]=gg<0?0:gg>255?255:gg;a[o+2]=b<0?0:b>255?255:b;}
  g.putImageData(d,0,0);return c;}
function dtTex(t){let ud=DT.ud.get(t);if(!ud){ud={};DT.ud.set(t,ud);}
  if(DT.on){const src=ud.dt?ud.dtSrc:t.image;if(!src)return;if(ud.dt&&ud.dtV===t.version)return;
    let e=DT.cache.get(src);if(!e||(ud.dt&&e.scan!==DT.scan)){const p=dtProcess(src,dtKey(src));if(!p)return;e={p,scan:DT.scan};DT.cache.set(src,e);}
    ud.dtSrc=src;ud.dt=1;t.image=e.p;t.needsUpdate=true;ud.dtV=t.version;}
  else if(ud.dt){t.image=ud.dtSrc;ud.dt=0;t.needsUpdate=true;}}
function dtScan(){DT.scan++;const seen=new Set();
  scene.traverse(o=>{if(o.isSprite||o.isPoints||!o.material)return;const ms=Array.isArray(o.material)?o.material:[o.material];
    for(const m of ms){if(!m||m.blending===THREE.AdditiveBlending)continue;const t=m.map;if(!t||seen.has(t))continue;seen.add(t);try{dtTex(t);}catch(e){}}});}
/* Umschalten über den Farbstil; danach alle paar Sekunden neue Texturen (geladene Modelle, Innenräume) erfassen */
{const _ss=setStyle;setStyle=function(m){_ss(m);const on=m==='duester';if(on!==DT.on){DT.on=on;DT.t=0;if(!on){dtScan();DT.cache.clear();}}};}
DT.on=FST.mode==='duester';
ANIM.duester=dt=>{if(!DT.on)return;DT.t-=dt;if(DT.t>0)return;DT.t=2.5;dtScan();};
/* violetter, bedrohlicher Himmel */
{const _rt=regionTarget,V={top:new THREE.Color('#0c0420'),mid:new THREE.Color('#3a1670'),bot:new THREE.Color('#8a4ac0'),fog:new THREE.Color('#2a1450'),sc:new THREE.Color('#d0a0ff')};
  regionTarget=function(){_rt();if(!DT.on||inInt())return;for(const k of['top','mid','bot','fog','sc'])tgt[k].lerp(V[k],k==='sc'?.35:.5);tgt.st=Math.max(tgt.st,.6);};}
