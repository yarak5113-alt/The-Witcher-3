/* Der Fluch der Sonnenfratze — 34-pakt.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===================== KAPITEL 4: DER PAKT VON ASCHWEND · ELEMENTAR-RÜSTUNG =====================
   Kapitelfolge: 1 Träume der Sonne · 2 Lange Nacht · 3 Glutkönigin · 4 Pakt von Aschwend · 5 Leviathan · 6 Auge im Berg · 7 Titan · 8 Sternenfresser · 9 Unding · 10 Olymp · 11 Sonnenfratze.
   Butterbühl und Aschwend haben einen uralten Pakt, den Bund der Glut: Aschwend hütet das Paktfeuer in der Kapelle, und jede Nacht läutet
   die Glocke den Wachberg in den Schlaf. Butterbühl schickt Hilfe, wenn Aschwend ruft. Aschwend ist verbrannt, das Feuer aus, die Glocke still.
   F.pk: 0 offen · 1 Quirin ruft (Rathaus) · 2 nach Aschwend zu Vorsteher Brandolf · 3 Glutsteine entzünden und Glöckner bezwingen
         · 4 die Paktglut in die Kapelle tragen · 5 Hilde schmiedet am Paktfeuer · 6 fertig (danach Kapitel 5)
   Paktglut tragen: am Glutstein auf dem Markt aufnehmen, drei Treffer, und sie erlischt. Wer stirbt, verliert sie.
   Elementar-Rüstung „Paktglut“ (Seltenheit Elementar, über Mythisch): Harnisch als Kapitelbelohnung; Krone, Klinge und Herz schmiedet Hilde aus
   Glutherzen, die drei Glutwächter im verbrannten Viertel tragen. Setbonus: je Teil +5 % Schaden, mit allen vier setzen Treffer Gegner in Brand.
   Neue Seltenheiten: Elementar, Kosmisch, Göttlich (Göttlich gibt es noch nicht zu finden). */
RAR.push({n:'Elementar',c:'#ff6a1a',h:0xff6a1a,a:5,m:4.6},{n:'Kosmisch',c:'#5af0ff',h:0x5af0ff,a:5,m:5.3},{n:'Göttlich',c:'#fff2a8',h:0xfff2a8,a:5,m:6});
{const _ff=freshFlags;freshFlags=function(){return Object.assign(_ff(),{pk:0,agGh:0,agGw:0,agEl:{}});};F=freshFlags();}
const N8={qu:'Bürgermeister Quirin',bd:'Vorsteher Brandolf Aschenbart',hi:'Schmiedin Hilde Rußhand'};
/* Freischaltung der späteren Kapitel (ältere Spielstände behalten ihren Fortschritt) */
function bergOpen(){return(F.pk|0)>=6||(F.c5|0)>0||(F.c4|0)>=5;}
function sfOpen(){return(F.lev|0)>=4||(F.c4|0)>0;}/* v4.2: Kapitel 8 nach dem Leviathan */
/* ---------- Räume in Aschwend ---------- */
irRoom({id:'vorsteher',name:'Haus des Vorstehers',w:14,d:12,h:6,fog:'#2a1a12',wall:IRT.ashwall,floor:IRT.planks,
  deco:(R_,g)=>{R_.fire=irFire(R_,g,0,-5.4,0,0xff6a20);irTable(R_,g,0,-.5,3,1.6);for(const s of[-1,1])irChair(g,s*1.9,-.5,s>0?-PI/2:PI/2);
    const sc=P(G.plane,M('pkScroll',()=>lam({map:tex('pkScroll',128,96,g2=>{g2.fillStyle='#e8d8b0';g2.fillRect(0,0,128,96);g2.fillStyle='#8a2a10';g2.font='bold 12px serif';g2.fillText('BUND DER GLUT',22,18);
      for(let k=0;k<6;k++){g2.fillStyle='rgba(60,30,10,.7)';g2.fillRect(14,30+k*9,100-(k%3)*14,2);}g2.fillStyle='#c02a10';g2.beginPath();g2.arc(100,78,9,0,7);g2.fill();}),emissive:0x3a1a00})),g,0,1.03,-.5,1.4,1);sc.rotation.x=-PI/2;
    irShelf(R_,g,-6.4,-2,PI/2);irBarrel(R_,g,6,-4.6);irBarrel(R_,g,6.2,-3.2,.8);for(const s of[-1,1])irWindow(g,s*6.95,3,1.5,s>0?-PI/2:PI/2,0xff9a50);
    for(let k=0;k<7;k++){P(G.cyl,M('irWax',()=>lam({color:0xf0e8d0})),g,-1.2+k*.4,1.15,-1.1,.05,.25,.05);const f=glow(0xffa040,.5);f.position.set(-1.2+k*.4,1.35,-1.1);g.add(f);}
    irNpc(R_,'brandolf',N8.bd,1.8,-2.8,-.3,()=>talkBrandolf(),25);}});
