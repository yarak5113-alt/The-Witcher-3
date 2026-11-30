/* Der Fluch der Sonnenfratze — 64-eroberung.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Eroberungen: kleine Akte zwischen den großen =====
   Ablauf jeder Eroberung (F.cq[id]): 0 besetzt · 1 Auftrag angenommen · 2 alle Lager geräumt, Anführer erscheint · 3 Anführer besiegt, Fahne aufstellen
   · (Halten läuft nur im Speicher) · 5 erobert. Geräumte Lager stehen in F.cqC[id] (Bitmaske).
   Beim Halten kommen drei Angriffswellen; wer den Ort verlässt, muss die Fahne neu aufstellen. Danach gehört der Ort dir: Fahne, Händler, Wache, Schnellreise.
   Erste Eroberung: die Räuberschanze westlich von Butterbühl (ab Stufe 8). Erst danach erzählt Sol von seinem Traum (Kapitel 2).
   Außerdem: Spielstände, in denen die Kürbis-Quest und der Pakt von Aschwend denselben Wert F.pk benutzt haben, werden repariert (Kürbisse jetzt F.kb). */
{const _ff=freshFlags;freshFlags=function(){return Object.assign(_ff(),{cq:{},cqC:{}});};F=freshFlags();}
/* ---------- Spielstand-Reparatur: Kürbisse ≠ Pakt ---------- */
{const _rl=rpgLoad;rpgLoad=function(...a){try{if(F&&!F.kbMig){F.kbMig=1;const p=F.pk|0,got=(F.pkGot||[]).length;
    if(p>0&&((F.c3|0)<5||(p<=2&&got>0&&!F.agIn))){F.kb=Math.min(2,p);F.pk=0;}}F.cq=F.cq||{};F.cqC=F.cqC||{};}catch(e){console.error(e);}return _rl.apply(this,a);};}
/* ---------- Grundgerüst ---------- */
const CQ={defs:[],run:null,objs:[],bossE:null,said:{}};
const cqS=id=>(F.cq&&F.cq[id])|0;
function cqSet(id,v){F.cq[id]=v;save();updHUD();}
function cqDef(d){d.shr=SHRINES.length;SHRINES.push(['Schrein '+(d.shN||d.n),d.x+(d.sh?d.sh[0]:0),d.z+(d.sh?d.sh[1]:-(d.r+16))]);d.poi=[d.n+(d.lv?` (ab Stufe ${d.lv})`:''),d.x,d.z,'danger'];MAP_POI.push(d.poi);CQ.defs.push(d);return d;}
function cqGY(x,z){const h=H(x,z);return isFinite(h)?h:0;}
function cqAdd(o){world.add(o);CQ.objs.push(o);return o;}
/* frühe Entdeckung des Schnellreisepunkts verhindern */
/* v4.5.1: Eroberungsschreine lassen sich wie alle anderen sofort beim Hingehen entdecken. Vorher erst nach der Eroberung, das wirkte wie ein kaputter Schrein. */
function cqEnemy(d,kind,x,z,o){const e=d.mk(kind,x,z);if(!e)return null;rpgEnemy(e);Object.assign(e,{noRespawn:1,cq:d.id,aggroT:0},o||{});return e;}
function cqSpawnCamps(d){if(cqS(d.id)>=2)return;const m=F.cqC[d.id]|0;d.campE=[];
  d.camps.forEach((c,i)=>{if(m&(1<<i))return;const L=[];for(const[k,ox,oz]of c.e)L.push(cqEnemy(d,k,d.x+c.x+ox,d.z+c.z+oz));d.campE[i]=L.filter(Boolean);});}
function cqCampTick(d){if(cqS(d.id)>=2||!d.campE)return;let m=F.cqC[d.id]|0;
  d.campE.forEach((L,i)=>{if(!L||(m&(1<<i)))return;if(L.every(e=>e.hp<=0)){m|=1<<i;F.cqC[d.id]=m;const n=d.camps.filter((_,j)=>m&(1<<j)).length;
    toast(`${d.camps[i].n} geräumt (${n}/${d.camps.length})`);sfx('levelup');if(cqS(d.id)<1)F.cq[d.id]=1;
    if(n>=d.camps.length){cqSet(d.id,2);cqBoss(d);if(typeof questBanner==='function')questBanner('Eroberung',d.bossN+' zeigt sich!');}else save();}});}
