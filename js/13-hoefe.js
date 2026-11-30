/* Der Fluch der Sonnenfratze — 13-hoefe.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ================= ERWEITERUNG: HÖFE, ORTE, QUESTS ================= */
{const _ff=freshFlags;freshFlags=function(){return Object.assign(_ff(),{sh:0,shGot:[],kb:0,kbMig:1,pkGot:[],wb:0,mini:[0,0,0,0],sig:0,sigL:[],mn:0,mnGot:[],lh:0,bee:0,beeN:0});};F=freshFlags();}
const PICK={};
const WT=[[500,210],[-300,-300],[320,820],[950,420],[-640,-700]];
const LOSTSHEEP=[[-60,520],[-330,380],[-260,600],[-120,580],[-390,500]];
const PUMPKINS=[[168,-395],[185,-400],[192,-388],[-548,72],[-414,152],[306,-290],[476,320],[-304,-400]];
const ORES=[[1228,672],[1272,680],[1240,700],[1290,660],[1205,655],[1262,712]];
const MINIS=[{n:'Räuberhauptmann Grimmbart',x:632,z:1030,k:'knight',hp:60},{n:'Glutkönig Funkenzahn',x:-1088,z:1095,k:'glut',hp:50},{n:'Brummfrost der Eisyeti',x:-950,z:-1160,k:'frost',hp:70},{n:'Sumpfhexer Quaxl',x:1162,z:-305,k:'gruen',hp:55}];
SHRINES.push(['Schrein von Krötenhafen',1185,-505],['Schrein am Glimmerturm',-960,612],['Schrein der Glitzermine',1210,615],['Schrein am Gasthof',72,472],['Schrein der Schäferei',-150,400]);
MAP_POI.push(['Krötenhafen',1205,-560,'town'],['Glimmerturm',-1000,622,'poi'],['Glitzermine',1250,650,'poi'],['Karawanserei',380,110,'poi'],['Gasthof Zur Krummen Gabel',45,500,'poi'],['Uralte Eiche',-820,-520,'poi'],
 ['Apfelhof',-560,60,'poi'],['Kürbishof',170,-420,'poi'],['Schäferei Wollig',-180,440,'poi'],['Weinberg Rebenhang',850,620,'poi'],['Imkerei Summsel',-1150,300,'poi'],['Kuhhof',-520,330,'poi'],['Knollenhof',-1180,620,'poi']);
SPAWN.push({t:'soot',x:1250,z:650,r:110,max:6});

/* Tiere: Schafe, Kühe, Hühner */
function legsAt(g,mat,pts,h,r){const legs=[];for(const[x,z]of pts){const l=new THREE.Group();l.position.set(x,h,z);g.add(l);P(G.cyl,mat,l,0,-h/2,0,r,h,r);legs.push(l);}return legs;}
function sheepMesh(){const g=new THREE.Group();const w=M('wool',()=>lam({color:0xf4f0e8})),k=M('sheepk',()=>lam({color:0x2a2228}));P(G.sph,w,g,0,.95,0,.62,.52,.85);P(G.sph,w,g,0,1.3,.1,.45,.35,.55);P(G.sph,k,g,0,1.15,.8,.22,.25,.32);
  for(const s of[-1,1])P(G.sph,k,g,s*.2,1.25,.72,.12,.06,.18);const legs=legsAt(g,k,[[-.25,.45],[.25,.45],[-.25,-.45],[.25,-.45]],.6,.06);world.add(g);return{g,legs};}
function cowMesh(){const g=new THREE.Group();const w=M('cowW',()=>lam({color:0xf2eee6})),k=M('cowK',()=>lam({color:0x1a1418})),p=M('cowP',()=>lam({color:0xf0a0a8}));
  P(G.box,w,g,0,1.35,0,1,1,2.1);for(const[x,y,z]of[[.51,1.5,.3],[-.51,1.3,-.5],[.2,1.86,-.6],[-.51,1.5,.6]])P(G.box,k,g,x,y,z,.05,.45,.55);
  P(G.box,w,g,0,1.6,1.25,.6,.6,.7);P(G.box,p,g,0,1.45,1.62,.5,.3,.1);for(const s of[-1,1])P(G.cone,M('horn2',()=>lam({color:0xe8e0c8})),g,s*.35,2,1.2,.06,.35,.06).rotation.z=-s*.8;
  const legs=legsAt(g,k,[[-.35,.8],[.35,.8],[-.35,-.8],[.35,-.8]],.85,.1);world.add(g);return{g,legs};}
function chickenMesh(){const g=new THREE.Group();P(G.sph,M('chickW',()=>lam({color:0xffffff})),g,0,.35,0,.22,.2,.28);P(G.sph,M('chickW',()=>0),g,0,.55,.2,.12);P(G.box,basic(0xe02020),g,0,.69,.2,.03,.08,.1);P(G.cone,basic(0xffa020),g,0,.55,.33,.04,.1,.04).rotation.x=PI/2;
  const legs=legsAt(g,basic(0xffa020),[[-.07,0],[.07,0]],.18,.02);world.add(g);return{g,legs};}
function herd(kind,cx,cz,hw,hd,n){const mk=kind==='sheep'?sheepMesh:kind==='cow'?cowMesh:chickenMesh;for(let i=0;i<n;i++){const m=mk(),x=cx+R(-hw,hw),z=cz+R(-hd,hd);m.g.position.set(x,H(x,z),z);m.g.rotation.y=R(0,6);
  WORLD.crit.push(Object.assign(m,{cx,cz,hw,hd,tx:x,tz:z,t:R(0,4),spd:kind==='chick'?1.6:kind==='cow'?.9:1.2,walk:false}));}}
function fence(cx,cz,w,d){const wd=wdM();const side=(ax,az,bx,bz,gap)=>{const len=Math.hypot(bx-ax,bz-az),n=Math.ceil(len/3);for(let i=0;i<=n;i++){const x=ax+(bx-ax)*i/n,z=az+(bz-az)*i/n;if(gap&&Math.abs(i-n/2)<1)continue;bpart('fpost',G.box,wd,bgroup(x,H(x,z),z,0,0,0),0,.6,0,.15,1.2,.15);
    if(i<n&&!(gap&&Math.abs(i+.5-n/2)<1.2)){const x2=ax+(bx-ax)*(i+.5)/n,z2=az+(bz-az)*(i+.5)/n,ry=Math.atan2(bx-ax,bz-az);for(const yy of[.5,.95])bpart('frail',G.box,wd,bgroup(x2,H(x2,z2)+yy,z2,0,ry,0),0,0,0,.08,.08,len/n);}}};
  const x0=cx-w/2,x1=cx+w/2,z0=cz-d/2,z1=cz+d/2;side(x0,z0,x1,z0);side(x1,z0,x1,z1);side(x1,z1,x0,z1,true);side(x0,z1,x0,z0);}
function hut(x,z,face,o={}){return crookedHouse(x,z,face,Object.assign({noSmoke:Math.random()<.4},o));}
const towards=(x,z,tx,tz)=>Math.atan2(tx-x,tz-z);
function talker(id,nm,x,z,hue,extra,fn){return npc(id,nm,namedVillager(x,z,hue,1.15,extra),fn);}

