/* Der Fluch der Sonnenfratze — 02-modelle.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===================== Spielgefühl: ein fester Schwierigkeitsgrad ===================== */
/* xp: Faktor für die EP-Kurve · cd: Abklingzeit-Faktor der Angriffe · dm: Schadensfaktor des Spielers · sp/cdS: Gegnerdichte und Nachschub · run/spr/broom: Tempo · heal: Heilung beim Stufenaufstieg */
const TEMPO={xp:1,cd:1.3,dm:1,sp:.75,cdS:[18,32],run:7.5,spr:11,broom:1.9,heal:2};
/* EP bis zur nächsten Stufe: sanfte Kurve, Normal ≈ 13.500 EP bis Stufe 30 (TEMPO.xp = Faktor) */
const xpNeed=lv=>Math.round((15*lv*(1+lv*.05)+20)*TEMPO.xp);
/* Gegnerstärke je Gebiet (Reihenfolge wie REG): Lebenspunkte, Schaden pro Treffer, Tempo, Belohnung */
const REGSTR=[{hp:1,dm:1,sp:1,rw:1},{hp:1.8,dm:1,sp:1.05,rw:1.4},{hp:3,dm:1,sp:1.15,rw:2},{hp:5,dm:2,sp:1.2,rw:3},{hp:3.2,dm:1,sp:1.1,rw:2.1},{hp:5.5,dm:2,sp:1.2,rw:3.2},{hp:6,dm:2,sp:1.15,rw:3.4}];

/* ===================== Weitere Modelle: Waffen, Schmiede, Schattengruft, neue Gegner ===================== */
const MDL={},MDLW={},ANIM={},_UPV=new THREE.Vector3(0,1,0);
function mdlLoad(n){if(MDL[n]||MDLW[n])return;MDLW[n]=[];if(!THREE.GLTFLoader||location.protocol==='file:')return;
  new THREE.GLTFLoader().load('models/'+n+'.glb',gl=>{const r=gl.scene.getObjectByName('root')||gl.scene.getObjectByName('char')||gl.scene;glbPrep(r);MDL[n]=r;
    const w=MDLW[n];MDLW[n]=null;for(const f of w)try{f(r);}catch(e){console.error(e);}},undefined,()=>{});}
function withMdl(n,fn){if(MDL[n]){fn(MDL[n]);return;}mdlLoad(n);if(MDLW[n])MDLW[n].push(fn);}
function mdlClone(n){return MDL[n]?MDL[n].clone(true):null;}

/* Sichtbare Waffe in der Hand: Schmiedewaffen und der Weltenspalter ersetzen die Klassenwaffe */
const WPN_MDL={schwert:'w_schwert',axt:'w_axt',hammer:'w_hammer',weltenspalter:'w_weltenspalter'};
function applyWeaponLook(){if(typeof RPG==='undefined')return;const B=hero.userData.body;if(!B||!B.grip)return;const it=RPG.eq.stab,k=it&&WPN_MDL[it.kind]||null;
  if(B.wpnK===k)return;B.wpnK=k;if(B.wpn){B.grip.remove(B.wpn);B.wpn=null;}
  for(const c of B.grip.children)if(c!==HEROL.orb)c.visible=!k;
  if(k)withMdl(k,()=>{if(hero.userData.body!==B||B.wpnK!==k)return;const m=mdlClone(k);if(k==='w_weltenspalter')m.scale.setScalar(.9);B.wpn=m;B.grip.add(m);});}

/* Weltenspalter: jeder 5. Treffer spaltet die Welt (Schockwelle, dreifacher Schaden im Umkreis) */
const WS={n:0};
function weltenspalter(){return{id:RPG.uid++,slot:'stab',r:4,kind:'weltenspalter',name:'Weltenspalter',st:{dmg:30,krit:25,spd:12,hp:4,regen:60},lvl:9,val:5000};}
function wsProc(e,dv,bp){const it=RPG.eq.stab;if(!it||it.kind!=='weltenspalter'||++WS.n%5)return;const c=bp.clone();
  const s=glow(0xb040ff,12);s.position.copy(c);world.add(s);fx.push({s,t:0});burst(c,0xd070ff);flash('#b040ff',.15);beep(90,.35,'sawtooth',.07);
  for(const o of enemies){if(o.hp<=0||o===e||o.type==='static')continue;if(o.g.position.distanceTo(c)<9+o.r)spellHit(o,Math.round(dv*3),o.g.position.clone());}
  e.hp-=dv*2;dmgNum(c.clone().setY(c.y+1.6),dv*2,true,'#d070ff');}

/* ---------- Schmiede: Waffen, Rüstungen, Helme ---------- */
const SMITH_W={schwert:{b:['Eisenschwert','Stahlschwert','Runenklinge','Sternenstahlklinge'],x:'spd'},axt:{b:['Holzfälleraxt','Kriegsaxt','Runenaxt','Donneraxt'],x:'krit'},hammer:{b:['Schmiedehammer','Kriegshammer','Runenhammer','Bergbrecher'],x:'hp'}};
const SMITH_A={robe:{b:['Lederwams','Kettenhemd','Plattenpanzer','Runenpanzer'],k:'ruestung'},hut:{b:['Eisenhaube','Topfhelm','Runenhelm','Sonnenhelm'],k:'helm'}};
let smithStock=null,smithT=0;
function smithTier(){return Math.max(1,Math.min(8,1+Math.floor(player.lv/4)));}
function smithItem(slot,kind,rar){const t=smithTier(),it=makeItem(t,rar,slot),bi=Math.min(3,Math.floor((t-1)/2)),W=SMITH_W[kind];
  if(W){it.name=W.b[bi];it.kind=kind;it.st[W.x]=(it.st[W.x]||0)+Math.max(1,Math.round(AFF[W.x].f(t)*.6));}
  else{const A=SMITH_A[slot];it.name=A.b[bi];it.kind=A.k;it.st.def=(it.st.def||0)+Math.round(2+t*1.5);}
  if(rar)it.name+=' +'+rar;it.val=Math.round(it.val*1.2);it.price=Math.round(it.val*3.5);return it;}