function cqBoss(d){if(CQ.bossE&&CQ.bossE.hp>0&&CQ.bossE.cq===d.id)return;const[bx,bz]=d.bossAt;const e=cqEnemy(d,'boss',d.x+bx,d.z+bz,{name:d.bossN,elite:1});if(!e)return;
  e.hp=e.max=Math.round(e.max*d.bossHp);e.xp=Math.round(e.xp*6);e.gold=(e.gold||10)*6;e.dmg=(e.dmg||1)+1;e.bs*=1.25;e.g.scale.setScalar(e.bs);e.r*=1.25;e.hitY*=1.25;
  const gl=glow(d.col,4);gl.position.y=(e.hitY||2)+1;e.g.add(gl);e.onDie=()=>{cqSet(d.id,3);toast(`${d.bossN} ist besiegt! Stell am Turm deine Fahne auf und halte die Stellung.`);
    if(typeof agBanner==='function')agBanner('ANFÜHRER BESIEGT','Stell deine Fahne auf','#ffd040',3);};CQ.bossE=e;}
/* ---------- Halten ---------- */
function cqBar(on,txt,k){let b=$('cqBar');if(!b){b=document.createElement('div');b.id='cqBar';b.style.cssText='position:fixed;left:50%;top:86px;transform:translateX(-50%);z-index:40;pointer-events:none;font:600 15px Georgia,serif;color:#fff2c0;text-align:center;text-shadow:0 2px 4px #000';
    b.innerHTML='<div id="cqT"></div><div style="width:320px;height:10px;margin-top:4px;background:rgba(0,0,0,.5);border:1px solid #c8a040;border-radius:6px;overflow:hidden"><div id="cqK" style="height:100%;width:0;background:linear-gradient(90deg,#3a8aff,#9ad8ff)"></div></div>';document.body.appendChild(b);}
  b.hidden=!on;if(on){$('cqT').textContent=txt;$('cqK').style.width=Math.round(k*100)+'%';}}
function cqPlant(d){if(cqS(d.id)!==3||CQ.run)return;if(player.lv<d.lv){toast(`Ab Stufe ${d.lv}`);return;}
  CQ.run={d,t:0,w:0,L:[]};d.flagUp(true,'cq');sfx('gate');CB.shake=Math.max(CB.shake,.4);if(typeof agBanner==='function')agBanner('HALTE DIE STELLUNG',d.n,'#9ad8ff',2.6);
  toast('Die Fahne steht! Gleich greifen sie an. Bleib in der Nähe des Turms.');}
/* v4.5.2: Angreifer erscheinen 16–28 m um die Fahne an Land, nicht mehr am Rand des ganzen Gebiets (in der Dösbucht waren das über 100 m, teils im Wasser) */
function cqNear(d){const fx=d.x+d.fl[0],fz=d.z+d.fl[1];let x=fx+20,z=fz;for(let t=0;t<16;t++){const a=R(0,TAU),rr=R(16,28),px=fx+Math.sin(a)*rr,pz=fz+Math.cos(a)*rr;
  if(isFinite(H(px,pz))&&!isWater(px,pz)&&!(typeof hsBlocked==='function'&&hsBlocked(px,pz,1))){x=px;z=pz;break;}}return[x,z];}