/* ---------- Orte ---------- */
function kroetenhafen(){const cx=1205,cz=-560;reserve(cx,cz,55);
  for(let i=0;i<8;i++){const a=(i/7-.5)*2.6,r=R(24,34),x=cx+Math.cos(a)*r,z=cz+Math.sin(a)*r;hut(x,z,towards(x,z,cx,cz),{wall:i%2?'wallD':'wallA',roof:'roofTeal'});}
  let sx=cx;for(let k=0;k<90;k++){const x=cx-k;if(H(x,cz)<-.3){sx=x+3;break;}}const wd=wdM();
  for(const pz of[cz-14,cz,cz+14]){P(G.box,wd,world,sx-15,-.15,pz,32,.3,2.6);for(let k=0;k<=30;k+=5)for(const s of[-1,1])P(G.cyl,wd,world,sx-k,-1.2,pz+s*1.2,.15,2.4,.15);
    const b=new THREE.Group();b.position.set(sx-34,-.9,pz+3);b.rotation.y=R(-.3,.3);world.add(b);P(G.box,M('hull',()=>lam({color:0x7a4a2a})),b,0,0,0,1.8,.8,4.4);P(G.cyl,wd,b,0,2.2,.3,.06,3.6,.06);P(G.plane,M('sail',()=>lam({color:0xf0e8d8,side:THREE.DoubleSide})),b,.05,2.4,.3,.02,2.4,1.8).rotation.y=PI/2;(WORLD.boats=WORLD.boats||[]).push(b);}
  for(let r=0;r<3;r++){const x=sx+10,z=cz-24+r*6,gm=bgroup(x,H(x,z),z,0,0,0);for(const s of[-1,1])bpart('rackp',G.cyl,wd,gm,s*1.6,1,0,.07,2,.07);bpart('rackb',G.box,wd,gm,0,2,0,3.4,.08,.08);for(let f=0;f<5;f++)bpart('fish',G.sph,M('fishM',()=>lam({color:0xb8c8d8,emissive:0x101820})),gm,-1.2+f*.6,1.6,0,.12,.4,.05);}
  talker('fiete','Fischer Fiete',sx+7,cz+5,200,v=>P(G.cone,M('sou',()=>lam({color:0xf0c020})),v,0,1.95,0,.45,.3,.45),()=>talkFiete());
  for(let i=0;i<3;i++){const v=villager(sx+R(6,18),cz+R(-20,20),(Math.random()*360)|0);v.position.y=H(v.position.x,v.position.z);}
  sign(cx-2,cz+40,0,'Krötenhafen');lampPost(sx+5,cz-8);lampPost(sx+5,cz+8);chestAt(cx+30,cz-10);}
function glimmerturm(){const cx=-1000,cz=622,y=H(cx,cz);reserve(cx,cz,25);const red=M('lhR',()=>lam({color:0xd02a2a})),wh=M('lhW',()=>lam({color:0xf4f0e8}));
  for(let i=0;i<6;i++)P(G.cyl,i%2?wh:red,world,cx,y+2+i*4,cz,3.4-i*.13,4,3.4-i*.13);P(G.torus,M('iron',()=>new THREE.MeshPhongMaterial({map:T.iron(1),shininess:60})),world,cx,y+24.2,cz,3.2,3.2,1.2).rotation.x=PI/2;
  P(G.cyl,basic(0xffe9a0),world,cx,y+25.6,cz,2,3,2);P(G.cone,red,world,cx,y+28.6,cz,2.6,3,2.6);props.push({x:cx,z:cz,r:3.8});
  WORLD.lhGlow=glow(0xffe080,F.lh>=3?16:2.5);WORLD.lhGlow.position.set(cx,y+25.6,cz);world.add(WORLD.lhGlow);
  const beam=new THREE.Group();beam.position.set(cx,y+25.6,cz);world.add(beam);const bm=P(G.cone,new THREE.MeshBasicMaterial({color:0xfff0a0,transparent:true,opacity:.22,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}),beam,0,0,30,4,60,4);bm.rotation.x=-PI/2;
  beam.visible=F.lh>=3;WORLD.lhBeam=beam;
  hut(cx+15,cz-9,towards(cx+15,cz-9,cx,cz),{wall:'wallA',roof:'roofRed'});
  talker('hella','Leuchtturmwärterin Hella',cx+7,cz-5,10,v=>P(G.cyl,M('mhat',()=>lam({color:0x222222})),v,0,1.85,0,.3,.3,.3),()=>talkHella());}
function glitzermine(){const cx=1250,cz=650;reserve(cx,cz,50);const rk=M('rock',()=>lam({map:T.stone(1),color:0x9a90a8}));
  for(let i=0;i<34;i++){const a=PI+(i/33-.5)*3.6,r=R(16,32),x=cx+Math.sin(a)*r,z=cz+Math.cos(a)*r,s=R(3,9);bpart('mrock',G.dode,rk,bgroup(x,H(x,z)+s*.3,z,R(0,3),R(0,6),0),0,0,0,s,s*R(.7,1.1),s);if(s>4)props.push({x,z,r:s*.8});}
  const ex=cx,ez=cz-13,ey=H(ex,ez),wd=wdM();P(G.box,basic(0x05030a),world,ex,ey+2.4,ez-1,5,4.8,2);for(const s of[-1,1])P(G.box,wd,world,ex+s*2.7,ey+2.6,ez,.5,5.2,.5);P(G.box,wd,world,ex,ey+5.2,ez,6.4,.6,.6);
  P(G.box,M('sgM',()=>lam({map:signTex('Glitzermine')})),world,ex,ey+6.1,ez+.4,4,1,.1);
  for(let k=0;k<12;k++){const z=ez+1+k*2.5,y=H(ex,z);for(const s of[-.6,.6])bpart('mrail',G.box,M('iron',()=>new THREE.MeshPhongMaterial({map:T.iron(1),shininess:60})),bgroup(ex+s,y+.1,z,0,0,0),0,0,0,.1,.1,2.6);bpart('msleep',G.box,wd,bgroup(ex,y+.05,z,0,0,0),0,0,0,1.8,.1,.3);}
  for(const z of[ez+8,ez+20]){const y=H(ex,z);P(G.box,M('cart',()=>lam({color:0x5a4a3a})),world,ex,y+.8,z,1.4,.9,2);P(G.sph,M('ore',()=>lam({color:0x7ad0ff,emissive:0x1a4a6a})),world,ex,y+1.3,z,.7,.4,.9);props.push({x:ex,z,r:1.3});}
  for(let i=0;i<26;i++){const a=PI+(i/25-.5)*3.4,r=R(12,22),x=cx+Math.sin(a)*r,z=cz+Math.cos(a)*r;bpart('mcrys',G.oct,basic([0x7ad0ff,0xff7af0,0xffe27a][i%3]),bgroup(x,H(x,z)+.6,z,R(-.4,.4),R(0,6),R(-.4,.4)),0,0,0,R(.3,.7),R(.8,1.8),R(.3,.7));}
  talker('kuno','Bergmann Kuno',cx+6,cz+8,35,v=>{P(G.cap,M('helm',()=>lam({color:0xd8a020})),v,0,1.62,0,.33,.3,.33);const l=glow(0xfff0a0,1.2);l.position.set(0,1.75,.3);v.add(l);},()=>talkKuno());
  lampPost(cx+9,cz+3);lampPost(cx-9,cz+3);}
