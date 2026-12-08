/* ================= feel layer: sound, haptics, cursor, magnetic buttons, Quick buddy, page sprint, intro ================= */
const XT={en:{snd:'Sound',sndOn:'Sound on',sndOff:'Sound off',hi:'Hi! Tap me for a tip.',nice:'Nice one!',done:'Mission done!',oops:'Hmm, not quite…',score:'Scored!',go:'Let’s go!',
  tips:{home:['Hover over me in the big picture and I sprint.','Press the ? button for a full tour.','Switch EN / FR at the top.'],building:['Try “Starter: mecanum” for a ready robot.','Click the field, then drive with W A S D.','Start a challenge and beat your best ghost.'],coding:['Press Ctrl + Enter to run your code.','Hover over a line to see what it does.','Try a mission: they check your code for you.'],outreach:['This page fills up as the season goes on.']}},
 fr:{snd:'Son',sndOn:'Son activé',sndOff:'Son coupé',hi:'Salut ! Touche-moi pour une astuce.',nice:'Bien joué !',done:'Mission réussie !',oops:'Hmm, pas tout à fait…',score:'Marqué !',go:'C’est parti !',
  tips:{home:['Survole-moi dans la grande image et je sprinte.','Appuie sur ? pour une visite complète.','Passe de EN à FR tout en haut.'],building:['Essaie « Départ : mecanum » pour un robot prêt.','Clique sur le terrain, puis pilote avec Z Q S D.','Lance un défi et bats ton meilleur fantôme.'],coding:['Ctrl + Entrée lance ton code.','Survole une ligne pour voir ce qu’elle fait.','Essaie une mission : elles vérifient ton code.'],outreach:['Cette page se remplit au fil de la saison.']}}};
const xt=k=>XT[L][k];
/* ---- sound: synthesized with WebAudio, off by default ---- */
const SND={on:false,ctx:null,whirO:null,whirG:null};
try{SND.on=localStorage.getItem('br-sound')==='1'}catch(e){}
function sndCtx(){if(!SND.on)return null;if(!SND.ctx){try{SND.ctx=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return null}}if(SND.ctx.state==='suspended')SND.ctx.resume().catch(()=>{});return SND.ctx}
function tone(f,dur,type='sine',vol=.08,f2){const c=sndCtx();if(!c)return;const o=c.createOscillator(),g=c.createGain(),t=c.currentTime;o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(c.destination);o.start(t);o.stop(t+dur+.02)}
const sClick=()=>tone(1150,.045,'sine',.05,700);
const sChime=()=>{tone(784,.22,'triangle',.07);setTimeout(()=>tone(1175,.32,'triangle',.07),110)};
const sBuzz=()=>tone(150,.18,'square',.035,110);
function sCrackle(){const c=sndCtx();if(!c)return;const n=c.sampleRate*.22,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2)*(Math.random()<.3?1:.25);
  const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();f.type='bandpass';f.frequency.value=3200;f.Q.value=.8;g.gain.value=.12;s.buffer=b;s.connect(f).connect(g).connect(c.destination);s.start()}
function sWhir(level,pan){const c=SND.on&&SND.ctx;if(!c){return}if(!SND.whirO){const o=c.createOscillator(),f=c.createBiquadFilter(),g=c.createGain(),p=c.createStereoPanner?c.createStereoPanner():null;o.type='sawtooth';f.type='lowpass';f.frequency.value=420;g.gain.value=0;o.connect(f).connect(g);if(p){g.connect(p).connect(c.destination);SND.whirP=p}else g.connect(c.destination);o.start();SND.whirO=o;SND.whirG=g}
  const t=c.currentTime;SND.whirO.frequency.setTargetAtTime(55+level*95,t,.08);SND.whirG.gain.setTargetAtTime(level*.035,t,.08);if(SND.whirP&&pan!=null)SND.whirP.pan.setTargetAtTime(Math.max(-1,Math.min(1,pan)),t,.1)}
function sndSet(on){SND.on=on;try{localStorage.setItem('br-sound',on?'1':'0')}catch(e){}if(on){sndCtx();sClick()}else if(SND.whirG&&SND.ctx){SND.whirG.gain.setTargetAtTime(0,SND.ctx.currentTime,.05)}sndPaint()}
function sndPaint(){const b=document.getElementById('sndBtn');if(!b)return;b.setAttribute('aria-pressed',SND.on);b.setAttribute('aria-label',SND.on?xt('sndOn'):xt('sndOff'));b.title=SND.on?xt('sndOn'):xt('sndOff');b.classList.toggle('on',SND.on)}
/* ---- haptics (phones that support it) ---- */
const vib=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
/* ---- clicks everywhere get a tiny sound ---- */
document.addEventListener('click',e=>{if(SITE.fx.clickSounds&&e.target.closest('button,a,[role=tab]')&&!e.target.closest('#sndBtn'))sClick()},true);
/* ---- magnetic buttons ---- */
const MAG='.btn,.tourb,.snd,.lang,nav a,.tabs button,.chk button,.mini';
document.addEventListener('pointermove',e=>{if(!SITE.fx.magnetic||reduce||e.pointerType!=='mouse')return;const el=e.target.closest&&e.target.closest(MAG);
  if(XF.mag&&XF.mag!==el){XF.mag.style.translate='';XF.mag=null}
  if(el){const r=el.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);el.style.translate=`${(dx*.18).toFixed(1)}px ${(dy*.28).toFixed(1)}px`;XF.mag=el}});
