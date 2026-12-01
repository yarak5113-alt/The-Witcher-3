/* Der Fluch der Sonnenfratze — 06-engine.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ================= ENGINE ================= */
function say(w,t){return[[w,t]];}
let fx=[],curInter=null,shieldMsg=0,activeBoss=null,hudT=0,mkT=0,saveT=0,regT=0,curReg='';
const XPT={soot:3,goblin:5,bat:4,knight:10},GOLDT={soot:2,goblin:4,bat:2,knight:9};
const SPAWN=[{t:'goblin',k:'glut',x:-825,z:-175,r:400,max:22},{t:'goblin',k:'gruen',x:900,z:75,r:350,max:18},{t:'bat',x:0,z:-900,r:420,max:14},{t:'knight',x:0,z:925,r:330,max:16},
  {t:'soot',x:475,z:-350,r:220,max:8},{t:'goblin',k:'gruen',x:-560,z:560,r:220,max:10},{t:'goblin',k:'glut',x:560,z:560,r:200,max:8},{t:'goblin',k:'frost',x:-1000,z:-1230,r:360,max:16},
  {t:'bat',x:1000,z:-1220,r:300,max:8},{t:'goblin',k:'glut',x:-1100,z:1100,r:300,max:10},{t:'knight',x:1100,z:1100,r:280,max:8},{t:'soot',x:-500,z:-600,r:200,max:6}];
function spawnOne(s,force){for(let k=0;k<8;k++){const a=R(0,TAU),r=R(0,s.r),x=s.x+Math.sin(a)*r,z=s.z+Math.cos(a)*r,y=H(x,z);
  if(s.t!=='bat'&&!isFinite(y))continue;if(Math.hypot(x,z)<300||(z>1190&&Math.abs(x)<275))continue;if(!force&&Math.hypot(x-player.pos.x,z-player.pos.z)<30)continue;
  const e=s.t==='goblin'?goblinE(x,z,s.k):s.t==='bat'?batE(x,(isFinite(y)?y:0)+R(4,8),z):s.t==='knight'?knightE(x,z,false):sootE(x,z);rpgEnemy(e);s.alive.push(e);return;}}
function spawnTick(dt){for(const s of SPAWN){s.alive=s.alive.filter(e=>e.hp>0);s.cd-=dt;if(s.cd>0||s.alive.length>=Math.ceil(s.max*TEMPO.sp))continue;if(Math.hypot(player.pos.x-s.x,player.pos.z-s.z)>s.r+150)continue;spawnOne(s,false);s.cd=R(TEMPO.cdS[0],TEMPO.cdS[1]);}}

/* ---------- Welt aufbauen ---------- */
function buildAll(){world.traverse(o=>{if(o.geometry&&!SHARED.has(o.geometry))o.geometry.dispose();});scene.remove(world);world=new THREE.Group();scene.add(world);
  enemies=[];bolts=[];shots=[];pickups=[];props=[];inter=[];smoke=[];flick=[];fx=[];blockers=[];markers.length=0;for(const k in npcs)delete npcs[k];
  for(const k of['sun','skySun','kn','cat','sch','zor','vineDown','gateUp','freeBars','arena'])WORLD[k]=null;L=WORLD;runeSeq=[];arenaRun=null;
  CHUNKS.length=0;BATCH={};LAMPG=[];POIS.length=0;
  const mr=Math.random;Math.random=rng(20261124);
  try{
  const r0=REG[0];skyDome({top:r0.top,mid:r0.mid,bot:r0.bot,sc:r0.sc,spiral:r0.sp,stars:r0.st});WORLD.skyM=world.children[world.children.length-1];WORLD.skyM.scale.setScalar(.66);
  scene.fog=new THREE.Fog(r0.fog,r0.fn,r0.ff);setupLights(0xc0d0ff,0x305a20,0xfff0c0);
  buildTerrain();buildVillage();buildForest();buildCanyon();buildStarCastle();buildSwamp();buildAsh();buildFrost();buildPOI();buildMore();buildGruft();storyReserve();buildNature();buildExtras();buildStory();buildFesteTor();flushBatches();
  if(F.end){spawnSkySun('happy');setSunMood(WORLD.sun,'happy');}else if(F.zor){spawnSkySun('evil');setSunMood(WORLD.sun,'evil');}else if(F.main>=2)setSunMood(WORLD.sun,'peek');
  for(const s of SPAWN){s.alive=[];s.cd=0;for(let i=0;i<Math.ceil(s.max*.6*TEMPO.sp);i++)spawnOne(s,true);}
  if(!mapBg)drawMapBg();
  }finally{Math.random=mr;}
  cur.init=false;pgN=-1;}

/* ---------- HUD ---------- */
function updHUD(){$('hearts').textContent='♥'.repeat(Math.max(0,player.hp))+'♡'.repeat(Math.max(0,player.maxHp-player.hp));
  $('lv').textContent='Stufe '+player.lv;$('gold').textContent=player.gold+' Gold';$('pots').textContent=player.pots+' Tränke';$('xpf').style.width=Math.min(100,player.xp/xpNeed(player.lv)*100)+'%';
  const tq=trackedQ(),tMain=tq&&tq.tag==='Hauptquest',side=tq?(tMain?null:tq):questList().slice(1).find(q=>!q.done);
  $('track').innerHTML=`<b>${tMain?'◎ ':''}Die Träume der Sonne</b>${mainObj()}`+(side?`<b style="margin-top:6px">${tq?'◎ ':''}${side.t}</b>${side.d}`:'');
  if(activeBoss)$('bossFill').style.width=Math.max(0,activeBoss.hp/activeBoss.max*100)+'%';}
function feed(t,c){const d=document.createElement('div');d.textContent=t;d.style.color=c||'#fff';$('feed').appendChild(d);setTimeout(()=>d.remove(),2200);while($('feed').children.length>5)$('feed').firstChild.remove();}
function addXp(n){const gb=groupBonus();if(gb>1)n=Math.round(n*gb);player.xp+=n;feed(`+${n} EP`+(gb>1?' (Gruppe)':''),'#c89aff');while(player.xp>=xpNeed(player.lv)){player.xp-=xpNeed(player.lv);player.lv++;player.maxHp=Math.min(14+CL().hp-5+RPG.bonusHp,player.maxHp+1);player.hp=Math.min(player.maxHp,player.hp+TEMPO.heal);if(player.lv%3===0)player.dmg++;
  toast(`Stufe ${player.lv}! Ein Herz mehr`+(player.lv%3===0?', Zauber stärker':''));beep(660,.2,'triangle',.07);setTimeout(()=>beep(990,.3,'triangle',.07),150);flash('#c89aff',.35);}updHUD();}
let dq=[],dcb=null;
function dialog(lines,cb){if(!lines||!lines.length){cb&&cb();return;}state='dialog';dq=lines.slice();dcb=cb||null;$('prompt').hidden=true;nextLine();}
function nextLine(){if(!dq.length){$('dlg').hidden=true;state='play';const c=dcb;dcb=null;c&&c();updHUD();return;}const[w,t]=dq.shift();$('who').textContent=w;$('txt').textContent=t;$('dlg').hidden=false;}
$('dlg').addEventListener('click',e=>{e.stopPropagation();if(state==='dialog')nextLine();});
let toastT;function toast(t){const el=$('toast');el.textContent=t;el.style.opacity=1;clearTimeout(toastT);toastT=setTimeout(()=>el.style.opacity=0,2000);}
function flash(c,a){const f=$('flash');f.style.background=c;f.style.transition='none';f.style.opacity=a;requestAnimationFrame(()=>{f.style.transition='opacity .45s';f.style.opacity=0;});}
function burst(pos,color){const s=glow(color,1);s.position.copy(pos);world.add(s);fx.push({s,t:0});}
let ac=null;function beep(f,d=.12,type='square',v=.06){if(!ac)return;try{const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.value=v;g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+d);}catch(e){}}

