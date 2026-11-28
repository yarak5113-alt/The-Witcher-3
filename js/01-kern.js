/* Der Fluch der Sonnenfratze — 01-kern.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
const $=id=>document.getElementById(id);
const R=(a,b)=>a+Math.random()*(b-a);
const PI=Math.PI,TAU=PI*2;

/* ---------- PS1-Look: Vertex-Wackeln + niedrige Auflösung (Stufe einstellbar: 0 Retro, 1 Ausgewogen, 2 Scharf) ---------- */
const GFX=(()=>{try{const v=localStorage.getItem('sf-gfx');return v===null?1:Math.max(0,Math.min(2,+v|0));}catch(e){return 1;}})();
const GFX_SNAP=[[160,120],[400,300],null][GFX],GFX_W=[640,1100,1920][GFX];
if(GFX_SNAP)THREE.ShaderChunk.project_vertex=THREE.ShaderChunk.project_vertex.replace('gl_Position = projectionMatrix * mvPosition;',
 `gl_Position = projectionMatrix * mvPosition;\n\tgl_Position.xy = floor(gl_Position.xy / gl_Position.w * vec2(${GFX_SNAP[0]}.0,${GFX_SNAP[1]}.0) + 0.5) / vec2(${GFX_SNAP[0]}.0,${GFX_SNAP[1]}.0) * gl_Position.w;`);
const renderer=new THREE.WebGLRenderer({canvas:$('c'),antialias:false,powerPreference:'high-performance'});
renderer.setPixelRatio(1);
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(65,1,0.1,900);
function resize(){const w=Math.round(Math.min(innerWidth*(GFX===2?Math.min(2,devicePixelRatio||1):1),GFX_W)),h=Math.round(innerHeight*w/innerWidth);renderer.setSize(w,h,false);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();}
addEventListener('resize',resize);resize();

/* ---------- Prozedurale Fiebertraum-Texturen ---------- */
const texCache={};
function tex(key,w,h,draw,rx=1,ry=rx){
  if(!texCache[key]){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);texCache[key]=c;}
  const t=new THREE.CanvasTexture(texCache[key]);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.magFilter=THREE.NearestFilter;if(GFX)t.anisotropy=Math.min(GFX*4,renderer.capabilities.getMaxAnisotropy());
  if(TEXPNG[key]){(texUse[key]=texUse[key]||[]).push(t);texPng(key);}return t;}
/* In Blender gebackene Reliefs (models/tex/*.png) ersetzen die gezeichneten Texturen, sobald sie geladen sind */
const TEXPNG={wallA:1,wallB:1,wallC:1,wallD:1,roofR:1,roofT:1,roofP:1,cobble:1,stone:1,dark:1,hall:1,bark:1,iron:1,gold:1},texUse={};
function texPng(key){if(TEXPNG[key]!==1||location.protocol==='file:')return;TEXPNG[key]=2;const im=new Image();
  im.onload=()=>{const c=texCache[key];c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0);for(const t of texUse[key])t.needsUpdate=true;};im.src='models/tex/'+key+'.png';}
function mottle(base,spots,n,r0,r1,a=.6){return (g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);
  for(let i=0;i<n;i++){g.globalAlpha=a*Math.random()+.2;g.fillStyle=spots[i%spots.length];const x=R(0,w),y=R(0,h),r=R(r0,r1),e=R(.6,1),ro=R(0,3);
    for(const dx of[-w,0,w])for(const dy of[-h,0,h]){g.beginPath();g.ellipse(x+dx,y+dy,r,r*e,ro,0,7);g.fill();}}g.globalAlpha=1;};}
