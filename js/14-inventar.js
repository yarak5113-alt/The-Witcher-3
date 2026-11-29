/* Der Fluch der Sonnenfratze — 14-inventar.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Inventar im Stil eines Rucksack-Rasters (Gegenstände belegen mehrere Felder, Gewicht, Ausrüstungspuppe) ===== */
const ISZ={stab:[1,3],hut:[2,2],robe:[2,3],amu:[1,1],pot:[1,1]},IWT={stab:2.5,hut:.8,robe:3.5,amu:.3,pot:.4},GW=10,GH=9;
const SLOTN={stab:'Zauberstab',hut:'Hut',robe:'Robe',amu:'Amulett'};
function carryMax(){return 30+2*tal('zaeh')+(player.cls==='ritter'?8:0);}
function invWeight(){let w=(player.pots|0)*IWT.pot;for(const it of RPG.inv)w+=IWT[it.slot]||1;for(const it of Object.values(RPG.eq))if(it)w+=IWT[it.slot]||1;return Math.round(w*10)/10;}
function packInv(list,pots){const occ=new Uint8Array(GW*GH),out=[];const items=[...list].sort((a,b)=>{const A=ISZ[a.slot]||[1,1],B=ISZ[b.slot]||[1,1];return B[0]*B[1]-A[0]*A[1]||b.r-a.r||b.lvl-a.lvl||a.id-b.id;});
  if(pots>0)items.push({pot:true,slot:'pot',id:-1});
  for(const it of items){const[w,h]=ISZ[it.slot]||[1,1];let done=false;
    for(let y=0;y<=GH-h&&!done;y++)for(let x=0;x<=GW-w&&!done;x++){let ok=true;for(let j=0;j<h&&ok;j++)for(let i=0;i<w;i++)if(occ[(y+j)*GW+x+i]){ok=false;break;}
      if(ok){for(let j=0;j<h;j++)for(let i=0;i<w;i++)occ[(y+j)*GW+x+i]=1;out.push({it,x,y,w,h});done=true;}}
    if(!done)return null;}return out;}
