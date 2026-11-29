/* Der Fluch der Sonnenfratze — 49-wildnis.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Wildnis: dichte Wälder, Bäume in allen Höhen =====
   Läuft direkt nach buildNature. Über die ganze Karte liegt ein 7-m-Raster mit Zufallsversatz. Ein Waldrauschen entscheidet, wo dichter Wald,
   Waldrand oder offene Wiese ist. Im Wald stehen hohe Kiefern und Fichten (8 bis 26 m), Birken und alte Eichen, dazwischen junge Bäume,
   Unterholz, Farne, bemooste Felsbrocken, umgestürzte Stämme und Pilze. Auf Wiesen stehen einzelne große Eichen, Büsche und hohe Grasbüschel.
   Jede Region bekommt ihre eigene Art: Pilzwald mit Riesenpilzen, Frostzacken mit verschneiten Tannen, Sumpf mit toten Bäumen, Aschenmark mit verkohlten Stämmen.
   Alles sind Instanzen in 240-m-Kacheln (inst), also greifen Sichtkegel und Nebelgrenze aus 32-leistung. */
const WILD={n:0};
function wildNoise(x,z){return forestD(x,z)*.65+.45*Math.sin(x*.0047+Math.cos(z*.0061)*1.7)*Math.cos(z*.0039-.8)+.25*Math.sin(x*.021+z*.017);}
function wildZones(){const Z=[],add=(o,r)=>{if(o&&isFinite(o.x)&&isFinite(o.z))Z.push([o.x,o.z,r]);};
  try{add(VC,(typeof VR!=='undefined'?VR:60)+14);}catch(e){}
  for(const k of['HOME','ANGLER','MZ','NMP','SOB','HERM','UDR','LBP','STAIR','SCH','RTOR','WB']){try{add(eval(k),k==='WB'?60:22);}catch(e){}}
  try{for(const w of UDW)add(w,12);}catch(e){}
  try{if(LV&&LV.camps)for(const c of LV.camps)add(c,16);}catch(e){}
  for(const p of MAP_POI)Z.push([p[1],p[2],p[3]==='town'?60:p[3]==='city'?30:18]);return Z;}
