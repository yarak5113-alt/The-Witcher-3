/* Der Fluch der Sonnenfratze — 35-kosmos.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===================== KAPITEL 7: DER STERNENFRESSER, VERBESSERT · KOSMISCHE RÜSTUNG =====================
   Kapitel 7 kommt jetzt nach dem Titanen. Deshalb skalieren Nimmersatt und die Rissbewahrer mit dem Spieler (wie Titan und Aschwend),
   und im Himmelsschlund kostet jeder Treffer einen Anteil der Herzen.
   Nimmersatt bekommt eine letzte Phase „Schwarzes Loch“: Er saugt den Spieler an, und Sternensplitter kreisen immer enger um ihn.
   Sternenkerne: jeder Rissbewahrer (einmal) und jeder Sieg über Nimmersatt. Vega schmiedet daraus in der Sternwarte der Akademie
   an der Kosmischen Esse die Sternenwirker-Rüstung (Seltenheit Kosmisch). Dafür muss man das Sternbild zusammendrehen: drei Sternringe so
   drehen, dass ihre Sterne genau auf den Linien des Sternbilds liegen.
   Setbonus: je Teil +6 % Schaden, mit allen vier ruft jeder kritische Treffer eine Sternschnuppe, die alles in der Nähe trifft. */
{const _ff=freshFlags;freshFlags=function(){return Object.assign(_ff(),{skKern:0,skRiss:0,skEl:{}});};F=freshFlags();}
Object.assign(NPC_MDL,{vega_in:'npc_gelehrt'});
/* ---------- Skalierung ---------- */
const KO={scaled:new WeakSet(),bh:null};
function koScale(e,mul){if(KO.scaled.has(e))return;KO.scaled.add(e);const pd=Math.max(1,totalDmg()*dmgMul()),m=Math.max(e.max,Math.round(pd*mul));e.hp=Math.round(e.hp/e.max*m);e.max=m;}
const RISS_N=RISSE.map(r=>r.n);
function koTick(dt){if(activeBoss&&activeBoss.hp>0){if(activeBoss.kind==='nimm')koScale(activeBoss,340);else if(RISS_N.includes(activeBoss.name))koScale(activeBoss,70);}
  if(SK.on)koBlackHole(dt);}
/* Treffer im Himmelsschlund kosten einen festen, gedeckelten Anteil der Herzen (höchstens 12 %), nie mehr den rohen Wert: kein Wegklatschen mehr */
{const _h=hurt;hurt=function(n){if(SK.on&&state==='play')n=Math.max(1,Math.ceil(player.maxHp*Math.min(.12,n*.035)))/(1+player.lv*.035);/* 16-kampf rechnet die Stufe wieder drauf: am Ende bleibt genau der Anteil */_h(n);};}
/* ---------- Schwarzes Loch (Nimmersatt, letztes Drittel) ---------- */
function koBlackHole(dt){const e=SK.list&&SK.list.find(x=>x.kind==='nimm'&&x.hp>0);if(!e||e.hp>e.max*.5){if(KO.bh)koBhEnd();return;}
  if(!KO.bh){KO.cd=(KO.cd===undefined?4:KO.cd)-dt;if(KO.cd>0)return;KO.cd=9;const g=new THREE.Group();scene.add(g);const core=P(G.sph,basic(0x000000),g,0,0,0,1);const halo=glow(0x9a6aff,10);g.add(halo);
    const sh=[];for(let k=0;k<10;k++){const s=new THREE.Group();s.add(glow(k%2?0xfff0b0:0x9ad8ff,2.2));P(G.oct,basic(0xffffff),s,0,0,0,.35);g.add(s);sh.push({s,a:k/10*TAU,hit:0});}
    KO.bh={t:0,g,core,halo,sh,e};toast('Nimmersatt wird zum Schwarzen Loch! Der Sog wird immer stärker. Lauf dagegen an, nicht in die Mitte!');sfx('roar');CB.shake=Math.max(CB.shake,.8);flash('#2a0a4a',.5);}
  const B=KO.bh,p=e.g.position,pp=player.pos;B.t+=dt;const k=Math.min(1,B.t/1.2);B.g.position.set(p.x,5,p.z);B.core.scale.setScalar(.5+k*2.5+Math.sin(time*20)*.1);B.halo.scale.setScalar(10+k*14);
  const dx=p.x-pp.x,dz=p.z-pp.z,l=Math.hypot(dx,dz);if(l>3&&pp.y<4){const s=Math.min(10.5,6+B.t*.9)*dt/l;pp.x+=dx*s;pp.z+=dz*s;constrain(pp);}B.ch=(B.ch||0)-dt;if(l<4.5&&B.ch<=0&&state==="play"){B.ch=.6;hurt(3);burst(pp.clone().setY(1.5),0x9a6aff);}
  const r=Math.max(5,18-B.t*2.4);for(const o of B.sh){o.a+=dt*(1.6+B.t*.25);o.s.position.set(Math.sin(o.a)*r,-4+Math.sin(o.a*3)*.6,Math.cos(o.a)*r);
    const wx=p.x+o.s.position.x,wz=p.z+o.s.position.z;o.hit-=dt;if(o.hit<=0&&Math.hypot(wx-pp.x,wz-pp.z)<1.6&&pp.y<3){o.hit=1;hurt(3);}}
  if(Math.random()<dt*20)burst(new THREE.Vector3(p.x+R(-12,12),R(1,8),p.z+R(-12,12)),0x9a6aff);
  if(B.t>7)koBhEnd();}