function invFits(it){return!!packInv(RPG.inv.concat(it?[it]:[]),player.pots);}
/* Symbole für Gegenstände, auf Canvas gezeichnet und zwischengespeichert */
const ICON={};
function itemIcon(slot,r,kind){const k=slot+r+(kind||'');if(ICON[k])return ICON[k];const[w,h]=ISZ[slot]||[1,1],S=64,c=document.createElement('canvas');c.width=w*S;c.height=h*S;const g=c.getContext('2d'),col=slot==='pot'?'#ff4a6a':RAR[r].c,cx=c.width/2;
  g.lineJoin='round';g.lineCap='round';const glowC=(x,y,rad,cc)=>{const gr=g.createRadialGradient(x,y,0,x,y,rad);gr.addColorStop(0,cc);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,rad,0,7);g.fill();};
  const poly=(pts,fill,stroke,lw=3)=>{g.beginPath();g.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);g.closePath();g.fillStyle=fill;g.fill();g.strokeStyle=stroke;g.lineWidth=lw;g.stroke();};
  const H_=c.height;
  if(kind==='schwert'||kind==='weltenspalter'){const ws=kind==='weltenspalter',bw=ws?17:9;glowC(cx,H_*.4,ws?60:34,col+(ws?'cc':'55'));
    poly([cx-bw,H_-58,cx-bw,30,cx,8,cx+bw,30,cx+bw,H_-58],ws?'#1c1824':'#d8dce8','#000');if(ws){g.fillStyle='#c060ff';g.fillRect(cx-3,34,6,H_-96);g.fillStyle='#8af0ff';g.fillRect(cx-1,40,2,H_-108);}else{g.strokeStyle='#8a90a0';g.lineWidth=2;g.beginPath();g.moveTo(cx,30);g.lineTo(cx,H_-62);g.stroke();}
    poly([cx-(ws?30:22),H_-62,cx+(ws?30:22),H_-62,cx+(ws?30:22),H_-52,cx-(ws?30:22),H_-52],ws?'#2a2236':col,'#000');g.fillStyle='#5a3418';g.fillRect(cx-5,H_-52,10,30);g.strokeRect(cx-5,H_-52,10,30);
    g.fillStyle=ws?'#ff60ff':'#ffd040';g.beginPath();g.arc(cx,H_-16,8,0,7);g.fill();g.stroke();}
  else if(kind==='axt'){glowC(cx,50,40,col+'55');g.strokeStyle='#000';g.lineWidth=11;g.beginPath();g.moveTo(cx,H_-10);g.lineTo(cx,26);g.stroke();g.strokeStyle='#8a5a30';g.lineWidth=6;g.stroke();
    for(const s of[-1,1])poly([cx,34,cx+s*26,22,cx+s*30,58,cx,62],'#d0d4e0','#000');g.fillStyle=col;g.fillRect(cx-4,30,8,34);}
  else if(kind==='hammer'){glowC(cx,44,40,col+'55');g.strokeStyle='#000';g.lineWidth=11;g.beginPath();g.moveTo(cx,H_-10);g.lineTo(cx,40);g.stroke();g.strokeStyle='#6a4020';g.lineWidth=6;g.stroke();
    poly([cx-28,28,cx+28,28,cx+28,58,cx-28,58],'#a8acb8','#000');g.fillStyle=col;g.fillRect(cx-28,40,56,6);}
  else if(kind==='ruestung'){glowC(cx,H_/2,70,col+'30');poly([cx-24,14,cx+24,14,cx+56,40,cx+44,70,cx+36,64,cx+36,H_-16,cx-36,H_-16,cx-36,64,cx-44,70,cx-56,40],'#a8acb8','#000',4);
    g.strokeStyle='#6a7080';g.lineWidth=3;for(const y of[80,110,140]){g.beginPath();g.moveTo(cx-34,y);g.lineTo(cx+34,y);g.stroke();}g.fillStyle=col;g.beginPath();g.arc(cx,52,10,0,7);g.fill();g.stroke();}
  else if(kind==='helm'){glowC(cx,64,56,col+'40');poly([cx-44,H_-26,cx-44,60,cx-30,30,cx,20,cx+30,30,cx+44,60,cx+44,H_-26],'#b0b4c0','#000',4);g.fillStyle='#1a1a22';g.fillRect(cx-30,66,60,10);g.fillRect(cx-4,66,8,40);
    g.fillStyle=col;g.fillRect(cx-44,H_-34,88,8);}
  else if(slot==='stab'){g.strokeStyle='#2a1608';g.lineWidth=13;g.beginPath();g.moveTo(cx+6,c.height-10);g.lineTo(cx-4,46);g.stroke();g.strokeStyle='#8a5a30';g.lineWidth=8;g.stroke();
    g.strokeStyle='#c89a5a';g.lineWidth=3;g.beginPath();g.moveTo(cx+4,c.height-16);g.lineTo(cx-5,50);g.stroke();for(const y of[90,130]){g.fillStyle='#d8b060';g.fillRect(cx-9+(y-46)*-.06,y,16,6);}
    glowC(cx-4,32,30,col+'aa');g.fillStyle=col;g.strokeStyle='#000';g.lineWidth=3;g.beginPath();g.arc(cx-4,32,14,0,7);g.fill();g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(cx-9,27,4,0,7);g.fill();}
  else if(slot==='hut'){glowC(cx,70,60,col+'40');g.fillStyle='#3a2a7a';g.strokeStyle='#000';g.lineWidth=4;g.beginPath();g.ellipse(cx,c.height-30,56,14,0,0,7);g.fill();g.stroke();
    g.beginPath();g.moveTo(cx-34,c.height-34);g.quadraticCurveTo(cx-10,40,cx+38,10);g.quadraticCurveTo(cx+10,60,cx+34,c.height-34);g.closePath();g.fill();g.stroke();
    g.fillStyle=col;g.fillRect(cx-32,c.height-48,66,11);g.strokeRect(cx-32,c.height-48,66,11);g.fillStyle='#ffe27a';g.font='bold 22px Georgia';g.textAlign='center';g.fillText('★',cx+2,c.height-58);}
  else if(slot==='robe'){glowC(cx,c.height/2,70,col+'30');g.fillStyle='#4a3a9a';g.strokeStyle='#000';g.lineWidth=4;g.beginPath();g.moveTo(cx-20,18);g.lineTo(cx+20,18);g.lineTo(cx+58,62);g.lineTo(cx+44,80);g.lineTo(cx+30,66);g.lineTo(cx+42,c.height-12);
    g.lineTo(cx-42,c.height-12);g.lineTo(cx-30,66);g.lineTo(cx-44,80);g.lineTo(cx-58,62);g.closePath();g.fill();g.stroke();g.strokeStyle=col;g.lineWidth=6;g.beginPath();g.moveTo(cx,22);g.lineTo(cx,c.height-14);g.stroke();
    g.beginPath();g.moveTo(cx-40,c.height-24);g.lineTo(cx+40,c.height-24);g.stroke();g.fillStyle='#ffe27a';g.beginPath();g.arc(cx,40,6,0,7);g.fill();}
  else if(slot==='amu'){g.strokeStyle='#c8b070';g.lineWidth=3;g.beginPath();g.arc(cx,10,24,.25*PI,.75*PI,true);g.stroke();glowC(cx,40,26,col+'aa');g.fillStyle='#d8b060';g.strokeStyle='#000';g.beginPath();g.arc(cx,40,15,0,7);g.fill();g.stroke();
    g.fillStyle=col;g.beginPath();g.moveTo(cx,30);g.lineTo(cx+9,40);g.lineTo(cx,50);g.lineTo(cx-9,40);g.closePath();g.fill();g.stroke();}
  else{glowC(cx,38,28,'#ff4a6a66');g.fillStyle='#8ad0ff55';g.strokeStyle='#000';g.lineWidth=3;g.beginPath();g.arc(cx,40,16,0,7);g.fill();g.stroke();g.fillStyle='#ff3a5a';g.beginPath();g.arc(cx,43,12,0,PI);g.fill();
    g.fillStyle='#c89a5a';g.fillRect(cx-6,12,12,12);g.strokeRect(cx-6,12,12,12);g.fillStyle='#fff';g.beginPath();g.arc(cx-6,34,3,0,7);g.fill();}
  return ICON[k]=c.toDataURL();}
