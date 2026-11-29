/* Der Fluch der Sonnenfratze — 42-verzaubern.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Waffen verzaubern =====
   Schmiedin Brunhild (Butterbühl): Stufe 1–2. Hilde Rußhand (Aschwend): Meisterstufe 3.
   Feuer: Brand · Frost: verlangsamt · Blitz: Kettenblitz · Gift: stapelbares Gift. Die Waffe glüht in der Farbe. */
const ENCH={feuer:{n:'Feuer',c:0xff6a1a,cs:'#ff8a3a',d:L=>`Treffer setzen Gegner ${2+L} s in Brand`},
  frost:{n:'Frost',c:0x7ad0ff,cs:'#9ae0ff',d:L=>`Treffer verlangsamen um ${20+L*12} % (2 s)`},
  blitz:{n:'Blitz',c:0xffe040,cs:'#ffe870',d:L=>`${20+L*12} % Chance auf einen Kettenblitz, der ${L+1} weitere Gegner trifft`},
  gift:{n:'Gift',c:0x7aff3a,cs:'#9aff6a',d:L=>`Gift stapelt sich bis 5-fach und frisst ${L*5} % deines Schadens pro Sekunde und Stapel`}};
const ENC={busy:false,lines:[]};
const enchCost=(it,L)=>Math.round((300+(it.lvl||1)*160)*L*L*(1+(it.r||0)*.4)*3);
/* Anzeige in den Gegenstandswerten */
{const _sl=statLines;statLines=function(it){const l=_sl(it);if(it&&it.ench&&ENCH[it.ench.t])l.push(`✦ ${ENCH[it.ench.t].n} ${'I'.repeat(it.ench.lv)}: ${ENCH[it.ench.t].d(it.ench.lv)}`);return l;};}
function enchUI(maxL,title,close){const it=RPG.eq.stab;
  agShopUI(title,close,()=>{const w=RPG.eq.stab;if(!w)return[{n:'Keine Waffe angelegt',d:'Leg erst eine Waffe an, dann kann ich sie verzaubern.',p:'—',ok:()=>false,buy:()=>{}}];
    const cur=w.ench,out=[{n:`Deine Waffe: ${w.name}`,c:RAR[w.r].c,d:cur?`Jetzt: ${ENCH[cur.t].n} ${'I'.repeat(cur.lv)}. ${ENCH[cur.t].d(cur.lv)}`:'Noch nicht verzaubert.',p:'—',ok:()=>false,buy:()=>{}}];
    for(const t in ENCH){const L=cur&&cur.t===t?cur.lv+1:1;if(L>maxL){out.push({n:`${ENCH[t].n} ${'I'.repeat(L-1)}`,c:ENCH[t].cs,d:L>3?'Höchste Stufe erreicht.':'Die Meisterstufe kann nur Hilde Rußhand in Aschwend.',p:'—',ok:()=>false,buy:()=>{}});continue;}
      const p=enchCost(w,L);out.push({n:`${cur&&cur.t!==t?'Umverzaubern: ':''}${ENCH[t].n} ${'I'.repeat(L)}`,c:ENCH[t].cs,d:ENCH[t].d(L),p:p+' Gold',ok:()=>player.gold>=p,
        buy:()=>{player.gold-=p;w.ench={t,lv:L};recomputeStats();applyWeaponLook();flash(ENCH[t].cs,.3);sfx('clang');toast(`${w.name}: ${ENCH[t].n} ${'I'.repeat(L)}!`);}});}
    return out;});}
{const _tb=talkBrunhild;talkBrunhild=function(){if(!F.talked.brunhild2)return _tb();
  agShopUI('Schmiedin Brunhild','Tschüss, Brunhild',()=>[{n:'Waren ansehen',c:'#ffc83d',d:'Schwerter, Äxte, Hämmer, Rüstungen und Helme',p:'Öffnen',ok:()=>true,buy:()=>setTimeout(()=>{$('shopP').hidden=true;openSmith();},0)},
    {n:'Waffe verzaubern',c:'#ff8a3a',d:'Feuer, Frost, Blitz oder Gift, Stufe I und II',p:'Öffnen',ok:()=>true,buy:()=>setTimeout(()=>enchUI(2,'Brunhild verzaubert','Fertig'),0)}]);};}
{const _as=agShopUI;agShopUI=function(title,close,rows){if(/^Hilde Rußhands/.test(title)){const r0=rows;rows=()=>r0().concat([{n:'Meisterverzauberung',c:'#ff8a3a',d:'Hilde verzaubert bis Stufe III',p:'Öffnen',ok:()=>true,buy:()=>setTimeout(()=>enchUI(3,'Hildes Meisterverzauberung','Danke, Hilde'),0)}]);}return _as(title,close,rows);};}
/* ---------- Leuchten an der Waffe ---------- */
{const _aw=applyWeaponLook;applyWeaponLook=function(){_aw();const B=hero.userData.body;if(!B||!B.grip)return;const it=RPG.eq.stab,k=it&&it.ench?it.ench.t+it.ench.lv:'';if(B.enchK===k)return;B.enchK=k;
  if(B.enchFx){B.grip.remove(B.enchFx);B.enchFx=null;}if(!k||it.kind==='pfoten')return;const E=ENCH[it.ench.t],g=new THREE.Group();
  for(let i=0;i<3;i++){const s=glow(E.c,1.2+it.ench.lv*.5);s.position.y=.3+i*.5;g.add(s);}B.grip.add(g);B.enchFx=g;};}