function koBhEnd(){if(!KO.bh)return;scene.remove(KO.bh.g);KO.bh=null;CB.shake=Math.max(CB.shake,.4);}
/* ---------- Sternenkerne ---------- */
{const _k=killE;killE=function(e){_k(e);const i=RISS_N.indexOf(e.name);
  if(i>=0&&!(F.skRiss&(1<<i))){F.skRiss|=1<<i;koCore(e.g.position);}
  else if(e.kind==='nimm'&&(F.skKern|0)+Object.keys(F.skEl).length<4)koCore(e.g.position);};}
function koCore(c){const g=new THREE.Group();g.position.set(c.x+R(-2,2),(H(c.x,c.z)||0)+1.4,c.z+R(-2,2));world.add(g);P(G.oct,basic(0x9af0ff),g,0,0,0,.45);g.add(glow(0x5af0ff,5));pickups.push({g,kind:'sternenkern'});}
PICK.sternenkern=()=>{F.skKern=(F.skKern|0)+1;flash('#5af0ff',.4);sfx('chime');if(typeof agBanner==='function')agBanner('STERNENKERN','Vega kann ihn in der Sternwarte schmieden.','#9af0ff',3);save();updHUD();};
/* ---------- Die Sternwarte in der Sternenakademie ---------- */
const STARTEX=()=>tex('koStars',256,256,g=>{g.fillStyle='#070a24';g.fillRect(0,0,256,256);for(let k=0;k<420;k++){const v=150+Math.random()*105|0;g.fillStyle=`rgb(${v},${v},${Math.min(255,v+30)})`;const s=Math.random()<.08?2:1;g.fillRect(Math.random()*256,Math.random()*256,s,s);}
  g.strokeStyle='rgba(140,190,255,.35)';g.lineWidth=1;for(let c=0;c<6;c++){g.beginPath();let x=Math.random()*256,y=Math.random()*256;g.moveTo(x,y);for(let k=0;k<4;k++){x+=R(-40,40);y+=R(-40,40);g.lineTo(x,y);}g.stroke();}});
