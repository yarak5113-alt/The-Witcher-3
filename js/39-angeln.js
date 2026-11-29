/* Der Fluch der Sonnenfratze — 39-angeln.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Angeln =====
   An jedem See und am Fluss: E drücken, wenn „Angeln“ erscheint. Biss abwarten, dann Leertaste/E/Klick. Beim Drillen Leertaste
   (oder Maus) halten, um den Haken im grünen Bereich zu halten. Seltene Fische zappeln wilder.
   Anglerin Wanda am Fluss südlich von Butterbühl: Angeln, Köder, Fische verkaufen, Fischbuch.
   24 Arten von Gewöhnlich bis Kosmisch, je nach Gewässer, Tageszeit und Wetter. Sieben legendäre Einzelfänge (Trophäen).
   Gegessen geben Fische Effekte wie Heilung, Tempo, Schaden, Schild (Fischmahlzeit, 60 s). */
const LAKE_N=['Nebelweiher','Giftgrubensee','Pilzsee','Spiegelsee','Glimmersee','Sumpfauge'];
const ROD=[{n:'—',z:0},{n:'Holzangel',z:0,p:0,r:0},{n:'Bambusangel',z:.03,p:600,r:1},{n:'Karbonangel',z:.06,p:3500,r:2},{n:'Sternenangel',z:.1,p:16000,r:3}];
const BAIT={wurm:{n:'Wurm',p:15,d:'Fische beißen schneller.'},gluehw:{n:'Glühwurm',p:60,d:'Nachts deutlich seltenere Fische.'},stern:{n:'Sternköder',p:400,d:'Viel bessere Chance auf seltene Fische.'}};
/* Arten: m Modell, c/f Körper-/Flossenfarbe, r Seltenheit, w Gewässer (see0..5, fluss, any), z Tageszeit, x Wetter, kg, e Effekt, v Gold je kg, L Einzelfang (Trophäe) */
const FISH=[
 {id:'flunder',n:'Bachflunder',m:'f_flunder',c:0xb89a6a,f:0xd8c090,r:0,w:'any',kg:[.3,1.6],e:'heal1',v:6},
 {id:'barsch',n:'Butterbarsch',m:'f_barsch',c:0x8ab04a,f:0xff8a3a,r:0,w:'any',kg:[.2,1.4],e:'heal1',v:7},
 {id:'rotauge',n:'Rotauge',m:'f_barsch',c:0xc0c8d0,f:0xd04040,r:0,w:'any',kg:[.1,.9],e:'heal1',v:6},
 {id:'aal',n:'Schlammaal',m:'f_aal',c:0x5a4a3a,f:0x3a3020,r:0,w:'fluss',kg:[.4,2],e:'regen',v:8},
 {id:'hecht',n:'Flusshecht',m:'f_hecht',c:0x6a8a4a,f:0x8aa060,r:1,w:'fluss',kg:[1,6],e:'dmg',v:11},
 {id:'wels',n:'Schnurrwels',m:'f_wels',c:0x4a4a52,f:0x3a3a42,r:1,w:'any',kg:[2,9],e:'heal2',v:10},
 {id:'goldbrasse',n:'Goldbrasse',m:'f_barsch',c:0xffc83a,f:0xffe27a,r:1,w:'any',z:'tag',kg:[.5,2.5],e:'gold',v:30},
 {id:'schild',n:'Schildkarpfen',m:'f_barsch',c:0x7a9ab0,f:0xc8d8e8,r:1,w:'any',kg:[1,5],e:'schild',v:12},
 {id:'quappe',n:'Sumpfquappe',m:'f_aal',c:0x4a7a2a,f:0x9aff4a,r:1,w:'see5',kg:[.5,3],e:'heal2',v:12},
 {id:'glimm',n:'Glimmbarsch',m:'f_barsch',c:0x7a4aff,f:0xff7aff,r:2,w:'any',z:'nacht',kg:[.5,2.5],e:'tempo',v:20},
 {id:'pilzfl',n:'Pilzflunder',m:'f_flunder',c:0xc04a8a,f:0x5ff3ff,r:2,w:'see2',kg:[.5,3],e:'mana',v:22},
 {id:'regenb',n:'Regenbogenforelle',m:'f_hecht',c:0x8ad0ff,f:0xff8ac0,r:2,w:'any',x:['regen','gewitter'],kg:[.8,4],e:'krit',v:24},
 {id:'frost',n:'Frostlachs',m:'f_hecht',c:0xd8f0ff,f:0x7ad0ff,r:2,w:'any',x:['schnee'],kg:[2,7],e:'def',v:26},
 {id:'schatten',n:'Schattenhecht',m:'f_hecht',c:0x2a2a3a,f:0x8a7aff,r:2,w:'any',x:['nebel'],kg:[2,8],e:'def',v:26},
 {id:'blitzaal',n:'Blitzaal',m:'f_aal',c:0x3a4a8a,f:0xffe040,r:3,w:'any',x:['gewitter'],kg:[1,5],e:'blitz',v:45},
 {id:'mondwels',n:'Mondwels',m:'f_wels',c:0xd8d8f0,f:0xb0b8ff,r:3,w:'any',z:'nacht',kg:[5,16],e:'heal3',v:40},
 {id:'stern',n:'Sternenwels',m:'f_wels',c:0x1a2a6a,f:0x5af0ff,r:6,w:'any',x:['sternschnuppen'],kg:[8,25],e:'xp',v:120},
 /* Legendäre Einzelfänge (Far-Cry-Art): einmal pro Spielstand, dann hängen sie im Fischbuch als Trophäe */
 {id:'grete',n:'Die Graue Grete',m:'f_hecht',c:0x8a8a90,f:0xd0d0d8,r:3,w:'see0',x:['nebel','regen','gewitter'],kg:[14,22],e:'def',v:60,L:1},
 {id:'giftzahn',n:'Giftzahn',m:'f_aal',c:0x3a8a2a,f:0xc0ff3a,r:3,w:'see1',kg:[9,15],e:'dmg',v:60,L:1},
 {id:'plumps',n:'Pilzkönig Plumps',m:'f_wels',c:0x9a3a8a,f:0xff7aff,r:4,w:'see2',z:'nacht',kg:[20,34],e:'heal3',v:80,L:1},
 {id:'silber',n:'Silberglanz',m:'f_barsch',c:0xe8f0ff,f:0xffffff,r:4,w:'see3',x:['sternschnuppen','klar'],z:'nacht',kg:[11,18],e:'krit',v:80,L:1},
 {id:'glimmli',n:'Glimmlicht',m:'f_flunder',c:0xffe27a,f:0xff9a3a,r:3,w:'see4',z:'nacht',kg:[8,13],e:'gold',v:70,L:1},
 {id:'moorvater',n:'Der Moorvater',m:'f_wels',c:0x2a3a1a,f:0x6a8a2a,r:4,w:'see5',x:['regen','gewitter'],kg:[30,48],e:'heal3',v:90,L:1},
 {id:'glutkoenig',n:'Glutkönig',m:'f_hecht',c:0xff5a1a,f:0xffd040,r:5,w:'fluss',x:['gewitter','ascheregen'],kg:[18,30],e:'dmg',v:150,L:1}];
