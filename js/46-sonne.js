/* Der Fluch der Sonnenfratze — 46-sonne.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Kapitel 11: Die Sonnenfratze =====
   Nach dem Olymp (Kapitel 10, ab Stufe 50): Eine Schattenmaske frisst sich in Sols Gesicht, die eigentliche Sonnenfratze.
   F.c8: 1 Sol ruft · 2 in der Sonnenstadt Aurelia · 3 Prüfungen (F.so.glut/spiegel/licht) · 4 Thron offen · 5 besiegt · 6 Kapitel fertig.
   Räume: „sonnenstadt“ (Aurelia, Hub mit Tempel, Türmen, drei Prüfungsplätzen) und „sonnenthron“ (Endkampf, drei Phasen).
   Göttliche Rüstung des Morgenrots (Set 'morgen'): Harnisch als Belohnung, Krone/Stab/Herz schmiedet Sol aus 1 Sonnensplitter + 8 Albtraumsplittern.
   Setbonus +7 % Schaden je Teil, mit allen vier „Morgenrot“: einmal alle 90 s überlebst du einen tödlichen Treffer mit halben Herzen und einer Lichtwelle. */
const SO_LV=50,N8S={au:'Hüterin Aurora',sol:'Sol Glutbart',fr:'Die Sonnenfratze'};
CHAP.push('Die Sonnenfratze');
Object.assign(NPC_MDL,{aurora:'npc_frau'});
const so8=()=>F.so||(F.so={});
const soD=f=>Math.max(1,Math.ceil(player.maxHp*f))/(1+player.lv*.035);
/* ---------- Göttliche Rüstung ---------- */
const GO_SET={robe:'Harnisch des Morgenrots',hut:'Krone des Morgenrots',stab:'Stab des Morgenrots',amu:'Herz des Morgenrots'};
const GO_ST={robe:{def:52,hp:25,regen:72,krit:10},hut:{hp:18,def:14,krit:14,mp:22},stab:{dmg:96,krit:24,hp:10,regen:48},amu:{mp:46,regen:90,dmg:12,gold:36}};
function goItem(slot){const it=makeItem(14,7,slot);it.st=Object.assign({},GO_ST[slot]);it.name=GO_SET[slot];it.set='morgen';it.lvl=14;it.val=80000;it.id=RPG.uid++;return it;}
{const _hm=hitMul;hitMul=function(e){return _hm(e)*(1+.07*setCount('morgen'));};}
{const _sl=stabLook;stabLook=function(it){if(it&&it.set==='morgen'&&it.slot==='stab')return'sonne';return _sl(it);};}
const MORGEN={cd:0};
{const _h=hurt;hurt=function(n){if(state!=='play'||setCount('morgen')<4||MORGEN.cd>0){_h(n);return;}player.hp+=1e5;_h(n);player.hp-=1e5;
  if(player.hp<=0){player.hp=Math.ceil(player.maxHp*.5);MORGEN.cd=90;flash('#fff2a8',.8);sfx('levelup');toast('Morgenrot! Das Licht lässt dich nicht fallen.');const c=player.pos;
    for(const e of enemies)if(e.hp>0&&e.type!=='static'&&Math.hypot(e.g.position.x-c.x,e.g.position.z-c.z)<12)spellHit(e,Math.round(totalDmg()*dmgMul()*4),e.g.position.clone());}updHUD();};}
