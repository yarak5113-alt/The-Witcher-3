/* Der Fluch der Sonnenfratze — 10-rpg.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ================= RPG: ZAUBER, TALENTE, BEUTE ================= */
const RAR=[{n:'Gewöhnlich',c:'#d8d8e0',h:0xd8d8e0,a:1,m:1},{n:'Selten',c:'#5ab0ff',h:0x5ab0ff,a:2,m:1.4},{n:'Episch',c:'#c070ff',h:0xc070ff,a:3,m:1.9},{n:'Legendär',c:'#ffa030',h:0xffa030,a:4,m:2.6},{n:'Mythisch',c:'#ff3a8a',h:0xff3a8a,a:5,m:4}];
const SLOTS={stab:{n:'Waffe',g:'m',bases:['Eichenstab','Knochenstab','Kristallstab','Sternenstab'],main:'dmg'},hut:{n:'Hut/Helm',g:'m',bases:['Filzhut','Spitzhut','Sternenhut','Mondhut'],main:'hp'},
  robe:{n:'Robe/Rüstung',g:'f',bases:['Leinenrobe','Samtrobe','Runenrobe','Nachtrobe'],main:'def'},amu:{n:'Amulett',g:'n',bases:['Kupferamulett','Silberamulett','Mondsteinamulett','Sonnenamulett'],main:'mp'}};
const AFF={dmg:{n:'Schaden',p:'Glühend',f:t=>1+Math.floor(t/2),u:''},krit:{n:'Krit-Chance',p:'Funkelnd',f:t=>3+t*2,u:'%'},hp:{n:'Herzen',p:'Zäh',f:t=>1+Math.floor(t/3),u:''},mp:{n:'Mana',p:'Mondhell',f:t=>2+t,u:''},
  def:{n:'Blocken',p:'Eisern',f:t=>4+t*2,u:'%'},gold:{n:'Gold',p:'Glücklich',f:t=>8+t*4,u:'%'},regen:{n:'Manaregeneration',p:'Sprudelnd',f:t=>10+t*5,u:'%'},spd:{n:'Tempo',p:'Flink',f:t=>3+t*2,u:'%'}};
const LEG={stab:['Der Krumme Sonnenstab','Glibbs Blitzangel'],hut:['Sols Schlafmütze','Der Hut, der endlich passt'],robe:['Robe von Butterbühl','Knorz’ Zitterrobe'],amu:['Mietzes Glöckchen','Amulett des Ewigen Morgens']};
const TALENTS=[
 {school:'Feuer',c:'#ff7a3a',nodes:[
  {id:'glut',ic:'🔥',n:'Glutkern',max:3,t:1,x:50,req:[],d:r=>`+${15*r}% Zauberschaden`},
  {id:'krit',ic:'✨',n:'Funkenflug',max:3,t:2,x:24,req:['glut'],d:r=>`+${8*r}% Krit-Chance`},
  {id:'feuer',ic:'💥',n:'Feuersturm',max:2,t:2,x:76,req:['glut'],d:r=>`Feuerball: +${1.5*r} m Radius, +${r} Schaden`},
  {id:'brand',ic:'🩸',n:'Glutblut',max:2,t:3,x:24,req:['krit'],d:r=>`+${r} Grundschaden für alle Zauber`},
  {id:'inferno',ic:'☄️',n:'Inferno',max:2,t:3,x:76,req:['feuer'],d:r=>`Feuerball lädt ${20*r}% schneller`},
  {id:'zorn',ic:'☀️',n:'Sonnenzorn',max:1,t:4,x:50,req:['brand','inferno'],d:()=>`+25% Zauberschaden und +10% Krit-Chance`}]},
 {school:'Natur',c:'#5aff8a',nodes:[
  {id:'zaeh',ic:'💚',n:'Zähigkeit',max:3,t:1,x:50,req:[],d:r=>`+${r} Herz${r>1?'en':''}`},
  {id:'regen',ic:'🌙',n:'Mondtau',max:2,t:2,x:24,req:['zaeh'],d:r=>`Alle ${30-8*r} s ein Herz zurück`},
  {id:'frost',ic:'❄️',n:'Eisherz',max:2,t:2,x:76,req:['zaeh'],d:r=>`Frostring: +${3*r} m Radius, +${2*r} s Verlangsamung`},
  {id:'quell',ic:'🧪',n:'Lebensquell',max:2,t:3,x:24,req:['regen'],d:r=>`Heiltränke heilen ${r} Herz${r>1?'en':''} mehr`},
  {id:'rinde',ic:'🌳',n:'Rindenhaut',max:2,t:3,x:76,req:['frost'],d:r=>`+${6*r}% Blocken`},
  {id:'wald',ic:'🌿',n:'Ewiger Wald',max:1,t:4,x:50,req:['quell','rinde'],d:()=>`+2 Herzen, Mondtau 5 s schneller, Freunde heilen (G) doppelt so oft`}]},
 {school:'Sterne',c:'#7ad0ff',nodes:[
  {id:'mana',ic:'💧',n:'Sternenquell',max:3,t:1,x:50,req:[],d:r=>`+${4*r} Mana, +${25*r}% Manaregeneration`},
  {id:'eile',ic:'👟',n:'Kometenschritt',max:2,t:2,x:24,req:['mana'],d:r=>`+${8*r}% Lauftempo`},
  {id:'gold',ic:'🍀',n:'Glückshut',max:2,t:2,x:76,req:['mana'],d:r=>`+${15*r}% Gold und Beute`},
  {id:'schild',ic:'🛡️',n:'Schildmeister',max:2,t:3,x:24,req:['eile'],d:r=>`Sternenschild: +${r} Treffer, +${2*r} s`},
  {id:'komet',ic:'⚡',n:'Sternschnuppe',max:2,t:3,x:76,req:['gold'],d:r=>`Blitz feuert ${12*r}% schneller`},
  {id:'kosmos',ic:'🌌',n:'Kosmos',max:1,t:4,x:50,req:['schild','komet'],d:()=>`+6 Mana, alle Zauber laden 20% schneller`}]}];