const FEFF={heal1:{d:'Heilt 2 Herzen'},heal2:{d:'Heilt 4 Herzen'},heal3:{d:'Heilt dich ganz'},regen:{d:'+60 % Manaregeneration (60 s)'},dmg:{d:'+20 % Schaden (60 s)'},gold:{d:'Wird teuer verkauft, gegessen +40 % Gold (60 s)'},
  schild:{d:'Sternenschild fängt 3 Treffer ab'},tempo:{d:'+25 % Tempo (60 s)'},mana:{d:'Füllt dein Mana auf'},krit:{d:'+15 % Krit-Chance (60 s)'},def:{d:'+12 % Blocken (60 s)'},blitz:{d:'+30 % Schaden (60 s), knistert'},xp:{d:'Viel Erfahrung'}};
const FISHM={};
function fishSp(id){return FISH.find(f=>f.id===id);}
function fishTint(root,sp){root.traverse(o=>{if(!o.isMesh||!o.material)return;const n=o.material.name;if(n!=='fish_body'&&n!=='fish_fin')return;const k=sp.id+n;
  if(!FISHM[k]){FISHM[k]=o.material.clone();FISHM[k].color.setHex(n==='fish_body'?sp.c:sp.f);if(sp.r>=3)FISHM[k].emissive=new THREE.Color(n==='fish_body'?sp.c:sp.f).multiplyScalar(sp.r>=5?.5:.25);}o.material=FISHM[k];});return root;}
