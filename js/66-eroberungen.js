/* Der Fluch der Sonnenfratze — 66-eroberungen.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Drei weitere Eroberungen (System aus 64-eroberung) =====
   ⚑ Das Koboldnest am Glutpass (Südwesten, ab Stufe 26): nach der Glutkönigin, vor dem Pakt von Aschwend.
   ⚑ Die Dösbucht (Westrand, ab Stufe 45): eine verschlafene Hafenstadt an einer türkisen Lagune, mit Stelzenhäusern, Stegen, Taverne auf dem Wasser,
     Piratenschiff, Leuchtturm und Wrack. Die Kobold-Schmugglerbande „Salzratten“ hat sie besetzt. Nach dem Bergtitan, vor dem Leviathan.
   ⚑ Die gefallene Sternwarte (Nordwesten, ab Stufe 58): nach dem Sternenfresser, vor dem Unding. Vega schickt dich hin.
   Gegner in diesen Eroberungen wachsen mit deinem Schaden, damit sie zur Stufe passen. */
const pdNow=()=>Math.max(1,totalDmg()*dmgMul());
/* Gegner nach Schaden skalieren (statt nach Region) */
{const _ce=cqEnemy;cqEnemy=function(d,kind,x,z,o){if(!d.pdK)return _ce(d,kind,x,z,o);const e=d.mk(kind,x,z);if(!e)return null;
  const k=d.pdK*(kind==='boss'?1:kind.endsWith('c')?2.2:1);e.hp=e.max=Math.round(pdNow()*k);e.dmg=d.dmg+(kind.endsWith('c')||kind==='boss'?1:0);
  e.xp=Math.max(e.xp||20,Math.round(xpNeed(player.lv)*.03));e.gold=Math.max(e.gold||10,d.lv*3);Object.assign(e,{noRespawn:1,cq:d.id,aggro:0,aggroT:0},o||{});if(e.speed)e.speed*=1.05;return e;};}
function cqTalkObj(d,n){dialog(say(n,cqObj(d)));}
function cqOnce(d,n,lines,after){if(cqS(d.id)>=1)return false;if(player.lv<d.lv){dialog([[n,lines.wait],[n,`Komm mit Stufe ${d.lv} wieder.`]]);return true;}
  dialog(lines.go,()=>{cqSet(d.id,1);if(typeof questBanner==='function')questBanner('Eroberung',d.n);toast('Neue Eroberung: '+d.n);if(after)after();});return true;}
const bP=(g,geo,mat,x,y,z,sx,sy,sz)=>P(geo,mat,g,x,y,z,sx,sy,sz);

/* ===================== ⚑ DAS KOBOLDNEST AM GLUTPASS ===================== */
const KN=cqDef({id:'nest',n:'Das Koboldnest',shN:'am Koboldnest',tag:'Glutpass im Südwesten',x:-880,z:1250,r:40,res:58,lv:26,gold:2500,col:0xff6a10,hold:55,sh:[0,-60],
  giver:'brikka',giverN:'Zwergin Brikka am Glutpass',bossN:'Kobold-Schmiedin Zunderzwick',bossHp:7,bossAt:[0,-6],fl:[0,8],pdK:7,dmg:2,
  open:()=>(F.c3|0)>=5,
  camps:[{n:'Die Schlackehalde',x:-26,z:-14,e:[['g',0,0],['g',3,2],['g',-3,2],['g',0,-3]]},{n:'Das Kohlenlager',x:26,z:-12,e:[['g',0,0],['g',3,-2],['g',-2,3],['gc',0,3]]},
    {n:'Die Glutgrube',x:0,z:28,e:[['g',0,0],['g',-3,-2],['g',3,-1],['gc',0,4],['g',-4,3]]}],
  waves:[{at:3,e:[['g',6]]},{at:20,e:[['g',6],['gc',1]]},{at:38,e:[['g',7],['gc',2]]}],
  mk:(k,x,z)=>{const e=goblinE(x,z,'glut');e.bs*=k==='boss'?2.6:k==='gc'?1.7:1.2;e.g.scale.setScalar(e.bs);e.r*=k==='boss'?2.6:1.3;e.hitY*=k==='boss'?2.6:1.3;e.dmg=2;
    if(k==='boss'){e.mini='Zunderzwick';const T={eye:0xffd84a,halo:0xff7a1a,fx:0xff6a10};try{e.sk={k:'glut',T,eyes:skEyes(e,T),crown:skCrown(e,'glut'),t:0};}catch(_){}
      const hm=new THREE.Group();hm.position.set(.7,1.2,.3);e.g.add(hm);P(G.cyl,M('knHandle',()=>lam({color:0x5a3a20})),hm,0,0,0,.06,1.1,.06);P(G.box,M('knHead',()=>lam({color:0x3a3a40,emissive:0x2a0800})),hm,0,.6,0,.5,.3,.3);
      P(G.box,M('knApron',()=>lam({color:0x4a2a18})),e.g,0,1.05,.42,.7,.8,.05);}return e;},
  build:(g,d)=>{const done=cqS(d.id)>=5,gy=(x,z)=>cqGY(d.x+x,d.z+z),rock=M('knRock',()=>lam({color:0x4a3a3a,flatShading:true})),lava=basic(0xff6a10),iron=M('knIron',()=>lam({color:0x2a2a30}));
    /* Felswände der Schlucht */
    for(let i=0;i<46;i++){const a=i/46*TAU;if(Math.abs(Math.cos(a))>.96)continue;const rr=d.r+R(3,9),x=Math.sin(a)*rr,z=Math.cos(a)*rr;const s=R(4,8);const m=P(G.dode||G.oct,rock,g,x,gy(x,z)+s*.4,z,s,s*R(.9,1.6),s);m.rotation.set(R(0,3),R(0,3),R(0,3));}
    /* die alte Drachenschmiede */
    const fx=0,fz=0,y0=gy(fx,fz);P(G.box,rock,g,fx,y0+1.5,fz,9,3,6);P(G.box,rock,g,fx-3,y0+6,fz-1.5,2.6,8,2.6);P(G.box,lava,g,fx,y0+3.05,fz,7,.1,4);
    const fl=glow(0xff6a10,done?4:9);fl.position.set(fx,y0+4,fz);g.add(fl);flick.push(fl);props.push({x:d.x+fx,z:d.z+fz,r:5});
    for(const[x,z]of[[6,4],[-6,4]]){P(G.box,iron,g,x,gy(x,z)+.5,z,1.6,1,.8);P(G.box,iron,g,x,gy(x,z)+1.1,z,2.2,.3,.9);}
    /* Lavarisse */
    for(let i=0;i<14;i++){const x=R(-30,30),z=R(-30,30);if(Math.hypot(x,z)<8)continue;const c=P(G.box,lava,g,x,gy(x,z)+.06,z,R(.3,.6),.05,R(3,7));c.rotation.y=R(0,PI);}
    /* Lager: Kobolddzelte und Feuer */
    for(const c of d.camps){for(let k=0;k<3;k++){const a=k/3*TAU+.6,x=c.x+Math.sin(a)*6,z=c.z+Math.cos(a)*6;const t=P(G.cone4,M(done?'knTentB':'knTent',()=>lam({color:done?0x6a8ab0:0x8a2a1a})),g,x,gy(x,z)+1.3,z,2.1,2.6,2.1);t.rotation.y=a;}
      const f=glow(done?0xffb060:0xff5a10,3.2);f.position.set(c.x,gy(c.x,c.z)+1,c.z);g.add(f);flick.push(f);P(G.oct,lava,g,c.x,gy(c.x,c.z)+.3,c.z,.9,.5,.9);}
    /* Fahne */
    const fp=new THREE.Group();fp.position.set(d.fl[0],gy(d.fl[0],d.fl[1]),d.fl[1]);g.add(fp);P(G.cyl,iron,fp,0,4,0,.15,8,.15);
    const cl=P(G.box,M(done?'rsFlagB':'knFlagR',()=>lam({color:done?0x3a7aff:0xff5a10,emissive:done?0x0a1a4a:0x4a1000})),fp,1.3,7,0,2.6,1.6,.06);
    d.flagUp=on=>{cl.material=M(on?'rsFlagB':'knFlagR',()=>lam({color:on?0x3a7aff:0xff5a10,emissive:on?0x0a1a4a:0x4a1000}));};},
  friends:(d)=>{const v=namedVillager(d.x+6,d.z+8,25,1.05,v=>{P(G.cone,M('brikkaH',()=>lam({color:0xb8862a})),v,0,2.2,0,.5,.5,.5);});npc('brikka_s','Zwergin Brikka',v,()=>knShop());d.npcs.push('brikka_s');},
  won:()=>dialog([['Zwergin Brikka','(stapft durch die Asche) Meine Schmiede! Meine echte, alte Drachenschmiede! Und kein einziger Kobold drin. Na gut, einer. Der schläft.'],
    ['Zwergin Brikka','Ab heute schmiede ich hier. Drachenglut-Klingen, scharf genug, um einen Schatten zu rasieren. Komm vorbei, wenn du Gold hast.'],
    [N.nar,'Am Abend kommt ein Bote in rot-goldener Livree den Pass heraufgekeucht. Bürgermeister Quirin will dich sprechen. Dringend.']])});
