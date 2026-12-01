/* Der Fluch der Sonnenfratze — 82-weltentraeger.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Kapitel 15: Der Weltenträger (v4.15) =====
   Nach dem Olymp (ab Stufe 75): Hermes bringt Fennick hinab in den Tartaros. Dort wartet Kronos, der Vater des Zeus, König der Titanen und Herr der Zeit.
   Kronos hat einst seine Kinder verschlungen. Deshalb kämpft er mit den Kräften von Zeus, Poseidon, Hades und Ares (Angriffe und Geschossmuster aus dem Götterkampf)
   und dazu mit der Zeit selbst: Sense, Zeitstopp (goldene Kreise schützen), Sanduhr (zerstören, sonst spult er sein Leben zurück) und Verschlingen (Sog).
   Danach bricht der Tartaros. Ohne Träger zerfällt die Welt, Fennick tritt in die Mitte, und aus den zwölf Splittern entsteht die Rüstung des Weltenträgers.
   F.wt: 0 offen · 1 Hermes hat erzählt · 2 Weg in den Tartaros offen · 4 Kapitel fertig, Fennick ist der Weltenträger (F.wtGod).
   Rüstung des Weltenträgers (Seltenheit „Weltenträger“, über Göttlich): vier Teile, jeder Wert liegt über dem besten anderen Gegenstand im Spiel
   und wächst ab Stufe 75 mit jeder Stufe um 3 %. Goldfund gibt nur das Herz der Welt (45 %, wächst nicht), sonst könnte man sich alles kaufen. Setbonus mit allen vier: +40 % Schaden, −30 % Schaden, alle 6 s ein Herz.
   Göttergestalt: Heiligenschein, goldene Aura, Fliegen ohne Flügel. Danach Abspann, dann als Gott weiterspielen oder Neues Spiel+. */
const WT_LV=75,NK='Kronos, Verschlinger der Zeit';
{const _ff=freshFlags;freshFlags=function(){return Object.assign(_ff(),{wt:0,wtGod:0});};}
RAR.push({n:'Weltenträger',c:'#7affe0',h:0x7affe0,a:5,m:8});const WT_R=RAR.length-1;
/* ---------- Rüstung des Weltenträgers ---------- */
const WT_N={stab:'Weltenachse',hut:'Krone des Weltenträgers',robe:'Mantel des Weltenträgers',amu:'Herz der Welt'};
const WT_K=['dmg','hp','mp','def','krit','regen','spd','gold'];
let WT_BASE=null;
function wtBase(){if(WT_BASE)return WT_BASE;const best={},all={};const take=(slot,st)=>{if(!st)return;best[slot]=best[slot]||{};for(const k in st){const v=+st[k]||0;best[slot][k]=Math.max(best[slot][k]||0,v);all[k]=Math.max(all[k]||0,v);}};
  try{for(const id in DIV)take(DIV[id].slot,DIV[id].st);}catch(e){}try{for(const s in GO_ST)take(s,GO_ST[s]);}catch(e){}
  try{take('stab',weltenspalter().st);}catch(e){}take('stab',{dmg:95,krit:30,spd:15,hp:12,regen:80});
  const uid=RPG.uid;for(const s of['stab','hut','robe','amu'])for(let i=0;i<60;i++){try{take(s,makeItem(14,Math.min(7,RAR.length-2),s).st);}catch(e){}}RPG.uid=uid;
  WT_BASE={};for(const s of['stab','hut','robe','amu']){const o={};for(const k of WT_K){const own=(best[s]||{})[k]||0,glob=all[k]||0;
      let v=own?own*1.5+4:glob*.4+3;if(k==='spd')v=Math.min(v,12);if(k==='krit')v=Math.min(v,25);if(k==='gold')v=s==='amu'?45:0;if(v>0)o[k]=Math.ceil(v);}WT_BASE[s]=o;}return WT_BASE;}
function wtStats(slot){const b=wtBase()[slot],f=1+.03*Math.max(0,player.lv-WT_LV),o={};for(const k of WT_K)if(b[k])o[k]=Math.ceil(b[k]*(k==='spd'||k==='krit'||k==='gold'?1:f));return o;}
function wtItem(slot){const it={id:RPG.uid++,slot,r:WT_R,wt:1,set:'welt',name:WT_N[slot],st:wtStats(slot),lvl:20,val:500000};if(slot==='stab'&&player.cls==='ritter')it.kind='schwert';return it;}
const wtCount=()=>Object.values(RPG.eq||{}).filter(it=>it&&it.wt).length;
{const _sl=stabLook;stabLook=function(it){if(it&&it.wt&&it.slot==='stab'&&!it.kind)return'sonne';return _sl(it);};}
{const _il=itemLook;itemLook=function(it){if(it&&it.wt&&it.slot==='robe')return'rb:8';return _il(it);};}
if(typeof RB_LOOK!=='undefined')RB_LOOK[8]={c:0xf4fff8,t:0x7affe0,deco:'stern'};
{const _hm=hitMul;hitMul=function(e){return _hm(e)*(wtCount()>=4?1.4:1);};}
{const _mi=mitigate;mitigate=function(n){const v=_mi(n);return v>0&&wtCount()>=4?v*.7:v;};}
/* Werte wachsen mit der Stufe */
let WTU={t:0,h:0};
ANIM.weltRuestung=dt=>{if(!F||state==='title')return;WTU.t+=dt;if(WTU.t<2)return;const step=WTU.t;WTU.t=0;let ch=false;
  for(const it of[...(RPG.inv||[]),...Object.values(RPG.eq||{})])if(it&&it.wt){const s=wtStats(it.slot);if(JSON.stringify(s)!==JSON.stringify(it.st)){it.st=s;ch=true;}}
  if(ch)recomputeStats();
  if(wtCount()>=4&&state==='play'){WTU.h+=step;if(WTU.h>=6){WTU.h=0;if(player.hp<player.maxHp){player.hp=Math.min(player.maxHp,player.hp+1);updHUD();}}}};