irRoom({id:'kapelle',name:'Kapelle von Aschwend',w:16,d:26,h:12,fog:'#1a1210',wall:IRT.stone,floor:IRT.stone,
  can:()=>{if(!F.agB){dialog(say(N.fen,'Die Tür ist verriegelt. Von innen hört man nichts. Gar nichts. Vor der Tür steht etwas Großes mit einer Glocke.'));return false;}return true;},
  deco:(R_,g)=>{irCarpet(g,0,2,2.4,18,0x4a1010);for(let r=0;r<6;r++)for(const s of[-1,1]){P(G.box,irWood(),g,s*3.6,.5,6-r*2.6,4,.5,.6);P(G.box,irWood(),g,s*3.6,1,6.3-r*2.6,4,1,.1);irCol(R_,s*2.2,6-r*2.6,.6);irCol(R_,s*4.8,6-r*2.6,.6);}
    for(const s of[-1,1])for(let k=0;k<3;k++){const w=P(G.plane,M('pkGlass'+k,()=>new THREE.MeshBasicMaterial({color:[0xff6a2a,0xd84a8a,0xffb040][k]})),g,s*7.95,6,6-k*7,1.6,4.5);w.rotation.y=s>0?-PI/2:PI/2;}
    /* das Paktfeuer auf dem Altar */
    const alt=new THREE.Group();alt.position.set(0,0,-10.5);g.add(alt);const st=M('irStoneB',()=>lam({map:irTex(IRT.stone(),2,2)}));P(G.box,st,alt,0,.6,0,5,1.2,2.4);P(G.cyl,st,alt,0,1.6,0,1.1,.8,1.1);
    P(G.cyl,M('pkBowl',()=>lam({color:0x2a2420,emissive:0x1a0800})),alt,0,2.2,0,1.6,.5,1.6);for(let k=0;k<6;k++){const a=k/6*TAU;P(G.box,M('pkRune',()=>new THREE.MeshBasicMaterial({color:0xff7a30})),alt,Math.sin(a)*1.62,2.2,Math.cos(a)*1.62,.18,.3,.05).rotation.y=a;}
    const fl=new THREE.Group();fl.position.y=2.5;alt.add(fl);for(let k=0;k<9;k++){const s=glow(k%2?0xff6a20:0xffd060,2+k%3);s.position.set(R(-.5,.5),R(0,2.5),R(-.5,.5));fl.add(s);}
    const l=new THREE.PointLight(0xff7a30,0,40,1.4);l.position.y=4;alt.add(l);R_.pf={fl,l};irCol(R_,0,-10.5,2.8);
    strand_rope(g,4.5,-8);irNpcHilde(R_);
    inter.push({x:R_.x,z:R_.z-8.2,r:3,label:'Ans Paktfeuer treten',fn:()=>paktFeuer()});},
  tick:(R_,dt)=>{const on=F.pk>=5;const pf=R_.pf;if(!pf)return;pf.fl.visible=on||!!PK.carry;pf.fl.scale.setScalar(on?1+Math.sin(time*7)*.08:.25);pf.l.intensity=on?2.2+Math.sin(time*9)*.3:PK.carry?.4:0;
    for(const s of pf.fl.children){s.position.y+=dt*(1.5+Math.random());if(s.position.y>3)s.position.y=0;}if(R_.hilde)R_.hilde.visible=F.pk>=5;}});
