/* Der Fluch der Sonnenfratze — 47-unding.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Kapitel 9: Das Unding =====
   Nach dem Sternenfresser (ab Stufe 47): Wo Nimmersatt geplatzt ist, hat der Himmel ein Loch. Durch das Loch ist etwas gefallen, das es nicht geben dürfte.
   F.ud: 1 Wirrstellen untersuchen (F.udW.a/b/c) · 2 Riss offen · 3 Unding besiegt, zurück zu Vega · 4 Kapitel fertig.
   Jede Wirrstelle gibt ein Teil der Kosmischen Rüstung (Sternenwirker), das Unding das letzte. Wer schon Teile aus der Esse hat, bekommt Sternenkerne.
   Bosskampf im Raum „riss“: Würfel, die abprallen, Augenstrahl, kippendes Schachbrett, Platztausch, Kopfstand der Kamera, Spiegelundinge. */
const UD_LV=62,N9={ud:'Das Unding',mini:'Undingchen'};
CHAP.splice(CHAP.indexOf('Die Sonnenfratze'),0,'Das Unding');
{const _ff=freshFlags;freshFlags=function(){return Object.assign(_ff(),{ud:0,udW:{}});};}
const udD=f=>Math.max(1,Math.ceil(player.maxHp*f))/(1+player.lv*.035);
const UD={e:null,mini:[],spot:null,cubes:[],fakes:[],beam:null,roll:0,rollT:0,board:null,won:0,spots:[]};
const UDW=[{id:'a',n:'Wirrstelle am Sternenhang',x:236,z:-250},{id:'b',n:'Wirrstelle an der Mühle',x:-300,z:236},{id:'c',n:'Wirrstelle in den Hügeln',x:410,z:300}];
const UDR={x:176,z:-96};
const udW=()=>F.udW||(F.udW={});
const udDone=()=>UDW.every(w=>udW()[w.id]);
/* ---------- Kosmische Teile als Belohnung ---------- */
function udPiece(order){F.skEl=F.skEl||{};const s=order.find(k=>!F.skEl[k]);
  if(!s){F.skKern=(F.skKern|0)+1;grant(0,3000,'');feed('+1 Sternenkern','#9af0ff');return null;}
  F.skEl[s]=1;const it=kosmItem(s);addItem(it);flash('#9af0ff',.6);sfx('levelup');if(typeof agBanner==='function')agBanner('KOSMISCH',KO_SET[s],'#9af0ff',3.5);return it;}