function karawanserei(){const cx=380,cz=110;reserve(cx,cz,30);const wl=M('clay',()=>lam({color:0xd8b080}));
  for(const[x0,z0,x1,z1]of[[-20,-20,20,-20],[20,-20,20,20],[-20,-20,-20,20],[-20,20,-5,20],[5,20,20,20]]){const L=Math.hypot(x1-x0,z1-z0),mx=cx+(x0+x1)/2,mz=cz+(z0+z1)/2;const b=P(G.box,wl,world,mx,H(mx,mz)+1.3,mz,Math.abs(x1-x0)+1,2.6,Math.abs(z1-z0)+1);for(let t=0;t<=L;t+=3)props.push({x:cx+x0+(x1-x0)*t/L,z:cz+z0+(z1-z0)*t/L,r:1.1});}
  [[-12,-12,0xd84a2a],[12,-12,0x2a8ad8],[-12,8,0x8a3ad8],[12,8,0xd8b82a]].forEach(([x,z,c])=>{const t=P(G.cone4,M('tent'+c,()=>lam({color:c})),world,cx+x,H(cx+x,cz+z)+2,cz+z,4.2,4,4.2);t.rotation.y=PI/4;props.push({x:cx+x,z:cz+z,r:3.4});});
  stall(cx,cz-6,0,1);stall(cx-6,cz+2,PI/2,3);
  talker('saladin','Händler Saladin',cx+3,cz+3,45,v=>P(G.cyl,M('turban',()=>lam({color:0xf0e8d0})),v,0,1.7,0,.32,.25,.32),()=>dialog([['Händler Saladin','Willkommen in der Karawanserei! Seide aus dem Süden, Gewürze aus dem Osten, Gerüchte von überall.'],['Händler Saladin','Gerücht Nummer eins: Im Südosten gibt es eine Mine voller Kristalle. Gerücht Nummer zwei: Der Leuchtturm am Glimmersee ist seit Wochen dunkel.'],['Händler Saladin','Gerücht Nummer drei ist teuer. Aber ich verrate es dir gratis: Am Gasthof an der Südstraße hängen Steckbriefe.']]));
  chestAt(cx+14,cz+14);lampPost(cx-3,cz+21);lampPost(cx+3,cz+21);}
function gasthof(){const cx=45,cz=500;reserve(cx,cz,22);hut(cx,cz,-PI/2,{w:10,d:9,h:6,big:true,wall:'wallC',roof:'roofRed',noSmoke:false});
  P(G.box,M('sgG',()=>lam({map:signTex('Zur Krummen Gabel')})),world,cx-7,H(cx-7,cz-5)+3.4,cz-5,.1,.8,3.2);
  const st=grp(cx+4,cz+16,0);P(G.box,wdM(),st,0,1.6,0,7,3.2,4);P(G.box,M('rRoofRed',()=>lam({map:T.roofRed(3)})),st,0,3.6,0,7.6,.3,4.6).rotation.x=.15;props.push({x:cx+4,z:cz+16,r:4});
  P(G.box,M('board',()=>lam({color:0x6a4020})),world,cx-9,H(cx-9,cz+8)+1.8,cz+8,.2,2,3);for(let i=0;i<4;i++)P(G.plane,M('wanted',()=>lam({color:0xf0d8a0})),world,cx-9.12,H(cx-9,cz+8)+1.6+(i%2)*.6,cz+7+i*.6,.5,.65).rotation.y=-PI/2;
  talker('gundel','Wirtin Gundel',cx-8,cz-2,350,null,()=>dialog([['Wirtin Gundel','Die Krumme Gabel! Halber Weg zwischen Butterbühl und Aschenmark. Hier trinkt man, bevor man mutig wird.'],['Wirtin Gundel','Die Gabel über der Tür war mal gerade. Dann kam der Sonnentraum.']]));
  talker('rabea','Kopfgeldjägerin Rabea',cx-10,cz+11,0,v=>P(G.cone,M('khat2',()=>lam({color:0x3a2a1a})),v,0,1.9,0,.5,.4,.5),()=>talkRabea());
  lampPost(cx-7,cz-10);lampPost(cx-7,cz+20);}
function eiche(){const cx=-820,cz=-520,y=H(cx,cz);reserve(cx,cz,22);const b=M('bark',()=>lam({map:T.bark(1,2)}));P(G.tap,b,world,cx,y+15,cz,4.2,30,4.2);
  for(let i=0;i<6;i++){const a=i/6*TAU;const r=P(G.cone6,b,world,cx+Math.sin(a)*4.5,y+1.5,cz+Math.cos(a)*4.5,1.2,6,1.2);r.rotation.set(Math.cos(a)*1.1,0,-Math.sin(a)*1.1);}
  const cm=M('oakC',()=>lam({map:T.bush(1),color:0x7ac07a}));for(let i=0;i<10;i++){const a=i/10*TAU,r=R(4,11);P(G.sph,cm,world,cx+Math.sin(a)*r,y+R(27,36),cz+Math.cos(a)*r,R(7,11),R(5,8),R(7,11));}
  props.push({x:cx,z:cz,r:5});points(150,()=>[cx+R(-25,25),y+R(2,30),cz+R(-25,25)],0xd8ff60,.9);let cd=0;
  inter.push({x:cx,z:cz,r:9,label:'Unter der Eiche rasten',fn:()=>{if(time<cd){toast('Die Eiche raschelt. Später wieder.');return;}cd=time+90;player.hp=player.maxHp;RPG.mp=maxMp();flash('#9aff9a',.4);beep(520,.5,'sine',.06);toast('Die uralte Eiche schenkt dir Kraft');updHUD();}});
  talker('moosbart','Druidin Moosbart',cx+8,cz+7,120,v=>P(G.sph,M('moss',()=>lam({color:0x4a8a3a})),v,0,1.5,-.1,.35),()=>dialog([['Druidin Moosbart','Diese Eiche stand schon hier, als die Sonne noch Beine zum Laufen benutzte.'],['Druidin Moosbart','Setz dich unter ihre Äste, wenn du müde bist. Sie heilt Herz und Mana.']]));}

/* ---------- Höfe ---------- */
function apfelhof(){const cx=-560,cz=60;reserve(cx,cz,14);hut(cx,cz,PI/2,{wall:'wallA',roof:'roofRed'});const tr=M('trunkM',()=>lam({map:T.bark(1,2)})),cr=M('oakC2',()=>lam({map:T.bush(1),color:0x8ad06a}));
  reserve(cx+33,cz,30);fence(cx+33,cz,46,40);
  for(let i=0;i<5;i++)for(let j=0;j<6;j++){const x=cx+15+j*7,z=cz-15+i*7.5,gm=bgroup(x,H(x,z),z,0,R(0,6),0);bpart('atr',G.cyl,tr,gm,0,1.3,0,.22,2.6,.22);bpart('acr',G.sph,cr,gm,0,3.2,0,1.8,1.5,1.8);
    for(let a=0;a<4;a++)bpart('apple',G.sph,basic(0xe02a2a),gm,R(-1.4,1.4),R(2.6,3.8),R(-1.4,1.4),.15,.15,.15);props.push({x,z,r:.4});}
  for(let i=0;i<4;i++){const x=cx+8,z=cz-6+i*3,y=H(x,z);P(G.box,M('crate',()=>lam({color:0x9a7040})),world,x,y+.5,z,1,1,1);P(G.sph,basic(0xe02a2a),world,x,y+1.05,z,.4,.15,.4);}
  talker('pomm','Obstbauer Pomm',cx+6,cz+5,10,v=>P(G.cone,M('strawhat',()=>lam({color:0xe8c050})),v,0,1.95,0,.6,.35,.6),()=>dialog([['Obstbauer Pomm','Äpfel! Rot, rund und nur ein ganz kleines bisschen schief.'],['Obstbauer Pomm','Ottilie vom Kürbishof hat mir einen goldenen Kürbis zwischen die Kisten gelegt. Oder er ist hergerollt. Wer weiß das schon.']]));}