function strand_rope(g,x,z){P(G.cyl,M('pkRope',()=>lam({color:0x8a7050})),g,x,6,z,.05,12,.05);}
function irNpcHilde(R_){R_.hilde=irNpc(R_,'hilde_esse',N8.hi,-3.2,-8.6,.6,()=>talkHildeEsse(),20);}
irDoor('vorsteher','Haus des Vorstehers betreten',()=>{const[x,z]=agW(-22.9,58);return{x,z,ry:PI/2};},()=>{const[x,z]=agW(-19.4,58);return{x,z,ry:PI/2};});
irDoor('kapelle','Kapelle betreten',()=>{const[x,z]=agW(0,-52);return{x,z,ry:0};},()=>{const[x,z]=agW(0,-47.6);return{x,z,ry:0};});
/* ---------- Der Ruf des Bürgermeisters ---------- */
function pkTick(){if(state!=='play'||inInt()||!F)return;
  if(!F.pk&&(F.c3|0)>=5&&!PK.called){PK.called=1;setTimeout(()=>{if(F.pk||state!=='play')return;F.pk=1;
    dialog([[N.nar,'Ein Bote in rot-goldener Livree rennt auf Fennick zu, so schnell, dass ihm die Mütze vom Kopf fliegt.'],['Bote Pips der Jüngere','Fennick! Der Bürgermeister! Er sagt, es ist dringend! So dringend, dass er seine Kette nicht poliert hat!'],
      [N.fen,'Das klingt ernst.']],()=>{toast('Neue Hauptquest: Der Pakt von Aschwend');if(typeof questBanner==='function')questBanner('Neue Hauptquest · Kapitel 4','Der Pakt von Aschwend');save();updHUD();});},1500);}}
function talkQuirinIn(){const n=N8.qu;
  if(F.pk===1){dialog([[n,'Fennick! Setz dich. Nein, nicht da, das ist mein Stuhl. Da. Gut.'],[n,'Butterbühl hat einen Pakt, älter als die Stadtmauer: den Bund der Glut. Mit Aschwend, dem Dorf hinter der Schlucht im Norden.'],
      [n,'Aschwend hütet ein Feuer, das Paktfeuer. Und jede Nacht läutet ihre Glocke den Wachberg in den Schlaf. Frag mich nicht, warum ein Berg schlafen muss. Es steht so im Vertrag.'],
      [n,'Und wir? Wir schicken Hilfe, wenn Aschwend ruft. Das war dreihundert Jahre lang nie nötig.'],
      [n,'Vor drei Wochen hat es gebrannt. Das ganze Dorf. Seitdem läutet keine Glocke mehr, und um Aschwend hängt ein Schleier aus Asche, der nur Starke durchlässt.'],
      [n,`Geh hin. Sprich mit Vorsteher Brandolf. Der Schleier lässt dich ab Stufe ${AG_LV} durch, so sagt man. Und Fennick … dort drin hilft dir deine schöne Rüstung nicht. Sei vorsichtig.`]],
      ()=>{F.pk=2;toast('Hauptquest aktualisiert: Nach Aschwend');save();updHUD();});return;}
  dialog(say(n,F.pk>=6?'Das Paktfeuer brennt wieder! Ich habe es im Rathaus gerochen. Also, eigentlich hat Edeltraud angebrannt. Aber trotzdem: Danke, Fennick!':F.pk>=2?`Aschwend liegt nördlich der Schlucht, über die Lichtbrücke und dann nach Osten. Ab Stufe ${AG_LV} lässt dich der Schleier durch.`:'Willkommen im Rathaus! Hier wird regiert. Meistens. Montags nicht.'));}