function buildWild(){const WZ=wildZones(),A={},col=new THREE.Color(),hsl=(h,s,l)=>col.setHSL(h,s,l).getHex();
  const add=(k,a,c)=>{(A[k]=A[k]||{m:[],c:[]}).m.push(a);A[k].c.push(c===undefined?0xffffff:c);};
  const prop=(x,z,r)=>props.push({x,z,r});
  /* Baumformen */
  const pine=(x,y,z,h,dark,snow)=>{const tr=Math.max(.22,h*.024);add('trunk',[x,y+h*.3,z,tr,h*.62,tr,R(0,6)]);const n=h>15?6:h>10?5:4;
    for(let k=0;k<n;k++){const t=k/(n-1),w=h*(.24-.17*t)*R(.9,1.1),cy=y+h*(.28+.66*t);add('cone',[x+R(-.15,.15),cy,z+R(-.15,.15),w,h*(.26-.08*t),w,R(0,6)],snow&&t>.3?hsl(.58,.15,R(.78,.9)):hsl(R(.33,.4),R(.3,.5),dark?R(.1,.16):R(.14,.22)));}
    prop(x,z,tr*1.6);};
  const birch=(x,y,z,h)=>{const tr=Math.max(.14,h*.017);add('birch',[x,y+h*.42,z,tr,h*.84,tr,R(0,6),R(-.05,.05),R(-.05,.05)]);
    for(let k=0;k<3;k++)add('leaf',[x+R(-.8,.8),y+h*(.55+k*.13),z+R(-.8,.8),h*R(.12,.17),h*R(.18,.25),h*R(.12,.17),R(0,6)],hsl(R(.2,.27),R(.45,.6),R(.36,.48)));prop(x,z,tr*1.8);};
  const oak=(x,y,z,h)=>{const tr=Math.max(.35,h*.055);add('trunkO',[x,y+h*.22,z,tr,h*.46,tr,R(0,6)]);
    for(let k=0;k<5;k++){const a=k/5*TAU+R(0,1),r=k?h*R(.14,.24):0;add('leaf',[x+Math.sin(a)*r,y+h*R(.62,.82),z+Math.cos(a)*r,h*R(.2,.28),h*R(.15,.2),h*R(.2,.28),R(0,6)],hsl(R(.24,.31),R(.4,.55),R(.2,.32)));}prop(x,z,tr*1.5);};
  const dead=(x,y,z,h,c)=>{const tr=Math.max(.2,h*.03);add('dead',[x,y+h*.5,z,tr,h,tr,R(0,6),R(-.08,.08),R(-.08,.08)],c);for(let k=0;k<3;k++)add('branch',[x,y+h*R(.45,.85),z,tr*.5,h*.3,tr*.5,R(0,6),R(-1.1,1.1),R(-1.1,1.1)],c);prop(x,z,tr*1.5);};
  const mush=(x,y,z,h)=>{add('mstem',[x,y+h*.45,z,h*.07,h*.9,h*.07,R(0,6),R(-.06,.06),R(-.06,.06)]);add('mcap',[x,y+h*.92,z,h*.38,h*.2,h*.38,R(0,6)],hsl([.0,.75,.55,.62,.85][Math.random()*5|0],.75,R(.42,.55)));prop(x,z,h*.08+.3);};
  const rock=(x,y,z,s,c)=>{add('rock',[x,y+s*.25,z,s*R(.9,1.4),s*R(.55,.9),s*R(.9,1.4),R(0,6),R(-.3,.3),R(-.3,.3)],c);if(s>1.4)prop(x,z,s*.9);};
  const log=(x,y,z,L)=>{const a=R(0,TAU);add('log',[x,y+.45,z,.45,L,.45,a,0,PI/2]);};
  const age=()=>.4+Math.pow(Math.random(),.6)*.75;
  const S=7;for(let gx=-1430;gx<=1430;gx+=S)for(let gz=-1430;gz<=1430;gz+=S){const x=gx+R(-3,3),z=gz+R(-3,3);
    const fm=wildNoise(x,z),r=Math.random();if(r>.62)continue;if(excl(x,z,3)||WZ.some(o=>Math.abs(x-o[0])<o[2]&&Math.abs(z-o[1])<o[2]&&Math.hypot(x-o[0],z-o[1])<o[2]))continue;const y=H(x,z);if(!isFinite(y))continue;const b=domReg(x,z);
    const forest=fm>.42,edge=!forest&&fm>.15;
    if(b===0||b===2||b===3){
      if(forest){if(r<.34){const t=Math.random();if(t<.55)pine(x,y,z,R(10,24)*age(),t<.3);else if(t<.78)birch(x,y,z,R(8,15)*age());else oak(x,y,z,R(9,15)*age());}
        else if(r<.44)add('bush',[x,y+.5,z,R(1,2),R(.7,1.3),R(1,2),R(0,6)],hsl(R(.25,.33),.5,R(.18,.3)));
        else if(r<.52)for(let k=0;k<4;k++)add('fern',[x+R(-1.4,1.4),y+.35,z+R(-1.4,1.4),R(.8,1.3),.6,R(.8,1.3),R(0,6),R(-.3,.3),R(-.3,.3)],hsl(R(.26,.33),.55,R(.22,.34)));
        else if(r<.555)rock(x,y,z,R(1,3.2),hsl(R(.25,.32),R(.1,.25),R(.3,.42)));
        else if(r<.575)log(x,y,z,R(6,12));
        else if(r<.6)add('stump',[x,y+.4,z,R(.4,.7),.8,R(.4,.7),R(0,6)]);
        else{for(let k=0;k<3;k++){const mx=x+R(-1,1),mz=z+R(-1,1);add('smush',[mx,y+.15,mz,R(.12,.22),.25,R(.12,.22)],hsl(R(.02,.1),.7,R(.45,.6)));}}}
      else if(edge){if(r<.1){const t=Math.random();if(t<.4)pine(x,y,z,R(8,18)*age());else if(t<.75)birch(x,y,z,R(7,13)*age());else oak(x,y,z,R(8,14)*age());}
        else if(r<.24)add('bush',[x,y+.5,z,R(1,2.2),R(.7,1.3),R(1,2.2),R(0,6)],hsl(R(.24,.32),.5,R(.22,.34)));
        else if(r<.3)for(let k=0;k<5;k++)add('tuft',[x+R(-1.5,1.5),y+.5,z+R(-1.5,1.5),R(.18,.28),R(.9,1.5),R(.18,.28),R(0,6),R(-.2,.2),R(-.2,.2)],hsl(R(.14,.22),.5,R(.4,.55)));
        else if(r<.32)rock(x,y,z,R(.8,2.5),hsl(.08,.06,R(.4,.5)));}
      else{if(r<.012)oak(x,y,z,R(11,17));else if(r<.02)birch(x,y,z,R(7,12));
        else if(r<.12)for(let k=0;k<5;k++)add('tuft',[x+R(-1.6,1.6),y+.5,z+R(-1.6,1.6),R(.18,.28),R(.8,1.4),R(.18,.28),R(0,6),R(-.2,.2),R(-.2,.2)],hsl(R(.13,.22),.5,R(.42,.56)));
        else if(r<.16)add('bush',[x,y+.4,z,R(.8,1.6),R(.6,1),R(.8,1.6),R(0,6)],hsl(R(.24,.32),.5,R(.24,.36)));
        else if(r<.18)for(let k=0;k<6;k++)add('flower',[x+R(-1.5,1.5),y+.45,z+R(-1.5,1.5),.14,.14,.14],hsl([.0,.14,.6,.8,.95][Math.random()*5|0],.75,.62));
        else if(r<.19)rock(x,y,z,R(1.2,4),hsl(.08,.05,R(.42,.52)));}}
    else if(b===1){if(forest||edge&&r<.2){if(r<.16)mush(x,y,z,R(4,13)*age());else if(r<.3)pine(x,y,z,R(9,20)*age(),true);else if(r<.38)add('bush',[x,y+.4,z,R(1,1.8),R(.6,1),R(1,1.8),R(0,6)],hsl(R(.66,.76),.5,R(.25,.36)));}
      else if(r<.03)mush(x,y,z,R(3,7));}
    else if(b===6){if(forest||edge&&r<.25){if(r<.3)pine(x,y,z,R(10,24)*age(),true,true);else if(r<.36)rock(x,y,z,R(1,3.5),0xd8e0ee);}else if(r<.03)rock(x,y,z,R(1.5,4),0xc8d4e8);}
    else if(b===4){if(fm>.2&&r<.12)dead(x,y,z,R(6,14)*age(),hsl(.1,.15,R(.18,.26)));else if(r<.06)add('bush',[x,y+.3,z,R(1,1.8),R(.5,.8),R(1,1.8),R(0,6)],hsl(R(.2,.27),.55,R(.18,.26)));}
    else if(b===5){if(fm>.2&&r<.1)dead(x,y,z,R(6,16)*age(),0x1a1410);else if(r<.03)rock(x,y,z,R(1,3),0x3a2a2a);}}
  const bark=M('bark',()=>lam({map:T.bark(1,2)}));
  const mats={trunk:bark,trunkO:bark,cone:windMat({color:0xffffff},.03),birch:M('wildBirch',()=>lam({map:T.bark(1,2),color:0xf4f0e8,emissive:0x2a2826})),leaf:windMat({map:T.bush(1),color:0xffffff},.05),
    dead:M('wildDead',()=>lam({map:T.bark(1,2),color:0xffffff})),branch:M('wildDead',()=>0),mstem:M('stem',()=>lam({color:0xc8b898})),mcap:M('capI',()=>lam({map:T.mush(1,1),color:0xffffff,emissive:0x1a0a30})),
    rock:M('wildRock',()=>lam({map:T.stone(1),color:0xffffff})),log:bark,stump:M('stumpM',()=>lam({map:T.bark(1,1),color:0xffffff})),bush:windMat({color:0xffffff},.05),fern:windMat({color:0xffffff},.15),
    tuft:windMat({color:0xffffff},.3),flower:M('wildFlower',()=>lam({color:0xffffff,emissive:0x202020})),smush:M('wildSm',()=>lam({color:0xffffff}))};
  const geos={trunk:G.tap,trunkO:G.tap,cone:G.cone,birch:G.cyl,leaf:G.sph,dead:G.tap,branch:G.cone6,mstem:G.cyl,mcap:G.cap,rock:G.dode,log:G.cyl,stump:G.tap,bush:G.sph,fern:G.cone4,tuft:G.cone4,flower:G.sph,smush:G.sph};
  for(const k in A){const a=A[k];inst(geos[k],mats[k],a.m,a.c);WILD.n+=a.m.length;}WILD.counts=Object.fromEntries(Object.entries(A).map(([k,a])=>[k,a.m.length]));}
{const _bn=buildNature;buildNature=function(...a){const r=_bn(...a);try{buildWild();}catch(e){console.error(e);}return r;};}
/* ===== Größere Siedlungen =====
   Häuser ohne feste Maße (Dörfer, Höfe, Krötenhafen) werden größer: 7,5–10,5 m breit statt 5–7 m, 6–9 m hoch.
   Dörfer (hamlet) wachsen von 8–11 Häusern im kleinen Ring auf zwei Ringe mit bis zu 28 Häusern, Markt, Gasthaus, Feldern und mehr Leuten. */
{const _ch=crookedHouse;crookedHouse=function(x,z,rot,o={}){if(!o.w&&!o.pr)o=Object.assign({},o,{w:R(7.5,10.5),d:R(7,10),h:o.h||R(6,9)});return _ch(x,z,rot,o);};}
function hamletStall(x,z,ry,i){const g=grp(x,z,ry),w=wdM(),cl=[0xb03a2a,0x2a6ab0,0xd8a030,0x3a8a3a][i%4];for(const[px,pz]of[[-1.6,-1],[1.6,-1],[-1.6,1],[1.6,1]])P(G.cyl,w,g,px,1.2,pz,.09,2.4,.09);
  P(G.box,w,g,0,.9,.9,3.4,.12,.9);const r_=P(G.box,M('hmCl'+i%4,()=>lam({color:cl,side:THREE.DoubleSide})),g,0,2.5,0,3.8,.08,2.6);r_.rotation.x=.18;
  for(let k=0;k<4;k++)P(G.sph,M('hmGood'+k,()=>lam({color:[0xd84a2a,0xe8c040,0x6aa03a,0xc87a3a][k]})),g,-1.2+k*.8,1.15,.9,.22,.22,.22);props.push({x,z,r:2.2});}
