/* Der Fluch der Sonnenfratze — 37-dynamik.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Dynamischere Kämpfe für alle Gegner =====
   - Bebenstoß: Große Gegner, Elite und Bosse schütteln dich ab, wenn du zu gierig auf sie einprügelst (Ring als Warnung, dann Rückstoß).
   - Sturmangriff: Ritter stürmen aus mittlerer Entfernung auf dich zu (kurzes Aufleuchten als Warnung).
   - Rückzug: Angeschlagene Gegner fliehen kurz, rufen Hilfe und kommen wütend zurück.
   - Rache: Fällt ein Gegner, werden seine Kumpel in der Nähe wütend (schneller, roter Schein).
   - Rußwichte werfen aus der Distanz Rußklumpen.
   Nimmersatt und der Titan haben eigene Abwehr (35-kosmos, 30-titan) und bleiben hier außen vor. */
const DY={kb:null,said:{}};
const dySkip=e=>!e||e.type==='static'||e.kind==='nimm'||e.kind==='titan'||e.noDyn;
const dyBig=e=>e.elite||e.type==='boss'||(e.r||1)>=2.2;
function dySay(k,t){if(DY.said[k])return;DY.said[k]=1;toast(t);}
function dyD(e){return e.dy||(e.dy={hits:[],scd:R(2,5),lcd:R(2,5),fled:0,flee:0,rage:0,st:null,t:0});}
function dyKnock(fx,fz,pow){const pp=player.pos,dx=pp.x-fx,dz=pp.z-fz,l=Math.hypot(dx,dz)||1;DY.kb={x:dx/l,z:dz/l,t:.35,p:pow};if('vy' in player)player.vy=Math.max(player.vy||0,7);}
function dyLabel(e,t,col){const p=e.g.position;dmgNum(p.clone().setY(p.y+(e.hitY||2)+1.6),t,false,col);}
/* Treffer zählen */
{const _oh=onHit;onHit=function(e,v,crit){const r=_oh.apply(this,arguments);if(!dySkip(e)&&e.hp>0)dyD(e).hits.push(time);return r;};}
/* Rache der Kumpel */
{const _k=killE;killE=function(e){const r=_k(e);try{if(!dySkip(e)&&e.type!=='boss'){const c=e.g.position;let n=0;
  for(const o of enemies){if(o===e||o.hp<=0||dySkip(o)||o.type==='boss')continue;if((o.type!==e.type||o.kind!==e.kind)&&!(o.type==='knight'&&e.type==='knight'))continue;
    const dx=o.g.position.x-c.x,dz=o.g.position.z-c.z;if(dx*dx+dz*dz>16*16)continue;const D=dyD(o);if(D.rage<=0)dyLabel(o,'Wut!','#ff5a3a');D.rage=6;o.aggro=1;o.aggroT=10;n++;}
  if(n)dySay('rage','Seine Kumpel werden wütend! Wütende Gegner sind schneller.');}}catch(_){}return r;};}
