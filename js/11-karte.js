/* Der Fluch der Sonnenfratze — 11-karte.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ================= WELTKARTE · WEGPUNKT · SCHNELLREISE ================= */
const MAP_POI=[['Marktplatz',0,0,'town'],['Rathaus',-61,-61,'city'],['Kathedrale',-140,-140,'city'],['Arena der Träume',140,140,'city'],['Sternenakademie',140,-140,'city'],['Stadtpark',-140,140,'city'],['Kornmarkt',0,-160,'city'],['Zum Schiefen Krug',61,61,'city'],['Schmiede',-61,61,'city'],
 ['Hof von Bauer Hinnerk',310,-310,'poi'],['Hof von Bäuerin Greta',-410,130,'poi'],['Hof von Bauer Ottokar',480,300,'poi'],['Hof von Bäuerin Frieda',-300,-420,'poi'],['Wolkenmühle',720,-260,'poi'],
 ['Krummbach',520,-150,'town'],['Wackelfurt',-220,770,'town'],['Hinkelhain',760,860,'town'],
 ['Ruinen des ersten Schlosses',-350,640,'poi'],['Spukruinen',900,-820,'poi'],['Versunkene Ruinen',-760,920,'poi'],['Steinkreis',650,-640,'poi'],['Mondsteinkreis',-900,480,'poi'],
 ['Wachturm',500,210,'poi'],['Westturm',-300,-300,'poi'],['Südturm',320,820,'poi'],['Ostturm',950,420,'poi'],['Nebelturm',-640,-700,'poi'],
 ['Koboldlager',-600,560,'danger'],['Glutlager',-1100,1080,'danger'],['Räuberlager',620,1020,'danger'],['Sumpflager',1150,-320,'danger'],['Kapelle',230,790,'poi'],['Waldkapelle',-820,260,'poi'],
 ['Hexenhütte',1025,0,'danger'],['Wurzelschrein',-1110,-320,'poi'],['Knorz',-825,-175,'poi'],['Zorgrimms Burg',0,1320,'danger'],['Schattengruft (ab Stufe 30)',1120,1120,'danger'],['Morwens Käfig',-150,750,'poi'],['Frostgipfel',-1000,-1230,'danger'],['Eremitenhütte',-850,-1090,'poi'],
 ['Sternenschloss',0,-1390,'poi'],['Lichtbrücke',0,-900,'poi'],['Glimmersee',-1000,750,'water'],['Krötensee',1050,-550,'water'],['Spiegelsee',-430,-470,'water'],['Wiesensee',620,640,'water'],['Funkelsee',260,-660,'water'],['Ostsee',1150,300,'water']];
const SHRINES=[['Brunnen von Butterbühl',0,16],['Schrein am Nordweg',18,-360],['Schrein am Westweg',-410,-82],['Schrein am Ostweg',420,46],['Schrein an der Brücke',22,560],['Schrein vor Aschenmark',-24,1000],
 ['Schrein im Pilzwald',-770,-120],['Schrein am Giftsumpf',780,40],['Schrein der Leuchtschlucht',45,-770],['Schrein der Frostzacken',-820,-1060],['Schrein am Steinkreis',600,-575],['Schrein von Krummbach',545,-120],['Schrein vor dem Sternenschloss',30,-1180],['Schrein von Hinkelhain',730,830],['Schrein von Wackelfurt',-190,740]];
const EXN=150,EXC=20;let fogC=null;let mapOpen=false,mapView={z:1,cx:0,cz:0},mapDrag=null,beacon=null,exT=0;
function exArr(){if(!F.ex||F.ex.length!==EXN*EXN)F.ex='0'.repeat(EXN*EXN);return F.ex;}
function explore(){let s=exArr(),ch=false;const a=s.split('');const ci=Math.floor((player.pos.x+1500)/EXC),cj=Math.floor((player.pos.z+1500)/EXC);
  for(let j=cj-4;j<=cj+4;j++)for(let i=ci-4;i<=ci+4;i++){if(i<0||j<0||i>=EXN||j>=EXN)continue;if((i-ci)**2+(j-cj)**2>18)continue;const k=j*EXN+i;if(a[k]!=='1'){a[k]='1';ch=true;}}
  if(ch)F.ex=a.join('');if(!F.shr)F.shr=[0];SHRINES.forEach((s,i)=>{if(!F.shr.includes(i)&&Math.hypot(player.pos.x-s[1],player.pos.z-s[2])<14){F.shr.push(i);toast('Sonnenschrein entdeckt: Schnellreise frei');beep(990,.3,'sine',.06);save();}});}