function knShop(){const t=Math.max(6,Math.min(13,Math.round(player.lv/3)));agShopUI('Brikkas Drachenschmiede','Weitergehen',()=>[
  {n:'Drachenglut-Klinge',c:RAR[2].c,d:'Epische Waffe, in Drachenfeuer gehärtet.',p:'4000 Gold',ok:()=>player.gold>=4000,buy:()=>{player.gold-=4000;addItem(makeItem(t,2,'stab'));}},
  {n:'Schuppenpanzer',c:RAR[2].c,d:'Epische Rüstung aus alten Drachenschuppen.',p:'4000 Gold',ok:()=>player.gold>=4000,buy:()=>{player.gold-=4000;addItem(makeItem(t,2,'robe'));}},
  {n:'Heiltrank',d:'Ein Trank mehr im Gürtel.',p:'120 Gold',ok:()=>player.gold>=120,buy:()=>{player.gold-=120;player.pots++;}}]);}
function talkBrikka(){const n='Zwergin Brikka',s=cqS('nest');
  if(s>=5){knShop();return;}
  if(cqOnce(KN,n,{wait:'Kobolde! Hunderte! In meiner Schmiede! Die alte Drachenschmiede am Glutpass. Mit deiner Stufe wirst du da gegrillt.',
    go:[[n,'Halt, Großer! Du bist der, der die Glutkönigin erledigt hat? Dann hör zu.'],[n,'Ich bin Brikka, Schmiedin. Seit Ignara weg ist, haben sich ihre Glutkobolde in der alten Drachenschmiede am Glutpass eingenistet. Meine Schmiede! Also, die ich haben wollte.'],
      [n,'Drei Lager haben sie: Schlackehalde, Kohlenlager, Glutgrube. Und ihre Anführerin Zunderzwick schmiedet aus meinem Amboss Kobold-Kronen. KOBOLD-KRONEN!'],
      [n,'Räum die Lager, verhau Zunderzwick und stell deine Fahne auf. Die Kobolde werden wiederkommen, also halt durch.'],[N.fen,'Eine Schmiede für eine Schmiedin. Klingt fair.']]}))return;
  cqTalkObj(KN,n);}
{const _ba=buildAll;buildAll=function(...a){const r=_ba(...a);try{const v=namedVillager(KN.x+42,KN.z-62,25,1.05,v=>{P(G.cone,M('brikkaH',()=>lam({color:0xb8862a})),v,0,2.2,0,.5,.5,.5);});
  npc('brikka','Zwergin Brikka',v,()=>talkBrikka());}catch(e){console.error(e);}return r;};}
/* Der Pakt beginnt erst nach dem Koboldnest */
{const _pt=pkTick;pkTick=function(){if(F&&!F.pk&&(F.c3|0)>=5&&cqS('nest')<5&&!nhLater(4))return;return _pt.apply(this,arguments);};}

