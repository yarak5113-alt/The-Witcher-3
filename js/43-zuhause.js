/* Der Fluch der Sonnenfratze — 43-zuhause.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Das eigene Haus =====
   Am Fluss südlich von Butterbühl, neben Anglerin Wanda. Für 8000 Gold zu kaufen.
   Drinnen: Lagertruhe, Trophäenwand (Miniaturen besiegter Bosse, legendäre Fische), Möbelkatalog (Bett, Kamin, Regale,
   Kronleuchter, Teppich, Tisch, Pflanzen, Aquarium mit deinen gefangenen Fischen, Haustierkorb). */
const HOME={x:-34,z:riverZ(-34)-42,ry:0,price:8000};
const FURN={bett:{n:'Himmelbett',p:1500,d:'Schlafen: Herzen und Mana voll'},kamin:{n:'Kamin',p:1200,d:'Wärme und flackerndes Licht'},regal:{n:'Bücherregale',p:800,d:'Zwei volle Regale'},
  teppich:{n:'Teppich',p:400,d:'Roter Teppich mit Goldsaum'},leuchter:{n:'Kronleuchter',p:900,d:'Zwei Kronleuchter'},tisch:{n:'Esstisch',p:500,d:'Tisch mit vier Stühlen'},
  pflanzen:{n:'Pflanzen',p:300,d:'Topfpflanzen in den Ecken'},aquarium:{n:'Aquarium',p:3000,d:'Deine gefangenen Fischarten schwimmen darin'},korb:{n:'Haustierkorb',p:600,d:'Dein Haustier schläft darin'}};
const TROPHY=[{n:'Schleimgurgel',ok:()=>F.sch,c:0x7dff4a},{n:'Zorgrimm',ok:()=>F.zor,c:0xffc040},{n:'Nachtfürst Varkhul',ok:()=>F.dgK>0,m:'nachtfuerst',c:0x9a6aff},
  {n:'Die Glutkönigin',ok:()=>(F.c3|0)>=5,m:'drache',c:0xff6a1a},{n:'Der Laubriese',ok:()=>(F.c5|0)>=2,m:'laubriese',c:0x5aff8a},{n:'Das Auge im Berg',ok:()=>(F.c5|0)>=6,m:'auge',c:0x7aff9a},
  {n:'Der Glöckner',ok:()=>(F.agB|0)>=1,m:'gloeckner',c:0xff8a3a},{n:'Graumacht, der Titan',ok:()=>(F.c6|0)>=2,m:'titan',c:0xbff0ff},{n:'Nimmersatt',ok:()=>(F.skK|0)>0,m:'nimmersatt',c:0x9a6aff}];
const HM={fish:[]};
function labelSprite(t,col='#f0e8d0',w=256){const c=document.createElement('canvas');c.width=w;c.height=64;const g=c.getContext('2d');g.fillStyle='rgba(20,14,8,.85)';g.fillRect(0,8,w,48);g.strokeStyle='#b08a2a';g.lineWidth=3;g.strokeRect(2,10,w-4,44);
  g.fillStyle=col;g.font='bold 22px Georgia';g.textAlign='center';g.textBaseline='middle';g.fillText(t,w/2,33,w-16);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),depthWrite:false}));s.scale.set(w/80,.8,1);return s;}
function hmMini(g,name,x,y,z,hgt,ry){withMdl(name,()=>{if(!g.parent&&!g.visible)return;const m=mdlClone(name);const bb=new THREE.Box3().setFromObject(m),sz=bb.getSize(new THREE.Vector3());const s=hgt/Math.max(.01,sz.y,sz.x*.8);
  m.scale.setScalar(s);const bb2=new THREE.Box3().setFromObject(m);m.position.set(x,y-bb2.min.y,z);m.rotation.y=ry||0;g.add(m);});}