/* ---------- Der Tartaros ---------- */
function wtFloorTex(){return tex('wtFloor',128,128,(g,w,h)=>{g.fillStyle='#1a1410';g.fillRect(0,0,w,h);for(let i=0;i<220;i++){const l=20+Math.random()*30|0;g.fillStyle=`rgb(${l+8},${l},${l-4})`;g.fillRect(Math.random()*w,Math.random()*h,3,3);}
  for(let i=0;i<10;i++){g.strokeStyle=`rgba(255,${150+Math.random()*60|0},40,${.35+Math.random()*.4})`;g.lineWidth=1+Math.random()*1.5;g.beginPath();let x=Math.random()*w,y=Math.random()*h;g.moveTo(x,y);for(let k=0;k<5;k++){x+=(Math.random()-.5)*40;y+=(Math.random()-.5)*40;g.lineTo(x,y);}g.stroke();}});}
AR.cfg.tartaros={sky:['#000000','#1a0a04','#7a3a0a'],fog:'#1a0c06',fn:40,ff:260,amb:0xffb060,floor:0x8a7a6a};
AR_BUILD.tartaros=(R_,g)=>{g.add(new THREE.HemisphereLight(0xffc890,0x1a0a04,.75));
  const abyss=arGround(g,0x0a0402,340,-60);abyss.material=new THREE.MeshBasicMaterial({color:0x2a0c02,fog:false});
  const gold=M('wtGold',()=>lam({color:0xffc040,emissive:0x6a3a00})),iron=M('wtIron',()=>lam({color:0x2a2420})),rock=M('wtRock',()=>lam({color:0x3a302a,flatShading:true}));
  /* Rand der Plattform: gebrochene Steinkante */
  for(let i=0;i<48;i++){const a=i/48*TAU,r=44+R(-1,1.5);P(G.dode,rock,g,Math.sin(a)*r,-3,Math.cos(a)*r,R(3,5),R(4,7),R(3,5)).rotation.set(R(0,3),R(0,3),R(0,3));}
  /* goldene Risse im Boden */
  for(let i=0;i<26;i++){const a=R(0,TAU),r=R(4,38);const c=P(G.box,M('wtCrack',()=>basic(0xffb040)),g,Math.sin(a)*r,.03,Math.cos(a)*r,R(.12,.25),.02,R(3,9));c.rotation.y=R(0,PI);}
  /* gestürzte Säulen */
  for(let i=0;i<8;i++){const a=i/8*TAU+.2;if(typeof olPut==='function')olPut(g,'olymp_saeule',Math.sin(a)*34,Math.cos(a)*34,.9);}
  /* Ketten, die in die Dunkelheit führen */
  for(let c=0;c<6;c++){const a=c/6*TAU+.4,x0=Math.sin(a)*40,z0=Math.cos(a)*40;for(let k=0;k<26;k++){const t=k/26,x=x0*(1-t*.5),z=z0*(1-t*.5),y=1+t*80;
      const l=P(G.torus,iron,g,x,y,z,1.2,1.2,1.4);l.rotation.set(k%2?PI/2:0,a,0);}}
  /* riesige Sanduhr hinter Kronos */
  const hg=new THREE.Group();hg.position.set(0,26,-95);g.add(hg);const glass=new THREE.MeshLambertMaterial({color:0xfff2c8,emissive:0x4a3010,transparent:true,opacity:.35});
  const c1=P(G.cone,glass,hg,0,9,0,9,18,9);c1.rotation.x=PI;P(G.cone,glass,hg,0,-9,0,9,18,9);P(G.cyl,gold,hg,0,18.5,0,11,1.4,11);P(G.cyl,gold,hg,0,-18.5,0,11,1.4,11);
  for(const s of[[-10,0],[10,0],[0,-10],[0,10]])P(G.cyl,gold,hg,s[0],0,s[1],.6,37,.6);const sand=P(G.cone,M('wtSand',()=>basic(0xffc060)),hg,0,-12,0,6,8,6);R_.sand=sand;R_.hg=hg;
  const gl=glow(0xffb040,40);gl.position.set(0,26,-95);g.add(gl);
  /* treibende Felsen und Glutfunken */
  R_.wtRocks=[];for(let i=0;i<24;i++){const a=R(0,TAU),r=R(70,150),m=P(G.dode,rock,g,Math.sin(a)*r,R(-30,40),Math.cos(a)*r,R(3,10));R_.wtRocks.push({m,a,r,s:R(.02,.06),y:m.position.y});}
  R_.wtEmb=[];for(let i=0;i<40;i++){const s=glow(0xff9a30,R(.4,.9));s.position.set(R(-40,40),R(0,30),R(-40,40));g.add(s);R_.wtEmb.push(s);}
  const l=new THREE.PointLight(0xffb060,1.6,140,1);l.position.set(0,30,0);g.add(l);R_.light=l;};
