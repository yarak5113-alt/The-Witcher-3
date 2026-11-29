/* Der Fluch der Sonnenfratze — 41-kosmetik.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Kosmetik-Sets =====
   Neuer Platz „Rücken“ (Schweif, Puschel, Flügel). Sets mit Bonus:
   Katze (3 von: Katzenohren, Pfotensocken, Samtpfoten, Katzenschwanz) · Fuchs (Fuchsohren + Fuchsschweif) · Hase (Hasenohren + Puschelschwanz)
   Drache (Drachenhörner + Drachenflügel). Im Miezomaten zu kaufen oder als Kapsel. */
const KOS={
  fuchsohren:{slot:'ohren',m:'k_fuchsohr',n:'Fuchsohren',set:'fuchs',st:{gold:8},r:2,p:3000},
  fschweif:{slot:'ruecken',m:'k_fschweif',n:'Fuchsschweif',set:'fuchs',st:{spd:5},r:2,p:3000,back:'tail'},
  hasenohren:{slot:'ohren',m:'k_hasenohr',n:'Hasenohren',set:'hase',st:{spd:4},r:2,p:2500},
  puschel:{slot:'ruecken',m:'k_puschel',n:'Puschelschwanz',set:'hase',st:{hp:1},r:2,p:2500,back:'puschel'},
  drachhorn:{slot:'ohren',m:'k_drachhorn',n:'Drachenhörner',set:'drache',st:{dmg:2,krit:4},r:3,p:6000},
  fluegel:{slot:'ruecken',m:'k_fluegel',n:'Drachenflügel',set:'drache',st:{spd:6,def:4},r:3,p:9000,back:'wing'},
  kschwanz:{slot:'ruecken',m:'k_kschwanz',n:'Katzenschwanz',set:'katze',st:{krit:3},r:2,p:2500,back:'tail',col:1}};
const KOS_LAST={v:undefined};
const SETB={katze:{n:'Katzen-Set',need:3,st:()=>({krit:8,spd:6}),d:'+8 % Krit, +6 % Tempo'},fuchs:{n:'Fuchs-Set',need:2,st:()=>({spd:10,gold:15}),d:'+10 % Tempo, +15 % Gold'},
  hase:{n:'Hasen-Set',need:2,st:()=>({spd:8,hp:2}),d:'+8 % Tempo, +2 Herzen'},drache:{n:'Drachen-Set',need:2,st:()=>({dmg:3+Math.floor(player.lv/5),krit:6}),d:'+Schaden (wächst mit der Stufe), +6 % Krit'}};
Object.defineProperty(SLOTS,'ruecken',{value:{n:'Rücken',g:'m',bases:['Schweif'],main:'spd'},enumerable:false});
Object.assign(ISZ,{ruecken:[1,1]});Object.assign(IWT,{ruecken:.3,setb:1e-9});Object.assign(SLOTN,{ruecken:'Rücken'});
/* Rückenteile je Klasse: [Höhe, z] für Schweif und Flügel */
const KOS_BACK={tail:{magier:[1.0,-.62],ritter:[1.0,-.34],feuer:[1.0,-.6],druide:[1.0,-.66],strolch:[.95,-.3]},wing:{magier:[1.75,-.36],ritter:[1.75,-.4],feuer:[1.75,-.36],druide:[1.75,-.4],strolch:[1.6,-.3]}};
function kosItem(id,col){const K=KOS[id],t=catTier(),st={};for(const k in K.st)st[k]=Math.max(1,Math.round(K.st[k]*(1+t*.15)));
  return{id:RPG.uid++,slot:K.slot,r:K.r,kind:id,col:K.col?(col||'schwarz'):undefined,set:K.set,name:K.n+(K.col?` (${CAT_COL[col||'schwarz'].n})`:''),st,lvl:t,val:500};}
function kosGive(id,col,how){F.catOwn=F.catOwn||{};const k='kos:'+id+(col?':'+col:'');if(F.catOwn[k]){const g=KOS[id].p/4|0;player.gold+=g;toast(`Doppelt! Mietze tauscht ${KOS[id].n} gegen ${g} Gold.`);return;}
  F.catOwn[k]=1;const it=kosItem(id,col);if(!invFits(it)){toast('Rucksack voll! Mietze legt es dir vor die Füße.');dropItem(it,player.pos.x,player.pos.z);}else addItem(it);
  sfx('miau');if(typeof agBanner==='function')agBanner(how==='zieh'?'MIAU!':'GEKAUFT',it.name,RAR[it.r].c,3);}
/* Katzenteile zählen fürs Katzen-Set, auch alte ohne set-Markierung */
function kosCount(k){let n=0;for(const s in RPG.eq){const it=RPG.eq[s];if(!it)continue;if(it.set===k)n++;else if(k==='katze'&&(it.kind==='ohren'||it.kind==='socken'||it.kind==='pfoten'))n++;}return n;}
{const _rc=recomputeStats;recomputeStats=function(){delete RPG.eq.setb;const st={},names=[];for(const k in SETB){if(kosCount(k)>=SETB[k].need){const b=SETB[k].st();for(const a in b)st[a]=(st[a]||0)+b[a];names.push(SETB[k].n);}}
  if(names.length)RPG.eq.setb={id:-79,slot:'setb',r:2,name:names.join(', '),st,lvl:1,val:0};
  if(names.join()!==(KOS_LAST.v||'')){if(names.length&&KOS_LAST.v!==undefined)toast('Set-Bonus aktiv: '+names.join(', '));KOS_LAST.v=names.join();}return _rc();};}
