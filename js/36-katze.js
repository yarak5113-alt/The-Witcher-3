/* Der Fluch der Sonnenfratze — 36-katze.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Stab-Aussehen und Katzen-Kosmetik =====
   - Zehn Blender-Stäbe (models/s_*.glb): jeder Stab zeigt in der Hand und im Inventar sein eigenes Modell.
   - Katzenohren und Pfotensocken (neue Plätze „ohren“/„socken“), Samtpfoten als Waffe (kind 'pfoten').
   - Mietzes Miezomat am Marktplatz: ziehen oder direkt kaufen. */

/* ---------- Stäbe ---------- */
const STAB_LOOK={lehrling:{m:'s_lehrling',tip:1.42},eiche:{m:'s_eiche',tip:1.4},knochen:{m:'s_knochen',tip:1.2},kristall:{m:'s_kristall',tip:1.32},stern:{m:'s_stern',tip:1.38},
  sonne:{m:'s_sonne',tip:1.36},angel:{m:'s_angel',tip:.92},loeffel:{m:'s_loeffel',tip:1.2},glut:{m:'s_glut',tip:1.3},kosmos:{m:'s_kosmos',tip:1.37}};
/* Welches Stabmodell gehört zu einem Gegenstand? null = Klassenwaffe bleibt (Startstab) */
function stabLook(it){if(!it||it.slot!=='stab'||it.kind)return null;if(it.set==='glut')return'glut';if(it.set==='stern')return'kosmos';const n=it.name||'';
  if(/Lehrlingsstab/.test(n))return null;if(/Sonnenstab/.test(n))return'sonne';if(/Blitzangel/.test(n))return'angel';if(/Kochlöffel/.test(n))return'loeffel';
  if(/Eichen/.test(n))return'eiche';if(/Knochen/.test(n))return'knochen';if(/Kristall/.test(n))return'kristall';if(/Sternen/.test(n))return'stern';return'lehrling';}
/* Schlüssel fürs Inventarbild */
function itemLook(it){if(!it||it.pot)return undefined;if(it.kind==='pfoten'||it.kind==='ohren'||it.kind==='socken')return it.kind+':'+(it.col||'schwarz');
  if(it.slot==='stab'&&!it.kind)return'st:'+(stabLook(it)||'lehrling');return it.kind;}

/* ---------- Katzen-Kosmetik ---------- */
const CAT_COL={schwarz:{n:'Schwarz',h:0x2a2632},weiss:{n:'Weiß',h:0xffffff},kuerbis:{n:'Kürbis',h:0xf0904a}};
const CAT_KIND={ohren:{n:'Katzenohren',m:'k_ohren',p:2500},socken:{n:'Pfotensocken',m:'k_socke',p:2500},pfoten:{n:'Samtpfoten',m:'k_pfote',p:6000}};
/* eigene Plätze, nicht aufzählbar, damit zufällige Beute sie nie würfelt */
Object.defineProperty(SLOTS,'ohren',{value:{n:'Katzenohren',g:'n',bases:['Katzenohren'],main:'gold'},enumerable:false});
Object.defineProperty(SLOTS,'socken',{value:{n:'Schuhe',g:'f',bases:['Pfotensocken'],main:'spd'},enumerable:false});
Object.assign(ISZ,{ohren:[1,1],socken:[1,1]});Object.assign(IWT,{ohren:.2,socken:.3});Object.assign(SLOTN,{ohren:'Katzenohren',socken:'Schuhe'});
const catTier=()=>Math.max(1,Math.min(12,Math.round((player.lv||1)/4)));
function catItem(kind,col){const t=catTier(),cn=CAT_COL[col].n;
  if(kind==='pfoten'){const it=makeItem(t,3,'stab');it.kind='pfoten';it.col=col;it.name=`Samtpfoten (${cn})`;it.st.krit=(it.st.krit||0)+8;it.st.spd=(it.st.spd||0)+6;it.val=1500;return it;}
  if(kind==='ohren')return{id:RPG.uid++,slot:'ohren',r:2,kind,col,name:`Katzenohren (${cn})`,st:{gold:10+2*t,krit:3+t},lvl:t,val:600};
  return{id:RPG.uid++,slot:'socken',r:2,kind:'socken',col,name:`Pfotensocken (${cn})`,st:{spd:5+t,def:2+t},lvl:t,val:600};}
