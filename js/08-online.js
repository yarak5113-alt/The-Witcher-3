/* Der Fluch der Sonnenfratze — 08-online.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ================= MEHRSPIELER · TAG & NACHT · WETTER ================= */
/* Firebase-Adresse für Mehrspieler außerhalb von claude.ai (leer = dort nur Einzelspieler) */
const FB_URL='https://the-witcher-3-cd472-default-rtdb.europe-west1.firebasedatabase.app/';
let room=null,userCap=null,mpT=0,shotN=0,lastShot=null,emote=null,sayMsg=null,localEm=null,onlineTxtT=0;
const remotes=new Map(),remoteBolts=[];
let myHue;try{const v=parseFloat(localStorage.getItem('sf-hue'));if(isFinite(v))myHue=v;}catch(e){}
if(myHue===undefined){myHue=Math.random();try{localStorage.setItem('sf-hue',String(myHue));}catch(e){}}
hero.traverse(o=>{if(o.material&&o.material.map&&o.material.map.image===texCache.robe)o.material.color.setHSL(myHue,.55,.72);});
const clean=s=>String(s||'').replace(/[\u0000-\u001f\u007f-\u009f​-‏‪-‮⁦-⁩]/g,'').trim().slice(0,120);
(async()=>{try{room=await window.claude?.use?.('room');}catch(e){room=null;}room=room||null;try{userCap=await window.claude?.use?.('user');}catch(e){userCap=null;}userCap=userCap||null;
  if(!room&&!window.claude&&FB_URL)room=fbRoom(FB_URL);
  if(room)room.onPeers(()=>{},()=>{room=null;});updOnline();})();

/* Mehrspieler ohne Claude: Firebase Realtime Database über REST + Server-Sent Events (kein SDK nötig) */
function fbRoom(base){const path=base.replace(/\/+$/,'')+'/sonne/welt';const me='p'+Math.random().toString(36).slice(2,10);
  const tree={},seenAt={},swept={};let busy=false,pending=null,lastPut=0;const now=()=>performance.now();
  function setAt(p,data){const parts=String(p).split('/').filter(Boolean);
    if(!parts.length){for(const k in tree)delete tree[k];if(data&&typeof data==='object')for(const k in data){tree[k]=data[k];seenAt[k]=now();}return;}
    const id=parts[0];seenAt[id]=now();if(parts.length===1){if(data===null)delete tree[id];else tree[id]=data;return;}
    let o=tree[id]=tree[id]&&typeof tree[id]==='object'?tree[id]:{};for(let i=1;i<parts.length-1;i++)o=o[parts[i]]=o[parts[i]]&&typeof o[parts[i]]==='object'?o[parts[i]]:{};
    const last=parts[parts.length-1];if(data===null)delete o[last];else o[last]=data;}
  try{const es=new EventSource(path+'.json');
    es.addEventListener('put',e=>{try{const d=JSON.parse(e.data);setAt(d.path,d.data);}catch(_){}});
    es.addEventListener('patch',e=>{try{const d=JSON.parse(e.data);if(d.data&&typeof d.data==='object')for(const k in d.data)setAt(String(d.path).replace(/\/$/,'')+'/'+k,d.data[k]);}catch(_){}});
    es.addEventListener('cancel',()=>es.close());}catch(e){}
  async function flush(){if(busy||!pending)return;busy=true;const body=JSON.stringify(pending);pending=null;try{await fetch(path+'/'+me+'.json',{method:'PUT',body});}catch(e){}busy=false;}
  addEventListener('pagehide',()=>{try{fetch(path+'/'+me+'.json',{method:'DELETE',keepalive:true});}catch(e){}});
  return{fb:true,me,
    presence(obj){pending=Object.assign({},obj,{t:Date.now(),nm:myName()});if(now()-lastPut>=200){lastPut=now();flush();}return Promise.resolve();},
    peers(){const out=[],tn=now(),dn=Date.now();for(const id in tree){if(id===me)continue;const pr=tree[id];if(!pr||typeof pr!=='object')continue;const age=dn-(+pr.t||0);
      if(age>600000&&!swept[id]){swept[id]=1;fetch(path+'/'+id+'.json',{method:'DELETE'}).catch(()=>{});}
      if(tn-(seenAt[id]||0)>8000||Math.abs(age)>300000)continue;out.push({peer:id,presence:pr,isMe:false,sameTab:false});}return out;},
    onPeers(){return()=>{};}};}
