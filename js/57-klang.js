/* Der Fluch der Sonnenfratze — 57-klang.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Musik und Geräusche: getrennte Lautstärkeregler =====
   Wie in vielen Spielen hat jede Geräuschart ihren eigenen Regler: Gesamtlautstärke, Musik, Wetter, Feindliche Kreaturen, Freundliche Kreaturen,
   Spieler, Welt und Objekte, Umgebung und Menüs. Jede Art läuft über einen eigenen Verstärker (und einen eigenen Hallanteil) in den Hauptregler.
   Dazu neu: ruhige Hintergrundmusik, die ab und zu leise einsetzt (in der Unterwelt und nachts in Moll), und hörbarer Regen mit Donner bei Gewitter.
   Werte liegen in localStorage (sf-v-<art>); der alte Gesamtregler sf-vol und der Schalter für Umgebungsgeräusche werden übernommen. */
const SCAT=[['master','Gesamtlautstärke'],['music','Musik'],['weather','Wetter'],['hostile','Feindliche Kreaturen'],['friendly','Freundliche Kreaturen'],
  ['players','Spieler'],['blocks','Welt und Objekte'],['ambient','Umgebung'],['ui','Menüs']];
const SCV={};
for(const[k]of SCAT){let v=1;try{const s=localStorage.getItem('sf-v-'+k);if(s!==null)v=+s;else if(k==='master'){const o=localStorage.getItem('sf-vol');if(o!==null)v=+o;else v=.8;}
  else if(k==='ambient'&&localStorage.getItem('sf-amb')==='0')v=0;else if(k==='music')v=.7;}catch(e){}SCV[k]=isFinite(v)?Math.max(0,Math.min(1,v)):1;}
SND.vol=SCV.master;SND.amb=true;
const SFXCAT={swing:'players',hit:'players',crit:'players',hurt:'players',roll:'players',step:'players',jump:'players',land:'players',bolt:'players',fire:'players',zap:'players',mshot:'players',
  coin:'players',loot:'players',levelup:'players',eswing:'hostile',roar:'hostile',growl:'hostile',boom:'hostile',die:'hostile',thunder:'weather',miau:'friendly',
  clang:'blocks',break:'blocks',rumble:'blocks',gate:'blocks',chime:'blocks',hum:'blocks',wake:'blocks',pray:'blocks',twinkle:'ambient',ui:'ui',note:'ui',deny:'ui'};
function sndCats(){if(SND.cats||!SND.on)return!!SND.cats;SND.cats={};SND.sends={};for(const[k]of SCAT){if(k==='master')continue;
  const g=ac.createGain();g.gain.value=SCV[k];g.connect(SND.master);SND.cats[k]=g;const s=ac.createGain();s.gain.value=SCV[k];s.connect(SND.rev);SND.sends[k]=s;}SND.master.gain.value=SCV.master;return true;}
sndRoute=function(g,wet,pan){let n=g;if(pan&&ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,pan));g.connect(p);n=p;}
  const c=sndCats()&&SND.cur?SND.cur:null;n.connect(c?SND.cats[c]:SND.master);if(wet>0){const w=ac.createGain();w.gain.value=wet;n.connect(w);w.connect(c?SND.sends[c]:SND.rev);}};
function sndIn(cat,fn){const p=SND.cur;SND.cur=cat;try{return fn();}finally{SND.cur=p;}}
{const _s=sfx;sfx=function(n,...a){const c=SFXCAT[n]||SND.cur||'blocks';if(SCV[c]<=0)return;sndIn(c,()=>_s(n,...a));};}
{const _c=chirp;chirp=function(){sndIn('ambient',_c);};}{const _k=cricket;cricket=function(){sndIn('ambient',_k);};}
{const _a=ANIM.snd;ANIM.snd=dt=>{sndIn('ambient',()=>_a(dt));if(AMB.wg&&!AMB.wired&&sndCats()){try{AMB.wg.disconnect();AMB.wg.connect(SND.cats.ambient);AMB.wired=1;}catch(e){}}};}
function sndSet(k,v){SCV[k]=v;if(k==='master'){SND.vol=v;if(SND.master)SND.master.gain.value=v;try{localStorage.setItem('sf-vol',String(v));}catch(e){}}
  else if(SND.cats){SND.cats[k].gain.setTargetAtTime(v,ac.currentTime,.05);SND.sends[k].gain.setTargetAtTime(v,ac.currentTime,.05);}
  if(k==='music'&&v<=0)musStop();try{localStorage.setItem('sf-v-'+k,String(v));}catch(e){}}
/* ---------- Regen und Donner ---------- */
const RAINS={src:null,g:null,f:null,t:0,th:8};
ANIM.regenKlang=dt=>{if(!SND.on||!sndCats())return;if(!RAINS.src){try{const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=SND.noise;s.loop=true;f.type='bandpass';f.frequency.value=2600;f.Q.value=.35;g.gain.value=0;
    s.connect(f).connect(g).connect(SND.cats.weather);s.start();Object.assign(RAINS,{src:s,g,f});}catch(e){return;}}
  RAINS.t-=dt;if(RAINS.t>0)return;RAINS.t=.3;const out=state!=='title'&&!inInt()&&player.pos.x<1700,wx=typeof WX!=='undefined'?WX.cur:'',r=out?Math.min(1,(typeof rainAmt==='number'?rainAmt:0)+(wx==='gewitter'?.6:0)):0;
  RAINS.g.gain.setTargetAtTime(r*.09,ac.currentTime,.8);
  if(out&&wx==='gewitter'&&state==='play'){RAINS.th-=.3;if(RAINS.th<=0){RAINS.th=R(10,28);sfx('thunder');}}};
