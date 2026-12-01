/* Der Fluch der Sonnenfratze — 76-waffen.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Jede Waffe kämpft anders (v4.10) =====
   Die Waffe bestimmt den Angriff, nicht mehr nur die Klasse:
   Stab: schießt Zauber (mit Stoß nach vorn) · Schwert (auch Weltenspalter, Abgrundklinge): 3er-Kombo, Hieb links, Hieb rechts, Überkopf-Finisher
   Axt: langsame 2er-Kombo, trifft breit alles vor dir · Hammer: Überkopf-Schlag mit Schockwelle · Pfoten: schnelle Wischer, jeder 4. ein Krallenwirbel rundherum.
   Ohne Waffe: Ritter kämpft mit dem Schwert, alle anderen zaubern. Jeder Hieb zeigt kurz einen leuchtenden Bogen in Waffenfarbe. */
const WP={a:0,amax:1,type:'',step:0,combo:0,comboT:0,cast:0,trails:[]};
const WP_DEF={
  schwert:{n:'Schwert',col:0xffe0a0,combo:3,cool:[.32,.32,.5],dmg:[1.15,1.25,2.4],reach:[3.6,3.6,4.6],dot:.35,lunge:[.6,.6,1.4],arc:[1.9,1.9,1.1]},
  axt:{n:'Axt',col:0xff8a4a,combo:2,cool:[.5,.72],dmg:[1.7,2.9],reach:[3.9,4.3],dot:.05,lunge:[.4,1],arc:[2.6,2.6]},
  hammer:{n:'Hammer',col:0xffd040,combo:1,cool:[.82],dmg:[3.1],reach:[3.6],dot:.4,lunge:[.3],arc:[1],wave:4.8},
  pfoten:{n:'Pfoten',col:0xffb0e0,combo:4,cool:[.16,.16,.16,.34],dmg:[.55,.55,.55,1.3],reach:[2.9,2.9,2.9,3.6],dot:.3,lunge:[.25,.25,.25,0],arc:[1.4,1.4,1.4,6.3]}};
function wpType(){const it=RPG.eq&&RPG.eq.stab,k=it&&it.kind;
  if(k==='schwert'||k==='weltenspalter'||k==='abgrund')return'schwert';if(k==='axt'||k==='hammer'||k==='pfoten')return k;
  if(it)return'stab';return player.cls==='ritter'?'schwert':'stab';}
function wpTrail(col,arc,r,fin){const m=new THREE.Mesh(new THREE.RingGeometry(r-.9,r,24,1,-arc/2,arc),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.75,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));
  m.rotation.order='YXZ';m.rotation.set(-PI/2,0,0);const g=new THREE.Group();g.add(m);g.position.copy(player.pos);g.position.y+=fin?.5:1.3;g.rotation.y=player.rot+PI/2;world.add(g);WP.trails.push({g,m,t:0});}