/* Rotes Glühen bei Wut */
function dyRageFx(e,on){const D=e.dy;if(on&&!D.fx){D.fx=glow(0xff3a2a,(e.r||1)*2.6);D.fx.position.y=(e.hitY||1.5);e.g.add(D.fx);}else if(!on&&D.fx){e.g.remove(D.fx);D.fx=null;}}
{const _ai=enemyAI;enemyAI=function(e,dt){if(state!=='play'||e.hp<=0||dySkip(e)||(e.stun>0)){_ai(e,dt);return;}
  const D=dyD(e),p=e.g.position,pp=player.pos,dx=pp.x-p.x,dz=pp.z-p.z,d=Math.hypot(dx,dz)||1;D.scd-=dt;D.lcd-=dt;
  /* --- Bebenstoß (läuft unabhängig von der eigenen KI) --- */
  if(D.st==='stomp'){D.t+=dt;if(D.t>.75){D.st=null;CB.shake=Math.max(CB.shake,.5);sfx('boom');burst(p.clone().setY(p.y+1),0xffa040);
      const r=3.5+(e.r||1)*1.6;if(d<r+.5&&pp.y-p.y<3){dyKnock(p.x,p.z,22);hurt(Math.max(1,Math.round((e.dmg||1)*.7)));}}}
  else if(dyBig(e)&&D.scd<=0&&d<14){D.hits=D.hits.filter(t=>time-t<2.5);if(D.hits.length>=(e.type==='boss'?7:6)){D.st='stomp';D.t=0;D.hits=[];D.scd=R(8,11);
      dyMark(p.x,p.y,p.z,3.5+(e.r||1)*1.6,.75);sfx('roar');dySay('stomp','Er schüttelt dich gleich ab! Raus aus dem orangen Ring.');}}
  /* --- Rückzug bei wenig Leben --- */
  const small=!dyBig(e)&&(e.type==='goblin'||e.type==='knight'||e.type==='soot'||e.kind==='skel'||e.kind==='ghost');
  if(small&&!D.fled&&e.hp<=Math.max(1,e.max*.3)&&!e.focus){D.fled=1;if(Math.random()<.55){D.flee=R(1.8,2.6);if(e.st)e.st='walk';dyLabel(e,'Flieht!','#ffe27a');alertAround(e);}}
  if(D.flee>0){D.flee-=dt;const sp=(e.speed||3)*1.25;p.x-=dx/d*sp*dt;p.z-=dz/d*sp*dt;e.g.rotation.y=Math.atan2(-dx,-dz);if(p.x<1700||inInt())constrain(p);
    const gy=H(p.x,p.z);if(e.type!=='soot'&&e.type!=='bat'&&isFinite(gy))p.y=gy;if(D.flee<=0){D.rage=5;dyLabel(e,'Wut!','#ff5a3a');}dyRageFx(e,D.rage>0);return;}
  /* --- Sturmangriff der Ritter --- */
  if(e.type==='knight'&&D.st==='lw'){D.t+=dt;e.g.rotation.y=Math.atan2(dx,dz);if(e.eye)e.eye.scale.setScalar(1.4+Math.sin(time*50)*.8);
    if(D.t>.45){D.st='lunge';D.t=0;D.hit=0;D.dir={x:dx/d,z:dz/d};beep(160,.15,'sawtooth',.05);}return;}
  if(e.type==='knight'&&D.st==='lunge'){D.t+=dt;if(d>1.8){p.x+=D.dir.x*19*dt;p.z+=D.dir.z*19*dt;if(p.x<1700||inInt())constrain(p);const gy=H(p.x,p.z);if(isFinite(gy))p.y=gy;}if(!D.hit&&d<2.4*(e.g.scale.x||1)+.6){D.hit=1;hurt(e.dmg||1);dyKnock(p.x,p.z,12);}if(D.t>.5||D.hit)D.st=null;_ai(e,dt);return;}
  if(e.type==='knight'&&e.st==='walk'&&D.lcd<=0&&d>7&&d<15&&e.engage!==false&&(e.aggroT>0||e.aggro)){D.lcd=R(5,8);if(Math.random()<.5){D.st='lw';D.t=0;dySay('lunge','Ein Ritter stürmt los! Roll zur Seite.');return;}}
  /* --- Rußwichte werfen Ruß --- */
  if(e.type==='soot'&&d>5&&d<16&&D.lcd<=0&&(e.aggroT>0||d<12)){D.lcd=R(2.5,4.5);const from=p.clone().setY(p.y+.4);enemyShot(from,leadDir(from,12,1).multiplyScalar(12),0x2a2228,.7,0,1);}
  _ai(e,dt);
  /* --- Wut: schneller dran --- */
  if(D.rage>0){D.rage-=dt;const reach=(e.r||1)+1.6;if(d>reach&&D.st==null){const sp=(e.speed||3)*.45;p.x+=dx/d*sp*dt;p.z+=dz/d*sp*dt;if(p.x<1700||inInt())constrain(p);}}
  dyRageFx(e,D.rage>0);};}
/* eigener Warnring ohne Schaden */
const DYM=[];
function dyMark(x,y,z,r,dur){const g=new THREE.Group(),dd=new THREE.Mesh(TEL_G.disc,new THREE.MeshBasicMaterial({color:0xffa040,transparent:true,opacity:.35,depthWrite:false,side:THREE.DoubleSide})),rg=new THREE.Mesh(TEL_G.ring,TEL_R);
  dd.rotation.x=rg.rotation.x=-PI/2;g.add(dd,rg);g.scale.setScalar(r);const gy=H(x,z);g.position.set(x,(isFinite(gy)?gy:y)+.14,z);world.add(g);DYM.push({g,dd,t:0,dur});}
ANIM.dynamik=dt=>{for(let i=DYM.length-1;i>=0;i--){const m=DYM[i];m.t+=dt;m.dd.scale.setScalar(Math.min(1,m.t/m.dur));if(m.t>=m.dur){world.remove(m.g);m.dd.material.dispose();DYM.splice(i,1);}}
  if(state!=='play'||!DY.kb)return;const k=DY.kb;k.t-=dt;player.pos.x+=k.x*k.p*dt;player.pos.z+=k.z*k.p*dt;constrain(player.pos);if(k.t<=0)DY.kb=null;};