const XF={mag:null};
const fine=matchMedia('(pointer:fine)').matches;
/* ---- pointer position shared by the cursor and Quick ---- */
const PTR={x:-999,y:-999,t:0};addEventListener('pointermove',e=>{PTR.x=e.clientX;PTR.y=e.clientY;PTR.t=performance.now()},{passive:true});
/* ---- cursor styles (try them with the picker at the bottom left) ---- */
const CURS=[['frame',{en:'Frame',fr:'Cadre'}],['reticle',{en:'Target',fr:'Cible'}],['spark',{en:'Spark',fr:'Étincelle'}],['orbit',{en:'Orbit',fr:'Orbite'}],['helmet',{en:'Helmet',fr:'Casque'}],['gear',{en:'Gear',fr:'Engrenage'}],['halo',{en:'Glow',fr:'Halo'}],['system',{en:'Normal',fr:'Normal'}]];
const CUR={style:'reticle',x:-200,y:-200,cx:-200,cy:-200,vx:0,vy:0,link:null,txt:false,down:false,trail:[],ang:0,dist:0,box:[-200,-200,22,22],el:null};
if(SITE.cursor&&CURS.some(c=>c[0]===SITE.cursor))CUR.style=SITE.cursor;
const GEAR='<svg viewBox="-12 -12 24 24"><path d="M-1.6-11h3.2l.6 3a8 8 0 0 1 2.3 1l2.6-1.7 2.3 2.3-1.7 2.6a8 8 0 0 1 1 2.3l3 .6v3.2l-3 .6a8 8 0 0 1-1 2.3l1.7 2.6-2.3 2.3-2.6-1.7a8 8 0 0 1-2.3 1l-.6 3h-3.2l-.6-3a8 8 0 0 1-2.3-1l-2.6 1.7-2.3-2.3 1.7-2.6a8 8 0 0 1-1-2.3l-3-.6v-3.2l3-.6a8 8 0 0 1 1-2.3l-1.7-2.6 2.3-2.3 2.6 1.7a8 8 0 0 1 2.3-1z"/><circle r="3.2"/></svg>';
function cursorInit(){if(!fine)return;
  document.body.insertAdjacentHTML('beforeend','<div id="cx" aria-hidden="true"></div>');
  CUR.el=document.getElementById('cx');curPick();setCursor(CUR.style);
  addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;CUR.vx=e.clientX-CUR.x;CUR.vy=e.clientY-CUR.y;CUR.dist+=Math.hypot(CUR.vx,CUR.vy);CUR.x=e.clientX;CUR.y=e.clientY;
    const t=e.target;CUR.txt=!!(t.closest&&t.closest('input:not([type=range]):not([type=file]),textarea,[contenteditable]'));
    CUR.link=CUR.txt?null:(t.closest&&t.closest('a,button,[role=tab],label.file,.pp,.gpk,.gps,#wsPlate .pt,input[type=range],.flip'))||null},{passive:true});
  addEventListener('pointerdown',()=>{CUR.down=true});addEventListener('pointerup',()=>{CUR.down=false});
  document.addEventListener('pointerleave',()=>{CUR.x=CUR.y=-200});
  requestAnimationFrame(curStep)}
function curPick(){const p=document.getElementById('cpick');if(!p)return;p.innerHTML=`<span>${L==='fr'?'Curseur':'Cursor'}</span>`+CURS.map(([k,n])=>`<button data-c="${k}" aria-pressed="${CUR.style===k}">${n[L]}</button>`).join('');
  for(const b of p.querySelectorAll('button'))b.addEventListener('click',()=>{setCursor(b.dataset.c);try{localStorage.setItem('br-cursor',b.dataset.c)}catch(e){}curPick()})}
function setCursor(st){CUR.style=st;const custom=!['system','halo','frame'].includes(st)&&!reduce;document.documentElement.classList.toggle('cc',custom);const el=CUR.el;if(!el)return;el.dataset.s=st;
  el.innerHTML=st==='reticle'||st==='frame'?'<i class="rc tl"></i><i class="rc tr"></i><i class="rc bl"></i><i class="rc br"></i><b class="rd"></b>'
   :st==='spark'?Array.from({length:10},(_,i)=>`<i class="st" style="--i:${i}"></i>`).join('')+'<b class="sd"></b>'
   :st==='orbit'?'<b class="od"></b><span class="oo"><i class="or"></i><i class="op"></i></span>'
   :st==='helmet'?`<span class="hm">${avatar('#2a7bff')}</span>`
   :st==='gear'?`<span class="gr">${GEAR}</span>`
   :st==='halo'?'<b class="hl"></b>':''}