/* ---------- Kapitel-Fluss ---------- */
function udObj(){switch(F.ud|0){case 1:{const w=udW();return`Untersuch die drei Wirrstellen: ${UDW.map(o=>(w[o.id]?'✓ ':'○ ')+o.n.replace('Wirrstelle ','')).join(', ')}.`;}
  case 2:return'Der Riss bei der Sternenakademie steht offen. Geh hindurch und stell dich dem Unding.';case 3:return'Erzähl Astronomin Vega an der Sternenakademie, was passiert ist.';}return'Das Unding ist fort. Der Riss ist zu.';}
{const _ql=questList;questList=function(){const q=_ql();if((F.ud|0)>=1)q.splice(0,0,{t:'Das Unding',tag:'Hauptquest · Kapitel 9',done:(F.ud|0)>=4,d:udObj()});return q;};}
{const _qt=questTargets;questTargets=function(){const tq=trackedQ();if(tq&&tq.t==='Das Unding'){const c=F.ud|0;
    if(c===1)return UDW.filter(w=>!udW()[w.id]).map(w=>[w.x,w.z]);if(c===2)return[[UDR.x,UDR.z]];if(c===3&&npcs.vega)return[[npcs.vega.g.position.x,npcs.vega.g.position.z]];return[];}return _qt();};}
{const _mf=markFor;markFor=function(id){if(id==='vega'&&(((F.c4|0)>=5&&player.lv>=UD_LV&&!(F.ud|0))||(F.ud|0)===3))return'!';return _mf(id);};}
ANIM.udHint=()=>{if(F.udT||state!=='play'||(F.c4|0)<5||player.lv<UD_LV||(F.ud|0))return;F.udT=1;toast('Astronomin Vega an der Sternenakademie winkt dir aufgeregt. Am Himmel stimmt etwas nicht.');};
{const _tv=talkVega;talkVega=function(){const n=N4.ve,c=F.ud|0;
  if((F.c4|0)>=5&&!c){if(player.lv<UD_LV){dialog([[n,'Seit Nimmersatt geplatzt ist, wackeln meine Sterne. Ganz leicht. Wie ein Tisch mit einem kurzen Bein.'],[n,`Komm mit Stufe ${UD_LV} wieder. Ich hab so ein Gefühl, dass wir dann einen sehr seltsamen Tag haben.`]]);return;}
    dialog([[n,'Fennick! Gut, dass du da bist. Guck mal durchs Fernrohr. Nein, nicht da. Da, wo Nimmersatt geplatzt ist.'],[N.fen,'Da ist … ein Loch? Mit karierten Rändern?'],
      [n,'Ein Riss im Himmel. Und durch den Riss ist etwas gefallen. Seitdem passieren komische Dinge. Bäume wachsen nach unten. Ein Schaf hat rückwärts gebellt.'],
      [n,'Ich habe drei Wirrstellen gefunden, wo die Welt sich verknotet. Untersuch sie. Und bring mir mit, was du findest. Am besten nicht lebendig.'],[N.fen,'Rückwärts gebellt?'],[n,'Frag nicht. Geh.']],
      ()=>{F.ud=1;F.udW=F.udW||{};udBuild();toast('Kapitel 9: Das Unding');if(typeof agBanner==='function')agBanner('KAPITEL 9','Das Unding','#d88aff',3.5);save();});return;}
  if(c===1){dialog(say(n,udObj()));return;}
  if(c===2){dialog(say(n,'Der Riss steht neben der Akademie offen. Es kichert darin. Ich mag das nicht.'));return;}
  if(c===3){dialog([[n,'Du lebst! Und der Riss … ist zu. Einfach zu. Wie ein Reißverschluss.'],[N.fen,'Es wollte Schach spielen. Ich war die Figur.'],
      [n,'Fennick, da ist noch etwas. Als das Unding zerplatzt ist, hat es ganz oben am Himmel geblitzt. Nicht bei den Sternen. Darüber.'],
      [n,'Die da oben haben dich gesehen. Die ganz oben. Die mit den Tempeln aus Wolken.'],[N.fen,'Die … Götter? Die gibt es?'],[n,'Bis eben dachte ich, die gibt es nur in Büchern. Bis eben dachte ich auch, Schafe bellen nicht.']],
      ()=>{F.ud=4;grant(Math.round(xpNeed(player.lv)*2),8000,'Kapitel 9 abgeschlossen: Das Unding');if(typeof agBanner==='function')agBanner('KAPITEL 9 GESCHAFFT','Das Unding','#d88aff',3.5);save();
        setTimeout(()=>toast('Auf dem Marktplatz landet jemand mit Flügeln an den Schuhen.'),4500);});return;}
  _tv();};}
/* ---------- Wirrstellen in der Welt ---------- */
function udCheck(){return tex('udChk',64,64,(g,w,h)=>{for(let y=0;y<8;y++)for(let x=0;x<8;x++){g.fillStyle=(x+y)%2?'#f0e8ff':'#2a1048';g.fillRect(x*8,y*8,8,8);}});}
function udCheckMat(k){return M('udChkM'+k,()=>new THREE.MeshLambertMaterial({map:udCheck(),color:k?0xff9ae8:0xffffff,emissive:k?0x401030:0x201040}));}
function udBuild(){for(const s of UD.spots)world.remove(s.g);UD.spots=[];for(let i=MAP_POI.length-1;i>=0;i--)if(MAP_POI[i][4]==="ud")MAP_POI.splice(i,1);if((F.c4|0)<5)return;
  if((F.ud|0)<=1)for(const w of UDW)if(!udW()[w.id])MAP_POI.push([w.n+((F.ud|0)?"":" (erst Vega fragen)"),w.x,w.z,"danger","ud"]);
  for(const w of UDW){if(udW()[w.id])continue;const y=H(w.x,w.z),gy=isFinite(y)?y:0,g=new THREE.Group();g.position.set(w.x,gy,w.z);world.add(g);const cubes=[];
    for(let k=0;k<7;k++){const c=P(G.box,udCheckMat(k%2),g,R(-3,3),R(1,5),R(-3,3),R(.5,1.4),R(.5,1.4),R(.5,1.4));c.userData.v=R(.5,2);cubes.push(c);}
    const tr=P(G.cone,M('udTree',()=>lam({color:0x3a8a4a})),g,2.5,4.2,-1,1.4,3,1.4);tr.rotation.z=PI;P(G.cyl,M('udTrunk',()=>lam({color:0x6a4a2a})),g,2.5,6.3,-1,.25,1.4,.25);
    const ring=P(G.torus,M('udRing',()=>basic(0xd88aff)),g,0,.15,0,3.4,3.4,.5);ring.rotation.x=PI/2;g.add(glow(0xd88aff,7));
    const lb=labelSprite(w.n,'#e8c8ff',320);lb.position.set(0,7.2,0);g.add(lb);
    UD.spots.push({g,cubes,w});
    inter.push({x:w.x,z:w.z,r:4,label:'Wirrstelle untersuchen',fn:()=>udSpot(w)});}
  udRissBuild();}