/* ---------- Minikarte ---------- */
let mapBg=null;const mctx=$('map').getContext('2d');
const MB=600,MBS=3000/MB;
function drawMapBg(){mapBg=document.createElement('canvas');mapBg.width=mapBg.height=MB;const g=mapBg.getContext('2d'),img=g.createImageData(MB,MB),c=new THREE.Color();
  for(let j=0;j<MB;j++)for(let i=0;i<MB;i++){const x=(i+.5)*MBS-1500,z=(j+.5)*MBS-1500,h=H(x,z);const k=(j*MB+i)*4;
    if(!isFinite(h))c.setRGB(.25,.05,.35);else if(isWater(x,z))c.setRGB(.2,.38,.95);else{const w=regionW(x,z);let hh=0,s=0,l=0;REG.forEach((r,n)=>{hh+=r.gr[0]*w[n];s+=r.gr[1]*w[n];l+=r.gr[2]*w[n];});c.setHSL(hh,s,Math.min(.85,l*.8+h*.007));}
    img.data[k]=c.r*255;img.data[k+1]=c.g*255;img.data[k+2]=c.b*255;img.data[k+3]=255;}
  g.putImageData(img,0,0);const tp=v=>(v+1500)/MBS;
  g.fillStyle='rgba(200,190,170,.95)';g.beginPath();g.arc(tp(0),tp(0),42/MBS,0,7);g.fill();
  g.strokeStyle='rgba(225,212,190,.95)';g.lineCap='round';for(const r of CROADS){g.lineWidth=Math.max(.8,r[4]*2/MBS);g.beginPath();g.moveTo(tp(r[0]),tp(r[1]));g.lineTo(tp(r[2]),tp(r[3]));g.stroke();}
  g.fillStyle='rgba(110,70,80,.85)';for(const h of MAPH)g.fillRect(tp(h[0])-.9,tp(h[1])-.9,1.8,1.8);
  g.strokeStyle='#3a3048';g.lineWidth=2;g.beginPath();g.arc(tp(0),tp(0),272/MBS,0,7);g.stroke();
  g.fillStyle='#1a1018';g.fillRect(tp(-270),tp(1196),540/MBS,2);g.fillRect(tp(-270),tp(1196),2,250/MBS);g.fillRect(tp(268),tp(1196),2,250/MBS);g.fillRect(tp(-270),tp(1440),540/MBS,2);}
/* Quest-Abzeichen für NPCs auf den Karten: ! neuer Auftrag, ? abgeben */
function qBadge(c,a,b,ch,k,s){c.save();c.fillStyle=ch==='?'?'#7dffea':'#ffd23a';c.strokeStyle='#2a1000';c.lineWidth=2*s;c.beginPath();c.arc(a,b,k,0,7);c.fill();c.stroke();
  c.fillStyle='#2a1000';c.font=`bold ${Math.round(k*1.5)}px Georgia`;c.textAlign='center';c.textBaseline='middle';c.fillText(ch,a,b+k*.08);c.restore();}
/* Pfeil für Mitspieler auf den Karten: Klassenfarbe, weißer Rand, zeigt die Blickrichtung */
function plArrow(c,a,b,rot,col,k,lw){c.save();c.translate(a,b);c.fillStyle='rgba(255,255,255,.25)';c.beginPath();c.arc(0,0,k*1.5,0,7);c.fill();c.rotate(-(rot||0)+PI);c.fillStyle=col;c.strokeStyle='#fff';c.lineWidth=lw;
  c.beginPath();c.moveTo(0,-k);c.lineTo(k*.75,k*.85);c.lineTo(0,k*.4);c.lineTo(-k*.75,k*.85);c.closePath();c.fill();c.stroke();c.restore();}
function drawMap(){const W=150,s=.5;mctx.clearRect(0,0,W,W);mctx.save();mctx.beginPath();mctx.arc(75,75,75,0,7);mctx.clip();mctx.imageSmoothingEnabled=false;
  mctx.fillStyle='#000';mctx.fillRect(0,0,W,W);const sw=150/s/MBS;mctx.drawImage(mapBg,(player.pos.x+1500)/MBS-sw/2,(player.pos.z+1500)/MBS-sw/2,sw,sw,0,0,150,150);
  const toM=(x,z)=>[75+(x-player.pos.x)*s,75+(z-player.pos.z)*s];
  for(const m of markers){if(!m.ch)continue;const[a,b]=toM(m.g.position.x,m.g.position.z);if(Math.hypot(a-75,b-75)>68)continue;qBadge(mctx,a,b,m.ch,6.5,1);}
  for(const[x,z]of questTargets()){let[a,b]=toM(x,z);const dx=a-75,dy=b-75,d=Math.hypot(dx,dy);if(d>66){a=75+dx/d*66;b=75+dy/d*66;}mctx.fillStyle='#ffd23a';mctx.strokeStyle='#3a1a00';mctx.lineWidth=2;mctx.beginPath();mctx.arc(a,b,4,0,7);mctx.fill();mctx.stroke();}
  for(const r of remotes.values()){let[a,b]=toM(r.tp.x,r.tp.z);const dx=a-75,dy=b-75,d=Math.hypot(dx,dy),col=(CLS[r.cl]||CLS.magier).c;
    if(d>64){a=75+dx/d*64;b=75+dy/d*64;mctx.save();mctx.translate(a,b);mctx.rotate(Math.atan2(dy,dx)+PI/2);mctx.fillStyle=col;mctx.strokeStyle='#fff';mctx.lineWidth=1.5;mctx.beginPath();mctx.moveTo(0,-7);mctx.lineTo(5,3);mctx.lineTo(-5,3);mctx.closePath();mctx.fill();mctx.stroke();mctx.restore();continue;}
    plArrow(mctx,a,b,r.rot,col,6,1.5);}
  mctx.translate(75,75);mctx.rotate(-player.rot+PI);mctx.fillStyle='#5ff3ff';mctx.strokeStyle='#000';mctx.beginPath();mctx.moveTo(0,-7);mctx.lineTo(5,6);mctx.lineTo(-5,6);mctx.closePath();mctx.fill();mctx.stroke();mctx.restore();
  mctx.fillStyle='#ffc83d';mctx.font='bold 11px Georgia';mctx.fillText('N',71,12);}

/* ---------- Browser-Funktionen abschalten, die die Steuerung stören ---------- */
const GAMEKEYS=new Set(['Space','Tab','Enter','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyA','KeyS','KeyD','KeyE','KeyF','KeyH','KeyJ','KeyL','KeyQ','ShiftLeft','ShiftRight','Slash','Quote','Backspace','PageUp','PageDown','Home','End']);
const inGame=()=>$('title').hidden&&state!=='menu'&&state!=='chat';
const blockKey=e=>{if(e.ctrlKey||e.metaKey){if(['Equal','Minus','Digit0','NumpadAdd','NumpadSubtract','KeyS','KeyP','KeyF','KeyD','KeyH','KeyJ','KeyL'].includes(e.code))e.preventDefault();return;}
  if(inGame()&&GAMEKEYS.has(e.code))e.preventDefault();if(e.code==='Tab')e.preventDefault();};
addEventListener('keydown',blockKey,{capture:true});addEventListener('keyup',blockKey,{capture:true});
const unfocus=()=>{const a=document.activeElement;if(a&&a!==document.body&&a.blur)a.blur();};
for(const ev of['contextmenu','selectstart','dragstart','gesturestart','gesturechange'])addEventListener(ev,e=>{if(!(e.target&&e.target.tagName==='INPUT'))e.preventDefault();},{passive:false});
addEventListener('dblclick',e=>e.preventDefault(),{passive:false});
/* Browserfunktionen sperren: Kontextmenü (auch in der Capture-Phase, damit kein anderer Handler es durchlässt), Mausrad-Klick (Autoscroll),
   Zurück/Vor-Tasten der Maus, Strg+Mausrad (Zoom), Schnellsuche und Browser-Tasten. In Eingabefeldern bleibt alles normal. */
const isField=t=>t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable);
for(const tg of[window,document])tg.addEventListener('contextmenu',e=>{if(!isField(e.target)){e.preventDefault();}},{capture:true,passive:false});
for(const ev of['mousedown','mouseup','auxclick','pointerdown','pointerup'])addEventListener(ev,e=>{if(e.button>=1&&!isField(e.target))e.preventDefault();},{capture:true,passive:false});
addEventListener('wheel',e=>{if(e.ctrlKey)e.preventDefault();},{capture:true,passive:false});
addEventListener('keydown',e=>{if(isField(e.target))return;const c=e.code;
  if(['F1','F3','F6','F7','F10','BrowserBack','BrowserForward','BrowserSearch','BrowserHome','ContextMenu','Slash','Quote'].includes(c))e.preventDefault();
  if((e.ctrlKey||e.metaKey)&&['KeyU','KeyG','KeyE','KeyK','KeyO','KeyI','KeyB','KeyM'].includes(c))e.preventDefault();
  if(e.altKey&&['ArrowLeft','ArrowRight','Home'].includes(c))e.preventDefault();},{capture:true});