function smithRestock(){smithT=Date.now();smithStock=[smithItem('stab','schwert',pick([0,1])),smithItem('stab','axt',pick([0,1])),smithItem('stab','hammer',pick([1,2])),
  smithItem('robe',null,pick([0,1])),smithItem('robe',null,2),smithItem('hut',null,pick([0,1]))];smithStock.lv=player.lv;}
function openSmith(){if(!smithStock||Date.now()-smithT>6e5||smithStock.lv!==player.lv)smithRestock();state='menu';
  $('shopP').querySelector('h2').textContent='Brunhilds Schmiede';$('shopX').textContent='Tschüss, Brunhild';renderSmith();$('shopP').hidden=false;}
function renderSmith(){const L=$('shopL'),mins=Math.max(1,Math.ceil((6e5-(Date.now()-smithT))/6e4));
  L.innerHTML=`<p style="margin:0 0 6px">Dein Gold: <b style="color:var(--gold)">${player.gold}</b> · Ware für Stufe ${player.lv} · neue Ware in ${mins} min</p>`+
    smithStock.map((it,i)=>`<div class="shop"><div><b style="color:${RAR[it.r].c}">${it.name}</b><p>${RAR[it.r].n} · ${SLOTS[it.slot].n} · ${statLines(it).join(', ')}</p></div><button class="btn" data-i="${i}" ${it.sold||player.gold<it.price?'disabled':''}>${it.sold?'Verkauft':it.price+' Gold'}</button></div>`).join('');
  L.querySelectorAll('button').forEach(b=>b.onclick=()=>{const it=smithStock[+b.dataset.i];if(!it||it.sold||player.gold<it.price)return;
    const c=Object.assign({},it,{st:Object.assign({},it.st)});delete c.price;delete c.sold;if(!invFits(c)){toast('Dein Rucksack ist voll');return;}
    player.gold-=it.price;it.sold=1;addItem(c);beep(700,.15,'square',.05);updHUD();save();renderSmith();});}
function talkBrunhild(){const n='Schmiedin Brunhild';
  if(!F.talked.brunhild2){F.talked.brunhild2=1;dialog([[n,'Endlich wieder Kundschaft! Ich schmiede jetzt auch für Abenteurer: Schwerter, Äxte, Hämmer, Rüstungen und Helme. Je erfahrener du bist, desto besser die Ware.'],
    [n,'Und noch was. Ganz im Südosten liegt die Schattengruft. Die Runen am Tor lassen nur Leute ab Stufe 30 hinein. Drinnen haust der Nachtfürst.'],[n,'Man sagt, er trägt eine Klinge, die Welten spaltet. Bring sie mir mal vorbei. Nur zum Anschauen. Ehrlich.']],openSmith);}
  else openSmith();}

/* ---------- Gegner mit 3D-Modell und eigener KI ---------- */
function mdlEnemy(name,x,z,o){const g=new THREE.Group();g.position.set(x,H(x,z),z);world.add(g);
  const fb=P(G.box,M('enFb',()=>lam({color:0x302838,emissive:0x100818})),g,0,(o.fbH||2)/2,0,o.fbW||1,o.fbH||2,o.fbW||1);
  const e=addEnemy(g,Object.assign({noRespawn:1,t:0,st:'walk',ph:R(0,6),lootTier:8,noAim:false},o));
  withMdl(name,m=>{fb.visible=false;const c=m.clone(true);g.add(c);for(const k of['armL','armR','legL','legR'])e[k+'N']=c.getObjectByName(k);});return e;}
function faceTo(e,tx,tz){e.g.rotation.y=Math.atan2(tx-e.g.position.x,tz-e.g.position.z);}
function stepTo(e,tx,tz,spd,dt,stop){const p=e.g.position,dx=tx-p.x,dz=tz-p.z,d=Math.hypot(dx,dz);
  if(d>stop){const k=Math.min(d-stop,spd*dt*(e.slowT>0?.5:1))/d;p.x+=dx*k;p.z+=dz*k;}constrain(p);const gy=H(p.x,p.z);if(isFinite(gy))p.y=gy;return d;}