/* ---------- Kapitel-Fluss ---------- */
function c8Obj(){switch(F.c8|0){case 1:return'Steig auf Sols Dach den Sonnenstrahl hinauf in die Sonnenstadt Aurelia.';case 2:return'Sprich in Aurelia mit Hüterin Aurora vor dem Sonnentempel.';
  case 3:{const s=so8();return`Besteh die drei Sonnenprüfungen: Glut ${s.glut?'✓':'○'}, Spiegel ${s.spiegel?'✓':'○'}, Licht ${s.licht?'✓':'○'}.`;}
  case 4:return'Der Weg zum Sonnenthron ist offen. Hinter dem Tempel wartet die Sonnenfratze.';case 5:return'Sprich mit Sol im Sonnenthron.';}return'Sol ist frei. Für immer Morgen.';}
{const _ql=questList;questList=function(){const q=_ql();if((F.c8|0)>=1)q.splice(0,0,{t:'Die Sonnenfratze',tag:'Hauptquest · Kapitel 11',done:(F.c8|0)>=6,d:c8Obj()});
  if((F.c8|0)>=6&&Object.keys(F.goEl||{}).length<4)q.push({t:'Die Rüstung des Morgenrots',tag:'Nebenquest · Aurelia',done:false,d:`Sol schmiedet aus 1 Sonnensplitter und 8 Albtraumsplittern je ein göttliches Teil (${Object.keys(F.goEl||{}).length}/4). Sonnensplitter gibt es für wiederholte Prüfungen, Albtraumsplitter an der Traumpforte.`});return q;};}
{const _qt=questTargets;questTargets=function(){const tq=trackedQ();const c=F.c8|0;if(tq&&tq.t==='Die Sonnenfratze'){if(c===1)return[[SOB.x,SOB.z]];return[];}return _qt();};}
{const _mf=markFor;markFor=function(id){if(id==='sol'&&solReady()&&player.lv>=SO_LV&&!(F.c8|0))return'!';if(id==='aurora'&&((F.c8|0)===2||(F.c8|0)===3&&soAll()||(F.c8|0)>=6))return'!';return _mf(id);};}
const solReady=()=>false;/* v4.2: Kapitel 11 entfernt */
const soAll=()=>{const s=so8();return!!(s.glut&&s.spiegel&&s.licht);};
{const _ts=talkSol;talkSol=function(){const c=F.c8|0;
  if(solReady()&&!c){if(player.lv<SO_LV){dialog([[N8S.sol,'Mmh … mir ist so komisch im Gesicht. Wie ein Schatten, der kitzelt.'],[N8S.sol,`Komm wieder, wenn du stärker bist, kleiner Zauberer. Stufe ${SO_LV}. Ich hab da so ein Gefühl.`]]);return;}
    if(WORLD.sun)setSunMood(WORLD.sun,'evil');
    dialog([[N8S.sol,'Fennick … hilf mir … etwas sitzt auf meinem Gesicht …'],[N.nar,'Sols Gesicht verzieht sich. Eine Maske aus Gold und Schatten frisst sich über seine Wangen: eine Fratze, die nicht ihm gehört.'],
      [N8S.sol,'Als Nimmersatt platzte, flog ein Splitter Dunkelheit zu mir hoch. Er hat sich festgebissen. Er ist die Fratze. Er war es immer schon, ganz am Anfang, als meine Träume gestohlen wurden.'],
      [N8S.sol,'Steig auf mein Dach. Ich lass einen Strahl herunter. Oben liegt Aurelia, die Stadt in meiner Krone. Hüterin Aurora weiß, was zu tun ist.'],[N.fen,'Eine Stadt auf der Sonne? Brauche ich Sonnencreme?'],[N8S.sol,'GRRR… Beeil dich!']],
      ()=>{F.c8=1;toast('Kapitel 11: Die Sonnenfratze');if(typeof agBanner==='function')agBanner('KAPITEL 11','Die Sonnenfratze','#ffd040',3.5);save();});return;}
  if(c>=1&&c<6){dialog(say(N8S.sol,c===1?'Der Strahl … auf meinem Dach … schnell …':'Aurelia … Aurora … die Prüfungen … GRRR … ich halte durch …'));return;}
  if(c>=6){dialog(say(N8S.sol,'Guten Morgen, Fennick. Diesmal wirklich. Und ich kitzle nicht mehr.'));return;}_ts();};}
