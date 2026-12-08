/* ================= site tour, guided by Quick ================= */
const TOUR=[
 {pg:'home',sel:null,en:'Hi, I’m Quick, the Blades Runners 92 mascot! I’ll run you around the site. It takes about a minute.',fr:'Salut, moi c’est Quick, la mascotte des Blades Runners 92 ! Je te fais visiter le site, ça prend une minute.'},
 {pg:'home',sel:'.lang',en:'First thing: switch the whole site between English and French right here.',fr:'Pour commencer : ici, tu passes tout le site du français à l’anglais.'},
 {pg:'home',sel:'nav',en:'These tabs take you everywhere: the team, the robot, the code, outreach, our guides and how to support us.',fr:'Ces onglets t’emmènent partout : l’équipe, le robot, le code, le rayonnement, nos guides et comment nous soutenir.'},
 {pg:'home',sel:'#stage',en:'That’s me on the circuit! Hover over me, or tap me, and I sprint.',fr:'C’est moi sur le circuit ! Survole-moi ou touche-moi et je sprinte.'},
 {pg:'home',sel:'#cards',en:'Shortcuts to every page. Follow me, let’s meet the team first.',fr:'Des raccourcis vers chaque page. Suis-moi, on va d’abord voir l’équipe.'},
 {pg:'team',sel:'#v-team .gcards',en:'This is us: one team, four crafts. Build, code, outreach and design, all working together.',fr:'C’est nous : une équipe, quatre métiers. Mécanique, code, rayonnement et design, tous ensemble.'},
 {pg:'team',sel:'#v-team .join',en:'Want in? No prerequisites, we learn by doing. Just send us an email. Now, the workshop!',fr:'Tu veux nous rejoindre ? Aucun prérequis, on apprend en faisant. Envoie-nous un mail. Maintenant, l’atelier !'},
 {pg:'building',sel:'.palette',en:'Welcome to the Robot workshop. Pick parts here: frame, wheels, motors, electronics and mechanisms.',fr:'Bienvenue dans l’atelier robot. Choisis tes pièces ici : châssis, roues, moteurs, électronique et mécanismes.'},
 {pg:'building',sel:'#wsPlate',en:'Put them on the 18-inch build plate, piece by piece. Drag to move, R to rotate, drag a part off to remove it.',fr:'Pose-les pièce par pièce sur le plateau de 18 pouces. Glisse pour déplacer, R pour tourner, sors une pièce du plateau pour l’enlever.'},
 {pg:'building',sel:'#wsInfo',en:'The checklist tells you what is missing before your robot can drive, and what it can do.',fr:'La liste te dit ce qu’il manque pour que ton robot roule, et ce qu’il sait faire.'},
 {pg:'building',sel:'.pb-top .seg',en:'Already designed your robot? Switch to Import CAD and load an STL or OBJ file.',fr:'Tu as déjà ta CAO ? Passe sur « Importer une CAO » et charge un fichier STL ou OBJ.'},
 {pg:'building',sel:'#wsField',en:'Drive your robot here. Grab blocks and drop them in the goal. Start a match for a 2-minute challenge.',fr:'Pilote ton robot ici. Attrape les blocs et lâche-les dans le but. Lance un match pour un défi de 2 minutes.'},
 {pg:'building',sel:'.gpw',en:'Drive with this controller, your keyboard, or plug in a real gamepad.',fr:'Pilote avec cette manette, ton clavier, ou branche une vraie manette.'},
 {pg:'coding',sel:'.tabs',en:'On the Coding page, pick a program: autonomous, driver control or vision.',fr:'Sur la page Programmation, choisis un programme : autonome, pilotage ou vision.'},
 {pg:'coding',sel:'.edw',en:'Type FTC-style Java right here. Hover over a line to see what it does.',fr:'Tape du Java façon FTC juste ici. Survole une ligne pour voir ce qu’elle fait.'},
 {pg:'coding',sel:'#lrun',en:'Press Run and the robot follows your code, line by line.',fr:'Appuie sur Lancer et le robot suit ton code, ligne par ligne.'},
 {pg:'outreach',sel:'.lay .stat',en:'Outreach: our events, the people we reach and our volunteer hours will go here.',fr:'Rayonnement : nos événements, les personnes touchées et nos heures de bénévolat seront ici.'},
 {pg:'kb',sel:'#v-kb .kbnav',en:'The Guides: step-by-step pages on Git, GitHub, Android Studio and the FTC SDK. Free for every team.',fr:'Les guides : des pages pas à pas sur Git, GitHub, Android Studio et le SDK FTC. Gratuits pour toutes les équipes.'},
 {pg:'support',sel:'#v-support .gcards',en:'And if you want to help us grow: sponsorship, equipment, mentoring or visibility. It all counts.',fr:'Et si tu veux nous aider à grandir : mécénat, matériel, mentorat ou visibilité. Tout compte.'},
 {pg:'home',sel:'#tourBtn',en:'That’s the tour! Press this button any time to run it again. Now go build something.',fr:'Fin de la visite ! Appuie sur ce bouton quand tu veux pour la refaire. Maintenant, va construire quelque chose.'}];
