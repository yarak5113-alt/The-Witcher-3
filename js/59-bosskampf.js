/* Der Fluch der Sonnenfratze — 59-bosskampf.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Dynamische Bosskämpfe für alle Bosse (nach dem Vorbild von Nimmersatt) =====
   Jeder Boss (außer Nimmersatt, der das alles schon hat) bekommt zusätzlich zu seinen eigenen Angriffen:
   - Phasen: bei 66 % und 33 % brüllt er, ist kurz unverwundbar, schickt eine Schockwelle los und wird schneller.
   - Sprungangriff (nur Bosse, die laufen): roter Kreis unter dir, er springt hinein. Danach ist er kurz erschöpft (Konterfenster).
   - Einschläge: Kreise auf dem Boden, auch dort, wo du gleich hinläufst. Rechtzeitig raus!
   - Schockwellen: Ringe laufen über den Boden. Drüberspringen (Leertaste) oder durchrollen.
   - Geschossspirale: Kugeln drehen sich aus ihm heraus. Die Lücken suchen.
   - Sog (ab Phase 2): er zieht dich an und explodiert. Wegsprinten, danach ist er erschöpft.
   Schaden ist ein Anteil der Herzen, wie bei den späten Bossen. Alles mit Vorwarnung und ohne gleichzeitige Großangriffe. */
const BD={marks:[],waves:[],spir:[],sog:null,said:{},pv:{x:0,z:0},lp:null};
const bdD=f=>Math.max(1,Math.ceil(player.maxHp*f))/(1+player.lv*.035);
const BD_COL={lord:0xb050ff,golem:0x9ae8ff,ghost:0xc890ff,skel:0x9aff6a,dragon:0xff6a20,laub:0x7aff9a,auge:0x7aff9a,titan:0xffd040,agBoss:0xff7a20,nm:0xff3a6a,
  sfr:0xffc040,ud:0xc070ff,god:0xffe8a0,lev:0x40c0ff,kerb:0xff4a20};
const BD_STILL=new Set(['auge','lev','titan','dragon','sfr']);
const BD_SKIP=new Set(['nimm','god','udMini','levArm','sfFake','udFake']);
function bdSay(k,t){if(BD.said[k])return;BD.said[k]=1;toast(t);}
function bdIs(e){if(!e||e.hp<=0||e.type==='static'||BD_SKIP.has(e.kind)||e.noBd)return false;
  if(e===activeBoss)return true;return !!(e.name&&typeof SEALS!=='undefined'&&SEALS.some(s=>s.n===e.name)&&e.aggro);}
const bdMob=e=>!BD_STILL.has(e.kind)&&e!==WORLD.zor&&(e.speed>0||e===WORLD.sch);
const bdCol=e=>BD_COL[e.kind]||(e===WORLD.zor?0xff5020:e===WORLD.sch?0x7dff4a:0xff7a30);
function bdGY(x,z){const h=Hm(x,z);return isFinite(h)?h:player.pos.y;}
function bdLabel(e,t,col){const p=e.g.position;dmgNum(p.clone().setY(p.y+(e.hitY||2)+2),t,false,col||'#ffe27a');}
function bdB(e){return e.bd||(e.bd={ph:1,cd:R(5,7),st:null,t:0,last:null});}
/* ---------- Warnkreise mit Einschlag ---------- */
function bdMark(x,z,r,dur,f,col,fall){const g=new THREE.Group(),d=new THREE.Mesh(TEL_G.disc,new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.32,depthWrite:false,side:THREE.DoubleSide})),
    rg=new THREE.Mesh(TEL_G.ring,new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.85,depthWrite:false,side:THREE.DoubleSide}));
  d.rotation.x=rg.rotation.x=-PI/2;g.add(d,rg);g.scale.setScalar(r);const y=bdGY(x,z);g.position.set(x,y+.15,z);world.add(g);
  let s=null;if(fall){s=new THREE.Group();s.add(glow(col,5));P(G.oct,basic(0xffffff),s,0,0,0,.6);s.position.set(x,y+40,z);world.add(s);}
  BD.marks.push({g,d,rg,s,t:0,dur,x,z,y,r,f,col});}