const TIER_NEED=[0,0,1,4,7,10,14],TIER_Y=[0,7,23,39,55,73,91];
const spCdMul=id=>(id==='feuer'?1-.2*tal('inferno'):1)*(tal('kosmos')?.8:1);
const SPELLS=[{id:'feuer',n:'Feuerball',k:'R',mp:4,cd:1.2,lv:2,c:'#ff7a3a',d:'Explodiert und trifft alle Gegner im Umkreis.'},{id:'frost',n:'Frostring',k:'C',mp:6,cd:6,lv:4,c:'#7ad0ff',d:'Schaden um dich herum, Gegner werden langsam.'},{id:'schild',n:'Sternenschild',k:'X',mp:5,cd:15,lv:6,c:'#ffe27a',d:'Fängt die nächsten 3 Treffer ab (8 s).'}];
let RPG={inv:[],eq:{},tal:{},mp:10,bonusHp:0,cds:{},shieldHits:0,shieldT:0,regenT:0,lastLv:1,uid:1};
const tal=id=>RPG.tal[id]|0,gear=s=>Object.values(RPG.eq).reduce((a,it)=>a+((it&&it.st[s])|0),0);
const totalDmg=()=>player.dmg+gear('dmg')+tal('brand'),dmgMul=()=>(1+.15*tal('glut')+.25*tal('zorn')+(CL().mul||0))*TEMPO.dm,critCh=()=>Math.min(.75,.05+.08*tal('krit')+.1*tal('zorn')+gear('krit')/100+(CL().krit||0));
const maxMp=()=>10+4*tal('mana')+6*tal('kosmos')+gear('mp')+(CL().mp||0),speedMul=()=>(1+.08*tal('eile')+gear('spd')/100+(CL().spd||0))*(invWeight()>carryMax()?.75:1),goldMul=()=>1+.15*tal('gold')+gear('gold')/100+(CL().gold||0),blockCh=()=>Math.min(.3,(gear('def')+6*tal('rinde')+(CL().block||0))/100);
const spLv=sp=>CL().early&&CL().early[sp.id]?1:sp.lv,spMp=sp=>sp.mp-(CL().cheap&&CL().cheap[sp.id]||0);
const talPts=()=>Math.max(0,player.lv-1-Object.values(RPG.tal).reduce((a,b)=>a+b,0));
function recomputeStats(){const want=tal('zaeh')+2*tal('wald')+2*tal('eiche')+3*tal('wurzel')+gear('hp');player.maxHp+=want-RPG.bonusHp;RPG.bonusHp=want;player.hp=Math.min(player.hp,player.maxHp);RPG.mp=Math.min(RPG.mp,maxMp());updHUD();applyWeaponLook();}
const pick=a=>a[Math.random()*a.length|0];
function regionTier(x,z){return[1,2,3,4,3,4,4][domReg(x,z)]+(F.zor?1:0);}
/* Grundchancen: Gewöhnlich 70 %, Selten 22 %, Episch 6,5 %, Legendär 1,5 %. Glück und Boni verschieben nur leicht. */
function rollRar(bonus=0){const r=Math.random()+.03*tal('gold')+bonus*.4;return r>.985?3:r>.92?2:r>.7?1:0;}
function makeItem(tier,rar,slot){slot=slot||pick(Object.keys(SLOTS));if(rar===undefined)rar=rollRar();const S=SLOTS[slot],Rr=RAR[rar],st={};
  st[S.main]=Math.max(1,Math.round(AFF[S.main].f(tier)*Rr.m));const pool=Object.keys(AFF).filter(k=>k!==S.main);let best=null;
  for(let i=0;i<Rr.a-1&&pool.length;i++){const k=pool.splice(Math.random()*pool.length|0,1)[0];st[k]=Math.max(1,Math.round(AFF[k].f(tier)*R(.7,1.1)*Rr.m*.8));if(!best)best=k;}
  const base=S.bases[Math.min(3,Math.floor((tier-1)/1.2))],end={m:'er',f:'e',n:'es'}[S.g];
  const name=rar===3?pick(LEG[slot]):best?AFF[best].p+end+' '+base:base;
  return{id:RPG.uid++,slot,r:rar,name,st,lvl:tier,val:Math.round((5+tier*6)*Rr.m*(1+Rr.a*.3))};}
