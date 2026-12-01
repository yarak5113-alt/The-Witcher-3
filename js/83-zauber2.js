/* Der Fluch der Sonnenfratze — 83-zauber2.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Mehr Schadenszauber (v4.16) =====
   Elf neue Zauber für das Zauberbuch aus 54-zauber, alle mit Schaden. Sieben verkauft Selma, vier schaltet die Geschichte frei.
   Sie nutzen dieselben Helfer (zbD = Zauberschaden, zbTarget, zbNear, zbBeam, spellHit) und laufen über eine eigene Effektliste Z2. */
Object.assign(XSP,{
  salve:{n:'Feuersalve',mp:4,cd:2,lv:6,c:'#ff8a3a',p:1500,how:'Selma',d:'Drei Feuerkugeln im Fächer. Jede trifft den ersten Gegner auf ihrem Weg.'},
  donner:{n:'Donnerschlag',mp:6,cd:6,lv:12,c:'#ffe27a',p:3500,how:'Selma',d:'Eine Druckwelle um dich: Schaden und alle Gegner fliegen zurück.'},
  gift:{n:'Giftwolke',mp:6,cd:9,lv:15,c:'#8aff5a',p:4500,how:'Selma',d:'Eine Wolke am Ziel, die 5 Sekunden lang alle darin vergiftet und verlangsamt.'},
  flammenwand:{n:'Flammenwand',mp:8,cd:11,lv:22,c:'#ff5a1a',p:7500,how:'Selma',d:'Eine Feuerwand vor dir, 4 Sekunden lang. Wer hindurchläuft, brennt.'},
  kugelblitz:{n:'Kugelblitz',mp:7,cd:10,lv:26,c:'#9ae8ff',p:9000,how:'Selma',d:'Eine langsame Blitzkugel rollt vorwärts und zappt alles in der Nähe.'},
  erdbeben:{n:'Erdbeben',mp:10,cd:14,lv:32,c:'#c89a5a',p:13000,how:'nach dem Titanen',ok:()=>(F.c6|0)>=2,d:'Drei Erdstöße hintereinander um dich. Jeder betäubt kurz.'},
  frostnova:{n:'Frostnova',mp:9,cd:15,lv:36,c:'#bff4ff',p:15000,how:'Selma',d:'Alles um dich friert 2 Sekunden lang ein und nimmt schweren Schaden.'},
  loch:{n:'Schwarzes Loch',mp:12,cd:20,lv:50,c:'#b88aff',p:26000,how:'nach der Sternwarte',ok:()=>typeof cqS==='function'&&cqS('warte')>=5,d:'Saugt 3 Sekunden lang alle Gegner zusammen und platzt dann. Gewaltiger Schaden.'},
  sonnenstrahl:{n:'Sonnenstrahl',mp:12,cd:16,lv:55,c:'#fff2a8',p:30000,how:'Selma',d:'2,5 Sekunden lang ein Lichtstrahl in Blickrichtung, der alles in der Linie verbrennt.'},
  goetterblitz:{n:'Götterblitz',mp:14,cd:22,lv:70,c:'#bfe8ff',p:45000,how:'nach dem Sieg über Zeus',ok:()=>(F.ol|0)>=4,d:'Zeus\' Erbe: zehn Blitze schlagen in die Gegner um dich ein.'},
  zeitriss:{n:'Zeitriss',mp:18,cd:40,lv:75,c:'#7affe0',p:80000,how:'als Weltenträger',ok:()=>(F.wt|0)>=4,d:'Du hältst die Zeit an: Alle Gegner im weiten Umkreis erstarren 3 Sekunden und nehmen riesigen Schaden.'}});
