/* Der Fluch der Sonnenfratze — 18-sound.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===================== KLANG 2.3: echte Geräusche statt Piepser =====================
   Alles wird mit der Web-Audio-API erzeugt (Rauschen, Filter, Hüllkurven, Hall), es gibt keine Audiodateien.
   Die alten beep()-Aufrufe bleiben im Code: beep() erkennt an Tonhöhe, Länge und Wellenform, welches Ereignis gemeint ist, und spielt das passende Geräusch. */
const SND={dieE:null,on:false,vol:.8,amb:true,steps:true,mute:0,master:null,rev:null,noise:null,last:{}};
try{const v=localStorage.getItem('sf-vol');if(v!==null)SND.vol=+v;SND.amb=localStorage.getItem('sf-amb')!=='0';SND.steps=localStorage.getItem('sf-steps')!=='0';}catch(e){}
function sndInit(){if(SND.on)return true;if(!ac)return false;try{const c=ac,sr=c.sampleRate;
  const m=c.createGain();m.gain.value=SND.vol;const cp=c.createDynamicsCompressor();cp.threshold.value=-16;cp.ratio.value=4;cp.attack.value=.003;cp.release.value=.2;m.connect(cp).connect(c.destination);
  /* Hall: abklingendes Stereo-Rauschen als Impulsantwort */
  const len=Math.floor(sr*2.2),ir=c.createBuffer(2,len,sr);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3.2);}
  const rv=c.createConvolver();rv.buffer=ir;const rg=c.createGain();rg.gain.value=.55;rv.connect(rg).connect(m);
  const nb=c.createBuffer(1,sr*2,sr),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
  Object.assign(SND,{master:m,rev:rv,noise:nb,on:true});return true;}catch(e){return false;}}
addEventListener('pointerdown',()=>{if(ac&&ac.state==='suspended')ac.resume();});
addEventListener('keydown',()=>{if(ac&&ac.state==='suspended')ac.resume();});
function sndRoute(g,wet,pan){let n=g;if(pan&&ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,pan));g.connect(p);n=p;}
  n.connect(SND.master);if(wet>0){const w=ac.createGain();w.gain.value=wet;n.connect(w);w.connect(SND.rev);}}
function sndEnv(g,T,a,v,d){g.gain.setValueAtTime(.0001,T);g.gain.linearRampToValueAtTime(v,T+a);g.gain.exponentialRampToValueAtTime(.0001,T+a+d);}
/* Ton: Frequenz f, Ausklang d. Optionen: Wellenform, Lautstärke, Anschwellzeit, Zielfrequenz, Hallanteil, Verzögerung, Panorama, Vibrato */
function sTone(f,d,o={}){const T=ac.currentTime+(o.t||0),a=o.a||.004,os=ac.createOscillator(),g=ac.createGain();os.type=o.type||'sine';os.frequency.setValueAtTime(f,T);
  if(o.to)os.frequency.exponentialRampToValueAtTime(Math.max(20,o.to),T+a+d);
  if(o.vib){const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=o.vib;lg.gain.value=o.vibD||f*.06;l.connect(lg).connect(os.frequency);l.start(T);l.stop(T+a+d+.05);}
  let src=os;if(o.lp){const fl=ac.createBiquadFilter();fl.type='lowpass';fl.frequency.value=o.lp;fl.Q.value=o.q||.7;os.connect(fl);src=fl;}
  sndEnv(g,T,a,o.v||.1,d);src.connect(g);sndRoute(g,o.wet??.15,o.pan);os.start(T);os.stop(T+a+d+.05);}
/* Gefiltertes Rauschen: Filtertyp ft, Filterfrequenz f, optional Sweep auf "to" */
function sNoise(d,o={}){const T=ac.currentTime+(o.t||0),a=o.a||.004,s=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();s.buffer=SND.noise;s.loop=true;
  fl.type=o.ft||'bandpass';fl.frequency.setValueAtTime(o.f||1000,T);if(o.to)fl.frequency.exponentialRampToValueAtTime(o.to,T+a+d);fl.Q.value=o.q??1;
  sndEnv(g,T,a,o.v||.1,d);s.connect(fl).connect(g);sndRoute(g,o.wet??.1,o.pan);s.start(T,Math.random()*1.5);s.stop(T+a+d+.05);}