function wake(e,d,r){if(!e.aggro&&d<r)e.aggro=1;return e.aggro;}
function skelAI(e,dt,d){if(e.slowT>0)e.slowT-=dt;if(!wake(e,d,28)||d>90)return;const pp=player.pos,reach=2.8;e.t+=dt;
  if(e.st==='walk'){faceTo(e,pp.x,pp.z);stepTo(e,pp.x,pp.z,e.speed,dt,reach*.8);const w=Math.sin(time*9+e.ph)*.5;if(e.legLN){e.legLN.rotation.x=w;e.legRN.rotation.x=-w;}if(e.armRN)e.armRN.rotation.x=-.4+w*.2;if(d<reach){e.st='wind';e.t=0;}}
  else if(e.st==='wind'){faceTo(e,pp.x,pp.z);if(e.armRN)e.armRN.rotation.x=Math.max(-2.6,e.armRN.rotation.x-dt*6);if(e.t>.55){e.st='swing';e.t=0;if(e.armRN)e.armRN.rotation.x=-.9;beep(170,.12,'sawtooth',.05);if(d<reach+1)hurt(e.dmg);}}
  else if(e.st==='swing'&&e.t>.8){e.st='walk';e.t=0;}}
function ghostAI(e,dt,d){if(e.slowT>0)e.slowT-=dt;if(!wake(e,d,34)||d>90)return;const p=e.g.position,pp=player.pos;e.t+=dt;e.ph+=dt;faceTo(e,pp.x,pp.z);
  const a=Math.atan2(p.x-pp.x,p.z-pp.z)+dt*.5;stepTo(e,pp.x+Math.sin(a)*11,pp.z+Math.cos(a)*11,e.speed,dt,.5);p.y+=1.2+Math.sin(e.ph*2)*.4;
  if(e.armLN){e.armLN.rotation.x=-.5+Math.sin(e.ph*3)*.3;e.armRN.rotation.x=-.5-Math.sin(e.ph*3)*.3;}
  if(e.t>2.4){e.t=0;const from=p.clone();from.y+=2.3;const base=leadDir(from,16,1.2);
    for(let k=-1;k<=1;k++)enemyShot(from,base.clone().applyAxisAngle(_UPV,k*.18).multiplyScalar(16),0xb040ff,.9,0,e.dmg);beep(260,.2,'sine',.05);}}
function golemAI(e,dt,d){if(e.slowT>0)e.slowT-=dt;if(!wake(e,d,28)||d>90)return;const p=e.g.position,pp=player.pos;e.t+=dt;
  if(e.st==='walk'){faceTo(e,pp.x,pp.z);stepTo(e,pp.x,pp.z,e.speed,dt,4);const w=Math.sin(time*4+e.ph)*.35;if(e.legLN){e.legLN.rotation.x=w;e.legRN.rotation.x=-w;}if(e.armLN){e.armLN.rotation.x=-w*.6;e.armRN.rotation.x=w*.6;}
    if(d<6){e.st='wind';e.t=0;}
    else if(e.t>4.5&&d<32){e.t=0;const from=p.clone();from.y+=5;const fl=1.4,v=pp.clone().sub(from).multiplyScalar(1/fl);v.y=(pp.y-from.y+.5*20*fl*fl)/fl;enemyShot(from,v,0xff8030,1.6,20,e.dmg);beep(120,.25,'sine',.06);}}
  else if(e.st==='wind'){if(e.armLN){e.armLN.rotation.x=Math.max(-2.8,e.armLN.rotation.x-dt*3);e.armRN.rotation.x=e.armLN.rotation.x;}
    if(e.t>1.1){e.st='slam';e.t=0;if(e.armLN){e.armLN.rotation.x=-.9;e.armRN.rotation.x=-.9;}const c=p.clone().add(new THREE.Vector3(Math.sin(e.g.rotation.y)*3,0,Math.cos(e.g.rotation.y)*3));
      const s=glow(0xff9040,8);s.position.copy(c).setY(c.y+.5);world.add(s);fx.push({s,t:0});flash('#ff8040',.15);beep(60,.4,'sawtooth',.08);if(Math.hypot(pp.x-c.x,pp.z-c.z)<5.5&&pp.y-c.y<2.5)hurt(e.dmg+1);}}
  else if(e.st==='slam'&&e.t>1){e.st='walk';e.t=0;}}