function cqHoldTick(dt){const R_=CQ.run;if(!R_)return;const d=R_.d,pp=player.pos;R_.t+=dt;const dist=Math.hypot(pp.x-d.x,pp.z-d.z);
  if(dist>d.r+12||state==='dead'){for(const e of R_.L)if(e.hp>0){e.hp=0;world.remove(e.g);}CQ.run=null;cqBar(false);d.flagUp(false);toast('Du hast die Stellung verlassen. Stell die Fahne erneut auf.');return;}
  const W=d.waves;if(R_.w<W.length&&R_.t>=W[R_.w].at){const w=W[R_.w];R_.w++;for(const[k,n]of w.e)for(let i=0;i<n;i++){const[sx,sz]=cqNear(d);
      const e=cqEnemy(d,k,sx,sz,{aggro:1,aggroT:1e9});if(e)R_.L.push(e);}
    toast(`Welle ${R_.w} von ${W.length}!`);sfx('roar');}
  const alive=R_.L.filter(e=>e.hp>0).length,left=Math.max(0,d.hold-R_.t);
  cqBar(true,left>0?`${d.n} halten: ${Math.ceil(left)} s · Angreifer: ${alive}`:`Besiege die letzten Angreifer: ${alive}`,Math.min(1,R_.t/d.hold));
  if(left<=0&&R_.w>=W.length&&!alive){CQ.run=null;cqBar(false);cqWin(d);}}
function cqWin(d){cqSet(d.id,5);if(F.shr&&!F.shr.includes(d.shr))F.shr.push(d.shr);d.poi[3]='town';d.poi[0]=d.n+' (erobert)';
  grant(Math.round(xpNeed(player.lv)*.9),d.gold,`Eroberung abgeschlossen: ${d.n}`);if(typeof agBanner==='function')agBanner('EROBERT',d.n,'#9ad8ff',3.5);
  flash('#9ad8ff',.4);sfx('levelup');cqBuild(d);if(d.won)setTimeout(()=>d.won(),2500);}
/* ---------- Welt ---------- */
function cqBuild(d){d.flagUp=d.flagUp||(()=>{});if(d.g&&d.g.parent)world.remove(d.g);const g=new THREE.Group();g.position.set(d.x,0,d.z);d.g=g;world.add(g);d.build(g,d);
  if(d.npcs)for(const n of d.npcs)if(npcs[n])delete npcs[n];d.npcs=[];if(cqS(d.id)>=5&&d.friends)d.friends(d);
  inter.push({x:d.x+d.fl[0],z:d.z+d.fl[1],r:4,label:'Fahne aufstellen',once:()=>cqS(d.id)!==3||!!CQ.run,fn:()=>cqPlant(d)});
  d.poi[3]=cqS(d.id)>=5?'town':'danger';d.poi[0]=d.n+(cqS(d.id)>=5?' (erobert)':d.lv?` (ab Stufe ${d.lv})`:'');
  cqSpawnCamps(d);if(cqS(d.id)===2)cqBoss(d);}
{const _sr=storyReserve;storyReserve=function(...a){const r=_sr.apply(this,a);for(const d of CQ.defs)reserve(d.x,d.z,d.res||50);return r;};}
{const _ba=buildAll;buildAll=function(...a){CQ.run=null;cqBar(false);CQ.bossE=null;const r=_ba(...a);for(const d of CQ.defs){try{cqBuild(d);}catch(e){console.error(e);}}return r;};}
ANIM.eroberung=dt=>{if(state!=='play')return;for(const d of CQ.defs){cqCampTick(d);if(d.tick)d.tick(d,dt);}cqHoldTick(dt);
  const b=CQ.bossE;if(b&&b.hp>0){const dd=Math.hypot(player.pos.x-b.g.position.x,player.pos.z-b.g.position.z);if(dd<45&&activeBoss!==b&&!activeBoss)showBoss(b);else if(dd>70&&activeBoss===b){activeBoss=null;$('boss').hidden=true;}}};