function setWaypoint(x,z){F.wp=x===null?null:[Math.round(x),Math.round(z)];if(!beacon){beacon=new THREE.Group();P(G.cyl,new THREE.MeshBasicMaterial({color:0x7dffea,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}),beacon,0,70,0,.9,140,.9);
    const g=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0x7dffea,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,fog:false}));g.scale.set(5,5,1);g.position.y=1.5;beacon.add(g);scene.add(beacon);}
  beacon.visible=!!F.wp;if(F.wp){const y=H(F.wp[0],F.wp[1]);beacon.position.set(F.wp[0],isFinite(y)?y:0,F.wp[1]);}save();}
function fastTravel(i){const s=SHRINES[i];if(activeBoss){toast('Nicht mitten im Bosskampf');return;}if(!F.shr||!F.shr.includes(i))return;
  player.pos.set(s[1],H(s[1],s[2]+3),s[2]+3);player.vy=0;player.check.copy(player.pos);flash('#ffd080',.8);beep(523,.2,'sine',.07);setTimeout(()=>beep(784,.3,'sine',.07),120);closeMap();toast(s[0]);}

/* Zeichnen */
const mc=$('bigmap'),mx=mc.getContext('2d');
function mapScale(){return mc.width/3000*mapView.z;}
const w2m=(x,z)=>{const s=mapScale();return[(x-mapView.cx)*s+mc.width/2,(z-mapView.cz)*s+mc.height/2];};
const m2w=(px,py)=>{const s=mapScale();return[(px-mc.width/2)/s+mapView.cx,(py-mc.height/2)/s+mapView.cz];};
function mapHits(){const h=[];SHRINES.forEach((s,i)=>h.push({x:s[1],z:s[2],r:9,t:'shrine',i,n:s[0]+(F.shr&&F.shr.includes(i)?' · Klicken zum Hinreisen':' · noch nicht entdeckt')}));
  MAP_POI.forEach(p=>{if(p[3]==='camp'&&mapView.z<1.5)return;h.push({x:p[1],z:p[2],r:8,t:'poi',n:p[0]+(isExplored(p[1],p[2])?'':' · noch nicht erkundet')});});
  markers.forEach(m=>{if(m.ch)h.push({x:m.g.position.x,z:m.g.position.z,r:7,t:'npc',n:(npcs[m.id]&&npcs[m.id].name||'')+(m.ch==='?'?' · Auftrag abgeben':' · neuer Auftrag')});});
  remotes.forEach(r=>h.push({x:r.tp.x,z:r.tp.z,r:7,t:'friend',rm:r,n:`${(CLS[r.cl]||CLS.magier).ic} ${r.name} · ${(CLS[r.cl]||CLS.magier).n} · Stufe ${r.lv} · ${Math.round(Math.hypot(r.tp.x-player.pos.x,r.tp.z-player.pos.z))} m · Klicken zum Hinreisen`}));return h;}