irRoom({id:'zuhause',name:'Dein Zuhause',w:20,d:16,h:7,fog:'#2a2018',wall:()=>T.wallC(),floor:IRT.planks,
  deco:(R_,g)=>{const has=k=>!!(F.furn||{})[k],w2=R_.w/2,d2=R_.d/2;
    /* Lagertruhe */
    const ch=new THREE.Group();ch.position.set(-6,0,-6.6);g.add(ch);P(G.box,irWood(),ch,0,.45,0,1.8,.9,1.1);P(G.box,irDark(),ch,0,.95,0,1.9,.15,1.2);P(G.box,M('irGoldF',()=>lam({color:0xb08a2a})),ch,0,.75,.56,.25,.3,.05);irCol(R_,-6,-6.6,1);
    inter.push({x:R_.x-6,z:R_.z-5.6,r:2,label:'Truhe öffnen',fn:()=>chestUI()});
    /* Möbelkatalog am Pult */
    P(G.box,irDark(),g,6,.6,6,.8,1.2,.6);P(G.box,M('irPaper',()=>lam({color:0xf0e8d0})),g,6,1.25,6,.9,.05,.7).rotation.x=-.3;irCol(R_,6,6,.6);
    inter.push({x:R_.x+6,z:R_.z+6,r:2,label:'Möbelkatalog',fn:()=>furnUI()});
    /* Trophäen: Bosse an der Rückwand, legendäre Fische rechts */
    TROPHY.forEach((T_,i)=>{const x=-8+i*2,z=-d2+.9;P(G.cyl,M('irPed',()=>lam({map:irTex(IRT.stone(),1,1)})),g,x,.45,z,.55,.9,.55);const ok=T_.ok();
      const lb=labelSprite(ok?T_.n:'???',ok?'#ffe27a':'#888');lb.position.set(x,2.9,z);lb.scale.multiplyScalar(.55);g.add(lb);
      if(ok){if(T_.m)hmMini(g,T_.m,x,.9,z,1.3,0);else{const s=glow(T_.c,2.2);s.position.set(x,1.5,z);g.add(s);P(G.oct,basic(T_.c),g,x,1.5,z,.3);}}else P(G.oct,M('irLock',()=>lam({color:0x3a3a40})),g,x,1.3,z,.22);});
    const legs=FISH.filter(s=>s.L);legs.forEach((s,i)=>{const z=-5+i*1.7,x=w2-.25;P(G.box,M('irPlaque',()=>lam({color:0x5a3418})),g,x,2.6,z,.08,1,1.5);const got=(F.fishBook||{})[s.id];
      if(got)withMdl(s.m,()=>{const m=fishTint(mdlClone(s.m),s);m.scale.setScalar(1.1);m.rotation.y=Math.PI;m.position.set(x-.3,2.7,z);g.add(m);});
      const lb=labelSprite(got?`${s.n} · ${got.best} kg`:'???',got?RAR[s.r].c:'#888',320);lb.position.set(x-.4,1.85,z);lb.scale.multiplyScalar(.42);g.add(lb);});
    /* Möbel */
    if(has('teppich'))irCarpet(g,0,0,7,9,0x8a1a2a);
    if(has('kamin'))R_.fire=irFire(R_,g,-w2+.6,1,PI/2);
    if(has('regal')){irShelf(R_,g,-w2+.4,-3.5,PI/2);irShelf(R_,g,-w2+.4,5,PI/2);}
    if(has('leuchter')){irChandelier(g,-4,5.6,0);irChandelier(g,4,5.6,0);}
    if(has('tisch')){irTable(R_,g,2,1,3,1.8);for(const[a,b,r]of[[2,-.3,0],[2,2.3,PI],[.2,1,PI/2],[3.8,1,-PI/2]])irChair(g,a,b,r);}
    if(has('pflanzen'))for(const[x,z]of[[-w2+1,d2-1],[w2-1,d2-1],[-w2+1,-d2+2.4],[w2-1.2,-d2+2.4]]){P(G.cyl,M('irPot',()=>lam({color:0xa0583a})),g,x,.35,z,.35,.7,.35);P(G.sph,M('irPlant',()=>lam({color:0x3a8a3a})),g,x,1.1,z,.6,.8,.6);}
    if(has('bett')){const b=new THREE.Group();b.position.set(-6.5,0,4.6);g.add(b);P(G.box,irDark(),b,0,.35,0,2.4,.7,3.4);P(G.box,M('irSheet',()=>lam({color:0xf0e8f8})),b,0,.8,.2,2.2,.25,2.9);
      P(G.box,M('irBlanket',()=>lam({color:0x3a4a9a})),b,0,.95,.7,2.25,.12,2);P(G.box,M('irPillow',()=>lam({color:0xffffff})),b,0,1.05,-1.1,1.6,.25,.6);
      for(const sx of[-1,1])for(const sz of[-1,1])P(G.cyl,irDark(),b,sx*1.1,1.8,sz*1.6,.06,3.6,.06);P(G.box,M('irCanopy',()=>lam({color:0x8a1a2a,side:THREE.DoubleSide})),b,0,3.6,0,2.4,.08,3.4);
      irCol(R_,-6.5,4.6,1.6);inter.push({x:R_.x-6.5,z:R_.z+2.4,r:2.2,label:'Schlafen',fn:()=>{player.hp=player.maxHp;RPG.mp=maxMp();flash('#000',1);updHUD();toast('Du schläfst tief und fest. Herzen und Mana sind voll.');sfx('wake');save();}});}
    if(has('aquarium')){const aq=new THREE.Group();aq.position.set(2,0,-4.6);g.add(aq);P(G.box,irDark(),aq,0,.5,0,4.2,1,1.6);
      P(G.box,new THREE.MeshLambertMaterial({color:0x6ab8ff,transparent:true,opacity:.28,depthWrite:false}),aq,0,1.9,0,4,1.8,1.4);P(G.box,M('irSand',()=>lam({color:0xd8c890})),aq,0,1.08,0,3.9,.12,1.3);
      HM.fish=[];const caught=FISH.filter(s=>(F.fishBook||{})[s.id]).slice(-8);caught.forEach((s,i)=>withMdl(s.m,()=>{const m=fishTint(mdlClone(s.m),s);m.scale.setScalar(.45);aq.add(m);HM.fish.push({m,ph:i*1.3,sp:R(.6,1.1),y:1.4+(i%3)*.35});}));irCol(R_,2,-4.6,2);}
    if(has('korb')){P(G.cyl,M('irBasket',()=>lam({color:0xb08a50})),g,6.5,.2,-2,.9,.4,.9);P(G.cyl,M('irCushion',()=>lam({color:0xc04a6a})),g,6.5,.35,-2,.75,.15,.75);}
    irWindow(g,-3,3.4,d2-.05,PI);irWindow(g,3,3.4,d2-.05,PI);},
  tick:(R_,dt)=>{for(const f of HM.fish){f.ph+=dt*f.sp;f.m.position.set(Math.sin(f.ph)*1.6,f.y+Math.sin(f.ph*2.3)*.1,Math.cos(f.ph*1.3)*.4);f.m.rotation.y=Math.atan2(Math.cos(f.ph)*1.6,-Math.sin(f.ph*1.3)*.52);}
    if(F.furn&&F.furn.korb&&PET.g){PET.g.position.set(R_.x+6.5,.45,R_.z-2);}}});
