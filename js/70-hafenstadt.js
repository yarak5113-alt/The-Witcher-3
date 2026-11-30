/* Der Fluch der Sonnenfratze — 70-hafenstadt.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Die Dösbucht wird eine richtige Hafenstadt (v4.5) =====
   Bisher bestand die Bucht nur aus einem Steg mit sechs kleinen Stelzenhütten. Jetzt liegt östlich des Hafenplatzes eine Altstadt aus Stein:
   eine gepflasterte Hauptstraße mit zwei Häuserzeilen, zwei Nebenzeilen dahinter, das Hafenamt mit Uhrturm am Ende der Straße,
   ein großes Lagerhaus am Südufer, eine offene Fischhalle und ein runder Zollturm.
   Alle Häuser haben 2 bis 4 Stockwerke mit Steinsockel, Rundbögen im Erdgeschoss, Gesimsen, Fensterläden und Balkonen.
   Gebaut wird über das Instanz-System (bpart), damit die vielen Teile wenige Zeichenaufrufe kosten. Die Stadt hängt nicht vom Eroberungsstand ab. */
const HS={list:[],seed:7};
const hsR=(a,b)=>{HS.seed=(HS.seed*16807)%2147483647;return a+(b-a)*((HS.seed-1)/2147483646);};
function hsAshlar(g,w,h){g.fillStyle='#8a7458';g.fillRect(0,0,w,h);const rows=4,rh=h/rows;
  for(let r=0;r<rows;r++){const cols=r%2?3:2,cw=w/2.5,off=r%2?-cw/2:0;for(let c=-1;c<=cols;c++){const x=off+c*cw;const l=200+Math.random()*30|0;
    g.fillStyle=`rgb(${l},${l-18|0},${l-48|0})`;g.fillRect(x+2,r*rh+2,cw-4,rh-4);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(x+2,r*rh+2,cw-4,3);
    for(let k=0;k<14;k++){g.fillStyle=`rgba(${Math.random()<.5?'80,60,40':'255,250,235'},.13)`;g.fillRect(x+2+Math.random()*(cw-8),r*rh+3+Math.random()*(rh-8),3,2);}}}}
function hsCobble(g,w,h){g.fillStyle='#8a7660';g.fillRect(0,0,w,h);for(let y=0;y<8;y++)for(let x=0;x<8;x++){const l=158+Math.random()*34|0,ox=(y%2)*8;g.fillStyle='rgb('+l+','+(l-22)+','+(l-55)+')';g.beginPath();g.ellipse(x*16+ox+8,y*16+8,7.4,6.8,0,0,TAU);g.fill();g.fillStyle='rgba(255,255,255,.08)';g.fillRect(x*16+ox+4,y*16+4,5,2);}}
const HSM={stone:()=>M('hsStone',()=>lam({map:tex('hsAshlar',128,128,hsAshlar)})),stoneR:()=>M('hsStoneR',()=>lam({map:tex('hsAshlar',128,128,hsAshlar,7,5)})),
  plaster:()=>M('hsPl',()=>lam({color:0xffffff})),trim:()=>M('hsTrim',()=>lam({color:0xf2e8d2})),dark:()=>M('hsDark',()=>lam({color:0x2a2026})),
  glass:()=>M('hsGlass',()=>lam({color:0x3a4e68})),lit:()=>basic(0xffd890),wood:()=>M('hsWood',()=>lam({color:0x6a4424,side:THREE.DoubleSide})),
  roof:()=>M('hsRoof',()=>lam({map:T.roofRed(2)})),iron:()=>M('hsIron',()=>lam({color:0x26262c})),copper:()=>M('hsCopper',()=>lam({color:0x5aa894})),
  white:()=>basic(0xf4f0e4),leaf:()=>M('hsLeaf',()=>lam({color:0x4aa040}))};