function talkBrandolf(){const n=N8.bd;
  if(F.pk<2&&!F.agIn){dialog(say(n,'Wer schickt dich? Niemand? Dann geh wieder. Aschwend hat genug Gäste. Die meisten brennen.'));return;}
  if(F.pk<=2){dialog([[n,'Butterbühl hat dich geschickt. Endlich. Dreihundert Jahre Pakt, und dann schicken sie einen Fuchs.'],[N.fen,'Einen sehr guten Fuchs.'],
      [n,'Hör zu. Das Paktfeuer in der Kapelle hat den Wachberg geweckt gehalten, nein, schlafen lassen. Die Glocke hat ihn jede Nacht in den Schlaf geläutet. Dafür war unser Küster da.'],
      [n,'Dann ist das Feuer erloschen. Niemand weiß, warum. Der Küster hat geläutet und geläutet, bis er selbst zur Glocke wurde. Jetzt nennen ihn alle den Glöckner. Und das Dorf … ist verglüht.'],
      [n,'Zünde unsere Glutsteine wieder an, beide. Und bring den Glöckner zum Schweigen. Erst dann kommst du in die Kapelle.']],()=>{F.pk=3;toast('Hauptquest aktualisiert: Glutsteine und Glöckner');save();updHUD();});return;}
  if(F.pk===3){const lit=((F.agLit|0)&3)===3;if(!(lit&&F.agB)){dialog(say(n,`Noch nicht. ${lit?'Die Glutsteine brennen.':'Ein Glutstein ist noch kalt.'} ${F.agB?'Die Glocke schweigt.':'Der Glöckner läutet noch.'}`));return;}
    dialog([[n,'Die Glocke schweigt. Ich habe den Küster gekannt. Er hat zu früh geläutet, immer. Aber er hat geläutet.'],[n,'Jetzt das Wichtigste: die Paktglut. Am Glutstein auf dem Markt liegt der letzte Funke des alten Feuers. Nimm ihn und trag ihn in die Kapelle, aufs Paktfeuer.'],
      [n,'Aber pass auf. Die Glut ist schwach. Drei Treffer, und sie erlischt. Dann musst du zurück und es nochmal versuchen. Und die Toten in den Gassen wissen, was du trägst.']],()=>{F.pk=4;toast('Hauptquest aktualisiert: Trag die Paktglut in die Kapelle');save();updHUD();});return;}
  if(F.pk===4){dialog(say(n,PK.carry?'Was stehst du hier rum? Die Glut wird nicht wärmer!':'Die Paktglut liegt am Glutstein auf dem Markt. Nimm sie und lauf. Nicht stehen bleiben. Nicht getroffen werden.'));return;}
  if(F.pk===5){dialog(say(n,'Das Paktfeuer brennt! Hilde wartet in der Kapelle. Sie sagt, sie schmiedet dir etwas, das es seit dreihundert Jahren nicht gegeben hat.'));return;}
  dialog(say(n,['Das Paktfeuer brennt. Aber die Glocke … die Glocke läutet nicht mehr. Und der Wachberg im Südwesten ist unruhig, sagen die Wichtel.','Drei Glutwächter streifen noch durchs verbrannte Viertel. Sie tragen Glutherzen. Hilde kann daraus mehr schmieden.','Iss etwas, Fuchs. Du siehst verglüht aus.'][Math.random()*3|0]));}
/* ---------- Die Paktglut tragen ---------- */
const PK={carry:null,called:0,gw:[]};
function pkTakeGlut(){if(F.pk!==4||PK.carry)return;const g=new THREE.Group();g.add(glow(0xff7a20,2.2));g.add(glow(0xffe080,1));scene.add(g);PK.carry={hp:3,g};flash('#ff7a20',.4);sfx('wake');
  toast('Du trägst die Paktglut! Drei Treffer, und sie erlischt.');updHUD();}
