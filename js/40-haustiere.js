/* Der Fluch der Sonnenfratze — 40-haustiere.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Haustiere =====
   Folgen dir (hüpfen oder fliegen), sammeln Gold ein, greifen Gegner mit Funken an und geben einen kleinen Bonus.
   Katze, Fuchs und Eule gibt es im Miezomaten zu kaufen. Sternchen und Glutling nur als seltene Kapsel. */
const PETS={
  katze:{n:'Mietzi',a:'Katze',m:'pet_katze',r:1,st:{krit:5},d:'+5 % Krit-Chance',p:3000,col:0xff8ac0},
  fuchs:{n:'Flinkfuchs',a:'Fuchs',m:'pet_fuchs',r:2,st:{gold:15},d:'+15 % Gold, holt Münzen aus großer Entfernung',p:7000,col:0xffa040,mag:16},
  eule:{n:'Uhu Ulrich',a:'Eule',m:'pet_eule',r:2,st:{regen:25},d:'+25 % Manaregeneration, fliegt',p:7000,col:0xc8a070,fly:2.4},
  stern:{n:'Sternchen',a:'Sternchen',m:'pet_stern',r:3,st:{hp:2},d:'+2 Herzen, heilt alle 30 s ein Herz',col:0xffe27a,fly:2.8,heal:1},
  drache:{n:'Glutling',a:'Mini-Glutdrache',m:'pet_drache',r:4,st:{dmg:3},d:'Spuckt Feuer: stärkere Angriffe, setzt Gegner in Brand',col:0xff6a1a,fire:1}};
IWT.pet=1e-9;
const PET={g:null,id:null,atk:1.5,heal:30,shots:[],hop:0,last:new THREE.Vector3()};
function petOwn(id){return!!(F.pets||{})[id];}
function petApply(){const id=F.pet&&petOwn(F.pet)?F.pet:null;if(id){const P_=PETS[id];RPG.eq.pet={id:-78,slot:'pet',r:P_.r,name:'Haustier: '+P_.n,st:Object.assign({},P_.st),lvl:1,val:0};}else delete RPG.eq.pet;recomputeStats();petSpawn();}
function petSpawn(){if(PET.g){if(PET.g.parent)PET.g.parent.remove(PET.g);PET.g=null;}PET.id=F.pet&&petOwn(F.pet)?F.pet:null;if(!PET.id)return;const P_=PETS[PET.id],g=new THREE.Group();
  const pp=player.pos;g.position.set(pp.x-2,pp.y,pp.z-2);world.add(g);PET.g=g;withMdl(P_.m,()=>{if(PET.g!==g)return;const m=mdlClone(P_.m);m.scale.setScalar(P_.fly?1.35:1.6);g.add(m);});}
function petGive(id,how){F.pets=F.pets||{};if(F.pets[id]){const g=(PETS[id].p||12000)/3|0;player.gold+=g;toast(`${PETS[id].n} hast du schon. Mietze tauscht das gegen ${g} Gold.`);return;}
  F.pets[id]=1;F.pet=id;petApply();sfx('miau');if(typeof agBanner==='function')agBanner(how==='zieh'?'NEUES HAUSTIER!':'HAUSTIER',`${PETS[id].n} (${PETS[id].a})`,RAR[PETS[id].r].c,3.2);save();}
function petRows(){const out=[];for(const id in PETS){const P_=PETS[id],own=petOwn(id);
    if(own)out.push({n:`${P_.n} · ${P_.a}${F.pet===id?' · dabei':''}`,c:RAR[P_.r].c,d:P_.d,p:F.pet===id?'Heimschicken':'Mitnehmen',ok:()=>true,buy:()=>{F.pet=F.pet===id?null:id;petApply();}});
    else if(P_.p)out.push({n:`Haustier: ${P_.a}`,c:RAR[P_.r].c,d:`${RAR[P_.r].n} · ${P_.d}`,p:P_.p+' Gold',ok:()=>player.gold>=P_.p,buy:()=>{player.gold-=P_.p;petGive(id,'kauf');}});
    else out.push({n:`Haustier: ${P_.a}`,c:RAR[P_.r].c,d:`${RAR[P_.r].n} · ${P_.d} · nur aus Kapseln`,p:'—',ok:()=>false,buy:()=>{}});}return out;}