const TL={en:{next:'Next',back:'Back',skip:'Skip tour',start:'Let’s go',done:'Finish'},fr:{next:'Suivant',back:'Retour',skip:'Passer la visite',start:'C’est parti',done:'Terminer'}};
const TQ={on:false,i:0,x:-90,y:0,tx:0,ty:0,from:null,t0:0,dur:0,face:1,clock:0,last:0,raf:0,el:null};
function tourBuild(){
  if(document.getElementById('tour'))return;
  document.body.insertAdjacentHTML('beforeend',`<div id="tour" hidden><div class="tdim"></div><div class="tspot"></div><svg class="tsign" aria-hidden="true"><defs><filter id="zap" x="-10%" y="-30%" width="120%" height="160%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="1" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="5"/></filter><filter id="zglow" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="5"/></filter><clipPath id="sc1"><rect x="0" y="0" width="0" height="100%"/></clipPath><clipPath id="sc2"><rect x="0" y="0" width="0" height="100%"/></clipPath></defs><g class="s1" clip-path="url(#sc1)"></g><g class="s2" clip-path="url(#sc2)"></g><g class="sbolt"></g></svg><svg class="tlz" aria-hidden="true"><defs><filter id="tzg" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter></defs><g></g></svg><div class="tq"><svg viewBox="2 4 76 104" aria-hidden="true">${BR.DEFS.replace('id="glow"','id="qglow"')}<g></g></svg></div>
   <div class="tb hide" role="dialog" aria-live="polite" aria-label="Quick"><div class="tbh"><b>Quick</b><span class="tbn"></span></div><p class="tbt"></p><div class="tbk"><button class="tbs"></button><span></span><button class="tbb btn"></button><button class="tbx btn pri"></button></div></div></div>`);
  const r=document.getElementById('tour');TQ.el={r,sign:r.querySelector('.tsign'),s1:r.querySelector('.s1'),s2:r.querySelector('.s2'),sb:r.querySelector('.sbolt'),c1:r.querySelector('#sc1 rect'),c2:r.querySelector('#sc2 rect'),turb:r.querySelector('#zap feTurbulence'),spot:r.querySelector('.tspot'),dim:r.querySelector('.tdim'),lz:r.querySelector('.tlz g'),q:r.querySelector('.tq'),qg:r.querySelector('.tq g'),b:r.querySelector('.tb'),bt:r.querySelector('.tbt'),bn:r.querySelector('.tbn'),next:r.querySelector('.tbx'),back:r.querySelector('.tbb'),skip:r.querySelector('.tbs')};
  TQ.el.next.addEventListener('click',()=>tourGo(TQ.i+1));TQ.el.back.addEventListener('click',()=>tourGo(TQ.i-1));TQ.el.skip.addEventListener('click',tourEnd);
  addEventListener('keydown',e=>{if(!TQ.on)return;const typing=/^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName||'');if(e.key==='Escape')tourEnd();else if(e.key==='ArrowRight'&&!typing)tourGo(TQ.i+1);else if(e.key==='ArrowLeft'&&!typing)tourGo(TQ.i-1)});
}
const qSize=()=>{const w=innerWidth<600?72:108;return[w,w*104/76]};
function tourStart(){tourBuild();TQ.on=true;TQ.el.r.hidden=false;const[qw,qh]=qSize();TQ.x=-qw-10;TQ.y=innerHeight*.62;TQ.vx=0;TQ.vy=0;TQ.trail=[];TQ.face=1;TQ.last=performance.now();cancelAnimationFrame(TQ.raf);
  if(cur()!=='home')location.hash='home';TQ.el.b.classList.add('hide');TQ.el.dim.style.opacity=1;TQ.el.spot.style.opacity=0;
  if(reduce){signSetup();TQ.el.c1.setAttribute('width',innerWidth);TQ.el.c2.setAttribute('x',0);TQ.el.c2.setAttribute('width',innerWidth);TQ.sig=null;TQ.raf=requestAnimationFrame(tourLoop);tourGo(0);return}
  signSetup();TQ.sig={t0:performance.now()};TQ.raf=requestAnimationFrame(tourLoop)}
