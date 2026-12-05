/* Der Fluch der Sonnenfratze — 85-kronos.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Kronos, entfesselt (v4.18) =====
   Kronos ist der Herr der Zeit, jetzt spielt er auch mit ihr (zusätzlich zu allem aus 82-weltentraeger):
   - Rückspulen: Ein goldener Schatten zeigt, wo Fennick vor 3,5 s stand. Kronos spult ihn dorthin zurück (Sepia, Bildstreifen), dort schlägt es 1 s später ein.
   - Zeitecho (ab Phase 2): Goldene Abbilder von Fennick laufen seinen eigenen Weg nach, ein paar Sekunden zu spät. Den eigenen Weg nicht kreuzen.
   - Uhrwerk (ab Phase 2): Der Boden wird zum Zifferblatt. Der Minutenzeiger fegt flach über die Plattform (drüberspringen),
     in Phase 3 dreht sich zusätzlich der hohe Stundenzeiger in die andere Richtung (nicht überspringbar, ausweichen).
   - Verschlungen: Erwischt dich der Sog, landest du im Maul. Linksklick, Leertaste oder E hämmern. Wer sich freikämpft, wird ausgespuckt,
     Kronos verliert 5 % Leben und taumelt. Sonst 40 % Schaden.
   - Das Ende der Zeit (bei 12 % Leben, einmal pro Kampf): Kronos wird unverwundbar, steigt hinter dem Rand aus dem Abgrund und wächst. Am Himmel erscheint eine Uhr.
     Zwölf Glockenschläge, jeder mit einem Angriff, und die Plattform zerbröckelt von außen nach innen.
     Wer alle zwölf übersteht, löst den Zeitbruch aus: Kronos stürzt und ist 10 s lang schutzlos, jeder Treffer zählt dreifach. */
const KX={hist:[],clk:0,echo:null,rw:null,clock:null,gulp:null,end:null,endDone:0,broken:0,ov:null,cnt:null,said:{}};
const kxOn=()=>GD.id==='kronos'&&!!GD.e&&IR.on==='tartaros';
const kxRoom=()=>IR.rooms.tartaros;
const kxBusy=()=>!!(KX.echo||KX.rw||KX.clock||KX.gulp||KR.stop||KR.suck);
function kxSay(k,t){if(KX.said[k])return;KX.said[k]=1;toast(t);}
function kxLabel(e,t){const p=e.g.position;dmgNum(p.clone().setY(p.y+(e.hitY||8)+3),t,false,'#ffc84a');}
/* Wo stand der Spieler vor „ago“ Sekunden? */
function kxAt(ago){const H_=KX.hist,t=KX.clk-ago;if(!H_.length)return{x:player.pos.x,z:player.pos.z};if(t<=H_[0].t)return H_[0];
  for(let i=H_.length-1;i>0;i--){const a=H_[i-1],b=H_[i];if(a.t<=t){const k=Math.min(1,(t-a.t)/Math.max(1e-4,b.t-a.t));return{x:a.x+(b.x-a.x)*k,z:a.z+(b.z-a.z)*k};}}
  return H_[H_.length-1];}
/* Vollbild-Einblendung und Bildfilter */
function kxOv(html,bg){if(!KX.ov){const d=document.createElement('div');d.id='kxOv';
    d.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:45;display:flex;flex-direction:column;align-items:center;justify-content:center;font:700 34px Georgia,serif;color:#ffe6a0;text-shadow:0 0 18px #ff9a20,0 3px 6px #000;letter-spacing:2px;transition:opacity .2s;opacity:0';
    document.body.appendChild(d);KX.ov=d;}
  const d=KX.ov;if(html==null){d.style.opacity=0;return;}d.innerHTML=html;d.style.background=bg||'none';d.style.opacity=1;}