function isExplored(x,z){const i=Math.floor((x+1500)/EXC),j=Math.floor((z+1500)/EXC);if(i<0||j<0||i>=EXN||j>=EXN)return false;return exArr()[j*EXN+i]==='1';}
function drawBigMap(){const W=mc.width,Hh=mc.height,s=mapScale(),dpr=W/mc.clientWidth;mx.fillStyle='#08040f';mx.fillRect(0,0,W,Hh);mx.imageSmoothingEnabled=false;
  const[ox,oy]=w2m(-1500,-1500);mx.drawImage(mapBg,ox,oy,3000*s,3000*s);
  mx.strokeStyle='rgba(230,215,190,.75)';mx.lineWidth=Math.max(1.5,8*s);mx.lineCap='round';for(const r of ROADS){const[a,b]=w2m(r[0],r[1]),[c,d]=w2m(r[2],r[3]);mx.beginPath();mx.moveTo(a,b);mx.lineTo(c,d);mx.stroke();}
  if(mapView.z>=3){mx.fillStyle='rgba(90,60,70,.9)';for(const h of MAPH){const[a,b]=w2m(h[0],h[1]),k=Math.max(1.5,h[2]*1.6*s);mx.fillRect(a-k/2,b-k/2,k,k);}
    mx.strokeStyle='rgba(240,228,205,.95)';for(const r of CROADS){mx.lineWidth=Math.max(1,r[4]*2*s);const[a,b]=w2m(r[0],r[1]),[c,d]=w2m(r[2],r[3]);mx.beginPath();mx.moveTo(a,b);mx.lineTo(c,d);mx.stroke();}}
  const ex=exArr();if(!fogC||fogC.key!==ex){fogC=fogC||document.createElement('canvas');fogC.width=fogC.height=EXN;const fg=fogC.getContext('2d'),im=fg.createImageData(EXN,EXN);for(let k=0;k<EXN*EXN;k++){im.data[k*4]=8;im.data[k*4+1]=4;im.data[k*4+2]=16;im.data[k*4+3]=ex[k]==='1'?0:228;}fg.putImageData(im,0,0);fogC.key=ex;}mx.imageSmoothingEnabled=true;mx.drawImage(fogC,ox,oy,3000*s,3000*s);mx.imageSmoothingEnabled=false;
  const fs=n=>Math.round(n*dpr)+'px';mx.textAlign='center';mx.textBaseline='middle';
  REG.forEach(r=>{if(!isExplored(r.x,r.z)||(r.n==='Butterbühl'&&mapView.z>=3))return;const[a,b]=w2m(r.x,r.z-(r.n==='Butterbühl'?60:0));mx.font=`${fs(15)} Metamorphous, Georgia`;mx.lineWidth=4*dpr;mx.strokeStyle='rgba(0,0,0,.8)';mx.strokeText(r.n,a,b);mx.fillStyle='#ffc83d';mx.fillText(r.n,a,b);});
  const icon=(x,z,col,shape,size=6)=>{const[a,b]=w2m(x,z),k=size*dpr;mx.fillStyle=col;mx.strokeStyle='#000';mx.lineWidth=1.5*dpr;mx.beginPath();
    if(shape==='d'){mx.moveTo(a,b-k);mx.lineTo(a+k,b);mx.lineTo(a,b+k);mx.lineTo(a-k,b);mx.closePath();}else if(shape==='s'){for(let i=0;i<10;i++){const r=i%2?k*.5:k,an=i/10*TAU-PI/2;mx.lineTo(a+Math.cos(an)*r,b+Math.sin(an)*r);}mx.closePath();}else mx.arc(a,b,k*.7,0,7);mx.fill();mx.stroke();return[a,b];};
  /* alle Orte sind eingezeichnet; unerkundete blass. Namen: Städte und Gefahren immer, sonst ab Zoom 2 */
  MAP_POI.forEach(p=>{if((p[3]==='city'&&mapView.z<2.5)||(p[3]==='camp'&&mapView.z<1.5))return;const ex=isExplored(p[1],p[2]);mx.globalAlpha=ex?1:.6;
    const[a,b]=icon(p[1],p[2],p[3]==='danger'?'#e8402a':p[3]==='water'?'#5ab0ff':p[3]==='town'||p[3]==='city'?'#ffc83d':p[3]==='camp'?'#ff9a4a':'#e8dcff',p[3]==='camp'?'c':'d',p[3]==='camp'?4:p[3]==='town'||p[3]==='danger'?6:5);
    if(mapView.z>=2||p[3]==='town'||p[3]==='danger'){mx.font=`${fs(p[3]==='town'||p[3]==='danger'?12:11)} 'Alegreya Sans', sans-serif`;mx.lineWidth=3*dpr;mx.strokeStyle='#000';mx.strokeText(p[0],a,b+13*dpr);mx.fillStyle=p[3]==='danger'?'#ffb0a0':'#fff';mx.fillText(p[0],a,b+13*dpr);}mx.globalAlpha=1;});
  SHRINES.forEach((s,i)=>icon(s[1],s[2],F.shr&&F.shr.includes(i)?'#ff9a2a':'#6a6070','s',7));
  for(const[x,z]of questTargets()){const[a,b]=w2m(x,z);mx.strokeStyle='#ffd23a';mx.lineWidth=2*dpr;mx.beginPath();mx.arc(a,b,(7+Math.sin(time*4)*2)*dpr,0,7);mx.stroke();mx.fillStyle='#ffd23a';mx.beginPath();mx.arc(a,b,3*dpr,0,7);mx.fill();}
  for(const m of markers){if(!m.ch)continue;const[a,b]=w2m(m.g.position.x,m.g.position.z);qBadge(mx,a,b,m.ch,9*dpr,dpr);const nn=npcs[m.id]&&npcs[m.id].name;
    if(nn){mx.font=`bold ${fs(12)} 'Alegreya Sans', sans-serif`;mx.lineWidth=3.5*dpr;mx.strokeStyle='#000';mx.strokeText(nn,a,b+18*dpr);mx.fillStyle=m.ch==='?'?'#7dffea':'#ffd23a';mx.fillText(nn,a,b+18*dpr);}}
  for(const r of remotes.values()){const c=CLS[r.cl]||CLS.magier,[a,b]=w2m(r.tp.x,r.tp.z);plArrow(mx,a,b,r.rot,c.c,9*dpr,2*dpr);
    const lb=`${c.ic} ${r.name} · St. ${r.lv}`;mx.font=`bold ${fs(12)} 'Alegreya Sans', sans-serif`;mx.lineWidth=3.5*dpr;mx.strokeStyle='#000';mx.strokeText(lb,a,b-17*dpr);mx.fillStyle=c.c;mx.fillText(lb,a,b-17*dpr);}
  if(F.wp){const[a,b]=w2m(F.wp[0],F.wp[1]);mx.strokeStyle='#7dffea';mx.lineWidth=2*dpr;mx.setLineDash([6*dpr,5*dpr]);const[pa,pb]=w2m(player.pos.x,player.pos.z);mx.beginPath();mx.moveTo(pa,pb);mx.lineTo(a,b);mx.stroke();mx.setLineDash([]);icon(F.wp[0],F.wp[1],'#7dffea','d',8);}
  const[pa,pb]=w2m(player.pos.x,player.pos.z);mx.save();mx.translate(pa,pb);mx.rotate(-player.rot+PI);const k=9*dpr;mx.fillStyle='#5ff3ff';mx.strokeStyle='#000';mx.lineWidth=2*dpr;mx.beginPath();mx.moveTo(0,-k);mx.lineTo(k*.7,k*.8);mx.lineTo(-k*.7,k*.8);mx.closePath();mx.fill();mx.stroke();mx.restore();
  mx.font=`${fs(13)} Metamorphous, Georgia`;mx.fillStyle='#ffc83d';mx.fillText('N',W/2,14*dpr);
  const ex1=ex.split('').filter(c=>c==='1').length;$('mapInfo').textContent=`Erkundet: ${Math.round(ex1/(EXN*EXN)*100)} % · Schreine: ${(F.shr||[0]).length}/${SHRINES.length}`+(remotes.size?` · ${remotes.size} Mitspieler`:'')+(F.wp?` · Wegpunkt: ${Math.round(Math.hypot(F.wp[0]-player.pos.x,F.wp[1]-player.pos.z))} m`:'');}
