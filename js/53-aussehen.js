/* Der Fluch der Sonnenfratze — 53-aussehen.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Ausrüstung für andere Spieler sichtbar =====
   Bisher bekamen andere Spieler nur Klasse und Skin. Jetzt steht in der Anwesenheit ein kurzer Aussehens-Text „eq“:
   Waffe | Verzauberung | Ohren | Schuhe | Rücken, z. B. „st:sonne|feuer2|fuchsohren:|weiss|fluegel:“.
   Bei den anderen wird daraus dasselbe Modell gebaut wie beim eigenen Helden (Waffe oder Stab in der Hand, Katzenpfoten, Glühen der Verzauberung,
   Ohren, Socken/Sandalen, Schweif oder Flügel, die schlagen). Unbekannte Werte werden ignoriert. */
function myLook(){if(typeof RPG==='undefined'||!RPG.eq)return'';const eq=RPG.eq,it=eq.stab;
  const w=it&&it.kind==='pfoten'?'pfoten:'+(it.col||'schwarz'):it&&WPN_MDL[it.kind]?'w:'+it.kind:(stabLook(it)?'st:'+stabLook(it):'');
  const e=it&&it.ench&&it.kind!=='pfoten'?it.ench.t+(it.ench.lv|0):'';
  const o=eq.ohren?(KOS[eq.ohren.kind]?eq.ohren.kind:'ohren')+':'+(eq.ohren.col||''):'';
  const s=eq.socken?(eq.socken.col||'schwarz'):'';const r=eq.ruecken&&KOS[eq.ruecken.kind]?eq.ruecken.kind+':'+(eq.ruecken.col||''):'';
  return[w,e,o,s,r].join('|').slice(0,160);}
const lkCol=c=>CAT_COL[c]?c:'schwarz';
function lookApply(r){const g=r.g,refs=g.userData.refs||{},B=g.userData.body;if(!B||!B.grip)return;const desc=String(r.pr&&r.pr.eq||'').slice(0,160),cls=refs.cls||'magier',key=desc+'#'+cls;
  if(B.rk===key)return;B.rk=key;for(const x of B.rlook||[])if(x.parent)x.parent.remove(x);B.rlook=[];B.rwings=null;B.rtail=null;
  const[w,e,o,s,bk]=desc.split('|');const own=()=>g.userData.body===B&&B.rk===key;const add=(m,par)=>{par.add(m);B.rlook.push(m);};
  /* Waffe */
  let wk=null;if(w&&w.startsWith('w:')&&WPN_MDL[w.slice(2)])wk='w';else if(w&&w.startsWith('st:')&&STAB_LOOK[w.slice(3)])wk='st';else if(w&&w.startsWith('pfoten:'))wk='p';
  for(const c of B.grip.children)if(c!==refs.orb&&!B.rlook.includes(c))c.visible=!wk;
  if(refs.orb){refs.orb.visible=wk!=='p';refs.orb.position.y=wk==='st'?STAB_LOOK[w.slice(3)].tip:(B.orbY!==undefined?B.orbY:refs.orb.position.y);}
  if(wk==='w'){const k=WPN_MDL[w.slice(2)];withMdl(k,()=>{if(!own())return;const m=mdlClone(k);if(k==='w_weltenspalter')m.scale.setScalar(.9);add(m,B.grip);});}
  else if(wk==='st'){const k=STAB_LOOK[w.slice(3)].m;withMdl(k,()=>{if(!own())return;add(mdlClone(k),B.grip);});}
  else if(wk==='p'){const col=lkCol(w.slice(7));withMdl('k_pfote',()=>{if(!own())return;for(const F_ of[B.foreL,B.foreR]){if(!F_)continue;const m=catTint(mdlClone('k_pfote'),col);m.position.copy(B.grip.position);m.scale.setScalar(1.05);add(m,F_);}});}
  /* Verzauberung */
  if(e&&wk!=='p'&&typeof ENCH!=='undefined'){const t=e.replace(/\d+$/,''),lv=Math.max(1,Math.min(3,+e.slice(t.length)||1));if(ENCH[t]){const fx=new THREE.Group();for(let i=0;i<3;i++){const sp=glow(ENCH[t].c,1.2+lv*.5);sp.position.y=.3+i*.5;fx.add(sp);}add(fx,B.grip);}}
  const root=refs.root||g;
  /* Ohren */
  if(o){const[kind,col]=o.split(':');const mn=KOS[kind]?KOS[kind].m:'k_ohren';withMdl(mn,()=>{if(!own())return;const a=CAT_EAR[cls]||CAT_EAR.magier,m=catTint(mdlClone(mn),lkCol(col));m.position.set(0,a[0],a[1]);m.scale.setScalar(a[2]);add(m,root);});}
  /* Schuhe */
  if(s)withMdl('k_socke',()=>{if(!own())return;for(const L of[B.legL,B.legR]){if(!L)continue;add(catTint(mdlClone('k_socke'),lkCol(s)),L);}});
  /* Rücken */
  if(bk){const[kind,col]=bk.split(':'),K=KOS[kind];if(K&&K.back){const mn=K.m,side=K.back==='wing'?'wing':'tail';withMdl(mn,()=>{if(!own())return;const a=(KOS_BACK[side][cls]||KOS_BACK[side].magier),m=catTint(mdlClone(mn),lkCol(col));
      m.position.set(0,a[0]+(K.back==='puschel'?-.05:0),a[1]);m.scale.setScalar(K.back==='puschel'?1.3:1.1);add(m,root);if(side==='wing')B.rwings=[m.getObjectByName('wingL'),m.getObjectByName('wingR')];else if(K.back==='tail')B.rtail=m;});}}}
ANIM.fremdAussehen=dt=>{if(typeof remotes==='undefined')return;for(const r of remotes.values()){if(!r||!r.g)continue;lookApply(r);const B=r.g.userData.body;if(!B)continue;
  if(B.rwings&&B.rwings[0]){const f=Math.sin(time*4+r.hue*9)*.35;B.rwings[0].rotation.y=-.25-f;B.rwings[1].rotation.y=.25+f;}if(B.rtail)B.rtail.rotation.y=Math.sin(time*3+r.hue*7)*.25;}};