hamlet=function(cx,cz,name,id,nm,lines){reserve(cx,cz,72);const y=H(cx,cz);P(G.circ,M('plaza',()=>lam({map:T.cobble(8,8)})),world,cx,y+.08,cz,17).rotation.x=-PI/2;
  const st=stM();P(G.cyl,st,world,cx,y+.5,cz,1.3,1,1.3);P(G.circ,basic(0x2a4ac8),world,cx,y+1.02,cz,1.1).rotation.x=-PI/2;for(const s of[-1,1])P(G.cyl,wdM(),world,cx+s*1.2,y+1.6,cz,.09,2.2,.09);
  P(G.cone4,M('crd',()=>lam({color:0xd82a2a,emissive:0x300000})),world,cx,y+3,cz,1.7,1.1,1.7).rotation.y=PI/4;props.push({x:cx,z:cz,r:1.5});
  const placed=[];const ok=(x,z,r)=>{const h=H(x,z);if(!isFinite(h)||isWater(x,z)||Math.abs(h-y)>7||nearRoad(x,z,4))return false;return placed.every(p=>Math.hypot(p[0]-x,p[1]-z)>p[2]+r);};
  /* Gasthaus am Platz */
  {const a=R(0,TAU);for(let t=0;t<12;t++){const aa=a+t*.5,x=cx+Math.sin(aa)*25,z=cz+Math.cos(aa)*25;if(!ok(x,z,9))continue;crookedHouse(x,z,Math.atan2(cx-x,cz-z),{big:true,w:13,d:11,h:7,roof:'roofRed'});placed.push([x,z,9]);sign(x+Math.sin(aa+.5)*-2,z,0,'Gasthaus');break;}}
  for(const[n,r0,r1]of[[13,22,34],[17,42,62]])for(let i=0;i<n;i++){const a=i/n*TAU+R(-.15,.15),r=R(r0,r1),x=cx+Math.sin(a)*r,z=cz+Math.cos(a)*r;if(!ok(x,z,7))continue;
    crookedHouse(x,z,Math.atan2(cx-x,cz-z)+R(-.2,.2),{noSmoke:Math.random()<.5});placed.push([x,z,7]);}
  for(let i=0;i<4;i++){const a=i/4*TAU+.4,x=cx+Math.sin(a)*12.5,z=cz+Math.cos(a)*12.5;hamletStall(x,z,Math.atan2(cx-x,cz-z),i);}
  for(let i=0;i<4;i++){const a=i/4*TAU+.9;lampPost(cx+Math.sin(a)*15,cz+Math.cos(a)*15);}
  sign(cx+19,cz-4,PI/2,name);
  npc(id,nm,namedVillager(cx+4.5,cz+3,(Math.random()*360)|0,1.15),()=>dialog(lines.map(l=>[nm,l])));
  for(let i=0;i<9;i++){const a=R(0,TAU),r=R(5,16);const v=villager(cx+Math.sin(a)*r,cz+Math.cos(a)*r,(Math.random()*360)|0);v.position.y=H(v.position.x,v.position.z);v.rotation.y=R(0,6);
    inter.push({obj:v,r:2.5,label:'Plaudern',fn:()=>dialog(say(name+'er',pick(['Seit das Dorf gewachsen ist, verlaufen sich sogar die Hühner.','Nach Butterbühl? Immer der Straße nach. Oder fliegen, wenn du einen Besen hast.','Nachts hören wir die Kobolde lachen. Wir lachen zurück. Das verwirrt sie.','Der Brunnen hier schmeckt nach Pfefferminz, seit die Sonne schläft.','Im Gasthaus gibt es Suppe. Was drin ist, sagt der Wirt nicht.','Auf dem Markt kostet ein Apfel heute drei Kupfer. Gestern waren es zwei. Die Zeiten!'])))});}
  for(let k=0;k<3;k++){const a=R(0,TAU),r=R(64,70),x=cx+Math.sin(a)*r,z=cz+Math.cos(a)*r;if(ok(x,z,3))haystack(x,z);}
  for(let k=0;k<2;k++){const a=R(0,TAU),x=cx+Math.sin(a)*84,z=cz+Math.cos(a)*84;if(ok(x,z,14)&&!excl(x,z,4))field(x,z,22,16);}
  chestAt(cx-9,cz+10);};