/* Fell einfärben: Material „cat_fur“/„cat_band“ ist hell und wird je Farbe getönt (Materialien je Farbe geteilt) */
const CAT_MAT={};
function catTint(root,col){const h=(CAT_COL[col]||CAT_COL.schwarz).h;root.traverse(o=>{if(!o.isMesh||!o.material||!/^cat_(fur|band)/.test(o.material.name))return;
  const k=o.material.name+'|'+col;if(!CAT_MAT[k]){CAT_MAT[k]=o.material.clone();CAT_MAT[k].color.setHex(o.material.name==='cat_band'&&col==='weiss'?0xf4c0d8:h);}o.material=CAT_MAT[k];});return root;}
/* Wo sitzen die Ohren je Klasse: [Höhe Kopfmitte, z, Größe] */
const CAT_EAR={magier:[2.62,-.12,1.05],ritter:[2.08,0,1.15],feuer:[2.4,-.02,1.2],druide:[2.12,-.02,1.2],strolch:[1.98,0,1.1]};

/* ---------- Aussehen am Helden ---------- */
applyWeaponLook=function(){if(typeof RPG==='undefined')return;const B=hero.userData.body;if(!B||!B.grip)return;const it=RPG.eq.stab;
  const look=it&&it.kind==='pfoten'?'pfoten:'+(it.col||'schwarz'):it&&WPN_MDL[it.kind]?'w:'+it.kind:(stabLook(it)?'st:'+stabLook(it):null);
  if(B.wpnK!==look){B.wpnK=look;if(B.wpn){if(B.wpn.parent)B.wpn.parent.remove(B.wpn);B.wpn=null;}if(B.paws){for(const p of B.paws)if(p.parent)p.parent.remove(p);B.paws=null;}
    for(const c of B.grip.children)if(c!==HEROL.orb)c.visible=!look;const orb=HEROL.orb;
    if(orb){orb.visible=!(look&&look.startsWith('pfoten'));orb.position.y=look&&look.startsWith('st:')?STAB_LOOK[look.slice(3)].tip:B.orbY;}
    if(look&&look.startsWith('w:')){const k=WPN_MDL[it.kind];withMdl(k,()=>{if(hero.userData.body!==B||B.wpnK!==look)return;const m=mdlClone(k);if(k==='w_weltenspalter')m.scale.setScalar(.9);B.wpn=m;B.grip.add(m);});}
    else if(look&&look.startsWith('st:')){const k=STAB_LOOK[look.slice(3)].m;withMdl(k,()=>{if(hero.userData.body!==B||B.wpnK!==look)return;const m=mdlClone(k);B.wpn=m;B.grip.add(m);});}
    else if(look){const col=look.split(':')[1];withMdl('k_pfote',()=>{if(hero.userData.body!==B||B.wpnK!==look)return;B.paws=[];
      for(const F_ of[B.foreL,B.foreR]){const m=catTint(mdlClone('k_pfote'),col);m.position.copy(B.grip.position);m.scale.setScalar(1.05);F_.add(m);B.paws.push(m);}});}}
  applyCatLook(B);};
function applyCatLook(B){const eo=RPG.eq.ohren,es=RPG.eq.socken,key=(eo?eo.col:'-')+'/'+(es?es.col:'-')+'/'+(HEROL.cls||'');if(B.catK===key)return;B.catK=key;
  if(B.cat){for(const o of B.cat)if(o.parent)o.parent.remove(o);}B.cat=[];
  if(eo)withMdl('k_ohren',()=>{if(hero.userData.body!==B||B.catK!==key)return;const a=CAT_EAR[HEROL.cls]||CAT_EAR.magier,m=catTint(mdlClone('k_ohren'),eo.col);
    m.position.set(0,a[0],a[1]);m.scale.setScalar(a[2]);(HEROL.root||hero).add(m);B.cat.push(m);});
  if(es)withMdl('k_socke',()=>{if(hero.userData.body!==B||B.catK!==key)return;for(const L of[B.legL,B.legR]){if(!L)continue;const m=catTint(mdlClone('k_socke'),es.col);L.add(m);B.cat.push(m);}});}

/* ---------- Inventarbilder aus den echten 3D-Modellen ---------- */
const ICR={r:null};
function icr(){if(ICR.r!==null)return ICR.r;try{const r=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});r.setPixelRatio(1);r.setClearColor(0,0);ICR.r=r;
    ICR.sc=new THREE.Scene();ICR.sc.add(new THREE.AmbientLight(0xffffff,.8));const d=new THREE.DirectionalLight(0xffffff,.75);d.position.set(2,3,5);ICR.sc.add(d);
    ICR.cam=new THREE.OrthographicCamera(-1,1,1,-1,.01,100);}catch(e){ICR.r=false;}return ICR.r;}