/* ---------- Wo stehe ich? ---------- */
function fishWater(x,z){for(let i=0;i<LAKES.length;i++){const[a,b,r]=LAKES[i];if(Math.hypot(x-a,z-b)<r*.8)return'see'+i;}if(Math.abs(z-riverZ(x))<16&&Math.hypot(x,z)>290&&!onBridge(x))return'fluss';return null;}
function fishSpot(){const pp=player.pos;if(isWater(pp.x,pp.z))return null;for(let k=0;k<12;k++){const a=player.rot+(k%2?1:-1)*Math.ceil(k/2)*.5;for(const d of[3,4.5,6]){const x=pp.x+Math.sin(a)*d,z=pp.z+Math.cos(a)*d;const w=fishWater(x,z);if(w)return{x,z,w,a};}}return null;}
/* ---------- Fang würfeln ---------- */
const FR_W=[55,25,12,5,2.2,.6,.25];
function fishRoll(w,bait){const night=isNightNow(),wx=typeof WX!=='undefined'?WX.cur:'klar',rod=F.rod|0,blitz=RPG.eq.stab&&/Blitzangel/.test(RPG.eq.stab.name||'');
  const ok=FISH.filter(s=>(s.w==='any'||s.w===w)&&(!s.z||(s.z==='nacht')===night)&&(!s.x||s.x.includes(wx))&&!(s.L&&(F.fishBook||{})[s.id]));
  const luck=(ROD[rod].r||0)*.35+(bait==='stern'?1.4:bait==='gluehw'&&night?.9:0)+(blitz?.5:0);
  let tot=0;const ws=ok.map(s=>{let q=FR_W[Math.min(6,s.r)]*Math.pow(1.6,luck*Math.min(1,s.r/2));if(s.L)q*=.35;if(blitz&&s.id==='blitzaal')q*=3;tot+=q;return q;});
  let r=Math.random()*tot;for(let i=0;i<ok.length;i++){r-=ws[i];if(r<=0)return ok[i];}return ok[0]||FISH[0];}
/* ---------- Ablauf ---------- */
const FS={on:false};
function fishUI(){let u=$('fishUI');if(u)return u;u=document.createElement('div');u.id='fishUI';u.style.cssText='position:fixed;left:50%;bottom:120px;transform:translateX(-50%);width:min(560px,92vw);padding:12px 16px;border-radius:14px;background:rgba(14,12,30,.86);border:1px solid rgba(200,178,106,.5);color:#f0e8d0;font-family:inherit;text-align:center;z-index:40;box-shadow:0 8px 30px rgba(0,0,0,.5)';
  u.innerHTML='<div id="fishT" style="font-size:18px;margin-bottom:8px"></div><canvas id="fishC" width="520" height="54" style="width:100%;height:54px;display:block"></canvas><div id="fishH" style="font-size:12px;opacity:.75;margin-top:6px"></div>';document.body.appendChild(u);return u;}
function fishStart(){if(FS.on)return;if(!(F.rod>0)){toast('Du brauchst eine Angel. Anglerin Wanda am Fluss südlich von Butterbühl schenkt dir eine.');return;}
  const s=fishSpot();if(!s){toast('Stell dich ans Ufer, mit Blick aufs Wasser.');return;}
  const bait=F.baitSel&&(F.bait||{})[F.baitSel]>0?F.baitSel:null;if(bait){F.bait[bait]--;}
  Object.assign(FS,{on:true,ph:'wait',t:0,spot:s,bait,wait:R(2.5,7)*(bait==='wurm'?.55:1)*(typeof WX!=='undefined'&&(WX.cur==='regen'||WX.cur==='gewitter')?.7:1),sp:null});
  player.rot=s.a;hero.rotation.y=s.a;state='fish';fishUI().hidden=false;for(const m of['f_barsch','f_hecht','f_wels','f_aal','f_flunder'])mdlLoad(m);
  FS.cam={d:typeof camDist==='number'?camDist:null};camYaw=s.a+Math.PI*.62;camPitch=.3;if(FS.cam.d!==null)camDist=Math.max(camDist,9);
  const g=new THREE.Group();g.position.set(s.x,-.95,s.z);world.add(g);P(G.sph,basic(0xff3a3a),g,0,.12,0,.14);P(G.sph,basic(0xffffff),g,0,-.02,0,.13);FS.bob=g;
  const lg=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3()]);FS.line=new THREE.Line(lg,new THREE.LineBasicMaterial({color:0xf0f0ff}));FS.line.frustumCulled=false;world.add(FS.line);
  burst(g.position.clone(),0x9ad8ff);sfx('swing',200);fishText('Ausgeworfen… warte auf einen Biss.',bait?`Köder: ${BAIT[bait].n} · noch ${F.bait[bait]}`:'Ohne Köder · Esc: aufhören');}