function myName(){try{const n=clean(localStorage.getItem('sf-name')).slice(0,20);if(n)return n;}catch(e){}return 'Zauberer-'+String(Math.floor(myHue*9000)+1000);}

/* Text-Sprites für Namen und Sprechblasen */
function textTex(txt,w,h,font,fg,bg){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');
  if(bg){g.fillStyle=bg;g.strokeStyle='#ffc83d';g.lineWidth=4;g.beginPath();g.moveTo(10,2);g.lineTo(w-10,2);g.quadraticCurveTo(w-2,2,w-2,10);g.lineTo(w-2,h-14);g.quadraticCurveTo(w-2,h-22,w-10,h-22);g.lineTo(w/2+10,h-22);g.lineTo(w/2,h-4);g.lineTo(w/2-10,h-22);g.lineTo(10,h-22);g.quadraticCurveTo(2,h-22,2,h-30);g.lineTo(2,10);g.quadraticCurveTo(2,2,10,2);g.fill();g.stroke();}
  g.font=font;g.textAlign='center';g.textBaseline='middle';g.lineWidth=5;g.strokeStyle='#000';const lines=[];let cur='';for(const wd of txt.split(' ')){if(g.measureText(cur+' '+wd).width>w-24&&cur){lines.push(cur);cur=wd;}else cur=cur?cur+' '+wd:wd;}lines.push(cur);
  const lh=parseInt(font.match(/(\d+)px/)[1])*1.15,y0=(bg?(h-22)/2:h/2)-(lines.length-1)*lh/2;lines.slice(0,3).forEach((l,i)=>{if(!bg)g.strokeText(l,w/2,y0+i*lh);g.fillStyle=fg;g.fillText(l,w/2,y0+i*lh);});
  const t=new THREE.CanvasTexture(c);t.minFilter=THREE.LinearFilter;return t;}
function setSpriteTex(s,t){if(s.material.map)s.material.map.dispose();s.material.map=t;s.material.needsUpdate=true;}
function newSprite(y,sx,sy){const s=new THREE.Sprite(new THREE.SpriteMaterial({transparent:true,depthTest:false,fog:false}));s.position.y=y;s.scale.set(sx,sy,1);s.renderOrder=5;return s;}
const myBubble=newSprite(5.4,7,2.2);myBubble.visible=false;hero.add(myBubble);let myBubT=0;
function heroMesh(hue){const g=new THREE.Group();const robe=lam({map:T.robe(1),color:new THREE.Color().setHSL(hue,.55,.72)});const refs={robe,orb:glow(new THREE.Color().setHSL(hue,.9,.65).getHex(),1.3)};rebuildBody(g,refs,'magier');g.userData.refs=refs;scene.add(g);return g;}
function newRemote(p,pr){const hue=isFinite(+pr.h)?+pr.h:.5;const g=heroMesh(hue);const tag=newSprite(4.4,5,1.25);g.add(tag);const bub=newSprite(5.6,7,2.2);bub.visible=false;g.add(bub);
  const cl=isCls(pr.cl)?pr.cl:'magier',sk=Math.max(0,Math.min(3,pr.sk|0));dressHero(g,g.userData.refs,cl,sk);
  const r={g,tag,bub,hue,cl,sk,tp:new THREE.Vector3(pr.p[0],pr.p[1],pr.p[2]),rot:pr.p[3],name:'Zauberer',lv:1,rg:'',sayT:pr.say&&pr.say.t,shN:pr.sh&&pr.sh.n,emT:pr.em&&pr.em.t,em:null,bubT:0,guest:p.guest};
  g.position.copy(r.tp);{const nm=clean(pr.nm).slice(0,20);if(nm)r.name=nm;}setTag(r);
  const done=()=>{setTag(r);addChat(null,`${r.name} betritt die Welt als ${CLS[r.cl].n}`);};
  if(p.by&&userCap&&userCap.profiles){userCap.profiles([p.by]).then(ps=>{const n=ps&&ps[p.by]&&ps[p.by].name;if(n){r.prof=clean(n).slice(0,24);if(!clean(pr.nm))r.name=r.prof||'Zauberer';}done();}).catch(done);}else done();return r;}