function kuerbishof(){const cx=170,cz=-420;reserve(cx,cz,40);hut(cx-12,cz-6,0,{wall:'wallC',roof:'roofPurple'});const pm=M('pumpM',()=>lam({color:0xff8a20,emissive:0x301000})),stm=M('pstem',()=>lam({color:0x3a6a20}));
  for(let i=0;i<5;i++)for(let j=0;j<10;j++){const x=cx-8+j*3.5+R(-.6,.6),z=cz+18+i*4+R(-.6,.6),gm=bgroup(x,H(x,z),z,0,R(0,6),0),s=R(.5,1);bpart('pump',G.sph,pm,gm,0,.35*s,0,.6*s,.45*s,.6*s);bpart('pstem',G.cyl,stm,gm,0,.75*s,0,.06,.25,.06);}
  fence(cx+8,cz+26,40,24);scarecrow(cx+8,cz+26);
  talker('ottilie','Bäuerin Ottilie',cx-4,cz+4,25,v=>P(G.cone,M('strawhat',()=>lam({color:0xe8c050})),v,0,1.95,0,.6,.35,.6),()=>talkOttilie());}
function schaeferei(){const cx=-180,cz=440;reserve(cx,cz,45);hut(cx-34,cz,PI/2,{wall:'wallA',roof:'roofTeal'});fence(cx+5,cz,60,40);herd('sheep',cx+5,cz,26,16,7+F.shGot.length);
  for(let i=0;i<3;i++)haystack(cx+40,cz-12+i*4);
  talker('wilhelmine','Schäferin Wilhelmine',cx-28,cz+12,160,v=>P(G.cyl,wdM(),v,.45,1.2,0,.04,2.6,.04),()=>talkWilhelmine());}
function weinberg(){const cx=850,cz=620;reserve(cx,cz,42);hut(cx-30,cz,PI/2,{wall:'wallB',roof:'roofRed'});const wd=wdM(),vm=M('vine2',()=>lam({map:T.bush(1),color:0x7ab05a}));
  for(let r=0;r<8;r++)for(let k=0;k<14;k++){const x=cx-12+k*3,z=cz-20+r*5,gm=bgroup(x,H(x,z),z,0,0,0);bpart('vpost',G.box,wd,gm,0,.8,0,.1,1.6,.1);bpart('vleaf',G.sph,vm,gm,0,1.2,0,.9,.6,.5);
    if(k%2)bpart('grape',G.sph,basic(0x6a2a9a),gm,R(-.4,.4),.9,.35,.18,.3,.18);}
  for(let i=0;i<5;i++)P(G.cyl,M('barrel',()=>lam({color:0x7a4a20})),world,cx-24,H(cx-24,cz-8+i*1.7)+.7,cz-8+i*1.7,.65,1.4,.65);
  talker('rebekka','Winzerin Rebekka',cx-22,cz+6,300,null,()=>dialog([['Winzerin Rebekka','Mein Traubensaft heißt „Schiefer Tropfen“. Wer zwei Gläser trinkt, findet die Stadt endlich gerade.'],['Winzerin Rebekka','Seit die Sonne schläft, reifen die Trauben nachts. Sie schmecken nach Sternen. Und ein wenig nach Sumpf.']]));}
function bienenhof(){const cx=-1150,cz=300;reserve(cx,cz,30);hut(cx,cz,PI/2,{wall:'wallD',roof:'roofTeal'});const hv=M('hive',()=>lam({color:0xf0d060})),hw=M('hiveW',()=>lam({color:0xf8f4e8}));
  for(let i=0;i<12;i++){const x=cx+12+(i%4)*4,z=cz-8+Math.floor(i/4)*6,gm=bgroup(x,H(x,z),z,0,R(-.2,.2),0);bpart('hv1',G.box,hv,gm,0,.5,0,1.2,1,1.2);bpart('hv2',G.box,hw,gm,0,1.3,0,1.2,.6,1.2);bpart('hv3',G.cone4,M('rRoofRed',()=>lam({map:T.roofRed(3)})),gm,0,1.9,0,1,.6,1,0,PI/4,0);props.push({x,z,r:.8});}
  points(500,()=>{const x=cx+R(-30,30),z=cz+R(-25,25);return[x,H(x,z)+.35,z];},0xffe060,1);points(300,()=>{const x=cx+R(-30,30),z=cz+R(-25,25);return[x,H(x,z)+.35,z];},0xff70c0,1);
  talker('summsel','Imkerin Summsel',cx+6,cz+5,55,v=>P(G.cyl,M('veil',()=>lam({color:0xf8f4e8,transparent:true,opacity:.6})),v,0,1.6,0,.45,.6,.45),()=>talkSummsel());
  if(F.bee===1)spawnWasps();}
function spawnWasps(){const cx=-1150,cz=300,n=6-F.beeN;for(let i=0;i<n;i++){const e=waspE(cx+R(5,30),H(cx,cz)+R(4,7),cz+R(-15,15));e.onDie=()=>{if(F.bee===1){F.beeN++;toast(`Riesenwespe ${Math.min(6,F.beeN)}/6`);save();}};}}
function waspE(x,y,z){const g=new THREE.Group();g.position.set(x,y,z);world.add(g);const ym=M('waspY',()=>lam({color:0xffc818,emissive:0x302000})),km=M('waspK',()=>lam({color:0x1a1410}));
  P(G.sph,ym,g,0,0,0,.4,.4,.55);P(G.sph,km,g,0,0,-.15,.42,.3,.12);P(G.sph,km,g,0,.05,.45,.25);P(G.cone,km,g,0,0,-.7,.08,.4,.08).rotation.x=-PI/2;
  const wl=new THREE.Group(),wr=new THREE.Group();g.add(wl,wr);const wm=M('waspW',()=>lam({color:0xe0f0ff,transparent:true,opacity:.6,side:THREE.DoubleSide}));P(G.plane,wm,wl,-.6,.25,0,1,.5).rotation.x=PI/2;P(G.plane,wm,wr,.6,.25,0,1,.5).rotation.x=PI/2;
  for(const sx of[-1,1])P(G.sph,basic(0xff3030),g,sx*.12,.12,.62,.07);
  const e=addEnemy(g,{hp:3,r:1,hitY:0,speed:6,type:'bat',home:new THREE.Vector3(x,y,z),wl,wr,ph:R(0,6),noRespawn:1,xp:6,gold:3});return e;}

/* ---------- Gesuchte Schurken ---------- */
function buildMinis(){WORLD.minis=[];MINIS.forEach((m,i)=>{if(F.mini[i])return;const y=H(m.x,m.z);if(!isFinite(y))return;
  const e=m.k==='knight'?knightE(m.x,m.z,true):goblinE(m.x,m.z,m.k);const k=m.k==='knight'?1.4:m.k==='frost'?2.8:2.2;e.bs*=k;e.g.scale.setScalar(e.bs);e.r*=k;e.hitY*=k;
  e.hp=e.max=m.hp*4;e.dmg=2;if(e.speed)e.speed*=1.2;e.xp=70;e.gold=60;e.elite=1;e.noRespawn=1;e.mini=m.n;e.focus=null;const gl=glow(0xffc020,3);gl.position.y=1.5;e.g.add(gl);
  const lab=newSprite(0,7,1.75);setSpriteTex(lab,textTex(m.n,320,80,'bold 30px Georgia','#ffc83d'));world.add(lab);
  e.onDie=()=>{F.mini[i]=1;world.remove(lab);toast(`${m.n} besiegt!`);flash('#ffd080',.4);save();};WORLD.minis.push({e,lab,i});});}