/* ---------- Wirkung bei Treffern ---------- */
{const _oh=onHit;onHit=function(e,v,crit){const r=_oh.apply(this,arguments);const it=RPG.eq.stab;if(ENC.busy||!it||!it.ench||!e||e.hp<=0||e.type==='static')return r;const L=it.ench.lv,t=it.ench.t;
  try{ENC.busy=true;const c=e.g.position.clone().setY(e.g.position.y+(e.hitY||1.2));
    if(t==='feuer'){e.burn=Math.max(e.burn||0,2+L);if(Math.random()<.5)burst(c,0xff6a1a);}
    else if(t==='frost'){e.frz=2;e.frzK=.2+L*.12;burst(c,0x9ae0ff);}
    else if(t==='gift'){e.pois=Math.min(5,(e.pois|0)+1);e.poisT=4;e.poisL=L;burst(c,0x7aff3a);}
    else if(t==='blitz'&&Math.random()<.2+L*.12){let from=c,hit=[e];for(let k=0;k<L+1;k++){let best=null,bd=10;for(const o of enemies){if(o.hp<=0||hit.includes(o)||o.type==='static'||o.shield)continue;const d=o.g.position.distanceTo(from);if(d<bd){bd=d;best=o;}}
        if(!best)break;hit.push(best);const to=best.g.position.clone().setY(best.g.position.y+(best.hitY||1.2));encBolt(from,to);spellHit(best,Math.max(1,Math.round((v||totalDmg())*.5)),to);from=to;}
      if(hit.length>1)sfx('zap');}}finally{ENC.busy=false;}return r;};}
function encBolt(a,b){const pts=[];for(let i=0;i<=6;i++){const t=i/6,p=a.clone().lerp(b,t);if(i&&i<6)p.add(new THREE.Vector3(R(-.5,.5),R(-.5,.5),R(-.5,.5)));pts.push(p);}
  const l=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0xfff080}));world.add(l);ENC.lines.push({l,t:0});burst(b,0xffe040);}
/* Frost: Gegner bewegen sich langsamer (Bewegung teilweise zurücknehmen) */
{const _ai=enemyAI;enemyAI=function(e,dt){if(!(e.frz>0)){_ai(e,dt);return;}e.frz-=dt;const p=e.g.position,x=p.x,z=p.z;_ai(e,dt);p.x=x+(p.x-x)*(1-e.frzK);p.z=z+(p.z-z)*(1-e.frzK);
  if(Math.random()<dt*3)burst(p.clone().setY(p.y+(e.hitY||1)),0x9ae0ff);};}
ANIM.verzaubern=dt=>{for(let i=ENC.lines.length-1;i>=0;i--){const L=ENC.lines[i];L.t+=dt;if(L.t>.18){world.remove(L.l);L.l.geometry.dispose();ENC.lines.splice(i,1);}}
  const B=hero.userData.body;if(B&&B.enchFx){const s=1+Math.sin(time*6)*.15;B.enchFx.children.forEach((g,i)=>g.scale.setScalar(s*(1.2+i*.1)));}
  if(state!=='play')return;for(const e of enemies){if(!(e.pois>0)||e.hp<=0)continue;e.poisT-=dt;e.pT=(e.pT||0)-dt;if(e.poisT<=0){e.pois=0;continue;}
    if(e.pT<=0){e.pT=.5;if(e.shield)continue;const v=Math.max(1,Math.round(totalDmg()*dmgMul()*.025*e.poisL*e.pois));e.hp-=v;if(Math.random()<.5)burst(e.g.position.clone().setY(e.g.position.y+(e.hitY||1)),0x7aff3a);if(e.hp<=0)killE(e);}}};