function setTag(r){setSpriteTex(r.tag,textTex(`${(CLS[r.cl]||CLS.magier).ic} ${r.name} · St. ${r.lv}`+(r.hp!==undefined?` · ♥${r.hp}`:''),320,80,'bold 30px Georgia','#'+new THREE.Color().setHSL(r.hue,.8,.75).getHexString()));r.tagLv=r.lv;}
function setBubble(spr,msg){setSpriteTex(spr,textTex(msg,420,132,'bold 26px Georgia','#1a0a2a','rgba(255,248,230,.95)'));spr.visible=true;}

/* Chat */
function addChat(who,msg,hue){const d=document.createElement('div');if(who){const b=document.createElement('b');b.textContent=who+': ';b.style.color=hue!==undefined?'#'+new THREE.Color().setHSL(hue,.8,.72).getHexString():'#ffc83d';d.appendChild(b);}
  else d.className='sys';d.appendChild(document.createTextNode(msg));const L=$('chatLog');L.appendChild(d);while(L.children.length>7)L.firstChild.remove();setTimeout(()=>d.classList.add('old'),14000);}
function openChat(){if(state!=='play')return;state='chat';$('chatF').hidden=false;$('chatI').value='';$('prompt').hidden=true;setTimeout(()=>$('chatI').focus(),0);}
function closeChat(){$('chatF').hidden=true;$('chatI').blur();if(state==='chat')state='play';try{cv.focus({preventScroll:true});}catch(e){}}
$('chatF').addEventListener('submit',e=>{e.preventDefault();const m=clean($('chatI').value);if(m){sayMsg={m,t:Date.now()};addChat('Du',m,myHue);setBubble(myBubble,m);myBubT=time+7;if(!room)addChat(null,'Niemand hört dich. Du spielst gerade allein.');}closeChat();});
$('chatI').addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();closeChat();}});
$('chatI').addEventListener('keyup',e=>e.stopPropagation());

/* Gesten */
const EMN=['','winkt','tanzt','verbeugt sich','jubelt','macht den Caramell-Tanz','macht UwU'],EMDUR=[0,2.6,2.6,2.6,2.6,8,3];
let tuneTok=0;
function danceTune(){const tok=++tuneTok,N=[659,784,880,784,659,587,659,523,587,659,784,659,587,523,494,523],bt=60/165;let i=0;
  const step=()=>{if(tok!==tuneTok||!localEm||localEm.k!==5||i>=N.length*1.4)return;beep(N[i%N.length],.12,i%2?'square':'triangle',.035);if(i%2===0)beep(110,.06,'sine',.05);i++;setTimeout(step,bt*1000);};step();}
function earHands(g,show){let e=g.userData.ears;if(!e){if(!show)return null;e=new THREE.Group();const m=M('skin',()=>lam({color:0xffc8a0}));for(const s of[-1,1]){const h=P(G.sph,m,e,s*.42,3.05,.18,.16,.2,.12);h.userData.s=s;}g.add(e);g.userData.ears=e;}e.visible=show;return e;}
function doEmote(k){if(state!=='play')return;emote={k,t:Date.now()};localEm={k,s:time};feed(`Du ${['','winkst','tanzt','verbeugst dich','jubelst','machst den Caramell-Tanz','machst UwU'][k]}`,'#7dffea');
  if(k===4){burst(hero.position.clone().setY(hero.position.y+3),0xffd040);beep(880,.15,'triangle');}
  if(k===5)danceTune();
  if(k===6){setBubble(myBubble,'UwU ♡');myBubT=time+3;uwuFx(hero);beep(1320,.08,'sine',.05);setTimeout(()=>beep(1760,.12,'sine',.05),110);}}