/* Hinweis beim Erreichen von Stufe 50 */
ANIM.c8hint=()=>{if(F.c8T||state!=='play'||!solReady()||player.lv<SO_LV||(F.c8|0))return;F.c8T=1;toast('Sol Glutbart ruft dich von seinem Dach in Butterbühl. Etwas stimmt nicht mit seinem Gesicht.');};
/* ---------- Der Sonnenstrahl auf Sols Dach ---------- */
const SOB={x:50,z:-48};
function soBeamBuild(){if(!(F.c8|0))return;const y=H(SOB.x,SOB.z),gy=isFinite(y)?y:0,g=new THREE.Group();g.position.set(SOB.x,gy,SOB.z);world.add(g);
  P(G.cyl,new THREE.MeshBasicMaterial({color:0xffe080,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}),g,0,60,0,1.6,120,1.6);g.add(glow(0xffe080,8));SOB.g=g;
  inter.push({x:SOB.x,z:SOB.z,r:3,label:'Den Sonnenstrahl hinaufsteigen',fn:()=>{IR.rooms.sonnenstadt.out={x:SOB.x+3,z:SOB.z+3,ry:0};flash('#ffffff',1);sfx('wake');enterRoom('sonnenstadt');
    if((F.c8|0)===1){F.c8=2;setTimeout(()=>dialog([[N.nar,'Der Strahl hebt dich hoch, durch Wolken aus Gold, bis der Boden selbst zu leuchten beginnt. Aurelia: Türme aus Licht, ein Tempel mit goldener Kuppel.'],[N.fen,'Oh. Es ist warm. Sehr warm. Aber hübsch.']],save),900);}}});}
{const _ba=buildAll;buildAll=function(...a){const r=_ba(...a);try{soBeamBuild();}catch(e){console.error(e);}return r;};}
/* ---------- Himmelsfarben in Aurelia und im Thron ---------- */
function soSkyTex(top,bot){return tex('soSky'+top+bot,128,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,top);gr.addColorStop(1,bot);g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let i=0;i<40;i++){g.fillStyle=`rgba(255,250,230,${Math.random()*.35})`;g.beginPath();g.ellipse(Math.random()*w,h*.45+Math.random()*h*.5,10+Math.random()*30,4+Math.random()*8,0,0,7);g.fill();}});}
function soFloorTex(){return tex('soFloor',128,128,(g,w,h)=>{g.fillStyle='#e8c070';g.fillRect(0,0,w,h);g.strokeStyle='rgba(160,100,20,.45)';g.lineWidth=3;for(let i=0;i<=4;i++){g.beginPath();g.moveTo(i*32,0);g.lineTo(i*32,h);g.stroke();g.beginPath();g.moveTo(0,i*32);g.lineTo(w,i*32);g.stroke();}
  g.fillStyle='rgba(255,250,220,.6)';for(let i=0;i<4;i++)for(let k=0;k<4;k++){g.beginPath();g.arc(i*32+16,k*32+16,4,0,7);g.fill();}});}
{const _rt=regionTarget;regionTarget=function(){_rt();if(IR.on==='sonnenstadt'||IR.on==='sonnenthron'){const th=IR.on==='sonnenthron';tgt.fog.set(th?(SF.dark>0?'#1a0a0a':'#ff9a50'):'#ffe0a0');tgt.fn=th?40:70;tgt.ff=th?(SF.dark>0?70:220):300;}};}
/* ---------- Aurelia ---------- */
irRoom({id:'sonnenstadt',name:'Aurelia, die Sonnenstadt',w:150,d:150,h:80,fog:'#ffe0a0',wall:()=>soSkyTex('#ff9a3a','#fff0c0'),floor:soFloorTex,
  deco:(R_,g)=>{g.add(new THREE.HemisphereLight(0xfff4d0,0xc08a40,.45));const dl=new THREE.DirectionalLight(0xffffff,.35);dl.position.set(20,60,30);g.add(dl);
    const put=(m,x,z,s,ry)=>withMdl(m,()=>{const o=mdlClone(m);o.position.set(x,0,z);o.scale.setScalar(s||1);o.rotation.y=ry||0;g.add(o);});
    put('sonnentempel',0,-22,1.1);irCol(R_,0,-22,12.5);for(let i=0;i<10;i++){const a=i/10*TAU+.3;put('sonnenturm',Math.sin(a)*58,Math.cos(a)*58,1.2);irCol(R_,Math.sin(a)*58,Math.cos(a)*58,2.2);}
    const ring=(x,z,r,c)=>{const m=new THREE.Mesh(new THREE.RingGeometry(r-.5,r,64),new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide,transparent:true,opacity:.8,depthWrite:false}));m.rotation.x=-PI/2;m.position.set(x,.08,z);g.add(m);};
    ring(SOT.glut.x,SOT.glut.z,14,0xff6a1a);ring(SOT.spiegel.x,SOT.spiegel.z,16,0x9ad8ff);ring(SOT.licht.x,SOT.licht.z,22,0xfff2a8);
    for(const k of['glut','spiegel','licht']){const T_=SOT[k],lb=labelSprite(T_.n+(so8()[k]?' ✓':''),'#ffe27a',300);lb.position.set(T_.x,6,T_.z-(k==='licht'?0:0));lb.scale.multiplyScalar(.9);g.add(lb);
      const bz=P(G.cyl,M('soBraz',()=>lam({color:0x8a5a20})),g,T_.x,.6,T_.z,.8,1.2,.8);const fl=glow(T_.c,4);fl.position.set(T_.x,1.8,T_.z);g.add(fl);irCol(R_,T_.x,T_.z,1);
      inter.push({x:R_.x+T_.x,z:R_.z+T_.z+1.6,r:2.4,label:T_.n+(so8()[k]?' wiederholen':' beginnen'),fn:()=>soTrialStart(k)});}
    /* Spiegelrätsel */
    SPZ.meshes=[];for(let i=0;i<SPZ.m.length;i++){const[gx,gz]=SPZ.m[i],x=SOT.spiegel.x+gx*6,z=SOT.spiegel.z+gz*6;const holder=new THREE.Group();holder.position.set(x,0,z);g.add(holder);SPZ.meshes.push(holder);irCol(R_,x,z,1);
      withMdl('sonnenspiegel',()=>{const o=mdlClone('sonnenspiegel');holder.add(o);holder.userData.mir=o.getObjectByName('mirror')||o;spzApply();});
      inter.push({x:R_.x+x,z:R_.z+z+1.8,r:2.2,label:'Spiegel drehen',fn:()=>{if(SPZ.done&&so8().spiegel&&!SPZ.replay)return;SPZ.st[i]=(SPZ.st[i]+1)%4;sfx('clang');spzApply();}});}
    {const[sx,sz]=SPZ.s,[tx,tz]=SPZ.t;const src=P(G.oct,basic(0xfff2a8),g,SOT.spiegel.x+sx*6,2,SOT.spiegel.z+sz*6,.6,1,.6);const tg=P(G.oct,M('soTarget',()=>lam({color:0x5a6a8a,emissive:0x101830})),g,SOT.spiegel.x+tx*6,2,SOT.spiegel.z+tz*6,.9,1.6,.9);SPZ.tg=tg;SPZ.g=g;}
    irNpc(R_,'aurora',N8S.au,0,-6,PI,()=>talkAurora(),48);
    const gate=new THREE.Group();gate.position.set(0,0,-44);g.add(gate);P(G.torus,M('soGate',()=>basic(0xffd040)),gate,0,5,0,4,4,1.2);const gc=P(G.circ,new THREE.MeshBasicMaterial({color:0xff7a20,transparent:true,opacity:.7,side:THREE.DoubleSide}),gate,0,5,0,3.9,3.9,1);
    gate.add(glow(0xff9a30,14));R_.gate=gc;inter.push({x:R_.x,z:R_.z-42,r:3.5,label:'Zum Sonnenthron',fn:()=>{if((F.c8|0)<4){toast('Das Tor glüht, aber es lässt dich nicht durch. Erst die drei Prüfungen.');return;}
      if((F.c8|0)>=6){toast('Der Thron ist leer. Sol ist frei.');return;}IR.rooms.sonnenthron.out={x:R_.x,z:R_.z-38,ry:PI};leaveRoomQuiet();enterRoom('sonnenthron');}});},
  tick:(R_,dt)=>{soTrialTick(dt);if(R_.gate)R_.gate.material.opacity=(F.c8|0)>=4?.6+Math.sin(time*3)*.2:.25;}});
