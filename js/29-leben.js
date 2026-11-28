/* Der Fluch der Sonnenfratze — 29-leben.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===================== MEHR LEBEN IN DER WELT =====================
   - Lagerfeuer am Wegesrand mit Zelt und Abenteurern: Gerüchte hören und am Feuer rasten (heilt, alle 2 Minuten).
   - Reisende auf den Straßen (Händler, Pilger, Barden, Boten), die man ansprechen kann.
   - Tiere: Hirsche und Hasen, die vor dir flüchten, und Vogelschwärme am Himmel.
   - Wegweiser an Kreuzungen und versteckte Truhen bei den Lagern.
   Alles wird nach dem Weltaufbau gesetzt (eigener Zufall), die übrige Welt bleibt unverändert. */
const LV={camps:[],walkers:[],deer:[],hares:[],flocks:[],rnd:null};
function lvRand(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
const lr=(a,b)=>a+(b-a)*LV.rnd();
const LV_RUMOR=['Man erzählt, im Pilzwald steht ein Busch auf, wenn man zu laut geht. Ich gehe da nur noch auf Zehenspitzen.',
  'Nachts reiten Ritter durchs Land, schwarze, rostige, sogar welche mit Mondhelmen. Bleib in der Stadt oder nimm Freunde mit.',
  'Die Wichtel im Südwesten spielen Karten um Glimmer. Wenn du gewinnst, haben sie geschummelt. Wenn du verlierst, auch.',
  'Hast du die Lichtsäulen gesehen? Wo eine steht, liegt meistens etwas Glänzendes.',
  'Eine Gilde zu gründen lohnt sich. Zusammen haut man fester zu, sagt man.',
  'Am Steinkreis im Nordosten hat der Mond früher Licht getrunken. Manchmal summt es da noch.',
  'In Krötenhafen gibt es Fisch, der zurückguckt. Ich esse da nur Brot.',
  'Sol Glutbart schläft auf dem Dach in Butterbühl. Wenn sie schnarcht, wird es wärmer.',
  'Der Wachberg im Südwesten hat ein Auge. Ich schwöre, es hat mir zugezwinkert.',
  'Hinter den Frostzacken soll eine Treppe in den Himmel führen. Ich bin nur bis zur dritten Stufe gekommen, dann war mir schlecht.',
  'Die Glutkobolde klauen alles, was glänzt. Außer Seife. Seife mögen sie nicht.',
  'Wenn dein Talentbaum voll ist, bist du entweder sehr stark oder sehr alt.'];
const LV_WALK=[['Wanderhändlerin','Töpfe, Pfannen, Glücksbringer! Na gut, nur Töpfe.'],['Pilger','Ich gehe zu jedem Sonnenschrein im Land. Bisher sind es dreizehn. Oder zwölf, ich hab mich einmal verlaufen.'],
  ['Barde','Ich schreibe ein Lied über dich. Es reimt sich noch nichts auf deinen Namen.'],['Botin','Keine Zeit! Ein Brief für Krötenhafen, und er riecht schon nach Fisch.'],
  ['Holzfäller','Die Bäume im Pilzwald wachsen nachts nach. Das ist gut für mich und schlecht für meinen Rücken.'],['Kräuterfrau','Mondtau, Glutmoos, Wichtelkraut. Gegen alles gut, außer gegen Drachen.'],
  ['Schäfer','Hast du ein Schaf gesehen? Weiß, wollig, guckt dumm. Ach, das sind alle.'],['Abenteurer','Ich war schon in der Schattengruft! Also, am Eingang. Es war sehr dunkel.']];
/* ---------- Lager am Wegesrand ---------- */
function lvSpotOk(x,z,minD){const y=H(x,z);if(!isFinite(y)||isWater(x,z)||Math.hypot(x,z)<340||(Math.abs(x)<290&&z>1180)||Math.abs(x)>1400||Math.abs(z)>1400)return false;
  for(const[dx,dz]of[[6,0],[-6,0],[0,6],[0,-6]]){const h=H(x+dx,z+dz);if(!isFinite(h)||Math.abs(h-y)>2.2)return false;}
  for(const p of MAP_POI)if(Math.hypot(p[1]-x,p[2]-z)<minD)return false;
  for(const c of LV.camps)if(Math.hypot(c.x-x,c.z-z)<160)return false;return true;}
function lvCamp(x,z,k){if(typeof k5Clear==='function')k5Clear(x,z,11);const y=H(x,z),g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=lr(0,TAU);world.add(g);
  const wood=M('lvWood',()=>lam({color:0x5a3418})),stone=stM();
  for(let i=0;i<7;i++){const a=i/7*TAU;P(G.box,stone,g,Math.sin(a)*1.1,.15,Math.cos(a)*1.1,.45,.3,.45);}
  for(const a of[0,1.2,2.4])P(G.box,wood,g,0,.25,0,.2,.2,1.8).rotation.y=a;
  const fire=glow(0xff8030,4);fire.position.y=1;g.add(fire);const f2=glow(0xffd060,2);f2.position.y=.8;g.add(f2);
  P(G.cone,M('lvFlame',()=>new THREE.MeshBasicMaterial({color:0xffa040})),g,0,.7,0,.45,1,.45);
  const tc=[0x8a2a2a,0x2a5a8a,0x6a7a2a,0x7a4a8a][k%4];P(G.cone,M('lvTent'+tc,()=>lam({color:tc,side:THREE.DoubleSide})),g,-4.2,1.4,-1.5,2.2,2.8,2.2).rotation.y=.785;
  for(const[lx,lz,ry]of[[2.4,0,PI/2],[0,2.5,0],[-1.8,1.8,.785]]){const l=P(G.cyl,wood,g,lx,.3,lz,.3,1.8,.3);l.rotation.z=PI/2;l.rotation.y=ry;}
  const wp=(lx,lz)=>{const v=new THREE.Vector3(lx,0,lz).applyAxisAngle(_UPV,g.rotation.y);return[x+v.x,z+v.z];};
  {const[tx,tz]=wp(-4.2,-1.5);props.push({x:tx,z:tz,r:2});}props.push({x,z,r:1.2});
  const npcs_=[];for(let i=0;i<1+(k%2);i++){const[sx,sz]=wp(i?0:2.4,i?2.5:0);const v=namedVillager(sx,sz,lr(0,1),1.1);v.rotation.y=Math.atan2(x-sx,z-sz);npcs_.push(v);}
  const C={x,z,g,fire,cd:0,name:['Rastplatz der Wanderer','Lager am Weg','Feuerstelle der Abenteurer','Kleines Lager'][k%4]};LV.camps.push(C);
  inter.push({x,z,r:3.6,label:'Am Lagerfeuer rasten',fn:()=>lvRest(C)});
  if(k%2===0){const[cx,cz]=wp(-2,-4);chestAt(cx,cz);}}
function lvRest(C){const rum=LV_RUMOR[(LV.rnd()*LV_RUMOR.length)|0];
  if(time<C.cd){dialog([['Abenteurer',rum],[N.nar,'Das Feuer knistert. Ausgeruht bist du schon.']]);return;}
  C.cd=time+120;const heal=player.maxHp-player.hp;player.hp=player.maxHp;RPG.mp=maxMp();flash('#ffb060',.3);updHUD();
  dialog([['Abenteurer','Setz dich. Hier ist Platz, und die Suppe ist fast nicht angebrannt.'],['Abenteurer',rum],[N.nar,heal>0?'Fennick wärmt sich am Feuer. Herzen und Mana sind wieder voll.':'Fennick wärmt sich am Feuer. Mana ist wieder voll.']]);}
/* ---------- Reisende auf den Straßen ---------- */
function lvSegs(){return ROADS.filter(s=>Math.hypot((s[0]+s[2])/2,(s[1]+s[3])/2)>330&&Math.hypot(s[2]-s[0],s[3]-s[1])>20);}
function lvWalker(segs,k){const s=segs[(LV.rnd()*segs.length)|0];const t=LV.rnd(),x=s[0]+(s[2]-s[0])*t,z=s[1]+(s[3]-s[1])*t;const[n,line]=LV_WALK[k%LV_WALK.length];
  const v=namedVillager(x,z,LV.rnd(),1.12,g=>{if(k%3===0)P(G.box,M('lvPack',()=>lam({color:0x6a4a2a})),g,0,1.3,-.35,.55,.7,.35);if(k%4===1)P(G.cone,M('lvHat'+k%2,()=>lam({color:k%2?0x2a4a8a:0x8a2a4a})),g,0,2.25,0,.35,.6,.35);});
  const W={g:v,seg:s,dir:LV.rnd()<.5?1:-1,t,name:n,line,pause:0,spd:lr(1.8,2.6)};LV.walkers.push(W);
  inter.push({obj:v,r:3,label:'Mit '+n+' sprechen',fn:()=>{W.pause=6;W.g.rotation.y=Math.atan2(player.pos.x-W.g.position.x,player.pos.z-W.g.position.z);dialog([[n,line]]);}});}
function lvWalkTick(dt){const segs=LV.segs;if(!segs)return;for(const W of LV.walkers){const p=W.g.position,d=Math.hypot(p.x-player.pos.x,p.z-player.pos.z);W.g.visible=d<260;if(d>320)continue;
  if(W.pause>0){W.pause-=dt;animBody(W.g,0,dt);continue;}const s=W.seg,len=Math.hypot(s[2]-s[0],s[3]-s[1]);W.t+=W.dir*W.spd*dt/len;
  if(W.t>1||W.t<0){const ex=W.t>1?s[2]:s[0],ez=W.t>1?s[3]:s[1];const nx=segs.filter(o=>o!==s&&(Math.hypot(o[0]-ex,o[1]-ez)<4||Math.hypot(o[2]-ex,o[3]-ez)<4));
    if(nx.length){const o=nx[(LV.rnd()*nx.length)|0];W.seg=o;if(Math.hypot(o[0]-ex,o[1]-ez)<4){W.t=0;W.dir=1;}else{W.t=1;W.dir=-1;}}else{W.dir*=-1;W.t=Math.max(0,Math.min(1,W.t));}}
  const S=W.seg,x=S[0]+(S[2]-S[0])*W.t+(W.dir>0?1.6:-1.6)*(-(S[3]-S[1])/Math.hypot(S[2]-S[0],S[3]-S[1])),z=S[1]+(S[3]-S[1])*W.t+(W.dir>0?1.6:-1.6)*((S[2]-S[0])/Math.hypot(S[2]-S[0],S[3]-S[1]));
  const y=Hm(x,z);p.set(x,isFinite(y)?y:p.y,z);W.g.rotation.y=Math.atan2((S[2]-S[0])*W.dir,(S[3]-S[1])*W.dir);if(d<200)animBody(W.g,W.spd,dt);}}
/* ---------- Tiere ---------- */
function lvDeer(x,z,buck){const g=new THREE.Group();const y=H(x,z);g.position.set(x,y,z);g.rotation.y=lr(0,TAU);world.add(g);const fur=M('lvFur',()=>lam({color:0x8a5a30})),pale=M('lvPale',()=>lam({color:0xd8c0a0}));
  P(G.box,fur,g,0,1.25,0,.55,.55,1.3);P(G.box,pale,g,0,1.1,0,.45,.2,1.1);const neck=new THREE.Group();neck.position.set(0,1.45,.55);g.add(neck);P(G.box,fur,neck,0,.35,.1,.25,.7,.25).rotation.x=-.3;
  P(G.box,fur,neck,0,.75,.32,.26,.28,.45);P(G.sph,M('lvNose',()=>lam({color:0x1a1010})),neck,0,.72,.55,.06);for(const s of[-1,1])P(G.cone,fur,neck,s*.16,.95,.2,.07,.22,.04).rotation.z=-s*.6;
  if(buck)for(const s of[-1,1]){const a=P(G.cyl,pale,neck,s*.12,1.15,.22,.03,.5,.03);a.rotation.z=-s*.4;const b=P(G.cyl,pale,neck,s*.24,1.3,.3,.025,.3,.025);b.rotation.x=.6;}
  const legs=[];for(const[lx,lz]of[[-.18,.45],[.18,.45],[-.18,-.45],[.18,-.45]]){const L=new THREE.Group();L.position.set(lx,1,lz);g.add(L);P(G.box,fur,L,0,-.5,0,.1,1,.1);legs.push(L);}
  P(G.sph,pale,g,0,1.35,-.68,.12);return{g,legs,neck,st:'graze',t:lr(0,4),vx:0,vz:0,home:new THREE.Vector3(x,0,z)};}
function lvHare(x,z){const g=new THREE.Group();g.position.set(x,H(x,z),z);world.add(g);const f=M('lvHare',()=>lam({color:0x9a8a78}));
  P(G.sph,f,g,0,.25,0,.22,.2,.3);P(G.sph,f,g,0,.42,.22,.13);for(const s of[-1,1])P(G.box,f,g,s*.05,.62,.18,.04,.25,.06);P(G.sph,M('lvTail',()=>lam({color:0xf0f0f0})),g,0,.28,-.3,.07);
  return{g,st:'idle',t:lr(0,3),vx:0,vz:0,hop:0};}
function lvFlock(cx,cz){const g=new THREE.Group();g.position.set(cx,0,cz);world.add(g);const bm=M('lvBird',()=>new THREE.MeshBasicMaterial({color:0x1a1420,side:THREE.DoubleSide}));const birds=[];
  for(let i=0;i<9;i++){const b=new THREE.Group();const w1=P(G.plane,bm,b,-.35,0,0,.7,.22),w2=P(G.plane,bm,b,.35,0,0,.7,.22);w1.rotation.x=w2.rotation.x=-PI/2;b.userData={w1,w2,o:lr(0,TAU),r:lr(14,30),h:lr(32,52),s:lr(.25,.45)};g.add(b);birds.push(b);}
  return{g,birds,cx,cz};}
function lvAnimals(dt){const pp=player.pos;
  for(const D of LV.deer){const p=D.g.position,d=Math.hypot(p.x-pp.x,p.z-pp.z);D.g.visible=d<240;if(d>260)continue;D.t-=dt;
    if(d<20&&D.st!=='flee'){D.st='flee';D.t=lr(3,5);const a=Math.atan2(p.x-pp.x,p.z-pp.z)+lr(-.4,.4);D.vx=Math.sin(a)*9;D.vz=Math.cos(a)*9;}
    if(D.st==='flee'){p.x+=D.vx*dt;p.z+=D.vz*dt;D.g.rotation.y=Math.atan2(D.vx,D.vz);const w=Math.sin(time*16)*.7;D.legs.forEach((L,k)=>L.rotation.x=k%2?w:-w);D.neck.rotation.x=-.2;if(D.t<0){D.st='walk';D.t=lr(2,5);}}
    else if(D.st==='walk'){const hx=D.home.x-p.x,hz=D.home.z-p.z;if(Math.hypot(hx,hz)>40){D.vx=hx*.05;D.vz=hz*.05;}else if(Math.abs(D.vx)+Math.abs(D.vz)<.1||D.t>4.8){const a=lr(0,TAU);D.vx=Math.sin(a)*1.4;D.vz=Math.cos(a)*1.4;}
      p.x+=D.vx*dt;p.z+=D.vz*dt;D.g.rotation.y=Math.atan2(D.vx,D.vz);const w=Math.sin(time*6)*.35;D.legs.forEach((L,k)=>L.rotation.x=k%2?w:-w);D.neck.rotation.x=0;if(D.t<0){D.st='graze';D.t=lr(3,8);}}
    else{D.legs.forEach(L=>L.rotation.x=0);D.neck.rotation.x=.9+Math.sin(time*2+p.x)*.1;if(D.t<0){D.st='walk';D.t=lr(2,5);}}
    const y=Hm(p.x,p.z);if(!isFinite(y)||isWater(p.x,p.z)||Math.hypot(p.x,p.z)<300){p.x-=D.vx*dt*2;p.z-=D.vz*dt*2;D.vx*=-1;D.vz*=-1;}else p.y=y;}
  for(const A of LV.hares){const p=A.g.position,d=Math.hypot(p.x-pp.x,p.z-pp.z);A.g.visible=d<160;if(d>180)continue;A.t-=dt;
    if(d<12&&A.st!=='flee'){A.st='flee';A.t=lr(1.5,2.5);const a=Math.atan2(p.x-pp.x,p.z-pp.z)+lr(-.6,.6);A.vx=Math.sin(a)*8;A.vz=Math.cos(a)*8;}
    if(A.st==='flee'||A.st==='hop'){A.hop+=dt*(A.st==='flee'?11:6);p.x+=A.vx*dt;p.z+=A.vz*dt;A.g.rotation.y=Math.atan2(A.vx,A.vz);if(A.t<0){A.st='idle';A.t=lr(1,4);}}
    else if(A.t<0){A.st='hop';A.t=lr(.6,1.4);const a=lr(0,TAU);A.vx=Math.sin(a)*2.5;A.vz=Math.cos(a)*2.5;}
    const y=Hm(p.x,p.z);if(!isFinite(y)||isWater(p.x,p.z)){p.x-=A.vx*dt*2;p.z-=A.vz*dt*2;A.vx*=-1;A.vz*=-1;}else p.y=y+(A.st==='idle'?0:Math.abs(Math.sin(A.hop))*.35);}
  for(const F_ of LV.flocks){const d=Math.hypot(F_.cx-pp.x,F_.cz-pp.z);F_.g.visible=d<500&&!isNightNow();if(!F_.g.visible)continue;
    for(const b of F_.birds){const u=b.userData,a=u.o+time*u.s;b.position.set(Math.sin(a)*u.r,u.h+Math.sin(time*.7+u.o)*3,Math.cos(a)*u.r);b.rotation.y=a+PI/2;const fl=Math.sin(time*12+u.o)*.6;u.w1.rotation.z=fl;u.w2.rotation.z=-fl;}}}
/* ---------- Wegweiser ---------- */
function lvSigns(){const ends=new Map();for(const s of ROADS)for(const[x,z]of[[s[0],s[1]],[s[2],s[3]]]){const k=Math.round(x/6)+':'+Math.round(z/6);ends.set(k,(ends.get(k)||{x,z,n:0}));ends.get(k).n++;}
  const towns=MAP_POI.filter(p=>p[3]==='town'||p[3]==='poi');let n=0;
  for(const e of ends.values()){if(e.n<3||Math.hypot(e.x,e.z)<330||n>=14)continue;const x=e.x+5,z=e.z+5,y=H(x,z);if(!isFinite(y)||isWater(x,z))continue;n++;
    const g=new THREE.Group();g.position.set(x,y,z);world.add(g);const wood=M('lvWood',()=>lam({color:0x5a3418}));P(G.cyl,wood,g,0,1.5,0,.12,3,.12);props.push({x,z,r:.4});
    const near=towns.map(t=>[t,Math.hypot(t[1]-x,t[2]-z)]).filter(a=>a[1]>60).sort((a,b)=>a[1]-b[1]).slice(0,3);
    near.forEach(([t],i)=>{const a=Math.atan2(t[1]-x,t[2]-z),b=new THREE.Group();b.position.y=2.6-i*.55;b.rotation.y=a-PI/2;g.add(b);
      const tex=textTex(t[0].slice(0,22),256,48,'bold 26px Georgia','#2a1408','#d8b878');const m=new THREE.MeshLambertMaterial({map:tex,side:THREE.DoubleSide});P(G.plane,m,b,.85,0,0,1.7,.36);});}}
/* ---------- Aufbau ---------- */
function buildLeben(){LV.camps=[];LV.walkers=[];LV.deer=[];LV.hares=[];LV.flocks=[];LV.rnd=lvRand(90210);
  /* Lager neben den Straßen */
  const segs=lvSegs();LV.segs=segs;let k=0;
  for(let i=0;i<segs.length&&k<14;i++){const s=segs[i],len=Math.hypot(s[2]-s[0],s[3]-s[1]),nx=-(s[3]-s[1])/len,nz=(s[2]-s[0])/len,side=LV.rnd()<.5?1:-1;
    const x=(s[0]+s[2])/2+nx*side*(s[4]+12),z=(s[1]+s[3])/2+nz*side*(s[4]+12);if(lvSpotOk(x,z,50)){lvCamp(x,z,k);k++;}}
  for(let i=0;i<16;i++)lvWalker(segs,i);
  /* Hirsche in Herden, Hasen verstreut, Vögel über den Regionen */
  for(let h=0,tries=0;h<8&&tries<200;tries++){const x=lr(-1300,1300),z=lr(-1300,1300);if(!lvSpotOk(x,z,40))continue;h++;for(let i=0;i<3;i++)LV.deer.push(lvDeer(x+lr(-8,8),z+lr(-8,8),i===0));}
  for(let h=0,tries=0;h<26&&tries<300;tries++){const x=lr(-1350,1350),z=lr(-1350,1350);const y=H(x,z);if(!isFinite(y)||isWater(x,z)||Math.hypot(x,z)<300)continue;h++;LV.hares.push(lvHare(x,z));}
  for(const[cx,cz]of[[-600,-300],[600,200],[200,-600],[-300,700],[700,700],[-900,200],[400,-200]])LV.flocks.push(lvFlock(cx,cz));
  lvSigns();}
{const _ba=buildAll;buildAll=function(...a){const r=_ba(...a);buildLeben();return r;};}
ANIM.leben=dt=>{if(state==='title')return;lvAnimals(dt);if(state==='play'||state==='dialog')lvWalkTick(state==='play'?dt:0);
  for(const C of LV.camps){if(C.fire.visible!==undefined){C.fire.scale.setScalar(3.6+Math.sin(time*9+C.x)*.5);}}};