const HS_PL=[0xf2d4a0,0xe8a890,0xa8d0d8,0xf4e2c0,0xd8b8d8,0xb8d8a8,0xf4c070,0xffb8a0];
const HS_SH=[0x2a7a8a,0x3a5aa8,0x8a3a2a,0x2a6a3a,0xd8a030,0x6a3a8a];
/* Grundfläche in Weltkoordinaten (nur Drehungen in Vierteln) */
function hsRect(o){const sw=Math.abs(Math.sin(o.ry))>.5;const hw=(sw?o.d:o.w)/2,hd=(sw?o.w:o.d)/2;return{x0:o.x-hw,x1:o.x+hw,z0:o.z-hd,z1:o.z+hd};}
function hsBlocked(x,z,m=2.5){for(const o of HS.list){const r=hsRect(o);if(x>r.x0-m&&x<r.x1+m&&z>r.z0-m&&z<r.z1+m)return true;}return false;}
function hsGround(o){const r=hsRect(o);let mn=1e9,mx=-1e9;for(let i=0;i<=4;i++)for(let j=0;j<=4;j++){const h=H(r.x0+(r.x1-r.x0)*i/4,r.z0+(r.z1-r.z0)*j/4);if(isFinite(h)){mn=Math.min(mn,h);mx=Math.max(mx,h);}}return[mn,mx];}
/* Rechteckiges Walmdach: erst skalieren, dann die Pyramide um 45° drehen */
function hsHip(key,mat,gm,y,w,d,h,col){const m=new THREE.Matrix4().compose(new THREE.Vector3(0,y+h/2,0),new THREE.Quaternion(),new THREE.Vector3((w/2)/.707,h,(d/2)/.707));
  bpart(key,G.cone4,mat,new THREE.Matrix4().multiplyMatrices(gm,m),0,0,0,1,1,1,0,PI/4,0,col);}
/* Fensterachse in einer Etage: Rahmen, Glas, Läden, Bank */
function hsWin(gm,x,y,z,sh,lit,wd=1){bpart('hsTrimP',G.plane,HSM.trim(),gm,x,y,z+.01,1.5*wd,2.1,1);
  bpart(lit?'hsLitP':'hsGlassP',G.plane,lit?HSM.lit():HSM.glass(),gm,x,y,z+.02,1.05*wd,1.6,1);bpart('hsBarP',G.plane,HSM.trim(),gm,x,y,z+.03,.08,1.6,1);
  for(const s of[-1,1])bpart('hsShut',G.plane,HSM.plaster(),gm,x+s*(.55*wd+.32),y,z+.03,.55,1.6,1,0,0,0,sh);
  bpart('hsSill',G.box,HSM.trim(),gm,x,y-.9,z+.1,1.6*wd,.12,.28);}
/* Rundbogen im Erdgeschoss: Tür, Schaufenster oder großes Tor */
function hsArch(gm,x,z,kind,s=1){const w=1.6*s,h=2.5*s;bpart('hsTrimP',G.plane,HSM.trim(),gm,x,h/2+.3,z+.01,w+.5,h,1);bpart('hsTrimC',G.circ,HSM.trim(),gm,x,h+.3,z+.01,w/2+.25,w/2+.25,1);
  const mk=kind==='door'||kind==='gate'?'hsWoodP':kind==='shop'?'hsLitP':'hsGlassP',mc=kind==='door'||kind==='gate'?'hsWoodC':kind==='shop'?'hsLitC':'hsGlassC';
  const mat=kind==='door'||kind==='gate'?HSM.wood():kind==='shop'?HSM.lit():HSM.glass();
  bpart(mk,G.plane,mat,gm,x,h/2+.3,z+.02,w,h,1);bpart(mc,G.circ,mat,gm,x,h+.3,z+.02,w/2,w/2,1);
  bpart('hsKey',G.box,HSM.trim(),gm,x,h+.3+w/2+.1,z+.06,.38,.5,.14);
  if(kind==='gate')for(let k=-1;k<=1;k++)bpart('hsIronP',G.plane,HSM.iron(),gm,x+k*w*.3,h/2+.3,z+.03,.1,h,1);}