function leaveRoomQuiet(){const R_=IR.rooms[IR.on];if(!R_)return;R_.g.visible=false;IR.on=null;}
/* ---------- Hüterin Aurora ---------- */
function talkAurora(){const c=F.c8|0,n=N8S.au;
  if(c===2){dialog([[n,'Ein Mensch. In Aurelia. Mit Hut. Du musst Fennick sein, Sol hat die ganze Nacht von dir geschnarcht.'],[n,'Die Fratze sitzt im Sonnenthron hinter dem Tempel. Das Tor dorthin öffnet nur, wer die drei Sonnenprüfungen besteht.'],
      [n,'Die Glut: halte die Flammen aus. Die Spiegel: lenke das Licht ins Herz. Das Licht: fang die Funken, die vor dir fliehen.'],[n,'Und Fennick … die Fratze kämpft nicht fair. Sie wird sich teilen, sie wird das Licht ausknipsen. Bleib im Hellen.']],()=>{F.c8=3;save();toast('Besteh die drei Sonnenprüfungen');});return;}
  if(c===3){if(soAll()){dialog([[n,'Alle drei! Die Glut, der Spiegel, das Licht. Das Tor hinter dem Tempel steht offen.'],[n,'Geh. Und bring uns unseren Morgen zurück.']],()=>{F.c8=4;save();toast('Der Weg zum Sonnenthron ist offen!');});}
    else dialog(say(n,c8Obj()));return;}
  if(c===4||c===5){dialog(say(n,'Der Thron. Hinter dem Tempel. Sol zählt auf dich.'));return;}
  if(c>=6){goForgeUI();return;}dialog(say(n,'Willkommen in Aurelia.'));}
function goForgeUI(){F.goEl=F.goEl||{};const left=['hut','stab','amu'].filter(s=>!F.goEl[s]);
  agShopUI(`Sols Schmiede · Sonnensplitter: ${F.soSp|0} · Albtraumsplitter: ${F.nmSp|0}`,'Danke, Aurora',()=>left.filter(s=>!F.goEl[s]).map(s=>({n:GO_SET[s],c:RAR[7].c,d:`Göttlich · ${SLOTS[s].n} · Teil der Rüstung des Morgenrots · ${statLines({st:GO_ST[s]}).join(', ')}`,p:'1 Sonnensplitter + 8 Albtraumsplitter',
    ok:()=>(F.soSp|0)>=1&&(F.nmSp|0)>=8&&!F.goEl[s],buy:()=>{F.soSp--;F.nmSp-=8;F.goEl[s]=1;const it=goItem(s);addItem(it);flash('#fff2a8',.6);sfx('levelup');if(typeof agBanner==='function')agBanner('GÖTTLICH',GO_SET[s],'#fff2a8',3.5);}})).concat(
    left.length?[]:[{n:'Die Rüstung des Morgenrots ist vollständig.',c:'#fff2a8',d:'',p:'—',ok:()=>false,buy:()=>{}}]));}
/* ---------- Die drei Prüfungen ---------- */
const SOT={glut:{n:'Prüfung der Glut',x:-42,z:12,c:0xff6a1a},spiegel:{n:'Prüfung der Spiegel',x:42,z:12,c:0x9ad8ff},licht:{n:'Prüfung des Lichts',x:0,z:40,c:0xfff2a8}};
const ST={on:null,t:0,list:[],wisps:[],n:0};
/* Spiegelrätsel: Quelle schießt nach Osten, Spiegel '/' (0), blockiert (1), '\' (2), blockiert (3). Lösung: 0, 2, 2 */
const SPZ={s:[-2,1],t:[-2,-3],m:[[1,1],[1,-1],[-2,-1]],st:[2,1,0],meshes:[],beam:[],done:false};
function spzApply(){for(let i=0;i<SPZ.meshes.length;i++){const h=SPZ.meshes[i];const mir=h.userData.mir;if(mir)mir.rotation.y=[-PI/4,0,PI/4,PI/2][SPZ.st[i]];}spzBeam();}
function spzBeam(){if(!SPZ.g)return;for(const b of SPZ.beam)SPZ.g.remove(b);SPZ.beam=[];let[x,z]=SPZ.s,dx=1,dz=0,hit=false;const pts=[[x,z]];
  for(let step=0;step<20;step++){x+=dx;z+=dz;if(x===SPZ.t[0]&&z===SPZ.t[1]){pts.push([x,z]);hit=true;break;}const mi=SPZ.m.findIndex(m=>m[0]===x&&m[1]===z);
    if(mi>=0){pts.push([x,z]);const s=SPZ.st[mi];if(s===1||s===3)break;if(s===0){[dx,dz]=[dz,dx].map(v=>-v);}else{[dx,dz]=[dz,dx];}continue;}if(Math.abs(x)>4||Math.abs(z)>5){pts.push([x,z]);break;}}
  const C=SOT.spiegel,mat=new THREE.MeshBasicMaterial({color:hit?0xffe060:0xfff2c0,transparent:true,opacity:.75,blending:THREE.AdditiveBlending,depthWrite:false});
  for(let i=0;i<pts.length-1;i++){const[a,b]=[pts[i],pts[i+1]],ax=C.x+a[0]*6,az=C.z+a[1]*6,bx=C.x+b[0]*6,bz=C.z+b[1]*6,L=Math.hypot(bx-ax,bz-az);const m=new THREE.Mesh(G.box,mat);
    m.scale.set(.18,.18,L);m.position.set((ax+bx)/2,2.2,(az+bz)/2);m.rotation.y=Math.atan2(bx-ax,bz-az);SPZ.g.add(m);SPZ.beam.push(m);}
  if(SPZ.tg)SPZ.tg.material=hit?basic(0xffe060):M('soTarget',()=>lam({color:0x5a6a8a,emissive:0x101830}));
  if(hit&&!SPZ.done){SPZ.done=true;soTrialWin('spiegel');}}