irRoom({id:'sternwarte',name:'Sternwarte der Akademie',w:18,d:18,h:12,fog:'#0a0a24',wall:STARTEX,floor:IRT.stone,
  deco:(R_,g)=>{irCarpet(g,0,4,2.2,8,0x1a2a6a);
    /* Kosmische Esse: Armillarsphäre über einem Sockel */
    const es=new THREE.Group();es.position.set(0,0,-2);g.add(es);const st=M('irStoneB',()=>lam({map:irTex(IRT.stone(),2,2)}));P(G.cyl,st,es,0,.6,0,1.6,1.2,1.6);
    const rings=[];for(let k=0;k<3;k++){const r=P(G.torus,M('koRing'+k,()=>lam({color:[0xd8b040,0x9ad8ff,0xc070ff][k],emissive:[0x3a2a00,0x0a2a4a,0x2a0a3a][k]})),es,0,3,0,1.4+k*.35,1.4+k*.35,1.2);rings.push(r);}
    const core=glow(0x9af0ff,3.5);core.position.y=3;es.add(core);R_.esse={rings,core};irCol(R_,0,-2,2);
    /* großes Fernrohr */
    const tg=new THREE.Group();tg.position.set(5.5,0,-5.5);tg.rotation.y=-.7;g.add(tg);P(G.cyl,M('koBrass',()=>lam({color:0xb08a3a,emissive:0x1a1000})),tg,0,1.5,0,.3,3,.3);
    const tube=P(G.cyl,M('koTube',()=>lam({color:0x2a3a6a})),tg,0,4,1.5,.6,6,.6);tube.rotation.x=-.9;irCol(R_,5.5,-5.5,1.5);
    irShelf(R_,g,-8.4,1,PI/2);irShelf(R_,g,-8.4,-4,PI/2);irChandelier(g,0,9,3,0x9ad8ff);
    irNpc(R_,'vega_in','Astronomin Vega',-2.6,-.5,.6,()=>talkVegaIn(),220);
    inter.push({x:R_.x,z:R_.z-.2,r:2.6,label:'An die Kosmische Esse treten',fn:()=>koEsse()});},
  tick:(R_,dt)=>{const E=R_.esse;if(!E)return;E.rings.forEach((r,k)=>{r.rotation.x+=dt*(.3+k*.2);r.rotation.y+=dt*(.2+k*.15);});E.core.scale.setScalar(3.5+Math.sin(time*3)*.4);}});
irDoor('sternwarte','Sternwarte betreten',()=>irDoorAt(140,-140,Math.atan2(-140,140),1,11.8),()=>irDoorAt(140,-140,Math.atan2(-140,140),1,13.6));
const KO_SET={robe:'Mantel der Sternenwirker',hut:'Krone der Sternenwirker',stab:'Stab der Sternenwirker',amu:'Herz der Sternenwirker'};
const KO_ST={robe:{def:44,hp:21,regen:60,krit:8},hut:{hp:15,def:12,krit:12,mp:18},stab:{dmg:80,krit:20,hp:8,regen:40},amu:{mp:38,regen:75,dmg:10,gold:30}};
function kosmItem(slot){const it=makeItem(13,6,slot);it.st=Object.assign({},KO_ST[slot]);it.name=KO_SET[slot];it.set='stern';it.lvl=13;it.val=45000;it.id=RPG.uid++;return it;}
function talkVegaIn(){const n=N4.ve;
  if((F.c4|0)<5){dialog(say(n,'Hier oben zähle ich die Sterne. Gerade werden es weniger. Ich zähle trotzdem weiter, aus Trotz.'));return;}
  const left=Object.keys(KO_SET).filter(s=>!F.skEl[s]);
  if(!F.skVi){F.skVi=1;dialog([[n,'Fennick! Siehst du die Esse? Die Kosmische Esse. Sie hat seit der Gründung der Akademie nicht mehr gebrannt, weil niemand Sternenkerne hatte.'],
      [n,'Aus einem Sternenkern kann man etwas schmieden, das es sonst nur am Himmel gibt. Aber die Esse ist eigen: Sie schmiedet nur, wenn man ihr das richtige Sternbild zeigt.'],
      [n,'Die Rissbewahrer tragen Sternenkerne, und in Nimmersatt steckt bei jedem Kampf ein neuer. Bring sie her.']],()=>save());return;}
  dialog(say(n,!left.length?'Vier Teile. Ein ganzer Sternenwirker. In den Büchern steht, der letzte hat einen Kometen zur Seite geschubst.':F.skKern?`Du hast ${F.skKern} Sternenkern${F.skKern>1?'e':''}! Tritt an die Esse.`:'Ohne Sternenkern bleibt die Esse kalt. Rissbewahrer, Nimmersatt, du weißt schon.'));}