/* ---------- Quest-Gespräche ---------- */
function talkWilhelmine(){const n='Schäferin Wilhelmine';const c=F.shGot.length;
  if(F.sh===0)dialog([[n,'Fünf meiner Schafe sind ausgebüxt! Seit die Welt so groß ist, laufen sie einfach immer weiter.'],[n,'Sie grasen irgendwo rund um den Hof, ein paar hundert Schritte weit. Sprich sie an, dann laufen sie heim. Schafe hören auf freundliche Zauberer.']],()=>{F.sh=1;toast('Neue Quest: Schafe zählen');save();});
  else if(F.sh===1&&c<5)dialog(say(n,`${c} von 5 sind wieder da. Eins, zwei … ach, ich schlafe gleich ein.`));
  else if(F.sh===1)dialog([[n,'Alle fünf! Und keins hat Wolle verloren.'],[N.nar,'Wilhelmine strickt Fennick in Windeseile eine Mütze.']],()=>{F.sh=2;addItem({id:RPG.uid++,slot:'hut',r:2,name:'Wilhelmines Wollmütze',st:{hp:2,regen:20,spd:5},lvl:3,val:90});grant(40,35,'Quest erfüllt: Schafe zählen');});
  else dialog(say(n,'Die Schafe sind brav. Heute jedenfalls.'));}
function talkOttilie(){const n='Bäuerin Ottilie';const c=F.pkGot.length;
  if(F.kb===0)dialog([[n,'Meine goldenen Kürbisse! Acht Stück. Ein Kobold hat sie über die Höfe im ganzen Land verteilt.'],[n,'Drei liegen noch auf meinem Feld. Die anderen bei Pomm auf dem Apfelhof, bei Greta, Hinnerk, Ottokar und Frieda. Sie leuchten, du findest sie.']],()=>{F.kb=1;toast('Neue Quest: Goldene Kürbisse');save();});
  else if(F.kb===1&&c<8)dialog(say(n,`${c} von 8. Goldene Kürbisse rollen gern bergab. Merk dir das.`));
  else if(F.kb===1)dialog([[n,'Alle acht! Daraus mache ich Suppe. Goldene Suppe!'],[N.nar,'Ottilie füllt Fennick drei Flaschen Kürbissaft ab. Sie heilen wie Tränke.']],()=>{F.kb=2;player.pots+=3;grant(45,60,'Quest erfüllt: Goldene Kürbisse');});
  else dialog(say(n,'Nächstes Jahr pflanze ich silberne. Die sind leichter zu finden.'));}
function talkRabea(){const n='Kopfgeldjägerin Rabea';const c=F.mini.filter(Boolean).length;
  if(F.wb===0)dialog([[n,'Neu in der Gegend? Dann lies die Steckbriefe. Vier Schurken, vier Belohnungen.'],[n,'Räuberhauptmann Grimmbart im Räuberlager im Süden. Glutkönig Funkenzahn im Glutlager ganz im Südwesten. Sumpfhexer Quaxl im Sumpflager im Osten.'],[n,'Und Brummfrost, der Eisyeti, oben in den Frostzacken hinter der Leuchtschlucht. Die sind alle zäh. Komm stark wieder.']],()=>{F.wb=1;toast('Neue Quest: Steckbriefe');save();});
  else if(F.wb===1&&c<4)dialog(say(n,`${c} von 4 Steckbriefen erledigt. Die Gesuchten leuchten golden. Du erkennst sie.`));
  else if(F.wb===1)dialog([[n,'Alle vier! Du bist besser als ich. Sag das niemandem.'],[N.nar,'Rabea überreicht Fennick ihren alten Jägerhut.']],()=>{F.wb=2;addItem({id:RPG.uid++,slot:'hut',r:3,name:'Rabeas Jägerhut',st:{hp:3,krit:10,gold:25,spd:6},lvl:5,val:320});grant(120,150,'Quest erfüllt: Steckbriefe');});
  else dialog(say(n,'Ruhige Zeiten. Langweilig, aber ruhig.'));}
function talkBernd(){const n='Turmwächter Bernd';const c=F.sigL.length;
  if(F.sig===0)dialog([[n,'Früher brannten auf allen fünf Wachtürmen Signalfeuer. Dann wurde die Welt so groß, dass niemand mehr hinkam.'],[n,'Dieser Turm hier, der Westturm, der Südturm, der Ostturm und der Nebelturm im Nordwesten. Zünde oben die Feuer an, dann sehen wir wieder alles.']],()=>{F.sig=1;toast('Neue Quest: Signalfeuer');save();});
  else if(F.sig===1&&c<5)dialog(say(n,`${c} von 5 Feuern brennen. Halt einfach die Hand an den Holzstoß.`));
  else if(F.sig===1)dialog([[n,'Alle fünf brennen! Ich sehe Kobolde bis zum Horizont. Herrlich und beunruhigend.'],[N.nar,'Bernd zeichnet dir alles Gesehene in deine Karte ein.']],()=>{F.sig=2;for(const[x,z]of WT)revealAround(x,z,9);grant(60,60,'Quest erfüllt: Signalfeuer');});
  else dialog(say(n,'Die Feuer brennen. Ich zähle die Funken. Es sind sehr viele.'));}
function talkHella(){const n='Leuchtturmwärterin Hella';
  if(F.lh===0)dialog([[n,'Mein Leuchtturm ist dunkel. Das Glimmeröl ist alle, und ohne Licht verirren sich die Fischer auf dem Glimmersee.'],[n,'Fischer Fiete in Krötenhafen hat noch Öl. Der wohnt am Krötensee, ganz im Osten. Ja, ganz am anderen Ende der Welt. Nimm den Besen.']],()=>{F.lh=1;toast('Neue Quest: Das dunkle Leuchtfeuer');save();});
  else if(F.lh===1)dialog(say(n,'Krötenhafen, ganz im Osten am Krötensee. Fiete. Öl. Bitte.'));
  else if(F.lh===2)dialog([[n,'Glimmeröl! Es riecht nach Fisch und Sternenstaub. Perfekt.'],[N.nar,'Hella füllt die Lampe. Ein goldener Strahl wandert über den See.']],()=>{F.lh=3;WORLD.lhBeam.visible=true;WORLD.lhGlow.scale.set(16,16,1);addItem({id:RPG.uid++,slot:'amu',r:2,name:'Hellas Leuchtamulett',st:{mp:6,regen:25,def:5},lvl:4,val:140});grant(70,70,'Quest erfüllt: Das dunkle Leuchtfeuer');});
  else dialog(say(n,'Siehst du den Strahl? Der ist für dich. Und für die Fischer. Hauptsächlich die Fischer.'));}
function talkFiete(){const n='Fischer Fiete';
  if(F.lh===1)dialog([[n,'Glimmeröl für Hella? Die gute Hella! Hier, ein ganzes Fass. Na ja, eine Flasche. Das Fass war zu schwer.']],()=>{F.lh=2;toast('Glimmeröl erhalten');beep(800,.2,'triangle');save();});
  else dialog([[n,'Die Kröten im Krötensee quaken nachts im Takt. Ich glaube, sie proben für etwas.'],[n,'Wer hier angelt, braucht Geduld. Oder einen Blitzzauber. Aber dann sind die Fische gegrillt.']]);}