function udSpot(w){if(!(F.ud|0)){toast('Hier ist alles … falsch. Ein Baum wächst nach unten. Astronomin Vega weiß vielleicht mehr.');return;}
  if(udW()[w.id]){toast('Die Stelle ist wieder normal. Fast.');return;}if(UD.mini.some(e=>e.hp>0)){toast('Erst die Undingchen!');return;}
  UD.spot=w;const n=2+Object.keys(udW()).length,pd=Math.max(1,totalDmg()*dmgMul());
  for(let k=0;k<n;k++){const a=k/n*TAU,x=w.x+Math.sin(a)*7,z=w.z+Math.cos(a)*7;
    const e=mdlEnemy('unding',x,z,{kind:'udMini',name:N9.mini,hp:Math.round(Math.max(1500,pd*16)),r:1.5,hitY:1.6,speed:5.2,dmg:2,xp:Math.round(xpNeed(player.lv)*.06),gold:200,ai:udMiniAI,elite:1,noRespawn:1,aggro:1,aggroT:1e9,fbH:2.6,fbW:2});
    e.noDyn=1;e.bt=R(1,3);e.st2=R(1,2);udFit(e,2.6);UD.mini.push(e);burst(new THREE.Vector3(x,1.5,z),0xd88aff);}
  sfx('zap');flash('#d88aff',.3);toast(pick(['Blorp?','Die Würfel kichern.','„!ollaH“ sagt der kleine Würfel. Rückwärts.']));}
function udFit(e,h){withMdl('unding',()=>{const c=e.g.children.filter(o=>o.type==='Group'||o.type==='Object3D').pop();if(!c)return;const bb=new THREE.Box3().setFromObject(c),sz=bb.getSize(new THREE.Vector3());
  c.scale.multiplyScalar(h/Math.max(.01,sz.y));e.rings=['ringA','ringB','ringC'].map(n=>c.getObjectByName(n)).filter(Boolean);});}
function udMiniAI(e,dt,d){const p=e.g.position,pp=player.pos,dx=pp.x-p.x,dz=pp.z-p.z,dist=Math.hypot(dx,dz)||1;e.t=(e.t||0)+dt;e.bt-=dt;e.st2-=dt;
  e.g.rotation.y=Math.atan2(dx,dz);const gy=H(p.x,p.z);p.y=(isFinite(gy)?gy:0)+Math.abs(Math.sin(e.t*4))*1.3;
  if(dist>6){p.x+=dx/dist*e.speed*dt;p.z+=dz/dist*e.speed*dt;}else{p.x+=-dz/dist*e.speed*.7*dt;p.z+=dx/dist*e.speed*.7*dt;}constrain(p);
  if(e.bt<=0){e.bt=R(3,4.5);burst(p.clone().setY(p.y+1),0xd88aff);const a=R(0,TAU),r=R(6,10);p.x=pp.x+Math.sin(a)*r;p.z=pp.z+Math.cos(a)*r;constrain(p);burst(p.clone().setY(p.y+1),0xd88aff);sfx('zap');}
  if(e.st2<=0){e.st2=R(1.8,2.6);const from=p.clone().setY(p.y+1.4),base=leadDir(from,15,1);for(let k=-1;k<=1;k++)enemyShot(from,base.clone().applyAxisAngle(_UPV,k*.2).multiplyScalar(15),0xff6ad8,.8,0,udD(.05));sfx('mshot');}}