/* the opening: Quick runs and his lightning writes the team name, then runs back writing the number */
function signSetup(){const W=innerWidth,H=innerHeight,nm=SITE.team.name.toUpperCase(),num='#'+SITE.team.number,fs=Math.min(W*.11,130,W*.9/(Math.max(nm.length,num.length)*.64)),y1=H*.3,y2=y1+fs*1.05;
  const txt=(s,y)=>`<text x="${W/2}" y="${y}" text-anchor="middle" font-family="Exo 2,sans-serif" font-weight="900" font-style="italic" font-size="${fs}" letter-spacing="1">${esc2(s)}</text>`;
  const layer=(s,y)=>`<g filter="url(#zglow)" opacity=".9" fill="none" stroke="#2a7bff" stroke-width="${fs*.06}">${txt(s,y)}</g><g filter="url(#zap)"><g fill="none" stroke="#9fd0ff" stroke-width="${Math.max(1.6,fs*.022)}" stroke-linejoin="round">${txt(s,y)}</g><g fill="none" stroke="#ffffff" stroke-width="${Math.max(.8,fs*.008)}">${txt(s,y)}</g></g>`;
  TQ.el.s1.innerHTML=layer(nm,y1);TQ.el.s2.innerHTML=layer(num,y2);TQ.el.sign.classList.remove('gone');
  const b1=TQ.el.s1.querySelector('text').getBBox(),b2=TQ.el.s2.querySelector('text').getBBox();TQ.sg={b1,b2,y1,y2,fs};
  TQ.el.c1.setAttribute('width',0);TQ.el.c2.setAttribute('x',b2.x+b2.width);TQ.el.c2.setAttribute('width',0)}
function signStep(now){const s=TQ.sig,g=TQ.sg,t=now-s.t0,[qw,qh]=qSize(),d1=1700,d2=1100,hold=500;let edge=null,ey0=0,ey1=0;
  const e=k=>k<.5?2*k*k:1-(-2*k+2)**2/2;
  if(t<d1){const k=e(t/d1),x0=g.b1.x-qw*1.2,x1=g.b1.x+g.b1.width+qw*.3;TQ.x=x0+(x1-x0)*k;TQ.y=g.y1+g.fs*.18;TQ.face=1;edge=TQ.x+qw*.55;ey0=g.b1.y;ey1=g.b1.y+g.b1.height;TQ.el.c1.setAttribute('width',Math.max(0,edge))}
  else if(t<d1+d2){const k=e((t-d1)/d2),x0=g.b2.x+g.b2.width+qw*.2,x1=g.b2.x-qw*1.1;TQ.x=x0+(x1-x0)*k;TQ.y=g.y2+g.fs*.18;TQ.face=-1;TQ.el.c1.setAttribute('width',innerWidth);edge=TQ.x+qw*.45;ey0=g.b2.y;ey1=g.b2.y+g.b2.height;TQ.el.c2.setAttribute('x',edge);TQ.el.c2.setAttribute('width',Math.max(0,innerWidth-edge))}
  else{TQ.el.c2.setAttribute('x',0);TQ.el.c2.setAttribute('width',innerWidth);TQ.el.sb.innerHTML='';if(t>d1+d2+hold){TQ.sig=null;bgPulse(innerWidth/2,g.y1,true);tourGo(0)}return 0}
  // electric edge where the letters are being written
  if(Math.random()<.5)TQ.el.turb.setAttribute('seed',Math.floor(Math.random()*99));
  let p='';const n=8;for(let i=0;i<=n;i++){p+=(i?'L':'M')+(edge+(Math.random()-.5)*14).toFixed(1)+' '+(ey0+(ey1-ey0)*i/n).toFixed(1)}
  TQ.el.sb.innerHTML=`<path d="${p}" stroke="#2a7bff" stroke-width="10" opacity=".5" fill="none" filter="url(#zglow)"/><path d="${p}" stroke="#eaf3ff" stroke-width="2" fill="none" stroke-linejoin="bevel"/>`;
  if(Math.random()<.25)sCrackle();
  return 1.05}