irRoom({id:'tartaros',name:'Der Tartaros',w:88,d:88,h:60,fog:'#1a0c06',wall:()=>olSky('#000000','#3a1a06',true),floor:wtFloorTex,deco:()=>{},
  enter:R_=>{if((F.wt|0)===2&&!GD.e)setTimeout(()=>{if(IR.on==='tartaros'&&!GD.e){godSpawn('kronos',R_);krDress();}},1400);},leave:()=>{godClear();krClear();}});
ANIM.tartaros=dt=>{if(IR.on!=='tartaros')return;const R_=IR.rooms.tartaros;if(!R_||!R_.g)return;
  if(R_.wtRocks)for(const o of R_.wtRocks){o.a+=o.s*dt;o.m.position.x=Math.sin(o.a)*o.r;o.m.position.z=Math.cos(o.a)*o.r;o.m.position.y=o.y+Math.sin(time*.4+o.r)*2;o.m.rotation.y+=dt*.2;}
  if(R_.wtEmb)for(const s of R_.wtEmb){s.position.y+=dt*R(1,3);if(s.position.y>34){s.position.y=0;s.position.x=R(-40,40);s.position.z=R(-40,40);}}
  if(R_.hg)R_.hg.rotation.z=KR.rev>0?Math.sin(time*3)*.05:0;if(R_.sand)R_.sand.scale.y=8*(.6+.4*Math.sin(time*.5));};
/* ---------- Kronos im Götterkampf ---------- */
GODS.kronos={n:NK,m:'titan',room:'tartaros',h:15,c:0xffc040,cs:'#ffc84a',hp:pd=>Math.max(160000,Math.round(pd*950)),sp:3.2,band:[7,13],cd:[2.4,2.1,1.7],
  pool:ph=>ph===1?['sense','blitz','dreizack','feuer','zeitstopp','sense']:ph===2?['sense','zeitstopp','sanduhr','donner','welle','speere','seele','keil']:['verschlingen','sense','zeitstopp','sanduhr','regen','kette','zorn','sturm','verschlingen'],
  phT:['Kronos lacht. Die Zeit um dich beginnt zu stottern!','Kronos reißt den Mund auf. Er will die Welt verschlingen!'],
  intro:[[NK,'Ah. Der kleine Hut, der meine Scherben eingesammelt hat. Ich habe auf dich gewartet. Ich habe sehr viel Zeit.'],
    [NK,'Weißt du, was ich mit meinen Kindern gemacht habe? Ich habe sie verschluckt. Zeus, Poseidon, Hades. Ihre Kräfte schmecke ich noch heute.'],
    [N.fen,'Dann spuck sie besser wieder aus. Mir wird schon vom Zuhören schlecht.'],[NK,'Komm. Ich zeige dir, wie sich eine Ewigkeit anfühlt.']],win:null};
if(typeof GZ_POOL!=='undefined')GZ_POOL.kronos=ph=>(ph===1?['gitter','wand','seelen','speere']:ph===2?['kreuz','blasen','knochen','klingen','gewitter','brandung','gitter']:['kaefig','mahlstrom','schaedel','kriegskreuz','sternblitz','haende','kampfring','kreuz']).filter(a=>typeof GZP==='undefined'||GZP[a]);
const KR={stop:null,glass:null,suck:null,rev:0,scy:null,ov:null};
function krDress(){const e=GD.e;if(!e)return;withMdl('titan',()=>{if(GD.e!==e)return;setTimeout(()=>{if(!e.mdl)return;e.mdl.traverse(o=>{if(o.isMesh&&o.material){const m=o.material.clone();if(m.color)m.color.lerp(new THREE.Color(0x3a2a18),.55);if('emissive' in m)m.emissive=new THREE.Color(0x2a1600);o.material=m;}});},50);});
  /* Sense */
  const s=new THREE.Group(),gd=M('wtGold',()=>lam({color:0xffc040,emissive:0x6a3a00}));P(G.cyl,M('wtIron',()=>lam({color:0x2a2420})),s,0,0,0,.35,16,.35);
  const b=P(G.cone,gd,s,3.2,7.4,0,1.2,7,.25);b.rotation.z=-PI/2-.3;s.position.set(6,8,1.5);s.rotation.z=.25;e.g.add(s);KR.scy=s;
  if(typeof agBanner==='function')setTimeout(()=>agBanner('DER LETZTE TITAN',NK,'#ffc84a',3.2),60);}