function curStep(){const C=CUR,el=C.el;if(!el){return}const st=C.style,hide=C.txt||C.x<-100;el.classList.toggle('hide',hide);el.classList.toggle('link',!!C.link);el.classList.toggle('down',C.down);
  C.cx+=(C.x-C.cx)*.25;C.cy+=(C.y-C.cy)*.25;
  if(st==='frame'&&!C.link){for(const k of el.children)k.style.opacity='';C.box=[C.x-11,C.y-11,22,22]}
  if(st==='reticle'||st==='frame'){let tb=[C.x-11,C.y-11,22,22];if(C.link){const r=C.link.getBoundingClientRect();if(r.width<320&&r.height<140)tb=[r.left-5,r.top-5,r.width+10,r.height+10];else tb=[C.x-20,C.y-20,40,40]}
    const b=C.box;for(let i=0;i<4;i++)b[i]+=(tb[i]-b[i])*(st==='frame'?.45:.28);const k=el.children;
    k[0].style.transform=`translate(${b[0]}px,${b[1]}px)`;k[1].style.transform=`translate(${b[0]+b[2]}px,${b[1]}px)`;k[2].style.transform=`translate(${b[0]}px,${b[1]+b[3]}px)`;k[3].style.transform=`translate(${b[0]+b[2]}px,${b[1]+b[3]}px)`;k[4].style.transform=`translate(${C.x}px,${C.y}px)`}
  else if(st==='spark'){C.trail.unshift([C.x,C.y]);C.trail.length=10;const k=el.children;for(let i=0;i<10;i++){const p=C.trail[i]||[C.x,C.y];k[i].style.transform=`translate(${p[0]}px,${p[1]}px)`}k[10].style.transform=`translate(${C.x}px,${C.y}px)`}
  else if(st==='orbit'){C.ang+=C.link?.16:.06+Math.min(.3,Math.hypot(C.vx,C.vy)*.01);const k=el.children;k[0].style.transform=`translate(${C.x}px,${C.y}px)`;k[1].style.transform=`translate(${C.cx}px,${C.cy}px) rotate(${C.ang}rad)`}
  else if(st==='helmet'){const f=C.vx<-.5?-1:C.vx>.5?1:(C.face||1);C.face=f;const tilt=Math.max(-25,Math.min(25,C.vy*2));el.firstChild.style.transform=`translate(${C.cx}px,${C.cy}px) scaleX(${f}) rotate(${tilt*f}deg)`}
  else if(st==='gear'){el.firstChild.style.transform=`translate(${C.cx}px,${C.cy}px) rotate(${C.dist*1.2}deg)`}
  else if(st==='halo'){el.firstChild.style.transform=`translate(${C.cx}px,${C.cy}px)`}
  C.vx*=.8;C.vy*=.8;requestAnimationFrame(curStep)}
/* ---- progress: badges, stats, visits ---- */
const BADGES=[['score',{en:'First score',fr:'Premier point'},{en:'Score a block in the workshop',fr:'Marquer un bloc dans l’atelier'}],['ten',{en:'Ten blocks',fr:'Dix blocs'},{en:'Score 10 blocks in total',fr:'Marquer 10 blocs au total'}],['park6',{en:'Quick parker',fr:'Garé éclair'},{en:'Finish Park in under 6 s',fr:'Finir « Se garer » en moins de 6 s'}],['builder',{en:'Builder',fr:'Bâtisseur'},{en:'Build a drivable robot with 12+ parts',fr:'Construire un robot pilotable de 12+ pièces'}],['missions',{en:'Coder',fr:'Codeur'},{en:'Complete all 3 code missions',fr:'Réussir les 3 missions de code'}],['streak3',{en:'On a roll',fr:'Sur la lancée'},{en:'Daily mission 3 days in a row',fr:'Mission du jour 3 jours de suite'}],['tour',{en:'Tourist',fr:'Touriste'},{en:'Finish the tour with Quick',fr:'Finir la visite avec Quick'}],['explorer',{en:'Explorer',fr:'Explorateur'},{en:'Visit every page',fr:'Visiter toutes les pages'}],['ask',{en:'Curious',fr:'Curieux'},{en:'Ask Quick a question',fr:'Poser une question à Quick'}],['gold',{en:'Secret',fr:'Secret'},{en:'Find the hidden gold Quick',fr:'Trouver le Quick doré caché'}]];
const PRG={b:{},blocks:0,pages:{},visits:0,last:0};
try{const v=JSON.parse(localStorage.getItem('br-prog')||'{}');if(v&&typeof v==='object')Object.assign(PRG,{b:v.b||{},blocks:+v.blocks||0,pages:v.pages||{},visits:+v.visits||0,last:+v.last||0})}catch(e){}
const prgSave=()=>{try{localStorage.setItem('br-prog',JSON.stringify(PRG))}catch(e){}};
function award(id){if(PRG.b[id])return;PRG.b[id]=Date.now();prgSave();const b=BADGES.find(x=>x[0]===id);if(!b)return;
  const t=document.getElementById('toast');if(t){t.innerHTML=`<span class="bi">${badgeIcon(id,true)}</span><span><small>${L==='fr'?'Badge débloqué':'Badge unlocked'}</small><b>${b[1][L]}</b></span><a href="#garage">${L==='fr'?'Voir':'See'}</a>`;t.classList.remove('show');void t.offsetWidth;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),4200)}
  buddyReact('cheer',1800);sChime();vib([20,40,30]);if(document.getElementById('v-garage')?.classList.contains('on'))garageRender()}