function kxFilter(f){try{renderer.domElement.style.filter=f||'';}catch(e){}}
function kxCnt(t){if(!KX.cnt){const d=document.createElement('div');d.id='kxCnt';
    d.style.cssText='position:fixed;left:50%;top:92px;transform:translateX(-50%);z-index:41;pointer-events:none;font:700 22px Georgia,serif;color:#ffe6a0;text-shadow:0 0 12px #ff9a20,0 2px 4px #000;letter-spacing:3px';
    document.body.appendChild(d);KX.cnt=d;}
  KX.cnt.hidden=t==null;if(t!=null)KX.cnt.textContent=t;}
/* Goldenes Abbild von Fennick */
const KX_GOLD=new THREE.MeshBasicMaterial({color:0xffc84a,transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false});
function kxGhost(){let g=null;
  try{let skin=false;hero.traverse(o=>{if(o.isSkinnedMesh)skin=true;});
    if(!skin){g=hero.clone(true);g.position.set(0,0,0);g.rotation.set(0,0,0);g.traverse(o=>{if(o.isMesh)o.material=KX_GOLD;if(o.isSprite||o.isLight)o.visible=false;});}}catch(e){g=null;}
  if(!g){g=new THREE.Group();P(G.cyl,KX_GOLD,g,0,1,0,.55,2,.55);P(G.sph,KX_GOLD,g,0,2.4,0,.5);}
  const w=new THREE.Group();w.add(g);const gl=glow(0xffc84a,3.6);gl.position.y=1.2;w.add(gl);world.add(w);return w;}

/* ---------- Rückspulen ---------- */
const KX_RW_AGO=3.5,KX_RW_WARN=1.3,KX_RW_RUN=.6,KX_RW_HIT=3;
function kxRewind(e){const s=kxAt(KX_RW_AGO),g=kxGhost();g.position.set(s.x,0,s.z);
  if(typeof dyMark==='function')dyMark(s.x,0,s.z,4.2,KX_RW_HIT);
  KX.rw={t:0,tx:s.x,tz:s.z,g,path:null,land:0};kxLabel(e,'Rückspulen!');sfx('hum');
  kxSay('rw','Kronos packt deine Zeit! Gleich spult er dich zu deinem goldenen Schatten zurück. Danach sofort raus aus dem Kreis!');}
function kxRewindTick(dt){const W=KX.rw;if(!W)return;W.t+=dt;W.g.rotation.y+=dt*3;W.g.visible=!W.land&&Math.sin(time*18)>-.4;
  if(W.t>=KX_RW_WARN&&!W.path){const A=KX_RW_AGO+KX_RW_WARN,n=30;W.path=[];for(let i=0;i<=n;i++)W.path.push(kxAt(A*i/n));W.path[n]={x:W.tx,z:W.tz};
    kxFilter('sepia(.9) contrast(1.25) hue-rotate(-12deg)');kxOv('◀◀ ZEIT ZURÜCK','repeating-linear-gradient(0deg,rgba(0,0,0,.22) 0 2px,transparent 2px 5px)');
    sfx('wake');CB.shake=Math.max(CB.shake,.7);}
  if(W.path&&!W.land){const k=Math.min(1,(W.t-KX_RW_WARN)/KX_RW_RUN),f=k*(W.path.length-1),i=Math.floor(f),a=W.path[i],b=W.path[Math.min(i+1,W.path.length-1)],u=f-i;
    if(state==='play'){player.pos.x=a.x+(b.x-a.x)*u;player.pos.z=a.z+(b.z-a.z)*u;player.vy=Math.min(player.vy,0);player.inv=Math.max(player.inv,.15);constrain(player.pos);}
    if(Math.random()<.7)burst(player.pos.clone().setY(player.pos.y+1.2),0xffd890);
    if(k>=1){W.land=1;kxFilter('');kxOv(null);flash('#ffd890',.3);sfx('boom');CB.shake=Math.max(CB.shake,.5);}}
  if(W.t>=KX_RW_HIT){for(let i=0;i<8;i++)burst(new THREE.Vector3(W.tx+R(-3,3),R(.5,3),W.tz+R(-3,3)),0xffc040);if(typeof olBoltFx==='function')olBoltFx(W.tx,W.tz,0xffd060);
    CB.shake=Math.max(CB.shake,.9);if(state==='play'&&Math.hypot(player.pos.x-W.tx,player.pos.z-W.tz)<4.4)hurt(olD(.22));world.remove(W.g);KX.rw=null;}}

