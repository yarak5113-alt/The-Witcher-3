/* Der Fluch der Sonnenfratze — 55-tempo.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Schnellere, wildere Gegner =====
   1) Alle Gegner greifen schneller an: Abklingzeiten (e.cd) laufen 45 % schneller, bei Bossen und Elite 30 %. Normale Gegner holen auch schneller aus
      (e.t läuft mit) und bewegen sich 15 % flinker. Betäubte Gegner bleiben betäubt.
   2) Nimmersatt: neuer Angriff „Sternensog“ in jeder Phase. Ein violetter Ring zeigt ihn an, dann saugt er dich 2,2 s lang heran und beißt zu,
      wenn du nah genug bist. Dazu Sternensplitter in alle Richtungen. Das Schwarze Loch kommt schon ab der Hälfte, öfter und mit viel stärkerem Sog (35-kosmos). */
{const _ai=enemyAI;enemyAI=function(e,dt){if(state==='play'&&e&&e.hp>0&&e.type!=='static'&&!(e.stun>0)){const big=e.type==='boss'||e.elite||e.kind==='nimm';
    const k=e.kind==='nimm'?.6:big?.3:.45;if(typeof e.cd==='number')e.cd-=dt*k;if(!big&&typeof e.t==='number')e.t+=dt*k*.8;if(!e.tpUp&&e.speed){e.tpUp=1;e.speed*=big?1.08:1.15;}}
  _ai(e,dt);};}
const NZS={on:null,cd:6};
function nzsStart(e){const p=e.g.position;const m=new THREE.Mesh(new THREE.RingGeometry(.94,1,64),new THREE.MeshBasicMaterial({color:0xb08aff,transparent:true,opacity:.8,side:THREE.DoubleSide,depthWrite:false}));
  m.rotation.x=-PI/2;m.position.set(p.x,.3,p.z);m.scale.setScalar(16);world.add(m);NZS.on={e,t:0,m,bit:0};toast("Sternensog! Sprinte (Umschalt) weg von Nimmersatt!");sfx('hum');CB.shake=Math.max(CB.shake,.4);}
ANIM.nimmSog=dt=>{if(state!=='play'||typeof SK==='undefined'||!SK.on||!SK.list)return;const e=SK.list.find(x=>x.kind==='nimm'&&x.hp>0);
  if(!e){if(NZS.on){world.remove(NZS.on.m);NZS.on=null;}return;}const S=NZS.on;
  if(!S){if(KO&&KO.bh)return;if(e.dx&&e.dx.st)return;NZS.cd-=dt*((e.phase||1)>=2?1.4:1);if(NZS.cd<=0){NZS.cd=R(7,10);nzsStart(e);}return;}
  S.t+=dt;const p=e.g.position,pp=player.pos;S.m.position.set(p.x,.3,p.z);const k=Math.min(1,S.t/2.2);S.m.scale.setScalar(16-k*12);S.m.material.opacity=.5+Math.sin(time*14)*.3;
  if(S.t>.6&&S.t<2.4&&pp.y<4){const dx=p.x-pp.x,dz=p.z-pp.z,l=Math.hypot(dx,dz);if(l>2.5&&l<30){const s=Math.min(9.5,4+S.t*2.5)*dt/l;pp.x+=dx*s;pp.z+=dz*s;constrain(pp);}if(Math.random()<.5)burst(new THREE.Vector3(pp.x+R(-1,1),1.5,pp.z+R(-1,1)),0xb08aff);}
  if(S.t>2.4&&!S.bit){S.bit=1;CB.shake=Math.max(CB.shake,.8);sfx('roar');burst(p.clone().setY(3),0x9a6aff);if(Math.hypot(pp.x-p.x,pp.z-p.z)<6)hurt(4);
    if(typeof nzRing==='function'&&e.N&&e.N.body)nzRing(e,(e.phase||1)>=2?14:10,10,0xbfa0ff);}
  if(S.t>2.8){world.remove(S.m);NZS.on=null;}};