/* Aktionen */
function equipIt(it){const old=RPG.eq[it.slot];RPG.eq[it.slot]=it;RPG.inv=RPG.inv.filter(x=>x!==it);if(old)RPG.inv.push(old);recomputeStats();beep(700,.12,'triangle');save();}
function unequipSlot(s){const it=RPG.eq[s];if(!it)return;if(!invFits(it)){toast('Rucksack voll');return;}RPG.inv.push(it);delete RPG.eq[s];recomputeStats();beep(500,.1,'triangle');save();}
function sellIt(it){RPG.inv=RPG.inv.filter(x=>x!==it);player.gold+=it.val;beep(1000,.1,'triangle');feed(`${it.name} für ${it.val} Gold verkauft`,'#ffc83d');updHUD();save();}
function dropIt(it){RPG.inv=RPG.inv.filter(x=>x!==it);dropItem(it,player.pos.x,player.pos.z);beep(300,.1,'triangle');feed(`${it.name} weggeworfen`,'#d8d0b0');save();}
function drinkPot(){if(player.pots<=0)return;if(player.hp>=player.maxHp){toast('Du bist schon gesund');return;}player.pots--;player.hp=Math.min(player.maxHp,player.hp+3+tal('quell'));flash('#ff7ab0',.3);beep(700,.25,'sine',.07);updHUD();save();}
/* Darstellung */
let invSel=null,invHover=null,invDrag=null,invLastClick=0;
const sameSrc=(a,b)=>!!a&&!!b&&a.k===b.k&&a.id===b.id&&a.slot===b.slot;
const findInv=id=>RPG.inv.find(x=>x.id===id);
function selItem(s){if(!s)return null;if(s.k==='pot')return player.pots>0?{pot:true,slot:'pot'}:null;if(s.k==='eq')return RPG.eq[s.slot]||null;return findInv(s.id)||null;}
function el(t,c,txt){const e=document.createElement(t);if(c)e.className=c;if(txt!==undefined)e.textContent=txt;return e;}
function itemEl(it,w,h,src){const d=el('div','sk-it'+(it.pot?' pot':''));d.style.setProperty('--rc',it.pot?'#ff4a6a':RAR[it.r].c);d.style.width=`calc(var(--cell)*${w})`;d.style.height=`calc(var(--cell)*${h})`;
  const im=new Image();im.src=itemIcon(it.slot,it.r|0,typeof itemLook==='function'?itemLook(it):it.kind);im.alt='';im.draggable=false;d.appendChild(im);if(it.pot)d.appendChild(el('b','cnt','×'+player.pots));else if(it.r>=2)d.appendChild(el('i','rar'));
  d.title=it.pot?'Heiltrank':it.name;d.tabIndex=0;if(sameSrc(invSel,src))d.classList.add('sel');bindItem(d,it,src);return d;}