/* ---------- Der Riss ---------- */
function udRissBuild(){if(UD.riss){world.remove(UD.riss);UD.riss=null;}if((F.ud|0)<2||(F.ud|0)>=3)return;const y=H(UDR.x,UDR.z),gy=isFinite(y)?y:0,g=new THREE.Group();g.position.set(UDR.x,gy,UDR.z);world.add(g);
  const fr=new THREE.Group();fr.position.y=4;g.add(fr);for(let k=0;k<16;k++){const a=k/16*TAU;P(G.box,udCheckMat(k%2),fr,Math.sin(a)*3.4,Math.cos(a)*3.4,0,.8,.8,.8).rotation.z=-a;}
  const c=P(G.circ,new THREE.MeshBasicMaterial({color:0x14062a,transparent:true,opacity:.92,side:THREE.DoubleSide}),fr,0,0,0,3,3,1);g.add(glow(0xd88aff,12));UD.riss=g;UD.rissF=fr;UD.rissC=c;
  inter.push({x:UDR.x,z:UDR.z+1.5,r:3.4,label:'Durch den Riss gehen',fn:()=>{if((F.ud|0)!==2){toast('Der Riss ist zu.');return;}IR.rooms.riss.out={x:UDR.x,z:UDR.z+4,ry:0};flash('#d88aff',1);sfx('wake');enterRoom('riss');}});}
{const _ba=buildAll;buildAll=function(...a){const r=_ba(...a);try{UD.spots=[];UD.riss=null;UD.built=(F.c4|0)>=5;udBuild();}catch(e){console.error(e);}return r;};}
ANIM.udWelt=dt=>{for(const s of UD.spots){if(!s.g.parent)continue;for(const c of s.cubes){c.rotation.x+=dt*c.userData.v;c.rotation.y+=dt*c.userData.v*.7;c.position.y+=Math.sin(time*2+c.userData.v*5)*dt*.6;}}
  if(UD.rissF){UD.rissF.rotation.z+=dt*.6;UD.rissF.rotation.y=Math.sin(time*.7)*.4;if(UD.rissC)UD.rissC.material.opacity=.8+Math.sin(time*5)*.12;}
  if(UD.spot&&UD.mini.length&&UD.mini.every(e=>e.hp<=0)){const w=UD.spot;UD.spot=null;UD.mini=[];udW()[w.id]=1;for(let i=MAP_POI.length-1;i>=0;i--)if(MAP_POI[i][4]==='ud'&&MAP_POI[i][0].startsWith(w.n))MAP_POI.splice(i,1);const s=UD.spots.find(o=>o.w===w);if(s){world.remove(s.g);UD.spots.splice(UD.spots.indexOf(s),1);}
    sfx('chime');udPiece(['hut','amu','stab']);toast(`${w.n} ist entknotet!`);
    if(udDone()&&(F.ud|0)===1){F.ud=2;setTimeout(()=>{toast('Alle drei Wirrstellen sind entknotet. Bei der Sternenakademie reißt der Himmel auf!');udRissBuild();},1600);}save();}
  for(const e of UD.mini)if(e.hp>0&&e.rings)e.rings.forEach((r,i)=>{r.rotation.x+=dt*(1+i);r.rotation.y+=dt*(1.5-i*.4);});};
/* ---------- Bossraum: Das Schachbrett im Nichts ---------- */
function udVoid(){return tex('udVoid',128,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#05020e');gr.addColorStop(1,'#2a0a4a');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let i=0;i<160;i++){g.fillStyle=`rgba(255,240,255,${Math.random()*.8})`;g.fillRect(Math.random()*w,Math.random()*h,1,1);}
  for(let i=0;i<14;i++){const x=Math.random()*w,y=Math.random()*h,s=4+Math.random()*10;for(let a=0;a<2;a++)for(let b=0;b<2;b++){g.fillStyle=(a+b)%2?'rgba(240,232,255,.5)':'rgba(255,106,216,.4)';g.fillRect(x+a*s/2,y+b*s/2,s/2,s/2);}}});}
function udFloor(){return tex('udFloorT',64,64,(g,w,h)=>{g.fillStyle='#120626';g.fillRect(0,0,w,h);for(let i=0;i<20;i++){g.fillStyle=`rgba(216,138,255,${Math.random()*.6})`;g.fillRect(Math.random()*w,Math.random()*h,1,1);}});}
irRoom({id:'riss',name:'Im Riss',w:64,d:64,h:40,fog:'#1a0830',wall:udVoid,floor:udFloor,
  deco:(R_,g)=>{g.add(new THREE.HemisphereLight(0xe8d0ff,0x301050,.8));for(const[x,z,c]of[[0,0,0xd88aff],[-20,-20,0xff6ad8],[20,20,0x7af0ff]]){const l=new THREE.PointLight(c,1.3,80,1.1);l.position.set(x,16,z);g.add(l);}
    /* Schachbrett: 8×8 Felder à 8 m, jedes Feld ist eine eigene Fläche, damit es einzeln kippen kann */
    const B=[];for(let i=0;i<8;i++)for(let j=0;j<8;j++){const par=(i+j)%2,m=new THREE.Mesh(G.plane,new THREE.MeshBasicMaterial({color:par?0xf0e8ff:0x3a1860,transparent:true,opacity:par?.55:.7,depthWrite:false}));
      m.rotation.x=-PI/2;m.scale.set(7.9,7.9,1);m.position.set(-28+i*8,.06,-28+j*8);g.add(m);B.push({m,par,x:-28+i*8,z:-28+j*8,base:par?0xf0e8ff:0x3a1860,op:par?.55:.7});}R_.board=B;
    R_.flo=[];for(let k=0;k<18;k++){const c=P(G.box,udCheckMat(k%2),g,R(-28,28),R(8,30),R(-28,28),R(1,3),R(1,3),R(1,3));c.userData.v=R(.2,.9);R_.flo.push(c);}},
  tick:(R_,dt)=>{for(const c of R_.flo||[]){c.rotation.x+=dt*c.userData.v;c.rotation.z+=dt*c.userData.v*.6;}},
  enter:(R_)=>{if((F.ud|0)===2)setTimeout(()=>udSpawn(R_),1500);},leave:()=>udClear()});