/* ---------- Zeitecho ---------- */
function kxEcho(e,n,dur){const L=[];for(let i=0;i<n;i++){const g=kxGhost();g.visible=false;L.push({d:1.8+i*1.6,g,hc:0,on:0,ry:0});}
  KX.echo={t:0,dur,L};kxLabel(e,'Zeitecho!');sfx('wake');flash('#ffd890',.25);
  kxSay('echo','Zeitecho! Deine eigene Vergangenheit läuft dir nach. Kreuz nicht deinen alten Weg!');}
function kxEchoTick(dt){const E=KX.echo;if(!E)return;E.t+=dt;const out=E.t>E.dur,arm=E.t>1;
  for(const o of E.L){const s=kxAt(o.d),nx=kxAt(Math.max(0,o.d-.15));if(Math.hypot(nx.x-s.x,nx.z-s.z)>.02)o.ry=Math.atan2(nx.x-s.x,nx.z-s.z);
    o.g.position.set(s.x,0,s.z);o.g.rotation.y=o.ry;o.g.visible=!out&&(arm||Math.sin(time*22)>0);
    if(!o.on){o.on=1;burst(o.g.position.clone().setY(1.2),0xffc84a);}
    if(Math.random()<.25)burst(o.g.position.clone().setY(R(.3,2.2)),0xffb040);
    o.hc-=dt;if(arm&&!out&&o.hc<=0&&state==='play'&&Math.hypot(player.pos.x-s.x,player.pos.z-s.z)<1.25&&player.pos.y<1.8){o.hc=1;hurt(olD(.12));burst(player.pos.clone().setY(1.2),0xffc84a);
      kxSay('echoH','Autsch! Das warst du selbst, vor ein paar Sekunden.');}}
  if(out){for(const o of E.L){burst(o.g.position.clone().setY(1.2),0xffc84a);world.remove(o.g);}KX.echo=null;}}

/* ---------- Uhrwerk: Zifferblatt mit Zeigern ---------- */
function kxHand(g,len,h,w,col){const pv=new THREE.Group();g.add(pv);const mat=new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.25,depthWrite:false,blending:THREE.AdditiveBlending});
  P(G.box,mat,pv,0,h/2,len/2+1,w,h,len);for(let z=6;z<len;z+=7){const s=glow(col,h>2?5:3);s.position.set(0,h*.6,z);pv.add(s);}return{pv,mat,len,w,a:0,prev:null,hc:0};}
function kxClock(e,o){const R_=kxRoom(),g=new THREE.Group();g.position.set(R_.x,.07,R_.z);world.add(g);
  const face=new THREE.MeshBasicMaterial({color:0xffc84a,transparent:true,opacity:0,depthWrite:false,side:THREE.DoubleSide});
  for(const[r0,r1]of[[39,40.6],[24.5,25.2],[2.6,3.4]]){const m=new THREE.Mesh(new THREE.RingGeometry(r0,r1,96),face);m.rotation.x=-PI/2;g.add(m);}
  for(let i=0;i<12;i++){const a=i/12*TAU,big=i%3===0,m=P(G.box,face,g,Math.sin(a)*35.5,.02,Math.cos(a)*35.5,big?1.6:.8,.04,big?6:3.5);m.rotation.y=a;}
  const pp=player.pos,a0=Math.atan2(pp.x-R_.x,pp.z-R_.z)+PI;
  const min=kxHand(g,38,1,.8,0xffd060);min.a=a0;min.pv.rotation.y=a0;
  let hr=null;if(o.hour){hr=kxHand(g,26,6.5,1.4,0xff7a30);hr.a=a0+PI*.5;hr.pv.rotation.y=hr.a;}
  KX.clock={t:0,g,face,min,hr,dur:o.dur,warm:o.warm,wMin:o.wMin,wHr:-TAU/15};
  if(e){e.cd=Math.max(e.cd,3.5);kxLabel(e,'Uhrwerk!');}if(typeof GZ!=='undefined')GZ.cd=Math.max(GZ.cd,o.dur+o.warm);
  sfx('chime');sfx('rumble');kxSay(o.hour?'clockH':'clock',o.hour?'Beide Zeiger! Über den flachen Minutenzeiger springst du, dem hohen Stundenzeiger musst du ausweichen.':'Das Zifferblatt erwacht! Spring über den Minutenzeiger!');}
