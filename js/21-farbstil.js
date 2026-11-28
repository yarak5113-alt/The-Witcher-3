/* Der Fluch der Sonnenfratze — 21-farbstil.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===================== FARBSTIL: Normal · Neon · OLED =====================
   Normal rendert wie immer direkt auf den Bildschirm. Neon und OLED rendern die Szene zuerst in eine Textur und
   schicken sie durch einen Nachbearbeitungs-Shader:
   - Neon: deutlich intensivere, leuchtende Farben (Sättigung und Vibrance hoch, blasse Farben werden besonders kräftig),
     etwas mehr Kontrast und ein weicher Schein um helle Stellen. Keine Konturen, keine Verzerrung.
   - OLED: für OLED-Bildschirme und absichtlich übertrieben. Alles Dunkle wird echtes Schwarz (Pixel aus), die Farben
     werden noch kräftiger als bei Neon, Lichter werden hochgezogen und bekommen einen großen, satten Schein.
     Feuer, Magie, Schreine und Sterne leuchten wie auf schwarzem Samt. Dazu schwarze Menüs mit feinen Leuchtkanten. */
const FST={mode:(()=>{try{return localStorage.getItem('sf-style')||'normal';}catch(e){return'normal';}})(),rt:null,quad:null,cam:null,scene:null,mat:null};
const FST_FS=`uniform sampler2D tD;uniform vec2 res;uniform float t;uniform int mode;varying vec2 vUv;
float lum(vec3 c){return dot(c,vec3(.299,.587,.114));}
vec3 sat(vec3 c,float s){float l=lum(c);return mix(vec3(l),c,s);}
/* Vibrance: blasse Farben stärker anheben als bereits satte, damit nichts ausfranst */
vec3 vib(vec3 c,float v){float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b));return sat(c,1.+v*(1.-(mx-mn)));}
/* Schein: helle Anteile in zwei Ringen abtasten, gewichtet nach Abstand */
vec3 bloom(vec2 uv,vec2 px,float th,float rad){vec3 b=vec3(0.);for(int i=0;i<12;i++){float a=float(i)*.5236+.26;vec2 d=vec2(cos(a),sin(a))*px*rad;
  vec3 s1=texture2D(tD,uv+d).rgb,s2=texture2D(tD,uv+d*2.2).rgb,s3=texture2D(tD,uv+d*4.).rgb;
  b+=max(s1-th,0.)*1.+max(s2-th,0.)*.7+max(s3-th,0.)*.45;}return b/12.;}
void main(){vec2 px=1./res;vec2 uv=vUv;vec3 c=texture2D(tD,uv).rgb;float l=lum(c);
  if(mode==1){
    c=vib(c,1.1);c=sat(c,1.55);
    c=(c-.5)*1.12+.5;c*=1.05;
    vec3 b=bloom(uv,px,.55,2.5);c+=sat(b,1.6)*.9;
    gl_FragColor=vec4(clamp(c,0.,1.),1.);
  }else if(mode==3){
    /* Düstertraum: schärfen, prägen (Relief), blau-violett färben, Lichter glühen lassen, dunkler Rand */
    vec3 s4=texture2D(tD,uv+vec2(px.x,0.)).rgb+texture2D(tD,uv-vec2(px.x,0.)).rgb+texture2D(tD,uv+vec2(0.,px.y)).rgb+texture2D(tD,uv-vec2(0.,px.y)).rgb;
    c=c+(c*4.-s4)*.6;
    float em=lum(texture2D(tD,uv-px*1.5).rgb)-lum(texture2D(tD,uv+px*1.5).rgb);c+=vec3(.8,.72,1.)*em*1.6;
    c=vib(c,.6);c=sat(c,1.25);float gd=max(0.,c.g-max(c.r,c.b));c.g-=gd*.5;c.b+=gd*.18;c*=vec3(.9,.88,1.08);c=pow(max(c,0.),vec3(1.05))*1.28;
    vec3 b=bloom(uv,px,.6,2.8);c+=sat(b,1.5)*vec3(.85,.75,1.)*.75;
    vec2 q=uv-.5;c*=1.-.6*smoothstep(.3,.9,dot(q,q)*1.6);
    gl_FragColor=vec4(clamp(c,0.,1.),1.);
  }else{
    vec3 b=bloom(uv,px,.5,3.5);
    c=vib(c,1.4);c=sat(c,1.9);
    /* S-Kurve: Schatten tief, Mitten satt, Lichter hochgezogen */
    c=clamp(c,0.,1.);c=c*c*(3.-2.*c);c=pow(c,vec3(1.15))*1.22;
    /* alles Dunkle wird echtes Schwarz */
    c*=smoothstep(.07,.22,l);
    /* großer, satter Schein um Lichter, auch über schwarze Flächen */
    c+=sat(b,2.2)*1.9;
    vec2 q=uv-.5;c*=1.-smoothstep(.22,.7,dot(q,q)*1.3);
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
      FST.mat.uniforms.t.value=performance.now()/1000;FST.mat.uniforms.mode.value=FST.mode==='neon'?1:FST.mode==='oled'?2:3;
      renderer.setRenderTarget(FST.rt);_render(sc,cam);renderer.setRenderTarget(null);_render(FST.scene,FST.cam);}
    catch(e){renderer.setRenderTarget(null);FST.mode='normal';_render(sc,cam);}};}
function setStyle(m){FST.mode=m;try{localStorage.setItem('sf-style',m);}catch(e){}document.body.classList.toggle('st-neon',m==='neon');document.body.classList.toggle('st-oled',m==='oled');document.body.classList.toggle('st-duester',m==='duester');}
setStyle(FST.mode);
/* Auswahl im Tab „Grafik & Kamera“, wirkt sofort */
{const _rs=renderSet;renderSet=function(){_rs();if(setTab!=='gfx')return;const L=$('setL'),cam=[...L.querySelectorAll('h3')].find(h=>/^Kamera/.test(h.textContent));
  const h=el('h3','','Farbstil'),hp=el('p','sk-help','Wirkt sofort. Neon und OLED brauchen etwas mehr Leistung.'),row=el('div','row2');
  [['normal','Normal','Die Farben der Welt, wie sie sind'],['neon','Neon','Viel intensivere, leuchtende Farben'],['oled','OLED','Für OLED-Bildschirme: echtes Schwarz, extrem satte Farben, Lichter glühen'],['duester','Düstertraum','Böse und märchenhaft: Relief, Glanz, Moos an den Mauern, violetter Himmel']].forEach(([k,n,d])=>{
    const b=el('button','opt'+(FST.mode===k?' on':''));b.type='button';b.appendChild(el('b','',n));b.appendChild(el('small','',d));b.onclick=()=>{setStyle(k);renderSet();};row.appendChild(b);});
  if(cam){L.insertBefore(h,cam);L.insertBefore(hp,cam);L.insertBefore(row,cam);}else L.append(h,hp,row);};}
/* Menüs und Leisten passend zum Farbstil */
{const st=document.createElement('style');st.textContent=`
body.st-neon #region,body.st-neon #clock,body.st-neon #lv,body.st-neon #gold,body.st-neon .tb,body.st-neon .pill,body.st-neon #track,body.st-neon #boss,body.st-neon .panel h2,body.st-neon .panel h3{text-shadow:0 0 6px rgba(255,200,80,.7)}
body.st-neon .panel .box,body.st-neon #track,body.st-neon .hs{box-shadow:0 0 14px rgba(255,190,60,.45)!important}
body.st-oled{background:#000}
body.st-oled .panel .box,body.st-oled #track,body.st-oled .hs{background:#000!important;border:1px solid rgba(255,255,255,.55)!important;box-shadow:0 0 0 1px rgba(120,200,255,.18),0 0 18px rgba(120,200,255,.12)!important}
body.st-oled .panel{background:rgba(0,0,0,.92)!important}
body.st-duester .panel .box,body.st-duester #track .tq{background:linear-gradient(160deg,rgba(26,10,48,.95),rgba(10,4,24,.95))!important;box-shadow:0 0 22px rgba(140,80,255,.45)!important}
body.st-duester #region,body.st-duester .panel h2,body.st-duester .tq-t{text-shadow:0 0 8px rgba(170,120,255,.8)}`;document.head.appendChild(st);}