function pkDrop(msg){if(!PK.carry)return;scene.remove(PK.carry.g);PK.carry=null;if(msg){toast(msg);sfx('zap');}updHUD();}
{const _h=hurt;hurt=function(n){const h0=player.hp;_h(n);if(PK.carry&&player.hp<h0){PK.carry.hp--;burst(hero.position.clone().setY(hero.position.y+2.4),0xff7a20);
  if(PK.carry.hp<=0)pkDrop('Die Paktglut ist erloschen. Hol einen neuen Funken am Glutstein auf dem Markt.');else toast(`Die Paktglut flackert (${PK.carry.hp}/3)`);}};}
function pkCarryTick(){const c=PK.carry;if(!c)return;if(!IR.on&&!inAsh()&&state==='play'){pkDrop('Die Paktglut erlischt, kaum dass du Aschwend verlässt.');return;}
  c.g.position.set(player.pos.x+Math.sin(time*2)*.6,player.pos.y+2.6+Math.sin(time*4)*.15,player.pos.z+Math.cos(time*2)*.6);const k=.5+c.hp/3*.5;c.g.scale.setScalar(k);}
function paktFeuer(){if(F.pk>=5){dialog(say(N.fen,'Das Paktfeuer brennt. Es ist warm, aber es verbrennt nicht. Es fühlt sich an wie ein Versprechen.'));return;}
  if(F.pk===4&&PK.carry){pkDrop(null);F.pk=5;flash('#ffb060',1);sfx('levelup');CB.shake=Math.max(CB.shake,.6);agBanner('PAKTFEUER ENTZÜNDET','Der Bund der Glut ist erneuert.','#ffb060',4);
    setTimeout(()=>dialog([[N.nar,'Fennick hält den Funken über die Schale. Einen Atemzug lang passiert nichts. Dann schießt eine Flamme bis unter das Dach, weiß, dann golden, dann rot wie ein Sonnenaufgang.'],
      [N8.hi,'(Die Tür fliegt auf.) Ich hab es gesehen! Bis auf den Markt! Fuchs, weißt du, was das heißt? Mit dem Paktfeuer kann ich wieder richtig schmieden. Nicht so Zeug wie draußen. Richtig.'],
      [N8.hi,'Komm her. Ich mach dir was.']],()=>{toast('Hauptquest aktualisiert: Hilde schmiedet am Paktfeuer');save();updHUD();}),900);return;}
  dialog(say(N.fen,F.pk===4?'Die Schale ist kalt. Ich brauche die Paktglut vom Glutstein auf dem Markt.':'Eine große Schale aus schwarzem Stein. Kalt. Und sehr, sehr still.'));}
