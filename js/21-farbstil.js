/* Der Fluch der Sonnenfratze — 21-farbstil.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===================== FARBSTIL: Normal · Neon · OLED =====================
   Normal rendert wie immer direkt auf den Bildschirm. Neon und OLED rendern die Szene zuerst in eine Textur und
   schicken sie durch einen Nachbearbeitungs-Shader:
   - Neon: Farben bis zum Anschlag, Leuchtschein um alles Helle, regenbogenfarbene Leuchtkonturen an allen Kanten,
     Farbsäume, pulsierende Ränder in Pink und Cyan. Absichtlich übertrieben.
   - OLED: echtes Schwarz für alles Dunkle, harter Kontrast, satte Farben und ein weicher Glanz nur um die hellsten
     Lichter, wie auf einem OLED-Bildschirm bei Nacht. Dazu schwarze Menüs mit feinen Leuchtkanten. */
const FST={mode:(()=>{try{return localStorage.getItem('sf-style')||'normal';}catch(e){return'normal';}})(),rt:null,quad:null,cam:null,scene:null,mat:null};
const FST_FS=`uniform sampler2D tD;uniform vec2 res;uniform float t;uniform int mode;varying vec2 vUv;
float lum(vec3 c){return dot(c,vec3(.299,.587,.114));}
vec3 hue(float h){return clamp(abs(mod(h*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.);}
vec3 sat(vec3 c,float s){float l=lum(c);return mix(vec3(l),c,s);}
void main(){vec2 px=1./res;vec2 uv=vUv;
  if(mode==1){
    /* Farbsäume: Rot und Blau auseinanderziehen, stärker zum Rand */
    vec2 dc=(uv-.5)*px*7.;vec3 c=vec3(texture2D(tD,uv+dc).r,texture2D(tD,uv).g,texture2D(tD,uv-dc).b);
    /* Leuchtschein: helle Stellen in einem Ring abtasten */
    vec3 bl=vec3(0.);for(int i=0;i<12;i++){float a=float(i)*.5236;for(int r=1;r<=3;r++){vec3 s=texture2D(tD,uv+vec2(cos(a),sin(a))*px*float(r)*3.5).rgb;bl+=max(s-.38,0.)*(1.2/float(r));}}
    bl/=14.;
    /* Kanten (Sobel auf Helligkeit) als Regenbogen-Neonlinien */
    float tl=lum(texture2D(tD,uv+px*vec2(-1,1)).rgb),tt=lum(texture2D(tD,uv+px*vec2(0,1)).rgb),tr=lum(texture2D(tD,uv+px*vec2(1,1)).rgb);
    float ml=lum(texture2D(tD,uv+px*vec2(-1,0)).rgb),mr=lum(texture2D(tD,uv+px*vec2(1,0)).rgb);
    float bl2=lum(texture2D(tD,uv+px*vec2(-1,-1)).rgb),bb=lum(texture2D(tD,uv+px*vec2(0,-1)).rgb),br=lum(texture2D(tD,uv+px*vec2(1,-1)).rgb);
    float gx=-tl-2.*ml-bl2+tr+2.*mr+br,gy=tl+2.*tt+tr-bl2-2.*bb-br,e=smoothstep(.08,.45,sqrt(gx*gx+gy*gy));
    vec3 ec=hue(fract(uv.x*.6+uv.y*.4+t*.15));
    c=sat(c,2.6);c=(c-.5)*1.35+.5+.04;c+=bl*vec3(1.6,1.1,1.9);c+=ec*e*1.25;
    /* pulsierende Pink/Cyan-Ränder und feine Scanlines */
    vec2 q=uv-.5;float v=dot(q,q);c+=mix(vec3(1.,.1,.7),vec3(.1,.9,1.),uv.x)*smoothstep(.12,.5,v)*(.35+.15*sin(t*2.));
    c*=.94+.06*sin(uv.y*res.y*3.14159);
    gl_FragColor=vec4(c,1.);
  }else{
    vec3 c=texture2D(tD,uv).rgb;
    /* Glanz nur um die hellsten Lichter */
    vec3 bl=vec3(0.);for(int i=0;i<8;i++){float a=float(i)*.7854;for(int r=1;r<=3;r++){vec3 s=texture2D(tD,uv+vec2(cos(a),sin(a))*px*float(r)*3.).rgb;bl+=max(s-.62,0.)*(1./float(r));}}
    bl/=8.;
    float l=lum(c);
    c=sat(c,1.45);c=pow(max(c,0.),vec3(1.35))*1.18;          /* tiefe Schatten, kräftige Lichter */
    c*=smoothstep(.1,.3,l);                                  /* alles Dunkle wird echtes Schwarz */
    c+=bl*1.4;
    vec2 q=uv-.5;c*=1.-smoothstep(.18,.62,dot(q,q)*1.4);       /* Rand läuft in reines Schwarz aus */
    gl_FragColor=vec4(clamp(c,0.,1.),1.);
  }}`;