/* Ein Stadthaus. o: x,z,w,d,ry,fl (Obergeschosse), pl (Putzfarbe oder null für Stein), sh, roof 'hip'|'flat', bal, fh0, fh, gates */
function hsHouse(o){const[mn,mx]=hsGround(o);if(!isFinite(mn))return;const y0=mx+.15,gm=bgroup(o.x,y0,o.z,0,o.ry,0),w=o.w,d=o.d,fh0=o.fh0||4.2,fh=o.fh||3.4;
  const gmB=new THREE.Matrix4().multiplyMatrices(gm,new THREE.Matrix4().makeRotationY(PI)),ph=y0-mn+1.5;bpart('hsPlinth',G.box,HSM.stone(),gm,0,.35-ph/2,0,w+.6,ph,d+.6,0,0,0,0x9a8c7c);
  const nb=Math.max(2,Math.round(w/(o.gates?6:3.3))),bw=w/nb,fz=d/2,stCol=o.stone||0xf4ead8;
  /* Erdgeschoss immer Stein */
  for(let i=0;i<nb;i++){const x=-w/2+bw*(i+.5);bpart('hsStoneB',G.box,HSM.stone(),gm,x,fh0/2,0,bw,fh0,d,0,0,0,stCol);
    const kind=o.gates?'gate':i===Math.floor(nb/2)?'door':hsR(0,1)<.55?'shop':'glass';hsArch(gm,x,fz,kind,o.gates?1.5:Math.min(1,fh0/4.2));}
  bpart('hsCorn',G.box,HSM.trim(),gm,0,fh0,0,w+.4,.32,d+.4);
  /* Obergeschosse */
  for(let f=0;f<o.fl;f++){const y=fh0+f*fh;
    for(let i=0;i<nb;i++){const x=-w/2+bw*(i+.5);
      if(o.pl)bpart('hsPlB',G.box,HSM.plaster(),gm,x,y+fh/2,0,bw,fh,d,0,0,0,o.pl);else bpart('hsStoneB',G.box,HSM.stone(),gm,x,y+fh/2,0,bw,fh,d,0,0,0,stCol);
      hsWin(gm,x,y+fh*.52,fz,o.sh,hsR(0,1)<.35,o.gates?1.6:1);hsWin(gmB,-x,y+fh*.52,fz,o.sh,false,o.gates?1.6:1);
      if(o.bal&&(f===0||(f===1&&o.fl>2&&i%2===0))){bpart('hsBal',G.box,HSM.stone(),gm,x,y+.12,fz+.5,bw*.78,.2,1,0,0,0,0xd8ccb8);
        bpart('hsRail',G.box,HSM.iron(),gm,x,y+1.05,fz+.98,bw*.78,.07,.07);for(let k=0;k<6;k++)bpart('hsBalu',G.box,HSM.iron(),gm,x-bw*.39+k*bw*.78/5,y+.6,fz+.98,.05,.9,.05);
        if(hsR(0,1)<.6)bpart('hsPot',G.sph,HSM.leaf(),gm,x+bw*.28,y+.45,fz+.75,.35,.3,.3,0,0,0,hsR(0,1)<.5?0xff7a8a:0xffffff);}}
    bpart('hsCornS',G.box,HSM.trim(),gm,0,y+fh,0,w+.24,.2,d+.24);}
  const top=fh0+o.fl*fh;
  if(o.roof==='flat'){for(const[x,z,sx,sz]of[[0,fz,w+.3,.35],[0,-fz,w+.3,.35],[w/2,0,.35,d],[-w/2,0,.35,d]])bpart('hsPar',G.box,HSM.stone(),gm,x,top+.5,z,sx,1,sz,0,0,0,stCol);
    for(let k=0;k<Math.floor(w/1.4);k++)bpart('hsMerl',G.box,HSM.stone(),gm,-w/2+.7+k*1.4,top+1.25,fz,.7,.5,.4,0,0,0,stCol);}
  else{hsHip('hsRoofH',HSM.roof(),gm,top+.1,w+.9,d+.9,o.rh||Math.min(w,d)*.42);
    for(let k=0;k<(w>11?2:1);k++)bpart('hsChim',G.box,HSM.stone(),gm,(k?-1:1)*w*.26,top+(o.rh||Math.min(w,d)*.42)*.55,-d*.12,.9,2.6,.9,0,0,0,0xc8b8a0);}
  props.push({x:o.x,z:o.z,r:Math.hypot(w,d)/2+.3,bw:w+.6,bd:d+.6,ry:o.ry,h:top+3});
  return{gm,top,y0};}