function sizeMap(){const r=mc.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1);mc.width=Math.round(r.width*dpr);mc.height=Math.round(r.height*dpr);}
function openMap(){if(state!=='play'&&!(state==='menu'&&mapOpen))return;if(mapOpen){closeMap();return;}state='menu';mapOpen=true;$('mapP').hidden=false;mapView={z:Math.hypot(player.pos.x,player.pos.z)<290?5:3,cx:player.pos.x,cz:player.pos.z};clampView();sizeMap();drawBigMap();}
function closeMap(){mapOpen=false;$('mapP').hidden=true;$('mapTip').hidden=true;if(state==='menu')state='play';}
function clampView(){mapView.z=Math.min(18,Math.max(1,mapView.z));const lim=1500-1500/mapView.z;mapView.cx=Math.max(-lim,Math.min(lim,mapView.cx));mapView.cz=Math.max(-lim,Math.min(lim,mapView.cz));}
const evPos=e=>{const r=mc.getBoundingClientRect(),dpr=mc.width/r.width;return[(e.clientX-r.left)*dpr,(e.clientY-r.top)*dpr];};
function hitAt(px,py){const dpr=mc.width/mc.clientWidth;let best=null,bd=1e9;for(const h of mapHits()){const[a,b]=w2m(h.x,h.z);const d=Math.hypot(a-px,b-py);if(d<14*dpr&&d<bd){bd=d;best=h;}}return best;}
mc.addEventListener('wheel',e=>{e.preventDefault();e.stopPropagation();const[px,py]=evPos(e),[wx,wz]=m2w(px,py);mapView.z*=e.deltaY<0?1.2:1/1.2;clampView();const[nx,nz]=m2w(px,py);mapView.cx+=wx-nx;mapView.cz+=wz-nz;clampView();drawBigMap();},{passive:false});
mc.addEventListener('pointerdown',e=>{e.stopPropagation();mc.setPointerCapture(e.pointerId);mapDrag={x:e.clientX,y:e.clientY,m:0};});
mc.addEventListener('pointermove',e=>{const[px,py]=evPos(e);if(mapDrag){const dx=e.clientX-mapDrag.x,dy=e.clientY-mapDrag.y;mapDrag.m+=Math.abs(dx)+Math.abs(dy);const s=mapScale()/(mc.width/mc.clientWidth);mapView.cx-=dx/s;mapView.cz-=dy/s;mapDrag.x=e.clientX;mapDrag.y=e.clientY;clampView();drawBigMap();}
  const h=hitAt(px,py),tip=$('mapTip');if(h&&!mapDrag){tip.textContent=h.n;tip.hidden=false;const r=mc.getBoundingClientRect();tip.style.left=(e.clientX-r.left+14)+'px';tip.style.top=(e.clientY-r.top+10)+'px';}else tip.hidden=true;});