function fstInit(){if(FST.mat)return;const sz=renderer.getDrawingBufferSize(new THREE.Vector2());
  FST.rt=new THREE.WebGLRenderTarget(sz.x,sz.y,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:true});
  FST.mat=new THREE.ShaderMaterial({uniforms:{tD:{value:FST.rt.texture},res:{value:new THREE.Vector2(sz.x,sz.y)},t:{value:0},mode:{value:1}},
    vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:FST_FS,depthTest:false,depthWrite:false});
  FST.quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),FST.mat);FST.quad.frustumCulled=false;FST.scene=new THREE.Scene();FST.scene.add(FST.quad);FST.cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);}
{const _render=renderer.render.bind(renderer);const _v=new THREE.Vector2();
  renderer.render=function(sc,cam){if(FST.mode==='normal'||sc!==scene){_render(sc,cam);return;}
    try{fstInit();renderer.getDrawingBufferSize(_v);if(FST.rt.width!==_v.x||FST.rt.height!==_v.y){FST.rt.setSize(_v.x,_v.y);FST.mat.uniforms.res.value.copy(_v);}
      FST.mat.uniforms.t.value=performance.now()/1000;FST.mat.uniforms.mode.value=FST.mode==='neon'?1:2;
      renderer.setRenderTarget(FST.rt);_render(sc,cam);renderer.setRenderTarget(null);_render(FST.scene,FST.cam);}
    catch(e){renderer.setRenderTarget(null);FST.mode='normal';_render(sc,cam);}};}
function setStyle(m){FST.mode=m;try{localStorage.setItem('sf-style',m);}catch(e){}document.body.classList.toggle('st-neon',m==='neon');document.body.classList.toggle('st-oled',m==='oled');}
setStyle(FST.mode);
/* Auswahl im Tab „Grafik & Kamera“, wirkt sofort */
{const _rs=renderSet;renderSet=function(){_rs();if(setTab!=='gfx')return;const L=$('setL'),cam=[...L.querySelectorAll('h3')].find(h=>/^Kamera/.test(h.textContent));
  const h=el('h3','','Farbstil'),hp=el('p','sk-help','Wirkt sofort. Neon und OLED brauchen etwas mehr Leistung.'),row=el('div','row2');
  [['normal','Normal','Die Farben der Welt, wie sie sind'],['neon','Neon','Völlig übertrieben: Leuchtkonturen, Glühen, Farben bis zum Anschlag'],['oled','OLED','Echtes Schwarz, harter Kontrast, leuchtende Lichter auf Schwarz']].forEach(([k,n,d])=>{
    const b=el('button','opt'+(FST.mode===k?' on':''));b.type='button';b.appendChild(el('b','',n));b.appendChild(el('small','',d));b.onclick=()=>{setStyle(k);renderSet();};row.appendChild(b);});
  if(cam){L.insertBefore(h,cam);L.insertBefore(hp,cam);L.insertBefore(row,cam);}else L.append(h,hp,row);};}
/* Menüs und Leisten passend zum Farbstil */
{const st=document.createElement('style');st.textContent=`
body.st-neon #region,body.st-neon #clock,body.st-neon #lv,body.st-neon #gold,body.st-neon .tb,body.st-neon .pill,body.st-neon #track,body.st-neon #boss,body.st-neon .panel h2,body.st-neon .panel h3{text-shadow:0 0 6px #ff3cc8,0 0 14px #3cf0ff}
body.st-neon .panel .box,body.st-neon #track,body.st-neon .hs{border-color:#ff3cc8!important;box-shadow:0 0 12px #ff3cc8,0 0 28px #3cf0ff,inset 0 0 14px rgba(255,60,200,.35)!important}
body.st-neon .panel .box{animation:neonB 3s linear infinite}
@keyframes neonB{0%{filter:hue-rotate(0deg)}100%{filter:hue-rotate(360deg)}}
body.st-oled{background:#000}
body.st-oled .panel .box,body.st-oled #track,body.st-oled .hs{background:#000!important;border:1px solid rgba(255,255,255,.55)!important;box-shadow:0 0 0 1px rgba(120,200,255,.18),0 0 18px rgba(120,200,255,.12)!important}
body.st-oled .panel{background:rgba(0,0,0,.92)!important}`;document.head.appendChild(st);}
