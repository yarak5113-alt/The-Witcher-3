/* Der Fluch der Sonnenfratze — 78-fluegel.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Mit Flügeln fliegen (v4.13) =====
   Die Drachenflügel gibt es nicht mehr bei Mietze, sondern nach dem Sieg über den Sternenfresser (Kapitel 8, F.c4>=5) als Geschenk aus dem Kosmos.
   Wer sie trägt, kann in der offenen Welt fliegen: springen, in der Luft Leertaste halten = steigen, loslassen = gleiten. In der Luft schneller.
   In Räumen, Dungeons und der Götterwelt bleibt es beim Springen. Wer die Flügel schon früher gekauft hat, behält sie, fliegen geht erst nach dem Sternenfresser. */
const flyOk=()=>(F.c4|0)>=5;
const FLY={on:false,hint:0};
/* Mietze: Flügel gesperrt, bis der Sternenfresser fällt */
{const _kr=kosRows;kosRows=function(){return _kr().filter(r=>!(/Drachenflügel/.test(r.n)));};}
{const _kg=kosGive;kosGive=function(id,col,how){if(id==='fluegel'&&how!=='kosmos'){const ids=Object.keys(KOS).filter(k=>k!=='fluegel'),n=pick(ids);return _kg(n,KOS[n].col?pick(Object.keys(CAT_COL)):null,how);}return _kg(id,col,how);};}
/* Geschenk nach dem Sternenfresser (auch rückwirkend) */
let flyGiftT=4;ANIM.fluegelGeschenk=dt=>{if(state!=='play'||!F||F.flyG||!flyOk())return;flyGiftT-=dt;if(flyGiftT>0)return;F.flyG=1;F.catOwn=F.catOwn||{};
  if(!F.catOwn['kos:fluegel'])kosGive('fluegel',null,'kosmos');
  if(typeof agBanner==='function')agBanner('FLÜGEL!','Die Sterne schenken dir Drachenflügel. Leg sie an (Rücken), spring und halte die Leertaste.','#9af0ff',5);
  toast('Drachenflügel: springen, dann Leertaste halten zum Steigen, loslassen zum Gleiten.');save();};
function flyCan(){const e=RPG.eq&&RPG.eq.ruecken;if(!e||e.kind!=='fluegel'||!flyOk())return false;if(IR.on||riding||state!=='play')return false;
  const p=player.pos;if(Math.abs(p.x)>1700||Math.abs(p.z)>1700)return false;
  return true;}
ANIM.fliegen=dt=>{if(!flyCan()||player.onGround){FLY.on=false;FLY.prev=null;return;}FLY.on=true;
  const gy=Hm(player.pos.x,player.pos.z),alt=isFinite(gy)?player.pos.y-gy:0;
  if(FLY.prev){const dx=player.pos.x-FLY.prev.x,dz=player.pos.z-FLY.prev.z;if(Math.hypot(dx,dz)<3){player.pos.x+=dx*.8;player.pos.z+=dz*.8;constrain(player.pos);}}FLY.prev=player.pos.clone();
  if(keys.Space){player.vy=Math.min(alt>90?0:10,player.vy+70*dt);}else if(player.vy<-5)player.vy=-5;
  if(!FLY.hint&&alt>6){FLY.hint=1;toast('Du fliegst! Loslassen zum Gleiten.');}};