function koEsse(){if((F.c4|0)<5){dialog(say(N.fen,'Ringe in Ringen, und in der Mitte ein kaltes Licht. Hier sollte ich später nochmal herkommen.'));return;}
  const left=Object.keys(KO_SET).filter(s=>!F.skEl[s]);if(!left.length){toast('Die Sternenwirker-Rüstung ist vollständig.');return;}
  if(!F.skKern){toast('Du brauchst einen Sternenkern.');return;}
  agShopUI('Die Kosmische Esse','Zurücktreten',()=>left.filter(s=>!F.skEl[s]).map(s=>({n:KO_SET[s],c:RAR[6].c,d:`Kosmisch · ${SLOTS[s].n} · Teil der Sternenwirker-Rüstung`,p:'1 Sternenkern',ok:()=>F.skKern>0&&!F.skEl[s],buy:()=>{$('shopP').hidden=true;koPuzzle(s);}})));}
/* ---------- Das Sternbild-Rätsel ---------- */
function koPuzzle(slot){state='menu';let el=$('koPz');if(!el){el=document.createElement('div');el.id='koPz';el.style.cssText='position:fixed;inset:0;background:rgba(4,6,20,.86);z-index:70;display:flex;flex-direction:column;align-items:center;justify-content:center;font:16px Georgia,serif;color:#cfe8ff';document.body.appendChild(el);}
  el.innerHTML=`<div style="font:700 28px Georgia,serif;letter-spacing:.12em;color:#9af0ff;margin-bottom:6px">DIE KOSMISCHE ESSE</div><div style="margin-bottom:10px;opacity:.85">Dreh die drei Sternringe, bis jeder Stern auf seiner Linie im Sternbild liegt. Tasten 1 2 3 wählen einen Ring, ← → drehen.</div>
    <canvas id="koC" width="420" height="420" style="background:#050820;border:2px solid #3a5aa0;border-radius:50%"></canvas><div id="koB" style="margin-top:12px;display:flex;gap:8px"></div><div id="koM" style="margin-top:8px;height:20px;color:#ffe080"></div>`;el.hidden=false;
  const N_=8,sh=[1+(Math.random()*7|0),1+(Math.random()*7|0),1+(Math.random()*7|0)],rad=[70,125,180],cv=$('koC'),g=cv.getContext('2d');let sel=0,done=false;
  /* Sternbild: je Ring drei Sterne an festen Stellen, Linien verbinden sie über die Ringe hinweg */
  const pat=[[0,3,5],[1,4,6],[2,5,7]],pos=(ring,i,rot)=>{const a=(i+rot)/N_*TAU-PI/2;return[210+Math.cos(a)*rad[ring],210+Math.sin(a)*rad[ring]];};
  const lines=[[[0,0],[1,0]],[[1,0],[2,0]],[[0,1],[1,1]],[[1,1],[2,1]],[[0,2],[1,2]],[[1,2],[2,2]],[[0,0],[0,1]],[[2,1],[2,2]]];
  function draw(){g.clearRect(0,0,420,420);for(let k=0;k<3;k++){g.strokeStyle=k===sel?'rgba(255,224,128,.75)':'rgba(90,130,220,.35)';g.lineWidth=k===sel?2:1;g.beginPath();g.arc(210,210,rad[k],0,TAU);g.stroke();}
    g.strokeStyle='rgba(154,240,255,.28)';g.lineWidth=3;for(const[a,b]of lines){const[x1,y1]=pos(a[0],pat[a[0]][a[1]],0),[x2,y2]=pos(b[0],pat[b[0]][b[1]],0);g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();}
    for(let k=0;k<3;k++)for(const i of pat[k]){const[x,y]=pos(k,i,sh[k]);const ok=sh[k]%N_===0;g.fillStyle=ok?'#fff0a0':'#9ad8ff';g.beginPath();g.arc(x,y,ok?7:5.5,0,TAU);g.fill();g.fillStyle=ok?'rgba(255,240,160,.25)':'rgba(154,216,255,.18)';g.beginPath();g.arc(x,y,14,0,TAU);g.fill();}
    g.fillStyle='#9af0ff';g.beginPath();g.arc(210,210,8+Math.sin(performance.now()/300)*2,0,TAU);g.fill();}
  const rot=(k,d)=>{if(done)return;sh[k]=(sh[k]+d+N_)%N_;sel=k;sfx('ui');draw();check();};
  function check(){if(sh.every(v=>v===0)){done=true;$('koM').textContent='Das Sternbild leuchtet! Die Esse erwacht …';sfx('levelup');setTimeout(()=>finish(true),1100);}}
  function finish(ok){removeEventListener('keydown',key,true);el.hidden=true;state='play';if(!ok)return;F.skKern--;F.skEl[slot]=1;addItem(kosmItem(slot));flash('#5af0ff',.7);CB.shake=Math.max(CB.shake,.4);
    if(typeof agBanner==='function')agBanner('KOSMISCH',KO_SET[slot],'#9af0ff',3.5);save();updHUD();}
  const B=$('koB');for(let k=0;k<3;k++){for(const d of[-1,1]){const b=document.createElement('button');b.className='btn';b.textContent=`Ring ${k+1} ${d<0?'◀':'▶'}`;b.onclick=()=>rot(k,d);B.appendChild(b);}}
  const x=document.createElement('button');x.className='btn';x.textContent='Abbrechen';x.onclick=()=>finish(false);B.appendChild(x);
  function key(e){if(el.hidden)return;if(/Digit[123]/.test(e.code)){sel=+e.code.slice(5)-1;draw();}else if(e.code==='ArrowLeft')rot(sel,-1);else if(e.code==='ArrowRight')rot(sel,1);else if(e.code==='Escape')finish(false);e.stopPropagation();e.preventDefault();}
  addEventListener('keydown',key,true);draw();KO.pz={sh,rot};}