function tourEnd(){TQ.on=false;TQ.sig=null;if(TQ.el)TQ.el.r.hidden=true;cancelAnimationFrame(TQ.raf);try{localStorage.setItem('br-tour','1')}catch(e){}}
function tourGo(i){if(i<0)return;if(i>=TOUR.length){award('tour');tourEnd();return}if(TQ.el.sign)TQ.el.sign.classList.toggle('gone',i>0);TQ.i=i;TQ.arrived=false;TQ.el.b.classList.add('hide');const s=TOUR[i],t=TL[L];
  TQ.el.bt.textContent=s[L];TQ.el.bn.textContent=`${i+1} / ${TOUR.length}`;TQ.el.next.textContent=i===0?t.start:i===TOUR.length-1?t.done:t.next;
  TQ.el.back.textContent=t.back;TQ.el.back.style.visibility=i?'visible':'hidden';TQ.el.skip.textContent=t.skip;TQ.el.skip.style.visibility=i<TOUR.length-1?'visible':'hidden';
  const go=()=>{const el=s.sel&&document.querySelector(s.sel);if(el){const r=el.getBoundingClientRect();if(r.top<80||r.bottom>innerHeight-40)el.scrollIntoView({block:'center',behavior:reduce?'auto':'smooth'})}};
  if(cur()!==s.pg){location.hash=s.pg;setTimeout(go,120)}else go()}
function tourRefresh(){if(!TQ.on)return;tourGo(TQ.i)}
/* where Quick should stand for the current step (recomputed every frame, so scrolling never teleports him) */
function tourTarget(){const s=TOUR[TQ.i],el=s.sel&&cur()===s.pg&&document.querySelector(s.sel),W=innerWidth,H=innerHeight,[qw,qh]=qSize();let tx,ty,r=null;
  if(el){r=el.getBoundingClientRect();const right=r.left<qw+20;tx=right?Math.min(W-qw-6,r.right+12):r.left-qw-10;ty=Math.max(qh+70,Math.min(H-14,r.top+Math.min(r.height,160)+8));
    if(r.width>W*.7){tx=Math.max(6,Math.min(W-qw-6,r.left+r.width*.06));ty=Math.max(qh+70,Math.min(H-14,r.top-6))}}
  else if(!s.sel){tx=W*.5-qw/2;ty=H*(TQ.i===0?.86:.62)}
  else return null;
  tx=Math.max(4,Math.min(W-qw-4,tx));if(W<600)ty=Math.min(ty,H-210);return{tx,ty,r}}
function bubble(){const b=TQ.el.b,W=innerWidth,H=innerHeight,[qw,qh]=qSize();
  if(W<600){b.classList.add('dock');b.style.left=b.style.top='';return}b.classList.remove('dock');
  const bw=Math.min(340,W-24),bh=b.offsetHeight||150;let x=TQ.x+qw+10,y=TQ.y-qh-bh*.35;if(x+bw>W-12)x=TQ.x-bw-10;if(x<12)x=12;y=Math.max(12,Math.min(H-bh-12,y));b.style.left=x+'px';b.style.top=y+'px'}
function lightning(now){const pts=TQ.trail.filter(p=>now-p.t<320);TQ.trail=pts;if(pts.length<2){TQ.el.lz.innerHTML='';return}
  const jag=(amp)=>{let d='';for(let i=0;i<pts.length;i++){const p=pts[i],q=pts[Math.min(pts.length-1,i+1)],dx=q.x-p.x,dy=q.y-p.y,l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,a=(Math.random()-.5)*amp*(i/pts.length);d+=(i?'L':'M')+(p.x+nx*a).toFixed(1)+' '+(p.y+ny*a).toFixed(1)}return d};
  let s=`<path d="${jag(26)}" fill="none" stroke="#2a7bff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity=".55" filter="url(#tzg)"/><path d="${jag(22)}" fill="none" stroke="#6fb0ff" stroke-width="3" stroke-linejoin="bevel" opacity=".95"/><path d="${jag(16)}" fill="none" stroke="#eaf3ff" stroke-width="1.3" stroke-linejoin="bevel"/>`;
  for(let k=0;k<3;k++){const p=pts[Math.floor(Math.random()*pts.length)],a=Math.random()*Math.PI*2,l=10+Math.random()*18;s+=`<path d="M${p.x.toFixed(1)} ${p.y.toFixed(1)}l${(Math.cos(a)*l*.5).toFixed(1)} ${(Math.sin(a)*l*.5).toFixed(1)}l${(Math.cos(a+.6)*l*.5).toFixed(1)} ${(Math.sin(a+.6)*l*.5).toFixed(1)}" fill="none" stroke="#a9cbff" stroke-width="1.2" opacity=".8"/>`}
  TQ.el.lz.innerHTML=s}