function badgeIcon(id,on){const c=on?'#2a7bff':'#2a3546',h=on?'#9fc8ff':'#3a4556',g={score:'M-4 2h8v-6h-8z',ten:'M-5-4h3v8h-3zM0-4h5v8H0z',park6:'M-4 5V-5h4a3 3 0 0 1 0 6h-4',builder:'M-5 3h10M-3 3v-5h6v5M-1-2v-3h2v3',missions:'M-5-3l3-3 3 3m-3-3v9M2 1l3 3-3 3',streak3:'M0-6c3 3 4 5 4 7a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 3 2 3 0-2-1-4 0-6',tour:'M-5 5L0-6l5 11L0 2z',explorer:'M-5 0a5 5 0 1 0 10 0a5 5 0 1 0-10 0M-2 2l1-3 3-1-1 3z',ask:'M-3-3a3 3 0 1 1 4 3c-1 .5-1 1-1 2M0 5v.5',gold:'M0-6l1.8 4 4.2.4-3.2 2.8 1 4.2L0 3.2-3.8 5.4l1-4.2L-6-1.6l4.2-.4z'}[id]||'';
  return `<svg viewBox="-10 -10 20 20"><path d="M0-9.5l8.2 4.75v9.5L0 9.5l-8.2-4.75v-9.5z" fill="${on?'rgba(42,123,255,.18)':'#0d131d'}" stroke="${c}" stroke-width="1.2"/><path d="${g}" fill="none" stroke="${h}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`}
function trackPage(p){if(!['home','outreach','building','coding'].includes(p))return;PRG.pages[p]=1;prgSave();if(Object.keys(PRG.pages).length>=4)award('explorer')}
/* ---- Quick, the corner buddy ---- */
const BD={act:'stand',k:1,at:0,until:0,next:0,clock:0,last:performance.now(),el:null,msgT:0,off:0,offT:0,face:-1,clicks:[],scrollV:0,lastSY:scrollY,lastST:performance.now()};
function greeting(){const h=new Date().getHours(),fr=L==='fr';PRG.visits++;const back=PRG.visits>1&&PRG.last&&Date.now()-PRG.last>60000;PRG.last=Date.now();prgSave();
  if(back){let best='';try{const lb=JSON.parse(localStorage.getItem('br-lb')||'{}');if(lb.park&&lb.park[0])best=(lb.park[0].v/1000).toFixed(1)}catch(e){}
    return best?(fr?`Re-bonjour ! Ton meilleur temps « Se garer » : ${best} s.`:`Welcome back! Your best Park time is ${best} s.`):(fr?'Re-bonjour ! Content de te revoir.':'Welcome back! Good to see you again.')}
  if(h<5)return fr?'Encore debout à cette heure ? Respect.':'Still building at this hour? Respect.';
  if(h<12)return fr?'Bonjour ! Prêt à construire ?':'Good morning! Ready to build?';
  if(h<18)return fr?'Bon après-midi ! Touche-moi pour discuter.':'Good afternoon! Tap me to chat.';
  if(h<22)return fr?'Bonsoir ! Une petite session robot ?':'Good evening! Quick robot session?';
  return fr?'Encore debout à minuit ? On construit !':'Still building at midnight? Let’s go!'}
function buddyInit(){document.body.insertAdjacentHTML('beforeend',`<button id="buddy" aria-label="Quick" aria-expanded="false"><span class="bmsg" hidden></span><svg viewBox="-2 4 84 106" aria-hidden="true">${BR.DEFS.replace('id="glow"','id="bglow"')}<g></g></svg></button><div id="ask" hidden role="dialog" aria-label="Ask Quick"></div><div id="toast" role="status"></div>`);
  BD.el=document.getElementById('buddy');BD.g=BD.el.querySelector('g');BD.msg=BD.el.querySelector('.bmsg');BD.ask=document.getElementById('ask');
  BD.el.addEventListener('click',()=>{const now=performance.now();BD.clicks=BD.clicks.filter(t=>now-t<1400);BD.clicks.push(now);
    if(BD.clicks.length>=5){BD.clicks=[];askClose();buddyReact('dance',3200,L==='fr'?'Allez, on danse !':'Dance break!');sChime();vib([20,30,20,30,20]);return}
    if(BD.ask.hidden)askOpen();else askClose();vib(10)});
  let g=null;try{g=sessionStorage.getItem('br-greet')}catch(e){}if(!g){try{sessionStorage.setItem('br-greet','1')}catch(e){}setTimeout(()=>buddySay(greeting(),3600),2600)}}