function talkKuno(){const n='Bergmann Kuno';const c=F.mnGot.length;
  if(F.mn===0)dialog([[n,'Glück auf! Die Glitzermine ist voller Kristalle. Leider auch voller Funkelwichte, die alles klauen.'],[n,'Sechs große Leuchtkristalle liegen draußen vor dem Stollen verstreut. Sammel sie ein, dann schleife ich dir einen Stab daraus.']],()=>{F.mn=1;toast('Neue Quest: Die Glitzermine');save();});
  else if(F.mn===1&&c<6)dialog(say(n,`${c} von 6 Kristallen. Die Wichte sind schneller als sie aussehen.`));
  else if(F.mn===1)dialog([[n,'Sechs! Wunderschön. Gib mir eine Minute. Oder zehn.'],[N.nar,'Kuno schleift die Kristalle zu einem funkelnden Zauberstab.']],()=>{F.mn=2;addItem({id:RPG.uid++,slot:'stab',r:2,name:'Kunos Kristallstab',st:{dmg:3,krit:8,mp:4},lvl:4,val:160});grant(55,40,'Quest erfüllt: Die Glitzermine');});
  else dialog(say(n,'Glück auf! Und pass auf deinen Kopf auf. Hier ist alles niedrig, außer den Preisen.'));}
function talkSummsel(){const n='Imkerin Summsel';
  if(F.bee===0)dialog([[n,'Riesenwespen! Sechs Stück, so groß wie Katzen. Sie klauen meinen Honig und ärgern die Bienen.'],[n,'Bitte verscheuch sie. Mit Zaubern, nicht mit Rauch. Rauch macht die Bienen müde.']],()=>{F.bee=1;F.beeN=0;spawnWasps();toast('Neue Quest: Wespenplage');save();});
  else if(F.bee===1&&F.beeN<6)dialog(say(n,`${F.beeN} von 6. Ich hör sie noch summen. Falsch summen.`));
  else if(F.bee===1)dialog([[n,'Ruhe! Nur noch gutes Summen. Danke!'],[N.nar,'Summsel schenkt Fennick zwei Gläser Honig. Sie heilen wie Tränke.']],()=>{F.bee=2;player.pots+=2;grant(40,45,'Quest erfüllt: Wespenplage');});
  else dialog(say(n,'Probier den Honig. Er schmeckt nach Sommer und ein bisschen nach Abenteuer.'));}
function revealAround(x,z,rc){const a=exArr().split('');const ci=Math.floor((x+1500)/EXC),cj=Math.floor((z+1500)/EXC);for(let j=cj-rc;j<=cj+rc;j++)for(let i=ci-rc;i<=ci+rc;i++){if(i<0||j<0||i>=EXN||j>=EXN||(i-ci)**2+(j-cj)**2>rc*rc)continue;a[j*EXN+i]='1';}F.ex=a.join('');}

/* ---------- Aufbau ---------- */
function buildMore(){WORLD.crit=[];WORLD.boats=[];
  kroetenhafen();glimmerturm();glitzermine();karawanserei();gasthof();eiche();apfelhof();kuerbishof();schaeferei();weinberg();bienenhof();
  farm(-520,330,-PI/2,false,{id:'berta',n:'Kuhbäuerin Berta'},['Meine Kühe geben Milch, die im Dunkeln leuchtet. Seit die Sonne schläft. Sehr praktisch nachts.','Die Kuh mit dem schiefen Horn heißt Quirin. Der Bürgermeister weiß nichts davon.']);
  reserve(-488,320,20);fence(-488,320,24,18);herd('cow',-488,320,9,6,5);
  farm(-1180,620,PI/2,true,{id:'knolle',n:'Kartoffelbauer Knolle'},['Kartoffeln wachsen unter der Erde. Da sieht die schlafende Sonne sie nicht. Deshalb wachsen sie gerade.','Am Glimmersee steht ein Leuchtturm. Seit Wochen dunkel. Hella ist ganz verzweifelt.']);
  herd('chick',760,860,10,10,8);herd('chick',-428,116,5,5,5);herd('chick',1205,-545,8,8,4);
  talker('bernd','Turmwächter Bernd',492,222,215,v=>P(G.cyl,M('iron',()=>new THREE.MeshPhongMaterial({map:T.iron(1),shininess:60})),v,0,1.85,0,.32,.3,.32),()=>talkBernd());
  WT.forEach(([x,z],i)=>{if(F.sigL.includes(i)){const f=glow(0xff7a20,8);f.position.set(x,H(x,z)+11.5,z);world.add(f);flick.push(f);}
    inter.push({x,z,r:6,label:'Signalfeuer entzünden',once:()=>F.sigL.includes(i),fn:()=>{if(F.sig!==1){dialog(say(N.fen,'Ein Holzstoß oben auf dem Turm. Turmwächter Bernd am Wachturm östlich der Stadt weiß bestimmt, wofür.'));return;}
      F.sigL.push(i);const f=glow(0xff7a20,8);f.position.set(x,H(x,z)+11.5,z);world.add(f);flick.push(f);beep(300,.4,'sawtooth',.05);flash('#ff9a40',.3);toast(F.sigL.length>=5?'Alle Signalfeuer brennen! Zurück zu Bernd':`Signalfeuer ${F.sigL.length}/5`);save();}});});
  WORLD.lost=[];LOSTSHEEP.forEach(([x,z],i)=>{if(F.shGot.includes(i)||!isFinite(H(x,z)))return;const m=sheepMesh();m.g.position.set(x,H(x,z),z);m.g.rotation.y=R(0,6);const it={g:m.g,i};WORLD.lost.push(it);
    inter.push({obj:m.g,r:4,label:'Schaf heimschicken',once:()=>F.shGot.includes(i),fn:()=>{if(F.sh!==1){dialog(say(N.fen,'Ein Schaf, ganz allein. Es blökt mich an. Bestimmt gehört es jemandem.'));return;}
      F.shGot.push(i);world.remove(m.g);herd('sheep',-175,440,26,16,1);beep(700,.2,'triangle');toast(`Schaf heimgeschickt ${F.shGot.length}/5`);save();}});});
  PUMPKINS.forEach(([x,z],i)=>{if(F.pkGot.includes(i))return;const g=new THREE.Group();g.position.set(x,H(x,z)+.5,z);world.add(g);P(G.sph,M('gpump',()=>lam({color:0xffc020,emissive:0x704000})),g,0,0,0,.8,.6,.8);P(G.cyl,M('pstem',()=>lam({color:0x3a6a20})),g,0,.6,0,.08,.3,.08);g.add(glow(0xffd040,3.5));pickups.push({g,kind:'pumpkin',id:i,still:1});});
  ORES.forEach(([x,z],i)=>{if(F.mnGot.includes(i))return;const g=new THREE.Group();g.position.set(x,H(x,z)+1,z);world.add(g);P(G.oct,basic(0x9ae8ff),g,0,0,0,.45,.9,.45);g.add(glow(0x7ad0ff,3));pickups.push({g,kind:'ore',id:i});});
  buildMinis();}
PICK.pumpkin=s=>{F.pkGot.push(s.id);toast(F.kb===1?`Goldener Kürbis ${F.pkGot.length}/8`:'Ein goldener Kürbis! Bäuerin Ottilie vom Kürbishof sucht die.');};
PICK.ore=s=>{F.mnGot.push(s.id);toast(F.mn===1?`Leuchtkristall ${F.mnGot.length}/6`:'Ein Leuchtkristall. Bergmann Kuno an der Glitzermine sammelt die.');};