function wpMelee(type){if(player.cool>0)return;const D=WP_DEF[type];if(time-WP.comboT>1.1||WP.type!==type)WP.combo=0;WP.type=type;WP.combo=WP.combo%D.combo+1;WP.comboT=time;const i=WP.combo-1,fin=WP.combo===D.combo&&D.combo>1;
  player.cool=D.cool[i]*TEMPO.cd;WP.a=WP.amax=Math.min(.32,D.cool[i]*.75);WP.step=i;
  const tgt=pickTarget(9);if(tgt)player.rot=Math.atan2(tgt.g.position.x-player.pos.x,tgt.g.position.z-player.pos.z);
  const fx=Math.sin(player.rot),fz=Math.cos(player.rot);player.pos.x+=fx*D.lunge[i];player.pos.z+=fz*D.lunge[i];constrain(player.pos);
  const reach=D.reach[i],round=type==='pfoten'&&WP.combo===4;CB.kbBoost=fin||type==='hammer'?2.2:1;let n=0;
  for(const e of enemies.slice()){if(e.hp<=0)continue;const p=e.g.position,dx=p.x-player.pos.x,dz=p.z-player.pos.z,d=Math.hypot(dx,dz);if(d-e.r>reach)continue;
    if(!round&&d>1.6&&(dx*fx+dz*fz)/d<D.dot)continue;if(Math.abs(p.y+e.hitY-(player.pos.y+1.2))>3+e.hitY)continue;dealHit(e,D.dmg[i],p.clone().setY(p.y+e.hitY),D.col);n++;}
  if(type==='hammer'){const cx=player.pos.x+fx*2.6,cz=player.pos.z+fz*2.6;setTimeout(()=>{if(state!=='play')return;burst(new THREE.Vector3(cx,player.pos.y+.4,cz),D.col);CB.shake=Math.max(CB.shake,.5);sfx('boom');
      const m=new THREE.Mesh(new THREE.RingGeometry(.9,1,40),new THREE.MeshBasicMaterial({color:D.col,transparent:true,opacity:.8,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));m.rotation.x=-PI/2;m.position.set(cx,player.pos.y+.15,cz);world.add(m);WP.trails.push({g:m,m,t:0,wave:D.wave});
      for(const e of enemies.slice()){if(e.hp<=0)continue;const p=e.g.position;if(Math.hypot(p.x-cx,p.z-cz)-e.r>D.wave)continue;dealHit(e,1.3,p.clone().setY(p.y+e.hitY),D.col);}},170);}
  wpTrail(D.col,D.arc[i],reach,type==='hammer'||fin);if(typeof sfx==='function')sfx(type==='hammer'||fin?'boom':'swing');}
/* Angriff: Waffe entscheidet */
{const _s=shoot;shoot=function(){if(state!=='play')return;const t=wpType();
  if(t!=='stab'){wpMelee(t);return;}
  if(player.cls==='ritter'&&typeof _shoot0==='function'){if(player.cool<=0){const tg=pickTarget(42);if(tg)faceTarget(tg);}const c0=player.cool;_shoot0();if(player.cool>c0)WP.cast=.18;return;}
  const c0=player.cool;_s();if(player.cool>c0)WP.cast=.18;};}
/* Die alte Ritter-Animation nur noch, wenn er wirklich mit Schwert kämpft. Danach die Waffen-Animationen. */
function wpAnim(dt){const B=hero.userData&&hero.userData.body;
  for(let i=WP.trails.length-1;i>=0;i--){const T=WP.trails[i];T.t+=dt;if(T.wave){const r=.5+T.t*26;T.m.scale.set(r,r,1);T.m.material.opacity=Math.max(0,.8-T.t*3);if(T.t>.28){world.remove(T.g);WP.trails.splice(i,1);}continue;}
    T.m.material.opacity=Math.max(0,.75-T.t*5);T.g.position.copy(player.pos).setY(T.g.position.y);if(T.t>.16){world.remove(T.g);WP.trails.splice(i,1);}}
  if(!B||!B.armR)return;if(WP.cast>0){WP.cast-=dt;const k=WP.cast/.18;B.armR.rotation.set(-1.55-.25*k,0,.05);B.foreR.rotation.set(-.1*k,0,0);return;}
  if(WP.a<=0)return;WP.a-=dt;const k=1-Math.max(0,WP.a)/WP.amax,t=WP.type,s=WP.step;
  if(t==='schwert'){if(s===0)B.armR.rotation.set(-1.45,1.3-2.6*k,0);else if(s===1)B.armR.rotation.set(-1.45,-1.3+2.6*k,0);else B.armR.rotation.set(-2.8+2.6*k,0,.15);B.foreR.rotation.set(-.2,0,0);}
  else if(t==='axt'){B.armR.rotation.set(-2.6+2.4*k,0,(s?-.6:.6)*(1-k));B.foreR.rotation.set(-.4*(1-k),0,0);}
  else if(t==='hammer'){const kk=k<.45?k/.45:1;B.armR.rotation.set(-3+2.9*kk*kk,0,0);B.foreR.rotation.set(-.6*(1-kk),0,0);if(B.armL)B.armL.rotation.set(-3+2.9*kk*kk,0,0);}
  else if(t==='pfoten'){const arm=s%2&&B.armL?B.armL:B.armR,fore=s%2&&B.foreL?B.foreL:B.foreR;if(s===3){B.armR.rotation.set(-1.4,0,1.2*Math.sin(k*TAU));if(B.armL)B.armL.rotation.set(-1.4,0,-1.2*Math.sin(k*TAU));}
    else{arm.rotation.set(-1.6+.4*Math.sin(k*PI),(s%2?-1:1)*(.9-1.8*k),0);fore.rotation.set(-.3,0,0);}}}
{const _u=update;update=function(dt){_u(dt);try{wpAnim(dt);}catch(e){}};}
/* Die Ritter-Kombo aus 16-kampf läuft weiter über CB.swing, aber nur noch, wenn ein Schwert geführt wird (sonst übernimmt wpAnim) */
{const _ma=meleeAttack;meleeAttack=function(){wpMelee(wpType()==='stab'?'schwert':wpType());};}
/* ---------- Nahkampfwaffen als Beute ----------
   Bisher waren alle zufälligen Waffen Stäbe. Jetzt: Ritter finden Schwerter, Äxte und Hämmer, die anderen Klassen zu 20 % auch. Name passt zur Waffe. */
const WP_BASE={schwert:{g:'n',b:['Kurzschwert','Langschwert','Runenschwert','Sonnenschwert']},axt:{g:'f',b:['Holzfälleraxt','Kriegsaxt','Runenaxt','Sonnenaxt']},hammer:{g:'m',b:['Schmiedehammer','Kriegshammer','Runenhammer','Sonnenhammer']}};
const WP_LEG={schwert:['Morwens Ehrenklinge','Das Schwert, das nie rostet'],axt:['Knorz’ Holzhackerin','Die Axt der Wichtelkönige'],hammer:['Hildes Glutschläger','Der Hammer, der Berge weckt']};
function wpMeleeize(it,kind){const W=WP_BASE[kind];if(!it||it.slot!=='stab'||it.kind)return it;const tier=it.lvl||1,base=W.b[Math.min(3,Math.floor((tier-1)/1.2))],end={m:'er',f:'e',n:'es'}[W.g];
  if(it.r===3)it.name=pick(WP_LEG[kind]);else{const parts=String(it.name).split(' ');it.name=parts.length>=2?parts[0].replace(/er$/,'')+end+' '+base:base;}it.kind=kind;return it;}
{const _mi=makeItem;makeItem=function(tier,rar,slot){const it=_mi.apply(this,arguments);if(it&&it.slot==='stab'&&!it.kind&&(player.cls==='ritter'||Math.random()<.2)){const r=Math.random();wpMeleeize(it,r<.6?'schwert':r<.8?'axt':'hammer');}return it;};}
/* Alte Spielstände: Ritter-Stäbe werden einmalig zu Schwertern, damit der Ritter nicht plötzlich schießt */
let wpConvT=1;ANIM.waffenUmbau=dt=>{if(state!=='play'||!F||F.wpConv||player.cls!=='ritter')return;wpConvT-=dt;if(wpConvT>0)return;F.wpConv=1;let n=0;
  for(const it of(RPG.inv||[]).concat(RPG.eq&&RPG.eq.stab?[RPG.eq.stab]:[]))if(it&&it.slot==='stab'&&!it.kind){wpMeleeize(it,'schwert');n++;}
  if(n){if(typeof applyWeaponLook==='function')applyWeaponLook();toast(`Schwerter sind jetzt Schwerter: ${n} deiner Stäbe wurden zu Klingen geschmiedet.`);save();}};