function lookModel(look){const[a,b]=look.split(':');if(a==='st')return{m:STAB_LOOK[b].m,ry:.6,rz:-.12};if(a==='pfoten')return{m:'k_pfote',ry:Math.PI*.92,rz:0,col:b,two:1};
  if(a==='ohren')return{m:'k_ohren',ry:.25,rz:0,col:b};if(a==='socken')return{m:'k_socke',ry:-1.1,rz:0,col:b};return null;}
const ICON_WAIT={};
function icon3d(look,w,h){const L=lookModel(look);if(!L)return null;if(!MDL[L.m]){if(!ICON_WAIT[L.m]){ICON_WAIT[L.m]=1;withMdl(L.m,()=>{for(const k in ICON)if(k.includes(look.split(':')[0]))delete ICON[k];
      try{if(!$('invP').hidden)renderInv();}catch(e){}});}return null;}
  const r=icr();if(!r)return null;const g=new THREE.Group();const add=(x,y)=>{const m=mdlClone(L.m);if(L.col)catTint(m,L.col);m.rotation.set(0,L.ry,L.rz);m.position.set(x,y,0);g.add(m);};
  if(L.two){add(-.05,.2);add(.05,-.25);}else add(0,0);ICR.sc.add(g);g.updateMatrixWorld(true);
  const bb=new THREE.Box3().setFromObject(g),c=bb.getCenter(new THREE.Vector3()),s=bb.getSize(new THREE.Vector3());let hh=Math.max(s.y/2,s.x/2*h/w)*1.08,hw=hh*w/h;
  const cam=ICR.cam;cam.left=-hw;cam.right=hw;cam.top=hh;cam.bottom=-hh;cam.position.set(c.x,c.y,c.z+20);cam.lookAt(c);cam.updateProjectionMatrix();
  r.setSize(w,h,false);r.render(ICR.sc,cam);ICR.sc.remove(g);return r.domElement;}
{const _ii=itemIcon;itemIcon=function(slot,r,kind){if(!kind||kind.indexOf(':')<0)return _ii(slot,r,kind);const k=slot+r+kind;if(ICON[k])return ICON[k];
  const[w,h]=ISZ[slot]||[1,1],S=96,c=document.createElement('canvas');c.width=w*S;c.height=h*S;const img=icon3d(kind,c.width,c.height);if(!img)return _ii(slot,r,slot==='stab'?undefined:null);
  const g=c.getContext('2d'),col=RAR[r].c,gr=g.createRadialGradient(c.width/2,c.height*.4,0,c.width/2,c.height*.4,Math.max(c.width,c.height)*.55);gr.addColorStop(0,col+'66');gr.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=gr;g.fillRect(0,0,c.width,c.height);g.drawImage(img,0,0);return ICON[k]=c.toDataURL();};}
/* Fallback-Bilder für Ohren/Socken solange die Modelle laden */
{const _ii=itemIcon;itemIcon=function(slot,r,kind){if((slot==='ohren'||slot==='socken')&&(!kind||kind.indexOf(':')<0)){const k=slot+r+'fb';if(ICON[k])return ICON[k];
  const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle='#2a2632';g.strokeStyle='#000';g.lineWidth=3;
  if(slot==='ohren'){for(const s of[-1,1]){g.beginPath();g.moveTo(32+s*6,44);g.lineTo(32+s*24,12);g.lineTo(32+s*26,46);g.closePath();g.fill();g.stroke();g.fillStyle='#f4a6c4';g.beginPath();g.moveTo(32+s*12,40);g.lineTo(32+s*22,20);g.lineTo(32+s*22,40);g.closePath();g.fill();g.fillStyle='#2a2632';}}
  else{g.fillRect(22,6,20,40);g.beginPath();g.ellipse(36,48,16,10,0,0,7);g.fill();g.fillStyle='#f4a6c4';g.beginPath();g.arc(40,52,5,0,7);g.fill();}
  return ICON[k]=c.toDataURL();}return _ii(slot,r,kind);};}