function lordAI(e,dt,d){const p=e.g.position,pp=player.pos;if(activeBoss!==e){activeBoss=e;$('boss').hidden=false;$('bossName').textContent=e.name;updHUD();}
  if(e.slowT>0)e.slowT-=dt;e.t+=dt;e.ct=(e.ct||0)+dt;e.sm=(e.sm||0)+dt;const ph=e.hp>e.max*.66?1:e.hp>e.max*.33?2:3;
  if(ph!==e.phase){e.phase=ph;if(ph>1){toast(ph===2?'Der Nachtfürst ruft seine Knochenwache!':'Der Nachtfürst rast vor Zorn!');flash('#ff3020',.3);beep(80,.6,'sawtooth',.08);}}
  const reach=7.5;
  if(e.st==='walk'){faceTo(e,pp.x,pp.z);stepTo(e,pp.x,pp.z,ph===3?5:3.4,dt,reach*.7);const w=Math.sin(time*5)*.3;if(e.legLN){e.legLN.rotation.x=w;e.legRN.rotation.x=-w;}if(e.armRN)e.armRN.rotation.x=-.5;
    if(d<reach){e.st='wind';e.t=0;}
    else if(e.ct>(ph===3?3:4.5)){e.ct=0;const from=p.clone();from.y+=4.5;const base=leadDir(from,ph===3?24:19,1),n=ph===1?5:7;
      for(let k=0;k<n;k++)enemyShot(from,base.clone().applyAxisAngle(_UPV,(k-(n-1)/2)*.16).multiplyScalar(ph===3?24:19),0xff5020,1.3,0,2);beep(90,.3,'sawtooth',.07);}}
  else if(e.st==='wind'){faceTo(e,pp.x,pp.z);if(e.armRN)e.armRN.rotation.x=Math.max(-2.9,e.armRN.rotation.x-dt*5);
    if(e.t>(ph===3?.5:.75)){e.st='swing';e.t=0;if(e.armRN)e.armRN.rotation.x=-.6;beep(140,.2,'sawtooth',.08);flash('#ff5020',.12);if(d<reach+1.5)hurt(e.dmg);}}
  else if(e.st==='swing'&&e.t>.9){e.st='walk';e.t=0;}
  if(ph>=2&&e.sm>14){e.sm=0;const alive=DG.list.filter(x=>x.hp>0&&x.summon).length;
    for(let i=0;i<Math.min(2,4-alive);i++){const a=R(0,TAU),s=skelE(p.x+Math.sin(a)*6,p.z+Math.cos(a)*6,{summon:1,xp:20,gold:5});s.aggro=1;DG.list.push(s);burst(s.g.position.clone().setY(1),0xa040ff);}}
  if(ph===3){e.rt=(e.rt||0)+dt;if(e.rt>5){e.rt=0;const from=p.clone();from.y+=1.5;for(let k=0;k<16;k++){const a=k/16*TAU;enemyShot(from,new THREE.Vector3(Math.sin(a),0,Math.cos(a)).multiplyScalar(14),0xff8040,1.1,0,2);}beep(70,.5,'square',.06);}}}
function skelE(x,z,o){return mdlEnemy('skelett',x,z,Object.assign({kind:'skel',hp:180,r:1.2,hitY:1.5,speed:4.2,dmg:1,xp:90,gold:30,ai:skelAI,fbH:2.6,fbW:.8},o));}
function ghostE(x,z,o){return mdlEnemy('geist',x,z,Object.assign({kind:'ghost',hp:120,r:1.3,hitY:1.6,speed:5,dmg:1,xp:80,gold:30,ai:ghostAI,fbH:3,fbW:1},o));}
function golemE(x,z,o){return mdlEnemy('golem',x,z,Object.assign({kind:'golem',hp:650,r:2.6,hitY:2.8,speed:2.4,dmg:2,xp:300,gold:90,ai:golemAI,fbH:5,fbW:2.4,elite:1},o));}
function lordE(x,z){return mdlEnemy('nachtfuerst',x,z,{kind:'lord',name:'Nachtfürst Varkhul',hp:4500,r:3.4,hitY:4,dmg:3,xp:3000,gold:800,ai:lordAI,fbH:7,fbW:2.5,elite:1});}

/* ---------- Schattengruft: Eingang in der Oberwelt ---------- */
const GRUFT={x:1120,z:1120,guards:[],rt:0};
function buildGruft(){const{x,z}=GRUFT;try{reserve(x,z,32);}catch(e){}const y=H(x,z),g=new THREE.Group();g.position.set(x,y-.3,z);g.rotation.y=Math.atan2(-x,-z);world.add(g);GRUFT.g=g;
  const fb=P(G.box,M('gruftFb',()=>lam({color:0x3a3848})),g,0,6,-3,14,12,6);withMdl('gruft',m=>{if(GRUFT.g!==g)return;fb.visible=false;g.add(m.clone(true));});
  for(const s of[-1,1]){const gl=glow(0xa040ff,4);gl.position.set(s*5.5,4.4,5.4);g.add(gl);flick.push(gl);}
  const fw=new THREE.Vector3(Math.sin(g.rotation.y),0,Math.cos(g.rotation.y));GRUFT.fw=fw;GRUFT.ex=x+fw.x*12;GRUFT.ez=z+fw.z*12;
  props.push({x:x-fw.x*2,z:z-fw.z*2,r:7.5});
  inter.push({x:x+fw.x*5,z:z+fw.z*5,r:6,label:'Die Schattengruft betreten',fn:()=>enterDungeon()});
  GRUFT.guards=[];gruftGuards();}
function gruftGuards(){const{x,z,fw}=GRUFT;for(let i=0;i<5;i++){if(GRUFT.guards[i]&&GRUFT.guards[i].hp>0)continue;const a=i/5*TAU,ex=x+fw.x*26+Math.sin(a)*11,ez=z+fw.z*26+Math.cos(a)*11;
  GRUFT.guards[i]=i<3?skelE(ex,ez,{hp:110,xp:60,gold:20,lootTier:6}):ghostE(ex,ez,{hp:80,xp:55,gold:20,lootTier:6});}}
function gruftTick(dt){if(!GRUFT.fw||DG.on)return;GRUFT.rt+=dt;if(GRUFT.rt<90)return;GRUFT.rt=0;
  if(Math.hypot(player.pos.x-GRUFT.x,player.pos.z-GRUFT.z)>90&&GRUFT.guards.some(e=>e.hp<=0))gruftGuards();}