function uwuFx(g){for(let i=0;i<3;i++)setTimeout(()=>burst(g.position.clone().add(new THREE.Vector3(R(-.6,.6),3+R(0,.8),R(-.6,.6))),i%2?0xff7ab0:0xffb0e0),i*180);}
function animEmote(g,em,t){const a=time-em.s,k=em.k,B=g.userData.body;if(a>(EMDUR[k]||2.6)){earHands(g,false);return false;}
  if(k===1){if(B){B.armL.rotation.set(0,0,-2.55+Math.sin(a*12)*.3);B.foreL.rotation.set(0,0,-.3);}else g.rotation.z=Math.sin(a*12)*.18;}
  else if(k===2){g.rotation.y+=a*9;g.position.y+=Math.abs(Math.sin(a*9))*.6;if(B){B.armL.rotation.set(0,0,-1.4);B.armR.rotation.set(-.45,0,1.4);}}
  else if(k===3){g.rotation.x=Math.min(.6,a*3)*(a<2?1:Math.max(0,(2.6-a)/.6));if(B){B.armL.rotation.set(.3,0,-.1);}}
  else if(k===4){g.position.y+=Math.abs(Math.sin(a*7))*1.3;if(B){const w=Math.sin(a*14)*.15;B.armL.rotation.set(0,0,-2.8+w);B.foreL.rotation.set(0,0,0);B.armR.rotation.set(0,0,2.8-w);B.foreR.rotation.set(0,0,0);B.grip.rotation.set(0,0,0);}}
  else if(k===5){/* Caramell-Tanz: Hände als Ohren über dem Kopf, Hüfte im Takt hin und her */const b=a*165/60*PI,s=Math.sin(b);g.rotation.z=s*.22;g.rotation.y+=s*.45;g.position.y+=Math.abs(Math.cos(b))*.32;
    if(B){const w=Math.sin(b*2)*.12;B.armL.rotation.set(0,0,-2.55+w);B.foreL.rotation.set(0,0,-1.05);B.armR.rotation.set(0,0,2.55-w);B.foreR.rotation.set(0,0,1.05);B.grip.rotation.set(0,0,0);B.legL.rotation.x=Math.max(0,s)*.5;B.legR.rotation.x=Math.max(0,-s)*.5;}
    else{const e=earHands(g,true);for(const h of e.children)h.position.y=3.05+Math.max(0,Math.sin(b*2+(h.userData.s>0?0:PI)))*.18;}}
  else if(k===6){const env=Math.min(1,a*4)*Math.min(1,(3-a)*2);g.rotation.z=.28*env;g.position.y+=Math.abs(Math.sin(a*10))*.25*env;
    if(B){B.armL.rotation.set(-1.1*env,0,-.35*env);B.foreL.rotation.set(-1.5*env,0,0);}}
  return true;}
addEventListener('keydown',e=>{if(state!=='play'||e.repeat)return;if(e.code==='Enter'||e.code==='KeyT'){e.preventDefault();openChat();}else{const m=/^Digit([1-6])$/.exec(e.code);if(m)doEmote(+m[1]);}});