/* Quests, Ziele, Ausrufezeichen */
function cqObj(d){const s=cqS(d.id),m=F.cqC[d.id]|0,n=d.camps.filter((_,j)=>m&(1<<j)).length;
  if(player.lv<d.lv&&s<1)return`Werde stark genug (Stufe ${player.lv}/${d.lv}) und sprich dann mit ${d.giverN}.`;
  return s<1?`Sprich mit ${d.giverN}.`:s===1?`Räume die Lager rund um ${d.n} (${n}/${d.camps.length}): ${d.camps.map((c,j)=>c.n+(m&(1<<j)?' ✓':'')).join(' · ')}.`:
    s===2?`Besiege ${d.bossN}.`:s===3?`Stell am Turm deine Fahne auf (E) und halte die Stellung gegen drei Angriffswellen.`:'Erobert.';}
{const _ql=questList;questList=function(){const q=_ql();for(const d of CQ.defs)if(d.open()&&cqS(d.id)<5)q.splice(1,0,{t:d.n,tag:'Eroberung · '+d.tag,done:false,d:cqObj(d)});return q;};}
{const _qt=questTargets;questTargets=function(){const tq=trackedQ();const d=tq&&CQ.defs.find(x=>x.n===tq.t);if(d){const s=cqS(d.id),m=F.cqC[d.id]|0;
    if(s<1&&npcs[d.giver])return[[npcs[d.giver].g.position.x,npcs[d.giver].g.position.z]];
    if(s<=1){const c=d.camps.map((c,j)=>[c,j]).filter(([c,j])=>!(m&(1<<j))).map(([c])=>[d.x+c.x,d.z+c.z]);if(c.length)return c;}
    if(s===2&&CQ.bossE&&CQ.bossE.hp>0)return[[CQ.bossE.g.position.x,CQ.bossE.g.position.z]];return[[d.x+d.fl[0],d.z+d.fl[1]]];}return _qt();};}
{const _mf=markFor;markFor=function(id){for(const d of CQ.defs)if(id===d.giver&&d.open()&&cqS(d.id)<1&&player.lv>=d.lv)return'!';return _mf(id);};}