const rr=(a,b)=>a+Math.random()*(b-a);
/* ---------- Geräuschbibliothek ---------- */
const SFX={
  swing(f){const hv=f<=160;sNoise(hv?.24:.15,{ft:'bandpass',f:hv?300:500,to:hv?1600:2800,q:1.4,v:hv?.32:.24,a:.035,wet:.05});if(hv)sTone(110,.2,{to:60,v:.08,a:.04,wet:0});},
  eswing(){sNoise(.2,{ft:'bandpass',f:260,to:1300,q:1.2,v:.17,a:.05,wet:.08});},
  hit(metal){sTone(rr(140,170),.13,{to:50,v:.32,wet:.05});sNoise(.08,{ft:'lowpass',f:2200,to:300,v:.3,wet:.08});sNoise(.03,{ft:'highpass',f:2500,v:.07,wet:0});
    if(metal)SFX.clang(.5);},
  crit(){SFX.hit();sTone(rr(170,190),.2,{to:40,v:.25,wet:.1});sNoise(.12,{ft:'bandpass',f:900,q:.6,v:.2,wet:.15});sTone(2400,.35,{type:'triangle',v:.035,wet:.5,t:.01});},
  clang(k=1){const b=rr(480,560);for(const[m,v,d]of[[1,.07,.5],[2.37,.05,.4],[3.81,.04,.3],[5.9,.025,.22]])sTone(b*m,d*k+.08,{v:v*k,wet:.35});sNoise(.03,{ft:'highpass',f:3000,v:.12*k,wet:.1});},
  break(){SFX.clang(1.3);sNoise(.35,{ft:'lowpass',f:3000,to:400,v:.25,wet:.25});sTone(90,.3,{to:40,v:.25});},
  hurt(){sTone(120,.2,{to:45,v:.4,wet:.05});sNoise(.14,{ft:'lowpass',f:1200,to:200,v:.3,wet:.05});
    sTone(rr(150,175),.16,{type:'sawtooth',to:95,v:.06,a:.02,lp:900,q:3,wet:.05});},
  roll(){sNoise(.28,{ft:'bandpass',f:280,to:900,q:.8,v:.2,a:.06,wet:.05});sNoise(.08,{ft:'lowpass',f:500,v:.14,t:.26,wet:.05});},
  /* Schritte: leise und dumpf, damit sie nicht nerven */
  step(stone){if(stone)sNoise(.05,{ft:'bandpass',f:rr(700,1000),q:1,v:.016,a:.01,wet:.25});else sNoise(.06,{ft:'lowpass',f:rr(380,520),v:.02,a:.012,wet:0});},
  jump(){sNoise(.14,{ft:'bandpass',f:400,to:1100,v:.09,a:.02,wet:0});},
  land(){sTone(90,.1,{to:50,v:.18,wet:0});sNoise(.09,{ft:'lowpass',f:700,v:.16,wet:.03});},
  bolt(){sTone(1500,.16,{to:500,v:.06,wet:.3});sTone(2200,.12,{type:'triangle',to:900,v:.035,wet:.3});sNoise(.12,{ft:'highpass',f:4000,v:.05,wet:.3});},
  fire(f=220){const k=Math.max(.6,Math.min(1.6,220/f));sNoise(.4*k,{ft:'lowpass',f:300,to:2400,v:.3*k,a:.05,wet:.12});sTone(85,.35,{to:55,v:.12,a:.04});
    for(let i=0;i<5;i++)sNoise(.015,{ft:'highpass',f:3000,v:.05,t:rr(.05,.4),wet:0});},
  boom(){sTone(85,.55,{to:28,v:.5,wet:.15});sNoise(.7,{ft:'lowpass',f:1400,to:90,v:.42,wet:.3});sNoise(.04,{ft:'highpass',f:1500,v:.15,wet:.1});},
  roar(d=.8){const D=Math.max(.8,d*1.6);sTone(rr(95,110),D,{type:'sawtooth',to:55,v:.22,a:.12,lp:800,q:2,vib:22,vibD:14,wet:.35});
    sNoise(D,{ft:'bandpass',f:420,to:250,q:.8,v:.3,a:.15,wet:.35});sTone(60,D,{to:38,v:.25,a:.1,wet:.1});},
  thunder(){sNoise(.06,{ft:'highpass',f:1200,v:.12,wet:.4});sNoise(2.2,{ft:'lowpass',f:320,to:60,v:.35,a:.08,wet:.5});},
  rumble(d=.6){sNoise(d+.4,{ft:'lowpass',f:220,to:90,v:.35,a:.1,wet:.3});sNoise(d+.2,{ft:'bandpass',f:600,q:3,v:.06,a:.1,wet:.2});sTone(55,d+.3,{v:.16,a:.1});},
  zap(){for(let i=0;i<4;i++)sTone(rr(900,3200),.03,{type:'square',v:.025,t:i*.025,lp:5000,wet:.15});sNoise(.12,{ft:'highpass',f:3500,v:.08,wet:.2});sTone(120,.1,{type:'sawtooth',v:.04,lp:600});},
  mshot(f){sTone(f*1.5,.3,{to:f*.6,v:.09,a:.02,wet:.3});sNoise(.3,{ft:'bandpass',f:500,to:1500,q:2,v:.1,a:.04,wet:.25});},
  hum(f){sTone(f,.5,{type:'sine',v:.08,a:.05,vib:7,vibD:8,wet:.4});sTone(f*1.5,.4,{v:.03,a:.08,wet:.4});},
  chime(f,d=.3){const D=Math.max(.5,d*2.5);sTone(f,D,{v:.08,wet:.45});sTone(f*2.76,D*.6,{v:.025,wet:.5});sTone(f*5.4,D*.35,{v:.012,wet:.5});},
  ui(f=700){sTone(f,.07,{type:'triangle',v:.05,wet:.08});sNoise(.012,{ft:'highpass',f:3000,v:.03,wet:0});},
  note(f){sTone(f,.25,{type:'triangle',v:.06,wet:.3});sTone(f*2,.12,{v:.015,wet:.3});},
  deny(){sTone(220,.08,{type:'triangle',v:.06});sTone(165,.12,{type:'triangle',v:.06,t:.08});},
  coin(){const b=rr(1900,2100);sTone(b,.12,{v:.05,wet:.2});sTone(b*1.5,.09,{v:.02,wet:.2});sTone(b*1.33,.25,{v:.05,t:.07,wet:.3});sTone(b*2,.15,{v:.015,t:.07,wet:.3});},
  loot(){[0,4,7,12].forEach((s,i)=>sTone(880*Math.pow(2,s/12),.6,{v:.05,t:i*.07,wet:.5}));sNoise(.6,{ft:'highpass',f:6000,v:.03,a:.1,wet:.5});},
  levelup(){[0,4,7,12,16].forEach((s,i)=>{const f=523*Math.pow(2,s/12);sTone(f,.9,{type:'triangle',v:.06,t:i*.09,wet:.5});sTone(f*2,.5,{v:.015,t:i*.09,wet:.5});});
    sTone(131,1.2,{v:.08,a:.3,wet:.4});sNoise(1.1,{ft:'highpass',f:5000,v:.04,a:.4,wet:.6});},
  die(e){const big=e&&(e.type==='boss'||e.elite||e.captain);sTone(big?150:rr(220,280),big?.6:.3,{to:big?35:70,v:.18,wet:.2});sNoise(big?.9:.4,{ft:'lowpass',f:1400,to:120,v:.2,a:.02,wet:.3});
    if(e&&(e.type==='knight'||e.kind==='skel'||e.kind==='golem'))SFX.clang(.6);if(e&&e.type==='bat')sTone(2600,.12,{to:1400,v:.04,wet:.2});},
  growl(){sTone(rr(80,100),.3,{type:'sawtooth',v:.08,a:.05,lp:500,q:4,vib:28,vibD:10,wet:.15});},
  gate(d=.6){SFX.rumble(d+.5);for(let i=0;i<3;i++)SFX.clang(.25);},
};
function sfx(n,...a){if(SND.vol<=0||!sndInit()||!SFX[n])return;const now=ac.currentTime;if(SND.last[n]!==undefined&&now-SND.last[n]<.035)return;SND.last[n]=now;try{SFX[n](...a);}catch(e){}}
/* ---------- beep(): altes Signal erkennen und durch das passende Geräusch ersetzen ---------- */
function beepMap(f,d,type,v){
  if(v===.035)return['note',f];
  if(type==='square'){if(f===1800)return['zap'];if(f===1500)return['crit'];if(f>=1200)return['clang'];if(f===140&&d>=.2)return['hurt'];if(f<=90)return['boom'];
    if(f<=200&&d>=.5)return['gate',d];if(f===110)return['deny'];if(f===330||(f<=130&&d<=.08))return['hit'];if(f<=220&&d<=.15)return['deny'];if(f===500)return['growl'];if(f>=250&&d>=.3)return['hum',f];return['ui',f];}
  if(type==='sawtooth'){if(f===55)return['thunder'];if(f<=100&&d>=.55)return['roar',d];if(f<=100)return['boom'];if(f>=600)return['bolt'];if(d===.09)return['swing',f];
    if(d>=.5)return['rumble',d];if(f===220&&d===.2)return['break'];if(f<=200&&d<=.2)return['eswing'];return['fire',f];}
  if(type==='sine'){if(f>=1100&&d<=.2)return['coin'];if(f>=450)return['chime',f,d];return['mshot',f];}
  if(type==='triangle'){if(f===520&&d===.1)return['jump'];if(f===660&&d===.2)return['levelup'];if(f===600&&d===.25)return['die',SND.dieE];if(f===1000)return['coin'];if(f>=1300)return['loot'];if(d>=.3)return['chime',f,d];return['ui',f];}
  return['ui',f];}
{const _b=beep;beep=function(f,d=.12,type='square',v=.06){if(SND.mute>0)return;if(!sndInit()){_b(f,d,type,v);return;}const[n,...a]=beepMap(f,d,type,v);sfx(n,...a);};}
function quiet(fn,args){SND.mute++;try{return fn(...args);}finally{SND.mute--;}}
/* Treffer: Metall bei Rittern, Skeletten und Golems */
{const _o=onHit;onHit=function(e,v,crit){_o(e,v,crit);if(e.type==='static')return;sfx(crit?'crit':'hit',e.type==='knight'||e.kind==='skel'||e.kind==='golem');};}
{const _k=killE;killE=function(e){const p=SND.dieE;SND.dieE=e;try{return _k(e);}finally{SND.dieE=p;}};}
{const _d=dodge;dodge=function(){const r0=CB.roll;_d();if(CB.roll>0&&r0<=0)sfx('roll');};}
/* ---------- Schritte, Landung, Wind, Tiere ---------- */
const AMB={wind:null,wg:null,wf:null,t:0,bird:3,crk:1,drip:2,lava:3,last:null,acc:0,ground:true};
function ambWind(){if(AMB.wind||!SND.on)return;try{const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=SND.noise;s.loop=true;f.type='lowpass';f.frequency.value=400;f.Q.value=.6;g.gain.value=0;
  s.connect(f).connect(g).connect(SND.master);s.start();Object.assign(AMB,{wind:s,wg:g,wf:f});}catch(e){}}