/* ===== Preise: alles deutlich teurer =====
   Bosse und Albträume geben inzwischen tausende Gold, darum kosten Läden mehr: Miezomat, Besen, Schmieden, Verzaubern, Haustiere, Kosmetik, Angeln, Haus und Möbel. */
MZ.price=1200;
for(const k in KOS)KOS[k].p*=4;
for(const k in PETS)if(PETS[k].p)PETS[k].p*=4;
ROD.forEach(r=>{if(r.p)r.p*=4;});for(const k in BAIT)BAIT[k].p*=3;
for(const k in FURN)FURN[k].p*=4;HOME.price=30000;
{const _sr=smithRestock;smithRestock=function(...a){const r=_sr(...a);if(smithStock)for(const it of smithStock)if(it.price)it.price=Math.round(it.price*4);return r;};}
{const s=SHOP.find(x=>x.id==='pot');if(s)s.p=()=>12+player.lv*6;}
/* Flügel gibt es erst, wenn Hermes dich auf den Olymp gebracht hat */
let KOS_W=null;
ANIM.wingGate=()=>{const want=!!F&&(F.ol|0)>=1;if(KOS_W===want||!KOS.fluegel)return;Object.defineProperty(KOS,'fluegel',{value:KOS.fluegel,enumerable:want,configurable:true,writable:true});KOS_W=want;};