const Z2={fx:[]};
const z2Fwd=()=>new THREE.Vector3(Math.sin(player.rot),0,Math.cos(player.rot));
const z2Pt=(max,def)=>{const t=zbTarget(max);if(t)return t.g.position.clone();const p=player.pos.clone().addScaledVector(z2Fwd(),def);const gy=H(p.x,p.z);if(isFinite(gy))p.y=gy;return p;};
const z2Hit=(x,z,r,mult,fn)=>{for(const e of enemies){if(e.hp<=0||e.type==='static')continue;if(Math.hypot(e.g.position.x-x,e.g.position.z-z)<r+(e.r||1)){spellHit(e,Math.round(zbD()*mult),ePos(e));if(fn)fn(e);}}};
const z2Boss=e=>e.type==='boss'||e.elite||e.kind==='god';
function z2Ring(p,col,r,life){const m=new THREE.Mesh(new THREE.RingGeometry(.8,1,48),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.85,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));
  m.rotation.x=-PI/2;m.position.set(p.x,p.y+.3,p.z);world.add(m);let t=0;Z2.fx.push(dt=>{t+=dt;const k=t/life,s=1+k*r;m.scale.set(s,s,1);m.material.opacity=.85*(1-k);if(k>=1){world.remove(m);m.geometry.dispose();return false;}return true;});}