function krClear(){if(KR.stop){for(const c of KR.stop.c)world.remove(c);KR.stop=null;}if(KR.glass){const o=KR.glass;if(o.hp>0){o.hp=0;world.remove(o.g);}KR.glass=null;}if(KR.suck){world.remove(KR.suck.m);KR.suck=null;}krOv(0);KR.rev=0;}
function krOv(on){if(!KR.ov){const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:40;background:radial-gradient(circle,rgba(255,220,140,.08),rgba(120,80,20,.55));mix-blend-mode:multiply;opacity:0;transition:opacity .3s';document.body.appendChild(d);KR.ov=d;}KR.ov.style.opacity=on?1:0;}
{const _ga=godAttack;godAttack=function(e,a){if(GD.id!=='kronos')return _ga(e,a);const p=e.g.position,pp=player.pos;
  switch(a){
  case'sense':{e.arm=.8;const base=Math.atan2(pp.x-p.x,pp.z-p.z);for(let k=-6;k<=6;k++){const an=base+k*.2;for(const d of[5,9,13]){olBlast(e,p.x+Math.sin(an)*d,p.z+Math.cos(an)*d,2.4,850+Math.abs(k)*45,.2,0xffc040);}}
    if(KR.scy){KR.scy.rotation.y=-1.4;setTimeout(()=>{if(KR.scy)KR.scy.rotation.y=1.4;},850);setTimeout(()=>{if(KR.scy)KR.scy.rotation.y=0;},1500);}sfx('swing');olHint('kr_sense','Die Sense! Ein weiter Bogen vor ihm. Geh hinter ihn oder ganz weit weg.');return;}
  case'zeitstopp':{if(KR.stop){_ga(e,'blitz');return;}const c=[];for(let k=0;k<3;k++){const an=R(0,TAU),d=R(6,12),x=pp.x+Math.sin(an)*d,z=pp.z+Math.cos(an)*d;
      const m=new THREE.Mesh(new THREE.RingGeometry(2.6,3.1,40),new THREE.MeshBasicMaterial({color:0xffd060,transparent:true,opacity:.9,side:THREE.DoubleSide,depthWrite:false}));m.rotation.x=-PI/2;m.position.set(x,.2,z);world.add(m);m.userData={x,z};c.push(m);}
    KR.stop={t:0,c,frozen:null};olHint('kr_stop','Kronos hebt die Sanduhr! Gleich bleibt die Zeit stehen. Rein in einen goldenen Kreis!');sfx('hum');return;}
  case'sanduhr':{if(KR.glass&&KR.glass.hp>0){_ga(e,'sense');return;}const an=R(0,TAU),x=p.x+Math.sin(an)*R(14,20),z=p.z+Math.cos(an)*R(14,20),pd=Math.max(1,totalDmg()*dmgMul());
    const o=ghostE(x,z,{name:'Sanduhr der Zeit',hp:Math.round(pd*28),xp:0,gold:0,speed:0,dmg:0,ai:()=>{}});o.noRespawn=1;o.noXp=1;o.krGlass=1;o.t=0;
    const hg=new THREE.Group();hg.name='krhg';const gm=new THREE.MeshLambertMaterial({color:0xfff2c8,emissive:0x6a4a10,transparent:true,opacity:.6});
    const a1=P(G.cone,gm,hg,0,2.6,0,1.4,2.4,1.4);a1.rotation.x=PI;P(G.cone,gm,hg,0,.9,0,1.4,2.4,1.4);P(G.cyl,M('wtGold',()=>lam({color:0xffc040,emissive:0x6a3a00})),hg,0,3.9,0,1.7,.3,1.7);P(G.cyl,M('wtGold',()=>lam({color:0xffc040})),hg,0,-.35,0,1.7,.3,1.7);
    hg.add(glow(0xffc040,5));o.g.add(hg);KR.glass=o;constrain(o.g.position);olHint('kr_glass','Die Sanduhr der Zeit! Zerschlag sie, bevor sie abläuft, sonst dreht Kronos seine Wunden zurück.');sfx('wake');return;}
  case'verschlingen':{if(KR.suck){_ga(e,'sense');return;}const m=new THREE.Mesh(new THREE.RingGeometry(1,7,48,1,0,5.6),new THREE.MeshBasicMaterial({color:0xffa030,transparent:true,opacity:.55,side:THREE.DoubleSide,depthWrite:false}));
    m.rotation.x=-PI/2;m.position.set(p.x,.25,p.z);world.add(m);KR.suck={t:0,m};olHint('kr_suck','Kronos will dich verschlingen! Lauf weg, so weit du kannst!');sfx('rumble');CB.shake=Math.max(CB.shake,.6);return;}}
  return _ga(e,a);};}
/* Texte, die im Götterkampf fest auf Zeus und Ares stehen, für Kronos umschreiben */
{const _t=toast;toast=function(t){if(GD&&GD.id==='kronos'&&typeof t==='string'){if(t==='Zeus muss Luft holen. Jetzt!')t='Kronos muss seine Sanduhr neu drehen. Jetzt!';else if(/^Bronzewall!/.test(t))t='Zeitpanzer! Geh auf Abstand!';}return _t(t);};}
ANIM.kronos=dt=>{const e=GD.e;if(!e||GD.id!=='kronos'||IR.on!=='tartaros'){if(KR.stop||KR.glass||KR.suck)krClear();return;}
  /* Zeitstopp */
  if(KR.stop){const S=KR.stop;S.t+=dt;for(const c of S.c){c.rotation.z+=dt;c.material.opacity=.6+.3*Math.sin(time*10);}
    if(S.t>2.4&&!S.frozen){S.frozen=player.pos.clone();krOv(1);flash('#ffe0a0',.3);sfx('hum');toast('Die Zeit steht still!');}
    if(S.frozen&&state==='play'){player.pos.x=S.frozen.x;player.pos.z=S.frozen.z;player.vy=Math.min(player.vy,0);}
    if(S.t>4){const safe=S.c.some(c=>Math.hypot(player.pos.x-c.userData.x,player.pos.z-c.userData.z)<3.1);krOv(0);for(const c of S.c)world.remove(c);KR.stop=null;
      if(!safe&&state==='play'){hurt(olD(.28));burst(player.pos.clone().setY(1.5),0xffc040);toast('Die Zeit holt dich ein!');}else if(safe)toast('Geschützt!');sfx('boom');}}
  /* Sanduhr */
  if(KR.glass){const o=KR.glass;o.t+=dt;o.g.children.forEach(c=>{if(c.name!=='krhg'&&c.type!=='Sprite')c.visible=false;});
    if(o.hp<=0){KR.glass=null;e.st='tired';e.t=-.5;toast('Die Sanduhr zerspringt! Kronos taumelt. Jetzt!');burst(o.g.position.clone().setY(2),0xffc040);sfx('boom');}
    else if(o.t>9){o.hp=0;world.remove(o.g);KR.glass=null;const heal=e.max*.07;e.hp=Math.min(e.max,e.hp+heal);KR.rev=2;flash('#ffd890',.5);toast('Die Sanduhr ist abgelaufen. Kronos spult seine Wunden zurück!');sfx('wake');}}
  if(KR.rev>0)KR.rev-=dt;
  /* Verschlingen */
  if(KR.suck){const S=KR.suck;S.t+=dt;S.m.rotation.z-=dt*5;S.m.position.set(e.g.position.x,.25,e.g.position.z);const dx=e.g.position.x-player.pos.x,dz=e.g.position.z-player.pos.z,d=Math.hypot(dx,dz)||1;
    if(state==='play'&&d>2){const f=Math.min(d,(d<25?6.2:3)*dt);player.pos.x+=dx/d*f;player.pos.z+=dz/d*f;constrain(player.pos);}
    if(S.t>2.8){world.remove(S.m);KR.suck=null;if(d<7&&state==='play'){hurt(olD(.32));CB.shake=Math.max(CB.shake,1);toast('Kronos hat dich fast verschluckt!');}else toast('Entkommen!');sfx('boom');}}};
/* Sieg über Kronos: Aufstieg */
{const _gw=godWin;godWin=function(){if(GD.id!=='kronos')return _gw.apply(this,arguments);const e=GD.e;for(const o of GD.adds)if(o.hp>0){o.hp=0;world.remove(o.g);}GD.adds=[];krClear();
  if(GD.tether){world.remove(GD.tether.m);GD.tether=null;}if(GD.whirl){world.remove(GD.whirl.m);GD.whirl=null;}GD.flood=0;GD.styx=0;
  flash('#ffffff',1);sfx('levelup');CB.slow=.2;CB.slowT=1.6;
  setTimeout(()=>{GD.e=null;GD.won=0;if(activeBoss&&activeBoss.kind==='god'){activeBoss=null;$('boss').hidden=true;}if(e&&e.g)world.remove(e.g);wtAscend();},1700);};}
function wtAscend(){const n=NK;dialog([[n,'So also. Ich habe die Zeit verschlungen, und ein Hut spuckt mich wieder aus.'],
    [N.nar,'Kronos zerfällt zu goldenem Sand. Aber mit ihm bricht der Boden des Tartaros. Die Welt darüber ächzt wie ein Haus, dem man den Grundpfeiler wegzieht.'],
    ['Zeus','(von weit oben) Fennick! Die Welt fällt auseinander! Kronos hat sie getragen, auch wenn er es nie wollte. Jetzt trägt sie niemand!'],
    [N.fen,'Und wer soll das jetzt machen?'],
    [N.sol,'(eine warme Stimme aus dem Riss über dir) Du kennst die Antwort schon, kleiner Zauberer. Du trägst sie seit dem ersten Tag auf dem Kopf.']],
    ()=>{wtShards(()=>dialog([[N.nar,'Die zwölf Splitter steigen aus Fennicks Tasche. Sie sind nicht mehr schwarz. Sie leuchten golden und fügen sich um ihn zusammen.'],
      [N.nar,'Eine Krone. Ein Mantel. Ein Herz. Und eine Waffe, die so schwer ist wie die Welt und so leicht wie ein Hut.'],
      [N.nar,'Fennick tritt in die Mitte des Tartaros. Er hebt die Hände, und die Welt legt sich hinein. Sie ist schwer. Sie ist warm. Sie hält.'],
      ['Zeus','Ein Sterblicher mit Hut trägt den Himmel. Die Weissagung hat nicht gelogen.'],
      [NG.he,'Wir verneigen uns. Alle. Sogar Papa. Guck, er macht es wirklich!'],
      [N.sol,'Guten Morgen, Weltenträger. Jeden Morgen, ab jetzt.']],wtReward));});}
function wtShards(cb){const R_=IR.rooms.tartaros,g=new THREE.Group();world.add(g);const sh=[];const mat=new THREE.MeshBasicMaterial({color:0xffd870});
  for(let i=0;i<12;i++){const m=new THREE.Mesh(G.oct,mat);m.scale.set(.5,.9,.5);g.add(m);sh.push(m);}
  const pil=new THREE.Mesh(G.cyl,new THREE.MeshBasicMaterial({color:0xfff0b0,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));pil.scale.set(2.5,120,2.5);g.add(pil);
  let t=0;state='cut';sfx('wake');const tick=dt=>{t+=dt;const c=player.pos;pil.position.set(c.x,60,c.z);pil.material.opacity=Math.min(.6,t*.25);
    sh.forEach((m,i)=>{const a=i/12*TAU+t*(1.5+t*.6),r=Math.max(.6,9-t*2.2);m.position.set(c.x+Math.sin(a)*r,c.y+1.5+Math.sin(t*3+i)*.6+Math.max(0,3-t),c.z+Math.cos(a)*r);m.rotation.y+=dt*4;});
    CB.shake=Math.max(CB.shake||0,.25);if(t>4.2){delete ANIM.wtShards;world.remove(g);flash('#ffffff',1);sfx('levelup');state='play';cb();}};ANIM.wtShards=tick;}
function wtReward(){F.wt=4;F.wtGod=1;const got=[];for(const s of['stab','hut','robe','amu']){const it=wtItem(s);if(invFits(it))addItem(it);else dropItem(it,player.pos.x,player.pos.z);got.push(it.name);}
  grant(Math.round(xpNeed(player.lv)*1.5),50000,'Kapitel 15 abgeschlossen: Der Weltenträger');
  if(typeof agBanner==='function')agBanner('DU BIST DER WELTENTRÄGER','Rüstung des Weltenträgers: '+got.join(' · '),'#7affe0',6);save();updHUD();
  setTimeout(()=>wtCredits(),6500);}
/* ---------- Göttergestalt ---------- */
const WG={g:null};
function wgMake(){const g=new THREE.Group();g.name='wtGod';const halo=new THREE.Mesh(new THREE.TorusGeometry(.55,.06,8,40),new THREE.MeshBasicMaterial({color:0xfff0a0}));halo.rotation.x=PI/2;halo.position.y=3.35;g.add(halo);
  const a=glow(0xffd870,5);a.position.y=1.4;g.add(a);g.userData.mot=[];for(let i=0;i<8;i++){const m=glow(0x9affe8,.5);g.add(m);g.userData.mot.push(m);}g.userData.halo=halo;g.userData.aura=a;return g;}
ANIM.wtGod=dt=>{if(!F||!F.wtGod||state==='title'){if(WG.g&&WG.g.parent)WG.g.parent.remove(WG.g);return;}if(!WG.g)WG.g=wgMake();if(WG.g.parent!==hero)hero.add(WG.g);
  const u=WG.g.userData;u.halo.rotation.z+=dt*.8;u.aura.scale.setScalar(4.5+Math.sin(time*2)*.6);u.mot.forEach((m,i)=>{const a=time*.8+i/u.mot.length*TAU;m.position.set(Math.sin(a)*1.3,.4+((time*.5+i*.13)%1)*3,Math.cos(a)*1.3);});};
/* Fliegen ohne Flügel */
{const _fc=flyCan;flyCan=function(){if(F&&F.wtGod&&!IR.on&&!riding&&state==='play'){const p=player.pos;return Math.abs(p.x)<=1700&&Math.abs(p.z)<=1700;}return _fc();};}
/* ---------- Abspann ---------- */
function wtCredits(){if($('wtCred'))return;const d=document.createElement('div');d.id='wtCred';
  d.style.cssText='position:fixed;inset:0;z-index:80;background:radial-gradient(circle at 50% 40%,#2a1a08,#000 70%);color:#f4ead0;font-family:var(--body,Georgia),serif;overflow:hidden;text-align:center';
  const chs=(typeof SPL!=='undefined'?SPL.slice(1).map(s=>s&&s.t).filter(Boolean):[]).concat(['Der Weltenträger']);
  const lines=[`<h1 style="font-size:46px;color:#ffd870;margin:0 0 6px;letter-spacing:3px">Der Fluch der Sonnenfratze</h1>`,`<p style="font-size:20px;opacity:.85;margin:0 0 60px">Fennick, der Weltenträger</p>`,
    ...chs.map((t,i)=>`<p style="margin:14px 0;font-size:19px"><span style="color:#ffd870">Kapitel ${i+1}</span><br>${qEsc(t)}</p>`),
    `<p style="margin:60px 0 10px;font-size:18px;opacity:.8">Stufe ${player.lv}${F.pt!==undefined&&typeof fmtPT==='function'?' · Spielzeit '+fmtPT(F.pt):''}</p>`,
    `<p style="margin:10px 0 60px;font-size:18px;opacity:.8">Zwölf Splitter. Ein Hut. Eine Welt, die hält.</p>`,`<h2 style="color:#7affe0;font-size:34px;margin:0">Danke fürs Spielen!</h2>`];
  d.innerHTML=`<div id="wtRoll" style="position:absolute;left:0;right:0;top:100%;padding:0 16px">${lines.join('')}</div>
    <div id="wtEnd" style="position:absolute;left:0;right:0;bottom:8%;display:none;gap:14px;justify-content:center;flex-wrap:wrap;padding:0 16px">
      <button class="btn" id="wtGo">Als Gott weiterspielen</button><button class="btn" id="wtNg">Neues Spiel+</button></div>
    <button class="btn" id="wtSkip" style="position:absolute;right:16px;top:16px;opacity:.7">Überspringen</button>`;
  document.body.appendChild(d);state='menu';const roll=$('wtRoll');let y=0,done=false;const H_=()=>roll.offsetHeight;
  const fin=()=>{if(done)return;done=true;roll.style.top='12%';roll.style.transform='none';const keep=roll.lastElementChild;roll.innerHTML='';roll.appendChild(keep);$('wtEnd').style.display='flex';$('wtSkip').remove();};
  const step=()=>{if(done||!$('wtCred'))return;y+=.7;roll.style.transform=`translateY(${-y}px)`;if(y>H_()+innerHeight*.6)fin();else requestAnimationFrame(step);};requestAnimationFrame(step);
  $('wtSkip').onclick=fin;
  $('wtGo').onclick=()=>{d.remove();state='play';if(IR.on==='tartaros')leaveRoom();toast('Du bist der Weltenträger. Spring und halte die Leertaste: du kannst überall fliegen.');save();};
  $('wtNg').onclick=()=>{const b=$('wtNg');if(!b.dataset.ok){b.dataset.ok=1;b.textContent='Wirklich? Geschichte und Welt fangen von vorn an. Stufe, Ausrüstung, Talente und Gold bleiben. Nochmal klicken.';return;}d.remove();ngPlus();};}
/* ---------- Neues Spiel+ ---------- */
function ngPlus(){const fresh=freshFlags(),keep={};for(const k in F)if(!(k in fresh)&&k!=='ex'&&k!=='shr')keep[k]=F[k];
  const carry={rpg:JSON.parse(JSON.stringify(rpgSave())),p:{lv:player.lv,xp:player.xp,gold:player.gold,pots:player.pots,maxHp:player.maxHp,dmg:player.dmg,up:player.up},ngp:(F.ngp|0)+1,cls:player.cls,sk:player.skins};
  if(IR.on){const R_=IR.rooms[IR.on];if(R_&&R_.g)R_.g.visible=false;IR.on=null;}godClear();krClear();
  startGame(false,carry.cls);Object.assign(F,keep,{ngp:carry.ngp,wtEver:1});Object.assign(player,carry.p,{hp:carry.p.maxHp});rpgLoad(carry.rpg);player.skins=carry.sk||{};if(typeof applyClassLook==='function')applyClassLook();player.hp=player.maxHp;updHUD();save();
  setTimeout(()=>{if(typeof agBanner==='function')agBanner('NEUES SPIEL+ '+carry.ngp,'Die Welt ist härter geworden. Du auch.','#7affe0',4.5);},800);}
{const _h=hurt;hurt=function(n){return _h((F&&F.ngp)?n*(1+.35*F.ngp):n);};}
ANIM.ngPlus=()=>{if(!F||!F.ngp)return;const k=1+.5*F.ngp;for(const e of enemies)if(!e.ngS&&e.hp>0&&e.type!=='static'){e.ngS=1;e.hp=Math.round(e.hp*k);e.max=Math.round((e.max||e.hp)*k);}};
/* ---------- Quest ---------- */
function wtObj(){const w=F.wt|0;if(w>=4)return'Du hältst die Welt zusammen. Spring und halte die Leertaste: Du kannst überall fliegen.';
  if(player.lv<WT_LV)return`Kronos ist erwacht. Werde stark genug (Stufe ${player.lv}/${WT_LV}), dann sprich mit Hermes auf dem Marktplatz von Butterbühl.`;
  if(w<2)return'Sprich mit Hermes auf dem Marktplatz von Butterbühl. Er kennt den Weg in den Tartaros.';return'Steig mit Hermes in den Tartaros hinab und besiege Kronos.';}
{const _ql=questList;questList=function(){const q=_ql();if((F.ol|0)>=4){const e=q.find(x=>x.t==='Der Weltenträger');const o={t:'Der Weltenträger',tag:'Hauptquest · Kapitel 15',done:(F.wt|0)>=4,d:wtObj()};if(e)Object.assign(e,o);else q.splice(1,0,o);}return q;};}
{const _qt=questTargets;questTargets=function(){const tq=trackedQ();const her=[HERM.x,HERM.z];if(tq&&tq.t==='Der Weltenträger')return(F.wt|0)<4?[her]:[];const r=_qt();if(!tq&&(F.ol|0)>=4&&(F.wt|0)<4&&player.lv>=WT_LV)r.push(her);return r;};}
{const _mf=markFor;markFor=function(id){if(id==='hermes'&&(F.ol|0)>=4&&(F.wt|0)<4&&player.lv>=WT_LV)return'!';return _mf(id);};}
{const _th=talkHermes;talkHermes=function(){if((F.ol|0)<4)return _th();const n=NG.he,w=F.wt|0;
  if(w>=4){dialog([[n,'Hallo, Chef. Darf ich dich noch duzen? Papa sagt, ich soll mich vor dir verbeugen. Ich bin aber noch nicht so weit.']]);return;}
  if(player.lv<WT_LV){dialog([[n,'Der Tartaros? Da unten ist Kronos. Papas Papa. Er hat seine eigenen Kinder gegessen, Fennick. GEGESSEN.'],[n,`So, wie du jetzt bist, wärst du ein Häppchen. Komm wieder, wenn du Stufe ${WT_LV} bist.`]]);return;}
  const go=()=>{F.wt=2;save();IR.rooms.tartaros.out={x:HERM.x+2,z:HERM.z+3,ry:0};flash('#ffb040',1);sfx('wake');enterRoom('tartaros');};
  if(w<1){dialog([[n,'Fennick! Ich hab dich gesucht. Unter der ganzen Welt ist ein Loch aufgegangen, genau unter dem Olymp.'],[n,'Da unten liegt der Tartaros, das tiefste Gefängnis. Papa hat dort seinen Vater eingesperrt. Kronos, den König der Titanen.'],
      [n,'Und jetzt ist er wach. Die Zeit stottert schon. Heute Morgen ist der Bäcker zweimal hintereinander aufgewacht.'],[N.fen,'Und du kannst mich da runterbringen?'],[n,'Ich bin der Götterbote. Ich kann überall hin. Nur zurück, das musst du allein schaffen.'],[n,'Halt dich gut fest!']],()=>{F.wt=1;go();});}
  else dialog([[n,'Noch eine Runde mit Opa Kronos? Halt dich fest!']],go);};}
/* Zeus' Abschied passt zur neuen Geschichte: kein Verweis mehr auf die entfernte Sonnenfratze, danach folgt die Kronos-Enthüllung aus 81-splitter */
zeusFall=function(){const n=NG.ze;dialog([[N.nar,'Zeus sinkt auf ein Knie. Der Donner verstummt. Zum ersten Mal seit sehr langer Zeit ist es auf dem Olymp ganz still.'],
    [n,'… Genug.'],[n,'Weißt du, warum ich Angst vor dir hatte, Fennick? Die Weissagung. Ein Sterblicher mit Hut bringt den Himmel ins Wanken.'],
    [N.fen,'Ich wollte nie irgendwas ins Wanken bringen. Ich wollte nur, dass Sol gut schläft.'],
    [n,'Trotzdem stehst du hier, und ich knie. Nimm, was wir haben. Mein Donnerkeil soll in deinen Händen knistern. Und mein Sohn Hermes hat dir etwas für die Füße.'],
    [NG.he,'Meine zweitbesten Sandalen! Die besten behalte ich. Sei nicht beleidigt.']],
    ()=>{olG().zeus=1;F.ol=4;const it=hermesSandals();if(invFits(it))addItem(it);else dropItem(it,player.pos.x,player.pos.z);
      grant(Math.round(xpNeed(player.lv)*3),15000,'Kapitel 10 abgeschlossen: Der Zorn des Olymp');if(typeof agBanner==='function')agBanner('KAPITEL 10 GESCHAFFT','Göttergabe: Donnerkeil · Flügelsandalen des Hermes','#bfe8ff',4.5);save();});};