function statLines(it){return Object.entries(it.st).map(([k,v])=>`+${v}${AFF[k].u} ${AFF[k].n}`);}
function addItem(it){if(!invFits(it)){player.gold+=it.val;feed(`Tasche voll: ${it.name} für ${it.val} Gold verkauft`,'#ffc83d');updHUD();return;}
  RPG.inv.push(it);feed(`${RAR[it.r].n}: ${it.name}`,RAR[it.r].c);if(it.r>=2){toast(`${RAR[it.r].n}e Beute: ${it.name}`);beep(1320,.3,'triangle',.07);}markBadges();save();}
function dropItem(it,x,z){const g=new THREE.Group();g.position.set(x+R(-1.5,1.5),H(x,z)+1.2,z+R(-1.5,1.5));world.add(g);const c=RAR[it.r].h;
  P(G.oct,basic(c),g,0,0,0,.35,.5,.35);g.add(glow(c,it.r?3:1.8));if(it.r>=2)P(G.cyl,new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.3,blending:THREE.AdditiveBlending,depthWrite:false}),g,0,12,0,.25,24,.25);pickups.push({g,kind:'item',item:it});}
function rollLoot(e,c){if(!c||e.type==='static'||e.noXp)return;const t=e.lootTier||regionTier(c.x,c.z);
  if(e.type==='boss'){if(e.name==='Schleimgurgel')dropItem({id:RPG.uid++,slot:'stab',r:3,name:'Schleimgurgels Kochlöffel',st:{dmg:4,krit:10,regen:30},lvl:t,val:200},c.x,c.z);
    else dropItem({id:RPG.uid++,slot:'hut',r:3,name:'Zorgrimms Leopardenkrone',st:{hp:4,mp:8,def:10,gold:25},lvl:t,val:300},c.x,c.z);
    dropItem(makeItem(t+1,Math.max(1,rollRar(.3))),c.x,c.z);return;}
  if(e.elite){if(Math.random()<.35)dropItem(makeItem(t,rollRar(.15)),c.x,c.z);return;}
  if(Math.random()<.06*(1+.1*tal('gold')+gear('gold')/200))dropItem(makeItem(t),c.x,c.z);}
function rpgEnemy(e){const x=e.g.position.x,z=e.g.position.z,t=regionTier(x,z),S=REGSTR[domReg(x,z)]||REGSTR[0],post=F.zor?1.35:1;e.lvl=t;
  e.hp=e.max=Math.round(e.hp*S.hp*post);e.dmg=S.dm+(F.zor&&S.dm>1?1:0);if(e.speed)e.speed*=S.sp;
  e.xp=Math.round((XPT[e.type]||5)*3*S.rw*post);e.gold=Math.round((GOLDT[e.type]||2)*S.rw);
  if(Math.random()<.08){e.elite=1;e.hp=e.max=e.hp*3;e.xp*=3;e.gold*=3;e.dmg++;e.bs*=1.35;e.g.scale.setScalar(e.bs);e.r*=1.3;const gl=glow(0xffc020,3.2);gl.position.y=e.hitY||1;e.g.add(gl);}}