/* ---------- Schattengruft: Dungeon (liegt außerhalb der Karte bei x≈2000, eigener flacher Boden) ---------- */
const DG={on:false,x:2000,built:false,list:[],gates:[],stage:0},DGB={x0:1969,x1:2031,z0:-153,z1:21};
const dgRect=(x0,x1,z0,z1)=>({x0,x1,z0,z1,dg:1});
function dgBlockers(){const X=DG.x,r=[];
  const room=(cz,hw,hd,dn,ds)=>{r.push(dgRect(X-hw-2,X-hw,cz-hd-2,cz+hd+2),dgRect(X+hw,X+hw+2,cz-hd-2,cz+hd+2));
    for(const[has,z0,z1]of[[dn,cz-hd-2,cz-hd],[ds,cz+hd,cz+hd+2]]){if(has)r.push(dgRect(X-hw,X-4,z0,z1),dgRect(X+4,X+hw,z0,z1));else r.push(dgRect(X-hw,X+hw,z0,z1));}};
  room(0,20,20,true,false);room(-56,20,20,true,true);room(-122,30,30,false,true);
  for(const[z0,z1]of[[-36,-20],[-92,-76]])r.push(dgRect(X-6,X-4,z0,z1),dgRect(X+4,X+6,z0,z1));return r;}
function dgBuild(){if(DG.built)return;DG.built=true;const grp=new THREE.Group(),X=DG.x;DG.grp=grp;scene.add(grp);
  const put=(n,x,z,ry=0)=>{const h=new THREE.Group();h.position.set(x,0,z);h.rotation.y=ry;grp.add(h);withMdl(n,m=>h.add(m.clone(true)));return h;};
  put('d_halle',X,0);put('d_gang',X,-28);put('d_halle',X,-56);put('d_gang',X,-84);put('d_thron',X,-122);put('d_tor',X,20);DG.portal=put('d_portal',X,19,PI);
  DG.gates=[{z:-20},{z:-76}].map(o=>Object.assign(o,{g:put('d_tor',X,o.z),y:0}));
  for(const[x,z,c]of[[X-16,-16,0xa040ff],[X+16,16,0xa040ff],[X,-56,0xff7020],[X-10,-140,0xff4020],[X+10,-140,0xff4020],[X,-105,0xa040ff]]){const l=new THREE.PointLight(c,1.6,45,2);l.position.set(x,6,z);grp.add(l);}
  if(!THREE.GLTFLoader||location.protocol==='file:'){const wm=lam({color:0x3a3648}),fm=lam({color:0x2a2632});P(G.box,fm,grp,X,-.25,-66,64,.5,176);for(const b of dgBlockers())P(G.box,wm,grp,(b.x0+b.x1)/2,5,(b.z0+b.z1)/2,b.x1-b.x0,10,b.z1-b.z0);}
  grp.visible=false;}
function enterDungeon(){if(player.lv<30){dialog([['Fennick','Die Runen am Tor glühen auf und stoßen mich zurück. Eine kalte Stimme flüstert: „Komm wieder, wenn du Stufe 30 erreicht hast.“']]);
    toast(`Die Schattengruft öffnet sich erst ab Stufe 30 (du bist Stufe ${player.lv})`);return;}
  dgBuild();if(riding)toggleBroom();DG.on=true;DG.grp.visible=true;DG.stage=0;DG.list=[];
  blockers.push(...dgBlockers());for(const gt of DG.gates){gt.open=false;gt.y=0;gt.g.position.y=0;gt.blk=dgRect(DG.x-4,DG.x+4,gt.z-1,gt.z+1);blockers.push(gt.blk);}
  DG.exitI={x:DG.x,z:18,r:4,label:'Die Gruft verlassen',fn:()=>leaveDungeon(true)};inter.push(DG.exitI);
  player.pos.set(DG.x,0,8);player.vy=0;player.rot=PI;camYaw=0;player.check.copy(player.pos);
  dgSpawnRoom(0);flash('#000',.8);beep(110,.8,'sawtooth',.06);toast('Die Schattengruft');save();}
function dgSpawnRoom(i){const X=DG.x,L=[];
  if(i===0){for(let k=0;k<6;k++)L.push(skelE(X-14+k*5.6,-12+(k%2)*6,{}));L.push(ghostE(X-12,-4,{}),ghostE(X+12,-4,{}));}
  else if(i===1){L.push(golemE(X-8,-62,{}),golemE(X+8,-62,{}));for(let k=0;k<4;k++)L.push(skelE(X-15+k*10,-48,{}));for(let k=0;k<3;k++)L.push(ghostE(X-12+k*12,-70,{}));}
  else{const b=lordE(X,-135);b.onDie=()=>dgVictory(b);L.push(b,skelE(X-8,-128,{}),skelE(X+8,-128,{}));}
  for(const e of L)e.room=i;DG.list.push(...L);}
function dgOpen(i){const gt=DG.gates[i];if(!gt||gt.open)return;gt.open=true;blockers=blockers.filter(b=>b!==gt.blk);beep(200,.6,'square',.05);}
function dgTick(dt){if(!DG.on)return;if(player.pos.x<1700){leaveDungeon(false);return;}
  for(const gt of DG.gates){const ty=gt.open?8.6:0;gt.y+=(ty-gt.y)*Math.min(1,dt*1.5);gt.g.position.y=gt.y;}
  const alive=i=>DG.list.some(e=>e.room===i&&e.hp>0);
  if(DG.stage===0&&!alive(0)){DG.stage=1;dgOpen(0);toast('Das Gitter hebt sich …');}
  if(DG.stage===1&&player.pos.z<-38){DG.stage=2;dgSpawnRoom(1);toast('Steingolems erwachen!');}
  if(DG.stage===2&&!alive(1)){DG.stage=3;dgOpen(1);toast('Der Weg zum Thronsaal ist frei');}
  if(DG.stage===3&&player.pos.z<-95){DG.stage=4;dgSpawnRoom(2);dialog([['Nachtfürst Varkhul','Ein Lehrling. In meiner Gruft. Wie niedlich.'],['Nachtfürst Varkhul','Ich habe Könige gespalten. Dich spalte ich zum Frühstück.']]);}}