function kxHandHit(H_,cx,cz,dmg,low){const px=player.pos.x-cx,pz=player.pos.z-cz,s=Math.sin(H_.a),c=Math.cos(H_.a),along=px*s+pz*c,perp=px*c-pz*s,prev=H_.prev;H_.prev=perp;
  if(H_.hc>0||state!=='play'||along<0||along>H_.len+1.5)return;if(low&&player.pos.y>1)return;
  const crossed=prev!==null&&Math.sign(prev)!==Math.sign(perp)&&Math.abs(prev)<4;
  if(Math.abs(perp)<H_.w/2+.6||crossed){H_.hc=1;hurt(olD(dmg));burst(player.pos.clone().setY(1),0xffc84a);CB.shake=Math.max(CB.shake,.4);}}
function kxClockTick(dt){const C=KX.clock;if(!C)return;C.t+=dt;const R_=kxRoom(),end=C.warm+C.dur,live=C.t>C.warm&&C.t<end;
  C.face.opacity=Math.min(.55,C.t*1.2)*(C.t>end?Math.max(0,1-(C.t-end)*2):1);
  for(const H_ of[C.min,C.hr]){if(!H_)continue;H_.hc-=dt;H_.mat.opacity=live?.95:C.t<C.warm?(.15+.25*(Math.sin(time*14)>0)):Math.max(0,.95-(C.t-end)*2);
    if(live){H_.a+=(H_===C.min?C.wMin:C.wHr)*dt;H_.pv.rotation.y=H_.a;kxHandHit(H_,R_.x,R_.z,H_===C.min?.13:.18,H_===C.min);
      if(H_===C.min&&Math.random()<.5){const r=R(4,38);burst(new THREE.Vector3(R_.x+Math.sin(H_.a)*r,.6,R_.z+Math.cos(H_.a)*r),0xffd060);}}}
  if(live&&Math.floor((C.t-dt)/1)!==Math.floor(C.t/1))sfx('swing');
  if(C.t>end+.5){world.remove(C.g);KX.clock=null;}}

/* ---------- Verschlungen: freikämpfen ---------- */
function kxGulp(e){const need=e.ph===3?15:12;KX.gulp={t:0,n:0,need,dur:3.6,e,ui:0};sfx('roar');CB.shake=Math.max(CB.shake,1.3);flash('#000',.85);kxGulpUI();}
function kxGulpUI(){const G_=KX.gulp;if(!G_)return;const k=Math.min(1,G_.n/G_.need),left=Math.max(0,G_.dur-G_.t);
  kxOv(`<div style="font-size:60px;color:#ff9a40">VERSCHLUNGEN!</div><div style="font-size:20px;margin:8px 0 14px">Hämmere Linksklick, Leertaste oder E!</div>`+
    `<div style="width:380px;height:18px;border:2px solid #ffc84a;border-radius:10px;overflow:hidden;background:rgba(0,0,0,.6)"><div style="height:100%;width:${Math.round(k*100)}%;background:linear-gradient(90deg,#ff7a20,#ffe080)"></div></div>`+
    `<div style="font-size:17px;margin-top:8px">${G_.n} / ${G_.need} · noch ${left.toFixed(1)} s</div>`,
    'radial-gradient(circle,rgba(90,30,0,.5) 0%,rgba(20,5,0,.94) 72%)');}