/* Schaden, Krit, Schadenszahlen */
const nums=[];
function dmgNum(pos,v,crit,col){if(nums.length>24){const o=nums.shift();world.remove(o.s);o.s.material.map.dispose();}
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:textTex(String(v)+(crit?'!':''),160,64,'bold 46px Georgia',col||(crit?'#ffd23a':'#ffffff')),transparent:true,depthTest:false,fog:false}));
  s.position.copy(pos).add(new THREE.Vector3(R(-.4,.4),.6,R(-.4,.4)));const k=crit?2.4:1.6;s.scale.set(k,k*.4,1);s.renderOrder=6;world.add(s);nums.push({s,t:0,k});}
function rollDmg(e,pos,mult=1){if(guardBlock(e,mult))return 0;const crit=Math.random()<critCh()||forceCrit(e);let v=Math.max(1,Math.round(totalDmg()*dmgMul()*R(.85,1.15)*(crit?2:1)*mult*hitMul(e)));dmgNum(pos||e.g.position.clone().setY(e.g.position.y+e.hitY+1),v,crit);if(crit)beep(1500,.06,'square',.04);onHit(e,v,crit);return v;}
function spellHit(e,d,pos){if(e.hp<=0)return;if(e.type==='boss'){if(e.shield){burst(pos||e.g.position.clone(),0xffd040);return;}mpBossHit(e,d);}
  dmgNum((pos||e.g.position).clone().setY(e.g.position.y+e.hitY+1),d,false,'#ff9a5a');coopDamage(e,d);}
function mitigate(n){if(RPG.shieldHits>0){RPG.shieldHits--;burst(hero.position.clone().setY(hero.position.y+1.5),0xffe27a);feed('Sternenschild fängt den Treffer','#ffe27a');beep(1200,.1,'sine',.05);return 0;}
  if(Math.random()<blockCh()){feed('Geblockt!','#d8d8e0');beep(400,.08,'square',.04);return 0;}return n;}

/* Zauber */
const fballs=[];let shieldMesh=null;
function aimDir(){const dir=new THREE.Vector3(Math.sin(player.rot),0,Math.cos(player.rot));const from=player.pos.clone();from.y+=1.8;let best=null,bd=45;
  for(const e of enemies){if(e.hp<=0||e.noAim)continue;const tp=e.g.position.clone();tp.y+=e.hitY;const v=tp.sub(from);const d=v.length();if(d<bd&&v.clone().setY(0).normalize().dot(dir)>.8){bd=d;best=v.normalize();}}return{from,dir:best||dir};}
function castSpell(id){if(state!=='play')return;const sp=SPELLS.find(s=>s.id===id);if(player.lv<spLv(sp)){toast(`${sp.n} lernst du auf Stufe ${spLv(sp)}`);return;}
  if((RPG.cds[id]||0)>time){return;}if(RPG.mp<spMp(sp)){toast('Nicht genug Mana');beep(200,.1,'square',.04);return;}RPG.mp-=spMp(sp);RPG.cds[id]=time+sp.cd*spCdMul(id);
  if(id==='feuer'){const{from,dir}=aimDir();const m=new THREE.Group();m.position.copy(from).addScaledVector(dir,1);m.add(glow(0xff6a20,3.4));P(G.sph,basic(0xffc040),m,0,0,0,.45);world.add(m);fballs.push({m,v:dir.multiplyScalar(24),life:2});beep(220,.25,'sawtooth',.06);mpShot(m.position,dir);}
  else if(id==='frost'){const rad=9+3*tal('frost');const ring=P(G.torus,new THREE.MeshBasicMaterial({color:0x9ae0ff,transparent:true,opacity:.8,depthWrite:false}),world,player.pos.x,player.pos.y+.6,player.pos.z,1,1,1);ring.rotation.x=PI/2;fx.push({s:ring,t:0,ring:rad});
    beep(1600,.3,'sine',.05);const d=Math.max(1,Math.round(totalDmg()*dmgMul()));for(const e of enemies){if(e.hp<=0||e.type==='static')continue;if(e.g.position.distanceTo(player.pos)<rad+e.r){spellHit(e,d);if(e.type!=='boss')e.slowT=4+2*tal('frost');}}}
  else{RPG.shieldHits=3+tal("schild");RPG.shieldT=8+2*tal("schild");if(!shieldMesh){shieldMesh=P(G.sph,new THREE.MeshBasicMaterial({color:0xffe27a,transparent:true,opacity:.18,blending:THREE.AdditiveBlending,depthWrite:false}),hero,0,1.5,0,2);}shieldMesh.visible=true;beep(880,.4,'triangle',.06);flash('#ffe27a',.25);}
  updHot();}