/* ---------- Elementar-Rüstung der Paktglut ---------- */
const EL_SET={robe:'Harnisch der Paktglut',hut:'Krone der Paktglut',stab:'Klinge der Paktglut',amu:'Herz der Paktglut'};
/* Feste Werte: etwa ein Viertel stärker als die mythische Beute des Glöckners, kein Jackpot */
const EL_ST={robe:{def:36,hp:17,regen:50,krit:6},hut:{hp:12,def:10,krit:10,mp:14},stab:{dmg:64,krit:16,hp:6,regen:30},amu:{mp:30,regen:60,dmg:8,gold:25}};
function elemItem(slot){const it=makeItem(12,5,slot);it.st=Object.assign({},EL_ST[slot]);it.name=EL_SET[slot];it.set='glut';it.lvl=12;it.val=30000;it.id=RPG.uid++;return it;}
function setCount(k){let n=0;for(const s in RPG.eq){const it=RPG.eq[s];if(it&&it.set===k)n++;}return n;}
function talkHildeEsse(){const n=N8.hi;
  if(F.pk===5){dialog([[n,'Halt still. Das Feuer muss dich kennenlernen.'],[N.nar,'Hilde hält ein Stück schwarzes Eisen in das Paktfeuer, bis es weiß glüht. Dann schlägt sie zu, zwölfmal, und bei jedem Schlag springt ein Funke auf Fennick über und bleibt hängen.'],
      [n,'Der Harnisch der Paktglut. Elementar nennen wir sowas. Besser als alles, was die Mythen draußen erzählen.'],
      [n,'Es gibt noch drei Teile: Krone, Klinge und Herz. Dafür brauche ich Glutherzen. Drei Glutwächter streifen durchs verbrannte Viertel, die tragen welche. Bring sie mir.']],
      ()=>{F.pk=6;F.agEl.robe=1;addItem(elemItem('robe'));flash('#ff6a1a',.6);sfx('levelup');
        grant(Math.round(xpNeed(player.lv)*1.2),3000,'Kapitel 4 abgeschlossen: Der Pakt von Aschwend');
        setTimeout(()=>dialog([[N8.bd,'(ruft von der Tür) Fuchs! Das Feuer brennt. Aber der Wachberg brummt im Schlaf, lauter als sonst. Wichtel Pumpernickel aus der Wichtelschenke am Fuß des Berges fragt nach dir.'],[N8.bd,'Er sagt, im Berg hat sich etwas geöffnet. Ein Auge.'],[N.fen,'Ein Berg mit Auge. Natürlich.']],()=>{if(typeof questBanner==='function')questBanner('Neue Hauptquest · Kapitel 5','Das Auge im Berg');toast('Neue Hauptquest: Das Auge im Berg');save();updHUD();}),1200);});return;}
  if(F.pk<5){dialog(say(n,'Die Kapelle ist kalt. Ohne Paktfeuer schmiede ich hier gar nichts.'));return;}
  const left=Object.keys(EL_SET).filter(s=>!F.agEl[s]);
  if(!left.length){dialog(say(n,'Alle vier Teile. Wenn du die zusammen trägst, brennt alles, was du triffst. Und jetzt raus, ich hab zu tun.'));return;}
  dialog(say(n,F.agGh?`Du hast ${F.agGh} Glutherz${F.agGh>1?'en':''}. Was soll ich draus machen?`:'Bring mir Glutherzen von den Glutwächtern. Ein Herz, ein Teil. Und 3000 Glutasche für die Kohle.'),()=>{if(F.agGh)agShopUI('Hilde am Paktfeuer','Danke, Hilde',()=>left.filter(s=>!F.agEl[s]).map(s=>({n:EL_SET[s],c:RAR[5].c,d:`Elementar · ${SLOTS[s].n} · Teil der Paktglut-Rüstung`,p:'1 Glutherz + 3000 Asche',
    ok:()=>F.agGh>0&&F.agA>=3000&&!F.agEl[s],buy:()=>{F.agGh--;F.agA-=3000;F.agEl[s]=1;addItem(elemItem(s));flash('#ff6a1a',.4);}})));});}
/* Setbonus: Schaden je Teil, mit allen vier brennen getroffene Gegner */
{const _hm=hitMul;hitMul=function(e){return _hm(e)*(1+.05*setCount('glut'));};}
{const _oh=onHit;onHit=function(e,v,crit){_oh(e,v,crit);if(setCount('glut')>=4&&e.hp>0&&e.type!=='static'){if(!(e.burn>0))burst(e.g.position.clone().setY(e.g.position.y+(e.hitY||1)),0xff6a1a);e.burn=3;}};}
function burnTick(dt){for(const e of enemies){if(!(e.burn>0)||e.hp<=0)continue;e.burn-=dt;e.bT=(e.bT||0)-dt;if(e.bT<=0){e.bT=.5;if(e.shield)continue;const v=Math.max(1,Math.round(totalDmg()*dmgMul()*.12));e.hp-=v;
  if(Math.random()<.6)burst(e.g.position.clone().setY(e.g.position.y+(e.hitY||1)*R(.5,1.4)),Math.random()<.5?0xff6a1a:0xffd060);if(e.hp<=0)killE(e);}}}