function bindItem(d,it,src){
  d.addEventListener('pointerenter',()=>{if(invDrag)return;invHover=src;renderInfo();});d.addEventListener('pointerleave',()=>{if(sameSrc(invHover,src)){invHover=null;renderInfo();}});
  d.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'){e.preventDefault();primary(src);}else if(e.key===' '){e.preventDefault();invSel=src;renderInv();}});
  d.addEventListener('contextmenu',e=>{e.preventDefault();invSel=src;invHover=null;renderInv();});
  d.addEventListener('pointerdown',e=>{if(e.button!==0)return;e.preventDefault();e.stopPropagation();try{d.setPointerCapture(e.pointerId);}catch(_){}invDrag={src,x:e.clientX,y:e.clientY,on:false,ghost:null,el:d};});
  d.addEventListener('pointermove',e=>{const g=invDrag;if(!g||g.el!==d)return;
    if(!g.on&&Math.hypot(e.clientX-g.x,e.clientY-g.y)>5){g.on=true;const r=d.getBoundingClientRect();g.ghost=d.cloneNode(true);g.ghost.classList.add('ghost');g.ghost.style.width=r.width+'px';g.ghost.style.height=r.height+'px';g.ox=e.clientX-r.left;g.oy=e.clientY-r.top;document.body.appendChild(g.ghost);d.classList.add('dragging');}
    if(g.on){g.ghost.style.left=(e.clientX-g.ox)+'px';g.ghost.style.top=(e.clientY-g.oy)+'px';document.querySelectorAll('.sk-drop.hot').forEach(x=>x.classList.remove('hot'));const t=dropTarget(e);if(t)t.classList.add('hot');}});
  const end=e=>{const g=invDrag;if(!g||g.el!==d)return;invDrag=null;d.classList.remove('dragging');document.querySelectorAll('.sk-drop.hot').forEach(x=>x.classList.remove('hot'));
    if(g.on){g.ghost.remove();const t=e.type==='pointerup'?dropTarget(e):null;if(t)dropOn(src,t.dataset.drop);return;}
    if(e.type!=='pointerup')return;const now=performance.now();if(sameSrc(invSel,src)&&now-invLastClick<380){invLastClick=0;primary(src);return;}invLastClick=now;invSel=src;invHover=null;renderInv();};
  d.addEventListener('pointerup',end);d.addEventListener('pointercancel',end);}
function dropTarget(e){const t=document.elementFromPoint(e.clientX,e.clientY);return t&&t.closest?t.closest('[data-drop]'):null;}
function dropOn(src,where){const it=selItem(src);if(!it)return;
  if(where.startsWith('eq:')){const s=where.slice(3);if(src.k==='inv'){if(it.slot!==s){toast(`Passt nicht: ${SLOTN[it.slot]} gehört nicht in den Platz „${SLOTN[s]}“`);return;}equipIt(it);invSel={k:'eq',slot:s};}else if(src.k==='pot')toast('Tränke bleiben im Rucksack. Doppelklick zum Trinken.');}
  else if(where==='bag'){if(src.k==='eq'){unequipSlot(src.slot);invSel=null;}}
  else if(where==='sell'){if(src.k==='inv'){sellIt(it);invSel=null;}else toast(src.k==='eq'?'Erst ablegen, dann verkaufen':'Tränke kann man nicht verkaufen');}
  else if(where==='trash'){if(src.k==='inv'){dropIt(it);invSel=null;}else toast(src.k==='eq'?'Erst ablegen, dann wegwerfen':'Tränke behältst du lieber');}
  renderInv();}