addEventListener('keyup',e=>{if((e.key==='Alt'||e.key==='F10')&&!isField(e.target))e.preventDefault();},{capture:true});
{const st=document.createElement('style');st.textContent='body,canvas{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}img{-webkit-user-drag:none}input,textarea{-webkit-user-select:text;user-select:text}';document.head.appendChild(st);}
/* Kamera-Kollision: Strahl vom Kopf zur Wunschposition abtasten, an Gebäuden, Mauern und Hügeln verkürzen */
let camCol=10.5,camHit=false,camDtPrev=0,camSnap=false;
const CAMN=['Normal','Weit','Schulter','Ego-Sicht','Von oben'];let camMode=(()=>{try{return Math.max(0,Math.min(4,+localStorage.getItem('sf-cam')|0));}catch(e){return 0;}})();
function setCamMode(m){camMode=((m%5)+5)%5;camSnap=true;try{localStorage.setItem('sf-cam',String(camMode));}catch(e){}toast('Kamera: '+CAMN[camMode]+' (V wechselt)');beep(600+camMode*80,.08,'triangle');}
addEventListener('keydown',e=>{if(!e.repeat&&e.code==='KeyV'&&state==='play')setCamMode(camMode+1);});
function camBlocked(x,y,z){const gy=Math.max(H(x,z),Hm(x,z));if(isFinite(gy)&&y<gy+.4)return true;
  const near=PG.get(Math.floor(x/PGC)*4096+Math.floor(z/PGC));
  if(near)for(const o of near){if(o.r<1.3)continue;const dx=x-o.x,dz=z-o.z,rr=o.r+.35;if(o.bw){const c=Math.cos(o.ry),s=Math.sin(o.ry);if(Math.abs(dx*c-dz*s)>o.bw/2+.35||Math.abs(dx*s+dz*c)>o.bd/2+.35)continue;}else if(dx*dx+dz*dz>rr*rr)continue;
    if(o.gy===undefined){const g=H(o.x,o.z);o.gy=isFinite(g)?g:0;}if(y<o.gy+(o.h||Math.max(4.5,o.r*1.9)))return true;}
  for(const k of blockers)if(x>k.x0-.3&&x<k.x1+.3&&z>k.z0-.3&&z<k.z1+.3&&y<(isFinite(gy)?gy:0)+14)return true;return false;}
function camClip(by,want=camDist,pitch=camPitch,ox=0,oz=0){pgEnsure();const sx=Math.sin(camYaw)*Math.cos(pitch),sy=Math.sin(pitch),sz=Math.cos(camYaw)*Math.cos(pitch);
  const N=Math.ceil(want/.5);let free=want;for(let i=2;i<=N;i++){const t=want*i/N;if(camBlocked(player.pos.x+ox+sx*t,by+sy*t,player.pos.z+oz+sz*t)){free=Math.max(1.4,want*(i-1)/N-.25);break;}}
  const dt=Math.min(.05,time-camDtPrev);camDtPrev=time;
  if(free<camCol){camCol=free;camHit=true;}else{camCol=Math.min(free,camCol+(free-camCol)*Math.min(1,dt*4));camHit=camCol<want-.3;}return camCol;}
let camDist=10.5;addEventListener('wheel',e=>{e.preventDefault();if(e.ctrlKey)return;camDist=Math.min(22,Math.max(5,camDist+Math.sign(e.deltaY)*1.2));},{passive:false});
addEventListener('touchmove',e=>{if(e.touches.length>1||e.target===$('c'))e.preventDefault();},{passive:false});
addEventListener('blur',()=>{for(const k in keys)keys[k]=false;stick.x=stick.y=0;drag=null;});
document.addEventListener('visibilitychange',()=>{if(document.hidden)for(const k in keys)keys[k]=false;});
addEventListener('click',e=>{if(e.target.closest&&e.target.closest('button'))setTimeout(unfocus,0);},true);

/* ---------- Eingabe ---------- */
addEventListener('keydown',e=>{if(state==='chat')return;keys[e.code]=true;
  if(state==='dialog'&&(e.code==='Enter'||e.code==='Space'||e.code==='KeyE')){if(!e.repeat)nextLine();e.preventDefault();e.stopImmediatePropagation();return;}
  if(e.code==='Escape'&&state==='menu'){$('logP').hidden=true;$('shopP').hidden=true;if($('end').hidden)state='play';}
  if(e.code==='KeyL'||e.code==='Tab'){e.preventDefault();toggleLog();}
  if(state!=='play')return;if(e.code==='Space'){jump();e.preventDefault();}if(e.code==='KeyF'||e.code==='KeyJ')shoot();if(e.code==='KeyE'&&!e.repeat)act();if(e.code==='KeyH')potion();});
addEventListener('keyup',e=>keys[e.code]=false);
let drag=null;const cv=$('c');
cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,id:e.pointerId,moved:0,touch:e.pointerType==='touch'};});
addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.moved+=Math.abs(dx)+Math.abs(dy);camYaw-=dx*.006*SENS();camPitch=Math.min(1.1,Math.max(.05,camPitch+dy*.004*SENS()*(INVY()?-1:1)));drag.x=e.clientX;drag.y=e.clientY;});
addEventListener('pointerup',e=>{if(drag&&drag.id===e.pointerId){if(drag.moved<6&&!drag.touch&&state==='play')shoot();drag=null;}});
const touchMode=matchMedia('(pointer:coarse)').matches;let stick={x:0,y:0,id:null};
if(touchMode){const st=$('stick'),kn=$('knob');
  const mv=e=>{const r=st.getBoundingClientRect();let x=(e.clientX-r.left-60)/50,y=(e.clientY-r.top-60)/50;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l;}stick.x=x;stick.y=y;kn.style.left=38+x*40+'px';kn.style.top=38+y*40+'px';};
  st.addEventListener('pointerdown',e=>{stick.id=e.pointerId;st.setPointerCapture(e.pointerId);mv(e);e.stopPropagation();});st.addEventListener('pointermove',e=>{if(e.pointerId===stick.id)mv(e);});
  const up=()=>{stick={x:0,y:0,id:null};kn.style.left=kn.style.top='38px';};st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up);
  const tb=(id,f)=>$(id).addEventListener('pointerdown',e=>{e.stopPropagation();f();});
  tb('bJump',jump);tb('bShoot',shoot);tb('bAct',()=>{if(state==='dialog')nextLine();else act();});tb('bPot',potion);tb('bLog',toggleLog);}
function jump(){if(state==='play'&&player.onGround){player.vy=12.5;player.onGround=false;beep(520,.1,'triangle');}}
function act(){if(state==='play'&&curInter)curInter.fn();}
function potion(){if(state!=='play')return;if(player.pots<=0){toast('Keine Tränke mehr. Wilma verkauft welche.');return;}if(player.hp>=player.maxHp){toast('Du bist schon gesund');return;}
  player.pots--;player.hp=Math.min(player.maxHp,player.hp+3+tal("quell"));flash('#ff7ab0',.3);beep(700,.25,'sine',.07);updHUD();}
function shoot(){if(state!=='play'||player.cool>0)return;player.cool=(CL().cool||.26)*(1-.12*tal("komet"))*TEMPO.cd;
  const dir=new THREE.Vector3(Math.sin(player.rot),0,Math.cos(player.rot));const from=player.pos.clone();from.y+=1.8;
  let best=null,bd=42;for(const e of enemies){if(e.hp<=0||e.noAim)continue;const tp=e.g.position.clone();tp.y+=e.hitY;const v=tp.sub(from);const d=v.length();if(d<bd&&v.clone().setY(0).normalize().dot(dir)>.8){bd=d;best=v.normalize();}}
  if(best)dir.copy(best);const m=new THREE.Group();m.position.copy(from).addScaledVector(dir,.8);m.add(glow(CL().orb,1.8+player.dmg*.3));P(G.sph,basic(0xffffff),m,0,0,0,.22);world.add(m);
  mpShot(m.position,dir);bolts.push({m,v:dir.multiplyScalar(34),life:1.4});beep(880,.08,'sawtooth',.04);}
function enemyShot(pos,vel,color,size,grav=0,dmg=1){const m=new THREE.Group();m.position.copy(pos);m.add(glow(color,size*3));P(G.sph,basic(color),m,0,0,0,size*.5);world.add(m);shots.push({m,v:vel,life:5,grav,r:size*.6+.5,dmg});}
function hurt(n){if(player.inv>0||state!=='play')return;n=mitigate(n);if(n<=0){player.inv=.6;return;}player.hp-=n;player.inv=.75;beep(140,.25,'square',.08);flash('#e8402a',.35);updHUD();
  if(player.hp<=0){state='cine';$('prompt').hidden=true;flash('#000',1);setTimeout(()=>{const lost=Math.floor(player.gold*.2);player.gold-=lost;player.hp=player.maxHp;player.pos.set(0,H(0,16),16);player.vy=0;
    shots.forEach(s=>world.remove(s.m));shots=[];state='play';toast('Du erwachst am Brunnen von Butterbühl');if(lost)feed(`-${lost} Gold`,'#e8402a');updHUD();save();},1200);}}
const PG=new Map(),PGC=24;let pgN=-1,pgA=null;
function pgEnsure(){if(pgA===props&&pgN===props.length)return;PG.clear();for(const o of props){const r=o.r+1.2;const i0=Math.floor((o.x-r)/PGC),i1=Math.floor((o.x+r)/PGC),j0=Math.floor((o.z-r)/PGC),j1=Math.floor((o.z+r)/PGC);
  for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const k=i*4096+j;let a=PG.get(k);if(!a)PG.set(k,a=[]);a.push(o);}}pgA=props;pgN=props.length;}