/* ---------- Schockwellen-Ringe ---------- */
const BD_RING=new THREE.RingGeometry(.93,1,72);
function bdWave(e,delay,sp,max,f){const p=e.g.position,col=bdCol(e),m=new THREE.Mesh(BD_RING,new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.9,depthWrite:false,side:THREE.DoubleSide}));
  m.rotation.x=-PI/2;m.visible=false;const y=bdGY(p.x,p.z);m.position.set(p.x,y+.4,p.z);world.add(m);
  const w=new THREE.Mesh(new THREE.CylinderGeometry(1,1,1.3,72,1,true),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.35,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending}));
  w.position.set(p.x,y+.65,p.z);w.visible=false;world.add(w);BD.waves.push({e,m,w,x:p.x,z:p.z,t:-delay,sp,max,f,hit:0});}
/* ---------- Phasenwechsel ---------- */
function bdPhase(e,B,ph){B.ph=ph;B.st='roar';B.t=0;B.sh0=e.shield;e.shield=true;B.cd=Math.max(B.cd,3.5);sfx('roar');CB.shake=Math.max(CB.shake,.9);flash('#'+bdCol(e).toString(16).padStart(6,'0'),.35);
  if(typeof agBanner==='function')agBanner('PHASE '+ph,e.name+(ph===3?' kämpft um sein Leben!':' wird wütend!'),'#'+bdCol(e).toString(16).padStart(6,'0'),2.6);
  if(!B.aura){B.aura=glow(bdCol(e),(e.r||2)*3.2);B.aura.position.y=e.hitY||2;e.g.add(B.aura);}B.aura.scale.multiplyScalar(ph===3?1.4:1);
  bdSay('phase','Phasenwechsel! Gleich rollt eine Schockwelle. Spring drüber (Leertaste) oder roll hindurch.');}
/* ---------- Angriffe starten ---------- */
function bdLead(t){return{x:player.pos.x+BD.pv.x*t,z:player.pos.z+BD.pv.z*t};}
function bdStart(e,B,dist,force){const mob=bdMob(e),pool=['meteor','wave','spiral'];if(mob&&dist<34){pool.push('leap','leap');}if(B.ph>=2&&dist<30)pool.push('sog');
  const ch=pool.filter(a=>a!==B.last),a=force||pick(ch.length?ch:pool);B.last=a;const col=bdCol(e),p=e.g.position,pp=player.pos;
  if(a==='meteor'){const n=3+B.ph*2;const L=bdLead(1.2);bdMark(pp.x,pp.z,3.4,1.4,.1,col,true);bdMark(L.x,L.z,3.4,1.55,.1,col,true);
    for(let k=2;k<n;k++){const r=R(4,11),an=R(0,TAU);bdMark(pp.x+Math.sin(an)*r,pp.z+Math.cos(an)*r,R(2.6,3.6),1.4+k*.14,.1,col,true);}
    sfx('rumble');bdSay('meteor',e.name+' lässt Einschläge regnen! Raus aus den Kreisen, auch aus denen, auf die du zuläufst.');}
  else if(a==='wave'){const n=B.ph;bdMark(p.x,p.z,4,.7,0,col,false);for(let k=0;k<n;k++)bdWave(e,.7+k*.75,15+B.ph*2,34,.1);sfx('growl');
    bdSay('wave','Schockwelle! Spring im richtigen Moment über den Ring (Leertaste) oder roll hindurch.');}
  else if(a==='spiral'){BD.spir.push({e,t:-.6,a:R(0,TAU),k:0,n:B.ph+1,dir:Math.random()<.5?1:-1});bdLabel(e,'Spirale!','#'+col.toString(16).padStart(6,'0'));
    bdSay('spiral','Eine Geschossspirale! Lauf mit der Drehung mit und schlüpf durch die Lücken.');}
  else if(a==='leap'){const L=bdLead(.9);B.st='crouch';B.t=0;B.to={x:L.x,z:L.z};B.from={x:p.x,y:p.y,z:p.z};bdMark(L.x,L.z,5.5,1.45,0,0xff3a2a,false);sfx('growl');
    bdSay('leap',e.name+' setzt zum Sprung an! Lauf aus dem roten Kreis. Nach der Landung ist er kurz erschöpft.');}
  else if(a==='sog'){const m=new THREE.Mesh(BD_RING,new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.8,side:THREE.DoubleSide,depthWrite:false}));m.rotation.x=-PI/2;world.add(m);
    BD.sog={e,t:0,m,bit:0};sfx('hum');CB.shake=Math.max(CB.shake,.4);bdSay('sog',e.name+' saugt dich an! Sprinte weg (Umschalt halten). Danach ist er erschöpft.');}
  B.cd=R(7.5,10.5);}