function primary(src){const it=selItem(src);if(!it)return;if(src.k==='pot')drinkPot();else if(src.k==='eq'){unequipSlot(src.slot);invSel=null;}else{equipIt(it);invSel={k:'eq',slot:it.slot};}invHover=null;renderInv();}
function bar(lbl,v,max,txt,col){const r=el('div','sk-bar');r.appendChild(el('span','',lbl));const b=el('div','b');const f=el('i');f.style.width=Math.max(2,Math.min(100,v/max*100))+'%';if(col)f.style.background=col;b.appendChild(f);r.appendChild(b);r.appendChild(el('em','',txt));return r;}
const hex6=n=>'#'+n.toString(16).padStart(6,'0');
renderInv=function(){const L=$('invL');L.textContent='';const wrap=el('div','sk-wrap');
  /* Ausrüstung */
  const eq=el('section','sk-col sk-eq');eq.appendChild(el('h3','',`${CL().ic} ${customName()||'Fennick'} · ${CL().n} · Stufe ${player.lv}`));
  const doll=el('div','sk-doll');const POS={hut:[1.2,0],stab:[0,2.2],robe:[1.2,2.2],amu:[3.4,2.2],ohren:[3.4,.6],socken:[3.4,3.4],ruecken:[0,.6]};
  for(const s of Object.keys(POS)){const[w,h]=ISZ[s],[x,y]=POS[s];const sl=el('div','sk-slot sk-drop');sl.dataset.drop='eq:'+s;sl.style.left=`calc(var(--cell)*${x})`;sl.style.top=`calc(var(--cell)*${y})`;sl.style.width=`calc(var(--cell)*${w})`;sl.style.height=`calc(var(--cell)*${h})`;
    sl.appendChild(el('small','',{stab:'Waffe',hut:'Kopf',robe:'Körper',amu:'Amu',ohren:'Ohren',socken:'Schuhe',ruecken:'Rücken'}[s]));const it=RPG.eq[s];if(it)sl.appendChild(itemEl(it,w,h,{k:'eq',slot:s}));doll.appendChild(sl);}
  eq.appendChild(doll);
  const sk=el('div','sk-skins');sk.appendChild(el('h4','','Garderobe'));const sr=el('div','row2');(SKINS[player.cls]||SKINS.magier).forEach((s,i)=>{const b=el('button','sk-skin'+(skinIdx()===i?' on':'')+(SKIN_LV[i]>player.lv?' lock':''));b.type='button';
    const sw=el('i');sw.style.background=hex6(s.robe);sw.style.boxShadow=`0 0 8px ${hex6(s.orb)}`;b.appendChild(sw);b.appendChild(el('span','',SKIN_LV[i]>player.lv?`🔒 Stufe ${SKIN_LV[i]}`:s.n));b.title=s.n;b.onclick=()=>{setSkin(i);renderInv();};sr.appendChild(b);});sk.appendChild(sr);eq.appendChild(sk);
  const st=el('div','sk-stats');const dm=totalDmg()*dmgMul();st.append(bar('Herzen',player.maxHp,20,`${player.hp}/${player.maxHp}`,'#e8402a'),bar('Mana',maxMp(),40,`${Math.floor(RPG.mp)}/${maxMp()}`,'#5ab0ff'),bar('Schaden',dm,20,dm.toFixed(1),'#ff9a3a'),
    bar('Krit',critCh(),.75,Math.round(critCh()*100)+'%','#ffd23a'),bar('Blocken',blockCh(),.5,Math.round(blockCh()*100)+'%','#d8d8e0'),bar('Tempo',speedMul(),1.6,Math.round(speedMul()*100)+'%','#7dffea'),bar('Glück',goldMul(),2,Math.round(goldMul()*100)+'%','#5aff8a'));eq.appendChild(st);
  /* Info */
  const info=el('section','sk-col sk-info');info.id='skInfo';
  /* Rucksack */
  const bag=el('section','sk-col sk-bag');bag.appendChild(el('h3','','Rucksack'));const grid=el('div','sk-grid sk-drop');grid.dataset.drop='bag';
  const pk=packInv(RPG.inv,player.pots)||[];for(const p of pk){const src=p.it.pot?{k:'pot'}:{k:'inv',id:p.it.id};const d=itemEl(p.it,p.w,p.h,src);d.style.position='absolute';d.style.left=`calc(var(--cell)*${p.x})`;d.style.top=`calc(var(--cell)*${p.y})`;grid.appendChild(d);}
  bag.appendChild(grid);const wt=invWeight(),mx=carryMax();const wb=el('div','sk-weight'+(wt>mx?' over':''));wb.appendChild(el('span','',`Gewicht ${wt.toFixed(1)} / ${mx} kg`+(wt>mx?' · überladen, du bist langsamer':'')));const wf=el('i');wf.style.width=Math.min(100,wt/mx*100)+'%';wb.appendChild(wf);bag.appendChild(wb);
  const ft=el('div','sk-foot');ft.appendChild(el('b','sk-money',`💰 ${player.gold} Gold`));const sell=el('div','sk-zone sk-drop','Verkaufen');sell.dataset.drop='sell';const tr=el('div','sk-zone sk-drop trash','Wegwerfen');tr.dataset.drop='trash';ft.append(sell,tr);bag.appendChild(ft);
  wrap.append(eq,info,bag);L.appendChild(wrap);
  L.appendChild(el('p','sk-help','Ziehen und Ablegen: Gegenstand auf den passenden Ausrüstungsplatz, zurück in den Rucksack, auf „Verkaufen“ oder „Wegwerfen“ ziehen. Doppelklick: anlegen, ablegen oder Trank trinken. Rechtsklick oder einmal antippen: auswählen.'));
  renderInfo();};
