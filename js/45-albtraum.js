/* Der Fluch der Sonnenfratze — 45-albtraum.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Albtraum-Bosse =====
   Die Traumpforte neben der Kathedrale von Butterbühl führt in die Traumwelt (Raum „traum“). Dort kämpfst du besiegte Bosse
   erneut als Albtraum-Version, Stufe I bis V: mehr Leben, neue Angriffe (Sprungschlag, Traumrisse, Schattenfächer, Schockwelle,
   Schatten beschwören, Traumpanzer), ab der Hälfte rasend. Beute: Gold, Albtraumsplitter (F.nmSp) und ab Stufe III mythische Ausrüstung. */
const NMB={gloeckner:{n:'Albtraum-Glöckner',m:'gloeckner',h:6,ok:()=>(F.agB|0)>=1,c:0xff8a3a,cs:'#ff9a5a',at:['slam','nova','rift','fan']},
  titan:{n:'Traumtitan Graumacht',m:'titan',h:10,ok:()=>(F.c6|0)>=2,c:0xbff0ff,cs:'#bff0ff',at:['slam','nova','rift','slam']},
  nimm:{n:'Albtraum-Nimmersatt',m:'nimmersatt',h:7,fly:3,ok:()=>(F.skK|0)>0,c:0x9a6aff,cs:'#b08aff',at:['fan','rift','shades','fan']},
  laub:{n:'Albtraum-Laubriese',m:'laubriese',h:7,ok:()=>(F.c5|0)>=2,c:0x5aff8a,cs:'#7dff8a',at:['slam','fan','nova','rift']},
  lord:{n:'Albtraum-Nachtfürst',m:'nachtfuerst',h:6,ok:()=>(F.dgK|0)>0,c:0x9a6aff,cs:'#c08aff',at:['rift','fan','shades','slam']},
  drache:{n:'Albtraum-Glutkönigin',m:'drache',h:7,fly:2,ok:()=>(F.c3|0)>=5,c:0xff6a1a,cs:'#ff8a3a',at:['fan','rift','nova','fan']}};
const NM={on:null,e:null,lv:1,t:0,adds:[]};
const ROM=l=>["I","II","III","IV","V"][l-1]||String(l);
const nmD=f=>Math.max(1,Math.ceil(player.maxHp*f*(1+.12*(NM.lv-1))))/(1+player.lv*.035);
function nmStars(){return tex('nmStars',256,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#120428');gr.addColorStop(1,'#2a0a4a');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let i=0;i<220;i++){g.fillStyle=`rgba(${200+Math.random()*55|0},${180+Math.random()*75|0},255,${Math.random()*.9})`;const s=Math.random()<.08?2:1;g.fillRect(Math.random()*w,Math.random()*h,s,s);}
  for(let i=0;i<6;i++){g.strokeStyle='rgba(180,120,255,.15)';g.lineWidth=8;g.beginPath();g.arc(Math.random()*w,Math.random()*h,30+Math.random()*60,0,7);g.stroke();}});}
function nmFloor(){return tex('nmFloor',128,128,(g,w,h)=>{g.fillStyle='#1a0a2e';g.fillRect(0,0,w,h);g.strokeStyle='rgba(176,138,255,.55)';g.lineWidth=2;g.strokeRect(1,1,w-2,h-2);g.beginPath();g.arc(w/2,h/2,30,0,7);g.stroke();
  g.fillStyle='rgba(255,226,122,.5)';g.fillRect(w/2-2,h/2-2,4,4);});}
irRoom({id:'traum',name:'Die Traumwelt',w:60,d:60,h:28,fog:'#1a0a30',wall:nmStars,floor:nmFloor,
  deco:(R_,g)=>{for(let i=0;i<14;i++){const a=i/14*TAU,r=R(18,27),c=P(G.oct,M('nmCrys'+(i%3),()=>basic([0xb08aff,0x7ad0ff,0xffe27a][i%3])),g,Math.sin(a)*r,R(4,20),Math.cos(a)*r,R(.6,1.6),R(1.5,3.5),R(.6,1.6));c.userData.ph=i;}
    for(let i=0;i<6;i++){const gl=glow([0xb08aff,0x7ad0ff][i%2],14);gl.position.set(R(-20,20),R(10,24),R(-20,20));g.add(gl);}
    const ring=new THREE.Mesh(new THREE.RingGeometry(22,23,64),new THREE.MeshBasicMaterial({color:0xb08aff,transparent:true,opacity:.5,side:THREE.DoubleSide,depthWrite:false}));ring.rotation.x=-PI/2;ring.position.y=.06;g.add(ring);
    for(const[x,z,c]of[[0,0,0xd8c0ff],[-18,-18,0x9ad8ff],[18,18,0xffd0a0]]){const l=new THREE.PointLight(c,1.6,90,1.1);l.position.set(x,18,z);g.add(l);}g.add(new THREE.HemisphereLight(0xb8a0ff,0x2a1040,.9));},
  tick:(R_,dt)=>{R_.g.children.forEach(c=>{if(c.userData.ph!==undefined){c.rotation.y+=dt*.4;c.position.y+=Math.sin(time*.8+c.userData.ph)*dt*.4;}});},
  enter:(R_)=>{if(NM.on)setTimeout(()=>nmSpawn(R_),1800);},leave:()=>nmAbort('Du bist aus dem Albtraum erwacht.')});