/* ---------- Takt ---------- */
function moreTick(dt){
  for(const c of WORLD.crit||[]){const p=c.g.position;if(Math.abs(p.x-player.pos.x)>160||Math.abs(p.z-player.pos.z)>160)continue;c.t-=dt;
    if(c.t<0){c.walk=!c.walk;c.t=c.walk?R(2,5):R(2,6);if(c.walk){c.tx=c.cx+R(-c.hw,c.hw);c.tz=c.cz+R(-c.hd,c.hd);}}
    let sw=0;if(c.walk){const dx=c.tx-p.x,dz=c.tz-p.z,l=Math.hypot(dx,dz);if(l>.3){p.x+=dx/l*c.spd*dt;p.z+=dz/l*c.spd*dt;c.g.rotation.y=Math.atan2(dx,dz);sw=Math.sin(time*c.spd*7)*.6;}else c.walk=false;}
    p.y=H(p.x,p.z);c.legs.forEach((l,i)=>l.rotation.x=(i===0||i===3)?sw:-sw);}
  for(const b of WORLD.boats||[])b.position.y=-.9+Math.sin(time*1.3+b.position.z)*.12;
  if(WORLD.lhBeam&&WORLD.lhBeam.visible)WORLD.lhBeam.rotation.y+=dt*.7;
  if(!WORLD.minis)return;if(state!=='play'){for(const m of WORLD.minis)m.lab.visible=false;return;}let near=null,nd=45;
  for(const m of WORLD.minis){const e=m.e;if(e.hp<=0)continue;const p=e.g.position;m.lab.position.set(p.x,p.y+(e.hitY||1)*1.1+4.5,p.z);const d=Math.hypot(p.x-player.pos.x,p.z-player.pos.z);m.lab.visible=d<110;
    if(d<nd){nd=d;near=e;}if(d<e.bs*.9+.6&&e.type==='goblin')hurt(e.dmg||1);}
  if(near&&(!activeBoss||activeBoss.mini)){if(activeBoss!==near){activeBoss=near;$('boss').hidden=false;$('bossName').textContent=near.mini;updHUD();}}
  else if(!near&&activeBoss&&activeBoss.mini){activeBoss=null;$('boss').hidden=true;}}

/* ---------- Questbuch, Marker, Ziele ---------- */
{const _ql=questList;questList=function(){const q=_ql();
  if(F.sh)q.push({t:'Schafe zählen',tag:'Schäferei',done:F.sh>=2,d:F.shGot.length>=5?'Zurück zu Schäferin Wilhelmine.':`Schick die ausgebüxten Schafe rund um die Schäferei heim (${F.shGot.length}/5).`});
  if(F.kb)q.push({t:'Goldene Kürbisse',tag:'Kürbishof',done:F.kb>=2,d:F.pkGot.length>=8?'Zurück zu Bäuerin Ottilie.':`Sammle die goldenen Kürbisse auf den Höfen im Land (${F.pkGot.length}/8).`});
  if(F.wb)q.push({t:'Steckbriefe',tag:'Gasthof',done:F.wb>=2,d:F.mini.every(Boolean)?'Zurück zu Kopfgeldjägerin Rabea am Gasthof.':'Besiege: '+MINIS.map((m,i)=>m.n.split(' ').pop()+(F.mini[i]?' ✓':' ✗')).join(' · ')});
  if(F.sig)q.push({t:'Signalfeuer',tag:'Wachtürme',done:F.sig>=2,d:F.sigL.length>=5?'Zurück zu Turmwächter Bernd.':`Entzünde die Feuer auf den fünf Wachtürmen (${F.sigL.length}/5).`});
  if(F.lh)q.push({t:'Das dunkle Leuchtfeuer',tag:'Glimmersee',done:F.lh>=3,d:F.lh===1?'Hol Glimmeröl bei Fischer Fiete in Krötenhafen, ganz im Osten.':'Bring das Öl zu Hella am Glimmerturm im Westen.'});
  if(F.mn)q.push({t:'Die Glitzermine',tag:'Südosten',done:F.mn>=2,d:F.mnGot.length>=6?'Zurück zu Bergmann Kuno.':`Sammle Leuchtkristalle vor der Glitzermine (${F.mnGot.length}/6).`});
  if(F.bee)q.push({t:'Wespenplage',tag:'Imkerei',done:F.bee>=2,d:F.beeN>=6?'Zurück zu Imkerin Summsel.':`Verscheuch die Riesenwespen bei der Imkerei (${Math.min(6,F.beeN)}/6).`});
  return q;};}
{const _mf=markFor;markFor=function(id){switch(id){
  case'wilhelmine':return F.sh===0?'!':F.sh===1&&F.shGot.length>=5?'?':'';
  case'ottilie':return F.kb===0?'!':F.kb===1&&F.pkGot.length>=8?'?':'';
  case'rabea':return F.wb===0?'!':F.wb===1&&F.mini.every(Boolean)?'?':'';
  case'bernd':return F.sig===0?'!':F.sig===1&&F.sigL.length>=5?'?':'';
  case'hella':return F.lh===0?'!':F.lh===2?'?':'';
  case'fiete':return F.lh===1?'?':'';
  case'kuno':return F.mn===0?'!':F.mn===1&&F.mnGot.length>=6?'?':'';
  case'summsel':return F.bee===0?'!':F.bee===1&&F.beeN>=6?'?':'';}return _mf(id);};}
{const _qt=questTargets;questTargets=function(){const t=_qt();const NP=id=>npcs[id]?[npcs[id].g.position.x,npcs[id].g.position.z]:null;
  if(F.sh===1){if(F.shGot.length>=5)t.push(NP('wilhelmine'));else for(const s of WORLD.lost||[])if(!F.shGot.includes(s.i))t.push([s.g.position.x,s.g.position.z]);}
  if(F.kb===1){if(F.pkGot.length>=8)t.push(NP('ottilie'));else pickups.forEach(p=>{if(p.kind==='pumpkin')t.push([p.g.position.x,p.g.position.z]);});}
  if(F.wb===1){if(F.mini.every(Boolean))t.push(NP('rabea'));else for(const m of WORLD.minis||[])if(m.e.hp>0)t.push([m.e.g.position.x,m.e.g.position.z]);}
  if(F.sig===1){if(F.sigL.length>=5)t.push(NP('bernd'));else WT.forEach((w,i)=>{if(!F.sigL.includes(i))t.push(w);});}
  if(F.lh===1)t.push(NP('fiete'));if(F.lh===2)t.push(NP('hella'));
  if(F.mn===1){if(F.mnGot.length>=6)t.push(NP('kuno'));else pickups.forEach(p=>{if(p.kind==='ore')t.push([p.g.position.x,p.g.position.z]);});}
  if(F.bee===1){if(F.beeN>=6)t.push(NP('summsel'));else t.push([-1135,300]);}
  return t.filter(Boolean);};}