/* Aussehen: Kopf- und Rückenteile */
applyCatLook=function(B){const eo=RPG.eq.ohren,es=RPG.eq.socken,er=RPG.eq.ruecken,cls=HEROL.cls||'magier';
  const key=(eo?eo.kind+eo.col:'-')+'/'+(es?es.col:'-')+'/'+(er?er.kind+er.col:'-')+'/'+cls;if(B.catK===key)return;B.catK=key;
  if(B.cat){for(const o of B.cat)if(o.parent)o.parent.remove(o);}B.cat=[];B.wings=null;
  if(eo){const mn=KOS[eo.kind]?KOS[eo.kind].m:'k_ohren';withMdl(mn,()=>{if(hero.userData.body!==B||B.catK!==key)return;const a=CAT_EAR[cls]||CAT_EAR.magier,m=catTint(mdlClone(mn),eo.col);
    m.position.set(0,a[0],a[1]);m.scale.setScalar(a[2]);(HEROL.root||hero).add(m);B.cat.push(m);});}
  if(es)withMdl('k_socke',()=>{if(hero.userData.body!==B||B.catK!==key)return;for(const L of[B.legL,B.legR]){if(!L)continue;const m=catTint(mdlClone('k_socke'),es.col);L.add(m);B.cat.push(m);}});
  if(er&&KOS[er.kind]){const K=KOS[er.kind],mn=K.m,bk=K.back==='wing'?'wing':'tail';withMdl(mn,()=>{if(hero.userData.body!==B||B.catK!==key)return;const a=(KOS_BACK[bk][cls]||KOS_BACK[bk].magier),m=catTint(mdlClone(mn),er.col);
    m.position.set(0,a[0]+(K.back==='puschel'?-.05:0),a[1]);m.scale.setScalar(K.back==='puschel'?1.3:1.1);(HEROL.root||hero).add(m);B.cat.push(m);if(bk==='wing')B.wings=[m.getObjectByName('wingL'),m.getObjectByName('wingR')];else B.tail=m;});}};
/* Flügel schlagen, Schweif wedelt */
ANIM.kosmetik=dt=>{const B=hero.userData.body;if(!B)return;const mv=Math.hypot(CB.pv.x,CB.pv.z)>1;
  if(B.wings&&B.wings[0]){const f=Math.sin(time*(mv?9:2.5))*(mv?.55:.18);B.wings[0].rotation.y=-.25-f;B.wings[1].rotation.y=.25+f;}
  if(B.tail&&RPG.eq.ruecken&&KOS[RPG.eq.ruecken.kind]&&KOS[RPG.eq.ruecken.kind].back==='tail'){B.tail.rotation.y=Math.sin(time*(mv?7:2))*.25;}};
/* Inventarbilder */
{const _il=itemLook;itemLook=function(it){if(it&&KOS[it.kind])return'kos:'+it.kind+(it.col?':'+it.col:'');return _il(it);};}
{const _lm=lookModel;lookModel=function(look){const[a,b,c]=look.split(':');if(a!=='kos')return _lm(look);const K=KOS[b];if(!K)return null;
  return{m:K.m,ry:K.back==='wing'?Math.PI:K.back?-1.25:.25,rz:0,col:c};};}
/* Fallback-Bild Rücken */
{const _ii=itemIcon;itemIcon=function(slot,r,kind){if(slot==='ruecken'&&(!kind||kind.indexOf(':')<0)){const k='ruecken'+r+'fb';if(ICON[k])return ICON[k];const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');
  g.strokeStyle='#e8742a';g.lineWidth=12;g.lineCap='round';g.beginPath();g.moveTo(14,50);g.quadraticCurveTo(30,10,52,16);g.stroke();return ICON[k]=c.toDataURL();}return _ii(slot,r,kind);};}
/* Miezomat: Reihen und Kapseln */
function kosRows(){const out=[];for(const id in KOS){const K=KOS[id],cols=K.col?Object.keys(CAT_COL):[null];for(const col of cols){if((F.catOwn||{})['kos:'+id+(col?':'+col:'')])continue;
    out.push({n:K.n+(col?` (${CAT_COL[col].n})`:''),c:RAR[K.r].c,d:`${SLOTN[K.slot]} · ${SETB[K.set].n}: ${SETB[K.set].d}`,p:K.p+' Gold',ok:()=>player.gold>=K.p,buy:()=>{player.gold-=K.p;kosGive(id,col,'kauf');}});}}return out;}
{const _pr=petRows;petRows=function(){return kosRows().concat(_pr());};}
{const _md=miezDraw;miezDraw=function(){if(player.gold>=MZ.price&&Math.random()<.07){player.gold-=MZ.price;const ids=Object.keys(KOS),id=pick(ids);flash('#ff8ac0',.25);return kosGive(id,KOS[id].col?pick(Object.keys(CAT_COL)):null,'zieh');}return _md();};}