/* Kapsel: kleine Chance auf ein Haustier */
{const _md=miezDraw;miezDraw=function(){if(player.gold>=MZ.price&&Math.random()<.045){player.gold-=MZ.price;const r=Math.random(),id=r<.12?'drache':r<.38?'stern':pick(['katze','fuchs','eule']);
    flash('#ff8ac0',.25);return petGive(id,'zieh');}return _md();};}
/* ---------- Verhalten ---------- */
function petTarget(){let best=null,bd=13;for(const e of enemies){if(e.hp<=0||e.type==='static'||e.shield||!(e.aggro||e.aggroT>0))continue;const d=Math.hypot(e.g.position.x-PET.g.position.x,e.g.position.z-PET.g.position.z);if(d<bd){bd=d;best=e;}}return best;}
ANIM.haustier=dt=>{for(let i=PET.shots.length-1;i>=0;i--){const s=PET.shots[i];s.t+=dt;const e=s.e,tp=e.g.position.clone().setY(e.g.position.y+(e.hitY||1.2));s.s.position.lerpVectors(s.from,tp,Math.min(1,s.t/.35));
    if(s.t>=.35){world.remove(s.s);PET.shots.splice(i,1);if(e.hp>0){spellHit(e,s.dmg,tp);burst(tp,s.col);if(s.fire&&typeof burnTick==='function')e.burn=Math.max(e.burn||0,2.5);}}}
  if(!PET.g||!PET.id)return;const P_=PETS[PET.id],g=PET.g,pp=player.pos,p=g.position;if(state!=='play'&&state!=='fish'&&state!=='menu')return;
  /* Platz hinter dem Spieler, leicht seitlich */
  const ra=player.rot,tx=pp.x-Math.sin(ra)*2.2+Math.cos(ra)*1.4,tz=pp.z-Math.cos(ra)*2.2-Math.sin(ra)*1.4,dx=tx-p.x,dz=tz-p.z,d=Math.hypot(dx,dz);
  if(d>35){p.set(tx,pp.y,tz);}else if(d>.4){const sp=Math.min(d*3,(d>8?14:7))*dt;p.x+=dx/d*sp;p.z+=dz/d*sp;g.rotation.y=Math.atan2(dx,dz);PET.hop+=dt*11;}else{PET.hop=0;g.rotation.y+=(Math.atan2(pp.x-p.x,pp.z-p.z)-g.rotation.y)*Math.min(1,dt*3);}
  const gy=H(p.x,p.z),base=isFinite(gy)?gy:pp.y;
  if(P_.fly)p.y=base+P_.fly+Math.sin(time*2.4)*.25;else p.y=Math.max(base,pp.y-2)+(d>.4?Math.abs(Math.sin(PET.hop))*.35:0);
  if(PET.id==='stern'&&g.children[0])g.children[0].rotation.z=Math.sin(time*2)*.25;
  if(state!=='play')return;
  /* Gold einsammeln */
  const mag=P_.mag||7;for(const k of pickups){if(k.kind!=='gold')continue;const q=k.g.position,ex=pp.x-q.x,ez=pp.z-q.z,dd=Math.hypot(ex,ez);if(dd<mag&&dd>.5){q.x+=ex/dd*Math.min(dd,16*dt);q.z+=ez/dd*Math.min(dd,16*dt);}}
  /* Angreifen */
  PET.atk-=dt;if(PET.atk<=0){const e=petTarget();PET.atk=e?(P_.fire?2.2:2.6):.6;if(e){const from=p.clone().setY(p.y+.6),s=glow(P_.col,P_.fire?2.6:1.8);s.position.copy(from);world.add(s);
      PET.shots.push({s,from,e,t:0,col:P_.col,fire:P_.fire,dmg:Math.max(1,Math.round(totalDmg()*dmgMul()*(.18+P_.r*.05)*(P_.fire?1.6:1)))});if(PET.id==='katze'||PET.id==='fuchs')sfx('miau');}}
  /* Sternchen heilt */
  if(P_.heal){PET.heal-=dt;if(PET.heal<=0){PET.heal=30;if(player.hp<player.maxHp){player.hp++;updHUD();burst(pp.clone().setY(pp.y+2),0xffe27a);feed('Sternchen heilt dich','#ffe27a');}}}};
{const _ba=buildAll;buildAll=function(...a){const r=_ba(...a);PET.g=null;PET.shots=[];setTimeout(()=>{try{petApply();}catch(e){console.error(e);}},600);return r;};}