function renderInfo(){const box=$('skInfo');if(!box)return;box.textContent='';const src=invHover||invSel,it=selItem(src);box.appendChild(el('h3','','Info'));
  if(!it){box.appendChild(el('p','sk-empty','Wähle einen Gegenstand aus oder fahre mit der Maus darüber.'));return;}
  const pic=el('div','sk-pic');const im=new Image();im.src=itemIcon(it.slot,it.r|0,typeof itemLook==='function'?itemLook(it):it.kind);im.alt='';pic.appendChild(im);box.appendChild(pic);
  if(it.pot){box.appendChild(el('b','sk-name','Heiltrank'));box.appendChild(el('small','',`Verbrauchsgut · ${player.pots} Stück · je ${IWT.pot} kg`));box.appendChild(el('p','',`Heilt ${3+tal('quell')} Herzen. Taste H oder Doppelklick.`));
    if(!invHover||sameSrc(invHover,invSel)){const b=el('button','btn','Trinken');b.onclick=()=>{drinkPot();renderInv();};box.appendChild(b);}return;}
  const nm=el('b','sk-name',it.name);nm.style.color=RAR[it.r].c;box.appendChild(nm);box.appendChild(el('small','',`${RAR[it.r].n} · ${SLOTN[it.slot]} · Stufe ${it.lvl} · ${IWT[it.slot]} kg · ${it.val} Gold`));
  const isEq=src.k==='eq',cmp=isEq?null:RPG.eq[it.slot];const ul=el('ul','sk-st');
  for(const[k,v]of Object.entries(it.st)){const li=el('li','',`+${v}${AFF[k].u} ${AFF[k].n}`);if(cmp){const df=v-(cmp.st[k]|0);if(df)li.appendChild(el('em',df>0?'up':'dn',` (${df>0?'+':''}${df})`));}ul.appendChild(li);}
  if(cmp)for(const[k,v]of Object.entries(cmp.st))if(!(k in it.st))ul.appendChild(el('li','dn',`−${v}${AFF[k].u} ${AFF[k].n}`));box.appendChild(ul);
  if(!isEq)box.appendChild(el('p','sk-cmp',cmp?`Verglichen mit: ${cmp.name}`:`Der Platz „${SLOTN[it.slot]}“ ist leer.`));
  if(invHover&&!sameSrc(invHover,invSel))return;
  const row=el('div','sk-btns');const mk=(t,f,cls)=>{const b=el('button','btn'+(cls?' '+cls:''),t);b.onclick=()=>{f();renderInv();};row.appendChild(b);};
  if(isEq)mk('Ablegen',()=>{unequipSlot(src.slot);invSel=null;});else{mk('Anlegen',()=>{equipIt(it);invSel={k:'eq',slot:it.slot};});mk(`Verkaufen (${it.val} G)`,()=>{sellIt(it);invSel=null;});mk('Wegwerfen',()=>{dropIt(it);invSel=null;},'dim');}
  box.appendChild(row);}