/* ---------- Die drei Glutwächter ---------- */
const AG_GW=[[-56,-22],[56,-30],[-24,16]];
AGE.g={m:'a_glutw',n:'Glutwächter',hp:45,sp:2.9,rng:3.7,wind:.85,frac:.45,rec:1.0,stag:0,ash:2500,xf:.3,r:1.5,hy:2.4,h:4,combo:1,fire:1};
function gwSpawn(){if(F.pk<6)return;for(let i=0;i<3;i++){if(F.agGw&(1<<i)||PK.gw[i]&&PK.gw[i].hp>0)continue;const e=agEnemy('g',AG_GW[i][0],AG_GW[i][1]);e.g.scale.setScalar(1.35);e.bs=1.35;e.elite=1;e.name='Glutwächter';e.gwI=i;e.fireT=0;
  const od=e.onDie;e.onDie=()=>{od&&od();F.agGw|=1<<e.gwI;const c=pkFree(e.g.position.x,e.g.position.z),g=new THREE.Group();g.position.set(c.x,Hm(c.x,c.z)+1.3,c.z);world.add(g);P(G.oct,basic(0xff7a20),g,0,0,0,.4);g.add(glow(0xff6a10,4));pickups.push({g,kind:'glutherz'});sfx('levelup');};
  PK.gw[i]=e;ASH.list.push(e);}}
/* Abwurf nicht in einer Hauswand: nächster freier Punkt */
function pkFree(x,z){const bad=(a,b)=>props.some(o=>Math.hypot(o.x-a,o.z-b)<o.r+1.2);if(!bad(x,z))return{x,z};for(let r=1.5;r<14;r+=1.5)for(let k=0;k<12;k++){const a=k/12*TAU,px=x+Math.sin(a)*r,pz=z+Math.cos(a)*r;if(!bad(px,pz))return{x:px,z:pz};}return{x,z};}
PICK.glutherz=()=>{F.agGh=(F.agGh|0)+1;flash('#ff6a1a',.4);sfx('chime');agBanner('GLUTHERZ','Bring es zu Hilde ans Paktfeuer.','#ff9a50',3);save();updHUD();};
/* Glutwächter hinterlassen brennende Spuren */
{const _ai=agAI;agAI=function(e,dt,d){_ai(e,dt,d);if(e.D&&e.D.fire&&e.aggro&&e.hp>0){e.fireT=(e.fireT||0)+dt;if(e.fireT>2.2){e.fireT=0;const p=e.g.position;k5Mark(player.pos.x+R(-2,2),player.pos.z+R(-2,2),2.4,1.1,{dmg:Math.ceil(player.maxHp*.2),col:0xff6a1a});}
  if(Math.random()<dt*6)burst(e.g.position.clone().setY(e.g.position.y+R(1,4)),Math.random()<.5?0xff6a1a:0xffd060);}};}
{const _ar=agRespawn;agRespawn=function(all){_ar(all);PK.gw=[];gwSpawn();};}
/* ---------- Questbuch, Ziele, Marker ---------- */
function pkObj(){switch(F.pk){case 1:return'Bürgermeister Quirin lässt dich ins Rathaus von Butterbühl bitten.';
  case 2:if((F.br|0)<2)return'Der Weg nach Aschwend führt über die Lichtbrücke nördlich der Leuchtschlucht. Sie schläft noch: Berühre am Abgrund die Runensteine Mond, Auge und Stern in dieser Reihenfolge (Umbrath steht daneben).';return player.lv<AG_LV?`Reise nach Aschwend, nördlich der Schlucht. Der Schleier lässt dich ab Stufe ${AG_LV} durch (du bist Stufe ${player.lv}).`:'Reise nach Aschwend, nördlich der Schlucht, und sprich mit Vorsteher Brandolf in seinem Haus am Glutmarkt.';
  case 3:{const n=((F.agLit|0)&1?1:0)+((F.agLit|0)&2?1:0);return`Entzünde beide Glutsteine (${n}/2) und bring den Glöckner zum Schweigen (${F.agB?1:0}/1). Dann zurück zu Brandolf.`;}
  case 4:return PK.carry?`Trag die Paktglut in die Kapelle und entzünde das Paktfeuer (Glut ${PK.carry.hp}/3).`:'Nimm die Paktglut am Glutstein auf dem Markt und trag sie in die Kapelle.';
  case 5:return'Sprich mit Hilde am Paktfeuer in der Kapelle.';}return'Das Paktfeuer brennt wieder.';}
{const _ql=questList;questList=function(){const q=_ql();if(F.pk>=1)q.splice(1,0,{t:'Der Pakt von Aschwend',tag:'Hauptquest · Kapitel 4',done:F.pk>=6,d:pkObj()});
  if(F.pk>=6&&Object.keys(F.agEl).length<4)q.push({t:'Die vier Gluten',tag:'Nebenquest · Aschwend',done:false,d:`Besiege die Glutwächter im verbrannten Viertel (${[0,1,2].filter(i=>F.agGw&(1<<i)).length}/3) und lass Hilde aus den Glutherzen die Paktglut-Rüstung schmieden (${Object.keys(F.agEl).length}/4 Teile).`});return q;};}