function soTrialStart(k){if(ST.on){toast('Erst die laufende Prüfung beenden.');return;}const T_=SOT[k],R_=IR.rooms.sonnenstadt;
  if(so8()[k]&&!soCanReplay(k)){toast('Diese Prüfung kannst du erst in ein paar Minuten wiederholen.');return;}
  if(k==='spiegel'){SPZ.done=false;SPZ.replay=!!so8()[k];SPZ.st=[2,1,0].sort(()=>Math.random()-.5);if(SPZ.st.join()==='0,2,2')SPZ.st=[2,1,0];spzApply();toast('Dreh die Spiegel (E), bis der Lichtstrahl das dunkle Herz trifft.');return;}
  ST.on=k;ST.t=0;ST.n=0;ST.list=[];ST.wisps=[];ST.mk=0;
  if(k==='glut')toast('Prüfung der Glut: Halte 40 Sekunden im Ring durch! Flammen fallen vom Himmel.');
  else{toast('Prüfung des Lichts: Fang die sechs Lichtfunken in 60 Sekunden!');for(let i=0;i<6;i++){const a=i/6*TAU,s=glow(0xfff2a8,2.6);s.position.set(R_.x+T_.x+Math.sin(a)*10,1.6,R_.z+T_.z+Math.cos(a)*10);world.add(s);ST.wisps.push({s,v:new THREE.Vector3()});}}}
function soCanReplay(k){const c=(F.soCd||{})[k]||0;return Date.now()>c;}
function soTrialWin(k){const first=!so8()[k];so8()[k]=1;F.soCd=F.soCd||{};F.soCd[k]=Date.now()+8*60000;flash('#fff2a8',.5);sfx('levelup');
  if(first){toast(`${SOT[k].n} bestanden!`);if(typeof agBanner==='function')agBanner('PRÜFUNG BESTANDEN',SOT[k].n,'#ffe27a',3);}
  else{F.soSp=(F.soSp|0)+1;toast(`${SOT[k].n} erneut bestanden: +1 Sonnensplitter`);}grant(Math.round(xpNeed(player.lv)*.08),800,'');save();}
function soTrialFail(msg){toast(msg);soTrialClear();}
function soTrialClear(){for(const e of ST.list)if(e.hp>0){e.hp=0;world.remove(e.g);}for(const w of ST.wisps)world.remove(w.s);ST.list=[];ST.wisps=[];ST.on=null;}
function soTrialTick(dt){if(!ST.on||state!=='play')return;const k=ST.on,T_=SOT[k],R_=IR.rooms.sonnenstadt,cx=R_.x+T_.x,cz=R_.z+T_.z,pp=player.pos,d=Math.hypot(pp.x-cx,pp.z-cz);ST.t+=dt;
  if(k==='glut'){if(d>15){soTrialFail('Du hast den Ring verlassen. Die Glut erlischt. Versuch es noch einmal.');return;}
    ST.mk-=dt;if(ST.mk<=0){ST.mk=Math.max(.45,1.1-ST.t*.015);const x=pp.x+R(-3,3),z=pp.z+R(-3,3);if(typeof dyMark==='function')dyMark(x,0,z,2.6,1);
      setTimeout(()=>{if(ST.on!=='glut')return;burst(new THREE.Vector3(x,1,z),0xff6a1a);sfx('boom');if(Math.hypot(player.pos.x-x,player.pos.z-z)<2.8)hurt(soD(.1));},1000);}
    if(ST.list.filter(e=>e.hp>0).length<3&&Math.random()<dt*.6){const a=R(0,TAU),e=goblinE(cx+Math.sin(a)*12,cz+Math.cos(a)*12,'glut');if(typeof rpgEnemy==='function')rpgEnemy(e);
      e.hp=e.max=Math.round(Math.max(1,totalDmg()*dmgMul())*4);e.noRespawn=1;e.aggro=1;e.aggroT=1e9;ST.list.push(e);}
    if(ST.t>=40){soTrialClear();soTrialWin('glut');}}
  else if(k==='licht'){if(ST.t>60){soTrialFail('Die Funken sind entwischt. Versuch es noch einmal.');return;}
    for(let i=ST.wisps.length-1;i>=0;i--){const w=ST.wisps[i],p=w.s.position,dx=p.x-pp.x,dz=p.z-pp.z,dd=Math.hypot(dx,dz)||1;
      if(dd<1.8){world.remove(w.s);ST.wisps.splice(i,1);ST.n++;sfx('chime');feed(`Lichtfunke ${ST.n}/6`,'#fff2a8');continue;}
      if(dd<7){w.v.x+=dx/dd*14*dt;w.v.z+=dz/dd*14*dt;}w.v.x+=R(-6,6)*dt;w.v.z+=R(-6,6)*dt;w.v.multiplyScalar(Math.pow(.35,dt));const sp=Math.hypot(w.v.x,w.v.z),mx=6.2;if(sp>mx)w.v.multiplyScalar(mx/sp);
      p.x+=w.v.x*dt;p.z+=w.v.z*dt;const ox=p.x-cx,oz=p.z-cz,od=Math.hypot(ox,oz);if(od>20){p.x=cx+ox/od*20;p.z=cz+oz/od*20;w.v.multiplyScalar(-.5);}p.y=1.6+Math.sin(time*4+i)*.4;}
    if(!ST.wisps.length){soTrialClear();soTrialWin('licht');}}}