/* ===================== 1) DIE RÄUBERSCHANZE (westlich von Butterbühl) ===================== */
const RS=cqDef({id:'schanze',n:'Die Räuberschanze',tag:'Westlich von Butterbühl',x:-560,z:240,r:42,res:58,lv:8,gold:600,col:0xff5a3a,hold:55,shN:'an der Räuberschanze',sh:[0,-58],
  giver:'hella',giverN:'Wachtmeisterin Hella am Westweg',bossN:'Hauptmann Rostzahn',bossHp:9,bossAt:[0,-8],fl:[0,6],
  open:()=>!!F.end,
  camps:[{n:'Das Zeltlager',x:-30,z:-18,e:[['r',0,0],['r',3,2],['r',-3,3]]},{n:'Die Pferdekoppel',x:30,z:-16,e:[['r',0,0],['r',2,-3],['rc',-2,2]]},{n:'Das Flusstor',x:4,z:34,e:[['r',0,0],['r',-3,-2],['r',3,-1],['rc',0,4]]}],
  waves:[{at:3,e:[['r',4]]},{at:20,e:[['r',4],['rc',1]]},{at:38,e:[['r',5],['rc',2]]}],
  mk:(k,x,z)=>knightE(x,z,k!=='r'),
  build:(g,d)=>{const done=cqS(d.id)>=5,wd=M('rsWood',()=>lam({color:0x7a5230})),wd2=M('rsWoodD',()=>lam({color:0x4a3020})),gy=(x,z)=>cqGY(d.x+x,d.z+z);
    const at=(o,x,z,dy)=>{o.position.set(x,gy(x,z)+(dy||0),z);g.add(o);return o;};
    /* Wachturm */
    const tw=new THREE.Group();at(tw,0,0);for(const[x,z]of[[-2.6,-2.6],[2.6,-2.6],[-2.6,2.6],[2.6,2.6]])P(G.cyl,wd2,tw,x,5,z,.35,10,.35);
    P(G.box,wd,tw,0,9.6,0,6.6,.5,6.6);for(const[x,z,w,dd]of[[0,3.2,6.6,.25],[0,-3.2,6.6,.25],[3.2,0,.25,6.6],[-3.2,0,.25,6.6]])P(G.box,wd,tw,x,10.5,z,w,1.2,dd);
    const roof=P(G.cone4,M('rsRoof',()=>lam({color:0x6a3a2a})),tw,0,13,0,5.6,3.2,5.6);roof.rotation.y=PI/4;for(let k=0;k<9;k++)P(G.box,wd,tw,0,1+k*1,3,1.6,.15,.2);
    for(const[x,z]of[[-2.6,-2.6],[2.6,-2.6],[-2.6,2.6],[2.6,2.6]])P(G.box,wd,tw,x/2,5,z,(x?2.6:.2),.2,.2);
    props.push({x:d.x,z:d.z,r:4.2});
    /* Fahnenmast am Turm */
    const fp=new THREE.Group();at(fp,d.fl[0],d.fl[1]);P(G.cyl,wd2,fp,0,4,0,.15,8,.15);const cloth=P(G.box,M(done?'rsFlagB':'rsFlagR',()=>lam({color:done?0x3a7aff:0xb02a1a,emissive:done?0x0a1a4a:0x3a0800})),fp,1.3,7,0,2.6,1.6,.06);
    d.flag={cloth};d.flagUp=(on)=>{cloth.material=M(on?'rsFlagB':'rsFlagR',()=>lam({color:on?0x3a7aff:0xb02a1a,emissive:on?0x0a1a4a:0x3a0800}));};
    /* Palisade mit zwei Toren */
    for(let i=0;i<84;i++){const a=i/84*TAU;if(Math.abs(Math.sin(a))>.97)continue;const x=Math.sin(a)*d.r,z=Math.cos(a)*d.r*.92,h=R(3,4.2);
      const p=P(G.cyl,wd2,g,x,gy(x,z)+h/2,z,.42,h,.42);const t=P(G.cone,wd2,g,x,gy(x,z)+h+.4,z,.42,.8,.42);}
    /* Lager */
    for(const c of d.camps){for(let k=0;k<3;k++){const a=k/3*TAU+.4,x=c.x+Math.sin(a)*6,z=c.z+Math.cos(a)*6;const t=P(G.cone4,M(done?'rsTentB':'rsTent',()=>lam({color:done?0x5a7ab0:0x8a6a4a})),g,x,gy(x,z)+1.5,z,2.4,3,2.4);t.rotation.y=a;}
      const fx=c.x,fz=c.z+1;for(let k=0;k<6;k++){const a=k/6*TAU;P(G.box,wd2,g,fx+Math.sin(a)*.8,gy(fx,fz)+.2,fz+Math.cos(a)*.8,.9,.25,.25).rotation.y=a;}
      const fire=glow(0xff8a30,3);fire.position.set(fx,gy(fx,fz)+.9,fz);g.add(fire);flick.push(fire);
      for(let k=0;k<3;k++){const x=c.x+R(-5,5),z=c.z+R(-5,5);P(G.box,wd,g,x,gy(x,z)+.5,z,1,1,1);}}},
  friends:(d)=>{const v=namedVillager(d.x+5,d.z+8,30,1.15,v=>{P(G.box,M('rsHelm',()=>lam({color:0xb0b8c8})),v,0,2.25,0,.6,.35,.6);});npc('rs_wache','Wache Bertold',v,()=>dialog(say('Wache Bertold',
      'Seit die Fahne von Butterbühl hier weht, zahlt keiner mehr Wegzoll. Die Händler singen sogar wieder. Schief, aber sie singen.')));d.npcs.push('rs_wache');
    const m=namedVillager(d.x-6,d.z+9,60,1.15);npc('rs_haendler','Händlerin Mette',m,()=>rsShop());d.npcs.push('rs_haendler');},
  won:()=>dialog([['Wachtmeisterin Hella','(kommt den Hügel herauf, außer Atem) Die Fahne von Butterbühl auf der Schanze! Rostzahn wird sich das hinter seinen rostigen Zahn schreiben.'],
    ['Wachtmeisterin Hella','Bertold bleibt als Wache hier, und Mette bringt ihren Karren. Ab jetzt kommst du über die Schanze schnell hin und her.'],
    [N.fen,'Und jetzt erst mal ein Tee.'],['Wachtmeisterin Hella','Sol Glutbart hat übrigens nach dir gefragt. Er sah aus, als hätte er schlecht geträumt.']])});