function pkTargets(){if((F.pk|0)===2&&(F.br|0)<2)return[[10,-755]];const rat=irDoorAt(-61,-61,Math.atan2(61,61),1.4,6.6);const door=(lx,lz)=>agW(lx,lz);
  switch(F.pk){case 1:return[[rat.x,rat.z]];case 2:return inAsh()||IR.on?[door(-25.6,58)]:[[VC.x,VC.z+VR+6]];
    case 3:{const t=[];if(!((F.agLit|0)&1))t.push(door(0,62));if(!((F.agLit|0)&2))t.push(door(-8,4));if(!F.agB)t.push(door(0,-46));if(!t.length)t.push(door(-25.6,58));return t;}
    case 4:return PK.carry?[door(0,-54.6)]:[door(1.5,62)];case 5:return[door(0,-54.6)];}return[];}
{const _qt=questTargets;questTargets=function(){const tq=trackedQ();if(tq&&tq.t==='Der Pakt von Aschwend')return pkTargets();if(tq&&tq.t==='Die vier Gluten')return AG_GW.filter((p,i)=>!(F.agGw&(1<<i))).map(p=>agW(p[0],p[1]));const t=_qt();if(!tq)t.push(...pkTargets());return t;};}
{const _mf=markFor;markFor=function(id){if(id==='quirin_in'&&F.pk===1)return'!';if(id==='quirin'&&F.pk===1)return'!';if(id==='brandolf'&&(F.pk===2||F.pk===3&&((F.agLit|0)&3)===3&&F.agB))return'!';if(id==='hilde_esse'&&(F.pk===5||F.pk>=6&&F.agGh>0))return'?';return _mf(id);};}
/* Paktglut am Markt-Glutstein aufnehmen */
{const _ba=buildAll;buildAll=function(...a){const r=_ba(...a);PK.carry=null;const[x,z]=agW(1.8,62.5);inter.push({x,z,r:2.2,label:'Paktglut aufnehmen',once:()=>F.pk!==4||!!PK.carry,fn:()=>pkTakeGlut()});return r;};}
{const _d=agDeath;agDeath=function(){pkDrop(null);_d();};}
ANIM.pakt=dt=>{pkCarryTick();if(state!=='play')return;pkTick();burnTick(dt);};