/* ---------- Setbonus Sternenwirker ---------- */
{const _hm=hitMul;hitMul=function(e){return _hm(e)*(1+.06*setCount('stern'));};}
const KO_FALL=[];let koGuard=false;
{const _oh=onHit;onHit=function(e,v,crit){_oh(e,v,crit);if(crit&&!koGuard&&setCount('stern')>=4&&e.type!=='static'){const p=e.g.position,s=new THREE.Group();s.add(glow(0xfff0b0,4));s.add(glow(0x9af0ff,2));s.position.set(p.x+6,p.y+26,p.z-4);world.add(s);KO_FALL.push({s,x:p.x,z:p.z,y:p.y,t:0});}};}
function koFallTick(dt){for(let i=KO_FALL.length-1;i>=0;i--){const f=KO_FALL[i];f.t+=dt;const k=Math.min(1,f.t/.55);f.s.position.set(f.x+6*(1-k),f.y+26*(1-k)+.5,f.z-4*(1-k));if(Math.random()<.8)burst(f.s.position.clone(),0x9af0ff);
  if(k>=1){world.remove(f.s);KO_FALL.splice(i,1);sfx('boom');CB.shake=Math.max(CB.shake,.25);for(let j=0;j<8;j++)burst(new THREE.Vector3(f.x+R(-3,3),f.y+R(.3,2),f.z+R(-3,3)),j%2?0xffffff:0x9af0ff);
    koGuard=true;try{for(const e of enemies.slice()){if(e.hp<=0||e.type==='static')continue;const p=e.g.position;if(Math.hypot(p.x-f.x,p.z-f.z)<4.5)dealHit(e,.8,p.clone().setY(p.y+(e.hitY||1)),'#9af0ff');}}finally{koGuard=false;}}}}