/* ===== Einstellungen: Grafik und Kamera ===== */
function renderSet(){const L=$('setL');L.textContent='';const tb=el('div','set-tabs');[['pro','Profil'],['gfx','Grafik & Kamera'],['ctl','Steuerung']].forEach(([k,n])=>{const b=el('button','set-tab'+(setTab===k?' on':''),n);b.type='button';b.setAttribute('aria-pressed',setTab===k);b.onclick=()=>{setTab=k;renderSet();};tb.appendChild(b);});L.appendChild(tb);if(setTab==='ctl'){renderCtl(L);return;}if(setTab==='pro'){renderPro(L);return;}
  L.appendChild(el('h3','','Grafik'));L.appendChild(el('p','sk-help','Weniger Wackeln und mehr Auflösung sehen ruhiger aus, brauchen aber mehr Leistung. Beim Ändern lädt das Spiel kurz neu, dein Spielstand bleibt erhalten.'));
  const gr=el('div','row2');[['Retro','Starkes PS1-Wackeln, niedrige Auflösung, am schnellsten'],['Ausgewogen','Leichtes Wackeln, schärfer (Standard)'],['Scharf','Kein Wackeln, volle Auflösung, braucht am meisten Leistung']].forEach(([n,d],i)=>{const b=el('button','opt'+(GFX===i?' on':''));b.type='button';b.appendChild(el('b','',n));b.appendChild(el('small','',d));
    b.onclick=()=>{if(i===GFX)return;try{localStorage.setItem('sf-gfx',String(i));}catch(e){}if(state!=='title')save();location.reload();};gr.appendChild(b);});L.appendChild(gr);
  L.appendChild(el('h3','','Kamera (Taste V)'));const cr=el('div','row2');CAMN.forEach((n,i)=>{const b=el('button','opt'+(camMode===i?' on':''));b.type='button';b.appendChild(el('b','',n));b.appendChild(el('small','',['Hinter Fennick','Weiter Überblick','Nah über der Schulter','Durch Fennicks Augen','Von hoch oben'][i]));b.onclick=()=>{setCamMode(i);renderSet();};cr.appendChild(b);});L.appendChild(cr);}
/* Einstellungen: Tab Steuerung (Tastenbelegung, Maus-Empfindlichkeit, Y-Achse) */
let setTab='pro',sensV=null,invyV=null;
function SENS(){if(sensV===null){try{const v=parseFloat(localStorage.getItem('sf-sens'));sensV=isFinite(v)?Math.max(.3,Math.min(2.5,v)):1;}catch(e){sensV=1;}}return sensV;}
function INVY(){if(invyV===null){try{invyV=localStorage.getItem('sf-invy')==='1';}catch(e){invyV=false;}}return invyV;}
const CTL=[
 ['Bewegung',[['W A S D / Pfeiltasten','Laufen'],['Umschalt (Shift)','Rennen'],['Leertaste','Springen'],['Q','Kamera drehen'],['B','Reisebesen auf- und absteigen'],['Maus ziehen','Kamera schwenken'],['Mausrad','Zoom']]],
 ['Kampf',[['Klick / F / J','Angriff, gedrückt halten = Dauerangriff (Feuerhexer: F halten lädt auf). Zielt auf den Gegner, auf den die Kamera schaut'],['Q antippen / Mausrad-Klick','Ziel fixieren: Kamera und Figur bleiben auf den Gegner gerichtet, du kannst ihn umkreisen'],['Shift antippen','Ausweichrolle (kostet Ausdauer, im letzten Moment = Konter). Shift halten = rennen'],['R','Feuerball'],['C','Frostring'],['X','Sternenschild'],['H','Heiltrank trinken'],['G','Freunde in der Nähe heilen']]],
 ['Menüs',[['I','Inventar'],['K','Skilltree'],['L','Questbuch (Quest verfolgen)'],['M','Weltkarte'],['O','Klasse wechseln'],['P','Einstellungen'],['U','Updates'],['Esc','Menü schließen']]],
 ['Kamera',[['V','Kameraansicht wechseln: Normal, Weit, Schulter, Ego-Sicht, Von oben']]],
 ['Mehrspieler',[['Enter / T','Chat'],['Klick auf die Uhr','Abstimmung Tag oder Nacht'],['Klick auf „online“','Spielerliste, Name ändern, Hinreisen']]],
 ['Gesten',[['1','Winken'],['2','Tanzen'],['3','Verbeugen'],['4','Jubeln'],['5','Caramell-Tanz'],['6','UwU']]],
 ['Sprechen',[['E','Mit NPCs sprechen, Dinge benutzen'],['Klick / Enter','Dialog weiter']]]];