/* ---------- Boss-KI-Schicht ---------- */
{const _ai=enemyAI;enemyAI=function(e,dt){if(state!=='play'||!bdIs(e)){_ai(e,dt);return;}
  const B=bdB(e),p=e.g.position,pp=player.pos,dist=Math.hypot(pp.x-p.x,pp.z-p.z);
  /* Phasen */
  if(B.st!=='crouch'&&B.st!=='air'){const fr=e.hp/e.max;if(B.ph===1&&fr<.66){bdPhase(e,B,2);}else if(B.ph===2&&fr<.33){bdPhase(e,B,3);}}
  if(B.st==='roar'){B.t+=dt;faceTo(e,pp.x,pp.z);if(Math.random()<dt*14)burst(p.clone().setY(p.y+(e.hitY||2)*R(.3,1.3)),bdCol(e));
    if(B.t>.9&&!B.w){B.w=1;bdWave(e,0,17,36,.1);if(B.ph===3)bdWave(e,.6,17,36,.1);}
    if(B.t>1.7){B.st=null;B.w=0;e.shield=!!B.sh0;}return;}
  /* Sprungangriff */
  if(B.st==='crouch'){B.t+=dt;faceTo(e,B.to.x,B.to.z);e.g.scale.y=e.bs*(1-.18*Math.min(1,B.t/.6));if(B.t>.75){B.st='air';B.t=0;e.g.scale.y=e.bs;sfx('roar');}return;}
  if(B.st==='air'){B.t+=dt;const k=Math.min(1,B.t/.75),F0=B.from,T=B.to,ty=bdGY(T.x,T.z);p.x=F0.x+(T.x-F0.x)*k;p.z=F0.z+(T.z-F0.z)*k;
    p.y=F0.y+(ty-F0.y)*k+Math.sin(PI*k)*(10+(e.r||2)*1.5);faceTo(e,T.x,T.z);
    if(k>=1){B.st=null;constrain(p);p.y=e.kind==='ghost'||e.kind==='god'?p.y:bdGY(p.x,p.z);CB.shake=Math.max(CB.shake,1);sfx('boom');const col=bdCol(e);
      for(let j=0;j<14;j++)burst(new THREE.Vector3(p.x+R(-5,5),p.y+R(.2,2),p.z+R(-5,5)),j%2?0xffffff:col);
      if(Math.hypot(pp.x-p.x,pp.z-p.z)<5.8&&pp.y-p.y<3){hurt(bdD(.15));if(typeof dyKnock==='function')dyKnock(p.x,p.z,22);}
      if(B.ph>=2)bdWave(e,.15,16,22,.08);e.stun=1.9;bdLabel(e,'Erschöpft!','#ffe27a');}
    return;}
  /* Wut: mit jeder Phase schneller */
  if(B.ph>1&&!(e.stun>0)){const k=.22*(B.ph-1);if(typeof e.cd==='number')e.cd-=dt*k;if(typeof e.gcd==='number')e.gcd-=dt*k*.6;}
  _ai(e,dt);
  if(e.hp<=0||e.stun>0||B.st)return;
  /* neue Angriffe nur, wenn gerade nichts anderes Großes läuft */
  if(dist>48||(e.shield&&e!==WORLD.zor&&e!==WORLD.sch)||e.st==='sleep'||e.st==='intro'||e.st==='dead')return;
  if(BD.sog||BD.spir.some(s=>s.e===e))return;
  B.cd-=dt*(B.ph===3?1.5:B.ph===2?1.25:1);if(B.cd<=0)bdStart(e,B,dist);};}