function fishText(t,h){fishUI();$('fishT').textContent=t;$('fishH').textContent=h||'';}
function fishEnd(msg){if(!FS.on)return;FS.on=false;if(FS.bob)world.remove(FS.bob);if(FS.line){world.remove(FS.line);FS.line.geometry.dispose();}if(FS.jump){world.remove(FS.jump.g);FS.jump=null;}
  $('fishUI').hidden=true;if(state==='fish')state='play';if(FS.cam&&FS.cam.d!==null)camDist=FS.cam.d;if(msg)toast(msg);}
function fishPress(){if(!FS.on)return;if(FS.ph==='wait'){FS.wait+=1.2;fishText('Zu früh! Der Schwimmer hat sich noch nicht bewegt.','Warte, bis er abtaucht.');return;}
  if(FS.ph==='bite'){FS.sp=fishRoll(FS.spot.w,FS.bait);const sp=FS.sp,rod=F.rod|0;FS.ph='reel';FS.t=0;FS.prog=.3;FS.hook=.5;FS.hv=0;FS.zone=.5;FS.zv=0;FS.zw=Math.max(.12,.28+ROD[rod].z-sp.r*.025);
    FS.fz=.6+sp.r*.35;FS.kg=Math.round(R(sp.kg[0],sp.kg[1])*10)/10;fishText(sp.r>=3?'Da hängt was Großes dran!':'Angebissen! Drillen!','Leertaste oder Maus halten: Haken nach rechts. Loslassen: nach links. Bleib im grünen Bereich.');sfx('zap');}}
function fishCatch(){const sp=FS.sp,kg=FS.kg;F.fishBook=F.fishBook||{};const b=F.fishBook[sp.id]||(F.fishBook[sp.id]={n:0,best:0});b.n++;const rec=kg>b.best;if(rec)b.best=kg;
  const sv=FS.spot,g=new THREE.Group();g.position.set(sv.x,-.5,sv.z);world.add(g);withMdl(sp.m,()=>{if(!g.parent)return;const m=fishTint(mdlClone(sp.m),sp);m.scale.setScalar(.6+Math.min(1.6,kg*.08));g.add(m);});
  if(sp.r>=2)g.add(glow(RAR[sp.r].h,3+sp.r));FS.jump={g,t:0,from:g.position.clone()};burst(g.position.clone(),0x9ad8ff);sfx('chime');
  FS.ph='card';fishCard(sp,kg,rec);if(!MDL[sp.m])withMdl(sp.m,()=>{if(FS.on&&FS.ph==='card'&&FS.sp===sp)fishCard(sp,kg,rec);});addXp(Math.round(xpNeed(player.lv)*(.01+sp.r*.012)));if(sp.L)setTimeout(()=>{if(typeof agBanner==='function')agBanner('LEGENDÄRER FANG',sp.n,RAR[sp.r].c,3.5);},300);}