function dgVictory(b){const c=b.g.position;F.dgK=(F.dgK|0)+1;if(F.dgK===1||Math.random()<.25)dropItem(weltenspalter(),c.x,c.z);
  for(let i=0;i<2;i++)dropItem(makeItem(8,Math.max(1,rollRar(.3))),c.x,c.z);
  for(const e of DG.list)if(e.hp>0&&e!==b){e.hp=0;world.remove(e.g);}
  DG.exit2={x:DG.x,z:-112,r:4,label:'Zurück an die Oberfläche',fn:()=>leaveDungeon(true)};inter.push(DG.exit2);
  const pg=new THREE.Group();pg.position.set(DG.x,0,-112);DG.grp.add(pg);DG.p2=pg;withMdl('d_portal',m=>pg.add(m.clone(true)));
  flash('#ffd080',.6);beep(520,.8,'triangle',.08);toast('Der Nachtfürst ist besiegt!');
  dialog([['Nachtfürst Varkhul','Unmöglich … von einem … Lehrling …'],['Erzähler',F.dgK===1?'Aus der Rüstung des Nachtfürsten fällt eine Klinge, so schwer, dass der Boden knirscht: der Weltenspalter.':'Der Nachtfürst zerfällt zu Asche. Er wird wiederkehren, so wie immer.']]);save();}
function leaveDungeon(byPortal){if(!DG.on)return;DG.on=false;if(DG.grp)DG.grp.visible=false;
  for(const e of DG.list)if(e.hp>0){e.hp=0;world.remove(e.g);}DG.list=[];
  blockers=blockers.filter(b=>!b.dg);inter=inter.filter(i=>i!==DG.exitI&&i!==DG.exit2);if(DG.p2){DG.grp.remove(DG.p2);DG.p2=null;}
  if(activeBoss&&activeBoss.kind==='lord'){activeBoss=null;$('boss').hidden=true;}
  shots.forEach(s=>world.remove(s.m));shots=[];
  if(byPortal&&GRUFT.ex!==undefined){player.pos.set(GRUFT.ex,H(GRUFT.ex,GRUFT.ez)+.5,GRUFT.ez);player.vy=0;player.check.copy(player.pos);flash('#000',.6);toast('Zurück an der Oberfläche');}save();}
function extTick(dt){for(const k in ANIM)ANIM[k](dt);if(grass)grass.visible=!(DG.on||FE.on);if(state!=='play')return;dgTick(dt);gruftTick(dt);
  if(!DG.on&&!FE.on&&player.pos.x>1700&&GRUFT.ex!==undefined){player.pos.set(GRUFT.ex,H(GRUFT.ex,GRUFT.ez)+.5,GRUFT.ez);player.vy=0;player.check.copy(player.pos);}}