/* Spielerliste */
function updOnline(){const n=remotes.size+1;$('onlineN').textContent=room?(n>1?`${n} online`:'Nur du online'):'Einzelspieler';$('online').classList.toggle('live',!!room&&n>1);}
function openPlayers(){if(state!=='play')return;state='menu';const L=$('plL');L.textContent='';
  const row=(name,info,btn)=>{const d=document.createElement('div');d.className='shop';const a=document.createElement('div');const b=document.createElement('b');b.textContent=name;const p=document.createElement('p');p.textContent=info;a.append(b,p);d.appendChild(a);if(btn)d.appendChild(btn);L.appendChild(d);};
  row('Du'+((customName()||(room&&room.fb))?' ('+myName()+')':''),`${CL().ic} ${CL().n} · Stufe ${player.lv} · ${curReg||'Unterwegs'}`);
  {const f=document.createElement('form');f.className='shop';const i=document.createElement('input');i.maxLength=20;i.placeholder='Dein Name (für alle sichtbar)';i.value=customName();i.style.cssText='flex:1;font:16px var(--body);padding:6px 8px;border-radius:3px;border:1px solid var(--gold);background:#120828;color:var(--paper)';
    i.addEventListener('keydown',e=>e.stopPropagation());i.addEventListener('keyup',e=>e.stopPropagation());const b=document.createElement('button');b.className='btn';b.textContent='Name speichern';
    f.append(i,b);f.onsubmit=e=>{e.preventDefault();const n=setCustomName(i.value);toast(n?`Du heißt jetzt ${n}`:'Name zurückgesetzt');openPlayers.re();};L.appendChild(f);}
  {const vb=document.createElement('button');vb.className='btn';vb.style.margin='6px 0';vb.textContent=isNightNow()?'☀️ Abstimmung starten: Tag machen':'🌙 Abstimmung starten: Nacht machen';vb.onclick=()=>{$('plP').hidden=true;state='play';startVote();};L.appendChild(vb);}
  if(!room){const p=document.createElement('p');p.textContent=window.claude?'Mehrspieler ist hier nicht verbunden. Öffne das Spiel auf claude.ai, angemeldet, damit andere dich sehen.':'Mehrspieler ist in dieser Datei nicht eingerichtet (keine Firebase-Adresse). Du spielst allein.';L.appendChild(p);}
  else if(!remotes.size){const p=document.createElement('p');p.textContent='Noch niemand sonst hier. Teile den Link über das Teilen-Menü, dann seht ihr euch in der Welt.';L.appendChild(p);}
  for(const r of remotes.values()){const d=Math.round(Math.hypot(r.tp.x-player.pos.x,r.tp.z-player.pos.z));const b=document.createElement('button');b.className='btn';b.textContent='Hinreisen';
    b.onclick=()=>travelTo(r);
    row(r.name+(r.prof&&r.prof!==r.name?' ('+r.prof+')':'')+(r.guest?' (Gast)':''),`${CLS[r.cl].ic} ${CLS[r.cl].n} · Stufe ${r.lv} ·${r.rg||'Unterwegs'} · ${d} m entfernt`,b);}
  $('plP').hidden=false;}
openPlayers.re=()=>{state='play';openPlayers();};
function travelTo(r){if(!r)return;if(activeBoss){toast('Nicht mitten im Bosskampf');return;}const a=R(0,TAU);let x=r.tp.x+Math.sin(a)*3,z=r.tp.z+Math.cos(a)*3;if(!isFinite(H(x,z))){x=r.tp.x;z=r.tp.z;}if(!isFinite(H(x,z)))return;
  player.pos.set(x,H(x,z),z);constrain(player.pos);player.vy=0;flash('#b070ff',.7);beep(700,.3,'sine');$('plP').hidden=true;if(mapOpen)closeMap();state='play';toast(`Zu ${r.name} gereist`);}
$('online').onclick=()=>openPlayers();$('plX').onclick=()=>{$('plP').hidden=true;state='play';};
function groupBonus(){for(const r of remotes.values())if(Math.hypot(r.tp.x-player.pos.x,r.tp.z-player.pos.z)<35)return 1.25;return 1;}
let bhN=0,lastBH=null,healMsg=null,healCd=0;
function mpBossHit(e,d){bhN++;lastBH={n:bhN,b:e===WORLD.sch?'sch':'zor',d:d||player.dmg};}
function coopDamage(e,d,from){if(e.hp<=0||e.shield)return false;e.hp-=d;e.pop=.18;const c=e.g.position;burst(c.clone().setY(c.y+e.hitY),0x7dffea);
  if(e.hp<=0){if(!e.keep)world.remove(e.g);beep(600,.25,'triangle',.06);rollLoot(e,c.clone());
    if(e.type!=='static'&&!e.noXp){addXp(e.xp||XPT[e.type]||5);F.kills++;if(F.bo===1)F.boN++;if(e.type==='bat'&&F.bat===1)F.batN++;if(from)feed(`Zusammen mit ${from} besiegt`,'#7dffea');}
    if(e===activeBoss){activeBoss=null;$('boss').hidden=true;}e.onDie&&e.onDie(e);}updHUD();return true;}