/* ---------- Boss ---------- */
function nmSpawn(R_){if(!NM.on||IR.on!=='traum'||NM.e)return;const B=NMB[NM.on],lv=NM.lv,pd=Math.max(1,totalDmg()*dmgMul());
  const e=mdlEnemy(B.m,R_.x,R_.z-14,{kind:'nm',name:`${B.n} · Albtraum ${ROM(lv)}`,hp:Math.max(2500*lv+player.lv*80,Math.round(pd*(70+lv*30))),r:3,hitY:3,speed:3.2+lv*.25,dmg:2,xp:Math.round(xpNeed(player.lv)*(.4+lv*.15)),gold:0,ai:nmAI,elite:1,noRespawn:1,aggro:1,aggroT:1e9,fbH:B.h,fbW:3});
  e.noDyn=1;e.nmT=0;e.cd=2.5;e.st='walk';e.hitsT=[];e.gcd=8;NM.e=e;withMdl(B.m,m=>{const c=e.g.children.filter(o=>o.type==='Group'||o.type==='Object3D').pop();if(!c)return;
    const bb=new THREE.Box3().setFromObject(c),sz=bb.getSize(new THREE.Vector3());const s=B.h/Math.max(.01,sz.y);c.scale.multiplyScalar(s);});
  const aura=glow(B.c,10);aura.position.y=B.h*.5;e.g.add(aura);e.aura=aura;showBoss(e);sfx('roar');flash(B.cs,.45);CB.shake=Math.max(CB.shake,.8);
  if(typeof agBanner==='function')agBanner('ALBTRAUM '+ROM(lv),B.n,B.cs,3);}
function nmAI(e,dt,d){const B=NMB[NM.on];if(!B||IR.on!=='traum')return;const p=e.g.position,pp=player.pos,dx=pp.x-p.x,dz=pp.z-p.z,dist=Math.hypot(dx,dz)||1;e.t=(e.t||0)+dt;e.cd-=dt;e.gcd-=dt;
  const rage=e.hp<e.max*.5;if(rage&&!e.rg){e.rg=1;flash('#ff3a5a',.4);sfx('roar');toast(`${B.n} wird rasend!`);if(e.aura)e.aura.scale.multiplyScalar(1.6);}
  if(B.fly)p.y=B.fly+Math.sin(time*1.5)*.6;else if(e.st!=='leap')p.y=0;e.g.rotation.y=Math.atan2(dx,dz);
  /* Traumpanzer, wenn zu gierig getroffen */
  e.hitsT=e.hitsT.filter(t=>time-t<2.5);if(e.st!=='guard'&&e.hitsT.length>=(rage?5:6)&&e.gcd<=0){e.st='guard';e.t=0;e.shield=true;e.hitsT=[];if(typeof dyMark==='function')dyMark(p.x,0,p.z,7,2.4);toast('Traumpanzer! Raus aus dem Ring, er bricht gleich.');}
  if(e.st==='guard'){if(e.t>2.4){e.st='walk';e.shield=false;e.gcd=10;CB.shake=Math.max(CB.shake,.6);sfx('boom');burst(p.clone().setY(2),B.c);if(Math.hypot(pp.x-p.x,pp.z-p.z)<7.4){hurt(nmD(.16));DY&&dyKnock(p.x,p.z,20);}e.stun=1.8;}return;}
  if(e.st==='leap'){const k=Math.min(1,e.t/.7);p.x=e.lf.x+(e.lt.x-e.lf.x)*k;p.z=e.lf.z+(e.lt.z-e.lf.z)*k;p.y=Math.sin(k*PI)*6;if(k>=1){e.st='walk';p.y=0;CB.shake=Math.max(CB.shake,1);sfx('boom');burst(p.clone().setY(1),B.c);
      if(Math.hypot(pp.x-p.x,pp.z-p.z)<5.5)hurt(nmD(.2));}return;}
  if(e.st==='walk'){const sp=e.speed*(rage?1.3:1);if(dist>5){p.x+=dx/dist*sp*dt;p.z+=dz/dist*sp*dt;}constrain(p);
    if(e.cd<=0){const a=pick(B.at);e.cd=(rage?1.6:2.4)-NM.lv*.12;nmAttack(e,a,rage);}}}