function kxMash(){const G_=KX.gulp;if(!G_||state!=='play')return;G_.n++;sfx('swing');CB.shake=Math.max(CB.shake,.35);kxGulpUI();if(G_.n>=G_.need)kxSpit(true);}
addEventListener('mousedown',ev=>{if(ev.button===0&&KX.gulp)kxMash();});
addEventListener('touchstart',()=>{if(KX.gulp)kxMash();},{passive:true});
addEventListener('keydown',ev=>{if(!ev.repeat&&KX.gulp&&(ev.code==='Space'||ev.code==='KeyE'||ev.code==='KeyF'))kxMash();});
function kxGulpTick(dt){const G_=KX.gulp;if(!G_)return;if(state==='play')G_.t+=dt;const p=G_.e.g.position;
  player.pos.set(p.x,p.y+5,p.z);player.vy=0;player.inv=Math.max(player.inv,.3);CB.shake=Math.max(CB.shake,.25);
  G_.ui-=dt;if(G_.ui<=0){G_.ui=.1;kxGulpUI();}if(G_.t>G_.dur)kxSpit(false);}
function kxSpit(ok){const G_=KX.gulp;if(!G_)return;KX.gulp=null;kxOv(null);const e=G_.e,p=e.g.position,an=e.g.rotation.y;
  player.pos.set(p.x+Math.sin(an)*13,2,p.z+Math.cos(an)*13);constrain(player.pos);player.vy=11;
  for(let i=0;i<22;i++)burst(p.clone().add(new THREE.Vector3(R(-4,4),R(4,12),R(-4,4))),i%2?0xffc84a:0xffffff);
  if(ok){player.inv=1.2;const dmg=Math.round(e.max*.05);e.hp=Math.max(1,e.hp-dmg);dmgNum(p.clone().setY(p.y+12),dmg,true,'#ffc84a');updHUD();
    e.st='tired';e.t=-1.5;flash('#ffffff',.6);sfx('boom');sfx('roar');CB.slow=.3;CB.slowT=.6;CB.shake=Math.max(CB.shake,1.4);
    if(typeof agBanner==='function')agBanner('AUSGESPUCKT!','Kronos verschluckt sich und taumelt. Jetzt!','#ffc84a',2.4);}
  else{player.inv=0;hurt(olD(.4));flash('#ff6a20',.5);toast('Kronos kaut dich durch und spuckt dich wieder aus!');}}
/* Der Sog aus 82-weltentraeger endet jetzt im Maul statt mit einem einfachen Treffer */
{const _ak=ANIM.kronos;ANIM.kronos=dt=>{const S=KR.suck,e=GD.e;
  if(S&&e&&GD.id==='kronos'&&!KX.gulp&&S.t+dt>2.8&&state==='play'&&Math.hypot(e.g.position.x-player.pos.x,e.g.position.z-player.pos.z)<7){world.remove(S.m);KR.suck=null;kxGulp(e);}
  return _ak(dt);};}