function fishCard(sp,kg,rec){const u=fishUI(),eff=FEFF[sp.e].d;state='fish';
  let img='';try{if(typeof icr==='function'&&MDL[sp.m]){const r=icr();if(r){const m=fishTint(mdlClone(sp.m),sp),grp=new THREE.Group();m.rotation.y=Math.PI/2;grp.add(m);if(sp.m==='f_flunder')grp.rotation.x=1.15;ICR.sc.add(grp);grp.updateMatrixWorld(true);
    const bb=new THREE.Box3().setFromObject(grp),c=bb.getCenter(new THREE.Vector3()),s=bb.getSize(new THREE.Vector3()),hh=Math.max(s.y/2,s.x/2*96/220)*1.15,hw=hh*220/96,cam=ICR.cam;
    cam.left=-hw;cam.right=hw;cam.top=hh;cam.bottom=-hh;cam.position.set(c.x,c.y+.2,c.z+20);cam.lookAt(c);cam.updateProjectionMatrix();r.setSize(220,96,false);r.render(ICR.sc,cam);ICR.sc.remove(grp);img=r.domElement.toDataURL();}}}catch(e){}
  $('fishT').innerHTML=`<span style="color:${RAR[sp.r].c}">${RAR[sp.r].n}</span> · <b>${sp.n}</b> · ${kg} kg${rec?' · <span style="color:#7dff8a">Neuer Rekord!</span>':''}`;
  const C=$('fishC');C.style.display='none';let box=$('fishCard');if(!box){box=document.createElement('div');box.id='fishCard';u.insertBefore(box,$('fishH'));}
  box.style.display='block';box.innerHTML=(img?`<img src="${img}" style="width:220px;height:96px;filter:drop-shadow(0 0 10px ${RAR[sp.r].c})">`:'')+`<div style="font-size:13px;opacity:.85;margin:4px 0 8px">${eff}${sp.L?' · Trophäe fürs Fischbuch':''}</div>`+
    `<button class="btn" id="fkKeep">Behalten</button> <button class="btn" id="fkEat">Essen</button> <button class="btn" id="fkFree">Freilassen (+EP)</button>`;
  $('fishH').textContent='E: behalten · Q: essen · R: freilassen';
  const done=()=>{box.style.display='none';C.style.display='block';fishEnd();};
  $('fkKeep').onclick=()=>{F.fishBag=F.fishBag||[];if(F.fishBag.length>=20){toast('Dein Fischkorb ist voll (20). Verkauf welche bei Wanda.');return;}F.fishBag.push({id:sp.id,kg});fishBtn();save();done();};
  $('fkEat').onclick=()=>{fishEat(sp,kg);save();done();};
  $('fkFree').onclick=()=>{addXp(Math.round(xpNeed(player.lv)*(.01+sp.r*.01)));feed('Freigelassen. Der Fisch zwinkert dir zu.','#9ad8ff');save();done();};}
/* ---------- Essen: Fischmahlzeit ---------- */
const FB={t:0};IWT.buff=1e-9;
function fishBuff(st,name){RPG.eq.buff={id:-77,slot:'buff',r:0,name,st,lvl:1,val:0};FB.t=60;F.fishBuffT=Date.now()+60000;recomputeStats();}
function fishEat(sp,kg){const e=sp.e,mh=player.maxHp;flash('#7dffea',.25);sfx('chime');
  if(e==='heal1')player.hp=Math.min(mh,player.hp+2);else if(e==='heal2')player.hp=Math.min(mh,player.hp+4);else if(e==='heal3')player.hp=mh;
  else if(e==='mana')RPG.mp=maxMp();else if(e==='schild'){RPG.shieldHits=Math.max(RPG.shieldHits|0,3);RPG.shieldT=12;}else if(e==='xp')addXp(Math.round(xpNeed(player.lv)*.5));
  else{const td=Math.max(1,Math.round(totalDmg()*(e==='blitz'?.3:.2)));const st={regen:{regen:60},dmg:{dmg:td},blitz:{dmg:td},gold:{gold:40},tempo:{spd:25},krit:{krit:15},def:{def:12}}[e];if(st)fishBuff(st,'Fischmahlzeit: '+sp.n);}
  toast(`${sp.n} gegessen: ${FEFF[e].d}`);updHUD();}