function nmAttack(e,a,rage){const B=NMB[NM.on],p=e.g.position,pp=player.pos;
  if(a==='slam'){if(typeof dyMark==='function')dyMark(pp.x,0,pp.z,5.2,1.0);e.st='wind';setTimeout(()=>{if(e.hp>0&&NM.e===e){e.st='leap';e.t=0;e.lf=p.clone();e.lt=new THREE.Vector3(pp.x,0,pp.z);}},300);
    setTimeout(()=>{if(e.st==='wind')e.st='walk';},1200);}
  else if(a==='fan'){const n=rage?13:9,from=p.clone().setY((B.fly||0)+3);const base=leadDir(from,18,1);for(let k=0;k<n;k++)enemyShot(from,base.clone().applyAxisAngle(_UPV,(k-(n-1)/2)*.16).multiplyScalar(18),B.c,1.2,0,nmD(.1));sfx('mshot');}
  else if(a==='rift'){const n=rage?5:3;for(let k=0;k<n;k++)setTimeout(()=>{if(NM.e!==e||e.hp<=0)return;const x=player.pos.x+R(-2,2),z=player.pos.z+R(-2,2);if(typeof dyMark==='function')dyMark(x,0,z,3.2,1.0);
      setTimeout(()=>{if(NM.e!==e)return;burst(new THREE.Vector3(x,1,z),B.c);sfx('zap');if(Math.hypot(player.pos.x-x,player.pos.z-z)<3.5)hurt(nmD(.14));},1000);},k*450);if(!NM.rT){NM.rT=1;toast('Traumrisse! Weich den Kreisen aus.');}}
  else if(a==='nova'){const m=new THREE.Mesh(new THREE.RingGeometry(.92,1,64),new THREE.MeshBasicMaterial({color:B.c,transparent:true,opacity:.85,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));
    m.rotation.x=-PI/2;m.position.set(p.x,.4,p.z);world.add(m);NM.waves=(NM.waves||[]);NM.waves.push({m,t:0,x:p.x,z:p.z,hit:0});sfx('boom');if(!NM.nT){NM.nT=1;toast('Schockwelle! Spring drüber!');}}
  else if(a==='shades'){if(NM.adds.filter(o=>o.hp>0).length>=4)return nmAttack(e,'fan',rage);for(let k=0;k<2;k++){const an=R(0,TAU),x=p.x+Math.sin(an)*6,z=p.z+Math.cos(an)*6,o=ghostE(x,z,{hp:Math.round(Math.max(1,totalDmg()*dmgMul())*6),xp:20,gold:5});
      o.noRespawn=1;o.aggro=1;o.aggroT=1e9;o.nm=1;NM.adds.push(o);burst(new THREE.Vector3(x,2,z),B.c);}toast('Schatten aus dem Albtraum!');}}
{const _oh=onHit;onHit=function(e,v,crit){const r=_oh.apply(this,arguments);if(e&&e===NM.e)e.hitsT.push(time);return r;};}
ANIM.albtraum=dt=>{if(NM.waves)for(let i=NM.waves.length-1;i>=0;i--){const w=NM.waves[i];w.t+=dt;const r=.5+w.t*12;w.m.scale.set(r,r,1);w.m.material.opacity=Math.max(0,.85-w.t*.25);
    const d=Math.hypot(player.pos.x-w.x,player.pos.z-w.z);if(!w.hit&&Math.abs(d-r)<1.1&&player.pos.y<1.1&&state==='play'){w.hit=1;hurt(nmD(.13));}if(r>32){world.remove(w.m);NM.waves.splice(i,1);}}
  if(!NM.on)return;if(NM.e&&NM.e.hp<=0&&!NM.done)nmWin();if(IR.on!=='traum'&&NM.e&&!NM.done)nmAbort('');};
function nmClear(){if(NM.e&&NM.e.hp>0){NM.e.hp=0;world.remove(NM.e.g);}for(const o of NM.adds)if(o.hp>0){o.hp=0;world.remove(o.g);}NM.adds=[];if(NM.waves){for(const w of NM.waves)world.remove(w.m);NM.waves=[];}if(activeBoss&&activeBoss.kind==='nm'){activeBoss=null;$('boss').hidden=true;}}
function nmAbort(msg){if(!NM.on)return;nmClear();NM.on=null;NM.e=null;NM.done=0;if(msg)toast(msg);}
function nmWin(){NM.done=1;const B=NMB[NM.on],lv=NM.lv;nmClear();F.nm=F.nm||{};F.nm[NM.on]=Math.max(F.nm[NM.on]|0,lv);const sp=lv*2;F.nmSp=(F.nmSp|0)+sp;
  const R_=IR.rooms.traum;dropItem(makeItem(Math.min(13,9+lv),lv>=3?4:3),R_.x,R_.z-8);if(lv>=5)dropItem(makeItem(13,4),R_.x+2,R_.z-8);
  grant(0,1500*lv,'');flash('#ffffff',.6);sfx('levelup');if(typeof agBanner==='function')agBanner('ALBTRAUM BESIEGT',`${B.n} · +${sp} Albtraumsplitter`,B.cs,3.5);
  const won=NM.e;setTimeout(()=>{if(NM.e===won){NM.on=null;NM.e=null;NM.done=0;}},500);save();}
/* ---------- Traumpforte ---------- */
const NMP={x:-128,z:122};
function nmGate(){const list=Object.keys(NMB);agShopUI(`Die Traumpforte · Albtraumsplitter: ${F.nmSp|0}`,'Zurücktreten',()=>{const out=[];
  for(const id of list){const B=NMB[id];if(!B.ok()){out.push({n:'??? (noch nicht besiegt)',c:'#777',d:'Besiege diesen Boss erst in der echten Welt.',p:'—',ok:()=>false,buy:()=>{}});continue;}
    const best=(F.nm||{})[id]|0;for(let lv=1;lv<=Math.min(5,best+1);lv++){out.push({n:`${B.n} · Stufe ${ROM(lv)}`,c:lv<=best?'#7dff8a':B.cs,
      d:`${lv<=best?'Schon besiegt · ':''}Leben ×${(1+lv*.4).toFixed(1)}, Beute: ${1500*lv} Gold, ${lv*2} Splitter${lv>=3?', mythische Ausrüstung':''}`,p:'Eintreten',ok:()=>!NM.on,
      buy:()=>setTimeout(()=>{$('shopP').hidden=true;state='play';NM.on=id;NM.lv=lv;NM.e=null;NM.done=0;IR.rooms.traum.out={x:NMP.x,z:NMP.z+3,ry:0};enterRoom('traum');},0)});}}return out;});}
function nmGateBuild(){const y=H(NMP.x,NMP.z),gy=isFinite(y)?y:0,g=new THREE.Group();g.position.set(NMP.x,gy,NMP.z);world.add(g);
  P(G.torus,M('nmGateR',()=>basic(0xb08aff)),g,0,3.2,0,2.6,2.6,1.4);const c=P(G.circ,new THREE.MeshBasicMaterial({color:0x2a0a4a,transparent:true,opacity:.85,side:THREE.DoubleSide}),g,0,3.2,0,2.5,2.5,1);
  g.add(glow(0xb08aff,9));for(const s of[-1,1])P(G.cyl,M('nmGateP',()=>lam({color:0x2a1a3a})),g,s*2.9,1.6,0,.35,3.2,.35);NMP.g=g;NMP.c=c;
  inter.push({x:NMP.x,z:NMP.z+1.5,r:3.2,label:'Traumpforte',fn:()=>{if(!Object.values(NMB).some(B=>B.ok())){toast('Die Pforte schimmert, aber sie bleibt zu. Besiege erst einen großen Boss.');return;}nmGate();}});}
ANIM.traumpforte=dt=>{if(NMP.g&&NMP.g.parent){NMP.g.rotation.y+=dt*.3;if(NMP.c)NMP.c.material.opacity=.7+Math.sin(time*3)*.15;}};
{const _ba=buildAll;buildAll=function(...a){const r=_ba(...a);try{nmGateBuild();}catch(e){console.error(e);}NM.on=null;NM.e=null;return r;};}
MAP_POI.push(['Traumpforte',NMP.x,NMP.z,'city']);