/* ---------- Das Ende der Zeit ---------- */
const KX_SEQ=['welle','meteor','kreuz','zeiger','echo','meteor','welle','kreuz','zeiger','meteor','welle','alles'],KX_GAP=2.5,KX_R0=42,KX_R1=15;
const KX_KC=krClear;
function kxEndStart(e){const R_=kxRoom();kxClear(true);KX_KC();
  for(const o of GD.adds)if(o.hp>0){o.hp=0;world.remove(o.g);}GD.adds=[];if(GD.tether){world.remove(GD.tether.m);GD.tether=null;}if(GD.whirl){world.remove(GD.whirl.m);GD.whirl=null;}GD.pull=null;
  if(typeof gzClear==='function'){gzClear();GZ.e=e;}if(typeof GZ!=='undefined')GZ.cd=99;
  e.shield=true;e.st='kxEnd';e.t=0;e.hp=Math.max(e.hp,Math.round(e.max*.08));
  const g=new THREE.Group();world.add(g);
  const lava=new THREE.Mesh(new THREE.RingGeometry(1,4,96),new THREE.MeshBasicMaterial({color:0x2a0800,transparent:true,opacity:0,depthWrite:false,side:THREE.DoubleSide}));lava.rotation.x=-PI/2;lava.position.set(R_.x,.09,R_.z);g.add(lava);
  const edge=new THREE.Mesh(new THREE.RingGeometry(.975,1,128),new THREE.MeshBasicMaterial({color:0xff6a20,transparent:true,opacity:.9,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending}));edge.rotation.x=-PI/2;edge.position.set(R_.x,.12,R_.z);g.add(edge);
  /* Uhr am Himmel */
  const sky=new THREE.Group();sky.position.set(R_.x,34,R_.z-58);g.add(sky);
  P(G.circ,new THREE.MeshBasicMaterial({color:0x1a0c02,transparent:true,opacity:.75,side:THREE.DoubleSide,depthWrite:false}),sky,0,0,-.2,17,17,1);
  const gm=new THREE.MeshBasicMaterial({color:0xffc84a,side:THREE.DoubleSide});const rim=new THREE.Mesh(new THREE.RingGeometry(16,17.6,96),gm);sky.add(rim);
  for(let i=0;i<12;i++){const a=i/12*TAU,m=P(G.box,gm,sky,Math.sin(a)*14,Math.cos(a)*14,0,i%3?.6:1.2,i%3?2.2:3.6,.3);m.rotation.z=-a;}
  const hand=new THREE.Group();sky.add(hand);P(G.box,gm,hand,0,6.5,.3,.9,13,.3);P(G.box,M('kxHand2',()=>basic(0xff7a30)),hand,0,4.5,.6,1.4,9,.3);
  sky.add(glow(0xffc84a,60));
  KX.end={t:0,stage:'rise',n:0,next:3.2,rad:KX_R0,g,lava,edge,sky,hand,burn:0,crumble:0};
  flash('#ffffff',.9);sfx('roar');sfx('rumble');CB.slow=.25;CB.slowT=1.4;CB.shake=Math.max(CB.shake,1.5);kxFilter('saturate(1.5) contrast(1.15)');
  if(typeof agBanner==='function')agBanner('DAS ENDE DER ZEIT','Überlebe zwölf Glockenschläge','#ffc84a',3.6);
  setTimeout(()=>{if(KX.end)toast('Die Plattform zerbröckelt! Bleib in der Mitte und überleb die zwölf Schläge.');},3600);kxCnt('⌛ 0 / 12');}
function kxChime(e,i){const E=KX.end,R_=kxRoom(),pp=player.pos,a=KX_SEQ[i-1];sfx('boom');sfx('chime');CB.shake=Math.max(CB.shake,1);flash('#ffc84a',.22);kxCnt(`⌛ ${i} / 12`);
  dmgNum(e.g.position.clone().setY(e.g.position.y+(e.hitY||9)+4),`${i}. Schlag`,true,'#ffc84a');
  const meteor=()=>{for(let k=0;k<7;k++){const an=R(0,TAU),r=R(0,E.rad-2);olBlast(e,R_.x+Math.sin(an)*r,R_.z+Math.cos(an)*r,2.8,1100+k*60,.13,0xffc040,(x,z)=>olBoltFx(x,z,0xffd060));}
    olBlast(e,pp.x,pp.z,2.8,1100,.13,0xffc040,(x,z)=>olBoltFx(x,z,0xffd060));};
  if(a==='welle')olWave(e,0xffc040,13,.14);
  else if(a==='meteor')meteor();
  else if(a==='kreuz'){const b=R(0,PI);for(const o of[0,PI/2])for(let k=-5;k<=5;k++){const an=b+o,x=R_.x+Math.sin(an)*k*3.4,z=R_.z+Math.cos(an)*k*3.4;olBlast(e,x,z,2.3,1000+Math.abs(k)*70,.15,0xffc040,(x,z)=>olBoltFx(x,z,0xffd060));}
    kxSay('kreuz','Zeitkreuz! Stell dich zwischen die Linien.');}
  else if(a==='zeiger')kxClock(null,{dur:2.4,warm:1,wMin:TAU/2.4,hour:0});
  else if(a==='echo')kxEcho(e,2,5.5);
  else if(a==='alles'){olWave(e,0xffc040,15,.14);meteor();kxClock(null,{dur:2.4,warm:1,wMin:-TAU/2.4,hour:0});}}