function castHeal(){if(state!=='play')return;if(time<healCd){toast(`Heilzauber lädt noch (${Math.ceil(healCd-time)} s)`);return;}healCd=time+(CL().heal||20)*(tal("wald")?.5:1);healMsg={t:Date.now()};
  burst(hero.position.clone().setY(hero.position.y+2),0x5aff8a);beep(990,.3,'sine',.06);const n=[...remotes.values()].filter(r=>Math.hypot(r.tp.x-player.pos.x,r.tp.z-player.pos.z)<14).length;
  feed(n?`Heilzauber auf ${n} Freund${n>1?'e':''}`:'Heilzauber verpufft. Niemand in der Nähe.','#5aff8a');}
addEventListener('keydown',e=>{if(state==='play'&&!e.repeat&&e.code==='KeyG')castHeal();});
function mpShot(pos,dir){shotN++;const d=dir.clone().normalize();lastShot={n:shotN,d:[+d.x.toFixed(3),+d.y.toFixed(3),+d.z.toFixed(3)]};}

/* Tag & Nacht, Regen: aus der Uhrzeit berechnet, damit alle dasselbe Wetter sehen */
const DAYLEN=720;let rainPts=null,rainAmt=0;const _dusk=new THREE.Color('#ff7a3a'),_night=new THREE.Color('#0a0820');
function dayNight(dt){voteT-=dt;if(voteT<0){voteT=.25;voteTick();}const ph=((((Date.now()/1000+dnOfs())%DAYLEN)+DAYLEN)%DAYLEN)/DAYLEN,sunH=Math.sin(ph*TAU);const night=smooth(.15,-.25,sunH),dusk=smooth(.4,0,Math.abs(sunH))*(1-night*.6);
  const s=Date.now()/1000;rainAmt+=((Math.max(0,Math.sin(s/131)*Math.sin(s/71+1)*1.6-.35))-rainAmt)*Math.min(1,dt*.5);const rain=Math.min(1,rainAmt);
  if(skyU){skyU.a.value.lerp(_night,.85*night);skyU.b.value.lerp(_dusk,.3*dusk).lerp(_night,.8*night);skyU.c.value.lerp(_dusk,.55*dusk).lerp(_night,.7*night);
    const gr=.35*rain;skyU.a.value.multiplyScalar(1-gr);skyU.b.value.multiplyScalar(1-gr);skyU.c.value.multiplyScalar(1-gr*.8);skyU.st.value=Math.max(skyU.st.value,night*(1-rain));skyU.sp.value*=1-.5*rain;}
  scene.fog.color.lerp(_dusk,.25*dusk).lerp(_night,.75*night).multiplyScalar(1-.3*rain);scene.fog.far*=1-.4*rain;scene.fog.near*=1-.5*rain;
  if(hemi)hemi.color.multiplyScalar(1-.62*night-.25*rain);if(WORLD.dir){WORLD.dir.intensity=.85*(1-night)*(1-.5*rain)+.06;WORLD.dir.color.setRGB(1,1,1).lerp(_dusk,.6*dusk);}
  if(WORLD.cloudMat)WORLD.cloudMat.color.multiplyScalar(1-.5*night-.3*rain);if(rain>.6)cur.storm=Math.max(cur.storm,.6);
  if(!rainPts){const n=2200,pos=new Float32Array(n*3);for(let i=0;i<n;i++){pos[i*3]=R(-45,45);pos[i*3+1]=R(0,35);pos[i*3+2]=R(-45,45);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));
    rainPts=new THREE.Points(g,new THREE.PointsMaterial({color:0xb0d0ff,size:.3,transparent:true,opacity:0,depthWrite:false}));rainPts.frustumCulled=false;scene.add(rainPts);}
  rainPts.visible=rain>.04&&state!=='title'&&!inInt();if(rainPts.visible){rainPts.position.set(player.pos.x,player.pos.y-5,player.pos.z);rainPts.material.opacity=.7*rain;const a=rainPts.geometry.attributes.position;for(let i=0;i<a.count;i++){let y=a.array[i*3+1]-dt*38;if(y<0)y+=35;a.array[i*3+1]=y;}a.needsUpdate=true;}
  const hh=(6+ph*24)%24,hs=String(Math.floor(hh)).padStart(2,'0')+':'+String(Math.floor((hh%1)*60)).padStart(2,'0');$('clock').textContent=(night>.5?'Nacht ':'Tag ')+hs+(rain>.3?' · Regen':'');}