/* Häuser als gedrehte Rechtecke: aus der nächsten Wand hinausschieben */
function pushBox(p,o,dx,dz){const c=Math.cos(o.ry),s=Math.sin(o.ry),lx=dx*c-dz*s,lz=dx*s+dz*c,hx=o.bw/2+.55,hz=o.bd/2+.55;if(Math.abs(lx)>=hx||Math.abs(lz)>=hz)return;
  let nx=lx,nz=lz;if(hx-Math.abs(lx)<hz-Math.abs(lz))nx=(lx<0?-1:1)*hx;else nz=(lz<0?-1:1)*hz;p.x=o.x+nx*c+nz*s;p.z=o.z-nx*s+nz*c;}
/* v4.17: Für den Spieler zählt die Höhe. Wer höher ist als ein Hindernis (Haus, Baum, Mauer), fliegt darüber hinweg. */
function constrain(p){const b=p.x>2300?FEB:p.x>1700?DGB:WORLD.bounds;p.x=Math.max(b.x0,Math.min(b.x1,p.x));p.z=Math.max(b.z0,Math.min(b.z1,p.z));pgEnsure();const air=p===player.pos?p.y:null;
  for(let it=0;it<3;it++){const near=PG.get(Math.floor(p.x/PGC)*4096+Math.floor(p.z/PGC));
  if(near)for(const o of near){const dx=p.x-o.x,dz=p.z-o.z;if(Math.abs(dx)>o.r+1||Math.abs(dz)>o.r+1)continue;if(air!==null){if(o.gy===undefined){const g=H(o.x,o.z);o.gy=isFinite(g)?g:0;}if(air>o.gy+(o.h||Math.max(4.5,o.r*1.9))+.2)continue;}if(o.bw){pushBox(p,o,dx,dz);continue;}const d=Math.hypot(dx,dz);if(d<o.r+.6&&d>0){p.x=o.x+dx/d*(o.r+.6);p.z=o.z+dz/d*(o.r+.6);}}}
  /* Ringe (Arena-Tribünen): aus dem Ring nach innen oder außen schieben, das Tor bleibt frei */
  for(const g of(WORLD.rings||[])){const dx=p.x-g.x,dz=p.z-g.z,d=Math.hypot(dx,dz);if(d<=g.r0||d>=g.r1||d===0)continue;if(air!==null&&air>g.top)continue;
    const a=Math.atan2(dx,dz),da=Math.atan2(Math.sin(a-g.gate),Math.cos(a-g.gate));if(Math.abs(da)<g.gw)continue;const t=d<(g.r0+g.r1)/2?g.r0:g.r1;p.x=g.x+dx/d*t;p.z=g.z+dz/d*t;}
  const airH=air!==null?air-(isFinite(H(p.x,p.z))?H(p.x,p.z):0):0;
  for(const k of blockers){if(airH>14)break;if(p.x>k.x0&&p.x<k.x1&&p.z>k.z0&&p.z<k.z1){const o=[p.x-k.x0,k.x1-p.x,p.z-k.z0,k.z1-p.z],m=Math.min(...o);if(m===o[0])p.x=k.x0;else if(m===o[1])p.x=k.x1;else if(m===o[2])p.z=k.z0;else p.z=k.z1;}}}

/* ---------- Gegner-KI ---------- */
const _v=new THREE.Vector3();
function enemyAI(e,dt){const p=e.g.position;const toP=_v.copy(player.pos).sub(p);toP.y=0;const d=toP.length();
  if(e.ai){e.ai(e,dt,d);return;}
  if(e.type==='boss'){bossAI(e,dt,d);return;}if(e.type==='static')return;
  const vis=d<150;e.g.visible=vis;if(d>90&&!e.focus)return;
  if(e.type==='goblin'){let tgt=player.pos,near=1.2;if(e.focus&&d>13){tgt=e.focus;near=3;}const to=tgt.clone().sub(p);to.y=0;const dl=to.length();
    if(dl>near&&(dl<(e.aggroT>0?70:24)||e.focus)){to.normalize();goblinMove(e,p,to,dl,dt);e.g.rotation.y=Math.atan2(to.x,to.z);}
    else if(tgt===e.focus){const a=Math.atan2(p.x-tgt.x,p.z-tgt.z)+dt*1.5;p.x=tgt.x+Math.sin(a)*3;p.z=tgt.z+Math.cos(a)*3;e.g.rotation.y=a+PI/2;}
    constrain(p);const gy=H(p.x,p.z);p.y=(isFinite(gy)?gy:0)+Math.abs(Math.sin(time*9+p.x))*.3;if(d<1.5)hurt(e.dmg||1);}
  else if(e.type==='soot'){e.ph+=dt;if(d<(e.aggroT>0?60:17)){p.addScaledVector(toP.normalize(),e.speed*dt);}else{p.x+=Math.sin(e.ph*.7)*dt*2;p.z+=Math.cos(e.ph*.5)*dt*2;}constrain(p);
    p.y=H(p.x,p.z)+1.1+Math.sin(e.ph*3)*.4;e.g.lookAt(player.pos.x,p.y,player.pos.z);e.carry.rotation.y+=dt*4;if(d<1.5)hurt(e.dmg||1);}
  else if(e.type==='bat'){e.ph+=dt;e.wl.rotation.z=Math.sin(e.ph*14)*.7;e.wr.rotation.z=-Math.sin(e.ph*14)*.7;
    const tgt=d<(e.aggroT>0?50:15)?player.pos.clone().setY(player.pos.y+1.6):e.home.clone().add(new THREE.Vector3(Math.sin(e.ph)*4,Math.sin(e.ph*2),Math.cos(e.ph)*4));
    const v=tgt.sub(p);if(v.length()>.1)p.addScaledVector(v.normalize(),e.speed*dt);e.g.lookAt(player.pos.x,p.y,player.pos.z);if(p.distanceTo(player.pos)<2.2&&Math.abs(p.y-player.pos.y-1.2)<1.4)hurt(e.dmg||1);}
  else if(e.type==='knight'){e.t+=dt;const reach=2.6*e.g.scale.x;
    if(e.st==='walk'){if(d<(e.aggroT>0?70:20)&&d>reach*.8)p.addScaledVector(toP.normalize(),e.speed*(d>8?1.35:1)*dt);e.g.rotation.y=Math.atan2(player.pos.x-p.x,player.pos.z-p.z);e.arm.rotation.x=Math.sin(time*6)*.1;if(d<reach){e.st='wind';e.t=0;}}
    else if(e.st==='wind'){e.arm.rotation.x=Math.max(-1.7,e.arm.rotation.x-dt*5);e.eye.scale.setScalar(1.1+Math.sin(time*40)*.6);if(e.t>.6){e.st='swing';e.t=0;e.arm.rotation.x=.7;beep(180,.12,'sawtooth',.05);if(d<reach+1)hurt(e.dmg||1);}}
    else if(e.st==='swing'&&e.t>.9){if(!e.combo&&Math.random()<.35){e.combo=1;e.st='wind';e.t=.3;}else{e.combo=0;e.st='walk';e.t=0;e.eye.scale.setScalar(1.1);}}
    constrain(p);const gy=H(p.x,p.z);p.y=isFinite(gy)?gy:0;}}
function bossAI(e,dt){const p=e.g.position;const inArena=e===WORLD.zor?(player.pos.z>1205&&Math.abs(player.pos.x)<262&&Math.hypot(player.pos.x-e.home.x,player.pos.z-e.home.z)<e.arena):Math.hypot(player.pos.x-e.home.x,player.pos.z-e.home.z)<e.arena;
  if(inArena&&activeBoss!==e){activeBoss=e;$('boss').hidden=false;$('bossName').textContent=e.name;updHUD();}if(!inArena){if(activeBoss===e){activeBoss=null;$('boss').hidden=true;}return;}
  e.t+=dt;const to=player.pos.clone().sub(p);to.y=0;const d=to.length();const rage=e.hp<e.max/2;
  if(e===WORLD.sch){e.g.rotation.y=Math.atan2(to.x,to.z);e.g.scale.y=1+Math.sin(time*5)*.05;
    if(!e.shield){if(d>5)p.addScaledVector(to.normalize(),(rage?3.6:2.4)*dt);if(Math.hypot(p.x-e.home.x,p.z-e.home.z)>60){p.x+=(e.home.x-p.x)*dt;p.z+=(e.home.z-p.z)*dt;}constrain(p);p.y=H(p.x,p.z);if(d<4.2)hurt(e.dmg);}
    if(e.t>(e.shield?2.6:rage?1.3:1.9)){e.t=0;const n=rage?7:4;for(let k=0;k<n;k++){const tgt=player.pos.clone().add(new THREE.Vector3(R(-4,4),0,R(-4,4)));const from=p.clone();from.y+=7;const fl=1.3;const vel=tgt.sub(from).multiplyScalar(1/fl);vel.y=(player.pos.y-from.y+.5*20*fl*fl)/fl;enemyShot(from,vel,0x7dff4a,1.1,20,rage?2:1);}beep(200,.2,'sine',.06);}}
  else{e.pt+=dt;const now=Date.now()/1000;p.x=e.home.x+Math.sin(now*(rage?.6:.4))*45;p.y=Math.sin(now*1.3)*.6;e.g.rotation.y=Math.atan2(player.pos.x-p.x,player.pos.z-p.z);
    if(e.ph==='attack'){e.jaw.rotation.x=0;if(e.t>(rage?1.05:1.6)){e.t=0;const fw=new THREE.Vector3(Math.sin(e.g.rotation.y),0,Math.cos(e.g.rotation.y));const from=p.clone().addScaledVector(fw,7*e.bs);from.y+=5*e.bs;
        const base=player.pos.clone().setY(1).sub(from).normalize();const n=rage?7:4;for(let k=0;k<n;k++){const v=base.clone().applyAxisAngle(new THREE.Vector3(0,1,0),(k-(n-1)/2)*.2).multiplyScalar(rage?22:18);enemyShot(from,v,0xff6a20,1.4,0,rage?3:2);}beep(90,.3,'sawtooth',.07);}
      if(e.pt>4.2){e.pt=0;e.ph='open';e.shield=false;e.eyeM.color.setHex(0xffff60);e.eyes.forEach(g=>g.scale.set(9,9,1));beep(300,.4,'square',.05);
        if(rage&&enemies.filter(x=>x.type==='knight'&&x.hp>0&&x.g.position.z>1205).length<3){const k=knightE(R(-60,60),R(1300,1340),true);rpgEnemy(k);k.noRespawn=1;}}}
    else{e.jaw.rotation.x=Math.min(.55,e.jaw.rotation.x+dt*2);if(e.pt>2.8){e.pt=0;e.ph='attack';e.shield=true;e.t=0;e.eyeM.color.setHex(0xc8a000);e.eyes.forEach(g=>g.scale.set(5,5,1));}}}}