/* ===================== ⚑ DIE DÖSBUCHT ===================== */
/* Die Lagune: ein neuer, seichter See am Westrand (Wasser, Schilf und Angeln kommen vom Seen-System) */
const DB={L:[-1385,800,195],li:LAKES.length,pl:[],light:null,beam:null,flags:[]};LAKES.push(DB.L);LAKE_L=null;
REG.push({n:'Die Dösbucht',x:-1330,z:800,r:235,top:'#1e6ae0',mid:'#6ad0ff',bot:'#fff0c8',sc:'#fffbe8',sp:.25,st:0,fog:'#a0e4f0',fn:120,ff:480,gr:[.13,.42,.66]});
{const r=REG[REG.length-1];for(const k of['top','mid','bot','sc','fog'])r['c'+k]=new THREE.Color(r[k]);}
REGSTR.push({hp:4.5,dm:2,sp:1.15,rw:3});
regionTier=function(x,z){return([1,2,3,4,3,4,4,5][domReg(x,z)]||3)+(F.zor?1:0);};
FISH.push({id:'papagei',n:'Lagunen-Papageifisch',m:'f_barsch',c:0x3ae0c0,f:0xff7ad0,r:1,w:'see'+DB.li,kg:[.6,2.8],e:'heal1',v:22},
  {id:'sonnenflunder',n:'Sonnenflunder',m:'f_flunder',c:0xffd060,f:0xff8a3a,r:2,w:'see'+DB.li,kg:[1,4],e:'regen',v:40});
/* begehbare Stege: der Spieler steht auf ihnen statt am Lagunengrund */
{const _h=Hm;Hm=function(x,z){const h=_h(x,z);if(x<-1100&&x>-1560&&DB.pl.length)for(const p of DB.pl)if(x>p.x0&&x<p.x1&&z>p.z0&&z<p.z1)return isFinite(h)?Math.max(h,p.y):p.y;return h;};}
const DBM={wood:()=>M('dbWood',()=>lam({color:0x9a6a3a})),dark:()=>M('dbWoodD',()=>lam({color:0x5a3a22})),thatch:()=>M('dbThatch',()=>lam({color:0xd8b060})),
  wall:i=>M('dbWall'+i,()=>lam({color:[0x5ad8c8,0xff8a6a,0xffd86a,0x8ab8ff,0xc8a0ff][i%5]})),leaf:()=>M('dbLeaf',()=>lam({color:0x3aa848,side:THREE.DoubleSide})),
  trunk:()=>M('dbTrunk',()=>lam({color:0x8a6a40})),sail:()=>M('dbSail',()=>lam({color:0xf4ead0,side:THREE.DoubleSide})),rope:()=>M('dbRope',()=>lam({color:0xc8a878}))};
function dbPalm(g,x,z,s){if(typeof hsBlocked==='function'&&hsBlocked(x,z))return;const y=cqGY(x,z);if(!isFinite(y))return;const lean=R(0,TAU),bend=R(.15,.35);let px=x,pz=z,py=y;
  for(let k=0;k<6;k++){const nx=px+Math.sin(lean)*bend*s,nz=pz+Math.cos(lean)*bend*s,ny=py+1.2*s;const c=P(G.cyl,DBM.trunk(),g,(px+nx)/2,(py+ny)/2,(pz+nz)/2,.28*s*(1-k*.08),1.25*s,.28*s*(1-k*.08));
    c.rotation.set(Math.cos(lean)*bend*.8,0,-Math.sin(lean)*bend*.8);px=nx;pz=nz;py=ny;}
  for(let k=0;k<7;k++){const a=k/7*TAU+R(-.2,.2),L=R(2.6,3.4)*s;const lf=P(G.box,DBM.leaf(),g,px+Math.sin(a)*L*.42,py-.55*s,pz+Math.cos(a)*L*.42,.75*s,.06,L);lf.rotation.set(.6,a,0);lf.rotation.order='YXZ';}
  P(G.sph,M('dbNut',()=>lam({color:0x5a3a1a})),g,px,py-.35*s,pz,.28*s);props.push({x,z,r:.6});}
function dbPlat(x0,x1,z0,z1,y){DB.pl.push({x0,x1,z0,z1,y});}
function dbDeck(g,x0,x1,z0,z1,y,posts){const w=x1-x0,dd=z1-z0;P(G.box,DBM.wood(),g,(x0+x1)/2,y-.15,(z0+z1)/2,w,.3,dd);dbPlat(x0,x1,z0,z1,y);
  const st=posts||6;for(let i=0;i<=1;i++)for(let k=0;k<=st;k++){const px=x0+(w>dd?k/st*w:i*w),pz=z0+(w>dd?i*dd:k/st*dd),gy=cqGY(px,pz),h=y-gy+1;P(G.cyl,DBM.dark(),g,px,gy+h/2-1,pz,.22,h,.22);}}
function dbHouse(g,x,z,y,i,face){const h=new THREE.Group();h.position.set(x,y,z);h.rotation.y=face||0;g.add(h);
  P(G.box,DBM.wall(i),h,0,1.6,0,4.6,3.2,4);P(G.box,DBM.dark(),h,0,.05,0,5.4,.1,4.8);const rf=P(G.cone4,DBM.thatch(),h,0,4.4,0,4.4,2.4,4.2);rf.rotation.y=PI/4;
  P(G.box,M('dbDoor',()=>lam({color:0x4a2a18})),h,0,1.1,2.02,1,2.1,.06);for(const sx of[-1.5,1.5])P(G.cyl,M('dbWin',()=>basic(0xfff0a0)),h,sx,2,2.02,.35,.05,.35).rotation.x=PI/2;
  const l=glow(0xffc870,1.4);l.position.set(1.9,2.6,2.3);h.add(l);}