mc.addEventListener('pointerup',e=>{if(!mapDrag)return;const click=mapDrag.m<6;mapDrag=null;if(!click)return;const[px,py]=evPos(e);const h=hitAt(px,py);
  if(h&&h.t==='shrine'){if(F.shr&&F.shr.includes(h.i))fastTravel(h.i);else toast('Diesen Schrein musst du erst finden');return;}
  if(h&&h.t==='friend'){travelTo(h.rm);return;}
  const[wx,wz]=m2w(px,py);if(F.wp&&Math.hypot(F.wp[0]-wx,F.wp[1]-wz)<50/mapView.z)setWaypoint(null);else{setWaypoint(wx,wz);beep(880,.1,'triangle');}drawBigMap();});
$('mapX').onclick=closeMap;$('mapCenter').onclick=()=>{mapView.cx=player.pos.x;mapView.cz=player.pos.z;clampView();drawBigMap();};$('mapClear').onclick=()=>{setWaypoint(null);drawBigMap();};
$('mapZin').onclick=()=>{mapView.z*=1.4;clampView();drawBigMap();};$('mapZout').onclick=()=>{mapView.z/=1.4;clampView();drawBigMap();};
$('mapBtn').onclick=()=>openMap();$('map').addEventListener('click',e=>{e.stopPropagation();openMap();});
addEventListener('keydown',e=>{if(e.repeat)return;if(e.code==='KeyM'&&(state==='play'||mapOpen))openMap();else if(e.code==='Escape'&&mapOpen)closeMap();});
addEventListener('resize',()=>{if(mapOpen){sizeMap();drawBigMap();}});