function explode(pos){const rad=4.5+1.5*tal('feuer'),d=Math.max(1,Math.round(totalDmg()*dmgMul()*(2+tal('feuer'))*.75));for(let i=0;i<4;i++)burst(pos.clone().add(new THREE.Vector3(R(-1,1),R(0,1),R(-1,1))),i%2?0xff6a20:0xffc040);
  const ring=P(G.torus,new THREE.MeshBasicMaterial({color:0xff8a3a,transparent:true,opacity:.8,depthWrite:false}),world,pos.x,pos.y,pos.z,1,1,1);ring.rotation.x=PI/2;fx.push({s:ring,t:0,ring:rad});beep(90,.4,'sawtooth',.08);
  for(const e of enemies){if(e.hp<=0||e.type==='static')continue;const c=e.g.position.clone();c.y+=e.hitY;if(c.distanceTo(pos)<rad+e.r)spellHit(e,d,c);}}

/* UI: Mana, Zauberleiste, Inventar, Talente */
function markBadges(){const n=talPts();$('talBadge').textContent=n;$('talBadge').hidden=!n;}
function updHot(){$('mpf').style.width=Math.min(100,RPG.mp/maxMp()*100)+'%';$('mpTxt').textContent=`${Math.floor(RPG.mp)}/${maxMp()} Mana`;
  for(const sp of SPELLS){const el=$('hs-'+sp.id);if(!el)continue;const lock=player.lv<spLv(sp),cd=Math.max(0,(RPG.cds[sp.id]||0)-time);el.classList.toggle('lock',lock);el.classList.toggle('nomp',!lock&&RPG.mp<spMp(sp));el.querySelector('i').textContent=spMp(sp)+' Mana';
    el.querySelector('.cd').style.height=lock?'100%':Math.min(100,cd/sp.cd*100)+'%';}}
function buildHotbar(){const hb=$('hotbar');hb.textContent='';const mk=(id,k,n,c,sub)=>{const d=document.createElement('div');d.className='hs';d.id='hs-'+id;d.style.setProperty('--c',c);d.title=n;
  const b=document.createElement('b');b.textContent=k;const s=document.createElement('span');s.textContent=n;const m=document.createElement('i');m.textContent=sub;const cd=document.createElement('div');cd.className='cd';d.append(cd,b,s,m);hb.appendChild(d);return d;};
  mk('blitz','F',({ritter:'Schwert',feuer:'Glutschuss',strolch:'Dolche',druide:'Dornen'})[player.cls]||'Blitz','#5ff3ff','frei');for(const sp of SPELLS){const d=mk(sp.id,sp.k,sp.n,sp.c,sp.mp+' Mana');d.addEventListener('pointerdown',e=>{e.stopPropagation();castSpell(sp.id);});}
  $('hs-blitz').addEventListener('pointerdown',e=>{e.stopPropagation();shoot();});}
function openMenu(id,render){if(state!=='play'&&!(state==='menu'&&!$(id).hidden))return;if(!$(id).hidden){closeMenu(id);return;}state='menu';render();$(id).hidden=false;}
function closeMenu(id){$(id).hidden=true;if(state==='menu')state='play';}
function itemCard(it,btns,cmp){const d=document.createElement('div');d.className='item';d.style.setProperty('--c',RAR[it.r].c);const h=document.createElement('b');h.textContent=it.name;
  const m=document.createElement('small');m.textContent=`${RAR[it.r].n} · ${SLOTS[it.slot].n} · Stufe ${it.lvl}`;const ul=document.createElement('ul');
  for(const[k,v]of Object.entries(it.st)){const li=document.createElement('li');li.textContent=`+${v}${AFF[k].u} ${AFF[k].n}`;if(cmp){const o=(cmp.st[k]|0);const df=v-o;if(df){const s=document.createElement('em');s.textContent=` (${df>0?'+':''}${df})`;s.className=df>0?'up':'dn';li.appendChild(s);}}ul.appendChild(li);}
  if(cmp)for(const[k,v]of Object.entries(cmp.st))if(!(k in it.st)){const li=document.createElement('li');li.className='dn';li.textContent=`−${v}${AFF[k].u} ${AFF[k].n}`;ul.appendChild(li);}
  const row=document.createElement('div');row.className='ibtn';btns.forEach(([t,f])=>{const b=document.createElement('button');b.className='btn';b.textContent=t;b.onclick=f;row.appendChild(b);});d.append(h,m,ul,row);return d;}
