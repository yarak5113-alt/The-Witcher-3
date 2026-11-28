/* Der Fluch der Sonnenfratze — 27-nacht.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===================== NACHTRITTER UND GEGNER IN DER NACHT =====================
   Vier Ritter aus Blender (r_schwarz, r_grab, r_mond, r_dorn) mit beweglichem Waffenarm ('arm') und Visierleuchten.
   Alle Ritter im Spiel (knightE) tragen jetzt ein echtes Modell: normale und Hauptleute den Schwarzritter, nachts kommen alle vier Arten.
   Nachts (außerhalb der Stadt und der Innenräume) tauchen rund um den Spieler Nachtgestalten auf: Ritter, Skelette und Geister.
   Bei Sonnenaufgang verschwinden alle, die gerade nicht kämpfen. */
const NR=[{m:'r_schwarz',n:'Schwarzritter',hp:1.4,dm:1,sp:1,eye:0xff3018},{m:'r_grab',n:'Grabritter',hp:1.1,dm:0,sp:.9,eye:0x40ffd0},
  {m:'r_mond',n:'Mondritter',hp:1,dm:0,sp:1.25,eye:0x6ab8ff},{m:'r_dorn',n:'Dornenritter',hp:1.2,dm:1,sp:1,eye:0xff40d0}];
for(const v of NR)mdlLoad(v.m);
/* Modell auf einen Ritter setzen: die gezeichneten Teile verschwinden, Waffenarm und Visierleuchten kommen vom Modell */
function nkSkin(e,v){const V=NR[v]||NR[0],g=e.g;withMdl(V.m,m=>{if(!g.parent||e.skinned)return;e.skinned=1;
  for(const c of g.children)if(c!==e.eye)c.visible=false;const cl=m.clone(true);g.add(cl);
  const a=cl.getObjectByName('arm');if(a){a.rotation.x=e.arm.rotation.x;e.arm=a;}
  if(V.eye!==0xff3018){const ne=glow(V.eye,1.1);ne.position.copy(e.eye.position);g.add(ne);e.eye.visible=false;e.eye=ne;}});}
{const _k=knightE;knightE=function(x,z,cap,variant){const e=_k(x,z,cap);nkSkin(e,variant===undefined?0:variant);return e;};}
function nightKnightE(x,z,v,cap){const V=NR[v];const e=knightE(x,z,!!cap,v);rpgEnemy(e);
  e.hp=e.max=Math.round(e.hp*V.hp*(cap?2.2:1));e.dmg=(e.dmg||1)+V.dm+(cap?1:0);if(e.speed)e.speed*=V.sp;e.xp=Math.round(e.xp*(cap?3:1.4));e.gold=Math.round((e.gold||2)*(cap?3:1.5));
  e.name=(cap?'Nachtkommandant · ':'')+V.n;if(cap)e.elite=1;return e;}
/* ---------- Spawner ---------- */
const NS={list:[],cd:6,was:null};
function nsSpot(){for(let k=0;k<10;k++){const a=R(0,TAU),r=R(34,58),x=player.pos.x+Math.sin(a)*r,z=player.pos.z+Math.cos(a)*r,y=H(x,z);
  if(!isFinite(y)||isWater(x,z)||Math.hypot(x,z)<300||Math.abs(x)>1470||Math.abs(z)>1470)continue;return[x,z,y];}return null;}
function nsSpawn(){const s=nsSpot();if(!s)return;const[x,z,y]=s,r=Math.random();let L=[];
  if(r<.55){const cap=player.lv>=10&&Math.random()<.1;L.push(nightKnightE(x,z,Math.random()*4|0,cap));if(cap)feed('Ein Nachtkommandant reitet aus der Dunkelheit!','#ff8080');}
  else if(r<.78){for(let k=0;k<2;k++){const e=skelE(x+R(-3,3),z+R(-3,3),{});rpgEnemy(e);L.push(e);}}
  else if(r<.93){const e=ghostE(x,z,{});rpgEnemy(e);L.push(e);}
  else{for(let k=0;k<3;k++){const e=batE(x+R(-4,4),y+R(4,7),z+R(-4,4));rpgEnemy(e);L.push(e);}}
  for(const e of L){e.night=1;e.noRespawn=1;e.aggro=1;e.aggroT=30;NS.list.push(e);burst(e.g.position.clone().setY(e.g.position.y+1.5),0x9a6aff);}
  if(typeof sfx==='function')sfx('growl');}
function nsGone(e){if(e.hp<=0)return;e.hp=0;burst(e.g.position.clone().setY(e.g.position.y+1.5),0xffd080);world.remove(e.g);}
ANIM.nacht=dt=>{if(state!=='play'||!F)return;const night=isNightNow()&&!inInt();
  if(NS.was!==null&&night!==NS.was){if(night){feed('Die Nacht bricht herein. In der Dunkelheit regt sich etwas …','#b090ff');NS.cd=4;}
    else{let n=0;for(const e of NS.list)if(e.hp>0&&!(activeBoss===e)&&Math.hypot(e.g.position.x-player.pos.x,e.g.position.z-player.pos.z)>12){nsGone(e);n++;}if(n)feed('Die Morgensonne vertreibt die Nachtgestalten','#ffd080');}}
  NS.was=night;NS.list=NS.list.filter(e=>e.hp>0);
  for(const e of NS.list)if(Math.hypot(e.g.position.x-player.pos.x,e.g.position.z-player.pos.z)>170){e.hp=0;world.remove(e.g);}
  if(!night||Math.hypot(player.pos.x,player.pos.z)<300)return;
  NS.cd-=dt;const max=4+Math.min(4,Math.floor(player.lv/6));if(NS.cd>0||NS.list.length>=max)return;NS.cd=R(9,16);nsSpawn();};