/* Raum neu aufbauen, wenn Möbel dazukommen */
function homeRebuild(){const R_=IR.rooms.zuhause;if(!R_)return;const inside=IR.on==='zuhause';if(R_.g){scene.remove(R_.g);R_.g=null;}
  inter=inter.filter(i=>{const x=i.obj?i.obj.position.x:i.x,z=i.obj?i.obj.position.z:i.z;return!(Math.abs(x-R_.x)<R_.w&&Math.abs(z-R_.z)<R_.d);});if(inside){irBuild(R_);R_.g.visible=true;}}
function furnUI(){agShopUI('Möbelkatalog','Zuklappen',()=>Object.keys(FURN).map(k=>{const f=FURN[k],own=(F.furn||{})[k];return{n:f.n+(own?' ✓':''),c:own?'#7dff8a':'#ffc83d',d:f.d,p:own?'Steht schon':f.p+' Gold',ok:()=>!own&&player.gold>=f.p,
  buy:()=>{player.gold-=f.p;F.furn=F.furn||{};F.furn[k]=1;toast(f.n+' aufgestellt!');setTimeout(homeRebuild,0);}};}));}
function chestUI(){F.chest=F.chest||[];agShopUI(`Truhe · ${F.chest.length}/40`,'Zumachen',()=>{const out=[];
  for(const it of F.chest)out.push({n:'Herausnehmen: '+it.name,c:RAR[it.r]?RAR[it.r].c:'#ddd',d:statLines(it).join(', '),p:'Nehmen',ok:()=>invFits(it),buy:()=>{F.chest=F.chest.filter(x=>x!==it);RPG.inv.push(it);}});
  for(const it of RPG.inv)out.push({n:'Einlagern: '+it.name,c:RAR[it.r]?RAR[it.r].c:'#ddd',d:statLines(it).join(', '),p:'Hinein',ok:()=>F.chest.length<40,buy:()=>{RPG.inv=RPG.inv.filter(x=>x!==it);F.chest.push(it);}});
  if(!out.length)out.push({n:'Die Truhe ist leer und dein Rucksack auch.',d:'',p:'—',ok:()=>false,buy:()=>{}});return out;});}