function tourLoop(now){if(!TQ.on)return;const dt=Math.min(40,now-TQ.last);TQ.last=now;const[qw,qh]=qSize();
  if(TQ.sig){const sp=signStep(now);const px=TQ.x;TQ.trail.push({x:TQ.x+qw*(TQ.face>0?.3:.7),y:TQ.y-qh*.42,t:now});lightning(now);TQ.clock+=dt*(sp?1.9:.3);
    TQ.el.q.style.width=qw+'px';TQ.el.q.style.transform=`translate(${TQ.x.toFixed(1)}px,${(TQ.y-qh).toFixed(1)}px) scaleX(${TQ.face})`;TQ.el.q.classList.toggle('zap',!!sp);
    TQ.el.qg.innerHTML=BR.runner(TQ.clock,40,104,'q').replace(/url\(#glow\)/g,'url(#qglow)');TQ.raf=requestAnimationFrame(tourLoop);return}
  const tg=tourTarget();
  if(tg){const sp=TQ.el.spot;if(tg.r){const pad=8;sp.style.cssText=`left:${tg.r.left-pad}px;top:${tg.r.top-pad}px;width:${tg.r.width+pad*2}px;height:${tg.r.height+pad*2}px;opacity:1`;TQ.el.dim.style.opacity=0}else{sp.style.opacity=0;TQ.el.dim.style.opacity=1}}
  let v=0;
  if(tg){const dx=tg.tx-TQ.x,dy=tg.ty-TQ.y,d=Math.hypot(dx,dy);
    if(reduce){TQ.x=tg.tx;TQ.y=tg.ty}
    else if(d>2.5){const vmax=1.05,want=Math.min(vmax,d/140+.25);const ux=dx/d,uy=dy/d;TQ.vx+=(ux*want-TQ.vx)*Math.min(1,dt*.012);TQ.vy+=(uy*want-TQ.vy)*Math.min(1,dt*.012);
      let stepx=TQ.vx*dt,stepy=TQ.vy*dt;if(Math.hypot(stepx,stepy)>d){stepx=dx;stepy=dy}TQ.x+=stepx;TQ.y+=stepy;v=Math.hypot(stepx,stepy)/dt;
      if(Math.abs(TQ.vx)>.05)TQ.face=TQ.vx>0?1:-1;
      if(TQ.arrived&&d>40){TQ.arrived=false;TQ.el.b.classList.add('hide')}}
    else{TQ.vx=TQ.vy=0}
    if(!TQ.arrived&&d<6){TQ.arrived=true;TQ.el.b.classList.remove('hide')}}
  if(TQ.arrived)bubble();
  // lightning trail from his hips while he is moving fast
  if(v>.25)TQ.trail.push({x:TQ.x+qw*(TQ.face>0?.3:.7),y:TQ.y-qh*.42,t:now});lightning(now);
  TQ.clock+=reduce?0:dt*(.3+1.6*Math.min(1,v/1.05));
  TQ.el.q.style.width=qw+'px';TQ.el.q.style.transform=`translate(${TQ.x.toFixed(1)}px,${(TQ.y-qh).toFixed(1)}px) scaleX(${TQ.face})`;
  TQ.el.q.classList.toggle('zap',v>.25);
  TQ.el.qg.innerHTML=BR.runner(TQ.clock,40,104,'q').replace(/url\(#glow\)/g,'url(#qglow)');
  TQ.raf=requestAnimationFrame(tourLoop)}
function tourAuto(){let seen='1';try{seen=localStorage.getItem('br-tour')}catch(e){}if(!seen)setTimeout(()=>{if(!TQ.on)tourStart()},1200)}