function udSpawn(R_){if(UD.e||IR.on!=='riss')return;const pd=Math.max(1,totalDmg()*dmgMul());UD.won=0;
  const e=mdlEnemy('unding',R_.x,R_.z-12,{kind:'ud',name:N9.ud,hp:Math.max(40000,Math.round(pd*450)),r:3.6,hitY:4,speed:3.4,dmg:2,xp:Math.round(xpNeed(player.lv)*1.5),gold:6000,ai:udAI,elite:1,noRespawn:1,aggro:1,aggroT:1e9,fbH:8,fbW:5});
  e.noDyn=1;e.cd=3;e.st='float';e.t=0;e.combo=0;e.hitsT=[];e.gcd=8;e.ph=1;UD.e=e;udFit(e,8.5);const aura=glow(0xd88aff,14);aura.position.y=4;e.g.add(aura);showBoss(e);sfx('roar');CB.shake=Math.max(CB.shake,.8);
  dialog([[N9.ud,'!nekcüH red mi hcol nie ,ollaH'],[N.fen,'Das … war rückwärts.'],[N9.ud,'HALLO. ICH BIN DAS UNDING. ICH BIN EIN WÜRFEL, DER TRÄUMT, ER WÄRE EINE TÜR.'],
    [N9.ud,'DU HAST NIMMERSATT PLATZEN LASSEN. DA WAR PLÖTZLICH EIN LOCH. ICH BIN DURCHGEFALLEN. AUTSCH. JETZT BIN ICH HIER UND ALLES IST SO … GERADE.'],
    [N.fen,'Und was willst du?'],[N9.ud,'SPIELEN. ICH MAG SCHACH. DU BIST DIE FIGUR.']]);}