/* ---------- Der Sonnenthron: Endkampf ---------- */
const SF={e:null,dark:0,fakes:[],zones:[],beam:null,n:0};
irRoom({id:'sonnenthron',name:'Der Sonnenthron',w:72,d:72,h:50,fog:'#ff9a50',wall:()=>soSkyTex('#3a0a0a','#ff7a20'),floor:soFloorTex,
  deco:(R_,g)=>{g.add(new THREE.HemisphereLight(0xffe0b0,0x803010,.55));const ring=new THREE.Mesh(new THREE.RingGeometry(28,29,72),new THREE.MeshBasicMaterial({color:0xffd040,side:THREE.DoubleSide,transparent:true,opacity:.7}));ring.rotation.x=-PI/2;ring.position.y=.07;g.add(ring);
    for(let i=0;i<8;i++){const a=i/8*TAU;withMdl('sonnenturm',()=>{const o=mdlClone('sonnenturm');o.position.set(Math.sin(a)*31,0,Math.cos(a)*31);o.scale.setScalar(.8);g.add(o);});}},
  enter:(R_)=>{if((F.c8|0)===4)setTimeout(()=>sfSpawn(R_),1200);else if((F.c8|0)===5)setTimeout(()=>sfFreed(R_),600);},leave:()=>sfClear()});
function sfSpawn(R_){if(SF.e||IR.on!=='sonnenthron')return;const pd=Math.max(1,totalDmg()*dmgMul());
  const e=mdlEnemy('sonnenfratze',R_.x,R_.z-10,{kind:'sfr',name:N8S.fr,hp:Math.max(60000,Math.round(pd*600)),r:4.5,hitY:4.5,speed:3,dmg:3,xp:Math.round(xpNeed(player.lv)*2),gold:8000,ai:sfAI,elite:1,noRespawn:1,aggro:1,aggroT:1e9,fbH:8,fbW:5});
  e.noDyn=1;e.cd=3;e.st='float';e.t=0;e.combo=0;e.hitsT=[];e.gcd=8;e.ph=1;SF.e=e;withMdl('sonnenfratze',()=>{const c=e.g.children.filter(o=>o.type==='Group'||o.type==='Object3D').pop();if(c)c.scale.setScalar(1.6);});
  const aura=glow(0xffa030,16);aura.position.y=5;e.g.add(aura);showBoss(e);CB.shake=Math.max(CB.shake,1);sfx('roar');
  dialog([[N8S.fr,'HAHAHA! Ein Hut! Ein kleiner Hut will mir mein Gesicht wegnehmen!'],[N8S.fr,'Ich bin die Fratze. Ich war in jedem Albtraum, den Sol je hatte. Ich bin, was übrig bleibt, wenn das Licht müde wird.'],[N.fen,'Dann wird es Zeit, dass du schlafen gehst.']]);}
function sfAI(e,dt){const p=e.g.position,pp=player.pos,dx=pp.x-p.x,dz=pp.z-p.z,dist=Math.hypot(dx,dz)||1;e.t+=dt;e.cd-=dt;e.gcd-=dt;
  const ph=e.hp>e.max*.66?1:e.hp>e.max*.33?2:3;if(ph!==e.ph){e.ph=ph;flash(ph===2?'#ffd040':'#3a0a0a',.6);sfx('roar');CB.shake=Math.max(CB.shake,1);
    toast(ph===2?'Die Fratze spaltet sich! Nur die echte Maske glüht in den Augen.':'Sonnenfinsternis! Bleib in den hellen Kreisen!');}
  e.g.rotation.y=Math.atan2(dx,dz);
  if(e.st==='tired'){p.y+=(0-p.y)*Math.min(1,dt*4);if(e.t>3.2){e.st='float';e.t=0;}return;}
  p.y+=((e.st==='float'?3.2:2.2)+Math.sin(time*1.4)*.5-p.y)*Math.min(1,dt*2);
  /* Glutpanzer gegen Gier */
  e.hitsT=e.hitsT.filter(t=>time-t<2.5);if(e.st!=='guard'&&e.hitsT.length>=6&&e.gcd<=0){e.st='guard';e.t=0;e.shield=true;e.hitsT=[];if(typeof dyMark==='function')dyMark(p.x,0,p.z,9,2.4);toast('Glutpanzer! Raus aus dem Ring!');}
  if(e.st==='guard'){if(e.t>2.4){e.st='float';e.shield=false;e.gcd=10;sfx('boom');CB.shake=Math.max(CB.shake,.7);if(Math.hypot(pp.x-p.x,pp.z-p.z)<9.4){hurt(soD(.18));if(typeof dyKnock==='function')dyKnock(p.x,p.z,22);}}return;}
  if(dist>10){p.x+=dx/dist*e.speed*dt;p.z+=dz/dist*e.speed*dt;}else if(dist<6){p.x-=dx/dist*e.speed*dt;p.z-=dz/dist*e.speed*dt;}constrain(p);
  if(e.cd<=0){e.combo++;if(e.combo%4===0){e.st='tired';e.t=0;e.cd=4.2;toast('Die Fratze sinkt erschöpft herab. Jetzt!');e.stun=0;return;}
    const pool=ph===1?['strahl','flammen','kranz']:ph===2?['flammen','kranz','spiegel','schwerter']:['finster','flammen','schwerter','kranz','finster'];const a=pick(pool);e.cd=(ph===3?2.2:2.8);sfAttack(e,a);}}