function buddySay(txt,ms){if(!BD.msg)return;BD.msg.textContent=txt;BD.msg.hidden=false;clearTimeout(BD.msgT);BD.msgT=setTimeout(()=>{BD.msg.hidden=true},ms||2600)}
function buddyReact(act,ms,txt){BD.act=act;BD.at=0;BD.until=performance.now()+(ms||1600);if(txt)buddySay(txt,(ms||1600)+600);if(BD.el){BD.el.classList.remove('pop');void BD.el.offsetWidth;BD.el.classList.add('pop')}}
addEventListener('scroll',()=>{const now=performance.now(),dt=Math.max(16,now-BD.lastST);BD.scrollV=BD.scrollV*.6+.4*Math.abs(scrollY-BD.lastSY)/dt;BD.lastSY=scrollY;BD.lastST=now},{passive:true});
function buddyTick(now){if(!BD.el)return;const dt=Math.min(50,now-BD.last);BD.last=now;BD.at+=dt;BD.scrollV*=.92;
  const hidden=(typeof TQ!=='undefined'&&TQ.on)||DASH.on||INTRO.on;BD.el.hidden=hidden;if(hidden)return;
  const W=innerWidth,sz=W<600?58:74,react=['cheer','thumb','shrug','wave','dance'].includes(BD.act)&&now<BD.until;
  if(!react&&['cheer','thumb','shrug','wave','dance'].includes(BD.act)){BD.act='stand';BD.at=0;BD.next=now+2500}
  // runs away if you chase him with the cursor
  const bx=W-14-sz/2-BD.off,by=innerHeight-10-sz*.7,dx=PTR.x-bx,dy=PTR.y-by,near=Math.hypot(dx,dy)<sz*1.1&&now-PTR.t<400&&BD.ask.hidden;
  if(SITE.fx.playfulBuddy&&near&&Math.abs(BD.offT-BD.off)<3){const maxOff=Math.min(320,W*.5);if(dx<0)BD.offT=BD.off>70?BD.off-170:BD.off+230;else BD.offT=BD.off+170;if(BD.offT>maxOff)BD.offT=dx<0?Math.max(0,BD.off-170):0;BD.offT=Math.max(0,BD.offT);sClick()}
  const mv=BD.offT-BD.off;BD.off+=Math.sign(mv)*Math.min(Math.abs(mv),dt*.7);const moving=Math.abs(mv)>2;
  if(moving)BD.face=mv>0?-1:1;else if(PTR.x>-100)BD.face=PTR.x<bx?-1:1;
  const atBottom=SITE.fx.playfulBuddy&&scrollY+innerHeight>=document.documentElement.scrollHeight-4&&scrollY>40;
  let o;
  if(react)o={act:BD.act,k:1,at:BD.at};
  else if(moving){BD.clock+=dt*2.4;o=null}
  else if(SITE.fx.playfulBuddy&&BD.scrollV>.25){BD.clock+=dt*Math.min(3.2,.6+BD.scrollV*1.6);o=null}
  else if(atBottom)o={act:'hang',k:1,at:BD.at};
  else{if(SITE.fx.playfulBuddy&&BD.act==='stand'&&now>BD.next){BD.act=Math.random()<.5?'look':'wrist';BD.at=0;BD.until=now+2600}
    if((BD.act==='look'||BD.act==='wrist')&&now>BD.until){BD.act='stand';BD.at=0;BD.next=now+3500+Math.random()*3000}o={act:BD.act,k:1,at:BD.at}}
  // head follows the cursor
  const look=PTR.x>-100?Math.max(-22,Math.min(22,(PTR.y-by)/innerHeight*-60))*(BD.face):0;
  if(o)o.look=look;else o={look};
  if(reduce&&o.act&&!['thumb','shrug','cheer'].includes(o.act))o={act:'stand',k:1,at:600};
  BD.el.style.right=(14+BD.off)+'px';BD.el.classList.toggle('hang',!!(o&&o.act==='hang'));
  BD.g.setAttribute('transform',BD.face<0?'translate(80 0) scale(-1 1)':'');
  BD.g.innerHTML=BR.runner(BD.clock,40,106,'bd',o).replace(/url\(#glow\)/g,'url(#bglow)')}
/* ---- Ask Quick ---- */
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
function kb(){const fr=L==='fr',n=SITE.next,d=Date.parse(n.date),named=SITE.members.filter(m=>m.name).length,em=SITE.contact.email;
  const list=[
   ['ftc first tech challenge c est quoi what is robotique competition',fr?'La FIRST Tech Challenge est une compétition de robotique pour les jeunes d’environ 12 à 18 ans. Chaque saison, les équipes conçoivent, construisent et programment un robot pour un nouveau jeu, puis s’affrontent en alliances de deux équipes.':'FIRST Tech Challenge is a robotics competition for students aged about 12 to 18. Each season, teams design, build and code a robot for a new game, then compete in alliances of two teams.'],
   ['match long duree temps autonomous autonome teleop pilote',fr?'Un match dure 2 min 30 : 30 secondes d’autonome où le robot suit son code, puis 2 minutes pilotées.':'A match lasts 2 minutes 30: a 30-second autonomous period where the robot runs its own code, then 2 minutes of driver control.'],
   ['size taille big grand 18 dimension',fr?'Au départ, le robot doit tenir dans une boîte de 18 × 18 × 18 pouces (environ 46 cm).':'At the start, a robot must fit inside an 18 × 18 × 18 inch box (about 46 cm).'],
   ['next prochaine when quand date competition compet',isFinite(d)?(fr?`Prochaine compétition${n.name.fr?' ('+n.name.fr+')':''} : ${new Date(d).toLocaleDateString('fr',{dateStyle:'long'})}.`:`Next competition${n.name.en?' ('+n.name.en+')':''}: ${new Date(d).toLocaleDateString('en',{dateStyle:'long'})}.`):(fr?'La date de la prochaine compétition n’est pas encore annoncée.':'The next competition date hasn’t been announced yet.')],
   ['team equipe members membres who qui combien how many',named?(fr?`L’équipe ${SITE.team.number} compte ${named} membres. Retrouve-les sur l’accueil !`:`Team ${SITE.team.number} has ${named} members. Meet them on the home page!`):(fr?'La liste de l’équipe arrive bientôt.':'The team list is coming soon.')],
   ['join rejoindre contact email mail sponsor partenaire aider help',em?(fr?`Écris à l’équipe : ${em}`:`Write to the team: ${em}`):(fr?'Les coordonnées arrivent bientôt.':'Contact details are coming soon.')],
   ['workshop atelier build construire robot drive piloter',fr?'Va dans Construction : construis ton robot pièce par pièce, puis pilote-le et lance un défi.':'Head to Building: build your robot piece by piece, then drive it and start a challenge.'],
   ['code coding programmation mission java run lancer',fr?'Dans Programmation, modifie le code et appuie sur Lancer. Essaie la mission du jour !':'On Coding, edit the code and press Run. Try today’s mission!'],
   ['badge garage progress progres',fr?'Tes badges et records sont dans ton garage.':'Your badges and records live in your garage.'],
   ...SITE.faq.filter(f=>f.a[L]).map(f=>[f.k+' '+(f.q[L]||''),f.a[L]])];
  return list}
function answer(q){const w=norm(q).split(/[^a-z0-9]+/).filter(x=>x.length>1);let best=null,bs=0;for(const [k,a] of kb()){const ks=norm(k).split(' ');const s=w.reduce((n,x)=>n+(ks.includes(x)?1:0),0);if(s>bs){bs=s;best=a}}
  return best||(L==='fr'?'Je ne sais pas encore répondre à ça. Demande-moi la FTC, les matchs, la taille du robot, l’équipe ou comment nous contacter.':'I don’t know that one yet. Ask me about FTC, matches, robot size, the team or how to get in touch.')}
function askOpen(){const fr=L==='fr',sug=fr?['C’est quoi la FTC ?','Combien dure un match ?','Prochaine compétition ?']:['What is FTC?','How long is a match?','When is the next competition?'];
  BD.ask.innerHTML=`<div class="ah"><b>${fr?'Demande à Quick':'Ask Quick'}</b><button class="ax" aria-label="Close">×</button></div><div class="aa" id="aa">${fr?'Pose-moi une question !':'Ask me anything!'}</div>
   <div class="as">${sug.map(s=>`<button>${s}</button>`).join('')}</div><form class="af"><input id="aq" maxlength="120" placeholder="${fr?'Ta question…':'Your question…'}" autocomplete="off"><button class="btn pri">${fr?'Demander':'Ask'}</button></form>
   <div class="al"><button id="atip">${fr?'Une astuce':'A tip'}</button><a href="#garage">${fr?'Mon garage':'My garage'}</a></div>`;
  BD.ask.hidden=false;BD.el.setAttribute('aria-expanded','true');const out=BD.ask.querySelector('#aa');
  const ask=q=>{if(!q.trim())return;out.textContent=answer(q);buddyReact('thumb',1200);award('ask')};
  BD.ask.querySelector('.ax').addEventListener('click',askClose);for(const b of BD.ask.querySelectorAll('.as button'))b.addEventListener('click',()=>ask(b.textContent));
  BD.ask.querySelector('form').addEventListener('submit',e=>{e.preventDefault();const i=BD.ask.querySelector('#aq');ask(i.value);i.value=''});
  BD.ask.querySelector('#atip').addEventListener('click',()=>{const tips=XT[L].tips[cur()]||XT[L].tips.home;out.textContent=tips[Math.floor(Math.random()*tips.length)];buddyReact('wave',1200)});
  BD.ask.querySelector('a').addEventListener('click',askClose);setTimeout(()=>BD.ask.querySelector('#aq')?.focus({preventScroll:true}),50)}
function askClose(){if(BD.ask){BD.ask.hidden=true;BD.el.setAttribute('aria-expanded','false')}}
addEventListener('keydown',e=>{if(e.key==='Escape'&&BD.ask&&!BD.ask.hidden)askClose()});
/* ---- secrets: Konami code turns Quick gold ---- */
const KONAMI=['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','KeyB','KeyA'];let kIdx=0;
let GOLD=false;try{GOLD=localStorage.getItem('br-gold')==='1'}catch(e){}if(GOLD)BR.gold(true);
addEventListener('keydown',e=>{kIdx=e.code===KONAMI[kIdx]?kIdx+1:(e.code===KONAMI[0]?1:0);if(kIdx===KONAMI.length){kIdx=0;GOLD=!GOLD;BR.gold(GOLD);try{localStorage.setItem('br-gold',GOLD?'1':'0')}catch(e){}
  buddyReact('cheer',2400,GOLD?(L==='fr'?'Mode doré activé !':'Gold mode unlocked!'):(L==='fr'?'Retour au bleu.':'Back to blue.'));sChime();if(GOLD)award('gold');bgPulse(innerWidth/2,innerHeight/2,true)}});
/* ---- shake your phone: resets the workshop robot, or makes Quick dance ---- */
let shk=[];addEventListener('devicemotion',e=>{const a=e.accelerationIncludingGravity||e.acceleration;if(!a)return;const m=Math.hypot(a.x||0,a.y||0,a.z||0),now=performance.now();if(m<24)return;shk=shk.filter(t=>now-t<700);shk.push(now);
  if(shk.length>=3){shk=[];vib([30,30,30]);if(cur()==='building'&&typeof resetWS==='function'){resetWS(false);buddyReact('wave',1400,L==='fr'?'Robot replacé !':'Robot reset!')}else buddyReact('dance',2200,L==='fr'?'Wouah, ça secoue !':'Whoa, shaky!')}});
/* ---- garage page ---- */
function garageRender(){const v=document.getElementById('v-garage');if(!v)return;const fr=L==='fr';let lb={},daily={};try{lb=JSON.parse(localStorage.getItem('br-lb')||'{}')}catch(e){}try{daily=JSON.parse(localStorage.getItem('br-daily')||'{}')}catch(e){}
  const best=(k,low)=>lb[k]&&lb[k][0]?(low?(lb[k][0].v/1000).toFixed(2)+' s':lb[k][0].v+' pts'):'—',got=BADGES.filter(b=>PRG.b[b[0]]).length;
  v.innerHTML=`<div class="band ph"><div class="in"><div><h1 style="--n:10">${fr?'Ton <em>garage</em>':'Your <em>garage</em>'}</h1><p class="gsub">${fr?'Tes badges et records, gardés dans ce navigateur.':'Your badges and records, saved in this browser.'}</p></div></div></div>
  <div class="band" style="padding-top:8px"><div class="in">
   <div class="gstats">${[[fr?'Badges':'Badges',`${got} / ${BADGES.length}`],[fr?'Blocs marqués':'Blocks scored',PRG.blocks],[fr?'Meilleur match':'Best match',best('free')],[fr?'Se garer':'Park',best('park',1)],[fr?'Marquer 5':'Score 5',best('five',1)],[fr?'Contre la montre':'Beat the clock',best('clock')],[fr?'Série du jour':'Daily streak',(daily.streak||0)+(fr?' j':' d')],[fr?'Visites':'Visits',PRG.visits]].map(([a,b])=>`<div class="sti"><b>${esc2(b)}</b><span>${a}</span></div>`).join('')}</div>
   <div class="sec-h" style="margin-top:28px"><h2>Badges</h2><div class="ln"></div></div>
   <div class="badges">${BADGES.map(([id,n,dsc])=>`<div class="bdg${PRG.b[id]?' on':''}">${badgeIcon(id,!!PRG.b[id])}<b>${PRG.b[id]||id!=='gold'?n[L]:'???'}</b><small>${PRG.b[id]||id!=='gold'?dsc[L]:(fr?'Un secret bien caché…':'A well-kept secret…')}</small></div>`).join('')}</div>
   <div class="gacts"><button class="btn" id="gReset">${fr?'Effacer ma progression':'Reset my progress'}</button><span id="gResetSt"></span></div>
  </div></div>`;
  const rb=document.getElementById('gReset');rb.addEventListener('click',()=>{if(!rb.dataset.sure){rb.dataset.sure=1;rb.textContent=fr?'Sûr ? Cliquer encore':'Sure? Click again';return}
    for(const k of['br-prog','br-lb','br-daily','br-miss'])try{localStorage.removeItem(k)}catch(e){}PRG.b={};PRG.blocks=0;PRG.pages={};garageRender()})}

/* ---- page change: Quick sprints across and the new page appears behind his lightning ---- */
const DASH={on:false};
function dashInit(){document.body.insertAdjacentHTML('beforeend',`<div id="dash" hidden><svg class="dz" aria-hidden="true"><defs><filter id="dzg" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter></defs><g class="dl"></g><g class="dq">${BR.DEFS.replace('id="glow"','id="dglow"')}<g></g></g></svg></div>`);
  DASH.el=document.getElementById('dash');DASH.lz=DASH.el.querySelector('.dl');DASH.q=DASH.el.querySelector('.dq>g')}
function dashGo(cb){if(!SITE.fx.pageSprint||reduce||DASH.on){cb();return}DASH.on=true;DASH.el.hidden=false;sCrackle();vib(12);const W=innerWidth,H=innerHeight,sz=Math.min(170,Math.max(110,W*.11)),y=H*.6,t0=performance.now(),dur=720;let swapped=false,trail=[];
  const step=now=>{const k=Math.min(1,(now-t0)/dur),x=-sz+(W+sz*2)*k;if(!swapped&&k>.42){swapped=true;cb()}
    trail.push({x:x+sz*.2,y:y-sz*.55,t:now});trail=trail.filter(p=>now-p.t<260);
    const jag=a=>trail.map((p,i)=>(i?'L':'M')+p.x.toFixed(1)+' '+(p.y+(Math.random()-.5)*a*(i/trail.length)).toFixed(1)).join('');
    DASH.lz.innerHTML=trail.length>1?`<path d="${jag(40)}" stroke="#2a7bff" stroke-width="22" fill="none" opacity=".5" filter="url(#dzg)" stroke-linecap="round"/><path d="${jag(30)}" stroke="#7cb6ff" stroke-width="5" fill="none" stroke-linejoin="bevel"/><path d="${jag(22)}" stroke="#fff" stroke-width="2" fill="none" stroke-linejoin="bevel"/>`:'';
    DASH.q.setAttribute('transform',`translate(${x.toFixed(1)} ${(y-sz*1.3).toFixed(1)}) scale(${(sz/84).toFixed(3)})`);DASH.q.innerHTML=BR.runner(now*2.4,40,106,'dq').replace(/url\(#glow\)/g,'url(#dglow)');
    if(k<1)requestAnimationFrame(step);else{DASH.on=false;DASH.el.hidden=true;DASH.lz.innerHTML=''}};
  requestAnimationFrame(step)}
/* ---- intro: the circuit draws itself, Quick runs in, the name appears ---- */
const INTRO={on:false};
function introRun(done){if(!SITE.fx.intro){done();return}let seen=null,toured=null;try{seen=sessionStorage.getItem('br-intro');toured=localStorage.getItem('br-tour')}catch(e){}if(seen||reduce||!toured){done();return}try{sessionStorage.setItem('br-intro','1')}catch(e){}
  INTRO.on=true;const name=SITE.team.name.split(' '),last=name.pop();
  document.body.insertAdjacentHTML('beforeend',`<div id="intro"><svg viewBox="0 0 600 260" aria-hidden="true">${BR.DEFS.replace('id="glow"','id="iglow"')}<path class="iline" d="M20 200H260l14 -14H420l14 14H580"/><g class="iq"></g></svg><div class="iname"><b>${esc2(name.join(' '))} <span>${esc2(last)}</span></b><small>FIRST Tech Challenge · #${esc2(SITE.team.number)}</small></div><button class="iskip">Skip</button></div>`);
  const el=document.getElementById('intro'),q=el.querySelector('.iq'),t0=performance.now();let fin=false;
  const end=()=>{if(fin)return;fin=true;el.classList.add('out');setTimeout(()=>{el.remove();INTRO.on=false;done()},420)};
  el.addEventListener('click',end);addEventListener('keydown',end,{once:true});sCrackle();
  const step=now=>{if(fin)return;const t=now-t0,k=Math.min(1,t/900),x=-60+360*(1-Math.pow(1-k,3));
    const act=t>900?{act:'wave',k:Math.min(1,(t-900)/250),at:t-900}:null;
    q.innerHTML=`<g transform="translate(${(x-40*1.15).toFixed(1)} ${(200-106*1.15).toFixed(1)}) scale(1.15)">${BR.runner(t*1.6,40,106,'iq',act).replace(/url\(#glow\)/g,'url(#iglow)')}</g>`;
    if(t>1900)end();else requestAnimationFrame(step)};requestAnimationFrame(step)}
const esc2=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