/* ---------- Questbuch, Ziele ---------- */
{const _ql=questList;questList=function(){const q=_ql();if((F.c4|0)>=5&&Object.keys(F.skEl).length<4)q.push({t:'Die Sternenwirker-Rüstung',tag:'Nebenquest · Sternenakademie',done:false,
  d:`Sammle Sternenkerne bei den Rissbewahrern und bei Nimmersatt (bereit: ${F.skKern|0}) und lass sie in der Sternwarte der Akademie an der Kosmischen Esse schmieden (${Object.keys(F.skEl).length}/4 Teile).`});return q;};}
{const _qt=questTargets;questTargets=function(){const tq=trackedQ();if(tq&&tq.t==='Die Sternenwirker-Rüstung'){const d=irDoorAt(140,-140,Math.atan2(-140,140),1,11.8);return F.skKern?[[d.x,d.z]]:[[STAIR.x,STAIR.z]];}return _qt();};}
{const _mf=markFor;markFor=function(id){if(id==='vega_in'&&(F.c4|0)>=5&&(F.skKern||!F.skVi))return F.skVi?'?':'!';return _mf(id);};}
ANIM.kosmos=dt=>{if(state!=='play')return;koTick(dt);koFallTick(dt);};

/* ===== v3.2: Nimmersatt kämpft dynamisch statt hart zuzuschlagen =====
   Sternenpanzer: wer ihn zu schnell hintereinander trifft, prallt ab. Der Panzer zerbricht danach und er taumelt (Konterfenster).
   Rückstoß und Sternensprung: wer zu lange direkt vor ihm steht, wird weggestoßen und er springt an eine andere Stelle.
   Sternenschmaus (ab Phase 2): er zieht einen seiner Diener heran. Erschlägst du ihn vorher, ist Nimmersatt verwirrt, sonst heilt er sich.
   Er kreist um dich statt stur geradeaus zu laufen. */
const NZ={msg:{}};
function nzSay(k,t){if(NZ.msg[k])return;NZ.msg[k]=1;toast(t);}
function nzShell(e){if(e.dx.shell)return e.dx.shell;const m=new THREE.Mesh(G.sph,new THREE.MeshBasicMaterial({color:0x9af0ff,transparent:true,opacity:.28,blending:THREE.AdditiveBlending,depthWrite:false}));
  m.scale.setScalar(7.5);m.visible=false;e.N.body.add(m);e.dx.shell=m;return m;}