function udAI(e,dt){const R_=IR.rooms.riss,p=e.g.position,pp=player.pos,dx=pp.x-p.x,dz=pp.z-p.z,dist=Math.hypot(dx,dz)||1;e.t+=dt;e.cd-=dt;e.gcd-=dt;
  const ph=e.hp>e.max*.66?1:e.hp>e.max*.33?2:3;if(ph!==e.ph){e.ph=ph;flash(ph===2?'#ff6ad8':'#7af0ff',.5);sfx('roar');CB.shake=Math.max(CB.shake,.9);
    toast(ph===2?'„HAHA! JETZT KOMMT DER LUSTIGE TEIL!“ Das Unding verdreht die Welt.':'„ICH BIN VIELE!“ Das Unding teilt sich. Spiegelundinge haben keine Ringe.');}
  if(e.rings)e.rings.forEach((r,i)=>{r.rotation.x+=dt*(.6+i*.5)*(e.st==='tired'?.2:1);r.rotation.y+=dt*(1-i*.3);});
  e.g.rotation.y=Math.atan2(dx,dz);
  if(e.st==='tired'){p.y+=(.4-p.y)*Math.min(1,dt*4);e.g.rotation.z=Math.sin(time*5)*.35;if(e.t>3.4){e.st='float';e.t=0;e.g.rotation.z=0;}return;}
  p.y+=((3+Math.sin(time*1.7)*.8)-p.y)*Math.min(1,dt*2);
  /* Würfelpanzer gegen Dauerfeuer */
  e.hitsT=e.hitsT.filter(t=>time-t<2.5);if(e.st!=='guard'&&e.hitsT.length>=6&&e.gcd<=0){e.st='guard';e.t=0;e.shield=true;e.hitsT=[];if(typeof dyMark==='function')dyMark(p.x,0,p.z,8,2.3);toast('Würfelpanzer! Raus aus dem Ring, gleich klappt er auf!');}
  if(e.st==='guard'){e.g.rotation.y+=e.t*4;if(e.t>2.3){e.st='float';e.shield=false;e.gcd=10;sfx('boom');CB.shake=Math.max(CB.shake,.7);burst(p.clone().setY(3),0xd88aff);if(Math.hypot(pp.x-p.x,pp.z-p.z)<8.4){hurt(udD(.16));if(typeof dyKnock==='function')dyKnock(p.x,p.z,20);}}return;}
  /* ruckelige Bewegung: schnappt alle paar Zehntel ein Stück weiter, wie ein Bild, das hängt */
  e.jT=(e.jT||0)-dt;if(e.jT<=0){e.jT=R(.25,.6);const want=dist>13?1:dist<8?-1:0,sx=-dz/dist*(Math.random()<.5?1:-1);p.x+=dx/dist*want*1.6+sx*R(0,1.4);p.z+=dz/dist*want*1.6+dx/dist*R(-1,1);constrain(p);}
  if(e.cd<=0){e.combo++;if(e.combo%4===0){e.st='tired';e.t=0;e.cd=4.2;toast('Das Unding ist verwirrt von sich selbst und plumpst hin. Jetzt!');return;}
    const pool=ph===1?['wuerfel','augen','brett','wuerfel']:ph===2?['brett','tausch','kopf','augen','wuerfel']:['teilen','brett','tausch','kopf','augen','wuerfel'];
    let a=pick(pool);if(a==='kopf'&&UD.rollT>0)a='wuerfel';if(a==='teilen'&&UD.fakes.some(f=>f.hp>0))a='augen';if(a==='brett'&&UD.board)a='wuerfel';e.cd=ph===3?2.3:2.9;udAttack(e,a);}}