/* Hafenamt mit Uhrturm am Ostende der Hauptstraße */
function hsHafenamt(o){const b=hsHouse(o);if(!b)return;const{gm,top}=b;const tw=6,th=top+15;
  bpart('hsStoneB',G.box,HSM.stone(),gm,0,th/2,o.d/2-tw/2+.5,tw,th,tw,0,0,0,0xf4ead8);
  for(const yy of[top,top+8,th])bpart('hsCorn',G.box,HSM.trim(),gm,0,yy,o.d/2-tw/2+.5,tw+.4,.32,tw+.4);
  const cz=o.d/2-tw/2+.5;
  for(let k=0;k<4;k++){const a=k*PI/2,sx=Math.sin(a)*(tw/2+.03),sz=Math.cos(a)*(tw/2+.03);const cm=bgroup(0,0,0,0,a,0);const fm=new THREE.Matrix4().multiplyMatrices(gm,new THREE.Matrix4().makeTranslation(sx,top+11.5,cz+sz)).multiply(cm);
    bpart('hsClockR',G.circ,HSM.trim(),fm,0,0,.0,2.1,2.1,1);bpart('hsClock',G.circ,HSM.white(),fm,0,0,.02,1.8,1.8,1);
    bpart('hsHand',G.box,HSM.dark(),fm,0,.55,.05,.14,1.2,.04);bpart('hsHand',G.box,HSM.dark(),fm,.4,0,.05,.9,.12,.04);
    hsWin(fm,0,-4,0,0x2a7a8a,false,.8);}
  hsHip('hsCopperH',HSM.copper(),gm,th,tw+.8,tw+.8,6);
  const tp=new THREE.Vector3(0,th+6.5,cz).applyMatrix4(gm);const l=glow(0xffe8a0,3);l.position.copy(tp);world.add(l);
  /* Freitreppe vor dem Portal */
  for(let k=0;k<3;k++)bpart('hsStep',G.box,HSM.stone(),gm,0,.15-k*.35,o.d/2+.8+k*.7,7-k*.0,.35,.8,0,0,0,0xd8ccb8);}
/* Lagerhaus mit Kran */
function hsLager(o){const b=hsHouse(o);if(!b)return;const{gm,top}=b;
  const arm=bpart('hsBeam',G.box,HSM.wood(),gm,o.w*.3,top-.6,o.d/2+1.4,.4,.4,3.2);bpart('hsRope',G.cyl,HSM.dark(),gm,o.w*.3,top-3,o.d/2+2.8,.04,4.6,.04);
  bpart('hsCrate',G.box,HSM.wood(),gm,o.w*.3,top-5.8,o.d/2+2.8,1.3,1.1,1.3,0,.3,0);
  for(let k=0;k<8;k++){const x=-o.w/2+2+hsR(0,o.w-4),z=o.d/2+hsR(1.5,4);bpart('hsCrate',G.box,HSM.wood(),gm,x,.55,z,1.1,1.1,1.1,0,hsR(0,1.5),0);}
  for(let k=0;k<5;k++){const x=-o.w/2+2+hsR(0,o.w-4),z=o.d/2+hsR(1.5,4);bpart('hsBarrel',G.cyl,M('dbBarrel',()=>lam({color:0x7a4a22})),gm,x,.7,z,.55,1.4,.55);}}