function nzRing(e,n,sp,col){const p=e.g.position,from=p.clone().setY(e.N.body.position.y);for(let k=0;k<n;k++){const a=k/n*TAU+time;enemyShot(from,new THREE.Vector3(Math.sin(a),0,Math.cos(a)).multiplyScalar(sp),col,1,0,2);}sfx('mshot');}
{const _oh=onHit;onHit=function(e,v,crit){const r=_oh.apply(this,arguments);if(e&&e.kind==='nimm'&&e.dx)e.dx.hits.push(time);return r;};}
{const _n=nimmAI;nimmAI=function(e,dt,d){const X=e.dx||(e.dx={hits:[],near:0,gcd:9,bcd:5,fcd:12,st:null,t:0,side:1,sideT:0});
  X.gcd-=dt;X.bcd-=dt;X.fcd-=dt;const p=e.g.position,pp=player.pos,dist=Math.hypot(p.x-pp.x,p.z-pp.z),ph=e.phase||1,sh=nzShell(e);
  if(X.st){X.t+=dt;faceTo(e,pp.x,pp.z);e.N.body.position.y+=(5.5+Math.sin(time*1.6)*.5-e.N.body.position.y)*Math.min(1,dt*4);
    if(X.st==='guard'){sh.visible=true;sh.material.opacity=.22+Math.sin(time*9)*.08;e.N.crys.rotation.y+=dt*4;
      if(X.t-X.k>=.9){X.k+=.9;nzRing(e,ph===3?10:8,8,0x9af0ff);}
      if(X.t>3.2){X.st=null;e.shield=false;sh.visible=false;e.stun=2.2;X.gcd=13-ph*2;flash('#9af0ff',.25);burst(p.clone().setY(e.N.body.position.y),0x9af0ff);sfx('break');
        toast('Der Sternenpanzer zerbricht. Nimmersatt taumelt, jetzt zuschlagen!');}}
    else if(X.st==='nova'){if(X.t>.95&&!X.k){X.k=1;CB.shake=Math.max(CB.shake,.5);sfx('roar');const dx=pp.x-p.x,dz=pp.z-p.z,l=Math.hypot(dx,dz)||1;if(l<8.5){X.kb={x:dx/l,z:dz/l,t:.35};}
        burst(p.clone().setY(2),0xc070ff);}
      if(X.kb&&X.kb.t>0){X.kb.t-=dt;pp.x+=X.kb.x*26*dt;pp.z+=X.kb.z*26*dt;constrain(pp);}
      if(X.t>1.35){burst(p.clone().setY(e.N.body.position.y),0x9a6aff);const a=R(0,TAU),r=R(14,19);p.x=pp.x+Math.sin(a)*r;p.z=pp.z+Math.cos(a)*r;constrain(p);p.y=0;burst(p.clone().setY(5),0x9a6aff);
        sfx('zap');if(ph>=2)nzRing(e,ph===3?12:8,7,0xbfa0ff);X.st=null;X.kb=null;X.bcd=8-ph;e.cd=Math.max(e.cd,1.2);}}
    else if(X.st==='feast'){const w=X.prey;const mouth=p.clone().setY(0);
      if(!w||w.hp<=0||!w.g.parent){X.st=null;e.stun=2;X.fcd=16;toast('Du hast ihm die Mahlzeit weggeschnappt! Nimmersatt ist verwirrt.');sfx('crit');return;}
      const wp=w.g.position,dx=mouth.x-wp.x,dz=mouth.z-wp.z,l=Math.hypot(dx,dz);if(l>3){wp.x+=dx/l*Math.min(l,5.5*dt);wp.z+=dz/l*Math.min(l,5.5*dt);}
      if(Math.random()<dt*12)burst(wp.clone().setY(2),0xffd0ff);
      if(X.t>2.6||l<=3){w.hp=0;world.remove(w.g);const hl=Math.round(e.max*.04);e.hp=Math.min(e.max,e.hp+hl);burst(p.clone().setY(e.N.body.position.y),0x7aff9a);sfx('roar');
        toast('Nimmersatt frisst seinen Diener und heilt sich!');X.st=null;X.fcd=18;}}
    return;}
  if(dist<8)X.near+=dt;else X.near=Math.max(0,X.near-dt*.5);
  if(e.st==='idle'&&!(e.stun>0)){X.hits=X.hits.filter(t=>time-t<3);
    if(X.hits.length>=(ph===3?5:6)&&X.gcd<=0){X.st='guard';X.t=0;X.k=0;X.hits=[];e.shield=true;sfx('clang');
      nzSay('guard','Nimmersatt zieht seinen Sternenpanzer hoch! Treffer prallen ab. Weich den Splittern aus, gleich zerbricht er.');return;}
    if(X.near>2.4&&X.bcd<=0){X.st='nova';X.t=0;X.k=0;X.near=0;skMark(p.x,p.z,8.5,.95,{dmg:2});nzSay('nova','Nimmersatt bläht sich auf! Raus aus dem Kreis, sonst stößt er dich weg.');return;}
    if(ph>=2&&X.fcd<=0){const w=(SK.list||[]).find(x=>x.hp>0&&x.summon&&x.g.parent);if(w){X.st='feast';X.t=0;X.prey=w;nzSay('feast','Nimmersatt zieht einen Diener zu sich! Erschlag ihn, bevor er gefressen wird.');return;}}}
  _n(e,dt,d);
  if(e.st==='idle'&&!(e.stun>0)&&dist<22){X.sideT-=dt;if(X.sideT<=0){X.sideT=R(2.5,4.5);X.side=Math.random()<.5?-1:1;}const l=dist||1;
    p.x+=-(pp.z-p.z)/l*X.side*(ph===3?3.2:2.4)*dt;p.z+=(pp.x-p.x)/l*X.side*(ph===3?3.2:2.4)*dt;constrain(p);p.y=0;}};}