function chirp(){const b=rr(2600,4200),n=2+Math.floor(Math.random()*4),pan=rr(-.8,.8);let t=0;for(let i=0;i<n;i++){const d=rr(.04,.09);sTone(b*rr(.85,1.15),d,{to:b*rr(.7,1.4),v:.022,t,pan,wet:.3});t+=d+rr(.02,.07);}}
function cricket(){const pan=rr(-.9,.9),f=rr(4200,4800);for(let i=0;i<rr(3,6);i++)sTone(f,.022,{v:.01,t:i*.045,pan,wet:.2});}
ANIM.snd=dt=>{if(!SND.on){if(ac&&state==='play')sndInit();return;}ambWind();
  const inside=DG.on||FE.on,live=state!=='title';
  /* Wind: draußen leise, auf dem Besen kräftig, im Gewölbe kaum */
  AMB.t-=dt;if(AMB.t<=0&&AMB.wg){AMB.t=.4;const base=!live||!SND.amb?0:inside?.012:riding?.16:.035+.025*Math.sin(time*.13)+.02*Math.sin(time*.37);
    AMB.wg.gain.setTargetAtTime(Math.max(0,base),ac.currentTime,.5);AMB.wf.frequency.setTargetAtTime(riding?1400:inside?220:380+200*Math.sin(time*.21),ac.currentTime,.6);}
  if(state!=='play')return;
  /* Schritte nach zurückgelegter Strecke */
  const p=player.pos;if(!AMB.last)AMB.last=p.clone();const moved=Math.hypot(p.x-AMB.last.x,p.z-AMB.last.z);AMB.last.copy(p);
  if(player.onGround&&!riding&&moved<3){AMB.acc+=moved;if(AMB.acc>2.3){AMB.acc=0;if(SND.steps)sfx('step',inside);}}
  if(player.onGround&&!AMB.ground&&!riding)sfx('land');AMB.ground=player.onGround;
  if(!SND.amb)return;
  if(DG.on){AMB.drip-=dt;if(AMB.drip<=0){AMB.drip=rr(1.5,4.5);sTone(rr(1100,1600),.07,{to:rr(400,600),v:.035,wet:.9,pan:rr(-.7,.7)});}}
  else if(FE.on){AMB.lava-=dt;if(AMB.lava<=0){AMB.lava=rr(2,5);sNoise(rr(1,2),{ft:'lowpass',f:140,v:.12,a:.4,wet:.4});for(let i=0;i<4;i++)sNoise(.02,{ft:'highpass',f:2500,v:.03,t:rr(0,1),wet:.3});}}
  else if(typeof isNightNow==='function'&&isNightNow()){AMB.crk-=dt;if(AMB.crk<=0){AMB.crk=rr(.6,2.2);cricket();}}
  else{AMB.bird-=dt;if(AMB.bird<=0){AMB.bird=rr(2.5,8);chirp();}}};