/* Offene Fischhalle: Säulen, Dach, Tische mit Fang */
function hsHalle(x,z,w,d){const o={x,z,w,d,ry:0};const[mn,mx]=hsGround(o);const y0=mx+.1,gm=bgroup(x,y0,z,0,0,0),ph=y0-mn+1.2;
  bpart('hsPlinth',G.box,HSM.stone(),gm,0,.3-ph/2,0,w+1,ph,d+1,0,0,0,0xb0a494);
  for(let i=0;i<=4;i++)for(const s of[-1,1]){const cx=-w/2+i*w/4;bpart('hsCol',G.cyl,HSM.stoneR(),gm,cx,2.6,s*d/2,.38,4.6,.38,0,0,0,0xf4ead8);bpart('hsCap',G.box,HSM.trim(),gm,cx,5,s*d/2,.95,.3,.95);}
  bpart('hsCorn',G.box,HSM.trim(),gm,0,5.3,0,w+.8,.5,d+.8);hsHip('hsRoofH',HSM.roof(),gm,5.5,w+1.6,d+1.6,3.4);
  const fishC=[0x7ad0c8,0xff8a6a,0xd8d8e8,0xffd060];
  for(let i=0;i<3;i++){const tx=-w/3+i*w/3;bpart('hsTable',G.box,HSM.wood(),gm,tx,.9,0,3,.15,1.6);for(const lx of[-1.3,1.3])bpart('hsLeg',G.box,HSM.wood(),gm,tx+lx,.45,0,.12,.9,1.4);
    for(let k=0;k<5;k++)bpart('hsFish',G.sph,HSM.plaster(),gm,tx-1.1+k*.55,1.05,hsR(-.4,.4),.24,.12,.5,0,hsR(-.3,.3),0,fishC[(i+k)%4]);}
  const l=glow(0xffc870,2);l.position.set(x,y0+4.6,z);world.add(l);}
/* Runder Zollturm */
function hsTurm(x,z,r,h){const[mn,mx]=hsGround({x,z,w:r*2,d:r*2,ry:0}),y0=mn,gm=bgroup(x,y0,z,0,0,0);
  bpart('hsTower',G.cyl,HSM.stoneR(),gm,0,h/2,0,r,h,r,0,0,0,0xe8dcc8);bpart('hsCornR',G.cyl,HSM.trim(),gm,0,h,0,r+.4,.4,r+.4);
  for(let k=0;k<12;k++){const a=k/12*TAU;bpart('hsMerl',G.box,HSM.stone(),gm,Math.sin(a)*(r+.1),h+.75,Math.cos(a)*(r+.1),1,1,.6,0,a,0,0xe8dcc8);}
  bpart('hsCone',G.cone,HSM.roof(),gm,0,h+3.8,0,r*.82,5.6,r*.82);
  for(let k=0;k<3;k++)for(let j=0;j<4;j++){const a=j*PI/2+k*.6,yy=4+k*4.2;const m=new THREE.Matrix4().multiplyMatrices(gm,new THREE.Matrix4().makeTranslation(Math.sin(a)*(r+.02),0,Math.cos(a)*(r+.02))).multiply(bgroup(0,0,0,0,a,0));
    bpart(k===2&&j%2?'hsLitP':'hsGlassP',G.plane,k===2&&j%2?HSM.lit():HSM.glass(),m,0,yy,.02,.7,1.4,1);bpart('hsTrimP',G.plane,HSM.trim(),m,0,yy,.01,1.1,1.8,1);}
  props.push({x,z,r:r+.3,h:h+6});}
/* Pflaster, das dem Gelände folgt */
function hsPave(x0,x1,z0,z1){const nx=Math.ceil((x1-x0)/3),nz=Math.ceil((z1-z0)/3);const g=new THREE.PlaneGeometry(x1-x0,z1-z0,nx,nz);g.rotateX(-PI/2);
  const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)+(x0+x1)/2,z=p.getZ(i)+(z0+z1)/2;p.setY(i,H(x,z)+.16);}g.computeVertexNormals();
  const m=new THREE.Mesh(g,M('hsPave'+Math.round(x1-x0)+'_'+Math.round(z1-z0),()=>lam({map:tex('hsCob',128,128,hsCobble,(x1-x0)/5,(z1-z0)/5)})));m.position.set((x0+x1)/2,0,(z0+z1)/2);world.add(m);}