/* ---------- Regionen-Stimmung ---------- */
const cur={top:new THREE.Color(),mid:new THREE.Color(),bot:new THREE.Color(),sc:new THREE.Color(),fog:new THREE.Color(),sp:0,st:0,fn:60,ff:200,storm:0,init:false};
const tgt={top:new THREE.Color(),mid:new THREE.Color(),bot:new THREE.Color(),sc:new THREE.Color(),fog:new THREE.Color(),sp:0,st:0,fn:0,ff:0,storm:0};
const EVIL=new THREE.Color('#a00800');
function regionTarget(){if(FE.on){tgt.top.set('#1a0604');tgt.mid.set('#2a0a06');tgt.bot.set('#3a1008');tgt.sc.set('#ff6020');tgt.fog.set('#2a0a06');tgt.sp=tgt.st=tgt.storm=0;tgt.fn=35;tgt.ff=190;
    if(curReg!=='Drachenfeste'){curReg='Drachenfeste';$('region').textContent=curReg;}return;}
  if(DG.on){for(const k of['top','mid','bot','sc'])tgt[k].set('#0e0816');tgt.fog.set('#140a20');tgt.sp=tgt.st=tgt.storm=0;tgt.fn=30;tgt.ff=150;
    if(curReg!=='Schattengruft'){curReg='Schattengruft';$('region').textContent=curReg;}return;}
  const w=regionW(player.pos.x,player.pos.z);for(const k of['top','mid','bot','sc','fog'])tgt[k].setRGB(0,0,0);tgt.sp=tgt.st=tgt.fn=tgt.ff=tgt.storm=0;let best=0,bi=0;
  REG.forEach((r,i)=>{const v=w[i];if(v>best){best=v;bi=i;}for(const k of['top','mid','bot','sc','fog'])tgt[k].r+=r['c'+k].r*v,tgt[k].g+=r['c'+k].g*v,tgt[k].b+=r['c'+k].b*v;tgt.sp+=r.sp*v;tgt.st+=r.st*v;tgt.fn+=r.fn*v;tgt.ff+=r.ff*v;tgt.storm+=(r.storm||0)*v;});
  if(F.zor&&!F.end){for(const k of['top','mid','bot','fog'])tgt[k].lerp(EVIL,.45);tgt.sc.set('#ff5020');}
  const name=REG[bi].n;if(best>.45&&name!==curReg){curReg=name;$('region').textContent=name;if(state==='play'){toast(name);if(!seen[name]){seen[name]=1;if(Object.keys(seen).length>1)addXp(10);}}}}
function applyMood(dt){const k=cur.init?Math.min(1,dt*1.2):1;cur.init=true;for(const c of['top','mid','bot','sc','fog'])cur[c].lerp(tgt[c],k);for(const c of['sp','st','fn','ff','storm'])cur[c]+=(tgt[c]-cur[c])*k;
  if(skyU){skyU.a.value.copy(cur.top);skyU.b.value.copy(cur.mid);skyU.c.value.copy(cur.bot);skyU.sc.value.copy(cur.sc);skyU.sp.value=cur.sp;skyU.st.value=cur.st;}
  scene.fog.color.copy(cur.fog);scene.fog.near=cur.fn;scene.fog.far=cur.ff;if(hemi){hemi.color.copy(cur.mid).lerp(new THREE.Color(1,1,1),.55);hemi.groundColor.copy(cur.fog);}dayNight(dt);}

/* ---------- Welt-Animationen ---------- */
function worldTick(dt){const sb=WORLD.sun;if(sb){sb.rays.rotation.z+=dt*(sb.mood==='evil'?.6:.15);for(const l of sb.legs){l.hip.rotation.x=-1.25+Math.sin(time*1.6+l.sx)*.22;l.knee.rotation.x=1.1+Math.sin(time*1.6+l.sx+1)*.3;}}
  const ss=WORLD.skySun;if(ss){ss.g.position.set(camera.position.x+30,camera.position.y+56,camera.position.z-330);ss.g.lookAt(camera.position);ss.rays.rotation.z+=dt*.4;for(const l of ss.legs){l.hip.rotation.x=-.4+Math.sin(time*2+l.sx*1.5)*.5;l.knee.rotation.x=.6+Math.sin(time*2+l.sx*1.5+1)*.4;}}
  for(const v of WORLD.vill||[]){const p=v.g.position;if(Math.abs(p.x-player.pos.x)>170||Math.abs(p.z-player.pos.z)>170)continue;v.ph+=dt*v.sp;const q=(Math.sin(v.ph)+1)/2,dir=Math.cos(v.ph)>0?1:-1;
    p.x=v.a[0]+(v.b[0]-v.a[0])*q;p.z=v.a[1]+(v.b[1]-v.a[1])*q;p.y=H(p.x,p.z)+Math.abs(Math.sin(time*7+v.ph*9))*.1;v.g.rotation.y=Math.atan2((v.b[0]-v.a[0])*dir,(v.b[1]-v.a[1])*dir);
    const vo=v.g.userData.vmObj;if(vo){const[a,b,c,d]=vo.userData.L,w=Math.sin(time*9+v.ph*20)*.5;if(a){a.rotation.x=w;b.rotation.x=-w;}if(c){c.rotation.x=-w*.6;d.rotation.x=w*.6;}}}
  for(const o of WORLD.orbs||[]){o.a+=dt*.6;o.s.position.set(o.cx+Math.sin(o.a)*o.r,o.y+Math.sin(time*1.3+o.a*2)*2,o.cz+Math.cos(o.a)*o.r);}
  if(WORLD.snow&&Math.hypot(player.pos.x+1000,player.pos.z+1230)<650){const a=WORLD.snow.geometry.attributes.position;for(let i=0;i<a.count;i++){const y=a.array[i*3+1]-dt*3;a.array[i*3+1]=y<WORLD.snowB[i]?WORLD.snowB[i]+40:y;}a.needsUpdate=true;}
  const k=WORLD.kn;if(k){const panic=F.kn<2;k.g.position.y=H(-825,-175)+(panic?Math.abs(Math.sin(time*9))*.7:Math.abs(Math.sin(time*2))*.1);k.head.rotation.z=panic?Math.sin(time*18)*.25:0;k.g.rotation.y=panic?time*2:Math.atan2(player.pos.x-k.g.position.x,player.pos.z-k.g.position.z);}
  if(WORLD.vineDown&&WORLD.vine.position.y>-9)WORLD.vine.position.y-=dt*4;
  if(WORLD.rise>=0&&WORLD.rise<99){WORLD.rise+=dt;{const pm=WORLD.pathMat;pm.opacity=Math.min(1,.28+WORLD.rise*.6);if(pm.opacity>=1&&pm.transparent){pm.transparent=false;pm.depthWrite=true;pm.needsUpdate=true;}}let all=true;for(const t of bridge){const q=Math.min(1,Math.max(0,WORLD.rise*5-t.i*.3));t.m.position.y=-28+27.5*(1-(1-q)*(1-q));if(q>=1)t.up=true;else all=false;}if(all){WORLD.rise=99;save();}}
  for(const r of WORLD.rocks||[])r.position.y+=Math.sin(time+r.position.x)*dt*.5;
  if(WORLD.gateUp&&WORLD.gate.position.y<22)WORLD.gate.position.y+=dt*5;if(WORLD.freeBars&&WORLD.bars.position.y>H(-150,750)-6)WORLD.bars.position.y-=dt*3;
  if(WORLD.mo)WORLD.mo.g.rotation.y=Math.atan2(player.pos.x-WORLD.mo.g.position.x,player.pos.z-WORLD.mo.g.position.z);
  if(WORLD.river)WORLD.river.map.offset.x+=dt*.25;if(WORLD.pathMat)WORLD.pathMat.map.offset.y-=dt*.35;if(WORLD.ring)WORLD.ring.rotation.z+=dt;
  const fall=(pts,v,y0,top)=>{const a=pts.geometry.attributes.position;for(let i=0;i<a.count;i++){let y=a.getY(i)+v*dt;if(y<y0)y=top;if(y>top)y=y0;a.setY(i,y);}a.needsUpdate=true;};
  if(player.pos.z>350&&WORLD.ash){fall(WORLD.ash,-1.4,0,30);fall(WORLD.ember,1.8,0,20);}if(Math.hypot(player.pos.x-900,player.pos.z-75)<520&&WORLD.bubbles)fall(WORLD.bubbles,.8,-1,3);
  mkT-=dt;if(mkT<0){mkT=.4;for(const m of markers){const ch=markFor(m.id);if(ch!==m.ch){m.ch=ch;if(ch)m.s.material.map=markTex(ch),m.s.material.needsUpdate=true;}
      const near=Math.hypot(m.g.position.x-player.pos.x,m.g.position.z-player.pos.z)<60;m.s.visible=!!ch&&near;}}
  for(const m of markers)if(m.s.visible){m.s.position.set(m.g.position.x,m.g.position.y+m.h+Math.sin(time*3)*.2,m.g.position.z);}}