function renderCtl(L){
  L.appendChild(el('h3','','Maus'));const sr=el('div','ctl-row');const lb=el('label','','Kamera-Empfindlichkeit');lb.htmlFor='sensR';const rg=el('input');rg.type='range';rg.id='sensR';rg.min='0.3';rg.max='2.5';rg.step='0.1';rg.value=String(SENS());
  const out=el('b','',SENS().toFixed(1)+'×');rg.oninput=()=>{sensV=+rg.value;out.textContent=sensV.toFixed(1)+'×';try{localStorage.setItem('sf-sens',String(sensV));}catch(e){}};
  for(const ev of['keydown','keyup'])rg.addEventListener(ev,e=>e.stopPropagation());sr.append(lb,rg,out);L.appendChild(sr);
  const ir=el('label','ctl-row ctl-chk');const cb=el('input');cb.type='checkbox';cb.checked=INVY();cb.onchange=()=>{invyV=cb.checked;try{localStorage.setItem('sf-invy',cb.checked?'1':'0');}catch(e){}};ir.append(cb,el('span','','Kamera hoch/runter umkehren (Y-Achse)'));L.appendChild(ir);
  L.appendChild(el('h3','','Tastenbelegung'));const grid=el('div','ctl-grid');
  for(const[cat,rows]of CTL){const box=el('div','ctl-box');box.appendChild(el('h4','',cat));const dl=el('dl');for(const[k,d]of rows){const dt=el('dt');for(const part of k.split(' / ')){if(dt.childNodes.length)dt.appendChild(document.createTextNode(' / '));dt.appendChild(el('kbd','',part));}dl.append(dt,el('dd','',d));}box.appendChild(dl);grid.appendChild(box);}
  L.appendChild(grid);
  L.appendChild(el('p','sk-help','Auf dem Handy: linker Stick zum Laufen, Wischen auf dem Bildschirm dreht die Kamera, die Knöpfe rechts zaubern. Lange auf „Geste“ drücken heilt Freunde.'));}
function renderPro(L){L.appendChild(el('h3','','Name'));L.appendChild(el('p','sk-help','Dein Name steht über deinem Kopf, auf der Karte, im Chat und in der Spielerliste. Leer lassen für den Standardnamen.'));
  const f=el('form','ctl-row');const i=el('input');i.id='proName';i.maxLength=20;i.placeholder='Dein Name';i.value=customName();i.setAttribute('aria-label','Dein Name');
  i.style.cssText='flex:1;min-width:180px;font:16px var(--body);padding:8px 10px;border-radius:4px;border:2px solid var(--gold);background:#120828;color:var(--paper)';for(const ev of['keydown','keyup'])i.addEventListener(ev,e=>e.stopPropagation());
  const b=el('button','btn','Name speichern');b.type='submit';const ok=el('span','pro-ok','');f.append(i,b,ok);f.onsubmit=e=>{e.preventDefault();const n=setCustomName(i.value);i.value=n;ok.textContent=n?`✓ Du heißt jetzt ${n}`:'✓ Standardname';toast(n?`Du heißt jetzt ${n}`:'Name zurückgesetzt');save();};L.appendChild(f);
  L.appendChild(el('h3','','Klasse und Aussehen'));const c=CL();L.appendChild(el('p','',`${c.ic} ${c.n} · Stufe ${player.lv} · Skin: ${((SKINS[player.cls]||SKINS.magier)[skinIdx()]||{}).n||'-'}`));
  const r=el('div','row2');const b1=el('button','btn','Klasse wechseln (O)');b1.type='button';b1.onclick=()=>{closeMenu('setP');openMenu('clsP',renderCls);};const b2=el('button','btn','Skins im Inventar (I)');b2.type='button';b2.onclick=()=>{closeMenu('setP');openMenu('invP',renderInv);};r.append(b1,b2);L.appendChild(r);}
$('setBtn').onclick=()=>openMenu('setP',renderSet);$('setX').onclick=()=>closeMenu('setP');
addEventListener('keydown',e=>{if(e.repeat)return;if(e.code==='Escape'&&!$('setP').hidden)closeMenu('setP');else if(e.code==='KeyP'&&(state==='play'||!$('setP').hidden))openMenu('setP',renderSet);});