function buildChar(g,robe,cls){cls=cls||'magier';if(CHARGLB[cls])return buildCharGLB(g,robe,cls);const mat=(k,c,e)=>M(k,()=>lam(e?{color:c,emissive:e}:{color:c}));
  const skin=mat('skin',0xffc8a0),eye=M('eye',()=>basic(0x120818)),gold=mat('buckle',0xffd040,0x402000),steel=mat('steel',0xc8ccd8),steelD=mat('steelD',0x6a7080),
    wood=mat('staff',0x6a3a1a),leather=mat('belt',0x5a3418),dark=mat('rogueD',0x1e1a26);
  const B={ph:0,bob:0,top:3.8,orbY:1.35,orbS:1.3};
  const legs=(pants,boot,tall)=>{for(const s of[-1,1]){const leg=new THREE.Group();leg.position.set(s*.2,.8,0);g.add(leg);P(G.cyl,pants,leg,0,-.32,0,.11,.64,.11);
    if(tall)P(G.cyl,boot,leg,0,-.5,0,.135,.34,.135);P(G.box,boot,leg,0,-.7,.07,.24,.17,.38);B[s<0?'legL':'legR']=leg;}};
  const arms=(sleeve,cuff)=>{for(const s of[-1,1]){const sh=new THREE.Group();sh.position.set(s*.42,1.78,0);g.add(sh);P(G.cyl,sleeve,sh,0,-.22,0,.1,.46,.1);
    const el=new THREE.Group();el.position.set(0,-.45,0);sh.add(el);P(G.cyl,sleeve,el,0,-.18,0,.12,.38,.12);P(G.cyl,cuff,el,0,-.36,0,.13,.06,.13);P(G.sph,skin,el,0,-.46,0,.11,.12,.1);
    if(s<0){B.armL=sh;B.foreL=el;}else{B.armR=sh;B.foreR=el;}}const gr=new THREE.Group();gr.position.set(0,-.46,0);B.foreR.add(gr);B.grip=gr;};
  const head=(nose=true)=>{P(G.sph,skin,g,0,1.98,0,.36);for(const s of[-1,1])P(G.sph,eye,g,s*.13,2.05,.31,.05,.06,.04);if(nose)P(G.sph,mat('nose',0xff8a7a),g,0,1.95,.36,.11);};
  if(cls==='ritter'){/* Sonnenritter: Rüstung, Helm mit Federbusch, Wappenrock, Schwert und Schild */
    legs(steel,steelD,true);P(G.tap,steel,g,0,1.05,0,.46,.42,.42);P(G.box,robe,g,0,1.15,.23,.42,.85,.05);P(G.box,robe,g,0,1.15,-.23,.42,.85,.05);
    P(G.cyl,steel,g,0,1.56,0,.38,.6,.32);P(G.cyl,leather,g,0,1.3,0,.42,.1,.37);P(G.box,gold,g,0,1.3,.37,.14,.11,.04);P(G.box,robe,g,0,1.6,.31,.3,.38,.03);
    for(const s of[-1,1])P(G.sph,steel,g,s*.45,1.82,0,.21,.15,.21);head();P(G.box,mat('stache',0x7a4a20),g,0,1.86,.34,.2,.05,.04);
    P(G.cap,steel,g,0,2.06,0,.41,.42,.41);P(G.box,steel,g,0,2.02,.37,.05,.26,.04);P(G.cyl,steelD,g,0,2.08,0,.42,.05,.42);
    const pl=P(G.cone,robe,g,0,2.62,-.08,.13,.55,.32);pl.rotation.x=-.25;arms(steel,steelD);
    P(G.box,steel,B.grip,0,.78,0,.09,1.25,.025);P(G.box,gold,B.grip,0,.12,0,.42,.06,.08);P(G.cyl,leather,B.grip,0,-.06,0,.04,.26,.04);P(G.sph,gold,B.grip,0,-.22,0,.06);
    P(G.cyl,robe,B.foreL,-.17,-.25,0,.42,.06,.42).rotation.z=PI/2;P(G.torus,gold,B.foreL,-.2,-.25,0,.42,.42,.25).rotation.y=PI/2;P(G.sph,gold,B.foreL,-.22,-.25,0,.08);
    B.top=3.1;B.orbY=1.42;B.orbS=.9;}
  else if(cls==='feuer'){/* Feuerhexer: Hexenhut mit Knick, rote Haare, Zauberstab, Flamme in der Hand */
    const hair=mat('fhair',0xff5a1a,0x401000);legs(mat('fpants',0x3a1010),mat('fboot',0x1a1010),true);P(G.cone,robe,g,0,1.2,0,.6,1.3,.6);
    P(G.cyl,robe,g,0,1.56,0,.33,.56,.29);P(G.cyl,dark,g,0,1.34,0,.38,.16,.34);P(G.box,gold,g,0,1.34,.35,.12,.12,.04);for(const s of[-1,1])P(G.sph,robe,g,s*.37,1.78,0,.14);
    P(G.sph,hair,g,0,1.98,-.1,.4,.42,.37);for(const s of[-1,1])P(G.cone,hair,g,s*.3,1.66,-.12,.13,.55,.13).rotation.x=PI;head();
    P(G.cyl,robe,g,0,2.22,0,.95,.06,.95);P(G.cyl,mat('fband',0xffb020,0x603000),g,0,2.34,0,.5,.1,.5);P(G.cone,robe,g,0,2.85,-.05,.5,1.2,.5).rotation.x=-.12;
    const tip=P(G.cone,robe,g,0,3.6,-.32,.24,.75,.24);tip.rotation.x=-1.0;arms(robe,mat('fcuff',0xffb020));
    P(G.cyl,mat('wand',0x2a1408),B.grip,0,.18,0,.035,.8,.035);P(G.sph,basic(0xffd060),B.grip,0,.6,0,.07);
    const fl=glow(0xff6a20,1);fl.position.set(0,-.58,0);B.foreL.add(fl);P(G.sph,basic(0xffa040),B.foreL,0,-.6,0,.09);B.top=3.7;B.orbY=.62;B.orbS=1;}
  else if(cls==='druide'){/* Mooshüter: Kapuzenumhang mit Geweih, Fellkragen, Blätter, knorriger Stab */
    const fur=mat('fur',0x6a4a2a),leaf=mat('leaf',0x4aa040),horn=mat('antler',0xd8c8a0);legs(mat('dpants',0x3a3020),leather,false);
    P(G.cone,robe,g,0,1.05,0,.66,1.5,.66);P(G.cyl,robe,g,0,1.56,0,.35,.56,.31);P(G.cyl,mat('rope',0x9a7a40),g,0,1.3,0,.4,.07,.36);P(G.sph,leaf,g,0,1.3,.37,.1,.07,.05);
    P(G.torus,fur,g,0,1.84,0,.36,.36,.55).rotation.x=PI/2;for(const s of[-1,1]){const l=P(G.cone,leaf,g,s*.45,1.86,0,.2,.32,.2);l.rotation.z=-s*1.0;}
    head();P(G.cone,mat('dbeard',0x8aa080),g,0,1.66,.24,.27,.55,.26).rotation.x=PI;P(G.cap,robe,g,0,2.06,-.04,.43,.46,.45);P(G.cone,robe,g,0,2.02,-.42,.2,.42,.2).rotation.x=-1.25;
    for(const s of[-1,1]){P(G.cyl,horn,g,s*.24,2.6,-.05,.045,.55,.045).rotation.z=-s*.5;P(G.cyl,horn,g,s*.42,2.78,-.05,.035,.32,.035).rotation.z=-s*1.15;P(G.cyl,horn,g,s*.2,2.95,-.02,.035,.28,.035).rotation.z=s*.3;}
    arms(robe,fur);P(G.cyl,wood,B.grip,0,.18,0,.07,2.4,.07);P(G.torus,wood,B.grip,0,1.48,0,.2,.2,.35);for(const s of[-1,1])P(G.sph,leaf,B.grip,s*.13,1.3,.03,.1,.05,.14);B.top=3.2;B.orbY=1.48;}
  else if(cls==='strolch'){/* Glücksstrolch: Kapuze, Maske, kurzer Umhang, Wams mit Taschen, Dolche */
    legs(mat('spants',0x2a2230),leather,true);P(G.cone,robe,g,0,1.32,0,.52,1.0,.52);P(G.cyl,robe,g,0,1.56,0,.33,.56,.29);P(G.cyl,leather,g,0,1.3,0,.38,.09,.34);
    for(const s of[-1,1])P(G.box,leather,g,s*.3,1.22,.24,.13,.15,.08);P(G.box,dark,g,0,1.58,.3,.08,.78,.03).rotation.z=.7;
    const cp=P(G.box,dark,g,0,1.3,-.34,.62,1.1,.05);cp.rotation.x=.12;for(const s of[-1,1])P(G.sph,robe,g,s*.37,1.78,0,.14);
    head(false);P(G.cyl,dark,g,0,1.9,0,.375,.15,.375);P(G.cap,dark,g,0,2.06,-.03,.41,.44,.43);P(G.cone,dark,g,0,2.0,-.42,.18,.42,.18).rotation.x=-1.25;
    arms(robe,leather);P(G.box,steel,B.grip,0,.38,0,.065,.52,.02);P(G.box,gold,B.grip,0,.1,0,.2,.04,.05);P(G.cyl,leather,B.grip,0,-.02,0,.035,.18,.035);
    P(G.box,leather,g,-.32,1.12,.12,.08,.34,.05).rotation.z=.3;B.top=2.6;B.orbY=.66;B.orbS=.8;}
  else{/* Sternenmagier: Spitzhut, Bart, langer Stab */
    legs(mat('pants',0x3a2a4a),mat('boot',0x4a2a14),false);P(G.cone,robe,g,0,1.12,0,.62,1.4,.62);P(G.cyl,robe,g,0,1.56,0,.34,.56,.3);
    P(G.cyl,leather,g,0,1.3,0,.4,.1,.36);P(G.box,gold,g,0,1.3,.36,.14,.11,.04);for(const s of[-1,1])P(G.sph,robe,g,s*.37,1.78,0,.15);
    head();P(G.cone,mat('beardW',0xeeeeff),g,0,1.62,.24,.31,.68,.3).rotation.x=PI;
    const hat=P(G.cone,robe,g,0,2.95,-.12,.55,1.7,.55);hat.rotation.x=-.35;P(G.cyl,robe,g,0,2.15,0,.88,.08,.88);arms(robe,mat('cuff',0xe8d8a0));
    P(G.cyl,wood,B.grip,0,.2,0,.05,2.3,.05);P(G.sph,basic(0xaffcff),B.grip,0,1.35,0,.15);}
  poseIdle(B,0);return B;}
