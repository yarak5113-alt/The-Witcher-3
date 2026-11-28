/* Der Fluch der Sonnenfratze — 28-talente.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===================== TALENTBAUM, ERWEITERT =====================
   Jede Schule bekommt zwei tiefere Ebenen: Ebene 5 (ab 10 Punkten im Zweig) mit zwei Talenten zu je 3 Rängen und
   Ebene 6 (ab 14 Punkten) mit einer neuen Spitze. Das sind 21 Punkte mehr, insgesamt 57.
   Die Wirkungen hängen sich an hitMul (Schaden), mitigate (Abwehr, Phönix), onHit (Lebensraub, Sternensturm), hurt (Aschenmantel) und recomputeStats (Herzen). */
TALENTS[0].nodes.push(
  {id:'flamme',ic:'🕯️',n:'Flammenseele',max:3,t:5,x:24,req:['zorn'],d:r=>`+${6*r}% Schaden mit allem`},
  {id:'asche',ic:'🌋',n:'Aschenmantel',max:3,t:5,x:76,req:['zorn'],d:r=>`Wer dich trifft, verbrennt: Gegenschlag mit ${30*r}% Schaden`},
  {id:'phoenix',ic:'🐦‍🔥',n:'Phönixherz',max:1,t:6,x:50,req:['flamme','asche'],d:()=>`Einmal alle 3 Minuten überlebst du einen tödlichen Treffer und stehst mit halben Herzen wieder auf`});
TALENTS[1].nodes.push(
  {id:'eiche',ic:'🌲',n:'Eichenkraft',max:3,t:5,x:24,req:['wald'],d:r=>`+${2*r} Herzen`},
  {id:'dorn',ic:'🌹',n:'Dornenranke',max:3,t:5,x:76,req:['wald'],d:r=>`${6*r}% Chance, einen Treffer ganz abzuwehren`},
  {id:'urwald',ic:'🍃',n:'Herz des Urwalds',max:1,t:6,x:50,req:['eiche','dorn'],d:()=>`Lebensraub: Jeder Treffer hat 12% Chance, dir ein Herz zu geben`});
TALENTS[2].nodes.push(
  {id:'nachtj',ic:'🦉',n:'Nachtjäger',max:3,t:5,x:24,req:['kosmos'],d:r=>`Nachts +${10*r}% Schaden`},
  {id:'riese',ic:'🗿',n:'Riesentöter',max:3,t:5,x:76,req:['kosmos'],d:r=>`+${10*r}% Schaden gegen Bosse und Elitegegner`},
  {id:'sturm',ic:'🌠',n:'Sternensturm',max:1,t:6,x:50,req:['nachtj','riese'],d:()=>`Kritische Treffer springen als Sternblitz auf einen zweiten Gegner in der Nähe über`});
/* Schaden */
{const _hm=hitMul;hitMul=function(e){let m=_hm(e);m*=1+.06*tal('flamme');if(tal('nachtj')&&typeof isNightNow==='function'&&isNightNow())m*=1+.1*tal('nachtj');
  if(tal('riese')&&(e.elite||e===activeBoss||e.type==='boss'))m*=1+.1*tal('riese');return m;};}
/* Abwehr und Phönixherz */
let phoenixT=-1e9;
{const _mi=mitigate;mitigate=function(n){if(n>0&&tal('dorn')&&Math.random()<.06*tal('dorn')){burst(hero.position.clone().setY(hero.position.y+1.5),0x5aff8a);feed('Dornenranke wehrt ab','#5aff8a');return 0;}
  let v=_mi(n);if(v>0&&tal('phoenix')&&player.hp-v<=0&&time-phoenixT>180){phoenixT=time;v=0;player.hp=Math.max(1,Math.ceil(player.maxHp/2));player.inv=2;
    flash('#ffb040',.8);for(let k=0;k<8;k++)burst(hero.position.clone().add(new THREE.Vector3(R(-1.5,1.5),R(.5,3),R(-1.5,1.5))),k%2?0xff7020:0xffd060);if(typeof sfx==='function')sfx('wake');toast('Phönixherz! Du stehst wieder auf');updHUD();}
  return v;};}
/* Aschenmantel: Gegenschlag auf den nächsten Gegner */
{const _h=hurt;hurt=function(n){const h0=player.hp;_h(n);if(player.hp<h0&&tal('asche')){let best=null,bd=6;for(const e of enemies){if(e.hp<=0||e.type==='static')continue;const d=Math.hypot(e.g.position.x-player.pos.x,e.g.position.z-player.pos.z);if(d<bd){bd=d;best=e;}}
  if(best){const c=best.g.position.clone().setY(best.g.position.y+(best.hitY||1));burst(c,0xff6020);dealHit(best,.3*tal('asche'),c,'#ff8040');}}};}
/* Lebensraub und Sternensturm */
let sturmGuard=false;
{const _oh=onHit;onHit=function(e,v,crit){_oh(e,v,crit);if(e.type==='static')return;
  if(tal('urwald')&&player.hp<player.maxHp&&Math.random()<.12){player.hp++;feed('+1 Herz (Urwald)','#5aff8a');updHUD();}
  if(crit&&tal('sturm')&&!sturmGuard){let best=null,bd=10;for(const o of enemies){if(o===e||o.hp<=0||o.type==='static')continue;const d=Math.hypot(o.g.position.x-e.g.position.x,o.g.position.z-e.g.position.z);if(d<bd){bd=d;best=o;}}
    if(best){sturmGuard=true;try{const c=best.g.position.clone().setY(best.g.position.y+(best.hitY||1));burst(c,0x9ad8ff);dealHit(best,.6,c,'#9ad8ff');}finally{sturmGuard=false;}}}};}
/* Herzen aus Eichenkraft: direkt in recomputeStats (10-rpg.js) eingerechnet */