/* ---------- Hauptschleife ---------- */
const clock=new THREE.Clock();
function update(dt){time+=dt;if(skyU)skyU.t.value=time;
  regT-=dt;if(regT<0){regT=.25;regionTarget();}applyMood(dt);
  if(state==='play'){
    const px0=player.pos.x,pz0=player.pos.z,py0=player.pos.y;let ix=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+stick.x,iz=(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0)+stick.y;
    if(keys.KeyQ)camYaw+=dt*2;const l=Math.hypot(ix,iz);if(l>1){ix/=l;iz/=l;}
    const fx_=-Math.sin(camYaw),fz=-Math.cos(camYaw),rx=Math.cos(camYaw),rz=-Math.sin(camYaw);const mx=rx*ix-fx_*iz,mz=rz*ix-fz*iz;const spd=speedMul()*(keys.ShiftLeft?TEMPO.spr:TEMPO.run)*(riding?TEMPO.broom:isWater(player.pos.x,player.pos.z)?.6:1);
    if(l>.1){player.pos.x+=mx*spd*dt;player.pos.z+=mz*spd*dt;const tr=Math.atan2(mx,mz);let dd=tr-player.rot;dd=Math.atan2(Math.sin(dd),Math.cos(dd));player.rot+=dd*Math.min(1,dt*12);}
    constrain(player.pos);player.vy-=32*dt;player.pos.y+=player.vy*dt;let gy=Hm(player.pos.x,player.pos.z);
    /* Steilhang oder hohes Tempo: nicht durch den Boden rutschen. Kam man aus einer Grube, ist der Hang eine Wand. */
    if(isFinite(gy)&&player.pos.y<gy-2.5){const g0=Hm(px0,pz0);if(isFinite(g0)){player.pos.y=gy;player.vy=Math.max(0,player.vy);}else{player.pos.x=px0;player.pos.z=pz0;gy=Hm(px0,pz0);}}
    if(isFinite(gy)&&player.vy<=0&&player.pos.y<=gy+(player.onGround?.7:0)&&player.pos.y>gy-2.5){player.pos.y=gy;player.vy=0;player.onGround=true;player.check.copy(player.pos);}else player.onGround=false;
    if(player.pos.y<-30){player.pos.copy(player.check);player.pos.z+=player.pos.z<-900?-1.5:1.5;player.pos.y+=2;player.vy=0;hurt(1);}
    else if(isFinite(gy)&&player.pos.y<gy-6){player.pos.copy(player.check);player.pos.y+=.5;player.vy=0;toast('Hoppla, zurück auf festem Boden');}
    player.cool-=dt;player.inv-=dt;
    for(let i=pickups.length-1;i>=0;i--){const s=pickups[i];s.g.rotation.y+=dt*3;
      if(Math.hypot(s.g.position.x-player.pos.x,s.g.position.z-player.pos.z)<1.8&&Math.abs(s.g.position.y-player.pos.y-1)<2.6){world.remove(s.g);pickups.splice(i,1);beep(1200,.15,'sine',.08);
        if(s.kind==='vspark'){F.vs++;toast(`Traumfunke ${F.vs}/4`);addXp(5);}else if(s.kind==='main'){F.sparksGot.push(s.tag);toast('Großer Traumfunke: '+TAGN[s.tag]);addXp(40);flash('#ffd060',.5);if(F.main<2)F.main=2;}
        else if(s.kind==='key'){F.keys++;toast(`Torschlüssel ${F.keys}/2`);}else if(s.kind==='mush'){F.muN++;F.muGot.push(s.id);toast(F.mu===1?`Leuchtpilz ${F.muN}/6`:'Ein Leuchtpilz. Bodo in Butterbühl sammelt die.');}
        else if(s.kind==='gold'){const gn=Math.round(s.n*goldMul());player.gold+=gn;feed(`+${gn} Gold`,'#ffc83d');}else if(s.kind==='item')addItem(s.item);else if(PICK[s.kind])PICK[s.kind](s);
        else if(s.kind==='letter'){F.ppGot.push(s.id);F.ppN++;toast(F.pp===1?`Brief ${F.ppN}/5`:'Ein verlorener Brief. Postbote Pips am Marktplatz sucht die.');}
        else if(s.kind==='star'){F.stGot.push(s.id);F.stN++;flash('#9ae0ff',.4);toast(F.st===1?`Sternsplitter ${F.stN}/4`:'Ein Sternsplitter! Die Sternenakademie in Butterbühl will den sicher sehen.');addXp(20);}updHUD();save();}}
    for(const e of enemies){if(e.hp>0)enemyAI(e,dt);if(e.pop>0){e.pop-=dt;const s=e.bs*(1+Math.max(0,e.pop));e.g.scale.set(s,s,s);}}
    for(let i=bolts.length-1;i>=0;i--){const b=bolts[i];b.m.position.addScaledVector(b.v,dt);b.life-=dt;let hit=false;const bp=b.m.position;
      for(const e of enemies){if(e.hp<=0)continue;const c=e.g.position;if(Math.abs(c.x-bp.x)>e.r+1||Math.abs(c.z-bp.z)>e.r+1)continue;if(Math.hypot(c.x-bp.x,c.y+e.hitY-bp.y,c.z-bp.z)<e.r+.45){hit=true;
        if(e.shield){burst(bp.clone(),0xffd040);beep(1500,.05,'square',.03);if(time-shieldMsg>3){shieldMsg=time;toast(e===WORLD.sch?'Der Schleimpanzer schluckt den Zauber! Zerstör die Schleimtürme.':'Abgeprallt! Warte, bis seine Augen glühen');}break;}
        const dv=rollDmg(e,bp.clone());e.hp-=dv;wsProc(e,dv,bp);if(e.type==='boss')mpBossHit(e,dv);e.pop=.18;burst(bp.clone(),0x5ff3ff);beep(330,.08,'square',.05);
        if(e.hp<=0)killE(e);
        updHUD();break;}}
      const gy=H(bp.x,bp.z);if(isFinite(gy)&&bp.y<gy)hit=true;if(hit||b.life<=0){world.remove(b.m);bolts.splice(i,1);}}
    for(let i=shots.length-1;i>=0;i--){const s=shots[i];s.v.y-=s.grav*dt;s.m.position.addScaledVector(s.v,dt);s.life-=dt;const sp=s.m.position;
      if(Math.hypot(sp.x-player.pos.x,sp.y-player.pos.y-1.2,sp.z-player.pos.z)<s.r){hurt(s.dmg||1);s.life=0;}
      const gy=H(sp.x,sp.z);if(s.grav&&isFinite(gy)&&sp.y<gy){s.life=0;burst(sp.clone().setY(gy+.2),0x7dff4a);}if(s.life<=0){world.remove(s.m);shots.splice(i,1);}}
    curInter=null;let bd=1e9;for(const it of inter){if(it.once&&it.once())continue;const x=it.obj?it.obj.position.x:it.x,z=it.obj?it.obj.position.z:it.z;if(Math.abs(x-player.pos.x)>it.r||Math.abs(z-player.pos.z)>it.r)continue;const d=Math.hypot(x-player.pos.x,z-player.pos.z);if(d<it.r&&d<bd){bd=d;curInter=it;}}
    const pr=$('prompt');if(curInter){const h='<kbd>E</kbd> '+curInter.label;if(pr.innerHTML!==h)pr.innerHTML=h;pr.hidden=false;}else pr.hidden=true;
    spawnTick(dt);arenaTick();hudT-=dt;if(hudT<0){hudT=.5;updHUD();drawMap();}saveT-=dt;if(saveT<0){saveT=15;save();}
  }
  worldTick(dt);natureTick(dt);moreTick(dt);extTick(dt);
  if(cur.storm>.3&&hemi){lightning-=dt;if(lightning<0){lightning=R(3,8)/cur.storm;hemi.intensity=3;if(state==='play')flash('#c9a0ff',.2*cur.storm);beep(55,.6,'sawtooth',.03);}}if(hemi)hemi.intensity+=(1-hemi.intensity)*Math.min(1,dt*4);
  for(const s of smoke){const k=(time*.22+s.o)%1;s.m.position.set(s.x+Math.sin(time+s.o*6)*.6,s.y+k*7,s.z);const sc=1+k*3.5;s.m.scale.set(sc,sc,1);s.m.material.opacity=(1-k)*.75;}
  for(const f of flick){const s=f.userData.b||(f.userData.b=f.scale.x);const k=s*(1+Math.sin(time*13+f.position.x*3)*.15);f.scale.set(k,k,1);}
  for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.t+=dt;const s=1+f.t*10;f.s.scale.set(s,s,1);if(f.t>.35){world.remove(f.s);fx.splice(i,1);}}
  {const hs=Math.hypot(player.pos.x-heroLast.x,player.pos.z-heroLast.z)/Math.max(dt,1e-3);heroLast.copy(player.pos);animBody(hero,riding||!player.onGround?0:hs,dt);}
  hero.position.copy(player.pos);hero.position.y+=hero.userData.body.bob;if(riding)hero.position.y+=.6+Math.sin(time*3)*.12;hero.rotation.y=player.rot;hero.visible=!(player.inv>0&&Math.floor(time*20)%2);
  if(state==='title')camYaw+=dt*.1;
  const by=Math.max(player.pos.y,-4)+2,cm=state==='title'?0:camMode;
  if(cm===3){/* Ego-Sicht */hero.visible=false;if(state==='play')player.rot=camYaw+PI;const ep=(camPitch-.35)*1.4,ey=player.pos.y+2.6+(riding?.6:0);
    _v.set(player.pos.x,ey,player.pos.z);camera.position.copy(_v);camHit=false;camCol=camDist;
    camera.lookAt(player.pos.x-Math.sin(camYaw)*Math.cos(ep)*10,ey-Math.sin(ep)*10,player.pos.z-Math.cos(camYaw)*Math.cos(ep)*10);}
  else{const want=cm===1?Math.min(34,camDist*1.9):cm===2?4.2:cm===4?40:camDist,pitch=cm===4?1.28:cm===2?Math.min(.7,camPitch*.8):camPitch;
    const sh=cm===2?1.15:0,ox=Math.cos(camYaw)*sh,oz=-Math.sin(camYaw)*sh,lyb=by+(cm===2?.35:0);
    const dist=state==='title'?want:camClip(lyb,want,pitch,ox,oz);let cx=player.pos.x+ox+Math.sin(camYaw)*dist*Math.cos(pitch),cz=player.pos.z+oz+Math.cos(camYaw)*dist*Math.cos(pitch),cy=lyb+Math.sin(pitch)*dist;
    const g=Math.max(H(cx,cz),Hm(cx,cz));if(isFinite(g))cy=Math.max(cy,g+1.2);if(player.pos.z>1205&&Math.abs(player.pos.x)<262)cz=Math.min(cz,1434);
    _v.set(cx,cy,cz);camera.position.lerp(_v,camHit||camSnap?1:Math.min(1,dt*8));camSnap=false;camera.lookAt(player.pos.x+ox,lyb,player.pos.z+oz);}
  if(WORLD.skyM)WORLD.skyM.position.copy(camera.position);mpTick(dt);rpgTick(dt);mapTick(dt);}