function dbBunting(g,a,b,y,n){const dx=b[0]-a[0],dz=b[1]-a[1],cols=[0xff5a5a,0xffd040,0x3ad8c8,0x8a7aff];
  for(let k=0;k<n;k++){const t=(k+.5)/n,sag=Math.sin(t*PI)*.8;const f=P(G.cone4,M('dbBunt'+k%4,()=>lam({color:cols[k%4],side:THREE.DoubleSide})),g,a[0]+dx*t,y-sag,a[1]+dz*t,.3,.5,.05);f.rotation.x=PI;f.rotation.y=Math.atan2(dx,dz);}}
const DBC=[-1180,800];/* v4.5.1: Lagune größer, Stadt direkt am Ufer */
const DBQ=cqDef({id:'bucht',n:'Die Dösbucht',shN:'der Dösbucht',tag:'Lagune am Westrand',x:DBC[0],z:DBC[1],r:100,res:120,lv:45,gold:9000,col:0x3ad8c8,hold:60,sh:[60,0],
  giver:'ebba',giverN:'Hafenwirtin Ebba am Ostweg zur Bucht',bossN:'Kapitänin Krake-Kora',bossHp:8,bossAt:[22,0],fl:[30,-6],pdK:8,dmg:3,
  open:()=>(F.c6|0)>=2||nhLater(7),
  camps:[{n:'Das Wrack',x:-30,z:95,e:[['s',0,0],['s',3,2],['s',-3,3],['sc',0,-4]]},{n:'Der Leuchtturm',x:-37,z:-109,e:[['s',0,0],['s',3,-2],['s',-3,2],['sc',2,4]]},
    {n:'Der Stelzenmarkt',x:4,z:62,e:[['s',0,0],['s',4,2],['s',-4,1],['sc',0,5],['s',2,-4]]}],
  waves:[{at:3,e:[['s',6]]},{at:22,e:[['s',6],['sc',2]]},{at:42,e:[['s',7],['sc',3]]}],
  mk:(k,x,z)=>{if(k==='sc'){const e=knightE(x,z,true,1);e.name='Salzratten-Bootsmann';return e;}const e=goblinE(x,z,'gruen');const big=k==='boss';e.bs*=big?2.7:1.35;e.g.scale.setScalar(e.bs);e.r*=big?2.7:1.35;e.hitY*=big?2.7:1.35;
    const band=P(G.cyl,M('dbBand',()=>lam({color:0xd02a2a})),e.g,0,1.95,0,.62,.22,.6);P(G.box,M('dbPatch',()=>basic(0x111111)),e.g,.22,1.72,.56,.2,.16,.03);
    if(big){e.mini='Krake-Kora';band.visible=false;const hat=M('dbHat',()=>lam({color:0x1a1a22}));P(G.cyl,hat,e.g,0,2.15,0,.95,.12,.85);const tri=P(G.cone,hat,e.g,0,2.5,0,.6,.7,.6);
      P(G.box,M('dbGoldT',()=>lam({color:0xffc83d,emissive:0x4a3000})),e.g,0,2.55,.45,.25,.25,.04);P(G.box,M('dbCoat',()=>lam({color:0x6a1a3a})),e.g,0,.8,0,1.2,1.2,.9);
      for(let i=0;i<6;i++){const a=-1+i*.4;const t=P(G.cone,M('dbTent',()=>lam({color:0x9a4ab0})),e.g,Math.sin(a)*.3,1.25,.45+Math.cos(a)*.05,.08,.7,.08);t.rotation.x=PI+.3;}
      const T={eye:0xd8ff6a,halo:0x7dff4a,fx:0x9aff5a};try{e.sk={k:'gruen',T,eyes:skEyes(e,T),crown:null,t:0};}catch(_){}}
    return e;},
  build:(g,d)=>{DB.pl.length=0;DB.flags=[];const done=cqS(d.id)>=5,[lx,lz,lr]=DB.L,WL=(LAKE_L&&isFinite(LAKE_L[DB.li]))?LAKE_L[DB.li]:cqGY(lx,lz)+1.9;
    g.position.set(0,0,0);/* Gruppe in Weltkoordinaten */
    /* türkises Lagunenwasser über dem normalen Seewasser */
    const tq=new THREE.Mesh(new THREE.CircleGeometry(lr*.9,48),new THREE.MeshBasicMaterial({color:0x3ae8d8,transparent:true,opacity:.42,depthWrite:false}));tq.rotation.x=-PI/2;tq.position.set(lx,WL+.04,lz);tq.renderOrder=2;g.add(tq);
    const sand=new THREE.Mesh(new THREE.RingGeometry(lr*.9,lr*1.04,48),new THREE.MeshBasicMaterial({color:0xf8e8b0,transparent:true,opacity:.55,depthWrite:false,side:THREE.DoubleSide}));sand.rotation.x=-PI/2;sand.position.set(lx,WL+.08,lz);g.add(sand);
    const shoreY=cqGY(lx+lr+4,lz),DY=Math.max(WL+1.4,shoreY+.15);DB.dy=DY;
    /* Hauptsteg mit Taverne am Ende */
    const sx0=lx+lr+6;dbDeck(g,lx+40,sx0,lz-2.2,lz+2.2,DY,12);dbDeck(g,lx+26,lx+44,lz-8,lz+8,DY,4);
    const tv=new THREE.Group();tv.position.set(lx+35,DY,lz);g.add(tv);P(G.box,DBM.wall(0),tv,0,2,0,9,4,9);const tr=P(G.cone4,DBM.thatch(),tv,0,5.6,0,8.4,3.4,8.4);tr.rotation.y=PI/4;
    P(G.box,M('dbSign',()=>lam({color:0x5a3a22})),tv,5,3,0,.2,1.2,3);for(const[x,z]of[[-4.6,4.6],[4.6,4.6],[-4.6,-4.6],[4.6,-4.6]]){const l=glow(0xffb860,1.6);l.position.set(x,3.6,z);tv.add(l);}
    props.push({x:lx+35,z:lz,r:5.2});
    /* Seitenstege mit Stelzenhäusern */
    for(const[s,zo]of[[1,-36],[-1,36]]){const z0=lz+zo;dbDeck(g,lx+58,sx0+2,z0-1.8,z0+1.8,DY,10);
      for(let k=0;k<3;k++){const hx=lx+70+k*22,hz=z0+s*-7.5;dbDeck(g,hx-3.2,hx+3.2,Math.min(hz,z0)-3.2,Math.max(hz,z0)+3.2,DY,2);
        dbHouse(g,hx,hz+s*-.5,DY,k+(s>0?0:3),s>0?PI:0);props.push({x:hx,z:hz,r:3});
        /* Hängematte */
        const hm=P(G.box,M('dbHam',()=>lam({color:0xff8a6a,side:THREE.DoubleSide})),g,hx+5,DY+.9,z0+s*-3,.9,.08,2.6);hm.rotation.z=.08;}
      dbBunting(g,[lx+60,z0],[sx0,z0],DY+4,14);}
    /* Hafenplatz an Land */
    const px=DBC[0]+18,pz=DBC[1];P(G.box,DBM.wood(),g,px,cqGY(px,pz)+.08,pz,22,.16,30);for(let i=0;i<5;i++){const x=px-8+i*4,z=pz+R(-12,12);P(G.cyl,M('dbBarrel',()=>lam({color:0x7a4a22})),g,x,cqGY(x,z)+.7,z,.6,1.4,.6);}
    for(let i=0;i<6;i++){const x=px+R(-9,9),z=pz+R(-13,13);P(G.box,DBM.wood(),g,x,cqGY(x,z)+.5,z,1,1,1);}
    /* Marktstände */
    for(let k=0;k<4;k++){const x=DBC[0]+4+k*7,z=DBC[1]+62;const y=cqGY(x,z);P(G.box,DBM.wood(),g,x,y+.6,z,4,1.2,2);const aw=P(G.box,DBM.wall(k+1),g,x,y+2.8,z,4.4,.12,2.6);aw.rotation.x=.2;
      for(const sx of[-1.9,1.9])P(G.cyl,DBM.dark(),g,x+sx,y+1.5,z-1,.08,3,.08);}
    /* Leuchtturm auf der Felsnase */
    {const x=DBC[0]-53,z=DBC[1]-111,y=cqGY(x,z);const rk=M('dbRock',()=>lam({color:0x8a8a90,flatShading:true}));P(G.dode||G.oct,rk,g,x,y,z,7,4,7);
      for(let k=0;k<6;k++)P(G.cyl,k%2?M('dbWhite',()=>lam({color:0xf4f4f4})):M('dbRed',()=>lam({color:0xd03a2a})),g,x,y+3+k*2.2,z,1.8-k*.12,2.2,1.8-k*.12);
      P(G.cyl,M('dbLamp',()=>basic(0xfff2a0)),g,x,y+17,z,1.1,1.6,1.1);P(G.cone,M('dbRed',()=>lam({color:0xd03a2a})),g,x,y+18.6,z,1.4,1.6,1.4);props.push({x,z,r:2.6});
      const bm=new THREE.Mesh(new THREE.ConeGeometry(4,40,16,1,true),new THREE.MeshBasicMaterial({color:0xfff2a0,transparent:true,opacity:.16,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
      bm.geometry.translate(0,-20,0);bm.rotation.z=PI/2;const piv=new THREE.Group();piv.position.set(x,y+17,z);piv.add(bm);g.add(piv);DB.beam=piv;const ll=glow(0xfff2a0,5);ll.position.set(x,y+17,z);g.add(ll);}
    /* Piratenschiff vor Anker */
    {const x=lx-10,z=lz+34,y=WL;const sh=new THREE.Group();sh.position.set(x,y,z);sh.rotation.y=.5;g.add(sh);const hull=M('dbHull',()=>lam({color:0x5a3018}));
      const h1=P(G.sph,hull,sh,0,.2,0,4.2,2.4,13);P(G.box,DBM.wood(),sh,0,1.9,0,6.2,.3,20);P(G.box,hull,sh,0,3,-8.4,6,2.2,3.6);P(G.box,M('dbStripe',()=>lam({color:0xffd040})),sh,0,1.4,0,8.5,.3,22);
      for(const[mz,mh]of[[3,16],[-3,13]]){P(G.cyl,DBM.dark(),sh,0,1.9+mh/2,mz,.32,mh,.32);for(let k=0;k<2;k++){const s=P(G.box,DBM.sail(),sh,0,5+k*4.6+(mh-13)*.5,mz+.4,7-k*1.6,3.8,.08);s.rotation.x=-.12;}}
      P(G.box,M(done?'rsFlagB':'dbFlagP',()=>lam({color:done?0x3a7aff:0x111111})),sh,1.1,19.2,3,2,1.2,.05);DB.ship=sh;}
    /* Wrack am Nordstrand */
    {const x=DBC[0]-48,z=DBC[1]+96,y=cqGY(x,z);const wr=new THREE.Group();wr.position.set(x,y-1.2,z);wr.rotation.set(.25,-.8,.35);g.add(wr);
      P(G.sph,M('dbHullW',()=>lam({color:0x4a3a2a})),wr,0,0,0,3.6,2,10);const m=P(G.cyl,DBM.dark(),wr,0,5,1,.3,10,.3);m.rotation.z=.5;P(G.box,DBM.sail(),wr,1.5,6,1,.08,3,3).rotation.z=.4;props.push({x,z,r:5});}
    /* Palmen */
    for(let i=0;i<34;i++){const a=R(-1.25,1.25),rr=lr+R(6,26);const x=lx+Math.cos(a)*rr,z=lz+Math.sin(a)*rr*1.05;if(x<lx+lr+34&&[0,-36,36].some(o=>Math.abs(z-lz-o)<10))continue;dbPalm(g,x,z,R(.9,1.25));}
    for(let i=0;i<10;i++){const x=DBC[0]+R(-10,40),z=DBC[1]+R(-40,40);if(Math.abs(x-px)<12&&Math.abs(z-pz)<16)continue;dbPalm(g,x,z,R(.9,1.2));}
    /* Lager-Feuer (Salzratten) */
    if(!done)for(const c of d.camps){const x=d.x+c.x,z=d.z+c.z;const f=glow(0xff8a30,2.6);f.position.set(x,cqGY(x,z)+.9,z);g.add(f);flick.push(f);for(let k=0;k<3;k++){const xx=x+R(-4,4),zz=z+R(-4,4);P(G.box,DBM.wood(),g,xx,cqGY(xx,zz)+.5,zz,1,1,1);}}
    /* Fahne */
    const fx=d.x+d.fl[0],fz=d.z+d.fl[1],fp=new THREE.Group();fp.position.set(fx,cqGY(fx,fz),fz);g.add(fp);P(G.cyl,DBM.dark(),fp,0,5,0,.18,10,.18);
    const cl=P(G.box,M(done?'rsFlagB':'dbFlagP',()=>lam({color:done?0x3a7aff:0x111111})),fp,1.4,9,0,2.8,1.7,.06);P(G.sph,M('dbSkull',()=>basic(0xffffff)),fp,1.4,9,.06,.35,.35,.05).visible=!done;
    d.flagUp=on=>{cl.material=M(on?'rsFlagB':'dbFlagP',()=>lam({color:on?0x3a7aff:0x111111}));};},
  tick:(d,dt)=>{if(DB.beam)DB.beam.rotation.y+=dt*.7;if(DB.ship&&DB.ship.parent){DB.ship.rotation.z=Math.sin(time*.8)*.03;DB.ship.position.y=(DB.dy?0:0)+(LAKE_L?LAKE_L[DB.li]:0)+Math.sin(time*1.1)*.12;}},
  friends:(d)=>{const e=namedVillager(d.x+22,d.z+8,180,1.15,v=>{P(G.cyl,M('ebbaS',()=>lam({color:0x3ad8c8})),v,0,2.25,0,.5,.18,.5);});npc('ebba_t','Hafenwirtin Ebba',e,()=>dbTavern());d.npcs.push('ebba_t');
    const p=namedVillager(d.x+14,d.z-10,30,1.2,v=>{const hat=M('dbHat',()=>lam({color:0x1a1a22}));P(G.cone,hat,v,0,2.4,0,.55,.6,.55);});npc('poekel','Kapitän Pökel',p,()=>dbShop());d.npcs.push('poekel');
    const f=namedVillager(DB.L[0]+DB.L[2]+8,DB.L[1]+5,200,1.1);npc('faehrmann','Fährmann Ole',f,()=>dbFerry());d.npcs.push('faehrmann');},
  won:()=>dialog([['Hafenwirtin Ebba','(rennt über den Steg) Die Fahne! Die Salzratten sind weg! Leute, kommt raus, die Bucht gehört wieder uns!'],
    [N.nar,'Aus den Stelzenhäusern klettern Fischerinnen, Kinder, ein sehr alter Hund. Jemand spielt Akkordeon, schlecht, aber laut.'],
    ['Hafenwirtin Ebba','Und guck mal, was in ihrer Fracht war: Schuppen. So groß wie Wagenräder. Grün, schleimig, und sie riechen nach tiefem Wasser.'],
    [N.fen,'Das ist keine Fischschuppe.'],['Hafenwirtin Ebba','Krötenhafen hat Boote verloren, sagt man. Wenn ich du wäre, würde ich Hafenmeisterin Gesine besuchen. Ole bringt dich mit der Fähre hin.']],
    ()=>{if(typeof questBanner==='function')questBanner('Neue Hauptquest · Kapitel 7','Der Leviathan');toast('Neue Hauptquest: Der Leviathan. Hafenmeisterin Gesine in Krötenhafen wartet.');})});
function dbTavern(){dialog([['Hafenwirtin Ebba','Willkommen im „Dösenden Delfin“! Hier wird gedöst, gegessen und ganz selten gearbeitet.'],['Hafenwirtin Ebba','Setz dich. Der Kokosgrog geht aufs Haus.']],()=>{player.hp=player.maxHp;updHUD();toast('Gut ausgeruht: volle Herzen');});}
function dbShop(){const t=Math.max(8,Math.min(13,Math.round(player.lv/4)));agShopUI('Kapitän Pökels Seekiste','Weitergehen',()=>[
  {n:'Entermesser der Salzratten',c:RAR[3].c,d:'Legendäre Waffe aus der Beute der Salzratten.',p:'14000 Gold',ok:()=>player.gold>=14000,buy:()=>{player.gold-=14000;addItem(makeItem(t,3,'stab'));}},
  {n:'Lagunenmantel',c:RAR[2].c,d:'Epische Rüstung, riecht nach Meer.',p:'7000 Gold',ok:()=>player.gold>=7000,buy:()=>{player.gold-=7000;addItem(makeItem(t,2,'robe'));}},
  {n:'Kokosgrog',d:'Zwei Heiltränke.',p:'300 Gold',ok:()=>player.gold>=300,buy:()=>{player.gold-=300;player.pots+=2;}}]);}
function dbFerry(){if(activeBoss){toast('Nicht mitten im Kampf');return;}dialog([['Fährmann Ole','Nach Krötenhafen? Rüber über den ganzen Kontinent? Mit meiner Fähre geht das schneller, als man denkt. Frag nicht, wie.']],
  ()=>{flash('#9ae8ff',.6);const s=SHRINES.find(x=>x[0]==='Schrein von Krötenhafen');const x=s?s[1]:1185,z=s?s[2]+10:-495;player.pos.set(x,Hm(x,z),z);player.check&&player.check.copy(player.pos);player.vy=0;toast('Angekommen in Krötenhafen');save();});}
function talkEbba(){const n='Hafenwirtin Ebba';if(cqS('bucht')>=5){dbTavern();return;}
  if(cqOnce(DBQ,n,{wait:'Die Dösbucht? Da wohnen jetzt Schmuggler. Kobolde mit Augenklappen! Mit deiner Stufe lachen die dich aus und klauen dir die Stiefel.',
    go:[[n,'Du da! Du bist doch der, der den Titan schlafen gelegt hat! Ich bin Ebba, mir gehört der „Dösende Delfin“ in der Dösbucht. Also, gehörte.'],
      [n,'Die Dösbucht ist die verschlafenste Hafenstadt der Welt. Stelzenhäuser, Hängematten, Kokosgrog. Bis die Salzratten kamen.'],
      [n,'Eine Kobold-Schmugglerbande mit Schiff! Ihre Kapitänin heißt Krake-Kora. Sie haben das Wrack, den Leuchtturm und den Stelzenmarkt besetzt und schmuggeln irgendwas, das nach Tiefsee stinkt.'],
      [n,'Räum ihre drei Lager, versenk die Kapitänin, und stell am Hafenplatz unsere Fahne auf. Dann kommen alle zurück. Und du trinkst umsonst. Für immer.'],[N.fen,'Kokosgrog für immer. Abgemacht.']]}))return;
  cqTalkObj(DBQ,n);}
{const _ba=buildAll;buildAll=function(...a){const r=_ba(...a);try{const x=DBC[0]+72,z=DBC[1]-3;/* v4.5: auf der neuen Hauptstraße */const v=namedVillager(x,z,180,1.15,v=>{P(G.cyl,M('ebbaS',()=>lam({color:0x3ad8c8})),v,0,2.25,0,.5,.18,.5);});
  npc('ebba','Hafenwirtin Ebba',v,()=>talkEbba());}catch(e){console.error(e);}return r;};}
/* Der Leviathan beginnt erst nach der Dösbucht; der Titan-Epilog schickt jetzt in die Bucht */
levOpen=function(){return(F.lev|0)>0||((F.c6|0)>=2&&cqS('bucht')>=5)||nhLater(7);};
{const _te=tiEpilog;tiEpilog=function(){F.c6=2;grant(6000,3000,'Kapitel 6 abgeschlossen: Der Titan hinter dem Berg');updHUD();
  setTimeout(()=>{dialog([[N.nar,'Grauwacht schläft unter den Wolken, das grüne Auge fest geschlossen. Über dem Wachberg leuchtet für eine Nacht ein neuer Stern.'],
    [N.nar,'Am nächsten Morgen wartet eine Frau mit Kopftuch und Holzlöffel vor deiner Tür. Sie riecht nach Kokos und Meer.'],['Hafenwirtin Ebba','Bist du Fennick? Ich komme aus der Dösbucht, ganz im Westen. Ich warte am Weg zur Bucht auf dich. Bitte!']],
    ()=>{if(typeof questBanner==='function')questBanner('Neue Eroberung','Die Dösbucht');toast('Neue Eroberung: Die Dösbucht (Westrand, ab Stufe 45)');save();});},2500);};}

/* ===================== ⚑ DIE GEFALLENE STERNWARTE ===================== */
const SW=cqDef({id:'warte',n:'Die gefallene Sternwarte',shN:'an der Sternwarte',tag:'Nordwesten',x:-1260,z:-660,r:42,res:60,lv:58,gold:14000,col:0x9a6aff,hold:60,sh:[0,62],
  giver:'vega',giverN:'Astronomin Vega an der Sternenakademie',bossN:'Der Splitterwächter',bossHp:7,bossAt:[0,-8],fl:[0,9],pdK:9,dmg:3,
  open:()=>(F.c4|0)>=5||nhLater(9),
  camps:[{n:'Der Kristallgarten',x:-26,z:-16,e:[['w',0,0],['w',3,2],['k',-3,2]]},{n:'Das Observatorium',x:24,z:-14,e:[['k',0,0],['w',3,-2],['kc',-2,3]]},{n:'Der Sternenbrunnen',x:0,z:28,e:[['w',0,0],['k',-3,-2],['w',3,-1],['kc',0,4]]}],
  waves:[{at:3,e:[['w',4],['k',2]]},{at:22,e:[['w',4],['k',2],['kc',1]]},{at:42,e:[['w',5],['k',3],['kc',2]]}],
  mk:(k,x,z)=>{let e;if(k==='boss'){e=VOID.golem(x,z,{name:'Der Splitterwächter'});e.bs*=1.4;e.g.scale.setScalar(e.bs);e.r*=1.4;e.hitY*=1.4;}
    else if(k==='w')e=VOID.wraith(x,z,{});else if(k==='k')e=VOID.skel(x,z,{});else e=VOID.knight(x,z,true,{});e.aggro=0;e.aggroT=0;return e;},
  build:(g,d)=>{const done=cqS(d.id)>=5,gy=(x,z)=>cqGY(d.x+x,d.z+z),st=M('swStone',()=>lam({color:0x7a7890})),cr=M('swCrys',()=>lam({color:0xb08aff,emissive:0x3a1a8a})),y0=gy(0,0);
    P(G.cyl,st,g,0,y0+.4,0,26,.8,26);for(let k=0;k<3;k++)P(G.cyl,st,g,0,y0+.4,0,26.5-k*.1,.8,26.5-k*.1);
    /* zerbrochene Kuppel */
    for(let k=0;k<9;k++){if(k===3||k===4)continue;const a=k/9*PI;const rib=P(G.torus,st,g,0,y0+1,0,9,9,.4);rib.rotation.set(0,a,0);rib.scale.set(9,9,.35);}
    P(G.cyl,st,g,0,y0+2.5,0,9.5,3,9.5);
    /* umgestürztes Fernrohr */
    {const t=P(G.cyl,M('swBrass',()=>lam({color:0xb08a3a,emissive:0x1a1000})),g,4,y0+3,2,1.1,12,1.1);t.rotation.set(.3,0,1.2);props.push({x:d.x,z:d.z,r:9.6});}
    /* Kristalle und schwebende Trümmer */
    for(let i=0;i<22;i++){const a=R(0,TAU),rr=R(14,40),x=Math.sin(a)*rr,z=Math.cos(a)*rr,s=R(.6,1.8);const c=P(G.oct,done?st:cr,g,x,gy(x,z)+s,z,s*.6,s*1.6,s*.6);c.rotation.y=R(0,3);
      if(!done&&i%3===0){const gl=glow(0x9a6aff,2.4);gl.position.set(x,gy(x,z)+s*1.6,z);g.add(gl);}}
    d.rub=[];for(let i=0;i<10;i++){const a=R(0,TAU),rr=R(6,22);const m=P(G.box,st,g,Math.sin(a)*rr,y0+R(6,12),Math.cos(a)*rr,R(.8,2),R(.6,1.4),R(.8,2));d.rub.push({m,y:m.position.y,p:R(0,9)});}
    for(const c of d.camps){const f=glow(done?0x9ad8ff:0x9a6aff,3);f.position.set(c.x,gy(c.x,c.z)+1.4,c.z);g.add(f);P(G.oct,cr,g,c.x,gy(c.x,c.z)+.8,c.z,.8,1.6,.8);}
    const fp=new THREE.Group();fp.position.set(d.fl[0],gy(d.fl[0],d.fl[1])+.8,d.fl[1]);g.add(fp);P(G.cyl,st,fp,0,4,0,.15,8,.15);
    const cl=P(G.box,M(done?'rsFlagB':'swFlagV',()=>lam({color:done?0x3a7aff:0x6a2aaa,emissive:done?0x0a1a4a:0x2a0a4a})),fp,1.3,7,0,2.6,1.6,.06);
    d.flagUp=on=>{cl.material=M(on?'rsFlagB':'swFlagV',()=>lam({color:on?0x3a7aff:0x6a2aaa,emissive:on?0x0a1a4a:0x2a0a4a}));};
    if(done)inter.push({x:d.x+4,z:d.z+2,r:4,label:'Durchs Fernrohr schauen',fn:()=>swLook()});},
  tick:(d,dt)=>{if(d.rub)for(const r of d.rub){r.m.position.y=r.y+Math.sin(time*.8+r.p)*.6;r.m.rotation.y+=dt*.2;}},
  won:()=>dialog([[N4.ve,'(keucht den Berg hinauf, das Notizbuch unterm Arm) Du hast sie zurückerobert! Die alte Sternwarte! Hier oben ist der Himmel so nah, man könnte ihn kitzeln.'],
    [N4.ve,'Lass mich mal durch das Fernrohr … Moment. Da. Wo Nimmersatt geplatzt ist. Siehst du das?'],[N.fen,'Ein Loch im Himmel. Mit karierten Rändern.'],
    [N4.ve,'Komm in die Akademie, sobald du so weit bist. Ich muss nachrechnen. Und dann müssen wir über Dinge reden, die rückwärts bellen.']])});
function swLook(){dialog([[N.nar,'Durch das alte Fernrohr sieht der Himmel aus wie ein Teppich. Und mittendrin, wo Nimmersatt geplatzt ist, wackelt ein kariertes Loch.'],[N.fen,'Es zwinkert. Ich bin mir sicher, es zwinkert.']]);}
/* Vega vergibt die Sternwarte, das Unding beginnt erst danach */
{const _tv=talkVega;talkVega=function(){const n=N4.ve;
  if((F.c4|0)>=5&&!(F.ud|0)&&cqS('warte')<5&&!nhLater(9)){
    if(cqOnce(SW,n,{wait:'Hinter den Frostzacken, im Nordwesten, steht die alte Sternwarte der Akademie. Seit Nimmersatt geplatzt ist, ist sie voller Splitter. Zu gefährlich für deine Stufe.',
      go:[[n,'Fennick! Nimmersatt ist weg, aber seine Splitter nicht. Sie sind auf die alte Sternwarte im Nordwesten gefallen und haben sie besetzt.'],
        [n,'Von dort oben sieht man den ganzen Himmel. Ich muss da hin, irgendetwas stimmt da oben nicht. Aber nicht, solange Leerlinge durch die Kuppel spuken.'],
        [n,'Drei Stellen: der Kristallgarten, das Observatorium und der Sternenbrunnen. Und ein Wächter aus Sternenstein, der alles zusammenhält.'],
        [n,'Räum sie, stell die Fahne der Akademie auf und halt die Splitter fern. Dann schauen wir gemeinsam hindurch.'],[N.fen,'Sternwarte, Splitter, Wächter. Wird gemacht.']]}))return;
    cqTalkObj(SW,n);return;}
  return _tv.apply(this,arguments);};}
/* Leviathan noch gesperrt (Dösbucht fehlt): Gesine und das Questbuch sagen klar, was zu tun ist */
{const _tg=talkGesine;talkGesine=function(){if((F.c6|0)>=2&&!levOpen()){dialog([[N10.ge,'Fennick! Der Titanenbezwinger! Ja, im See stimmt was nicht. Boote verschwinden.'],
    [N10.ge,'Aber ich weiß nicht mal, WAS da unten ist. Die Schmuggler in der Dösbucht ganz im Westen wissen mehr, die handeln mit allem, was aus dem Wasser kommt.'],
    [N10.ge,'Hafenwirtin Ebba wartet am Weg zur Dösbucht. Hilf ihr, dann reden wir über den See.']]);return;}return _tg.apply(this,arguments);};}
{const _ql=questList;questList=function(){const q=_ql();if((F.c6|0)>=2&&!levOpen()&&!(F.lev|0))q.splice(1,0,{t:'Der Leviathan',tag:'Hauptquest · Kapitel 7',done:false,
  d:`Erst die Dösbucht erobern: Hafenwirtin Ebba wartet am Weg zur Bucht ganz im Westen (${cqS('bucht')<1?'Auftrag noch nicht angenommen':cqObj(DBQ)}).`});return q;};}
{const _qt=questTargets;questTargets=function(){const tq=trackedQ();if(tq&&tq.t==='Der Leviathan'&&(F.c6|0)>=2&&!levOpen()){const n=npcs[cqS('bucht')<1?'ebba':''];if(n)return[[n.g.position.x,n.g.position.z]];return[[DBQ.x,DBQ.z]];}return _qt();};}