/* ---------- Einstellungen: Lautstärke und Umgebungsgeräusche ---------- */
{const _r=renderCtl;renderCtl=function(L){L.appendChild(el('h3','','Ton'));const sr=el('div','ctl-row');const lb=el('label','','Lautstärke');lb.htmlFor='volR';const rg=el('input');rg.type='range';rg.id='volR';rg.min='0';rg.max='1';rg.step='0.05';rg.value=String(SND.vol);
  const out=el('b','',Math.round(SND.vol*100)+' %');rg.oninput=()=>{SND.vol=+rg.value;out.textContent=Math.round(SND.vol*100)+' %';if(SND.master)SND.master.gain.value=SND.vol;try{localStorage.setItem('sf-vol',String(SND.vol));}catch(e){}};
  rg.onchange=()=>sfx('coin');for(const ev of['keydown','keyup'])rg.addEventListener(ev,e=>e.stopPropagation());sr.append(lb,rg,out);L.appendChild(sr);
  const ar=el('label','ctl-row ctl-chk');const cb=el('input');cb.type='checkbox';cb.checked=SND.amb;cb.onchange=()=>{SND.amb=cb.checked;try{localStorage.setItem('sf-amb',cb.checked?'1':'0');}catch(e){}};ar.append(cb,el('span','','Umgebungsgeräusche (Wind, Vögel, Grillen, Tropfen)'));L.appendChild(ar);
  const sr2=el('label','ctl-row ctl-chk');const cs=el('input');cs.type='checkbox';cs.checked=SND.steps;cs.onchange=()=>{SND.steps=cs.checked;try{localStorage.setItem('sf-steps',cs.checked?'1':'0');}catch(e){}};sr2.append(cs,el('span','','Schritte hören'));L.appendChild(sr2);
  _r(L);};}