function udAttack(e,a){const R_=IR.rooms.riss,p=e.g.position,pp=player.pos;
  if(a==='wuerfel'){const n=e.ph===3?7:5;for(let k=0;k<n;k++){const an=R(0,TAU),sp=R(9,13),m=new THREE.Group();P(G.box,udCheckMat(k%2),m,0,0,0,1.4,1.4,1.4);m.add(glow(0xff6ad8,2.5));m.position.set(p.x,1.2,p.z);world.add(m);
      UD.cubes.push({m,vx:Math.sin(an)*sp,vz:Math.cos(an)*sp,life:7,hc:0});}sfx('mshot');if(!UD.cT){UD.cT=1;toast('Hüpfwürfel! Sie prallen von den Wänden ab.');}}
  else if(a==='augen'){const s=Math.random()<.5?1:-1,dx=pp.x-p.x,dz=pp.z-p.z,l=Math.hypot(dx,dz)||1,px=-dz/l,pz=dx/l;
    const m=new THREE.Mesh(new THREE.CylinderGeometry(.8,.8,1,10,1,true),new THREE.MeshBasicMaterial({color:0xffe040,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));m.visible=false;world.add(m);
    UD.beam={t:0,m,a:new THREE.Vector3(pp.x-px*s*20,0,pp.z-pz*s*20),b:new THREE.Vector3(pp.x+px*s*20,0,pp.z+pz*s*20),hit:0};sfx('zap');if(!UD.bT){UD.bT=1;toast('Augenstrahl! Spring drüber oder roll durch.');}}
  else if(a==='brett'){const par=Math.random()<.5?1:0;UD.board={t:0,par,hit:0};sfx('zap');toast(par?'Das Schachbrett kippt! Runter von den hellen Feldern!':'Das Schachbrett kippt! Runter von den dunklen Feldern!');}
  else if(a==='tausch'){if(typeof dyMark==='function'){dyMark(pp.x,0,pp.z,2.2,1.1);dyMark(p.x,0,p.z,2.2,1.1);}toast('„TAUSCHEN!“');sfx('zap');
    setTimeout(()=>{if(UD.e!==e||e.hp<=0||state!=='play')return;const a_=player.pos.clone(),b_=p.clone();player.pos.set(b_.x,0,b_.z);player.vy=0;p.x=a_.x;p.z=a_.z;flash('#d88aff',.5);burst(player.pos.clone().setY(1),0xd88aff);
      const from=p.clone().setY(p.y+3),base=leadDir(from,18,1);for(let k=0;k<9;k++)enemyShot(from,base.clone().applyAxisAngle(_UPV,(k-4)*.17).multiplyScalar(18),0xff6ad8,1.1,0,udD(.08));sfx('mshot');},1100);}
  else if(a==='kopf'){UD.rollT=6;toast('„KOPFSTAND!“ Die Welt steht auf dem Kopf. Links ist jetzt rechts!');sfx('wake');udAttack(e,'wuerfel');}
  else if(a==='teilen'){for(let k=0;k<2;k++){const an=R(0,TAU),x=R_.x+Math.sin(an)*14,z=R_.z+Math.cos(an)*14,pd=Math.max(1,totalDmg()*dmgMul());
      const f=mdlEnemy('unding',x,z,{kind:'udFake',name:'Spiegelunding',hp:Math.round(pd*10),r:2.6,hitY:3,dmg:2,xp:20,gold:0,noRespawn:1,aggro:1,aggroT:1e9,fbH:6,fbW:3.5,ai:(o,dt)=>{o.t=(o.t||0)+dt;const q=o.g.position;q.y=2.5+Math.sin(time*2+k)*.6;
        o.g.rotation.y=Math.atan2(player.pos.x-q.x,player.pos.z-q.z);if((o.cd=(o.cd||1.6)-dt)<=0){o.cd=2;const from=q.clone().setY(q.y+3);for(let s=-1;s<=1;s++)enemyShot(from,leadDir(from,15,1).applyAxisAngle(_UPV,s*.2).multiplyScalar(15),0xff6ad8,1,0,udD(.06));}
        if(o.t>14){o.hp=0;world.remove(o.g);}}});
      f.noDyn=1;withMdl('unding',()=>{const c=f.g.children.filter(o=>o.type==='Group'||o.type==='Object3D').pop();if(!c)return;const bb=new THREE.Box3().setFromObject(c),sz=bb.getSize(new THREE.Vector3());c.scale.multiplyScalar(7/Math.max(.01,sz.y));
        for(const n of['ringA','ringB','ringC']){const o=c.getObjectByName(n);if(o)o.visible=false;}});UD.fakes.push(f);burst(new THREE.Vector3(x,3,z),0xd88aff);}sfx('roar');}}
{const _oh=onHit;onHit=function(e,v,crit){const r=_oh.apply(this,arguments);if(e&&e===UD.e)e.hitsT.push(time);return r;};}
/* Kopfstand: Kamera kippt um die Blickachse */
{const _r=renderer.render.bind(renderer);renderer.render=function(sc,cam){if(UD.roll&&cam===camera&&sc===scene){cam.rotateZ(UD.roll);_r(sc,cam);cam.rotateZ(-UD.roll);return;}_r(sc,cam);};}
ANIM.unding=dt=>{const R_=IR.rooms.riss;if(UD.e&&IR.on!=='riss')udClear();
  if(UD.rollT>0){UD.rollT-=dt;UD.roll+=(PI-UD.roll)*Math.min(1,dt*3);}else if(UD.roll){UD.roll+=(0-UD.roll)*Math.min(1,dt*3);if(Math.abs(UD.roll)<.01)UD.roll=0;}
  if(IR.on!=='riss'&&UD.rollT>0){UD.rollT=0;}
  for(let i=UD.cubes.length-1;i>=0;i--){const c=UD.cubes[i];c.life-=dt;const m=c.m.position;m.x+=c.vx*dt;m.z+=c.vz*dt;c.m.rotation.x+=dt*4;c.m.rotation.y+=dt*3;m.y=1.2+Math.abs(Math.sin(c.life*4))*1.4;
    if(R_){if(Math.abs(m.x-R_.x)>30){c.vx*=-1;m.x=R_.x+Math.sign(m.x-R_.x)*30;}if(Math.abs(m.z-R_.z)>30){c.vz*=-1;m.z=R_.z+Math.sign(m.z-R_.z)*30;}}
    c.hc-=dt;if(c.hc<=0&&state==='play'&&Math.hypot(player.pos.x-m.x,player.pos.z-m.z)<1.5&&Math.abs(player.pos.y+.8-m.y)<1.8){c.hc=1;hurt(udD(.08));}
    if(c.life<=0||IR.on!=='riss'){world.remove(c.m);UD.cubes.splice(i,1);}}
  const B=UD.beam;if(B){B.t+=dt;const e=UD.e;if(!e||IR.on!=='riss'){world.remove(B.m);UD.beam=null;}else if(B.t>1){const k=Math.min(1,(B.t-1)/1.5),p=_tv.lerpVectors(B.a,B.b,k),ep=e.g.position.clone().setY(e.g.position.y+4.2),dir=p.clone().sub(ep),L=dir.length();
      B.m.visible=true;B.m.position.copy(ep).addScaledVector(dir,.5);B.m.scale.set(1,L,1);B.m.quaternion.setFromUnitVectors(_UPV,dir.normalize());if(Math.random()<.7)burst(p.clone().setY(.4),0xffe040);
      if(!B.hit&&Math.hypot(player.pos.x-p.x,player.pos.z-p.z)<2.2&&player.pos.y<1.3&&state==='play'){B.hit=1;hurt(udD(.2));}if(k>=1){world.remove(B.m);UD.beam=null;}}}
  const Bd=UD.board;if(Bd&&R_&&R_.board){Bd.t+=dt;for(const t of R_.board){if(t.par!==Bd.par)continue;const mt=t.m.material;
      if(Bd.t<1.5){mt.color.setHex(Math.sin(Bd.t*20)>0?0xff3a5a:t.base);mt.opacity=.8;}else if(Bd.t<3.2){mt.color.setHex(0x000000);mt.opacity=.95;}else{mt.color.setHex(t.base);mt.opacity=t.op;}}
    if(Bd.t>=1.5&&Bd.t<3.2&&state==='play'){const lx=player.pos.x-R_.x+32,lz=player.pos.z-R_.z+32,i=Math.floor(lx/8),j=Math.floor(lz/8);
      if(i>=0&&i<8&&j>=0&&j<8&&(i+j)%2===Bd.par&&(Bd.hT=(Bd.hT||0)-dt)<=0){Bd.hT=.8;hurt(udD(.12));burst(player.pos.clone().setY(.4),0x3a1860);}}
    if(Bd.t>3.2)UD.board=null;}
  const e=UD.e;if(e&&e.hp<=0&&!UD.won){UD.won=1;udWin();}};
function udClear(){if(UD.e&&UD.e.hp>0){UD.e.hp=0;world.remove(UD.e.g);}for(const f of UD.fakes)if(f.hp>0){f.hp=0;world.remove(f.g);}UD.fakes=[];for(const c of UD.cubes)world.remove(c.m);UD.cubes=[];
  if(UD.beam){world.remove(UD.beam.m);UD.beam=null;}UD.board=null;UD.rollT=0;const R_=IR.rooms.riss;if(R_&&R_.board)for(const t of R_.board){t.m.material.color.setHex(t.base);t.m.material.opacity=t.op;}
  UD.e=null;UD.won=0;if(activeBoss&&(activeBoss.kind==='ud')){activeBoss=null;$('boss').hidden=true;}}
function udWin(){for(const f of UD.fakes)if(f.hp>0){f.hp=0;world.remove(f.g);}UD.fakes=[];for(const c of UD.cubes)world.remove(c.m);UD.cubes=[];UD.rollT=0;UD.board=null;
  flash('#ffffff',1);sfx('levelup');CB.slow=.25;CB.slowT=1.2;F.ud=3;F.skKern=(F.skKern|0)+1;save();
  setTimeout(()=>{UD.e=null;UD.won=0;if(activeBoss&&activeBoss.kind==='ud'){activeBoss=null;$('boss').hidden=true;}
    dialog([[N9.ud,'OH. OH NEIN. ICH GEHE KAPUTT. DAS IST … EIGENTLICH GANZ SCHÖN.'],[N9.ud,'WEISST DU, WAS ICH GESEHEN HABE, ALS ICH DURCH DEN HIMMEL GEFALLEN BIN? GANZ OBEN, ÜBER DEN STERNEN? TEMPEL. AUS WOLKEN. UND JEMAND MIT EINEM BART, DER BLITZE HÄLT.'],
      [N9.ud,'DER HAT GEGUCKT. AUF DICH. SCHACH.'],[N.nar,'Das Unding zerfällt in tausend karierte Würfel, die nach oben fallen. Der Riss schließt sich mit einem Geräusch wie ein Reißverschluss.']],
      ()=>{udPiece(['robe','hut','amu','stab']);feed('+1 Sternenkern','#9af0ff');toast('Geh zurück zu Astronomin Vega.');save();});},1500);}
MAP_POI.push(['Der Riss (Kapitel 9)',UDR.x,UDR.z,'danger']);
/* Wirrstellen sofort nach dem Sternenfresser zeigen, nicht erst nach dem nächsten Laden */
ANIM.udAppear=()=>{if(UD.built||state!=='play'||(F.c4|0)<5||(F.ud|0)>=2)return;UD.built=1;if(!UD.spots.length&&!udDone())udBuild();};