/* ---------- Ticken: Kreise, Ringe, Spiralen, Sog ---------- */
function bdAlive(e){return e&&e.hp>0&&e.g.parent;}
ANIM.bossDyn=dt=>{if(state!=='play')return;const pp=player.pos;
  if(BD.lp){BD.pv.x+=((pp.x-BD.lp.x)/Math.max(dt,1e-3)-BD.pv.x)*Math.min(1,dt*6);BD.pv.z+=((pp.z-BD.lp.z)/Math.max(dt,1e-3)-BD.pv.z)*Math.min(1,dt*6);
    if(Math.hypot(BD.pv.x,BD.pv.z)>30)BD.pv.x=BD.pv.z=0;}BD.lp={x:pp.x,z:pp.z};
  for(let i=BD.marks.length-1;i>=0;i--){const m=BD.marks[i];m.t+=dt;const k=Math.min(1,m.t/m.dur);m.d.scale.setScalar(k);m.rg.material.opacity=.5+Math.sin(time*16)*.35;if(m.s)m.s.position.y=m.y+40*(1-k)+.5;
    if(m.t>=m.dur){world.remove(m.g);if(m.s)world.remove(m.s);m.d.material.dispose();m.rg.material.dispose();BD.marks.splice(i,1);
      if(m.f){for(let j=0;j<4;j++)burst(new THREE.Vector3(m.x+R(-1,1)*m.r*.6,m.y+R(.3,2),m.z+R(-1,1)*m.r*.6),j%2?0xffffff:m.col);sfx('boom');CB.shake=Math.max(CB.shake,.3);
        if(Math.hypot(pp.x-m.x,pp.z-m.z)<m.r+.4&&pp.y-m.y<3)hurt(bdD(m.f));}}}
  for(let i=BD.waves.length-1;i>=0;i--){const w=BD.waves[i];w.t+=dt;if(!bdAlive(w.e)||w.t*w.sp>w.max){world.remove(w.m);world.remove(w.w);w.m.material.dispose();w.w.material.dispose();w.w.geometry.dispose();BD.waves.splice(i,1);continue;}
    if(w.t<0)continue;const r=Math.max(.5,w.t*w.sp);w.m.visible=w.w.visible=true;w.m.scale.setScalar(r);w.w.scale.set(r,1,r);w.m.material.opacity=.9*(1-r/w.max)+.1;
    w.w.material.opacity=.35*(1-r/w.max)+.05;const d=Math.hypot(pp.x-w.x,pp.z-w.z);
    if(!w.hit&&Math.abs(d-r)<1.1&&player.onGround&&pp.y-w.m.position.y<1.6){w.hit=1;hurt(bdD(w.f));if(typeof dyKnock==='function')dyKnock(w.x,w.z,14);}}
  for(let i=BD.spir.length-1;i>=0;i--){const s=BD.spir[i];s.t+=dt;if(!bdAlive(s.e)||s.t>2.8){BD.spir.splice(i,1);continue;}
    const p=s.e.g.position;if(s.t<0){if(Math.random()<dt*20)burst(p.clone().setY(p.y+(s.e.hitY||2)),bdCol(s.e));continue;}s.k-=dt;
    if(s.k<=0){s.k=.16;s.a+=.33*s.dir;const y=bdGY(p.x,p.z)+1.3,from=new THREE.Vector3(p.x,y,p.z);
      for(let j=0;j<s.n;j++){const a=s.a+j*TAU/s.n;const v=new THREE.Vector3(Math.sin(a),0,Math.cos(a));enemyShot(from.clone().addScaledVector(v,(s.e.r||2)*.8),v.multiplyScalar(11),bdCol(s.e),1,0,bdD(.05));}
      if(Math.random()<.4)sfx('mshot');}}
  const S=BD.sog;if(S){const e=S.e;if(!bdAlive(e)){world.remove(S.m);S.m.material.dispose();BD.sog=null;return;}S.t+=dt;const p=e.g.position,k=Math.min(1,S.t/2.4);
    S.m.position.set(p.x,bdGY(p.x,p.z)+.35,p.z);S.m.scale.setScalar(18-k*12);S.m.material.opacity=.5+Math.sin(time*14)*.3;
    if(S.t>.5&&S.t<2.5&&pp.y<p.y+4){const dx=p.x-pp.x,dz=p.z-pp.z,l=Math.hypot(dx,dz);if(l>2.5&&l<32){const st=Math.min(8.5,3.5+S.t*2.4)*dt/l;pp.x+=dx*st;pp.z+=dz*st;constrain(pp);}
      if(Math.random()<.5)burst(new THREE.Vector3(pp.x+R(-1,1),pp.y+1.2,pp.z+R(-1,1)),bdCol(e));}
    if(S.t>2.5&&!S.bit){S.bit=1;CB.shake=Math.max(CB.shake,.9);sfx('boom');for(let j=0;j<12;j++)burst(new THREE.Vector3(p.x+R(-6,6),p.y+R(.5,4),p.z+R(-6,6)),j%2?0xffffff:bdCol(e));
      if(Math.hypot(pp.x-p.x,pp.z-p.z)<6.5)hurt(bdD(.17));e.stun=Math.max(e.stun||0,1.6);bdLabel(e,'Erschöpft!','#ffe27a');}
    if(S.t>2.9){world.remove(S.m);S.m.material.dispose();BD.sog=null;}}};