function renderInv(){const L=$('invL');L.textContent='';const sh=document.createElement('p');sh.className='sheet';
  sh.textContent=`${CL().n} · Stufe ${player.lv} · ${player.maxHp} Herzen · ${maxMp()} Mana · Zauberschaden ${totalDmg()} (×${dmgMul().toFixed(2)}) · Krit ${Math.round(critCh()*100)}% · Blocken ${Math.round(blockCh()*100)}% · Tempo ${Math.round(speedMul()*100)}% · Gold ${Math.round(goldMul()*100)}%`;L.appendChild(sh);
  const h1=document.createElement('h3');h1.textContent='Angelegt';L.appendChild(h1);const eqg=document.createElement('div');eqg.className='igrid';
  for(const s of Object.keys(SLOTS)){const it=RPG.eq[s];if(it)eqg.appendChild(itemCard(it,[['Ablegen',()=>{if(RPG.inv.length>=24){toast('Tasche voll');return;}RPG.inv.push(it);delete RPG.eq[s];recomputeStats();save();renderInv();}]]));
    else{const d=document.createElement('div');d.className='item empty';d.textContent=SLOTS[s].n+': leer';eqg.appendChild(d);}}L.appendChild(eqg);
  const h2=document.createElement('h3');h2.textContent=`Tasche (${RPG.inv.length}/24)`;L.appendChild(h2);const g=document.createElement('div');g.className='igrid';
  if(!RPG.inv.length){const p=document.createElement('p');p.textContent='Leer. Besiegte Gegner lassen manchmal Beute fallen, Elite-Gegner mit goldenem Leuchten immer.';L.appendChild(p);}
  [...RPG.inv].sort((a,b)=>b.r-a.r||b.lvl-a.lvl).forEach(it=>g.appendChild(itemCard(it,[['Anlegen',()=>{const old=RPG.eq[it.slot];RPG.eq[it.slot]=it;RPG.inv=RPG.inv.filter(x=>x!==it);if(old)RPG.inv.push(old);recomputeStats();beep(700,.12,'triangle');save();renderInv();}],
    [`Verkaufen (${it.val} G)`,()=>{RPG.inv=RPG.inv.filter(x=>x!==it);player.gold+=it.val;beep(1000,.1,'triangle');updHUD();save();renderInv();}]],RPG.eq[it.slot]||{st:{}})));L.appendChild(g);}
let talSel=null;
const schSpent=s=>s.nodes.reduce((a,n)=>a+tal(n.id),0);
function talState(n,s){const r=tal(n.id);if(r>=n.max)return'max';const reqOk=!n.req.length||n.req.some(q=>tal(q)>0),tierOk=schSpent(s)>=TIER_NEED[n.t];
  if(!reqOk||!tierOk)return'lock';return talPts()>0?'av':'wait';}