function sfAttack(e,a){const R_=IR.rooms.sonnenthron,p=e.g.position,pp=player.pos;
  if(a==='flammen'){for(let v=0;v<2;v++)setTimeout(()=>{if(SF.e!==e||e.hp<=0)return;const from=p.clone().setY(p.y+4.5),base=leadDir(from,20,1),n=e.ph>=2?11:8;for(let k=0;k<n;k++)enemyShot(from,base.clone().applyAxisAngle(_UPV,(k-(n-1)/2)*.14).multiplyScalar(20),0xffa030,1.3,0,soD(.09));sfx('mshot');},v*500);}
  else if(a==='kranz'){const cx=pp.x,cz=pp.z;for(let k=0;k<8;k++){const an=k/8*TAU,x=cx+Math.sin(an)*4.5,z=cz+Math.cos(an)*4.5;if(typeof dyMark==='function')dyMark(x,0,z,2.4,1.1);
      setTimeout(()=>{if(SF.e!==e)return;burst(new THREE.Vector3(x,1,z),0xff7a20);if(Math.hypot(player.pos.x-x,player.pos.z-z)<2.6)hurt(soD(.12));},1100);}sfx('zap');if(!SF.kT){SF.kT=1;toast('Flammenkranz! Bleib in der Mitte stehen.');}}
  else if(a==='strahl'){const s=Math.random()<.5?1:-1,dx=pp.x-p.x,dz=pp.z-p.z,l=Math.hypot(dx,dz)||1,px=-dz/l,pz=dx/l;
    const m=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,1,10,1,true),new THREE.MeshBasicMaterial({color:0xffe060,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));m.visible=false;world.add(m);
    SF.beam={t:0,m,a:new THREE.Vector3(pp.x-px*s*22,0,pp.z-pz*s*22),b:new THREE.Vector3(pp.x+px*s*22,0,pp.z+pz*s*22),hit:0};sfx('zap');if(!SF.bT){SF.bT=1;toast('Sonnenstrahl! Spring oder roll durch.');}}
  else if(a==='spiegel'){if(SF.fakes.some(f=>f.hp>0)){sfAttack(e,'flammen');return;}for(let k=0;k<2;k++){const an=R(0,TAU),x=R_.x+Math.sin(an)*14,z=R_.z+Math.cos(an)*14;
      const f=mdlEnemy('sonnenfratze',x,z,{kind:'sfFake',name:'Spiegelfratze',hp:1e9,r:3,hitY:3,dmg:2,ai:(o,dt)=>{o.t=(o.t||0)+dt;o.g.position.y=2.5+Math.sin(time*2+k)*.5;const q=o.g.position;o.g.rotation.y=Math.atan2(player.pos.x-q.x,player.pos.z-q.z);
        if((o.cd=(o.cd||1.5)-dt)<=0){o.cd=1.8;const from=q.clone().setY(q.y+3);enemyShot(from,leadDir(from,16,1).multiplyScalar(16),0xffd060,1,0,soD(.07));}if(o.t>9){o.hp=0;world.remove(o.g);}},noRespawn:1,aggro:1,aggroT:1e9,fbH:6,fbW:4});
      f.shield=true;f.noDyn=1;withMdl('sonnenfratze',()=>{const c=f.g.children.filter(o=>o.type==='Group'||o.type==='Object3D').pop();if(c){c.scale.setScalar(1.1);c.traverse(o=>{if(o.isMesh&&/glow_sfeye/.test(o.material.name||'')){o.material=basic(0x3a2a20);}});}});SF.fakes.push(f);}}
  else if(a==='schwerter'){const dx=pp.x-p.x,dz=pp.z-p.z,l=Math.hypot(dx,dz)||1;for(let k=0;k<6;k++){const x=p.x+dx/l*(4+k*3.2),z=p.z+dz/l*(4+k*3.2);setTimeout(()=>{if(SF.e!==e)return;if(typeof dyMark==='function')dyMark(x,0,z,2.2,.8);
      setTimeout(()=>{if(SF.e!==e)return;const s=P(G.box,basic(0xfff2a8),world,x,1.6,z,.3,3.2,.3);setTimeout(()=>world.remove(s),300);burst(new THREE.Vector3(x,1,z),0xfff2a8);if(Math.hypot(player.pos.x-x,player.pos.z-z)<2.4)hurt(soD(.11));},800);},k*160);}}
  else if(a==='finster'){if(SF.dark>0){sfAttack(e,'flammen');return;}SF.dark=10;SF.zones=[];for(let k=0;k<3;k++){const an=k/3*TAU+R(0,1),x=R_.x+Math.sin(an)*12,z=R_.z+Math.cos(an)*12;
      const m=new THREE.Mesh(new THREE.CircleGeometry(4,40),new THREE.MeshBasicMaterial({color:0xfff2a8,transparent:true,opacity:.55,depthWrite:false}));m.rotation.x=-PI/2;m.position.set(x,.1,z);world.add(m);const gl=glow(0xfff2a8,8);gl.position.set(x,2,z);world.add(gl);SF.zones.push({x,z,m,gl});}
    if(!SF.fT){SF.fT=1;toast('Sonnenfinsternis! Draußen im Dunkeln brennt es. Bleib in den hellen Kreisen.');}}}
{const _oh=onHit;onHit=function(e,v,crit){const r=_oh.apply(this,arguments);if(e&&e===SF.e)e.hitsT.push(time);return r;};}
ANIM.sonnenfratze=dt=>{const B=SF.beam;if(B){B.t+=dt;const e=SF.e;if(!e||IR.on!=='sonnenthron'){world.remove(B.m);SF.beam=null;}else if(B.t>1.1){const k=Math.min(1,(B.t-1.1)/1.6),p=_tv.lerpVectors(B.a,B.b,k),ep=e.g.position.clone().setY(e.g.position.y+4.5),dir=p.clone().sub(ep),L=dir.length();
      B.m.visible=true;B.m.position.copy(ep).addScaledVector(dir,.5);B.m.scale.set(1,L,1);B.m.quaternion.setFromUnitVectors(_UPV,dir.normalize());if(Math.random()<.7)burst(p.clone().setY(.4),0xffe060);
      if(!B.hit&&Math.hypot(player.pos.x-p.x,player.pos.z-p.z)<2.4&&player.pos.y<1.3){B.hit=1;hurt(soD(.22));}if(k>=1){world.remove(B.m);SF.beam=null;}}}
  if(SF.dark>0){SF.dark-=dt;const inZ=SF.zones.some(z=>Math.hypot(player.pos.x-z.x,player.pos.z-z.z)<4);SF.burnT=(SF.burnT||0)-dt;
    if(!inZ&&state==='play'&&SF.burnT<=0){SF.burnT=1;hurt(soD(.06));}if(SF.dark<=0){for(const z of SF.zones){world.remove(z.m);world.remove(z.gl);}SF.zones=[];}}
  const e=SF.e;if(e&&e.hp<=0&&!SF.won){SF.won=1;sfWin();}};