/* Minikarte: Wegpunkt dazu; Takt */
const _drawMapBase=drawMap;
drawMap=function(){_drawMapBase();if(!F.wp)return;mctx.save();mctx.beginPath();mctx.arc(75,75,75,0,7);mctx.clip();let a=75+(F.wp[0]-player.pos.x)*.5,b=75+(F.wp[1]-player.pos.z)*.5;const dx=a-75,dy=b-75,d=Math.hypot(dx,dy);if(d>66){a=75+dx/d*66;b=75+dy/d*66;}
  mctx.fillStyle='#7dffea';mctx.strokeStyle='#000';mctx.lineWidth=1.5;mctx.beginPath();mctx.moveTo(a,b-6);mctx.lineTo(a+5,b);mctx.lineTo(a,b+6);mctx.lineTo(a-5,b);mctx.closePath();mctx.fill();mctx.stroke();mctx.restore();};
function mapTick(dt){if(state==='title')return;if(F.wp&&(!beacon||!beacon.visible))setWaypoint(F.wp[0],F.wp[1]);else if(!F.wp&&beacon&&beacon.visible)beacon.visible=false;exT-=dt;if(exT<0){exT=.5;explore();
  const wpEl=$('wpTxt');if(F.wp){const d=Math.round(Math.hypot(F.wp[0]-player.pos.x,F.wp[1]-player.pos.z));wpEl.textContent=`Wegpunkt: ${d} m`;wpEl.hidden=false;if(d<8){toast('Wegpunkt erreicht');setWaypoint(null);}}else wpEl.hidden=true;}
  if(beacon&&beacon.visible)beacon.children[1].scale.setScalar(5+Math.sin(time*3));if(mapOpen&&Math.floor(time*4)!==Math.floor((time-dt)*4))drawBigMap();}

/* ================= DIE STADT SCHIEFSTADT (ersetzt das alte Dorf) ================= */
function clockTex(){return tex('clock',128,128,(g)=>{g.fillStyle='#f4ecd0';g.beginPath();g.arc(64,64,60,0,7);g.fill();g.lineWidth=6;g.strokeStyle='#3a2a10';g.stroke();g.fillStyle='#3a2a10';
  for(let i=0;i<12;i++){const a=i/12*TAU;g.fillRect(64+Math.sin(a)*48-3,64-Math.cos(a)*48-3,6,6);}g.lineWidth=6;g.beginPath();g.moveTo(64,64);g.lineTo(64+30,64-18);g.stroke();g.lineWidth=4;g.beginPath();g.moveTo(64,64);g.lineTo(56,14);g.stroke();});}
function roseTex(){return tex('rose',128,128,(g)=>{g.fillStyle='#1a0a2a';g.beginPath();g.arc(64,64,62,0,7);g.fill();for(let r=0;r<3;r++)for(let i=0;i<12;i++){const a=i/12*TAU+r*.26,d=14+r*16;g.fillStyle=['#ff3a5a','#3a8aff','#ffd23a','#5aff8a','#c070ff'][(i+r)%5];g.beginPath();g.arc(64+Math.sin(a)*d,64+Math.cos(a)*d,8-r,0,7);g.fill();}
  g.strokeStyle='#2a1a0a';g.lineWidth=4;for(let i=0;i<12;i++){const a=i/12*TAU;g.beginPath();g.moveTo(64,64);g.lineTo(64+Math.sin(a)*60,64+Math.cos(a)*60);g.stroke();}});}
function bannerTex(){return tex('banner',64,128,(g,w,h)=>{g.fillStyle='#a01020';g.fillRect(0,0,w,h);g.fillStyle='#ffc83d';g.beginPath();g.arc(32,50,14,0,7);g.fill();for(let i=0;i<10;i++){const a=i/10*TAU;g.beginPath();g.moveTo(32+Math.sin(a)*14,50+Math.cos(a)*14);g.lineTo(32+Math.sin(a+.3)*22,50+Math.cos(a+.3)*22);g.lineTo(32+Math.sin(a-.3)*14,50+Math.cos(a-.3)*14);g.fill();}
  g.fillStyle='#ffc83d';g.fillRect(0,h-14,w,4);});}