function loop(){const dt=Math.min(.05,clock.getDelta());update(dt);renderer.render(scene,camera);requestAnimationFrame(loop);}

/* ---------- Start ---------- */
function startGame(cont,cls){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();}catch(e){}
  const s=cont?loadSave():null;riding=false;broom.visible=false;$('clsS').hidden=true;
  player.cls=s?(isCls(s.p.cls)?s.p.cls:'magier'):(isCls(cls)?cls:'magier');player.skins=s&&s.p.sk&&typeof s.p.sk==='object'?s.p.sk:{};
  if(s&&!s.v){s.p.x*=S;s.p.z*=S;if(s.F.wp)s.F.wp=[s.F.wp[0]*S,s.F.wp[1]*S];s.F.ex=null;}
  if(s){F=Object.assign(freshFlags(),s.F);Object.assign(seen,s.seen||{});if(seen['Schief'+'stadt']){seen['Butterbühl']=seen['Schief'+'stadt'];delete seen['Schief'+'stadt'];}Object.assign(player,{lv:s.p.lv,xp:s.p.xp,gold:s.p.gold,pots:s.p.pots,maxHp:s.p.maxHp,dmg:s.p.dmg,hp:Math.max(1,s.p.hp),up:s.p.up||{sharp:0,hat:0}});}
  else{F=freshFlags();for(const k in seen)delete seen[k];Object.assign(player,{lv:1,xp:0,gold:10,pots:2,maxHp:CL().hp,dmg:1,hp:CL().hp,up:{sharp:0,hat:0}});}
  rpgLoad(s&&s.rpg);applyClassLook();buildAll();respawnSparks();if(s)player.pos.set(s.p.x,0,s.p.z);else player.pos.set(0,0,16);const gy=H(player.pos.x,player.pos.z);player.pos.y=isFinite(gy)?gy:0;if(!isFinite(gy))player.pos.set(0,H(0,16),16);constrain(player.pos);
  player.check.copy(player.pos);player.rot=PI;camYaw=0;camPitch=.35;curReg='';
  $('title').hidden=true;$('end').hidden=true;$('touch').hidden=!touchMode;state='play';unfocus();try{cv.focus({preventScroll:true});}catch(e){}updHUD();drawMap();save();
  if(!s)dialog([['Erzähler',`Fennick Sternenhut, ${CL().n}. ${CL().d}`],['Erzähler','Den viel zu großen Sternenhut hat dir dein Meister Orlo hinterlassen. Vor sieben Jahren ging er eines Nachts fort und kam nie zurück.'],['Erzähler','Butterbühl. Hier steht kein Haus gerade, und auf einem Dach sitzt seit hundert Jahren die Sonne und lässt die Beine baumeln.'],['Butterbühler','Sie schnarcht! Das hat sie noch nie getan. Und aus den Schornsteinen kommen Rußwichte, die glänzende Funken klauen!'],
    ['Fennick','Funken? Träume? Das klingt nach Zauberei. Ich frag sie einfach selbst. Das orange Haus nordöstlich vom Marktplatz.'],['Erzähler','Butterbühl ist groß, und das Land dahinter noch viel größer. M öffnet die Karte, L das Questbuch. Ruthilde am Kornmarkt im Norden verkauft Reisebesen (Taste B).'],['Erzähler','Die Minikarte zeigt gelbe Punkte für Questziele, Ausrufezeichen für neue Aufträge. H trinkt einen Heiltrank.']]);}