/* ===== Quest verfolgen: Ziele pro Quest ===== */
{const NP=id=>npcs[id]?[npcs[id].g.position.x,npcs[id].g.position.z]:null,PK=k=>pickups.filter(p=>p.kind===k).map(p=>[p.g.position.x,p.g.position.z]),EP=e=>[e.g.position.x,e.g.position.z];
 const forestT=()=>has('forest')?[]:F.kn<2?[[-825,-175]]:F.kn<3?WORLD.lanterns.filter(e=>!e.lit).map(EP):[[-1090,-300]];
 const sumpfT=()=>has('sumpf')?[]:[[900,75]],burgT=()=>has('burg')?[]:[F.keys<2?[0,1075]:[0,1380]].concat(PK('key')),riverT=()=>F.br>=2?[[0,-1290]]:[[70,-750]];
 const QTS={
  'Die Träume der Sonne':()=>{const t=[];if(F.main===0||(F.main===1&&F.vs>=4))t.push(NP('sol'));if(F.main===1&&F.vs<4)enemies.forEach(e=>{if(e.hp>0&&e.villageSoot)t.push(EP(e));});
    if(F.main>=2&&!F.end){t.push(...forestT(),...sumpfT(),...burgT());if(F.main===3&&['forest','sumpf','burg'].every(has))t.push(...riverT());}return t.concat(PK('main'));},
  'Knorz in Nöten':forestT,'Die Köchin im Sumpf':sumpfT,'Die Burg des Drachen':burgT,'Der schlafende Fluss':riverT,
  'Mietze ist weg':()=>F.cat===1?[[-560,-220]]:F.cat===2?[NP('kruste')]:[],
  'Bodos Pilzbräu':()=>F.muN>=6?[NP('bodo')]:[[-825,-175],[900,75]],
  'Flatterplage':()=>F.batN>=5?[NP('glibb')]:enemies.filter(e=>e.hp>0&&e.type==='bat').slice(0,8).map(EP),
  'Gerds Kopfgeld':()=>F.boN>=10?[NP('gerd')]:[],
  'Morwens Schwert':()=>F.swGot?[NP('morwen')]:[[290,1060]],
  'Post für Butterbühl':()=>F.ppN>=5?[NP('pips')]:PK('letter'),
  'Sternsplitter':()=>F.stN>=4?[NP('vega')]:PK('star'),
  'Arena der Träume':()=>[NP('brakus')],
  'Schafe zählen':()=>F.shGot.length>=5?[NP('wilhelmine')]:(WORLD.lost||[]).filter(s=>!F.shGot.includes(s.i)).map(s=>[s.g.position.x,s.g.position.z]),
  'Goldene Kürbisse':()=>F.pkGot.length>=8?[NP('ottilie')]:PK('pumpkin'),
  'Steckbriefe':()=>F.mini.every(Boolean)?[NP('rabea')]:(WORLD.minis||[]).filter(m=>m.e.hp>0).map(m=>EP(m.e)),
  'Signalfeuer':()=>F.sigL.length>=5?[NP('bernd')]:WT.filter((w,i)=>!F.sigL.includes(i)),
  'Das dunkle Leuchtfeuer':()=>[F.lh===1?NP('fiete'):NP('hella')],
  'Die Glitzermine':()=>F.mnGot.length>=6?[NP('kuno')]:PK('ore'),
  'Wespenplage':()=>F.beeN>=6?[NP('summsel')]:[[-1135,300]]};
 const _qtAll=questTargets;questTargets=function(){const q=trackedQ();if(q&&QTS[q.t])return QTS[q.t]().filter(Boolean);return _qtAll();};}

/* ===== Eigener Name (überall) ===== */
function customName(){try{return clean(localStorage.getItem('sf-name')||'').slice(0,20);}catch(e){return'';}}
function setCustomName(n){n=clean(n).slice(0,20);try{localStorage.setItem('sf-name',n);}catch(e){}return n;}

/* ===== Tageszeit per Abstimmung: mehr als die Hälfte muss zustimmen ===== */
let DN={s:0,t0:0,tg:''},myVote=null,myBal=null,voteT=0;const voteDone=new Set();
function dnOfs(){if(!DN.s)return 0;return(DN.tg==='nacht'?.75:.25)*DAYLEN-((DN.t0/1000)%DAYLEN);}
function isNightNow(){const ph=((((Date.now()/1000+dnOfs())%DAYLEN)+DAYLEN)%DAYLEN)/DAYLEN;return Math.sin(ph*TAU)<0;}
const okVote=v=>v&&typeof v==='object'&&typeof v.id==='string'&&v.id.length<40&&Number.isFinite(v.t0)&&(v.tg==='tag'||v.tg==='nacht')&&Math.abs(Date.now()-v.t0)<30000;
function startVote(){if(state!=='play'&&state!=='menu')return;if(activeVote()){toast('Es läuft schon eine Abstimmung');return;}
  const t0=Date.now();myVote={id:t0+'-'+Math.random().toString(36).slice(2,7),t0,tg:isNightNow()?'tag':'nacht',by:customName()||'Du'};myBal={id:myVote.id,y:1};beep(660,.15,'triangle');voteT=0;}
function activeVote(){let best=okVote(myVote)?myVote:null;for(const r of remotes.values()){const v=r.pr&&r.pr.vote;if(okVote(v)&&!voteDone.has(v.id)&&(!best||v.t0<best.t0||(v.t0===best.t0&&v.id<best.id)))best=Object.assign({},v,{who:r.name});}
  if(best&&voteDone.has(best.id))return null;return best;}
function castBallot(y){const v=activeVote();if(!v)return;myBal={id:v.id,y:y?1:0};beep(y?880:300,.1,'triangle');voteT=0;}
function voteTick(){if(state==='title')return;
  for(const r of remotes.values()){const d=r.pr&&r.pr.dn;if(d&&Number.isFinite(d.s)&&Number.isFinite(d.t0)&&(d.tg==='tag'||d.tg==='nacht')&&d.s>DN.s&&d.s<Date.now()+60000){DN={s:d.s,t0:d.t0,tg:d.tg};feed(d.tg==='nacht'?'Die Nacht bricht herein':'Der Tag bricht an','#ffd23a');}}
  if(myVote&&!okVote(myVote))myVote=null;
  const v=activeVote(),el=$('voteB');if(!v){el.hidden=true;return;}
  const n=1+remotes.size;let yes=myBal&&myBal.id===v.id&&myBal.y?1:0,no=myBal&&myBal.id===v.id&&!myBal.y?1:0;
  for(const r of remotes.values()){const b=r.pr&&r.pr.bal;if(b&&b.id===v.id){if(b.y)yes++;else no++;}}
  if(yes*2>n){voteDone.add(v.id);DN={s:Math.max(v.t0,DN.s+1),t0:v.t0,tg:v.tg};myVote=null;el.hidden=true;flash(v.tg==='nacht'?'#0a0820':'#ffe0a0',.6);beep(523,.3,'sine',.07);toast(v.tg==='nacht'?`🌙 Abstimmung angenommen (${yes}/${n}): Es wird Nacht`:`☀️ Abstimmung angenommen (${yes}/${n}): Es wird Tag`);return;}
  if(no*2>=n&&n>1){voteDone.add(v.id);if(myVote&&myVote.id===v.id)myVote=null;el.hidden=true;toast(`Abstimmung abgelehnt (${yes} Ja, ${no} Nein)`);return;}
  const left=Math.max(0,Math.ceil((30000-(Date.now()-v.t0))/1000)),mine=myBal&&myBal.id===v.id;
  $('voteTxt').textContent=`${v.tg==='nacht'?'🌙':'☀️'} ${v.who||'Du'} will ${v.tg==='nacht'?'Nacht':'Tag'} · Ja ${yes} von ${n} (nötig: ${Math.floor(n/2)+1}) · noch ${left} s`+(mine?` · Du: ${myBal.y?'Ja':'Nein'}`:'');
  $('voteY').hidden=$('voteN').hidden=!!mine;el.hidden=false;}
$('voteY').onclick=e=>{e.stopPropagation();castBallot(1);};$('voteN').onclick=e=>{e.stopPropagation();castBallot(0);};
$('clock').title='Klicken: Abstimmung über Tag/Nacht starten';$('clock').onclick=e=>{e.stopPropagation();startVote();};