/* Mehrspieler-Takt */
function mpTick(dt){
  if(localEm&&!animEmote(hero,localEm))localEm=null;if(!localEm){hero.rotation.x=0;hero.rotation.z=0;}
  if(myBubble.visible&&time>myBubT)myBubble.visible=false;
  for(let i=remoteBolts.length-1;i>=0;i--){const b=remoteBolts[i];b.m.position.addScaledVector(b.v,dt);b.life-=dt;const bp=b.m.position;
    if(state==='play')for(const e of enemies){if(e.hp<=0||e.type==='boss')continue;const c=e.g.position;if(Math.abs(c.x-bp.x)>e.r+1||Math.abs(c.z-bp.z)>e.r+1)continue;
      if(Math.hypot(c.x-bp.x,c.y+e.hitY-bp.y,c.z-bp.z)<e.r+.5){if(e.shield)burst(bp.clone(),0xffd040);else coopDamage(e,b.dm,b.from);b.life=0;break;}}
    const gy=H(bp.x,bp.z);if(isFinite(gy)&&bp.y<gy)b.life=0;if(b.life<=0){scene.remove(b.m);remoteBolts.splice(i,1);}}
  if(!room)return;
  if(state!=='title'){mpT-=dt;if(mpT<0){mpT=.1;const p=player.pos;room.presence({p:[+p.x.toFixed(2),+p.y.toFixed(2),+p.z.toFixed(2),+player.rot.toFixed(2)],h:+myHue.toFixed(3),cl:player.cls,sk:skinIdx(),nm:customName(),dn:DN.s?DN:undefined,vote:okVote(myVote)?myVote:undefined,bal:myBal||undefined,lv:player.lv,hp:player.hp,dm:player.dmg,rg:curReg,em:emote,say:sayMsg,sh:lastShot,bh:lastBH,heal:healMsg,eq:typeof myLook==='function'?myLook():undefined}).catch(()=>{});}}
  const seenP=new Set();
  for(const p of room.peers()){if(p.isMe&&p.sameTab)continue;const pr=p.presence||{};const q=pr.p;if(!Array.isArray(q)||q.length<4||!q.every(Number.isFinite))continue;seenP.add(p.peer);
    let r=remotes.get(p.peer);if(!r){r=newRemote(p,pr);remotes.set(p.peer,r);updOnline();}
    r.tp.set(q[0],q[1],q[2]);r.rot=q[3];r.lv=Math.max(1,Math.min(99,pr.lv|0));r.rg=clean(pr.rg).slice(0,40);if(r.lv!==r.tagLv)setTag(r);
    r.pr=pr;{const nm=clean(pr.nm).slice(0,20)||(room.fb?"":r.prof||"");if(nm&&nm!==r.name){r.name=nm;setTag(r);}}
    const cl=isCls(pr.cl)?pr.cl:'magier',sk=Math.max(0,Math.min(3,pr.sk|0));if(cl!==r.cl||sk!==r.sk){const chg=cl!==r.cl;r.cl=cl;r.sk=sk;dressHero(r.g,r.g.userData.refs,cl,sk);setTag(r);if(chg)addChat(null,`${r.name} ist jetzt ${CLS[cl].n}`);}
    if(pr.say&&pr.say.t!==r.sayT){r.sayT=pr.say.t;const m=clean(pr.say.m);if(m){addChat(r.name,m,r.hue);setBubble(r.bub,m);r.bubT=time+7;}}
    if(pr.sh&&pr.sh.n!==r.shN){r.shN=pr.sh.n;const d=pr.sh.d;if(Array.isArray(d)&&d.length===3&&d.every(Number.isFinite)&&Math.hypot(r.tp.x-player.pos.x,r.tp.z-player.pos.z)<120){
      const m=new THREE.Group();m.position.copy(r.g.position);m.position.y+=1.8;m.add(glow(CLS[r.cl].orb,2));scene.add(m);remoteBolts.push({m,v:new THREE.Vector3(d[0],d[1],d[2]).normalize().multiplyScalar(34),life:1.2,dm:Math.max(1,Math.min(6,pr.dm|0)),from:r.name});}}
    if(pr.bh&&pr.bh.n!==r.bhN){const first=r.bhN===undefined;r.bhN=pr.bh.n;const b=pr.bh.b==='sch'?WORLD.sch:pr.bh.b==='zor'?WORLD.zor:null;
      if(!first&&b&&b===activeBoss&&b.hp>0&&state==='play'){coopDamage(b,Math.max(1,Math.min(30,pr.bh.d|0)),r.name);}}
    if(pr.heal&&pr.heal.t!==r.healT){const first=r.healT===undefined;r.healT=pr.heal.t;if(!first){burst(r.g.position.clone().setY(r.g.position.y+2),0x5aff8a);
      if(Math.hypot(r.tp.x-player.pos.x,r.tp.z-player.pos.z)<14&&state==='play'&&player.hp<player.maxHp){player.hp=Math.min(player.maxHp,player.hp+2);flash('#5aff8a',.3);feed(`${r.name} heilt dich`,'#5aff8a');updHUD();}}}
    const hp=Math.max(0,Math.min(20,pr.hp|0));if(hp!==r.hp){r.hp=hp;setTag(r);}
    if(pr.em&&pr.em.t!==r.emT){r.emT=pr.em.t;const k=pr.em.k|0;if(k>=1&&k<=6){r.em={k,s:time};if(k===6){setBubble(r.bub,"UwU ♡");r.bubT=time+3;uwuFx(r.g);}if(Math.hypot(r.tp.x-player.pos.x,r.tp.z-player.pos.z)<40)feed(`${r.name} ${EMN[k]}`,'#7dffea');}}}
  for(const[k,r]of remotes)if(!seenP.has(k)){scene.remove(r.g);remotes.delete(k);addChat(null,`${r.name} hat die Welt verlassen`);updOnline();}
  for(const r of remotes.values()){const ox=r.g.position.x,oz=r.g.position.z;r.g.position.lerp(r.tp,Math.min(1,dt*10));animBody(r.g,Math.hypot(r.g.position.x-ox,r.g.position.z-oz)/Math.max(dt,1e-3),dt);let d=r.rot-r.g.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));r.g.rotation.y+=d*Math.min(1,dt*10);
    r.g.rotation.x=r.g.rotation.z=0;if(r.em&&!animEmote(r.g,r.em))r.em=null;if(r.bub.visible&&time>r.bubT)r.bub.visible=false;r.g.visible=Math.hypot(r.tp.x-player.pos.x,r.tp.z-player.pos.z)<260;}
  onlineTxtT-=dt;if(onlineTxtT<0){onlineTxtT=1;updOnline();}}
if(touchMode){let ek=0;$('bEmote').addEventListener('contextmenu',e=>{e.preventDefault();castHeal();});$('bChat').addEventListener('pointerdown',e=>{e.stopPropagation();openChat();});$('bEmote').addEventListener('pointerdown',e=>{e.stopPropagation();ek=ek%6+1;doEmote(ek);});}