/* Reisebesen */
let riding=false;const broom=new THREE.Group();broom.position.set(0,.35,0);broom.visible=false;hero.add(broom);
P(G.cyl,M('staff',()=>lam({color:0x5a3a20})),broom,0,0,.3,.07,3.6,.07).rotation.x=PI/2;P(G.cone,M('bristle',()=>lam({color:0xd8b050})),broom,0,0,-1.9,.42,1.3,.42).rotation.x=PI/2;
{const bg=glow(0x7dffea,1.6);bg.position.set(0,-.2,-2.2);broom.add(bg);}
function toggleBroom(){if(state!=='play')return;if(!player.up.broom){toast('Kein Besen. Ruthilde am Kornmarkt verkauft Reisebesen.');return;}riding=!riding;broom.visible=riding;beep(riding?700:400,.15,'triangle');feed(riding?'Auf den Besen!':'Abgestiegen','#7dffea');}
addEventListener('keydown',e=>{if(!e.repeat&&e.code==='KeyB'&&state==='play')toggleBroom();});
if(touchMode)$('bBroom').addEventListener('pointerdown',e=>{e.stopPropagation();toggleBroom();});
/* Klassenwahl */
/* Skins: vier pro Klasse, freigeschaltet auf Stufe 1, 5, 10 und 20 */
const SKIN_LV=[1,5,10,20];
const SKINS={
 magier:[{n:'Klassisch',robe:0xffffff,orb:0x5ff3ff},{n:'Mitternacht',robe:0x5a64ff,orb:0xb08aff},{n:'Polarlicht',robe:0x7affd0,orb:0x5affc0},{n:'Sonnenkönig',robe:0xffd060,orb:0xfff0a0}],
 feuer:[{n:'Glut',robe:0xff8a6a,orb:0xff6a20},{n:'Asche',robe:0x6a6a70,orb:0xff4020},{n:'Lava',robe:0xff4a1a,orb:0xffb020},{n:'Phönix',robe:0xffc040,orb:0xff3060}],
 ritter:[{n:'Sonne',robe:0xffe4a0,orb:0xffd040},{n:'Silber',robe:0xd0d8e8,orb:0xaee0ff},{n:'Blutschwur',robe:0xc03a3a,orb:0xff8040},{n:'Mondritter',robe:0x7a8ac8,orb:0xd0e0ff}],
 druide:[{n:'Moos',robe:0x8aff9a,orb:0x5aff8a},{n:'Herbstlaub',robe:0xd08a3a,orb:0xffa040},{n:'Pilzhexer',robe:0xc070d8,orb:0xff70c0},{n:'Weltenbaum',robe:0x5ac0a0,orb:0xa0ffe0}],
 strolch:[{n:'Glückspilz',robe:0xd0a0ff,orb:0xc070ff},{n:'Schatten',robe:0x3a3a48,orb:0x9a7aff},{n:'Goldjunge',robe:0xffd040,orb:0x7aff7a},{n:'Hofnarr',robe:0xff70a0,orb:0x70e0ff}]};
function skinIdx(){const i=(player.skins&&player.skins[player.cls])|0;return SKIN_LV[i]<=player.lv?Math.max(0,Math.min(3,i)):0;}
function setSkin(i){if(SKIN_LV[i]>player.lv){toast(`Dieser Skin wird auf Stufe ${SKIN_LV[i]} frei`);return;}player.skins=player.skins||{};player.skins[player.cls]=i;applyClassLook();beep(880,.12,'triangle');flash((CLS[player.cls]||CLS.magier).c,.25);save();}
function applyClassLook(){dressHero(hero,HEROL,player.cls,skinIdx());}
function dressHero(g,refs,cls,sk){const c=CLS[cls]||CLS.magier,s=(SKINS[cls]||SKINS.magier)[sk|0]||{robe:c.robe,orb:c.orb};
  if(refs.cls!==cls||!refs.root)rebuildBody(g,refs,cls);const B=g.userData.body;refs.robe.color.setHex(s.robe);
  if(refs.orb&&refs.orb.parent)refs.orb.parent.remove(refs.orb);refs.orb=glow(s.orb,B.orbS);refs.orb.position.set(0,B.orbY,0);refs.grip.add(refs.orb);
  if(refs.acc)g.remove(refs.acc);refs.acc=new THREE.Group();g.add(refs.acc);
  if(sk>=2){for(let i=0;i<3;i++){const sp=glow(s.orb,.5);const a=i/3*TAU;sp.position.set(Math.sin(a)*.95,1.2+i*.35,Math.cos(a)*.95);refs.acc.add(sp);}}
  if(sk>=3){const h=P(G.torus,basic(s.orb),refs.acc,0,B.top+.4,-.1,.42,.42,.35);h.rotation.x=PI/2;}}
function classAcc(cls){const a=new THREE.Group();
  if(cls==='ritter'){P(G.cyl,lam({color:0xd8a020}),a,-.75,1.2,.05,.62,.12,.62).rotation.z=PI/2;P(G.sph,basic(0xfff0a0),a,-.83,1.2,.05,.18);}
  else if(cls==='druide'){const ring=P(G.torus,lam({color:0x3aa040}),a,0,2.28,0,.72,.72,1.6);ring.rotation.x=PI/2;for(let i=0;i<6;i++){const t=i/6*TAU;P(G.sph,lam({color:0x6ae06a}),a,Math.sin(t)*.75,2.32,Math.cos(t)*.75,.16,.08,.26);}}
  else if(cls==='feuer'){const f=glow(0xff7020,1.4);f.position.set(0,3.8,-.42);a.add(f);P(G.sph,basic(0xffd040),a,0,3.78,-.42,.14);}
  else if(cls==='strolch'){P(G.cone,lam({color:0x5a2a8a}),a,0,1.1,-.42,.6,1.7,.18);const c4=glow(0x7aff7a,.8);c4.position.set(.35,1.2,.62);a.add(c4);}
  else{const s=glow(0xfff0a0,1);s.position.set(0,3.8,-.42);a.add(s);}return a;}
function openClassPick(){const L=$('clsL');L.textContent='';for(const[id,c]of Object.entries(CLS)){const b=document.createElement('button');b.className='clsC';b.type='button';b.style.setProperty('--c',c.c);
    const h=document.createElement('b');h.textContent=c.ic+' '+c.n;const d=document.createElement('p');d.textContent=c.d;const ul=document.createElement('ul');
    for(const t of c.pro){const li=document.createElement('li');li.textContent=t;ul.appendChild(li);}const li=document.createElement('li');li.className='con';li.textContent=c.con;ul.appendChild(li);
    b.append(h,d,ul);b.onclick=()=>{setCustomName($('nameI').value);startGame(false,id);};L.appendChild(b);}
  $('nameI').value=customName();
  $('clsWarn').hidden=!loadSave();$('title').hidden=true;$('clsS').hidden=false;}
/* Klassenwechsel: alle 10 Stufen kostenlos, sonst für Gold. Die Stufe bleibt. */
const clsCost=()=>150+20*player.lv,clsFree=()=>Math.max(0,Math.floor(player.lv/10)-(F.cfu|0));
function switchClass(id,free){if(!isCls(id)||id===player.cls)return;const o=CL(),n=CLS[id];
  if(free){if(clsFree()<1)return;F.cfu=(F.cfu|0)+1;}else{if(player.gold<clsCost()){toast('Nicht genug Gold');return;}player.gold-=clsCost();}
  player.maxHp=Math.max(1,player.maxHp+n.hp-o.hp);player.cls=id;applyClassLook();RPG.cds={};recomputeStats();player.hp=player.maxHp;RPG.mp=maxMp();
  burst(hero.position.clone().setY(hero.position.y+2),n.orb);flash(n.c,.45);beep(660,.4,'triangle',.07);toast(`Du bist jetzt ${n.n}. Stufe ${player.lv} bleibt erhalten.`);
  updHot();updHUD();markBadges();save();closeMenu('clsP');}
function renderCls(){const L=$('clsPL');L.textContent='';const fr=clsFree(),cost=clsCost();const p=document.createElement('p');p.className='sheet';
  p.textContent=`Du bist ${CL().ic} ${CL().n}, Stufe ${player.lv}. Beim Wechsel bleiben Stufe, Talente, Ausrüstung und Quests erhalten. `+
    (fr?`Du hast ${fr} kostenlose${fr>1?'':'n'} Wechsel.`:`Nächster kostenloser Wechsel auf Stufe ${(Math.floor(player.lv/10)+1)*10}. Bis dahin kostet er ${cost} Gold (du hast ${player.gold}).`);L.appendChild(p);
  const g=document.createElement('div');g.className='clsG';
  for(const[id,c]of Object.entries(CLS)){if(id===player.cls)continue;const d=document.createElement('div');d.className='clsC';d.style.setProperty('--c',c.c);
    const h=document.createElement('b');h.textContent=c.ic+' '+c.n;const ds=document.createElement('p');ds.textContent=c.d;const ul=document.createElement('ul');
    for(const t of c.pro){const li=document.createElement('li');li.textContent=t;ul.appendChild(li);}const li=document.createElement('li');li.className='con';li.textContent=c.con;ul.appendChild(li);
    const b=document.createElement('button');b.className='btn';b.textContent=fr?'Kostenlos wechseln':`Wechseln für ${cost} Gold`;b.disabled=!fr&&player.gold<cost;b.onclick=()=>switchClass(id,!!fr);
    d.append(h,ds,ul,b);g.appendChild(d);}L.appendChild(g);}
$('clsPX').onclick=()=>closeMenu('clsP');
addEventListener('keydown',e=>{if(e.repeat)return;if(e.code==='Escape'&&!$('clsP').hidden)closeMenu('clsP');else if(e.code==='KeyO'&&(state==='play'||!$('clsP').hidden))openMenu('clsP',renderCls);});
for(const ev of['keydown','keyup'])$('nameI').addEventListener(ev,e=>e.stopPropagation());
$('clsBack').onclick=()=>{$('clsS').hidden=true;$('title').hidden=false;};
$('startBtn').onclick=openClassPick;$('contBtn').onclick=()=>startGame(true);$('freeBtn').onclick=()=>{$('end').hidden=true;state='play';};
if(loadSave())$('contBtn').hidden=false;