/* ---------- Musik: ruhige, zufällige Stücke mit langen Pausen ---------- */
const MUS={wait:25,end:0,nodes:[]};
function musStop(){for(const o of MUS.nodes){try{o.stop();}catch(e){}}MUS.nodes=[];MUS.end=0;}
function musTone(f,T,d,v,type){const os=ac.createOscillator(),g=ac.createGain();os.type=type||'sine';os.frequency.value=f;g.gain.setValueAtTime(.0001,T);g.gain.linearRampToValueAtTime(v,T+.02);g.gain.exponentialRampToValueAtTime(.0001,T+d);
  os.connect(g);sndIn('music',()=>sndRoute(g,.55,R(-.3,.3)));os.start(T);os.stop(T+d+.05);MUS.nodes.push(os);}
function musPiece(){const dark=(typeof OW!=='undefined'&&OW.reg==='uw')||(typeof DG!=='undefined'&&DG.on)||(typeof isNightNow==='function'&&isNightNow());
  const root=dark?Math.random()<.5?196:220:pick([261.63,293.66,349.23]),sc=dark?[0,2,3,7,8,12,14,15,19]:[0,2,4,7,9,12,14,16,19,21],len=R(55,85),T0=ac.currentTime+.2;MUS.nodes=[];
  const note=s=>root*Math.pow(2,s/12);let t=0,i=Math.floor(sc.length/2);
  /* Akkordflächen */
  for(let c=0;c*8<len;c++){const b=pick([0,0,5,7,dark?8:9]);for(const s of[b-12,b-5,b])musTone(note(s),T0+c*8,7.5,.018,'sine');}
  /* Melodie: kleiner Zufallsweg durch die Tonleiter, mit Pausen */
  while(t<len-3){if(Math.random()<.22){t+=R(1.2,3);continue;}i=Math.max(0,Math.min(sc.length-1,i+pick([-2,-1,-1,1,1,2,0])));const d=pick([.6,.9,.9,1.4,2]);
    musTone(note(sc[i]),T0+t,d*2.6,.045,'triangle');musTone(note(sc[i])*2,T0+t,d*1.4,.012,'sine');t+=d;}
  MUS.end=ac.currentTime+len+3;}
ANIM.musik=dt=>{if(!SND.on||!sndCats()||state==='title')return;if(SCV.music<=0||SCV.master<=0)return;if(MUS.end&&ac.currentTime<MUS.end)return;if(MUS.end){MUS.end=0;MUS.nodes=[];MUS.wait=R(90,220);}
  MUS.wait-=dt;if(MUS.wait<=0)musPiece();};
/* ---------- Einstellungen: alter Tonblock wird durch die neuen Regler ersetzt ---------- */
{const _r=renderCtl;renderCtl=function(L){_r(L);const hs=[...L.querySelectorAll('h3')].find(h=>h.textContent==='Ton');if(hs){let n=hs.nextSibling;for(let k=0;k<3&&n;k++){const nx=n.nextSibling;n.remove();n=nx;}hs.remove();}};}
function renderTon(L){L.appendChild(el('h3','','Musik und Geräusche'));const box=el('div','');box.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:8px 16px;margin:4px 0 10px';
  for(const[k,n]of SCAT){const w=el('label','');w.style.cssText='display:flex;flex-direction:column;gap:3px;font-size:14px'+(k==='master'?';grid-column:1/-1':'');
    const t=el('span','');const rg=el('input');rg.type='range';rg.min='0';rg.max='1';rg.step='0.01';rg.value=String(SCV[k]);rg.style.cssText='width:100%;accent-color:var(--gold)';
    const lbl=()=>{t.textContent=n+': '+(SCV[k]>0?Math.round(SCV[k]*100)+' %':'Aus');};lbl();
    rg.oninput=()=>{sndSet(k,+rg.value);lbl();};rg.onchange=()=>{if(k==='music'){if(SCV.music>0&&SND.on&&!MUS.end)MUS.wait=.5;}else sfx({master:'coin',weather:'thunder',hostile:'growl',friendly:'miau',players:'swing',blocks:'chime',ambient:'twinkle',ui:'ui'}[k]||'coin');};
    for(const ev of['keydown','keyup'])rg.addEventListener(ev,e=>e.stopPropagation());w.append(t,rg);box.appendChild(w);}
  L.appendChild(box);const sr2=el('label','ctl-row ctl-chk');const cs=el('input');cs.type='checkbox';cs.checked=SND.steps;cs.onchange=()=>{SND.steps=cs.checked;try{localStorage.setItem('sf-steps',cs.checked?'1':'0');}catch(e){}};
  sr2.append(cs,el('span','','Schritte hören'));L.appendChild(sr2);L.appendChild(el('p','sk-help','Musik setzt ab und zu leise ein, wie bei langen Spaziergängen. Beim Loslassen eines Reglers hörst du eine Kostprobe.'));}
{const _rs=renderSet;renderSet=function(){const ton=setTab==='ton';if(ton)setTab='ctl';_rs();if(ton)setTab='ton';const L=$('setL'),tb=L.querySelector('.set-tabs');if(!tb)return;
  const b=el('button','set-tab'+(ton?' on':''),'Musik & Geräusche');b.type='button';b.setAttribute('aria-pressed',ton);b.onclick=()=>{setTab='ton';renderSet();};tb.appendChild(b);
  if(ton){for(const x of tb.querySelectorAll('.set-tab'))if(x!==b){x.classList.remove('on');x.setAttribute('aria-pressed','false');}while(tb.nextSibling)tb.nextSibling.remove();renderTon(L);}};}
