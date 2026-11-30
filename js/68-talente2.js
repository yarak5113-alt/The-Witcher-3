/* Der Fluch der Sonnenfratze — 68-talente2.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Skillbaum bis Stufe 79 =====
   Der Baum hatte 57 Punkte und war mit etwa Stufe 50 voll. Die Akte gehen jetzt bis Stufe 70 und darüber.
   Jede Schule bekommt Ebene 7 (ab 18 Punkten im Zweig, zwei Talente zu je 3 Rängen) und Ebene 8 (ab 24 Punkten, eine neue Spitze).
   Das sind 21 Punkte mehr, insgesamt 78: voll wird der Baum erst mit Stufe 79. */
TIER_NEED.push(18,24);TIER_Y.length=0;TIER_Y.push(0,5,17,29,41,53,65,79,93);
{const s=document.createElement('style');s.textContent='.ttree{height:640px}';document.head.appendChild(s);}
TALENTS[0].nodes.push(
  {id:'lohe',ic:'😤',n:'Lodernde Wut',max:3,t:7,x:24,req:['phoenix'],d:r=>`Unter halben Herzen +${10*r}% Schaden`},
  {id:'funken',ic:'🎆',n:'Funkenregen',max:3,t:7,x:76,req:['phoenix'],d:r=>`${5*r}% Chance je Treffer auf eine Explosion, die alle Gegner in der Nähe trifft`},
  {id:'sonnengott',ic:'🌞',n:'Sonnengott',max:1,t:8,x:50,req:['lohe','funken'],d:()=>`+20% Schaden, gegen Bosse noch einmal +10%`});
TALENTS[1].nodes.push(
  {id:'wurzel',ic:'🌱',n:'Tiefe Wurzeln',max:3,t:7,x:24,req:['urwald'],d:r=>`+${3*r} Herzen`},
  {id:'moos',ic:'🍄',n:'Mooskissen',max:3,t:7,x:76,req:['urwald'],d:r=>`Du nimmst ${5*r}% weniger Schaden`},
  {id:'weltbaum',ic:'🌳',n:'Weltenbaum',max:1,t:8,x:50,req:['wurzel','moos'],d:()=>`Alle 15 s heilst du 2 Herzen, auch im Kampf`});
TALENTS[2].nodes.push(
  {id:'staub',ic:'✨',n:'Sternenstaub',max:3,t:7,x:24,req:['sturm'],d:r=>`+${6*r}% Erfahrung`},
  {id:'schleier',ic:'🌫️',n:'Sternenschleier',max:3,t:7,x:76,req:['sturm'],d:r=>`${4*r}% Chance, einem Treffer ganz auszuweichen`},
  {id:'nova',ic:'💫',n:'Supernova',max:1,t:8,x:50,req:['staub','schleier'],d:()=>`Höchstens alle 20 s: Ein Treffer löst eine Sternenexplosion aus, die alle Gegner im Umkreis von 9 m hart trifft`});
/* Schaden */
{const _hm=hitMul;hitMul=function(e){let m=_hm(e);if(tal('lohe')&&player.hp<player.maxHp/2)m*=1+.1*tal('lohe');
  if(tal('sonnengott'))m*=1.2*((e.elite||e===activeBoss||e.type==='boss')?1.1:1);return m;};}
/* Abwehr */
{const _mi=mitigate;mitigate=function(n){if(n>0&&tal('schleier')&&Math.random()<.04*tal('schleier')){feed('Ausgewichen!','#7ad0ff');burst(hero.position.clone().setY(hero.position.y+1.5),0x7ad0ff);return 0;}
  let v=_mi(n);if(v>0&&tal('moos'))v*=1-.05*tal('moos');return v;};}
/* Funkenregen und Supernova */
let T2={nova:-1e9,guard:false,heal:0};
{const _oh=onHit;onHit=function(e,v,crit){const r=_oh.apply(this,arguments);if(T2.guard||!e||e.type==='static')return r;const p=e.g.position;
  const blast=(rad,mult,col,n)=>{T2.guard=true;try{for(const o of enemies.slice()){if(o.hp<=0||o.type==='static')continue;const q=o.g.position;if(Math.hypot(q.x-p.x,q.z-p.z)<rad+(o.r||1))dealHit(o,mult,q.clone().setY(q.y+(o.hitY||1)),col);}}finally{T2.guard=false;}
    for(let k=0;k<n;k++)burst(new THREE.Vector3(p.x+R(-rad,rad)*.6,p.y+R(.5,3),p.z+R(-rad,rad)*.6),k%2?0xffffff:parseInt(col.slice(1),16));};
  if(tal('funken')&&Math.random()<.05*tal('funken')){blast(4,.5,'#ff8a3a',5);if(typeof sfx==='function')sfx('fire');}
  if(tal('nova')&&time-T2.nova>20){T2.nova=time;blast(9,2.5,'#9ad8ff',14);CB.shake=Math.max(CB.shake,.5);flash('#bfe8ff',.25);if(typeof sfx==='function')sfx('boom');}
  return r;};}
/* Erfahrung: in 61-ep eingerechnet */
/* Weltenbaum */
ANIM.weltbaum=dt=>{if(state!=='play'||!tal('weltbaum'))return;T2.heal+=dt;if(T2.heal>=15){T2.heal=0;if(player.hp<player.maxHp){player.hp=Math.min(player.maxHp,player.hp+2);burst(hero.position.clone().setY(hero.position.y+1.5),0x5aff8a);updHUD();}}};
