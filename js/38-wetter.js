/* Der Fluch der Sonnenfratze — 38-wetter.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Wetter-Ereignisse =====
   Aus der Uhrzeit berechnet (wie Tag/Nacht und Regen), damit alle Spieler dasselbe Wetter sehen.
   klar · regen · gewitter (Blitzeinschläge mit Warnring, Zauber +20 %) · nebel (dichter Nebel, nachts Geister)
   sternschnuppen (nur nachts: Sternsplitter fallen vom Himmel) · schnee (Frostzacken) · ascheregen (Aschenmark). */
const WX={cur:'klar',last:'',lt:6,st:10,ghosts:[],streaks:[],fog:1};
const WX_N={klar:'',regen:'Regen',gewitter:'Gewitter',nebel:'Nebel',sternschnuppen:'Sternschnuppen',schnee:'Schnee',ascheregen:'Ascheregen'};
const WX_MSG={gewitter:'Ein Gewitter zieht auf! Blitze schlagen ein, aber deine Zauber sind aufgeladen: +20 % Schaden.',nebel:'Dichter Nebel zieht auf. Nachts wandern darin Geister.',
  sternschnuppen:'Eine Sternschnuppennacht! Sternsplitter fallen vom Himmel. Sammle sie ein.',schnee:'Es schneit in den Frostzacken.',ascheregen:'Ascheregen über Aschenmark.',regen:'Es regnet. Die Fische beißen besser.'};
const wxHash=n=>{let x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x);};
const wxIs=k=>WX.cur===k;
function wxCalc(rain,night){if(inInt()||player.pos.x>1700)return'klar';const slot=Math.floor((Date.now()/1000+dnOfs())/240),h=wxHash(slot),reg=domReg(player.pos.x,player.pos.z);
  if(rain>.3){if(reg===6)return'schnee';if(reg===5)return'ascheregen';return h<.45?'gewitter':'regen';}
  if(night)return h<.3?'sternschnuppen':h<.55?'nebel':'klar';return h<.18?'nebel':'klar';}
{const _dn=dayNight;dayNight=function(dt){_dn(dt);if(state==='title')return;
  const ph=((((Date.now()/1000+dnOfs())%DAYLEN)+DAYLEN)%DAYLEN)/DAYLEN,night=Math.sin(ph*TAU)<-.1,rain=Math.min(1,rainAmt);
  const w=wxCalc(rain,night);WX.cur=w;if(w!==WX.last){if(WX.last!==''&&WX_MSG[w])toast(WX_MSG[w]);if(WX.last!==''&&w==='gewitter')sfx('boom');WX.last=w;}
  /* Nebel: Sichtweite weich herunterfahren */
  WX.fog+=((w==='nebel'?.2:1)-WX.fog)*Math.min(1,dt*.6);if(WX.fog<.999){scene.fog.far*=WX.fog;scene.fog.near*=WX.fog*.4;scene.fog.color.lerp(new THREE.Color(0x8a90a0),(1-WX.fog)*.6);}
  /* Schnee / Asche: Regenpunkte umfärben und langsamer fallen lassen */
  if(rainPts){const m=rainPts.material;if(w==='schnee'){m.color.setHex(0xffffff);m.size=.55;}else if(w==='ascheregen'){m.color.setHex(0xff8a5a);m.size=.45;}else{m.color.setHex(0xb0d0ff);m.size=.3;}
    if(rainPts.visible&&(w==='schnee'||w==='ascheregen')){const a=rainPts.geometry.attributes.position,back=dt*(w==='schnee'?31:24);for(let i=0;i<a.count;i++){let y=a.array[i*3+1]+back;if(y>35)y-=35;a.array[i*3+1]=y;a.array[i*3]+=Math.sin(time*.7+i)*dt*.8;}a.needsUpdate=true;}}
  const lab=WX_N[w];if(lab){const c=$('clock');c.textContent=c.textContent.replace(' · Regen','')+' · '+lab;}};}
/* Gewitter: Zauber stärker */
{const _hm=hitMul;hitMul=function(e){return _hm(e)*(wxIs('gewitter')?1.2:1);};}
/* Blitzeinschläge mit Warnring */
const WXB=[];
function wxStrike(){const pp=player.pos,inTown=Math.hypot(pp.x,pp.z)<260;flash('#e8f0ff',.22);setTimeout(()=>sfx('boom'),R(150,700));if(inTown||Math.random()<.45)return;
  const a=R(0,TAU),r=R(2,9),x=pp.x+Math.sin(a)*r,z=pp.z+Math.cos(a)*r;if(isWater(x,z))return;if(typeof dyMark==='function')dyMark(x,pp.y,z,3.2,1.2);WXB.push({x,z,t:0});
  if(!WX.bT){WX.bT=1;toast('Blitz! Raus aus dem Ring!');}}