/* ---------- Samtpfoten im Kampf: rosa Funken, ab und zu ein Miau ---------- */
SFX.miau=()=>{const f=rr(520,600);sTone(f,.13,{type:'sawtooth',to:f*1.6,v:.05,a:.03,lp:1900,q:5,wet:.2});sTone(f*1.6,.3,{type:'sawtooth',to:f*.85,v:.05,a:.01,t:.13,lp:1700,q:5,vib:6,vibD:18,wet:.25});};
const CATP={n:0,prints:[],acc:0,side:1,last:null,tex:null};
{const _oh=onHit;onHit=function(e,v,crit){const r=_oh.apply(this,arguments);const it=RPG.eq.stab;if(it&&it.kind==='pfoten'&&e&&e.g){const p=e.g.position.clone();p.y+=(e.hitY||1.5);burst(p,0xff8ac0);if(++CATP.n%4===0||crit)sfx('miau');}return r;};}
/* Pfotenabdrücke beim Laufen mit Pfotensocken */
function pawTex(){if(CATP.tex)return CATP.tex;const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle='#ff8ac0';
  g.beginPath();g.ellipse(32,40,14,11,0,0,7);g.fill();for(const[x,y]of[[16,22],[26,13],[38,13],[48,22]]){g.beginPath();g.ellipse(x,y,6,7,0,0,7);g.fill();}CATP.tex=new THREE.CanvasTexture(c);return CATP.tex;}
ANIM.katze=dt=>{for(let i=CATP.prints.length-1;i>=0;i--){const p=CATP.prints[i];p.t+=dt;p.m.material.opacity=Math.max(0,.75*(1-p.t/4));if(p.t>4){world.remove(p.m);p.m.material.dispose();CATP.prints.splice(i,1);}}
  if(state!=='play'||!RPG.eq.socken||inInt()||riding){CATP.last=null;return;}const P_=player.pos;if(!CATP.last){CATP.last=P_.clone();return;}
  const d=Math.hypot(P_.x-CATP.last.x,P_.z-CATP.last.z);if(d>4){CATP.last.copy(P_);return;}CATP.acc+=d;const dir=Math.atan2(P_.x-CATP.last.x,P_.z-CATP.last.z);CATP.last.copy(P_);
  if(CATP.acc<1.1||!player.onGround)return;CATP.acc=0;CATP.side*=-1;const m=new THREE.Mesh(G.plane||new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:pawTex(),transparent:true,depthWrite:false,opacity:.75}));
  const ox=Math.cos(dir)*.22*CATP.side,oz=-Math.sin(dir)*.22*CATP.side,x=P_.x+ox,z=P_.z+oz;m.position.set(x,H(x,z)+.06,z);m.rotation.set(-Math.PI/2,0,dir+Math.PI);m.scale.setScalar(.42);
  world.add(m);CATP.prints.push({m,t:0});if(CATP.prints.length>30){const o=CATP.prints.shift();world.remove(o.m);o.m.material.dispose();}};

/* ---------- Mietzes Miezomat am Marktplatz ---------- */
const MZ={x:24,z:26,price:250,g:null};
F.catOwn=F.catOwn||{};
function catOwned(kind,col){return!!(F.catOwn||{})[kind+':'+col];}
function catGive(kind,col,how){F.catOwn=F.catOwn||{};const k=kind+':'+col;if(F.catOwn[k]){const g=CAT_KIND[kind].p/4|0;player.gold+=g;toast(`Doppelt! Mietze tauscht ${CAT_KIND[kind].n} (${CAT_COL[col].n}) gegen ${g} Gold.`);return;}
  F.catOwn[k]=1;const it=catItem(kind,col);if(!invFits(it)){toast('Rucksack voll! Mach Platz, Mietze legt es dir vor die Füße.');dropItem(it,player.pos.x,player.pos.z);}else addItem(it);
  sfx('miau');if(typeof agBanner==='function')agBanner(how==='zieh'?'MIAU!':'GEKAUFT',it.name,'#ff8ac0',3);}
function miezDraw(){if(player.gold<MZ.price){toast('Nicht genug Gold.');return;}player.gold-=MZ.price;const r=Math.random(),col=pick(Object.keys(CAT_COL));
  flash('#ff8ac0',.25);if(MZ.g)burst(new THREE.Vector3(MZ.x,(H(MZ.x,MZ.z)||0)+2.6,MZ.z),0xff8ac0);
  if(r<.07)return catGive('ohren',col,'zieh');if(r<.14)return catGive('socken',col,'zieh');if(r<.175)return catGive('pfoten',col,'zieh');
  if(r<.38){player.pots=(player.pots|0)+2;toast('Eine Kapsel mit 2 Heiltränken.');sfx('chime');return;}
  if(r<.66){const g=Math.round(MZ.price*R(.4,1.6));player.gold+=g;toast(`Eine Kapsel voller Münzen: ${g} Gold.`);sfx('coin');return;}
  const it=makeItem(Math.max(1,catTier()),rollRar(.4));if(invFits(it))addItem(it);else dropItem(it,player.pos.x,player.pos.z);toast('Eine Kapsel mit: '+it.name);}