function rsShop(){agShopUI('Mettes Wanderkarren','Weitergehen',()=>[
  {n:'Heiltrank',d:'Ein Trank mehr im Gürtel.',p:'60 Gold',ok:()=>player.gold>=60,buy:()=>{player.gold-=60;player.pots++;}},
  {n:'Reiseklinge',c:RAR[1].c,d:'Seltene Waffe für unterwegs.',p:'450 Gold',ok:()=>player.gold>=450,buy:()=>{player.gold-=450;addItem(makeItem(Math.max(2,Math.min(12,Math.round(player.lv/3))),1,'stab'));}},
  {n:'Wegelagerer-Mantel',c:RAR[1].c,d:'Seltene Rüstung.',p:'450 Gold',ok:()=>player.gold>=450,buy:()=>{player.gold-=450;addItem(makeItem(Math.max(2,Math.min(12,Math.round(player.lv/3))),1,'robe'));}}]);}
/* Auftraggeberin am Westweg */
{const _ba=buildAll;buildAll=function(...a){const r=_ba(...a);try{const x=-392,z=-70;const v=namedVillager(x,z,0,1.2,v=>{P(G.box,M('rsHelm',()=>lam({color:0xb0b8c8})),v,0,2.3,0,.62,.36,.62);const s=glow(0xffd040,.6);s.position.y=3;v.add(s);});
  npc('hella','Wachtmeisterin Hella',v,()=>talkHella());}catch(e){console.error(e);}return r;};}
function talkHella(){const n='Wachtmeisterin Hella',s=cqS('schanze');
  if(!F.end){dialog(say(n,'Westweg, alles ruhig. Fast. Halt die Augen offen, Lehrling.'));return;}
  if(s>=5){dialog(say(n,'Die Schanze gehört Butterbühl. Und das verdanken wir dir. Ich lasse dir ein Denkmal bauen. Ein kleines. Aus Holz.'));return;}
  if(s<1){if(player.lv<RS.lv){dialog([[n,'Räuber haben den alten Wachturm am Fluss besetzt und kassieren Wegzoll. Gegen die bist du noch zu grün.'],[n,`Komm mit Stufe ${RS.lv} wieder.`]]);return;}
    dialog([[n,'Fennick! Gut, dass du kommst. Die Sonne ist gerettet, aber die Wege sind es nicht.'],[n,'Hauptmann Rostzahn, Grimmbarts jüngerer Bruder, hat mit seiner Bande den alten Wachturm am Fluss besetzt. Die Räuberschanze nennen sie ihn jetzt.'],
      [n,'Drei Lager hat er drumherum: Zelte, Koppel, Flusstor. Räum sie, dann kommt Rostzahn selbst raus. Und wenn er liegt, stell unsere Fahne auf den Turm.'],
      [n,'Seine Leute werden versuchen, sie wieder runterzuholen. Halt die Stellung, dann gehört die Schanze Butterbühl.'],[N.fen,'Ein Turm, drei Lager, eine Fahne. Klingt nach einem Nachmittag.']],
      ()=>{cqSet('schanze',1);if(typeof questBanner==='function')questBanner('Eroberung','Die Räuberschanze');toast('Neue Eroberung: Die Räuberschanze (westlich von Butterbühl)');});return;}
  dialog(say(n,cqObj(RS)));}
/* Kapitel 2 beginnt erst nach der Schanze */
{const _ts=talkSol;talkSol=function(){if(F.end&&!(F.c2|0)&&cqS('schanze')<5){dialog([[N.sol,'Guten Morgen, kleiner Zauberer! Ich hatte einen seltsamen Traum. Aber der kann warten.'],
    [N.sol,'Wachtmeisterin Hella am Westweg sucht dich. Räuber machen die Straßen unsicher. Erst die Wege, dann die Träume.']]);return;}_ts();};}
{const _mf=markFor;markFor=function(id){if(id==='sol'&&F.end&&!(F.c2|0)&&cqS('schanze')<5)return'';return _mf(id);};}