/* ---------- Takt ---------- */
ANIM.angeln=dt=>{
  if(FB.t>0){FB.t-=dt;if(FB.t<=0&&RPG.eq.buff){delete RPG.eq.buff;recomputeStats();feed('Die Fischmahlzeit wirkt nicht mehr.','#9ad8ff');}}
  else if(RPG.eq.buff&&!(F.fishBuffT>Date.now())){delete RPG.eq.buff;recomputeStats();}
  if(FS.jump){const J=FS.jump;J.t+=dt;const k=Math.min(1,J.t/1.1),pp=player.pos;J.g.position.set(J.from.x+(pp.x-J.from.x)*k,J.from.y+Math.sin(k*Math.PI)*5+(pp.y+1.5-J.from.y)*k,J.from.z+(pp.z-J.from.z)*k);J.g.rotation.y+=dt*8;J.g.rotation.z=Math.sin(J.t*20)*.4;if(k>=1){world.remove(J.g);FS.jump=null;}}
  if(!FS.on)return;FS.t+=dt;const b=FS.bob,sv=FS.spot;
  if(FS.line&&b){const a=FS.line.geometry.attributes.position,pp=player.pos,ra=player.rot;a.setXYZ(0,pp.x+Math.sin(ra)*1.6,pp.y+3,pp.z+Math.cos(ra)*1.6);a.setXYZ(1,b.position.x,b.position.y+.15,b.position.z);a.needsUpdate=true;}
  if(FS.ph==='wait'){b.position.y=-.95+Math.sin(FS.t*2.2)*.05;if(Math.random()<dt*.6)b.position.x+=R(-.02,.02);
    if(FS.t>FS.wait){FS.ph='bite';FS.t=0;FS.win=.95+(F.rod|0)*.08;burst(b.position.clone(),0xffffff);sfx('mshot');fishText('!!! Er beißt! JETZT!','Leertaste, E oder Klick');}}
  else if(FS.ph==='bite'){b.position.y=-1.25+Math.sin(FS.t*30)*.1;if(FS.t>FS.win){FS.ph='wait';FS.t=0;FS.wait=R(2,5);fishText('Zu langsam… der Fisch ist weg. Warte auf den nächsten.','');}}
  else if(FS.ph==='reel'){const sp=FS.sp,hold=FS.hold;
    FS.hv+=(hold?2.6:-2.2)*dt;FS.hv*=Math.pow(.25,dt);FS.hook+=FS.hv*dt*1.6;if(FS.hook<0){FS.hook=0;FS.hv=0;}if(FS.hook>1){FS.hook=1;FS.hv=0;}
    FS.zv+=(Math.sin(FS.t*(1.1+sp.r*.35))*.9+R(-1,1)*(.6+sp.r*.5))*dt*FS.fz;if(Math.random()<dt*(.15+sp.r*.18))FS.zv+=R(-1,1)*(.25+sp.r*.12);FS.zv*=Math.pow(.4,dt);FS.zone+=FS.zv*dt;
    const hw=FS.zw/2;if(FS.zone<hw){FS.zone=hw;FS.zv=Math.abs(FS.zv);}if(FS.zone>1-hw){FS.zone=1-hw;FS.zv=-Math.abs(FS.zv);}
    const inZ=Math.abs(FS.hook-FS.zone)<hw;FS.prog+=(inZ?.2+(F.rod|0)*.015-sp.r*.012:-(.15+sp.r*.015))*dt;b.position.y=-1.05+Math.sin(FS.t*14)*.12;b.position.x=sv.x+Math.sin(FS.t*3)*.6;b.position.z=sv.z+Math.cos(FS.t*2.3)*.6;
    if(Math.random()<dt*4)burst(b.position.clone(),0x9ad8ff);
    const C=$('fishC'),g=C.getContext('2d'),W=C.width,Hh=C.height;g.clearRect(0,0,W,Hh);g.fillStyle='rgba(255,255,255,.08)';g.fillRect(0,8,W,26);
    g.fillStyle=inZ?'rgba(90,255,138,.55)':'rgba(90,255,138,.3)';g.fillRect((FS.zone-hw)*W,8,FS.zw*W,26);g.fillStyle=RAR[Math.min(sp.r,RAR.length-1)].c;g.fillRect(FS.zone*W-2,8,4,26);
    g.fillStyle='#fff';g.fillRect(FS.hook*W-3,2,6,38);g.fillStyle='#ffc83d';g.fillRect(0,44,W*Math.max(0,Math.min(1,FS.prog)),8);g.strokeStyle='rgba(255,255,255,.3)';g.strokeRect(0,44,W,8);
    if(FS.prog>=1)fishCatch();else if(FS.prog<=0){fishText('Die Schnur ist gerissen… der Fisch ist weg.','');setTimeout(()=>fishEnd(),900);FS.ph='lost';}}};