function wxBolts(dt){for(let i=WXB.length-1;i>=0;i--){const b=WXB[i];b.t+=dt;if(b.t<1.2)continue;WXB.splice(i,1);const y=H(b.x,b.z),gy=isFinite(y)?y:0;
  const m=P(G.box,M('wxBolt',()=>new THREE.MeshBasicMaterial({color:0xe8f4ff,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false})),world,b.x,gy+40,b.z,.5,80,.5);setTimeout(()=>world.remove(m),140);
  flash('#ffffff',.35);sfx('boom');CB.shake=Math.max(CB.shake,.4);for(let k=0;k<6;k++)burst(new THREE.Vector3(b.x+R(-1.5,1.5),gy+R(.3,2),b.z+R(-1.5,1.5)),k%2?0xffffff:0x9ad8ff);
  if(Math.hypot(player.pos.x-b.x,player.pos.z-b.z)<3.4&&player.pos.y-gy<3)hurt(Math.max(1,Math.ceil(player.maxHp*.08))/(1+player.lv*.035));
  for(const e of enemies){if(e.hp>0&&e.type!=='static'&&Math.hypot(e.g.position.x-b.x,e.g.position.z-b.z)<3.4)spellHit(e,Math.max(5,Math.round(totalDmg()*dmgMul()*3)),e.g.position.clone());}}}
/* Sternschnuppen: Streifen am Himmel und fallende Sternsplitter */
function wxStreak(){const pp=player.pos,a=R(0,TAU),s=glow(0xfff0b0,3);s.position.set(pp.x+Math.sin(a)*R(60,140),R(70,110),pp.z+Math.cos(a)*R(60,140));scene.add(s);
  WX.streaks.push({s,v:new THREE.Vector3(R(-60,60),R(-30,-15),R(-60,60)),t:0});}
function wxSplitter(){const pp=player.pos,a=R(0,TAU),r=R(6,18),x=pp.x+Math.sin(a)*r,z=pp.z+Math.cos(a)*r;if(isWater(x,z))return;const y=H(x,z);if(!isFinite(y))return;
  const g=new THREE.Group();g.position.set(x,y+40,z);world.add(g);P(G.oct,basic(0xfff0b0),g,0,0,0,.4);g.add(glow(0xffe080,4));
  const pk={g,kind:'wxstar',fall:{y:y+1.2}};pickups.push(pk);if(!WX.sT){WX.sT=1;toast('Da fällt ein Sternsplitter! Lauf hin und heb ihn auf.');}}
PICK.wxstar=s=>{const gd=Math.round((40+player.lv*6)*goldMul());player.gold+=gd;addXp(Math.round(xpNeed(player.lv)*.03));F.wxSt=(F.wxSt|0)+1;flash('#fff0b0',.3);sfx('chime');
  if(Math.random()<.06&&typeof F.skKern==='number'&&(F.c4|0)>=3){F.skKern++;toast('Ein Sternsplitter mit einem Sternenkern darin!');}else feed(`Sternsplitter: +${gd} Gold`,'#fff0b0');};
/* Nebel-Geister */
function wxGhost(){const pp=player.pos;if(Math.hypot(pp.x,pp.z)<300||WX.ghosts.filter(e=>e.hp>0).length>=2)return;const a=R(0,TAU),x=pp.x+Math.sin(a)*24,z=pp.z+Math.cos(a)*24;if(isWater(x,z))return;
  const e=ghostE(x,z,{hp:Math.round(120*(1+player.lv*.12)),xp:Math.round(xpNeed(player.lv)*.02)+20,gold:30+player.lv*2});e.noRespawn=1;e.wx=1;e.aggro=1;e.aggroT=10;WX.ghosts.push(e);burst(e.g.position.clone().setY(2),0xb0b8ff);}
ANIM.wetter=dt=>{wxBolts(dt);
  for(let i=WX.streaks.length-1;i>=0;i--){const s=WX.streaks[i];s.t+=dt;s.s.position.addScaledVector(s.v,dt);s.s.material.opacity=Math.max(0,1-s.t/1.6);if(s.t>1.6){scene.remove(s.s);WX.streaks.splice(i,1);}}
  for(const p of pickups)if(p.kind==='wxstar'&&p.fall&&p.g.position.y>p.fall.y){p.g.position.y=Math.max(p.fall.y,p.g.position.y-dt*28);p.g.rotation.y+=dt*4;if(Math.random()<.5)burst(p.g.position.clone(),0xfff0b0);}
  if(state!=='play')return;
  if(wxIs('gewitter')){WX.lt-=dt;if(WX.lt<=0){WX.lt=R(3.5,9);wxStrike();}}
  if(wxIs('sternschnuppen')){if(Math.random()<dt*1.2)wxStreak();WX.st-=dt;if(WX.st<=0){WX.st=R(10,18);wxSplitter();}}
  if(wxIs('nebel')&&isNightNow()&&Math.random()<dt*.05)wxGhost();
  if(!wxIs('nebel')||!isNightNow())for(const e of WX.ghosts)if(e.hp>0&&Math.hypot(e.g.position.x-player.pos.x,e.g.position.z-player.pos.z)>45){e.hp=0;world.remove(e.g);}
  WX.ghosts=WX.ghosts.filter(e=>e.hp>0);};