function renderTal(){const L=$('talL');L.textContent='';const p=document.createElement('p');p.className='sheet';p.textContent=`Freie Skillpunkte: ${talPts()} · Jede Stufe bringt einen Punkt. Tippe einen Skill an, um ihn zu sehen und zu lernen.`;L.appendChild(p);
  const wrap=document.createElement('div');wrap.className='tgrid';const NS='http://www.w3.org/2000/svg';
  for(const s of TALENTS){const col=document.createElement('div');col.className='tcol';col.style.setProperty('--c',s.c);const h=document.createElement('h3');h.textContent=`${s.school} · ${schSpent(s)} Punkte`;col.appendChild(h);
    const tr=document.createElement('div');tr.className='ttree';const svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','0 0 100 100');svg.setAttribute('preserveAspectRatio','none');
    for(const n of s.nodes)for(const q of n.req){const pn=s.nodes.find(o=>o.id===q);const l=document.createElementNS(NS,'line');l.setAttribute('x1',pn.x);l.setAttribute('y1',TIER_Y[pn.t]);l.setAttribute('x2',n.x);l.setAttribute('y2',TIER_Y[n.t]);
      l.setAttribute('class',tal(q)>0?'on':'');svg.appendChild(l);}tr.appendChild(svg);
    for(const n of s.nodes){const st=talState(n,s),r=tal(n.id);const b=document.createElement('button');b.type='button';b.className='tn '+(r?'on ':'')+st+(talSel===n.id?' sel':'');b.style.left=n.x+'%';b.style.top=TIER_Y[n.t]+'%';b.title=n.n;
      const ic=document.createElement('span');ic.textContent=n.ic;const rk=document.createElement('i');rk.className='rk';rk.textContent=`${r}/${n.max}`;const nm=document.createElement('em');nm.className='nm';nm.textContent=n.n;b.append(ic,rk,nm);
      b.onclick=()=>{talSel=n.id;renderTal();};tr.appendChild(b);}
    col.appendChild(tr);wrap.appendChild(col);}
  L.appendChild(wrap);
  const info=document.createElement('div');info.className='tinfo';let sel=null,ss=null;for(const s of TALENTS)for(const n of s.nodes)if(n.id===talSel){sel=n;ss=s;}
  if(!sel){info.textContent='Wähle oben einen Skill aus. Eine Ebene tiefer braucht den Skill darüber. Ebene 3 braucht 4 Punkte im selben Zweig, Ebene 4 sieben, Ebene 5 zehn, Ebene 6 vierzehn, Ebene 7 achtzehn und die neue Spitze 24.';}
  else{const r=tal(sel.id),st=talState(sel,ss);info.style.setProperty('--c',ss.c);const h=document.createElement('b');h.textContent=`${sel.ic} ${sel.n} · Rang ${r}/${sel.max}`;info.appendChild(h);
    const cur=document.createElement('p');cur.textContent=r?`Jetzt: ${sel.d(r)}`:`Rang 1: ${sel.d(1)}`;info.appendChild(cur);
    if(r&&r<sel.max){const nx=document.createElement('p');nx.textContent=`Nächster Rang: ${sel.d(r+1)}`;info.appendChild(nx);}
    const why=document.createElement('p');why.className='why';
    if(st==='lock'){const need=[];if(sel.req.length&&!sel.req.some(q=>tal(q)>0))need.push('erst '+sel.req.map(q=>ss.nodes.find(o=>o.id===q).n).join(' oder ')+' lernen');if(schSpent(ss)<TIER_NEED[sel.t])need.push(`${TIER_NEED[sel.t]} Punkte in ${ss.school} (du hast ${schSpent(ss)})`);why.textContent='Gesperrt: '+need.join(', ');}
    else if(st==='wait')why.textContent='Keine freien Skillpunkte. Steig eine Stufe auf.';else if(st==='max')why.textContent='Voll ausgebaut.';info.appendChild(why);
    const lb=document.createElement('button');lb.className='btn';lb.textContent='Lernen (1 Punkt)';lb.disabled=st!=='av';lb.onclick=()=>{RPG.tal[sel.id]=r+1;recomputeStats();beep(990,.15,'triangle');burst(hero.position.clone().setY(hero.position.y+2),new THREE.Color(ss.c).getHex());markBadges();save();renderTal();};info.appendChild(lb);}
  L.appendChild(info);
  const rs=document.createElement('button');rs.className='btn';rs.textContent='Skills zurücksetzen (50 Gold)';rs.disabled=player.gold<50||!Object.keys(RPG.tal).length;rs.onclick=()=>{player.gold-=50;RPG.tal={};recomputeStats();markBadges();save();renderTal();};L.appendChild(rs);
  const cb=document.createElement('button');cb.className='btn';cb.style.marginLeft='8px';cb.textContent=`Klasse wechseln (O)`+(clsFree()?' · kostenlos!':'');cb.onclick=()=>{closeMenu('talP');openMenu('clsP',renderCls);};L.appendChild(cb);}
$('invBtn').onclick=()=>openMenu('invP',renderInv);$('talBtn').onclick=()=>openMenu('talP',renderTal);$('invX').onclick=()=>closeMenu('invP');$('talX').onclick=()=>closeMenu('talP');
addEventListener('keydown',e=>{if(e.repeat)return;if(e.code==='Escape'){for(const id of['invP','talP'])if(!$(id).hidden)closeMenu(id);return;}
  if(e.code==='KeyI'&&(state==='play'||!$('invP').hidden))openMenu('invP',renderInv);else if(e.code==='KeyK'&&(state==='play'||!$('talP').hidden))openMenu('talP',renderTal);
  else if(state==='play'){if(e.code==='KeyR')castSpell('feuer');else if(e.code==='KeyC')castSpell('frost');else if(e.code==='KeyX')castSpell('schild');}});