function miezUI(){state='menu';$('shopP').querySelector('h2').textContent='Mietzes Miezomat';$('shopX').textContent='Tschüss, Mietze';
  const rows=()=>{const out=[{n:'🎁 Kapsel ziehen',c:'#ff8ac0',d:'Katzenohren, Pfotensocken oder Samtpfoten in Schwarz, Weiß oder Kürbis. Oder Gold, Tränke, Beute.',p:MZ.price+' Gold',ok:()=>player.gold>=MZ.price,buy:miezDraw},
      {n:'🎁 10 Kapseln ziehen',c:'#ff8ac0',d:'Zehn auf einmal, eine gratis.',p:MZ.price*9+' Gold',ok:()=>player.gold>=MZ.price*9,buy:()=>{player.gold+=MZ.price;for(let i=0;i<10;i++)miezDraw();}}];
    for(const kind in CAT_KIND)for(const col in CAT_COL){if(catOwned(kind,col))continue;const K=CAT_KIND[kind],p=K.p;
      out.push({n:`${K.n} (${CAT_COL[col].n})`,c:kind==='pfoten'?RAR[3].c:RAR[2].c,d:kind==='pfoten'?'Waffe · Legendär · wächst mit deiner Stufe · Krit und Tempo':kind==='ohren'?'Kopfschmuck mit Glöckchen · Glück und Krit':'Bis zum Oberschenkel · Tempo und Blocken · hinterlässt Pfotenabdrücke',p:p+' Gold',ok:()=>player.gold>=p,buy:()=>{player.gold-=p;catGive(kind,col,'kauf');}});}
    if(typeof petRows==='function')out.push(...petRows());return out;};
  const draw=()=>{const rs=rows();$('shopL').innerHTML=`<p style="margin:0 0 6px">Gold: <b style="color:var(--gold)">${player.gold}</b></p>`+rs.map((r,i)=>`<div class="shop"><div><b style="color:${r.c}">${r.n}</b><p>${r.d}</p></div><button class="btn" data-i="${i}" ${r.ok()?'':'disabled'}>${r.p}</button></div>`).join('');
    $('shopL').querySelectorAll('button').forEach(b=>b.onclick=()=>{const r=rs[+b.dataset.i];if(r&&r.ok()){r.buy();updHUD();save();draw();}});};draw();$('shopP').hidden=false;}
function miezBuild(){if(MZ.g&&MZ.g.parent)MZ.g.parent.remove(MZ.g);const g=new THREE.Group(),y=H(MZ.x,MZ.z);g.position.set(MZ.x,(isFinite(y)?y:0),MZ.z);g.rotation.y=Math.atan2(-MZ.x,-MZ.z);world.add(g);MZ.g=g;
  withMdl('k_automat',()=>{if(MZ.g!==g)return;const m=mdlClone('k_automat');m.traverse(o=>{if(o.isMesh&&o.material&&o.material.name==='glass_mz'){o.material=o.material.clone();o.material.transparent=true;o.material.opacity=.28;o.material.depthWrite=false;}});
    m.scale.setScalar(1.15);g.add(m);});
  const gl=glow(0xff8ac0,4);gl.position.y=3;g.add(gl);
  blockers.push({x0:MZ.x-.9,x1:MZ.x+.9,z0:MZ.z-.9,z1:MZ.z+.9});
  inter.push({obj:g,r:3.5,label:'Miezomat',fn:miezUI});}
{const _ba=buildAll;buildAll=function(...a){const r=_ba(...a);try{miezBuild();}catch(e){console.error(e);}F.catOwn=F.catOwn||{};return r;};}

/* ---------- v3.1: Elementar/Kosmisch abgeschwächt. Bereits geschmiedete Teile bekommen einmalig die neuen festen Werte ---------- */
ANIM.setFix=()=>{if(typeof RPG==='undefined'||typeof EL_ST==='undefined')return;let ch=false;
  for(const it of RPG.inv.concat(Object.values(RPG.eq))){if(!it||!it.set||it.fix31)continue;const T_=it.set==='glut'?EL_ST:it.set==='stern'?KO_ST:null;if(!T_||!T_[it.slot])continue;
    it.st=Object.assign({},T_[it.slot]);it.fix31=1;ch=true;}
  if(ch){recomputeStats();player.hp=Math.min(player.hp,player.maxHp);save();}};