/* Eingaben */
addEventListener('keydown',e=>{if(!FS.on)return;if(e.code==='Escape'){fishEnd('Angel eingeholt.');e.preventDefault();return;}
  if(FS.ph==='card'){if(e.code==='KeyE')$('fkKeep').click();else if(e.code==='KeyQ')$('fkEat').click();else if(e.code==='KeyR')$('fkFree').click();e.preventDefault();e.stopImmediatePropagation();return;}
  if(e.code==='Space'||e.code==='KeyE'){if(!e.repeat)fishPress();FS.hold=true;e.preventDefault();e.stopImmediatePropagation();}},true);
addEventListener('keyup',e=>{if(e.code==='Space'||e.code==='KeyE')FS.hold=false;},true);
addEventListener('mousedown',e=>{if(!FS.on||FS.ph==='card'||(e.target&&e.target.closest&&e.target.closest('button')))return;fishPress();FS.hold=true;});
addEventListener('mouseup',()=>{FS.hold=false;});
/* „Angeln“ am Ufer anbieten */
const FI={i:{x:0,z:0,r:3.2,label:'Angeln',fn:()=>fishStart()},t:0,on:false};
ANIM.angelnHint=dt=>{FI.t-=dt;if(FI.t>0)return;FI.t=.3;const s=state==='play'&&!inInt()&&player.pos.x<1700&&!riding?fishSpot():null;
  if(s){FI.i.x=player.pos.x;FI.i.z=player.pos.z;if(!inter.includes(FI.i))inter.push(FI.i);}else{const k=inter.indexOf(FI.i);if(k>=0)inter.splice(k,1);}};
/* ---------- Fischkorb-Knopf und Anglerin Wanda ---------- */
Object.assign(NPC_MDL,{wanda:"npc_frau"});
function fishBtn(){if(!(F.fishBag&&F.fishBag.length)&&!F.rod)return;let bt=$('fishBtn');if(!bt){const ib=$('invBtn');if(!ib)return;bt=ib.cloneNode(false);bt.id='fishBtn';bt.textContent='Fische';bt.onclick=()=>fishBag();ib.parentNode.insertBefore(bt,ib.nextSibling);}}
function fishBag(sell){const rows=()=>{const L=(F.fishBag||[]).map((f,i)=>{const sp=fishSp(f.id),p=Math.round(sp.v*f.kg*(sp.r+1));return sell?{n:`${sp.n} · ${f.kg} kg`,c:RAR[sp.r].c,d:FEFF[sp.e].d,p:`Verkaufen ${p} G`,ok:()=>true,buy:()=>{player.gold+=p;F.fishBag.splice(i,1);}}
    :{n:`${sp.n} · ${f.kg} kg`,c:RAR[sp.r].c,d:FEFF[sp.e].d,p:'Essen',ok:()=>true,buy:()=>{F.fishBag.splice(i,1);fishEat(sp,f.kg);}};});
    if(sell&&L.length>1){const tot=(F.fishBag||[]).reduce((a,f)=>{const sp=fishSp(f.id);return a+Math.round(sp.v*f.kg*(sp.r+1));},0);L.unshift({n:'Alle verkaufen',c:'#ffc83d',d:`${F.fishBag.length} Fische`,p:tot+' G',ok:()=>true,buy:()=>{player.gold+=tot;F.fishBag=[];}});}return L;};
  agShopUI(sell?'Wanda kauft Fische':'Dein Fischkorb',sell?'Tschüss, Wanda':'Zumachen',rows);}