function kxEndAI(e,dt){const E=KX.end,R_=kxRoom(),p=e.g.position,pp=player.pos;if(state!=='play')return;E.t+=dt;
  if(E.stage==='broken'){p.y+=(0-p.y)*Math.min(1,dt*4);e.g.rotation.z=.35+Math.sin(time*3)*.06;if(Math.random()<.3)burst(p.clone().setY(R(1,8)),0xffd890);
    KX.broken-=dt;if(KX.broken<=0){e.g.rotation.z=0;if(e.mdl&&e.base)e.mdl.scale.setScalar(e.base);e.st='walk';e.t=0;e.cd=2;if(typeof GZ!=='undefined')GZ.cd=5;
      kxEndClean();KX.end=null;toast('Kronos rappelt sich wieder auf!');sfx('roar');}return;}
  /* hinter den Rand in den Abgrund steigen und wachsen: er ragt über der zerfallenden Plattform auf */
  const k=Math.min(1,E.t/3),hx=R_.x,hz=R_.z-34;p.x+=(hx-p.x)*Math.min(1,dt*2);p.z+=(hz-p.z)*Math.min(1,dt*2);p.y+=(3+Math.sin(time*1.3)*.6-p.y)*Math.min(1,dt*2);
  if(e.mdl&&e.base)e.mdl.scale.setScalar(e.base*(1+.3*k));godFace(e,pp.x,pp.z,dt,3);e.shield=true;
  if(E.stage==='rise'&&E.t>=3)E.stage='chimes';
  if(E.stage==='chimes'&&E.n<12&&E.t>=E.next){E.n++;E.next+=KX_GAP;kxChime(e,E.n);}
  if(E.stage==='chimes'&&E.n>=12&&E.t>=E.next+.6)kxBreak(e);}
function kxEndTick(dt){const E=KX.end;if(!E)return;const R_=kxRoom();
  if(E.stage!=='broken'){const want=KX_R0-(KX_R0-KX_R1)*(E.n/12);E.rad+=(want-E.rad)*Math.min(1,dt*1.5);}
  E.lava.scale.set(E.rad,E.rad,1);E.edge.scale.set(E.rad,E.rad,1);E.lava.material.opacity=Math.min(.85,E.t*.4);E.edge.material.opacity=.6+.3*Math.sin(time*8);
  E.hand.rotation.z+=((-E.n/12*TAU)-E.hand.rotation.z)*Math.min(1,dt*6);E.sky.rotation.z=Math.sin(time*.8)*.03;
  E.crumble-=dt;if(E.crumble<=0&&E.stage!=='broken'){E.crumble=.12;const an=R(0,TAU),r=E.rad+R(0,4);burst(new THREE.Vector3(R_.x+Math.sin(an)*r,R(0,2),R_.z+Math.cos(an)*r),Math.random()<.5?0xff6a20:0x8a5a3a);}
  if(state==='play'&&E.stage!=='broken'){const d=Math.hypot(player.pos.x-R_.x,player.pos.z-R_.z);E.burn-=dt;
    if(d>E.rad&&E.burn<=0){E.burn=.5;hurt(olD(.1));burst(player.pos.clone().setY(1),0xff6a20);kxSay('burn','Der Boden zerfällt unter dir! Zurück zur Mitte!');}}}
function kxBreak(e){const E=KX.end;E.stage='broken';KX.broken=10;KX.endDone=1;e.shield=false;e.st='kxEnd';kxCnt(null);kxFilter('');
  for(let i=0;i<40;i++)burst(E.sky.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(R(-16,16),R(-16,16),R(-2,2))),i%2?0xffc84a:0xffffff);
  E.g.remove(E.sky);E.lava.visible=false;E.edge.visible=false;
  flash('#ffffff',1);sfx('levelup');sfx('boom');CB.slow=.25;CB.slowT=1.5;CB.shake=Math.max(CB.shake,1.6);
  if(typeof agBanner==='function')agBanner('ZEITBRUCH','Kronos ist schutzlos: jeder Treffer zählt dreifach!','#7affe0',3.2);}