/* ---------- Außen ---------- */
function homeBuild(){const y=H(HOME.x,HOME.z),gy=isFinite(y)?y:0,g=new THREE.Group();g.position.set(HOME.x,gy-.15,HOME.z);g.rotation.y=HOME.ry;world.add(g);HOME.g=g;
  withMdl('haus_spieler',()=>{if(HOME.g!==g)return;g.add(mdlClone('haus_spieler'));});
  if(typeof k5Clear==='function')try{k5Clear(HOME.x,HOME.z+3,15);}catch(e){}
  blockers.push({x0:HOME.x-4.8,x1:HOME.x+4.8,z0:HOME.z-3.8,z1:HOME.z+3.7});
  const sign=labelSprite(F.house?'Zu Hause':'Zu verkaufen · 8000 Gold',F.house?'#ffe27a':'#ff9a7a',300);sign.position.set(HOME.x+5.7,gy+3.1,HOME.z+4.4);sign.scale.multiplyScalar(.6);world.add(sign);HOME.sign=sign;
  inter.push({x:HOME.x,z:HOME.z+5,r:2.8,get label(){return F.house?'Nach Hause gehen':'Haus kaufen (8000 Gold)';},fn:()=>{
    if(!F.house){agShopUI('Häuschen am Fluss','Lieber nicht',()=>[{n:'Haus kaufen',c:'#ffe27a',d:'Mit Lagertruhe und Trophäenwand. Möbel kaufst du drinnen im Katalog.',p:HOME.price+' Gold',ok:()=>player.gold>=HOME.price,
      buy:()=>{player.gold-=HOME.price;F.house=1;F.furn=F.furn||{};toast('Das Haus gehört jetzt dir!');if(typeof agBanner==='function')agBanner('ZUHAUSE','Häuschen am Fluss','#ffe27a',3);setTimeout(()=>{$('shopP').hidden=true;state='play';if(HOME.sign){world.remove(HOME.sign);const sg=labelSprite('Zu Hause','#ffe27a',300);sg.position.copy(HOME.sign.position);sg.scale.copy(HOME.sign.scale);world.add(sg);HOME.sign=sg;}},50);}}]);return;}
    IR.rooms.zuhause.out={x:HOME.x,z:HOME.z+5.6,ry:0};enterRoom('zuhause');}});}
{const _ba=buildAll;buildAll=function(...a){const r=_ba(...a);try{homeBuild();}catch(e){console.error(e);}return r;};}
/* Auf der Karte: Wanda, das Haus und der Miezomat */
MAP_POI.push(['Anglerin Wanda',ANGLER.x,ANGLER.z,'town'],['Häuschen am Fluss',HOME.x,HOME.z,'town'],['Miezomat',MZ.x,MZ.z,'city']);