/* Lageplan: einmal beim Laden festgelegt, damit Palmen ihm ausweichen können */
{const L=HS.list;HS.seed=11;
  const row=(x0,x1,z,ry,d,flA,flB)=>{let x=x0;while(x<x1-8){const w=Math.round(hsR(9,14));if(x+w>x1)break;
    const stone=hsR(0,1)<.35;L.push({x:x+w/2,z,w,d,ry,fl:Math.round(hsR(flA,flB)),pl:stone?null:HS_PL[Math.floor(hsR(0,HS_PL.length))],sh:HS_SH[Math.floor(hsR(0,HS_SH.length))],
      roof:hsR(0,1)<.25?'flat':'hip',bal:hsR(0,1)<.6,stone:stone?[0xf4ead8,0xe0d0b8,0xd8d8d0][Math.floor(hsR(0,3))]:0xf0e4d0});x+=w+.6;}};
  for(const[a,b]of[[-1162,-1112],[-1104,-1058]]){row(a,b,814.5,PI,11,2,4);row(a,b,785.5,0,11,2,4);row(Math.max(a,-1138),b,868,PI,11,2,3);row(Math.max(a,-1152),b,746.5,0,11,1,3);}
  L.push({x:-1042,z:800,w:26,d:16,ry:-PI/2,fl:3,fh0:5,fh:4,pl:null,sh:0x2a7a8a,roof:'hip',bal:true,rh:5,kind:'amt'});
  L.push({x:-1180,z:742,w:30,d:14,ry:0,fl:1,fh0:5.6,fh:4.6,pl:null,sh:0x8a3a2a,roof:'hip',bal:false,gates:true,rh:5,kind:'lager'});}
{const _ba=buildAll;buildAll=function(...a){const r=_ba(...a);try{HS.seed=23;
  for(const o of HS.list){if(o.kind==='amt')hsHafenamt(o);else if(o.kind==='lager')hsLager(o);else hsHouse(o);}
  hsHalle(-1150,842,18,9);hsTurm(-1092,842,5,17);
  hsPave(-1170,-1050,792,808);hsPave(-1111,-1105,752,862);
  for(let x=-1160;x<=-1060;x+=13){lampPost(x,x%2?793.2:806.8);}
  flushBatches();
  for(let x=-1150;x<-1060;x+=22)dbBunting(world,[x,809],[x+11,791],(hsGround({x:x+5,z:800,w:2,d:2,ry:0})[1])+6.2,12);
}catch(e){console.error(e);}return r;};}
/* Kein Gras auf dem Pflaster und in den Häusern, keine Bäume in der Stadt */
const HS_PAVE=[[-1170,-1050,792,808],[-1111,-1105,752,862]];
{const _cb=cityBlocked;cityBlocked=function(x,z){if(x<-1030&&x>-1205&&z>730&&z<885){for(const[a,b,c,d]of HS_PAVE)if(x>a&&x<b&&z>c&&z<d)return true;if(hsBlocked(x,z,.5))return true;}return _cb(x,z);};}
{const _sr=storyReserve;storyReserve=function(){_sr();for(let x=-1170;x<=-1030;x+=16)for(let z=736;z<=880;z+=16)reserve(x,z,12);};}
/* Lagune: fester Wasserspiegel. Automatisch lag er am tiefsten Uferpunkt (−10,5), dadurch war der Grund fast überall trocken und die Stege standen auf der Wiese. */
const DB_WL=-7.2;
{const _ll=lakeLevels;lakeLevels=function(){_ll();LAKE_L[DB.li]=DB_WL;};}
if(LAKE_L)LAKE_L[DB.li]=DB_WL;