function fishBook(){const B=F.fishBook||{},got=FISH.filter(s=>B[s.id]).length;
  agShopUI(`Fischbuch · ${got}/${FISH.length}`,'Zuklappen',()=>FISH.map(s=>{const b=B[s.id],where=s.w==='any'?'überall':s.w==='fluss'?'Fluss':LAKE_N[+s.w.slice(3)],cond=[s.z==='nacht'?'nachts':s.z==='tag'?'tagsüber':'',s.x?s.x.map(x=>WX_N[x]||'klar').join('/'):''].filter(Boolean).join(', ');
    return{n:b?s.n:'???',c:b?RAR[s.r].c:'#777',d:`${RAR[s.r].n}${s.L?' · Legendärer Einzelfang':''} · ${where}${cond?' · '+cond:''}${b?` · ${b.n}× · Rekord ${b.best} kg`:''}`,p:b?'✓':'–',ok:()=>false,buy:()=>{}};}));}
function talkWanda(){const n='Anglerin Wanda';
  if(!F.rod){dialog([[n,'Moin! Du siehst aus, als hättest du noch nie \'nen Fisch an der Leine gehabt.'],[n,'Hier, nimm meine alte Holzangel. Stell dich ans Ufer, guck aufs Wasser und drück E.'],
      [n,'Wenn der Schwimmer abtaucht: zack, anschlagen! Dann halten, lockerlassen, halten. Immer im Grünen bleiben.'],[n,'Und wenn du mal einen Legendären siehst… sieben gibt es. Ich hab in vierzig Jahren zwei gefangen. Fast.']],()=>{F.rod=1;F.bait=F.bait||{};F.bait.wurm=(F.bait.wurm|0)+10;F.baitSel='wurm';toast('Holzangel und 10 Würmer erhalten!');fishBtn();save();});return;}
  agShopUI('Wandas Angelbude','Tschüss, Wanda',()=>{const out=[];for(let i=2;i<ROD.length;i++){if((F.rod|0)>=i)continue;out.push({n:ROD[i].n,c:RAR[ROD[i].r].c,d:`Größerer Fangbereich, schnellerer Drill, mehr seltene Fische`,p:ROD[i].p+' G',ok:()=>player.gold>=ROD[i].p&&(F.rod|0)===i-1,buy:()=>{player.gold-=ROD[i].p;F.rod=i;}});break;}
    for(const k in BAIT)out.push({n:`${BAIT[k].n} ×5 (hast ${(F.bait||{})[k]|0})${F.baitSel===k?' · ausgewählt':''}`,c:'#d8d0b0',d:BAIT[k].d,p:BAIT[k].p*5+' G',ok:()=>player.gold>=BAIT[k].p*5,buy:()=>{player.gold-=BAIT[k].p*5;F.bait=F.bait||{};F.bait[k]=(F.bait[k]|0)+5;F.baitSel=k;}});
    out.push({n:'Köder wechseln',c:'#d8d0b0',d:'Nimmt den nächsten Köder, den du hast (oder keinen).',p:'Wechseln',ok:()=>true,buy:()=>{const ks=[null,...Object.keys(BAIT).filter(k=>(F.bait||{})[k]>0)];const i=ks.indexOf(F.baitSel||null);F.baitSel=ks[(i+1)%ks.length];toast('Köder: '+(F.baitSel?BAIT[F.baitSel].n:'keiner'));}});
    out.push({n:'Fische verkaufen',c:'#ffc83d',d:`${(F.fishBag||[]).length} im Korb`,p:'Öffnen',ok:()=>true,buy:()=>setTimeout(()=>fishBag(true),0)});
    out.push({n:'Fischbuch',c:'#9ad8ff',d:'Alle Arten, wo und wann sie beißen, deine Rekorde',p:'Öffnen',ok:()=>true,buy:()=>setTimeout(fishBook,0)});return out;});}
const ANGLER={x:60,z:riverZ(60)-24};
{const _ba=buildAll;buildAll=function(...a){const r=_ba(...a);try{{const v=namedVillager(ANGLER.x,ANGLER.z,40,1.15,v=>{P(G.cyl,M('fRod',()=>lam({color:0x8a5a2a})),v,.45,1.6,.3,.03,2.6,.03).rotation.x=.5;P(G.cone,M('fHat',()=>lam({color:0xffc83a})),v,0,3.05,0,.55,.35,.55);});
  v.rotation.y=PI;npc('wanda','Anglerin Wanda',v,()=>talkWanda());}}catch(e){console.error(e);}setTimeout(fishBtn,500);return r;};}