function sfClear(){if(SF.e&&SF.e.hp>0){SF.e.hp=0;world.remove(SF.e.g);}for(const f of SF.fakes)if(f.hp>0){f.hp=0;world.remove(f.g);}SF.fakes=[];if(SF.beam){world.remove(SF.beam.m);SF.beam=null;}
  for(const z of SF.zones){world.remove(z.m);world.remove(z.gl);}SF.zones=[];SF.dark=0;SF.e=null;SF.won=0;if(activeBoss&&(activeBoss.kind==='sfr')){activeBoss=null;$('boss').hidden=true;}}
function sfWin(){for(const f of SF.fakes)if(f.hp>0){f.hp=0;world.remove(f.g);}SF.fakes=[];SF.dark=0;for(const z of SF.zones){world.remove(z.m);world.remove(z.gl);}SF.zones=[];
  flash('#ffffff',1);sfx('levelup');CB.slow=.25;CB.slowT=1.2;F.c8=5;save();setTimeout(()=>{SF.e=null;SF.won=0;sfFreed(IR.rooms.sonnenthron);},1500);}
function sfFreed(R_){if(SF.sol)return;const sb=sunBeast('happy',2.2,false);sb.g.position.set(R_.x,9,R_.z-14);SF.sol=sb;
  dialog([[N.nar,'Die Fratze zerspringt wie Glas in der Sonne. Tausend Splitter, und jeder davon verglüht, bevor er den Boden berührt.'],[N8S.sol,'Ahhh … mein Gesicht. Mein eigenes Gesicht. Weißt du, wie lange ich das nicht mehr gespürt habe?'],
    [N8S.sol,'Fennick. Ich schulde dir einen Morgen. Nein: alle Morgen. Nimm das hier. Ich hab es aus meinem ersten Sonnenaufgang geschmiedet.'],[N8S.sol,'Und wenn du mehr willst: Aurora schmiedet mit meinem Licht, wenn du ihr Sonnensplitter und Albtraumsplitter bringst.']],
    ()=>{F.c8=6;F.goEl=F.goEl||{};F.goEl.robe=1;addItem(goItem('robe'));if(WORLD.sun)setSunMood(WORLD.sun,'happy');grant(Math.round(xpNeed(player.lv)*3),10000,'Kapitel 11 abgeschlossen: Die Sonnenfratze');
      if(typeof agBanner==='function')agBanner('GÖTTLICH','Harnisch des Morgenrots','#fff2a8',4);save();
      setTimeout(()=>{if(SF.sol){world.remove(SF.sol.g);SF.sol=null;}const E=$('end');if(!E)return;E.querySelector('h1').textContent='Für immer Morgen';
        E.querySelector('p').textContent='Sol Glutbart scheint wieder mit seinem eigenen Gesicht. In Butterbühl stehen die Leute früher auf als sonst, nur um ihm zuzusehen. Und Fennick? Der hat jetzt einen Harnisch aus Morgenrot und einen Sonnenbrand.';E.hidden=false;state='menu';},2500);});}
if(0)MAP_POI.push(['Sonnenstrahl (Kapitel 11)',SOB.x,SOB.z,'city']);