if(touchMode){$('bFire').addEventListener('pointerdown',e=>{e.stopPropagation();castSpell('feuer');});$('bFrost').addEventListener('pointerdown',e=>{e.stopPropagation();castSpell('frost');});$('bShield').addEventListener('pointerdown',e=>{e.stopPropagation();castSpell('schild');});}

/* Takt, Speichern */
let hotT=0;
function rpgTick(dt){if(state==='title')return;RPG.mp=Math.min(maxMp(),RPG.mp+dt*.8*(1+.25*tal('mana'))*(1+gear('regen')/100+(CL().regen||0)));
  const rp=Math.min(tal('regen')?30-8*tal('regen'):1e9,CL().regen0||1e9)-(tal('wald')?5:0);
  if(rp<1e9&&state==='play'){RPG.regenT+=dt;if(RPG.regenT>rp){RPG.regenT=0;if(player.hp<player.maxHp){player.hp++;feed((tal('regen')?'Mondtau':'Moosheilung')+': +1 Herz','#5aff8a');updHUD();}}}
  if(RPG.shieldT>0){RPG.shieldT-=dt;if(RPG.shieldT<=0||RPG.shieldHits<=0){RPG.shieldT=0;RPG.shieldHits=0;if(shieldMesh)shieldMesh.visible=false;}else if(shieldMesh)shieldMesh.rotation.y+=dt;}
  for(const e of enemies){if(e.slowT>0){if(!e.spd0&&e.speed){e.spd0=e.speed;e.speed*=.4;}e.slowT-=dt;if(e.slowT<=0&&e.spd0){e.speed=e.spd0;e.spd0=0;}}}
  for(let i=fballs.length-1;i>=0;i--){const b=fballs[i];b.m.position.addScaledVector(b.v,dt);b.life-=dt;const p=b.m.position;let boom=b.life<=0;const gy=H(p.x,p.z);if(isFinite(gy)&&p.y<gy+.2)boom=true;
    if(!boom)for(const e of enemies){if(e.hp<=0||e.noAim)continue;const c=e.g.position;if(Math.hypot(c.x-p.x,c.y+e.hitY-p.y,c.z-p.z)<e.r+.8){boom=true;break;}}if(boom){explode(p.clone());world.remove(b.m);fballs.splice(i,1);}}
  for(let i=nums.length-1;i>=0;i--){const n=nums[i];n.t+=dt;n.s.position.y+=dt*1.6;n.s.material.opacity=Math.max(0,1-n.t/1.1);if(n.t>1.1){world.remove(n.s);n.s.material.map.dispose();nums.splice(i,1);}}
  for(const f of fx)if(f.ring){const k=Math.min(f.ring,1+f.t*f.ring*4);f.s.scale.set(k,k,1);f.s.material.opacity=Math.max(0,.8-f.t*2.2);}
  if(player.lv!==RPG.lastLv){if(player.lv>RPG.lastLv){const sp=SPELLS.find(s=>spLv(s)===player.lv);if(sp)setTimeout(()=>toast(`Neuer Zauber: ${sp.n} (${sp.k})`),1600);feed('Skillpunkt erhalten (K)','#c89aff');if(player.lv%10===0)setTimeout(()=>{toast('Kostenloser Klassenwechsel freigeschaltet! Taste O');feed('Klassenwechsel frei (O)','#ffd23a');},3400);}RPG.lastLv=player.lv;markBadges();}
  hotT-=dt;if(hotT<0){hotT=.1;updHot();}}
function rpgSave(){return{inv:RPG.inv,eq:RPG.eq,tal:RPG.tal,mp:Math.floor(RPG.mp),bonusHp:RPG.bonusHp,uid:RPG.uid};}
function rpgLoad(d){if(d&&Array.isArray(d.inv)){RPG.inv=d.inv;RPG.eq=d.eq||{};RPG.tal=d.tal||{};RPG.mp=d.mp|0;RPG.bonusHp=d.bonusHp|0;RPG.uid=d.uid||100;}
  else{RPG.inv=[];RPG.tal={};RPG.bonusHp=0;RPG.uid=1;RPG.eq={hut:{id:RPG.uid++,slot:'hut',r:0,name:'Viel zu großer Hut',st:{hp:1},lvl:1,val:3},stab:{id:RPG.uid++,slot:'stab',r:0,name:'Lehrlingsstab',st:{krit:2},lvl:1,val:2}};RPG.mp=10;}
  RPG.cds={};RPG.shieldHits=0;RPG.shieldT=0;RPG.lastLv=player.lv;recomputeStats();markBadges();updHot();}
buildHotbar();