const roofDraw=(hue)=>(g,w,h)=>{g.fillStyle=`hsl(${hue},50%,14%)`;g.fillRect(0,0,w,h);for(let y=0;y<9;y++)for(let x=0;x<9;x++){g.fillStyle=`hsl(${hue+R(-12,12)},${R(45,70)}%,${R(30,52)}%)`;g.beginPath();g.arc(x*16+8+(y%2)*8,y*15+3,9,0,PI);g.fill();g.strokeStyle=`hsl(${hue},60%,8%)`;g.lineWidth=2;g.stroke();}};
const wallDraw=(base,beam)=>(g,w,h)=>{mottle(base,['rgba(0,0,0,.25)','rgba(255,255,255,.2)'],120,2,6)(g,w,h);g.fillStyle=beam;g.fillRect(0,0,w,9);g.fillRect(0,60,w,7);g.fillRect(0,0,9,h);g.fillRect(62,0,7,h);g.save();g.translate(32,32);g.rotate(.8);g.fillRect(-3,-50,6,100);g.restore();g.save();g.translate(96,96);g.rotate(-.8);g.fillRect(-3,-50,6,100);g.restore();};
const T={
  cobble:(rx,ry)=>tex('cobble',256,256,(g,w,h)=>{g.fillStyle='#1e1830';g.fillRect(0,0,w,h);for(let y=0;y<8;y++)for(let x=0;x<9;x++){const c=95+Math.random()*70|0;g.fillStyle=`rgb(${c},${c-15},${c+20})`;g.beginPath();g.ellipse(x*32+(y%2)*16,y*32+16,14,12,R(0,1),0,7);g.fill();g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.ellipse(x*32-4+(y%2)*16,y*32+10,6,4,0,0,7);g.fill();}},rx,ry),
  grass:(r)=>tex('grass',256,256,mottle('#1d5a1a',['#36a028','#0e3a0c','#5ac83a','#0b2a0a'],1100,2,7),r),
  grassBlue:(r)=>tex('grassB',256,256,mottle('#141a4a',['#2a3a9a','#0a0c28','#4a3aff','#1a5a3a'],1000,2,7),r),
  ash:(r)=>tex('ash',256,256,mottle('#2a1c1c',['#3e2a2a','#110808','#5a1a10','#4a4040'],1000,2,8),r),
  roofTeal:(r)=>tex('roofT',144,135,roofDraw(182),r),roofRed:(r)=>tex('roofR',144,135,roofDraw(4),r),roofPurple:(r)=>tex('roofP',144,135,roofDraw(275),r),
  wallA:()=>tex('wallA',128,128,wallDraw('#eedcb0','#4a2a14')),wallB:()=>tex('wallB',128,128,wallDraw('#d8a8ff','#3a1450')),
  wallC:()=>tex('wallC',128,128,wallDraw('#ffb08a','#5a1a0a')),wallD:()=>tex('wallD',128,128,wallDraw('#9ae8ff','#10305a')),
  stone:(rx,ry)=>tex('stone',128,128,mottle('#6a5a78',['#857098','#3e3050','#a090b0'],320,3,10),rx,ry),
  dark:(rx,ry)=>tex('dark',128,128,(g,w,h)=>{g.fillStyle='#16121c';g.fillRect(0,0,w,h);for(let y=0;y<8;y++)for(let x=0;x<4;x++){g.fillStyle=`hsl(${R(250,280)},12%,${R(12,22)}%)`;g.fillRect(x*32+(y%2)*16+1,y*16+1,30,14);}},rx,ry),
  mush:(rx,ry)=>tex('mush',256,128,mottle('#1a1040',['#d8c8ff','#ffffff','#9a70ff'],80,6,15,.95),rx,ry),
  path:(rx,ry)=>tex('path',256,256,(g,w,h)=>{g.fillStyle='#4ff8ff';g.fillRect(0,0,w,h);g.fillStyle='#03101a';for(let y=0;y<6;y++)for(let x=0;x<6;x++){g.beginPath();const cx=x*44+22+R(-6,6),cy=y*44+22+R(-6,6);for(let a=0;a<7;a++){const an=a/7*TAU,rr=R(15,20);g.lineTo(cx+Math.cos(an)*rr,cy+Math.sin(an)*rr);}g.fill();}},rx,ry),
  slime:(r)=>tex('slime',256,256,mottle('#1f6a12',['#6dff3a','#0d3a08','#b6ff6a'],500,4,14),r),
  scales:(r)=>tex('scales',256,256,mottle('#1a3fc8',['#0a1a60','#3a6aff','#08104a'],600,4,12,.7),r),
  goblin:(r)=>tex('goblin',128,128,mottle('#2f5a1e',['#12300a','#5b9a2c'],300,2,6),r),
  robe:(r)=>tex('robe',128,128,mottle('#3a2a8a',['#0e0828','#5a4ab0','#1a1050'],160,4,10,.8),r),
  leopard:(r)=>tex('leopard',128,128,(g,w,h)=>{g.fillStyle='#e0a830';g.fillRect(0,0,w,h);for(let i=0;i<40;i++){g.strokeStyle='#3a1a00';g.lineWidth=3;g.beginPath();g.arc(R(0,w),R(0,h),R(4,8),0,R(4,6));g.stroke();}},r),
  hall:(rx,ry)=>tex('hall',128,128,(g,w,h)=>{g.fillStyle='#2a1450';g.fillRect(0,0,w,h);for(let y=0;y<8;y++)for(let x=0;x<4;x++){g.fillStyle=`hsl(${265+R(-10,10)},45%,${R(22,36)}%)`;g.fillRect(x*32+(y%2)*16+1,y*16+1,30,14);}},rx,ry),
  bush:(r)=>tex('bush',128,128,mottle('#163a14',['#ff4fa0','#2f6a20','#ff9ad0'],180,2,6,.9),r),
  lava:(r)=>tex('lava',128,128,mottle('#c32a0a',['#ff8a20','#7a0a00','#ffb040'],260,3,9),r),
  flame:(r)=>tex('flame',64,128,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#fff27a');gr.addColorStop(.5,'#ffa020');gr.addColorStop(1,'#d02a00');g.fillStyle=gr;g.fillRect(0,0,w,h);for(let i=0;i<40;i++){g.fillStyle='rgba(255,60,0,.5)';g.fillRect(R(0,w),R(0,h),3,8);}},r),
  iron:(r)=>tex('iron',128,128,mottle('#34343e',['#1a1a22','#5a5a6c','#2a2030'],200,3,8),r),
  bark:(r)=>tex('bark',64,128,(g,w,h)=>{g.fillStyle='#2a2028';g.fillRect(0,0,w,h);for(let i=0;i<30;i++){g.strokeStyle=`rgba(${R(40,90)|0},${R(30,60)|0},${R(40,70)|0},.9)`;g.lineWidth=R(2,5);g.beginPath();const x=R(0,w);g.moveTo(x,0);g.bezierCurveTo(x+R(-10,10),40,x+R(-10,10),90,x,h);g.stroke();}},r),
  gold:(r)=>tex('gold',128,128,mottle('#c89020',['#ffe070','#7a4a00','#fff0a0'],300,2,7,.8),r),
};
function sunFace(mood){return tex('sun'+mood,256,256,(g,w,h)=>{
  const ev=mood==='evil';const gr=g.createRadialGradient(118,100,10,128,128,128);gr.addColorStop(0,ev?'#ff3a20':'#ff8a2a');gr.addColorStop(.8,ev?'#a00a00':'#d0400a');gr.addColorStop(1,'rgba(120,10,0,0)');
  g.fillStyle=gr;g.beginPath();g.arc(128,128,127,0,7);g.fill();
  for(let i=0;i<900;i++){g.fillStyle=`rgba(${R(60,255)|0},${R(10,80)|0},0,.28)`;g.beginPath();g.arc(R(16,240),R(16,240),R(1,3),0,7);g.fill();}
  g.strokeStyle='#3a0600';g.lineWidth=7;g.lineCap='round';
  const lids=(open)=>{for(const x of[82,174]){g.fillStyle='rgba(120,20,0,.6)';g.beginPath();g.ellipse(x,104,34,24,0,0,7);g.fill();
    if(open){g.fillStyle='#fff6d0';g.beginPath();g.ellipse(x,106,24,open*16,0,0,7);g.fill();g.fillStyle='#200';g.beginPath();g.arc(x,108,8,0,7);g.fill();}
    g.beginPath();g.ellipse(x,104,32,20,0,PI+.1,TAU-.1);g.stroke();g.beginPath();g.moveTo(x-30,108);g.quadraticCurveTo(x,108+(open?20:4),x+30,108);g.stroke();}};
  g.fillStyle='#b02a00';g.beginPath();g.ellipse(128,150,16,26,0,0,7);g.fill();
  if(mood==='sleep'){lids(0);g.lineWidth=9;g.strokeStyle='#5a0a00';g.beginPath();g.moveTo(88,196);g.quadraticCurveTo(128,184,168,198);g.stroke();}
  else if(mood==='peek'){lids(.5);g.beginPath();g.moveTo(92,194);g.quadraticCurveTo(128,200,164,192);g.stroke();}
  else if(mood==='evil'){for(const x of[82,174]){g.fillStyle='#fff';g.beginPath();g.ellipse(x,100,28,22,0,0,7);g.fill();g.fillStyle='#000';g.beginPath();g.arc(x+(x<128?7:-7),104,10,0,7);g.fill();g.lineWidth=9;g.beginPath();g.moveTo(x-34,x<128?70:86);g.lineTo(x+34,x<128?86:70);g.stroke();}
    g.fillStyle='#1a0000';g.beginPath();g.moveTo(60,170);g.quadraticCurveTo(128,250,196,170);g.quadraticCurveTo(128,195,60,170);g.fill();g.fillStyle='#fff';for(let i=0;i<10;i++){g.beginPath();const x=72+i*12.5;g.moveTo(x,178+Math.abs(i-4.5)*-1.5);g.lineTo(x+11,178);g.lineTo(x+5.5,196);g.fill();}}
  else{for(const x of[82,174]){g.fillStyle='#fff6d0';g.beginPath();g.arc(x,104,22,0,7);g.fill();g.fillStyle='#2a0800';g.beginPath();g.arc(x,108,10,0,7);g.fill();}g.lineWidth=9;g.beginPath();g.arc(128,160,46,.25,PI-.25);g.stroke();}
});}
function runeTex(sym){return tex('rune'+sym,64,128,(g,w,h)=>{mottle('#2a2438',['#3e3650','#16121e'],80,2,6)(g,w,h);g.strokeStyle='#fff';g.fillStyle='#fff';g.lineWidth=6;
  if(sym==='mond'){g.beginPath();g.arc(32,64,20,.6,TAU-.6);g.stroke();g.beginPath();g.arc(44,64,14,1.9,TAU-1.9,true);g.stroke();}
  else if(sym==='auge'){g.beginPath();g.ellipse(32,64,24,13,0,0,7);g.stroke();g.beginPath();g.arc(32,64,7,0,7);g.fill();}
  else{g.beginPath();for(let i=0;i<10;i++){const r=i%2?9:24,a=i/10*TAU-PI/2;g.lineTo(32+Math.cos(a)*r,64+Math.sin(a)*r);}g.closePath();g.fill();}});}

/* ---------- Spiral-Himmel (Shader) ---------- */
const skyVS='varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}';
const skyFS=`uniform float t,sp,st;uniform vec3 a,b,c,sc;varying vec3 vP;
float h(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
void main(){vec3 d=normalize(vP);float y=d.y;
 vec3 col=y>0.12?mix(b,a,smoothstep(0.12,0.85,y)):mix(c,b,smoothstep(-0.15,0.12,y));
 vec3 s0=normalize(vec3(0.15,0.7,-1.0));float r=acos(clamp(dot(d,s0),-1.0,1.0));vec3 ax=normalize(cross(s0,vec3(0.0,1.0,0.0)));vec3 ay=cross(ax,s0);
 float an=atan(dot(d,ay),dot(d,ax));float s=sin(an*4.0+r*16.0-t*0.5);
 col=mix(col,sc,smoothstep(0.35,1.0,s)*smoothstep(1.5,0.05,r)*sp*0.65);
 col+=sc*0.35*sp*smoothstep(0.25,0.0,r);
 col+=0.05*sin(d.x*9.0+t*0.07)*sin(d.z*7.0-t*0.05)*smoothstep(0.0,0.5,y)*vec3(1.0);
 vec3 q=floor(d*170.0);float n=h(q);col+=step(0.993,n)*st*smoothstep(0.0,0.25,y)*(0.55+0.45*sin(t*3.0+n*90.0))*vec3(1.0,0.9,1.0);
 gl_FragColor=vec4(col,1.0);}`;
let skyU=null;
function skyDome(o){skyU={t:{value:0},a:{value:new THREE.Color(o.top)},b:{value:new THREE.Color(o.mid)},c:{value:new THREE.Color(o.bot)},sc:{value:new THREE.Color(o.sc)},sp:{value:o.spiral},st:{value:o.stars}};
  const m=new THREE.Mesh(new THREE.SphereGeometry(420,32,16),new THREE.ShaderMaterial({uniforms:skyU,vertexShader:skyVS,fragmentShader:skyFS,side:THREE.BackSide,depthWrite:false,fog:false}));m.renderOrder=-1;world.add(m);}

/* ---------- Gemeinsame Geometrien & Materialien ---------- */
const G={sph:new THREE.SphereGeometry(1,12,10),box:new THREE.BoxGeometry(1,1,1),cyl:new THREE.CylinderGeometry(1,1,1,10),tap:new THREE.CylinderGeometry(.6,1,1,8),
  cone:new THREE.ConeGeometry(1,1,10),cone4:new THREE.ConeGeometry(1,1,4),cone6:new THREE.ConeGeometry(1,1,6),oct:new THREE.OctahedronGeometry(1),
  circ:new THREE.CircleGeometry(1,28),plane:new THREE.PlaneGeometry(1,1),cap:new THREE.SphereGeometry(1,14,8,0,TAU,0,PI/2),dode:new THREE.DodecahedronGeometry(1),torus:new THREE.TorusGeometry(1,.25,6,12)};
const SHARED=new Set(Object.values(G));
const MC={};const M=(k,f)=>MC[k]||(MC[k]=f());
const lam=(o)=>new THREE.MeshLambertMaterial(o);
const basic=(c)=>M('b'+c,()=>new THREE.MeshBasicMaterial({color:c}));
const glowTex=tex('glow',64,64,(g)=>{const gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.4,'rgba(255,255,255,.4)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);});
function glow(color,size){const s=new THREE.Sprite(M('gl'+color,()=>new THREE.SpriteMaterial({map:glowTex,color,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true})));s.scale.set(size,size,1);return s;}
function P(geo,mat,parent,x=0,y=0,z=0,sx=1,sy=sx,sz=sx){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);(parent||world).add(m);return m;}
function points(n,fn,color,size){const pos=new Float32Array(n*3);for(let i=0;i<n;i++){const v=fn(i);pos[i*3]=v[0];pos[i*3+1]=v[1];pos[i*3+2]=v[2];}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const p=new THREE.Points(g,new THREE.PointsMaterial({map:glowTex,color,size,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));world.add(p);return p;}

/* ---------- Welt-Zustand ---------- */
let world=new THREE.Group();scene.add(world);
let lvl=0,L=null,Q={},state='title',time=0;
const keys={};let camYaw=0,camPitch=.35;
const player={pos:new THREE.Vector3(),vy:0,rot:PI,hp:5,inv:0,cool:0,onGround:true,check:new THREE.Vector3(),cls:'magier'};
/* Klassen */
const CLS={
 magier:{n:'Sternenmagier',ic:'✦',c:'#7ad0ff',robe:0xffffff,orb:0x5ff3ff,hp:5,d:'Der Allrounder. Viel Mana, schnelle Manaregeneration.',pro:['5 Herzen','+6 Mana','+40% Manaregeneration'],con:'Keine Schwächen, keine Extras',mp:6,regen:.4},
 feuer:{n:'Feuerhexer',ic:'🔥',c:'#ff7a3a',robe:0xff8a6a,orb:0xff6a20,hp:4,d:'Glaskanone. Brennt alles nieder, hält aber wenig aus.',pro:['+30% Zauberschaden','Feuerball schon ab Stufe 1','Feuerball kostet 1 Mana weniger'],con:'Nur 4 Herzen',mul:.3,early:{feuer:1},cheap:{feuer:1}},
 ritter:{n:'Sonnenritter',ic:'🛡',c:'#ffd23a',robe:0xffe4a0,orb:0xffd040,hp:7,d:'Zäh wie ein Burgtor. Steht vorne, wenn es brennt.',pro:['7 Herzen','+15% Blocken','Sternenschild schon ab Stufe 1'],con:'−10% Zauberschaden, −3 Mana',block:15,mul:-.1,mp:-3,early:{schild:1}},
 druide:{n:'Mooshüter',ic:'🌿',c:'#5aff8a',robe:0x8aff9a,orb:0x5aff8a,hp:6,d:'Heilt sich von selbst und ist der beste Freund jeder Gruppe.',pro:['6 Herzen','Alle 25 s ein Herz zurück','Frostring schon ab Stufe 1','Freunde heilen (G) alle 10 s statt 20 s'],con:'Normaler Schaden',regen0:25,heal:10,early:{frost:1}},
 strolch:{n:'Glücksstrolch',ic:'🍀',c:'#c070ff',robe:0xd0a0ff,orb:0xc070ff,hp:5,d:'Flink, gierig und unverschämt glücklich.',pro:['+15% Lauftempo','+30% Gold und Beute','+12% Krit-Chance','Blitz feuert schneller'],con:'Weniger Mana (−2)',spd:.15,gold:.3,krit:.12,cool:.19,mp:-2}};
const CL=()=>CLS[player.cls]||CLS.magier,isCls=k=>typeof k==='string'&&Object.prototype.hasOwnProperty.call(CLS,k);
let enemies=[],bolts=[],shots=[],pickups=[],props=[],inter=[],smoke=[],flick=[],portal=null,boss=null,sparkCount=0,lightning=3,hemi=null;

/* ---------- Gelände ---------- */
/* Bodenhöhe genau wie das sichtbare Gelände-Netz (10-m-Raster, dieselben Dreiecke), damit niemand im Boden versinkt */
let TH=null;
function Hm(x,z){const h=H(x,z);if(!isFinite(h)||!TH)return h;const fx=(x-TH.x0)/TH.cs,fz=(z-TH.z0)/TH.cs,ix=Math.floor(fx),iz=Math.floor(fz),n=TH.n;if(ix<0||iz<0||ix>=n-1||iz>=n-1)return h;
  const u=fx-ix,v=fz-iz,a=TH.a,h00=a[ix+n*iz],h10=a[ix+1+n*iz],h01=a[ix+n*(iz+1)],h11=a[ix+1+n*(iz+1)];if(h00<=-40||h10<=-40||h01<=-40||h11<=-40)return h;return u+v<=1?h00+(h10-h00)*u+(h01-h00)*v:h11+(h01-h11)*(1-u)+(h10-h11)*(1-v);}
function terrain(w,d,cx,cz,sx,sz,hfn,mat,tint){const g=new THREE.PlaneGeometry(w,d,sx,sz);g.rotateX(-PI/2);const p=g.attributes.position;const col=new Float32Array(p.count*3);const c=new THREE.Color();
  const keep=w===3000&&sx===300?(TH={a:new Float32Array(p.count),n:sx+1,cs:w/sx,x0:cx-w/2,z0:cz-d/2}):null;
  for(let i=0;i<p.count;i++){const x=p.getX(i)+cx,z=p.getZ(i)+cz;let y=hfn(x,z);if(!isFinite(y))y=-40;p.setY(i,y);if(keep)keep.a[i]=y;c.setRGB(1,1,1);if(tint)tint(x,z,y,c);col[i*3]=c.r;col[i*3+1]=c.g;col[i*3+2]=c.b;}
  g.setAttribute('color',new THREE.BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,mat);m.position.set(cx,0,cz);world.add(m);return m;}
function strip(wd,z0,z1,xf,hfn,mat,lift=.08){const len=Math.abs(z1-z0),n=Math.ceil(len/2);const g=new THREE.PlaneGeometry(wd,len,2,n);g.rotateX(-PI/2);const p=g.attributes.position;
  for(let i=0;i<p.count;i++){const z=(z0+z1)/2+p.getZ(i),x=p.getX(i)+xf(z);const y=hfn(x,z);p.setXYZ(i,x,(isFinite(y)?y:0)+lift,z);}
  g.computeVertexNormals();const m=new THREE.Mesh(g,mat);world.add(m);return m;}
const vc=(o)=>lam(Object.assign({vertexColors:true},o));

/* ---------- Fennick Sternenhut ---------- */
/* Figuren pro Klasse: gemeinsamer Körper (Beine, Arme mit Händen, Kopf mit Augen), Ausrüstung je nach Klasse */
/* Texturierte 3D-Modelle (models/<klasse>.glb, in Blender gebaut). Bis sie geladen sind – oder falls das Laden
   scheitert, z. B. beim Öffnen per file:// – bleiben die Figuren aus Grundformen unten im Einsatz. */
const CHARGLB={},CHAR_BODIES=[],CHAR_DIM={magier:[3.8,1.35,1.3],ritter:[3.1,1.42,.9],feuer:[3.7,.62,1],druide:[3.2,1.48,1.3],strolch:[2.6,.66,.8]};
function glbPrep(root){root.traverse(o=>{if(!o.isMesh)return;const m=o.material,map=m.map||null;
  if(map){map.encoding=THREE.LinearEncoding;map.magFilter=THREE.NearestFilter;map.needsUpdate=true;}
  const col=map?new THREE.Color(0xffffff):m.color.clone().convertLinearToSRGB(),em=m.emissive?m.emissive.clone().convertLinearToSRGB():new THREE.Color(0);
  const nm=lam({map,color:col,emissive:em});nm.name=m.name;o.material=nm;o.frustumCulled=false;SHARED.add(o.geometry);});return root;}
function loadCharModels(){if(!THREE.GLTFLoader||location.protocol==='file:')return;const ld=new THREE.GLTFLoader();
  Object.keys(CHAR_DIM).forEach(cls=>ld.load('models/'+cls+'.glb',gl=>{const root=gl.scene.getObjectByName('char');if(!root)return;CHARGLB[cls]=glbPrep(root);
    for(let i=CHAR_BODIES.length-1;i>=0;i--){const [g,refs]=CHAR_BODIES[i];if(!g.parent){CHAR_BODIES.splice(i,1);continue;}if(refs.cls===cls)rebuildBody(g,refs,cls);}},undefined,()=>{}));}
function buildCharGLB(g,robe,cls){const root=CHARGLB[cls].clone(true),d=CHAR_DIM[cls];g.add(root);const B={ph:0,bob:0,top:d[0],orbY:d[1],orbS:d[2]};
  const rm=robe.userData.glb||(robe.userData.glb={});
  root.traverse(o=>{if(B[o.name]===undefined&&/^(leg|arm|fore)[LR]$|^grip$/.test(o.name))B[o.name]=o;
    if(o.isMesh&&o.material.name==='robe'){/* Robe übernimmt die Skin-/Spielerfarbe: gleiche Color-Instanz wie refs.robe */
      if(!rm[cls]){rm[cls]=lam({map:o.material.map});rm[cls].color=robe.color;}o.material=rm[cls];}});
  poseIdle(B,0);return B;}