function kxEndClean(){const E=KX.end;if(!E)return;world.remove(E.g);kxCnt(null);kxFilter('');}
/* Kronos kann vor dem Ende der Zeit nicht sterben */
{const _gw=godWin;godWin=function(){const e=GD.e;if(GD.id==='kronos'&&e&&!KX.endDone){GD.won=0;e.hp=Math.round(e.max*.1);if(!KX.end)kxEndStart(e);return;}return _gw.apply(this,arguments);};}
{const _ai=godAI;godAI=function(e,dt){if(GD.id==='kronos'&&e===GD.e){if(KX.end){kxEndAI(e,dt);return;}if(KX.gulp)return;}return _ai(e,dt);};}
{const _hm=hitMul;hitMul=function(e){return _hm(e)*(KX.broken>0&&e&&e===GD.e?3:1);};}

/* ---------- Neue Angriffe in Kronos' Auswahl ---------- */
{const _p=GODS.kronos.pool;GODS.kronos.pool=ph=>{const a=_p(ph).slice();a.push('rueckspulen');if(ph>=2)a.push('uhrwerk','echo','rueckspulen');if(ph===3)a.push('uhrwerk','echo');return a;};}
GODS.kronos.intro.splice(GODS.kronos.intro.length-1,0,[NK,'Und die Zeit gehört mir. Deine Vergangenheit, deine Gegenwart. Ich spule dich zurück, so oft ich will.']);
{const _ga=godAttack;godAttack=function(e,a){if(GD.id!=='kronos')return _ga(e,a);
  if(a==='rueckspulen'||a==='echo'||a==='uhrwerk'){if(kxBusy()||KX.end)return _ga(e,'sense');e.arm=.8;
    if(a==='rueckspulen')kxRewind(e);else if(a==='echo')kxEcho(e,e.ph===3?3:2,9);else kxClock(e,{dur:e.ph===3?12:10,warm:2,wMin:TAU/(e.ph===3?5.5:7),hour:e.ph===3});return;}
  if(a==='verschlingen'&&KX.gulp)return _ga(e,'sense');return _ga(e,a);};}

/* ---------- Aufräumen und Takt ---------- */
function kxClear(keepEnd){if(KX.echo){for(const o of KX.echo.L)world.remove(o.g);KX.echo=null;}if(KX.rw){world.remove(KX.rw.g);KX.rw=null;}
  if(KX.clock){world.remove(KX.clock.g);KX.clock=null;}KX.gulp=null;kxOv(null);kxFilter('');
  if(!keepEnd){kxEndClean();KX.end=null;KX.broken=0;KX.endDone=0;KX.hist=[];}}
{const _kc=krClear;krClear=function(){_kc();kxClear();};}
const kxAny=()=>!!(KX.echo||KX.rw||KX.clock||KX.gulp||KX.end||KX.broken||KX.endDone||KX.hist.length);
ANIM.kronosZeit=dt=>{if(!kxOn()){if(kxAny())kxClear();return;}const e=GD.e;
  if(state==='play'){KX.clk+=dt;if(!KX.gulp&&!(KX.rw&&KX.rw.path&&!KX.rw.land)){KX.hist.push({t:KX.clk,x:player.pos.x,z:player.pos.z});while(KX.hist.length>2&&KX.hist[0].t<KX.clk-8)KX.hist.shift();}}
  if(state==='play'&&!KX.end&&!KX.endDone&&e.hp>0&&e.hp<=e.max*.12)kxEndStart(e);
  if(KX.end&&KX.end.stage!=='broken'&&e.hp<e.max*.08)e.hp=Math.round(e.max*.08);
  if(state!=='play')return;kxRewindTick(dt);kxEchoTick(dt);kxClockTick(dt);kxGulpTick(dt);kxEndTick(dt);};