function rebuildBody(g,refs,cls){if(!CHAR_BODIES.some(e=>e[0]===g))CHAR_BODIES.push([g,refs]);if(refs.root)g.remove(refs.root);refs.root=new THREE.Group();g.add(refs.root);const B=buildChar(refs.root,refs.robe,cls);refs.grip=B.grip;refs.cls=cls;g.userData.body=B;
  if(refs.orb){if(refs.orb.parent)refs.orb.parent.remove(refs.orb);refs.orb.position.set(0,B.orbY,0);refs.grip.add(refs.orb);}if(g===hero)setTimeout(applyWeaponLook,0);return B;}
function poseIdle(B,t){B.armL.rotation.set(0,0,-.12+Math.sin(t*2)*.02);B.foreL.rotation.set(-.15,0,0);B.armR.rotation.set(-.45,0,.12);B.foreR.rotation.set(-.55,0,0);B.grip.rotation.set(1,0,-.12);B.legL.rotation.set(0,0,0);B.legR.rotation.set(0,0,0);}
function animBody(g,spd,dt){const B=g.userData.body;if(!B)return;const k=Math.min(1,spd/9);poseIdle(B,time);if(k<.04){B.bob=0;return;}B.ph+=dt*(5+spd*.55);const s=Math.sin(B.ph)*k;
  B.legL.rotation.x=s*.65;B.legR.rotation.x=-s*.65;B.armL.rotation.x=-s*.55;B.foreL.rotation.x=-.15-.35*k;B.armR.rotation.x=-.45+s*.12;B.bob=Math.abs(Math.cos(B.ph))*.08*k;}
const hero=new THREE.Group(),HEROL={},heroLast=new THREE.Vector3();
(()=>{const robe=lam({map:T.robe(1)});HEROL.robe=robe;HEROL.orb=glow(0x5ff3ff,1.3);rebuildBody(hero,HEROL,'magier');})();
scene.add(hero);loadCharModels();