function z2Push(e,from,d){if(z2Boss(e))return;const p=e.g.position,dx=p.x-from.x,dz=p.z-from.z,l=Math.hypot(dx,dz)||1;p.x+=dx/l*d;p.z+=dz/l*d;if(typeof constrain==='function')constrain(p);}
Object.assign(ZCAST,{
  salve:()=>{const{from,dir}=aimDir();for(const a of[-.2,0,.2]){const v=dir.clone().applyAxisAngle(_UPV,a).multiplyScalar(34),g=new THREE.Group();P(G.sph,basic(0xffb040),g,0,0,0,.35);g.add(glow(0xff8a3a,2.2));g.position.copy(from);world.add(g);
      let life=1.1;Z2.fx.push(dt=>{life-=dt;g.position.addScaledVector(v,dt);const p=g.position;let hit=null;for(const e of enemies){if(e.hp<=0||e.type==='static')continue;if(ePos(e).distanceTo(p)<(e.r||1)+.8){hit=e;break;}}
        const gy=H(p.x,p.z);if(hit){spellHit(hit,Math.round(zbD()*1.5),p.clone());burst(p.clone(),0xff8a3a);}if(hit||life<=0||(isFinite(gy)&&p.y<gy)){world.remove(g);return false;}return true;});}sfx('fire');return true;},
  donner:()=>{const p=player.pos.clone();z2Ring(p,0xffe27a,9,.45);z2Hit(p.x,p.z,9,2.4,e=>z2Push(e,p,6));flash('#fff2a8',.2);CB.shake=Math.max(CB.shake,.5);sfx('thunder');return true;},
  gift:()=>{const pt=z2Pt(30,12),g=new THREE.Group();g.position.copy(pt);world.add(g);const sp=[];for(let i=0;i<9;i++){const s=glow(0x7aff4a,R(2.5,4));s.position.set(R(-3,3),R(.5,2.5),R(-3,3));g.add(s);sp.push(s);}
    const dome=new THREE.Mesh(G.sph,new THREE.MeshBasicMaterial({color:0x5aff3a,transparent:true,opacity:.16,depthWrite:false}));dome.scale.set(5,2.2,5);dome.position.y=.8;g.add(dome);
    let t=0,tick=0;Z2.fx.push(dt=>{t+=dt;tick-=dt;sp.forEach((s,i)=>{s.position.y=1.2+Math.sin(time*2+i)*.6;});if(tick<=0){tick=.5;z2Hit(pt.x,pt.z,5,.65,e=>{e.slowT=Math.max(e.slowT||0,1.5);});}if(t>5){world.remove(g);return false;}return true;});sfx('hum');return true;},
  flammenwand:()=>{const f=z2Fwd(),side=new THREE.Vector3(f.z,0,-f.x),c=player.pos.clone().addScaledVector(f,7),nodes=[];
    for(let k=-4;k<=4;k++){const x=c.x+side.x*k*1.6,z=c.z+side.z*k*1.6,gy=H(x,z),y=isFinite(gy)?gy:c.y,g=new THREE.Group();g.position.set(x,y,z);
      P(G.cone,M('z2Fire',()=>new THREE.MeshBasicMaterial({color:0xff7a2a,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false})),g,0,1.4,0,.8,2.8,.8);g.add(glow(0xff5a1a,3.4));world.add(g);nodes.push(g);}
    let t=0,tick=0;Z2.fx.push(dt=>{t+=dt;tick-=dt;nodes.forEach((n,i)=>{n.scale.y=.85+Math.sin(time*12+i)*.2;});if(tick<=0){tick=.4;const hit=new Set();for(const n of nodes)z2Hit(n.position.x,n.position.z,1.4,0,e=>hit.add(e));
        for(const e of hit)spellHit(e,Math.round(zbD()*.8),ePos(e));}if(t>4){nodes.forEach(n=>world.remove(n));return false;}return true;});sfx('fire');return true;},
  kugelblitz:()=>{const f=z2Fwd(),g=new THREE.Group();P(G.sph,basic(0xdff8ff),g,0,0,0,.7);g.add(glow(0x9ae8ff,4));g.position.copy(player.pos).setY(player.pos.y+1.4);world.add(g);
    let t=0,tick=0;Z2.fx.push(dt=>{t+=dt;tick-=dt;g.position.addScaledVector(f,7*dt);const gy=H(g.position.x,g.position.z);if(isFinite(gy))g.position.y=gy+1.4;
      if(tick<=0){tick=.3;let n=0;for(const e of enemies){if(n>=3||e.hp<=0||e.type==='static')continue;if(e.g.position.distanceTo(g.position)<7+(e.r||1)){n++;zbBeam(g.position.clone(),ePos(e),0xbfe8ff,.12);spellHit(e,Math.round(zbD()*.8),ePos(e));}}if(n)sfx('zap');}
      if(t>4.5){burst(g.position.clone(),0x9ae8ff);world.remove(g);return false;}return true;});return true;},
  erdbeben:()=>{for(let k=0;k<3;k++)setTimeout(()=>{if(state!=='play')return;const p=player.pos.clone();z2Ring(p,0xc89a5a,10,.5);for(let i=0;i<6;i++)burst(p.clone().add(new THREE.Vector3(R(-8,8),.3,R(-8,8))),0x8a6a3a);
      z2Hit(p.x,p.z,10,1.9,e=>{e.stun=Math.max(e.stun||0,z2Boss(e)?.1:.6);});CB.shake=Math.max(CB.shake,.8);sfx('boom');},k*700);return true;},
  frostnova:()=>{const p=player.pos.clone();const m=new THREE.Mesh(G.sph,new THREE.MeshBasicMaterial({color:0xbff4ff,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false}));m.position.copy(p).setY(p.y+1);world.add(m);
    let t=0;Z2.fx.push(dt=>{t+=dt;m.scale.setScalar(Math.min(10,t*30));m.material.opacity=.35*(1-t/.7);if(t>.7){world.remove(m);return false;}return true;});
    z2Hit(p.x,p.z,10,3,e=>{e.stun=Math.max(e.stun||0,z2Boss(e)?.4:2);e.slowT=Math.max(e.slowT||0,6);burst(ePos(e),0xdff8ff);});flash('#dff8ff',.25);sfx('mshot');return true;},
  loch:()=>{const pt=z2Pt(32,14),g=new THREE.Group();g.position.copy(pt).setY(pt.y+1.6);world.add(g);const core=P(G.sph,basic(0x050008),g,0,0,0,1.3);
    const disk=new THREE.Mesh(new THREE.RingGeometry(1.4,4.2,48),new THREE.MeshBasicMaterial({color:0xb88aff,transparent:true,opacity:.6,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));disk.rotation.x=-PI/2.3;g.add(disk);g.add(glow(0x8a5aff,6));
    let t=0;Z2.fx.push(dt=>{t+=dt;disk.rotation.z+=dt*5;for(const e of enemies){if(e.hp<=0||e.type==='static')continue;const p=e.g.position,dx=pt.x-p.x,dz=pt.z-p.z,d=Math.hypot(dx,dz)||1;
        if(d<13&&d>1.2){const s=(z2Boss(e)?1.5:7)*dt;p.x+=dx/d*Math.min(d,s);p.z+=dz/d*Math.min(d,s);}}
      if(t>3){world.remove(g);for(let i=0;i<10;i++)burst(pt.clone().add(new THREE.Vector3(R(-3,3),R(0,3),R(-3,3))),i%2?0xb88aff:0xffffff);z2Ring(pt,0xb88aff,8,.5);z2Hit(pt.x,pt.z,7,6.5);flash('#d8c0ff',.3);CB.shake=Math.max(CB.shake,.7);sfx('boom');return false;}return true;});sfx('hum');return true;},
  sonnenstrahl:()=>{const m=new THREE.Mesh(G.cyl,new THREE.MeshBasicMaterial({color:0xfff2a8,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false}));world.add(m);
    let t=0,tick=0;Z2.fx.push(dt=>{t+=dt;tick-=dt;if(state!=='play'&&state!=='dialog'){world.remove(m);return false;}const{from,dir}=aimDir(),L=30,a=from.clone(),b=from.clone().addScaledVector(dir,L);
      m.position.copy(a).addScaledVector(dir,L/2);m.scale.set(.5+Math.sin(time*30)*.08,L,.5+Math.sin(time*30)*.08);m.quaternion.setFromUnitVectors(_UPV,dir.clone().normalize());
      if(tick<=0){tick=.2;for(const e of enemies){if(e.hp<=0||e.type==='static')continue;const q=ePos(e),s=q.clone().sub(a).dot(dir);if(s<0||s>L)continue;const c=a.clone().addScaledVector(dir,s);if(c.distanceTo(q)<1.6+(e.r||1)){spellHit(e,Math.round(zbD()*1.05),q);}}
        burst(b.clone(),0xfff2a8);}if(t>2.5){world.remove(m);return false;}return true;});sfx('zap');return true;},
  goetterblitz:()=>{const list=()=>enemies.filter(e=>e.hp>0&&e.type!=='static'&&e.g.position.distanceTo(player.pos)<25);if(!list().length){toast('Kein Gegner in Reichweite');return false;}
    for(let k=0;k<10;k++)setTimeout(()=>{const L=list();if(!L.length)return;const e=pick(L),p=e.g.position;if(typeof olBoltFx==='function')olBoltFx(p.x,p.z);else{zbBeam(p.clone().setY(p.y+30),p.clone(),0xe8f6ff,.2);sfx('thunder');}
      z2Hit(p.x,p.z,2.5,3.5);},k*200);flash('#e8f4ff',.25);return true;},
  zeitriss:()=>{const p=player.pos.clone();z2Ring(p,0x7affe0,20,.8);z2Ring(p,0xffd870,14,.6);flash('#fff4c8',.5);CB.shake=Math.max(CB.shake,.6);
    z2Hit(p.x,p.z,20,8,e=>{e.stun=Math.max(e.stun||0,z2Boss(e)?1:3);e.slowT=Math.max(e.slowT||0,6);burst(ePos(e),0x7affe0);});sfx('wake');return true;}});
ANIM.zauber2=dt=>{for(let i=Z2.fx.length-1;i>=0;i--){let keep=false;try{keep=Z2.fx[i](dt);}catch(e){console.error(e);}if(!keep)Z2.fx.splice(i,1);}};
{const _ba=buildAll;buildAll=function(...a){Z2.fx.length=0;return _ba(...a);};}
