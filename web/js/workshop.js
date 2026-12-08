/* ================= gamepad component (shared) ================= */
const PADB=['a','b','x','y','lb','rb','back','start','guide','du','dd','dl','dr','ls','rs'];
const newPad=()=>({lx:0,ly:0,rx:0,ry:0,lt:0,rt:0,b:Object.fromEntries(PADB.map(k=>[k,0]))});
function padSVG(interactive){
  const btn=(k,x,y,r,lab,ring)=>`<g class="gpk" data-k="${k}"><circle cx="${x}" cy="${y}" r="${r}" class="sh"/><circle cx="${x}" cy="${y}" r="${r-2.4}" class="in" style="stroke:${ring}"/><text x="${x}" y="${y+4}">${lab}</text></g>`;
  const pill=(k,x,y,w,h,lab,ty)=>`<g class="gpk" data-k="${k}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h/2}" class="sh"/><text x="${x+w/2}" y="${ty}" class="sm">${lab}</text></g>`;
  const dp=(k,x,y,w,h,ar)=>`<g class="gpk" data-k="${k}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" class="sh"/><path d="${ar}" class="ar"/></g>`;
  const stick=(k,x,y)=>`<g class="gps" data-s="${k}"><circle cx="${x}" cy="${y}" r="21" class="well"/><g class="knob gpk" data-k="${k}"><circle cx="${x}" cy="${y}" r="13" class="sh"/><circle cx="${x}" cy="${y}" r="8.5" class="cap"/></g></g>`;
  const trig=(k,x,lab)=>`<g class="gpk gpt" data-k="${k}"><rect x="${x}" y="-2" width="60" height="17" rx="8" class="sh"/><rect x="${x}" y="-2" width="60" height="17" rx="8" class="fill" style="transform-origin:${x}px 0;transform:scaleX(0)"/><text x="${x+30}" y="10" class="sm">${lab}</text></g>`;
  return `<svg class="gp${interactive?' live':''}" viewBox="0 -6 320 200" role="img" aria-label="Gamepad">
  ${trig('lt',62,'LT')}${trig('rt',198,'RT')}
  ${pill('lb',50,18,82,15,'LB',28.5)}${pill('rb',188,18,82,15,'RB',28.5)}
  <path class="body" d="M78 36C46 36 22 66 15 116C8 164 28 192 54 188C76 184 88 156 106 146L214 146C232 156 244 184 266 188C292 192 312 164 305 116C298 66 274 36 242 36Z"/>
  <path class="rim" d="M86 44C60 46 40 70 32 110M234 44C260 46 280 70 288 110"/>
  ${dp('du',70,60,16,20,'M78 64l-4 6h8z')}${dp('dd',70,88,16,20,'M78 104l-4-6h8z')}${dp('dl',52,76,20,16,'M56 84l6-4v8z')}${dp('dr',84,76,20,16,'M100 84l-6-4v8z')}
  <rect x="70" y="76" width="16" height="16" fill="#151e2d"/>
  ${btn('y',242,64,11,'Y','#f2c879')}${btn('a',242,104,11,'A','#5fd08a')}${btn('x',222,84,11,'X','#4d92ff')}${btn('b',262,84,11,'B','#ff6b6b')}
  ${pill('back',126,70,26,11,'BACK',78.6)}${pill('start',168,70,26,11,'START',78.6)}
  <g class="gpk" data-k="guide"><circle cx="160" cy="98" r="10" class="sh"/><circle cx="160" cy="98" r="4" class="led"/></g>
  ${stick('ls',124,124)}${stick('rs',196,124)}
  </svg>`;
}
function padRender(svg,st){
  if(!svg)return;
  for(const g of svg.querySelectorAll('.gpk[data-k]')){const k=g.dataset.k;
    if(k==='lt'||k==='rt'){const v=st[k];g.classList.toggle('on',v>.05);g.querySelector('.fill').style.transform=`scaleX(${v.toFixed(3)})`}
    else g.classList.toggle('on',!!st.b[k])}
  for(const s of svg.querySelectorAll('.gps')){const k=s.dataset.s,x=k==='ls'?st.lx:st.rx,y=k==='ls'?st.ly:st.ry;
    s.querySelector('.knob').setAttribute('transform',`translate(${(x*10).toFixed(2)} ${(y*10).toFixed(2)})`);s.classList.toggle('moved',Math.hypot(x,y)>.08)}
}
function padBind(svg,ui){
  const toSvg=e=>{const r=svg.getBoundingClientRect();return[(e.clientX-r.left)*320/r.width,(e.clientY-r.top)*200/r.height-6]};
  for(const s of svg.querySelectorAll('.gps')){const k=s.dataset.s,c=k==='ls'?[124,124]:[196,124];
    s.addEventListener('pointerdown',e=>{e.preventDefault();s.setPointerCapture(e.pointerId);s.dataset.drag=1;mv(e)});
    const mv=e=>{if(!s.dataset.drag)return;const p=toSvg(e);let dx=(p[0]-c[0])/16,dy=(p[1]-c[1])/16;const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m}
      if(k==='ls'){ui.lx=dx;ui.ly=dy}else{ui.rx=dx;ui.ry=dy}};
    s.addEventListener('pointermove',mv);
    const up=()=>{delete s.dataset.drag;if(k==='ls'){ui.lx=0;ui.ly=0}else{ui.rx=0;ui.ry=0}};
    s.addEventListener('pointerup',up);s.addEventListener('pointercancel',up);
    s.addEventListener('dblclick',()=>{ui.b[k]=1;setTimeout(()=>ui.b[k]=0,150)})}
  for(const g of svg.querySelectorAll('.gpk[data-k]')){const k=g.dataset.k;if(k==='ls'||k==='rs')continue;
    const dn=e=>{e.preventDefault();vib(8);g.setPointerCapture?.(e.pointerId);if(k==='lt'||k==='rt')ui[k]=1;else ui.b[k]=1};
    const up=()=>{if(k==='lt'||k==='rt')ui[k]=0;else ui.b[k]=0};
    g.addEventListener('pointerdown',dn);g.addEventListener('pointerup',up);g.addEventListener('pointercancel',up);g.addEventListener('pointerleave',up)}
}

/* ================= robot workshop: piece-by-piece builder + drive ================= */
const PARTS={
 hub:{w:4.2,h:5.8,kg:.25,en:'Control Hub',fr:'Control Hub'},
 batt:{w:2,h:5.2,kg:.6,en:'Battery',fr:'Batterie'},
 motor:{w:1.5,h:3.2,kg:.4,en:'Motor',fr:'Moteur'},
 servo:{w:1,h:2,kg:.07,en:'Servo',fr:'Servo'},
 mec:{w:1.5,h:3.8,kg:.24,en:'Mecanum wheel',fr:'Roue mecanum'},
 omni:{w:1.3,h:3.6,kg:.15,en:'Omni wheel',fr:'Roue omni'},
 trac:{w:1.3,h:3.8,kg:.15,en:'Traction wheel',fr:'Roue de traction'},
 chan:{w:1,h:8,kg:.1,en:'Channel 8 in',fr:'Profilé 8 po'},
 chanL:{w:1,h:16,kg:.2,en:'Channel 16 in',fr:'Profilé 16 po'},
 plate:{w:6,h:6,kg:.15,en:'Plate',fr:'Plaque'},
 slide:{w:1.6,h:12,kg:.35,en:'Linear slide',fr:'Glissière'},
 claw:{w:3,h:3,kg:.12,en:'Claw',fr:'Pince'},
 intake:{w:10,h:1.6,kg:.3,en:'Intake roller',fr:'Rouleau intake'},
 arm:{w:1,h:9,kg:.15,en:'Arm',fr:'Bras'},
 cam:{w:1,h:2.2,kg:.08,en:'Webcam',fr:'Webcam'}};
const PAL=[['frame',['chanL','chan','plate']],['drive',['mec','omni','trac','motor']],['elec',['hub','batt','servo','cam']],['mechs',['claw','intake','slide','arm']]];
const f2=n=>(+n).toFixed(2);
function partSVG(t,w,h,st){const hw=w/2,hh=h/2,R=(x,y,W,H,rx,fill,stroke,sw=.12)=>`<rect x="${f2(x)}" y="${f2(y)}" width="${f2(W)}" height="${f2(H)}" rx="${rx}" fill="${fill}"${stroke?` stroke="${stroke}" stroke-width="${sw}"`:''}/>`;
  switch(t){
  case 'hub':return R(-hw,-hh,w,h,.4,'#2a2f38','#8e99ab')+R(-hw+.5,-hh+.5,w-1,1.1,.2,'#f28c28')+`<text x="0" y=".4" text-anchor="middle" font-size=".75" font-weight="800" fill="#c3ccd8" font-family="Exo 2,sans-serif">HUB</text>`+[0,1,2,3].map(i=>`<circle cx="${f2(-hw+.7+i*.9)}" cy="${f2(hh-.6)}" r=".22" fill="#5fd08a"/>`).join('');
  case 'batt':return R(-hw,-hh,w,h,.3,'#1b1f27','#5b6678')+R(-hw+.3,-hh+.3,w-.6,.9,.15,'#f2c879')+`<text x="0" y=".3" text-anchor="middle" font-size=".6" font-weight="800" fill="#8e99ab" font-family="Exo 2,sans-serif" transform="rotate(-90)">12V</text>`;
  case 'motor':return R(-hw,-hh,w,h,.35,'#3a4556','#8e99ab')+`<circle cx="0" cy="${f2(-hh+.75)}" r=".55" fill="#c3ccd8"/><circle cx="0" cy="${f2(-hh+.75)}" r=".2" fill="#06080c"/>`+R(-hw+.25,hh-1.2,w-.5,.8,.2,'#f2c879');
  case 'servo':return R(-hw,-hh,w,h,.2,'#202734','#5b6678')+`<circle cx="0" cy="${f2(-hh+.55)}" r=".35" fill="#eef2f7"/>`;
  case 'mec':return R(-hw,-hh,w,h,.6,'#06080c','#5b6678')+[-1.2,-.4,.4,1.2].map(o=>`<line x1="${f2(-hw+.2)}" y1="${f2(o-.45)}" x2="${f2(hw-.2)}" y2="${f2(o+.45)}" stroke="#a9b4c4" stroke-width=".22" stroke-linecap="round"/>`).join('');
  case 'omni':return R(-hw,-hh,w,h,.6,'#06080c','#5b6678')+[-1.2,-.6,0,.6,1.2].map(o=>`<rect x="${f2(-hw+.25)}" y="${f2(o-.18)}" width="${f2(w-.5)}" height=".36" rx=".15" fill="#8e99ab"/>`).join('');
  case 'trac':return R(-hw,-hh,w,h,.6,'#06080c','#5b6678')+[-1.4,-.7,0,.7,1.4].map(o=>`<line x1="${f2(-hw+.2)}" y1="${f2(o)}" x2="${f2(hw-.2)}" y2="${f2(o)}" stroke="#3a4556" stroke-width=".22"/>`).join('');
  case 'chan':case 'chanL':return R(-hw,-hh,w,h,.12,'#9aa6b8','#dfe5ee',.08)+Array.from({length:Math.floor(h/1.2)},(_,i)=>`<circle cx="0" cy="${f2(-hh+.6+i*1.2)}" r=".2" fill="#3a4556"/>`).join('');
  case 'plate':return R(-hw,-hh,w,h,.3,'rgba(154,166,184,.55)','#dfe5ee',.08)+Array.from({length:16},(_,i)=>`<circle cx="${f2(-hw+.9+(i%4)*1.4)}" cy="${f2(-hh+.9+Math.floor(i/4)*1.4)}" r=".22" fill="#3a4556"/>`).join('');
  case 'slide':{const y=hh-1.4-(st?st.lift:0)*(h-2.8);return R(-hw,-hh,.45,h,.15,'#8e99ab')+R(hw-.45,-hh,.45,h,.15,'#8e99ab')+R(-hw+.2,y-.7,w-.4,1.4,.25,'#2a7bff')}
  case 'claw':{const a=(st?st.claw:1)*24;return R(-hw,-hh+1.2,w,1.6,.3,'#c3ccd8','#5b6678')+`<rect x="-1.25" y="${f2(-hh-.6)}" width=".55" height="2.4" rx=".25" fill="#eef2f7" transform="rotate(${-a} -1 ${f2(-hh+1.4)})"/><rect x=".7" y="${f2(-hh-.6)}" width=".55" height="2.4" rx=".25" fill="#eef2f7" transform="rotate(${a} 1 ${f2(-hh+1.4)})"/>`}
  case 'intake':{const off=st&&st.intakeOn?(st.dist*1.5)%1.4:0;return R(-hw,-hh,w,h,.8,'#1b2533',st&&st.intakeOn?'#2a7bff':'#5b6678',.15)+Array.from({length:Math.floor(w/1.4)},(_,i)=>`<line x1="${f2(-hw+.5+i*1.4+off)}" y1="${f2(-hh+.25)}" x2="${f2(-hw+1+i*1.4+off)}" y2="${f2(hh-.25)}" stroke="#8e99ab" stroke-width=".2"/>`).join('')}
  case 'arm':{const a=st?st.arm:0;return `<g transform="rotate(${f2(a)} 0 ${f2(hh-.5)})">${R(-hw,-hh,w,h,.5,'#c3ccd8','#5b6678')}<circle cx="0" cy="${f2(-hh+.5)}" r=".35" fill="#2a7bff"/></g><circle cx="0" cy="${f2(hh-.5)}" r=".45" fill="#2a7bff"/>`}
  case 'cam':return R(-hw,-hh,w,h,.3,'#111','#5b6678')+`<circle cx="0" cy="${f2(-hh+.55)}" r=".38" fill="#2a7bff"/>`;
  }return''}
const pdim=p=>{const d=PARTS[p.t];return p.r%180?[d.h,d.w]:[d.w,d.h]};
const partAt=(p,st,ox=0,oy=0)=>{const d=PARTS[p.t];return `<g transform="translate(${f2(p.x+ox)} ${f2(p.y+oy)}) rotate(${p.r})">${partSVG(p.t,d.w,d.h,st)}</g>`};
function preset(k){
  if(k==='mec')return[['chanL',2,9,0],['chanL',16,9,0],['chan',9,2.5,90],['chan',9,15.5,90],['mec',.75,3.4,0],['mec',17.25,3.4,0],['mec',.75,14.6,0],['mec',17.25,14.6,0],
    ['motor',3.4,3.6,0],['motor',14.6,3.6,0],['motor',3.4,14.4,0],['motor',14.6,14.4,0],['hub',9,11.6,0],['batt',5.4,9,0],['slide',7.4,8.6,0],['slide',10.6,8.6,0],['claw',9,1.5,0],['servo',12.6,8.2,0],['cam',13.4,12.4,0]].map(([t,x,y,r],i)=>({id:i+1,t,x,y,r}));
  if(k==='tank')return[['chanL',2.2,9,0],['chanL',15.8,9,0],['chan',9,3,90],['trac',.65,3.5,0],['trac',.65,9,0],['trac',.65,14.5,0],['trac',17.35,3.5,0],['trac',17.35,9,0],['trac',17.35,14.5,0],
    ['motor',4.2,6,0],['motor',13.8,6,0],['hub',9,12,0],['batt',5.6,12.4,0],['intake',9,.8,0],['arm',9,7,0]].map(([t,x,y,r],i)=>({id:i+1,t,x,y,r}));
  return[]}
const WT={en:{ws:'Robot workshop',wsSub:'Build your robot piece by piece, or import your CAD, then drive it with the on-screen controller, your keyboard or a real gamepad.',name:'Robot name',parts:'Parts',cad:'Import CAD',
  frame:'Frame',drive:'Drive',elec:'Electronics',mechs:'Mechanisms',plate:'Build plate · 18 × 18 in',front:'FRONT',rot:'Rotate',del:'Delete',dup:'Duplicate',undo:'Undo',clear:'Clear',presetM:'Starter: mecanum',presetT:'Starter: tank',
  hintPlace:'Pick a part, then click or tap the plate to place it. Drag parts to move them, drag them off the plate to remove them. R rotates, Delete removes.',armed:'Placing:',
  checks:'Checklist',cHub:'Control Hub',cBatt:'Battery',cWheels:'At least 2 wheels',cMotors:'A motor for each wheel',cClaw:'A servo for the claw',caps:'What it can do',
  strafe:'Strafe',claw:'Claw',lift:'Lift',intake:'Intake',arm:'Arm',cam:'Camera',speed:'Top speed',weight:'Weight',size:'Size',count:'Parts',notReady:'Not drivable yet: finish the checklist.',
  file:'Choose an STL or OBJ file',up:'Up axis',rotC:'Rotate 90°',cadNone:'No file yet. Export your robot from Onshape, Fusion or SolidWorks as STL or OBJ.',reading:'Reading file…',tris:'triangles',over:'Larger than the 18 in. starting size limit',ok:'Fits the 18 in. starting size',bad:'Could not read this file. Try a binary or ASCII STL, or an OBJ.',
  score:'Score',time:'Time',startM:'Start match',reset:'Reset',clickField:'Click the field to drive with the keyboard.',kbOn:'Keyboard driving on',over2:'Match over',pts:'points',
  gpNone:'Plug in a controller and press any button.',gpOn:'Controller connected:',gpBlocked:'This view cannot read real controllers. Open the page in its own tab to use one.',tele:'Telemetry',keys:'Keyboard',controls:'Controls',
  map:[['Left stick','Drive and strafe'],['Right stick','Turn'],['A','Grab / drop with the claw'],['B','Intake on / off'],['X','Slow mode'],['Y','Field-centric on / off'],['D-pad ↑ ↓','Lift up / down'],['LB / RB','Swing the arm'],['RT','Turbo'],['LT','Precision'],['BACK','Reset robot'],['START','Start the match']],
  kmap:[['W A S D','Left stick'],['← →  or  Q E','Turn'],['↑ ↓','Lift'],['Space','A'],['F','B'],['X','X'],['T','Y'],['Shift','RT turbo'],['C','LT precision'],[', .','LB / RB'],['R','Back'],['Enter','Start']],
  fc:'Field-centric',rc:'Robot-centric',slow:'Slow mode',held:'Holding a block',hint:'Pick up blocks with the claw or intake and drop them in the goal. Lift raised = 3 points.',yes:'Yes',no:'No',chal:'Challenge',free:'Match 2:00',park:'Park',five:'Score 5',clock:'Beat the clock',start2:'Start',lb:'Your best runs',lbNone:'No runs yet. Start a challenge!',goalPark:'Drive into the PARK zone and stop.',goalFive:'Score 5 points as fast as you can.',goalClock:'Score as many points as you can in 60 seconds.',goalFree:'A full 2-minute match.',done2:'Done!',fail:'Time’s up',best:'New best!',ghost:'Ghost of your best run',share:'Copy robot code',load:'Load code',codePh:'Paste a robot code here',copied:'Code copied. Send it to a friend!',loaded:'Robot loaded.',badCode:'That code doesn’t look right.',s:'s'},
fr:{ws:'Atelier robot',wsSub:'Construisez votre robot pièce par pièce, ou importez votre CAO, puis pilotez-le avec la manette à l’écran, le clavier ou une vraie manette.',name:'Nom du robot',parts:'Pièces',cad:'Importer une CAO',
  frame:'Châssis',drive:'Transmission',elec:'Électronique',mechs:'Mécanismes',plate:'Plateau · 18 × 18 po',front:'AVANT',rot:'Tourner',del:'Supprimer',dup:'Dupliquer',undo:'Annuler',clear:'Vider',presetM:'Départ : mecanum',presetT:'Départ : tank',
  hintPlace:'Choisissez une pièce, puis cliquez ou touchez le plateau pour la poser. Faites glisser les pièces pour les déplacer, hors du plateau pour les retirer. R pour tourner, Suppr pour effacer.',armed:'Pose :',
  checks:'Liste de contrôle',cHub:'Control Hub',cBatt:'Batterie',cWheels:'Au moins 2 roues',cMotors:'Un moteur par roue',cClaw:'Un servo pour la pince',caps:'Ce qu’il sait faire',
  strafe:'Glisser de côté',claw:'Pince',lift:'Ascenseur',intake:'Intake',arm:'Bras',cam:'Caméra',speed:'Vitesse max',weight:'Poids',size:'Taille',count:'Pièces',notReady:'Pas encore pilotable : complétez la liste.',
  file:'Choisir un fichier STL ou OBJ',up:'Axe vertical',rotC:'Tourner de 90°',cadNone:'Aucun fichier. Exportez votre robot depuis Onshape, Fusion ou SolidWorks en STL ou OBJ.',reading:'Lecture du fichier…',tris:'triangles',over:'Dépasse la taille de départ de 18 pouces',ok:'Respecte la taille de départ de 18 pouces',bad:'Impossible de lire ce fichier. Essayez un STL binaire ou ASCII, ou un OBJ.',
  score:'Score',time:'Temps',startM:'Lancer le match',reset:'Réinitialiser',clickField:'Cliquez sur le terrain pour piloter au clavier.',kbOn:'Pilotage clavier actif',over2:'Fin du match',pts:'points',
  gpNone:'Branchez une manette et appuyez sur un bouton.',gpOn:'Manette connectée :',gpBlocked:'Cette vue ne peut pas lire les vraies manettes. Ouvrez la page dans un onglet à part pour en utiliser une.',tele:'Télémétrie',keys:'Clavier',controls:'Commandes',
  map:[['Joystick gauche','Avancer et glisser'],['Joystick droit','Tourner'],['A','Attraper / lâcher avec la pince'],['B','Intake marche / arrêt'],['X','Mode lent'],['Y','Mode terrain on / off'],['Croix ↑ ↓','Monter / descendre l’ascenseur'],['LB / RB','Bouger le bras'],['RT','Turbo'],['LT','Précision'],['BACK','Replacer le robot'],['START','Lancer le match']],
  kmap:[['Z Q S D','Joystick gauche'],['← →  ou  A E','Tourner'],['↑ ↓','Ascenseur'],['Espace','A'],['F','B'],['X','X'],['T','Y'],['Maj','RT turbo'],['C','LT précision'],[', .','LB / RB'],['R','Back'],['Entrée','Start']],
  fc:'Mode terrain',rc:'Mode robot',slow:'Mode lent',held:'Bloc tenu',hint:'Ramassez les blocs avec la pince ou l’intake et lâchez-les dans le but. Ascenseur levé = 3 points.',yes:'Oui',no:'Non',chal:'Défi',free:'Match 2:00',park:'Se garer',five:'Marquer 5',clock:'Contre la montre',start2:'Lancer',lb:'Vos meilleurs essais',lbNone:'Aucun essai. Lancez un défi !',goalPark:'Entrez dans la zone PARK et arrêtez-vous.',goalFive:'Marquez 5 points le plus vite possible.',goalClock:'Marquez un maximum de points en 60 secondes.',goalFree:'Un match complet de 2 minutes.',done2:'Réussi !',fail:'Temps écoulé',best:'Nouveau record !',ghost:'Fantôme de votre meilleur essai',share:'Copier le code du robot',load:'Charger',codePh:'Collez un code de robot ici',copied:'Code copié. Envoyez-le à un ami !',loaded:'Robot chargé.',badCode:'Ce code ne semble pas valide.',s:'s'}};
const COLORS={blue:['#1f5fd6','#5b9bff']};
const WS={cfg:{name:'Blades Runners 92',src:'parts',color:'blue',up:'z',rot:0},parts:preset('mec'),sel:-1,armed:null,ghost:null,hist:[],cad:null,ui:newPad(),keys:new Set(),prev:newPad(),pad:newPad(),
  pose:{x:24,y:118,h:0},vel:[0,0],claw:1,lift:0,arm:0,intakeOn:0,slow:0,fc:0,score:0,match:null,pieces:[],held:-1,pops:[],kb:0,gp:'',gpBlocked:false,dist:0,el:null,an:null,ch:'free',rec:[],ghost:null,lastRec:0,lastGlow:0};
try{const c=JSON.parse(localStorage.getItem('br-robot2')||'null');if(c&&typeof c==='object'){if(Array.isArray(c.parts))WS.parts=c.parts.filter(p=>p&&PARTS[p.t]&&isFinite(p.x)&&isFinite(p.y)).map((p,i)=>({id:i+1,t:p.t,x:+p.x,y:+p.y,r:[0,90,180,270].includes(+p.r)?+p.r:0}));if(typeof c.name==='string')WS.cfg.name=c.name.slice(0,24)}}catch(e){}
const saveRobot=()=>{try{localStorage.setItem('br-robot2',JSON.stringify({name:WS.cfg.name,parts:WS.parts.map(({t,x,y,r})=>({t,x,y,r}))}))}catch(e){}};
const GOALW=[60,8,24,16],PIECES0=[[30,30],[114,28],[40,78],[104,72],[72,112],[124,124]];
const wt=k=>WT[L][k];
/* --- analysis --- */
function analyze(){
  const P=WS.parts,cnt=t=>P.filter(p=>p.t===t).length,wheels=cnt('mec')+cnt('omni')+cnt('trac'),motors=cnt('motor');
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const p of P){const[w,h]=pdim(p);x0=Math.min(x0,p.x-w/2);x1=Math.max(x1,p.x+w/2);y0=Math.min(y0,p.y-h/2);y1=Math.max(y1,p.y+h/2)}
  if(!P.length){x0=y0=0;x1=y1=1}
  const kg=P.reduce((a,p)=>a+PARTS[p.t].kg,0);
  const checks=[['cHub',cnt('hub')>0],['cBatt',cnt('batt')>0],['cWheels',wheels>=2],['cMotors',wheels>0&&motors>=Math.min(wheels,4)]];
  if(cnt('claw'))checks.push(['cClaw',cnt('servo')>0]);
  const ok=checks.every(c=>c[1]),strafe=(cnt('mec')>=4)||(cnt('omni')>=4);
  const sp=ok?34*Math.min(1,motors/Math.min(wheels,4))*Math.max(.55,Math.min(1.1,1.25-kg/16)):0;
  return{ok,checks,caps:{strafe,claw:cnt('claw')>0&&cnt('servo')>0,lift:cnt('slide')>0,intake:cnt('intake')>0,arm:cnt('arm')>0,cam:cnt('cam')>0},speed:sp,kg,box:[x0,y0,x1,y1],w:x1-x0,l:y1-y0,xd:cnt('omni')>=4&&!cnt('mec')}}
/* --- markup --- */
function wsHTML(){const c=WS.cfg;return `<div class="ws">
 <div class="ws-head"><h2>${wt('ws')}</h2><p>${wt('wsSub')}</p></div>
 <div class="pb">
  <div class="pb-top"><label class="fld nm"><span>${wt('name')}</span><input id="wsName" maxlength="24"></label>
   <div class="seg" data-g="src"><button data-v="parts" aria-pressed="${c.src!=='cad'}">${wt('parts')}</button><button data-v="cad" aria-pressed="${c.src==='cad'}">${wt('cad')}</button></div>
   <div class="pb-acts" id="wsPA"><button class="mini" id="wsPm">${wt('presetM')}</button><button class="mini" id="wsPt">${wt('presetT')}</button><button class="mini" id="wsUndo">${wt('undo')}</button><button class="mini" id="wsClr">${wt('clear')}</button></div></div>
  <div class="share" id="wsShare"><button class="mini" id="wsCopy">${wt('share')}</button><input id="wsCode" placeholder="${wt('codePh')}" spellcheck="false" autocomplete="off"><button class="mini" id="wsLoad">${wt('load')}</button><span id="wsShareSt" role="status"></span></div>
  <div class="pb-main" id="wsPartsUI" ${c.src==='cad'?'hidden':''}>
   <div class="palette">${PAL.map(([g,ks])=>`<div class="pg"><h4>${wt(g)}</h4><div class="pgs">${ks.map(k=>`<button class="pp" data-t="${k}" title="${PARTS[k][L]}"><svg viewBox="-5.5 -5.5 11 11">${partSVG(k,Math.min(PARTS[k].w,10),Math.min(PARTS[k].h,10),{claw:1,lift:0,arm:0})}</svg><span>${PARTS[k][L]}</span></button>`).join('')}</div></div>`).join('')}</div>
   <div class="platew"><div class="pl-h"><span>${wt('plate')}</span><span class="armed" id="wsArmed"></span></div>
    <svg id="wsPlate" viewBox="-1.2 -2.2 20.4 21.4" tabindex="0" aria-label="Build plate"></svg>
    <div class="seltools" id="wsSel" hidden><button class="mini" id="wsRotB">${wt('rot')}</button><button class="mini" id="wsDupB">${wt('dup')}</button><button class="mini" id="wsDelB">${wt('del')}</button><span id="wsSelN"></span></div>
    <p class="hint2">${wt('hintPlace')}</p></div>
   <div class="pb-info" id="wsInfo"></div>
  </div>
  <div class="pb-cad" id="wsCadUI" ${c.src==='cad'?'':'hidden'}>
   <label class="file"><input type="file" id="wsFile" accept=".stl,.obj"><span>${wt('file')}</span></label>
   <div class="cadrow"><div class="fld"><span>${wt('up')}</span><div class="seg" data-g="up"><button data-v="z" aria-pressed="${c.up==='z'}">Z</button><button data-v="y" aria-pressed="${c.up==='y'}">Y</button></div></div><button class="mini" id="wsRot">${wt('rotC')}</button></div>
   <p class="cadst" id="wsCadSt">${WS.cad?.info||wt('cadNone')}</p>
   <div class="cadprev"><img id="wsCadImg" alt="" ${WS.cad?.url?`src="${WS.cad.url}"`:'hidden'}></div>
  </div>
 </div>
 <div class="ws-drive">
  <div class="ws-field">
   <div class="chal"><span>${wt('chal')}</span><div class="seg" data-g="ch">${['free','park','five','clock'].map(k=>`<button data-v="${k}" aria-pressed="${WS.ch===k}">${wt(k)}</button>`).join('')}</div></div><p class="goal" id="wsGoal"></p>
   <div class="sb"><div><span>${wt('score')}</span><b id="wsScore">0</b></div><div><span>${wt('time')}</span><b id="wsTime">2:00</b></div><button class="btn pri" id="wsStart">${wt('start2')}</button><button class="btn" id="wsReset">${wt('reset')}</button></div>
   <svg id="wsField" viewBox="-6 -6 156 156" tabindex="0" aria-label="Field"><defs><filter id="wsg" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g id="wsStatic"></g><g id="wsPark"></g><g id="wsPieces"></g><g id="wsGhost"></g><g id="wsRobot"></g><g id="wsPops"></g></svg>
   <p class="fst" id="wsFst">${wt('clickField')}</p><p class="nr" id="wsNR" hidden>${wt('notReady')}</p>
   <p class="hint2">${wt('hint')}</p>
   <div class="lb"><h3>${wt('lb')}</h3><ol id="wsLB"></ol></div>
  </div>
  <div class="ws-ctrl">
   <div class="gpw">${padSVG(true)}<p class="gst" id="wsGp"></p></div>
   <div class="panel"><h3>${wt('tele')}</h3><div id="wsTele" class="tele"></div></div>
   <div class="panel"><h3>${wt('controls')}</h3><table class="map">${WT[L].map.map(([a,b])=>`<tr><th>${a}</th><td>${b}</td></tr>`).join('')}</table>
    <h3 style="margin-top:14px">${wt('keys')}</h3><table class="map">${WT[L].kmap.map(([a,b])=>`<tr><th>${a}</th><td>${b}</td></tr>`).join('')}</table></div>
  </div>
 </div></div>`}
function wsInit(){
  const root=document.getElementById('wsroot');if(!root)return;root.innerHTML=wsHTML();const $=s=>root.querySelector(s);
  WS.el={field:$('#wsField'),st:$('#wsStatic'),pcs:$('#wsPieces'),rob:$('#wsRobot'),pops:$('#wsPops'),score:$('#wsScore'),time:$('#wsTime'),fst:$('#wsFst'),gp:$('#wsGp'),tele:$('#wsTele'),pad:$('.gp.live'),plate:$('#wsPlate'),info:$('#wsInfo'),sel:$('#wsSel'),armed:$('#wsArmed'),nr:$('#wsNR')};
  const c=WS.cfg;$('#wsName').value=c.name;$('#wsName').addEventListener('input',e=>{c.name=e.target.value;saveRobot()});
  for(const g of root.querySelectorAll('.seg'))for(const b of g.querySelectorAll('button'))b.addEventListener('click',()=>{const k=g.dataset.g,v=b.dataset.v;for(const x of g.children)x.setAttribute('aria-pressed',x===b);if(k==='ch'){WS.ch=v;WS.match=null;resetWS(true);chalPaint();return}c[k]=v;
    if(k==='src'){$('#wsPartsUI').hidden=v==='cad';$('#wsCadUI').hidden=v!=='cad';$('#wsPA').hidden=v==='cad'}if(k==='up'&&WS.cad?.tris)buildCad();refreshRobot()});
  $('#wsPA').hidden=c.src==='cad';
  $('#wsPm').addEventListener('click',()=>{pushH();WS.parts=preset('mec');WS.sel=-1;changed()});
  $('#wsPt').addEventListener('click',()=>{pushH();WS.parts=preset('tank');WS.sel=-1;changed()});
  $('#wsClr').addEventListener('click',()=>{pushH();WS.parts=[];WS.sel=-1;changed()});
  $('#wsUndo').addEventListener('click',undo);
  $('#wsRotB').addEventListener('click',()=>rotSel());$('#wsDelB').addEventListener('click',()=>delSel());$('#wsDupB').addEventListener('click',()=>dupSel());
  for(const b of root.querySelectorAll('.pp'))b.addEventListener('pointerdown',e=>{e.preventDefault();arm(b.dataset.t);WS.drag={type:'new',moved:false}});
  plateBind();
  $('#wsRot').addEventListener('click',()=>{c.rot=(c.rot+90)%360;if(WS.cad?.tris)buildCad()});
  $('#wsFile').addEventListener('change',e=>{const f=e.target.files[0];if(f)loadCad(f)});
  $('#wsStart').addEventListener('click',()=>startMatch());
  $('#wsCopy').addEventListener('click',()=>{const code='BR1.'+btoa(JSON.stringify(WS.parts.map(p=>[p.t,p.x,p.y,p.r])));const inp=$('#wsCode');inp.value=code;inp.select();
    const ok=()=>{$('#wsShareSt').textContent=wt('copied');vib(10)};try{navigator.clipboard.writeText(code).then(ok,ok)}catch(e){ok()}});
  $('#wsLoad').addEventListener('click',()=>{const st=$('#wsShareSt');try{const v=$('#wsCode').value.trim();if(!v.startsWith('BR1.'))throw 0;const a=JSON.parse(atob(v.slice(4)));if(!Array.isArray(a)||a.length>200)throw 0;
    const ps=a.filter(q=>Array.isArray(q)&&PARTS[q[0]]&&isFinite(q[1])&&isFinite(q[2])).map((q,i)=>clampPart({id:i+1,t:q[0],x:+q[1],y:+q[2],r:[0,90,180,270].includes(+q[3])?+q[3]:0}));if(!ps.length)throw 0;
    pushH();WS.parts=ps;WS.sel=-1;WS.cfg.src='parts';changed();st.textContent=wt('loaded');buddyReact('thumb',1400,wt('loaded'))}catch(e){st.textContent=wt('badCode');sBuzz()}});$('#wsReset').addEventListener('click',()=>resetWS(true));
  const fld=WS.el.field;fld.addEventListener('focus',()=>{WS.kb=1;WS.el.fst.textContent=wt('kbOn');WS.el.fst.classList.add('on')});
  fld.addEventListener('blur',()=>{WS.kb=0;WS.keys.clear();WS.el.fst.textContent=wt('clickField');WS.el.fst.classList.remove('on')});
  fld.addEventListener('pointerdown',()=>fld.focus());
  padBind(WS.el.pad,WS.ui);staticField();if(!WS.pieces.length)resetWS(false);changed(true);piecesRender();chalPaint();
}
/* --- plate editing --- */
const snap=v=>Math.round(v*2)/2;
function platePt(e){const r=WS.el.plate.getBoundingClientRect();return[(e.clientX-r.left)/r.width*20.4-1.2,(e.clientY-r.top)/r.height*21.4-2.2]}
const onPlate=p=>p[0]>-1&&p[0]<19&&p[1]>-1&&p[1]<19;
function clampPart(p){const[w,h]=pdim(p);p.x=Math.max(w/2,Math.min(18-w/2,p.x));p.y=Math.max(h/2,Math.min(18-h/2,p.y));return p}
function arm(t){WS.armed=t;WS.sel=-1;for(const b of document.querySelectorAll('.pp'))b.classList.toggle('on',b.dataset.t===t);WS.el.armed.textContent=t?`${wt('armed')} ${PARTS[t][L]}`:'';plateRender()}
function pushH(){WS.hist.push(JSON.stringify(WS.parts));if(WS.hist.length>60)WS.hist.shift()}
function undo(){if(!WS.hist.length)return;WS.parts=JSON.parse(WS.hist.pop());WS.sel=-1;changed()}
function changed(init){WS.an=analyze();saveRobot();plateRender();infoRender();refreshRobot();if(!init)resetPose()}
function place(t,pt){pushH();const id=Math.max(0,...WS.parts.map(p=>p.id))+1,p=clampPart({id,t,x:snap(pt[0]),y:snap(pt[1]),r:0});WS.parts.push(p);WS.sel=WS.parts.length-1;changed();if(WS.parts.length>=12&&WS.an.ok)award('builder')}
function rotSel(){const p=WS.parts[WS.sel];if(!p)return;pushH();p.r=(p.r+90)%360;clampPart(p);changed()}
function delSel(){if(WS.sel<0)return;pushH();WS.parts.splice(WS.sel,1);WS.sel=-1;changed()}
function dupSel(){const p=WS.parts[WS.sel];if(!p)return;pushH();const q={...p,id:Math.max(...WS.parts.map(x=>x.id))+1,x:p.x+1,y:p.y+1};clampPart(q);WS.parts.push(q);WS.sel=WS.parts.length-1;changed()}
function plateBind(){const pl=WS.el.plate;
  pl.addEventListener('pointermove',e=>{if(WS.armed&&!WS.drag){WS.ghost=platePt(e);plateRender()}});
  pl.addEventListener('pointerleave',()=>{if(!WS.drag){WS.ghost=null;plateRender()}});
  pl.addEventListener('pointerdown',e=>{const pt=platePt(e);pl.focus({preventScroll:true});
    if(WS.armed){place(WS.armed,pt);if(!e.shiftKey)arm(null);return}
    const g=e.target.closest('[data-i]');if(g){e.preventDefault();WS.sel=+g.dataset.i;const p=WS.parts[WS.sel];WS.drag={type:'move',dx:p.x-pt[0],dy:p.y-pt[1],moved:false,start:JSON.stringify(WS.parts)};plateRender();infoRender()}
    else{WS.sel=-1;plateRender();infoRender()}});
  if(WS.docBound)return;WS.docBound=1;
  document.addEventListener('keydown',e=>{if(cur()!=='building'||WS.kb||!WS.el?.plate||/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName||''))return;
    if((e.key==='r'||e.key==='R')&&WS.sel>=0&&!e.ctrlKey&&!e.metaKey){e.preventDefault();rotSel()}
    else if((e.key==='Delete'||e.key==='Backspace')&&WS.sel>=0){e.preventDefault();delSel()}
    else if(e.key==='Escape'&&(WS.armed||WS.sel>=0)){arm(null);WS.sel=-1;plateRender()}
    else if((e.ctrlKey||e.metaKey)&&(e.key==='z'||e.key==='Z')&&WS.hist.length){e.preventDefault();undo()}});
  document.addEventListener('pointermove',e=>{const d=WS.drag;if(!d||!WS.el?.plate)return;const pt=platePt(e);d.moved=true;
    if(d.type==='new'){WS.ghost=onPlate(pt)?pt:null;plateRender()}
    if(d.type==='move'){const p=WS.parts[WS.sel];if(!p)return;p.x=snap(pt[0]+d.dx);p.y=snap(pt[1]+d.dy);d.off=!onPlate(pt);if(!d.off)clampPart(p);plateRender()}});
  document.addEventListener('pointerup',e=>{const d=WS.drag;if(!d)return;WS.drag=null;if(!WS.el?.plate)return;const pt=platePt(e);
    if(d.type==='new'){if(d.moved&&onPlate(pt)){place(WS.armed,pt);arm(null)}WS.ghost=null;plateRender()}
    if(d.type==='move'&&d.moved){WS.hist.push(d.start);if(d.off){WS.parts.splice(WS.sel,1);WS.sel=-1}changed()}});
}
function plateRender(){const pl=WS.el?.plate;if(!pl)return;let s=`<rect x="0" y="0" width="18" height="18" rx=".4" fill="#0a0f17" stroke="#33425a" stroke-width=".08"/>`;
  for(let i=1;i<18;i++)s+=`<line x1="${i}" y1="0" x2="${i}" y2="18" stroke="${i%6?'#141c29':'#22304a'}" stroke-width="${i%6?.04:.07}"/><line x1="0" y1="${i}" x2="18" y2="${i}" stroke="${i%6?'#141c29':'#22304a'}" stroke-width="${i%6?.04:.07}"/>`;
  s+=`<path d="M8 -1.1h2l-1 -.8z" fill="#2a7bff"/><text x="9" y="-1.35" text-anchor="middle" font-size=".7" font-weight="800" fill="#6fa4ff" font-family="Exo 2,sans-serif">${wt('front')}</text>`;
  const st={claw:1,lift:0,arm:0,intakeOn:0,dist:0};
  WS.parts.forEach((p,i)=>{const[w,h]=pdim(p);s+=`<g data-i="${i}" class="pt${i===WS.sel?' sel':''}">${partAt(p,st)}${i===WS.sel?`<rect x="${f2(p.x-w/2-.15)}" y="${f2(p.y-h/2-.15)}" width="${f2(w+.3)}" height="${f2(h+.3)}" rx=".3" fill="none" stroke="#a9cbff" stroke-width=".1" stroke-dasharray=".35 .2"/>`:''}</g>`});
  if(WS.ghost&&WS.armed){const g=clampPart({t:WS.armed,x:snap(WS.ghost[0]),y:snap(WS.ghost[1]),r:0});s+=`<g opacity=".55" pointer-events="none">${partAt(g,st)}</g>`}
  if(WS.parts.length){const b=WS.an.box;s+=`<rect x="${f2(b[0])}" y="${f2(b[1])}" width="${f2(b[2]-b[0])}" height="${f2(b[3]-b[1])}" fill="none" stroke="#2a7bff" stroke-width=".05" stroke-dasharray=".3 .3" pointer-events="none"/>`}
  pl.innerHTML=s;
  const p=WS.parts[WS.sel];WS.el.sel.hidden=!p;if(p)document.getElementById('wsSelN').textContent=PARTS[p.t][L]}
function infoRender(){const a=WS.an,y=wt('yes'),n=wt('no');
  WS.el.info.innerHTML=`<h4>${wt('checks')}</h4><ul class="ck">${a.checks.map(([k,v])=>`<li class="${v?'ok':'no'}">${wt(k)}</li>`).join('')}</ul>
   <h4>${wt('caps')}</h4><div class="caps">${['strafe','claw','lift','intake','arm','cam'].map(k=>`<span class="${a.caps[k]?'on':''}">${wt(k)}</span>`).join('')}</div>
   <dl><div><dt>${wt('speed')}</dt><dd>${a.ok?a.speed.toFixed(0)+' in/s':'—'}</dd></div><div><dt>${wt('weight')}</dt><dd>${a.kg.toFixed(1)} kg</dd></div><div><dt>${wt('size')}</dt><dd>${WS.parts.length?a.w.toFixed(1)+' × '+a.l.toFixed(1)+' in':'—'}</dd></div><div><dt>${wt('count')}</dt><dd>${WS.parts.length}</dd></div></dl>`}
/* --- field --- */
function staticField(){let s='<rect x="-4" y="-4" width="152" height="152" rx="8" fill="#0a0f17" stroke="#33425a" stroke-width="2"/>';
  for(let i=0;i<6;i++)for(let j=0;j<6;j++)s+=`<rect x="${i*24+.6}" y="${j*24+.6}" width="22.8" height="22.8" rx="2" fill="${(i+j)%2?'#121a27':'#0f1622'}"/>`;
  const G=GOALW;s+=`<rect x="${G[0]}" y="${G[1]}" width="${G[2]}" height="${G[3]}" rx="3" fill="rgba(42,123,255,.12)" stroke="#2a7bff" stroke-width="1.4"/><text x="${G[0]+G[2]/2}" y="${G[1]+G[3]/2+2}" text-anchor="middle" font-size="5" fill="#6fa4ff" font-family="Exo 2,sans-serif" font-weight="800">GOAL</text>`;
  WS.el.st.innerHTML=s}
function resetPose(){WS.pose={x:24,y:118,h:0};WS.vel=[0,0];WS.held=-1;WS.lift=0;WS.arm=0;WS.claw=1;WS.intakeOn=0}
function resetWS(full){resetPose();if(full!==false||!WS.pieces.length){WS.pieces=PIECES0.map(p=>({x:p[0],y:p[1],a:1}));WS.score=0;WS.match=null}if(WS.el)piecesRender()}
const PARKZ=[110,58,28,28],LIM={free:120000,clock:60000,park:30000,five:90000},LOWER={park:1,five:1};
function startMatch(){resetWS(true);const now=performance.now();WS.match={ch:WS.ch,start:now,end:now+LIM[WS.ch],over:false};WS.rec=[];WS.lastRec=0;
  WS.ghost=lbGet().ghost?.[WS.ch]||null;buddyReact('wave',1000,xt('go'));vib(12);if(WS.el)bgPulseEl(WS.el.field,true)}
function lbGet(){try{const o=JSON.parse(localStorage.getItem('br-lb')||'{}');return o&&typeof o==='object'?o:{}}catch(e){return{}}}
function lbSave(o){try{localStorage.setItem('br-lb',JSON.stringify(o))}catch(e){}}
function finish(ok,val){const m=WS.match;m.over=true;m.result=ok;
  if(!ok){WS.pops.push({x:72,y:72,t:0,txt:wt('fail'),big:1});buddyReact('shrug',1800,xt('oops'));sBuzz();vib([30,40,30]);lbPaint();return}
  const o=lbGet(),list=(o[m.ch]=Array.isArray(o[m.ch])?o[m.ch]:[]),low=!!LOWER[m.ch];list.push({v:val,n:(WS.cfg.name||'Robot').slice(0,24),d:Date.now()});list.sort((a,b)=>low?a.v-b.v:b.v-a.v);
  const best=list[0].v===val;if(m.ch==='park'&&val<6000)award('park6');o[m.ch]=list.slice(0,5);if(best){o.ghost=o.ghost||{};o.ghost[m.ch]=WS.rec.slice(0,1500)}lbSave(o);
  WS.pops.push({x:72,y:72,t:0,txt:best?wt('best'):wt('done2'),big:1});buddyReact('cheer',2200,best?wt('best'):xt('nice'));sChime();vib([20,40,30]);if(WS.el)bgPulseEl(WS.el.field,true);lbPaint()}
const fmtV=(ch,v)=>LOWER[ch]?(v/1000).toFixed(2)+' '+wt('s'):v+' '+wt('pts');
function lbPaint(){const ol=document.getElementById('wsLB');if(!ol)return;const list=lbGet()[WS.ch]||[];
  ol.innerHTML=list.length?list.map((r,i)=>`<li${i===0?' class="top"':''}><b>${fmtV(WS.ch,r.v)}</b><span>${esc2(r.n)}</span><time>${new Date(r.d).toLocaleDateString(L)}</time></li>`).join(''):`<li class="none">${wt('lbNone')}</li>`}
function chalPaint(){const g=document.getElementById('wsGoal');if(g)g.textContent=wt({free:'goalFree',park:'goalPark',five:'goalFive',clock:'goalClock'}[WS.ch]);
  const pk=document.getElementById('wsPark');if(pk)pk.innerHTML=WS.ch==='park'?`<rect x="${PARKZ[0]}" y="${PARKZ[1]}" width="${PARKZ[2]}" height="${PARKZ[3]}" rx="3" fill="rgba(42,123,255,.08)" stroke="#6fa4ff" stroke-width="1.2" stroke-dasharray="3 2.5"/><text x="${PARKZ[0]+PARKZ[2]/2}" y="${PARKZ[1]+PARKZ[3]/2+2}" text-anchor="middle" font-size="5" fill="#6fa4ff" font-family="Exo 2,sans-serif" font-weight="800">PARK</text>`:'';
  const t=document.getElementById('wsTime');if(t)t.textContent=fmtClock(LOWER[WS.ch]?0:LIM[WS.ch]);lbPaint()}
const fmtClock=ms=>`${Math.floor(ms/60000)}:${String(Math.floor(ms/1000)%60).padStart(2,'0')}`;
const isCad=()=>WS.cfg.src==='cad'&&WS.cad?.url;
function robotInfo(){if(isCad())return{w:WS.cad.w,l:WS.cad.l,ok:true,speed:34,caps:{strafe:true,claw:true,lift:true,intake:false,arm:false},xd:false};const a=WS.an;return{w:Math.max(a.w,2),l:Math.max(a.l,2),ok:a.ok,speed:a.speed,caps:a.caps,xd:a.xd}}
function refreshRobot(){WS.robotStatic=null;if(WS.el?.nr){WS.el.nr.hidden=robotInfo().ok}}
function robotSVG(){const st={claw:WS.claw,lift:WS.lift,arm:WS.arm,intakeOn:WS.intakeOn,dist:WS.dist},ri=robotInfo();let s='';
  if(isCad()){const hw=ri.w/2,hl=ri.l/2;s+=`<image href="${WS.cad.url}" x="${-hw}" y="${-hl}" width="${ri.w}" height="${ri.l}" preserveAspectRatio="none"/>`;
    const a=WS.claw*26,y0=-hl;s+=`<rect x="-2.9" y="${y0-4.6}" width="1" height="4" rx=".5" fill="#dfe5ee" transform="rotate(${-a} -2.4 ${y0-.6})"/><rect x="1.9" y="${y0-4.6}" width="1" height="4" rx=".5" fill="#dfe5ee" transform="rotate(${a} 2.4 ${y0-.6})"/>`}
  else{const b=WS.an.box,cx=(b[0]+b[2])/2,cy=(b[1]+b[3])/2;for(const p of WS.parts)s+=partAt(p,st,-cx,-cy)}
  s+=`<rect x="${-ri.w/2+1}" y="${-ri.l/2-.7}" width="${ri.w-2}" height=".8" rx=".4" fill="#6fb0ff" opacity=".9"/>`;
  if(WS.held>=0){const cp=clawLocal();s+=`<rect x="${f2(cp[0]-1.8)}" y="${f2(cp[1]-1.8)}" width="3.6" height="3.6" rx=".8" fill="#f2f5f9" stroke="#2a7bff" stroke-width=".4"/>`}
  return s}
function clawLocal(){const ri=robotInfo();if(!isCad()){const b=WS.an.box,cx=(b[0]+b[2])/2,cy=(b[1]+b[3])/2,g=WS.parts.find(p=>p.t==='claw')||WS.parts.find(p=>p.t==='intake');if(g){const[w,h]=pdim(g);return[g.x-cx,g.y-h/2-cy-(g.t==='claw'?.6:.8)]}}return[0,-ri.l/2-2]}
function clawPoint(){const cl=clawLocal(),h=WS.pose.h*Math.PI/180,c=Math.cos(h),s=Math.sin(h);return[WS.pose.x+cl[0]*c-cl[1]*s,WS.pose.y+cl[0]*s+cl[1]*c]}
function piecesRender(){if(!WS.el)return;WS.el.pcs.innerHTML=WS.pieces.map((p,i)=>p.a&&i!==WS.held?`<rect x="${(p.x-2).toFixed(2)}" y="${(p.y-2).toFixed(2)}" width="4" height="4" rx=".9" fill="#f2f5f9" stroke="#2a7bff" stroke-width=".4"/>`:'').join('');WS.el.score.textContent=WS.score}
function parseSTL(buf){const dv=new DataView(buf);if(buf.byteLength>=84){const n=dv.getUint32(80,true);if(84+n*50===buf.byteLength){const t=new Float32Array(n*9);for(let i=0;i<n;i++){const o=84+i*50+12;for(let k=0;k<9;k++)t[i*9+k]=dv.getFloat32(o+k*4,true)}return t}}
  const txt=new TextDecoder().decode(buf),re=/vertex\s+(\S+)\s+(\S+)\s+(\S+)/g,v=[];let m;while((m=re.exec(txt)))v.push(+m[1],+m[2],+m[3]);if(v.length<9)throw 0;return new Float32Array(v.slice(0,v.length-v.length%9))}
function parseOBJ(buf){const txt=new TextDecoder().decode(buf),V=[],T=[];for(const ln of txt.split('\n')){const p=ln.trim().split(/\s+/);
  if(p[0]==='v')V.push([+p[1],+p[2],+p[3]]);else if(p[0]==='f'){const ix=p.slice(1).map(s=>{const i=parseInt(s,10);return i<0?V.length+i:i-1});for(let k=1;k<ix.length-1;k++)for(const j of[ix[0],ix[k],ix[k+1]]){const q=V[j];if(!q)throw 0;T.push(q[0],q[1],q[2])}}}
  if(T.length<9)throw 0;return new Float32Array(T)}
function loadCad(file){const st=document.getElementById('wsCadSt');st.textContent=wt('reading');
  if(file.size>80e6){st.textContent=wt('bad');return}
  file.arrayBuffer().then(buf=>{let t;try{t=/\.obj$/i.test(file.name)?parseOBJ(buf):parseSTL(buf)}catch(e){st.textContent=wt('bad');return}
    WS.cad={tris:t,name:file.name};buildCad()}).catch(()=>{st.textContent=wt('bad')})}
function buildCad(){const t=WS.cad.tris,c=WS.cfg,n=t.length/9,up=c.up==='y'?1:2,ua=0,va=c.up==='y'?2:1,sgn=c.up==='y'?1:-1;
  let mnu=1e30,mxu=-1e30,mnv=1e30,mxv=-1e30,mnh=1e30,mxh=-1e30;
  for(let i=0;i<t.length;i+=3){const u=t[i+ua],v=t[i+va]*sgn,h=t[i+up];if(u<mnu)mnu=u;if(u>mxu)mxu=u;if(v<mnv)mnv=v;if(v>mxv)mxv=v;if(h<mnh)mnh=h;if(h>mxh)mxh=h}
  const rot=c.rot%180!==0,du=mxu-mnu||1,dv=mxv-mnv||1,big=Math.max(du,dv),unit=big>60?25.4:big<1.5?1/39.37:1;
  let W=du/unit,Lh=dv/unit;if(rot)[W,Lh]=[Lh,W];
  const S=512/Math.max(W,Lh),cw=Math.max(8,Math.round(W*S)),ch=Math.max(8,Math.round(Lh*S)),cv=document.createElement('canvas');cv.width=cw;cv.height=ch;const g=cv.getContext('2d');
  const idx=new Uint32Array(n),key=new Float32Array(n);for(let i=0;i<n;i++){idx[i]=i;key[i]=t[i*9+up]+t[i*9+3+up]+t[i*9+6+up]}
  idx.sort((a,b)=>key[a]-key[b]);const base=COLORS[c.color][0],br=parseInt(base.slice(1,3),16),bg=parseInt(base.slice(3,5),16),bb=parseInt(base.slice(5,7),16);
  const P=(i,k)=>{let u=(t[i*9+k*3+ua]-mnu)/unit,v=(t[i*9+k*3+va]*sgn-mnv)/unit;for(let r=0;r<c.rot;r+=90){const nu=(dv/unit)-v,nv=u;u=nu;v=nv}return[u*S,v*S]};
  for(let q=0;q<n;q++){const i=idx[q],o=i*9,ax=t[o+3]-t[o],ay=t[o+4]-t[o+1],az=t[o+5]-t[o+2],bx=t[o+6]-t[o],by=t[o+7]-t[o+1],bz=t[o+8]-t[o+2];
    const nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx,ln=Math.hypot(nx,ny,nz)||1,upn=Math.abs([nx,ny,nz][up])/ln,hh=(key[i]/3-mnh)/((mxh-mnh)||1);
    const k=.28+.5*upn+.3*hh;g.fillStyle=`rgb(${Math.min(255,br*k+40*hh)|0},${Math.min(255,bg*k+40*hh)|0},${Math.min(255,bb*k+50*hh)|0})`;g.strokeStyle=g.fillStyle;g.lineWidth=.6;
    const a=P(i,0),b=P(i,1),d=P(i,2);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(d[0],d[1]);g.closePath();g.fill();g.stroke()}
  WS.cad.url=cv.toDataURL('image/png');WS.cad.w=Math.min(24,W);WS.cad.l=Math.min(24,Lh);
  WS.cad.info=`${WS.cad.name.replace(/[<>&]/g,'')} · ${n.toLocaleString()} ${wt('tris')} · ${W.toFixed(1)} × ${Lh.toFixed(1)} in · ${Math.max(W,Lh)>18.05?wt('over'):wt('ok')}`;
  const st=document.getElementById('wsCadSt');if(st){st.textContent=WS.cad.info;st.classList.toggle('warn',Math.max(W,Lh)>18.05)}
  WS.cfg.src='cad';const im=document.getElementById('wsCadImg');if(im){im.src=WS.cad.url;im.hidden=false}refreshRobot();resetPose()}

/* --- input --- */
const KEYMAP={KeyW:['ly',-1],KeyS:['ly',1],KeyA:['lx',-1],KeyD:['lx',1],KeyQ:['rx',-1],ArrowLeft:['rx',-1],ArrowRight:['rx',1],KeyE:['rx',1],ArrowUp:['du'],ArrowDown:['dd'],Space:['a'],KeyF:['b'],KeyX:['x'],KeyT:['y'],ShiftLeft:['rt'],ShiftRight:['rt'],KeyC:['lt'],Comma:['lb'],Period:['rb'],KeyR:['back'],Enter:['start']};
addEventListener('keydown',e=>{if(!WS.kb||!KEYMAP[e.code]||e.ctrlKey||e.metaKey||e.altKey)return;e.preventDefault();WS.keys.add(e.code)});
addEventListener('keyup',e=>{WS.keys.delete(e.code)});
function readPad(){const s=newPad(),u=WS.ui;
  s.lx=u.lx;s.ly=u.ly;s.rx=u.rx;s.ry=u.ry;s.lt=u.lt;s.rt=u.rt;for(const k of PADB)s.b[k]=u.b[k];
  for(const code of WS.keys){const m=KEYMAP[code];if(m.length===2){s[m[0]]=Math.max(-1,Math.min(1,s[m[0]]+m[1]))}else if(m[0]==='lt'||m[0]==='rt')s[m[0]]=1;else s.b[m[0]]=1}
  let gps=[];try{gps=navigator.getGamepads?[...navigator.getGamepads()].filter(Boolean):[];WS.gpBlocked=false}catch(e){WS.gpBlocked=true}
  const g=gps.find(x=>x.connected);WS.gp=g?g.id:'';
  if(g){const dz=v=>Math.abs(v)<.08?0:v,ax=g.axes||[],bt=g.buttons||[],B=i=>bt[i]&&(bt[i].pressed||bt[i].value>.5)?1:0;
    const take=(k,v)=>{if(Math.abs(v)>Math.abs(s[k]))s[k]=v};take('lx',dz(ax[0]||0));take('ly',dz(ax[1]||0));take('rx',dz(ax[2]||0));take('ry',dz(ax[3]||0));
    s.lt=Math.max(s.lt,bt[6]?bt[6].value:0);s.rt=Math.max(s.rt,bt[7]?bt[7].value:0);
    [['a',0],['b',1],['x',2],['y',3],['lb',4],['rb',5],['back',8],['start',9],['ls',10],['rs',11],['du',12],['dd',13],['dl',14],['dr',15],['guide',16]].forEach(([k,i])=>{if(B(i))s.b[k]=1})}
  return s}
/* --- simulation --- */
function wsTick(now,dt){
  if(!WS.el||!document.getElementById('wsField'))return;
  const s=readPad(),pv=WS.prev,ri=robotInfo(),cp=ri.caps,edge=k=>s.b[k]&&!pv.b[k];dt=Math.min(.05,dt/1000);WS.pad=s;
  const play=(!WS.match||!WS.match.over)&&ri.ok;const p0=WS.pose;
  if(edge('a')&&play){if(cp.claw){if(WS.held>=0)drop();else{WS.claw=0;tryGrab(true)}}else if(WS.held>=0)drop()}
  if(edge('b')&&cp.intake){WS.intakeOn=WS.intakeOn?0:1}
  if(edge('x'))WS.slow=WS.slow?0:1;
  if(edge('y')&&cp.strafe)WS.fc=WS.fc?0:1;
  if(edge('back'))resetWS(false);
  if(edge('start'))startMatch();if(edge('a')||edge('b')||edge('x')||edge('y'))vib(8);
  if(WS.held<0)WS.claw+=(1-WS.claw)*Math.min(1,dt*6);
  if(cp.lift){if(s.b.du)WS.lift=Math.min(1,WS.lift+dt*1.2);if(s.b.dd)WS.lift=Math.max(0,WS.lift-dt*1.2)}
  if(cp.arm){if(s.b.lb)WS.arm=Math.max(-70,WS.arm-dt*120);if(s.b.rb)WS.arm=Math.min(70,WS.arm+dt*120)}
  const f=-s.ly,str=cp.strafe?s.lx:0,turn=s.rx;let mult=WS.slow?.4:1;mult*=1+.5*s.rt;mult*=1-.6*s.lt;if(!play)mult=0;
  const V=ri.speed*mult,TR=(ri.xd?230:190)*(ri.speed/34)*(WS.slow?.5:1)*(1-.5*s.lt)*(play?1:0),h=WS.pose.h*Math.PI/180;
  const fw=[Math.sin(h),-Math.cos(h)],rt=[Math.cos(h),Math.sin(h)],k=ri.xd?1.05:.85;
  const tv=WS.fc&&cp.strafe?[str*V*k,-f*V]:[fw[0]*f*V+rt[0]*str*V*k,fw[1]*f*V+rt[1]*str*V*k];
  const a=Math.min(1,dt*7);WS.vel[0]+=(tv[0]-WS.vel[0])*a;WS.vel[1]+=(tv[1]-WS.vel[1])*a;
  const p=WS.pose,r=Math.max(ri.w,ri.l)/2*.92;p.x=Math.max(r,Math.min(144-r,p.x+WS.vel[0]*dt));p.y=Math.max(r,Math.min(144-r,p.y+WS.vel[1]*dt));p.h+=turn*TR*dt;
  WS.dist+=Math.hypot(WS.vel[0],WS.vel[1])*dt+(WS.intakeOn?dt*6:0);
  if(WS.intakeOn&&WS.held<0)tryGrab(false);
  const M=WS.match;
  if(M&&!M.over){const el=now-M.start,left=Math.max(0,M.end-now),spd=Math.hypot(WS.vel[0],WS.vel[1]);
    WS.el.time.textContent=LOWER[M.ch]?(el/1000).toFixed(1)+' '+wt('s'):fmtClock(left);
    if(now-WS.lastRec>=100){WS.lastRec=now;WS.rec.push([+p.x.toFixed(1),+p.y.toFixed(1),Math.round(p.h)])}
    if(M.ch==='park'){const Z=PARKZ,r2=Math.max(ri.w,ri.l)/2*.7;if(p.x-r2>Z[0]&&p.x+r2<Z[0]+Z[2]&&p.y-r2>Z[1]&&p.y+r2<Z[1]+Z[3]&&spd<4)finish(true,Math.round(el))}
    if(M.ch==='five'&&WS.score>=5)finish(true,Math.round(el));
    if(!M.over&&left<=0){if(M.ch==='free'||M.ch==='clock')finish(true,WS.score);else finish(false)}}
  // ghost of the best run
  const gh=WS.el.field.querySelector('#wsGhost');if(gh){if(M&&!M.over&&WS.ghost&&WS.ghost.length){const i=Math.min(WS.ghost.length-1,Math.floor((now-M.start)/100)),q=WS.ghost[i];
    gh.innerHTML=`<g transform="translate(${q[0]} ${q[1]}) rotate(${q[2]})" opacity=".45"><rect x="${-ri.w/2}" y="${-ri.l/2}" width="${ri.w}" height="${ri.l}" rx="2" fill="rgba(124,182,255,.15)" stroke="#9fc8ff" stroke-width=".7" stroke-dasharray="2 1.4"/><rect x="${-ri.w/2+1}" y="${-ri.l/2-.7}" width="${ri.w-2}" height=".8" fill="#9fc8ff"/></g>`}else gh.innerHTML=''}
  // grid glow under the robot, engine whir
  const sp2=Math.hypot(WS.vel[0],WS.vel[1]);let spt=null;try{spt=new DOMPoint(p.x,p.y).matrixTransform(WS.el.field.getScreenCTM())}catch(e){}
  sWhir(Math.min(1,sp2/40),spt?spt.x/innerWidth*2-1:0);
  if(spt&&sp2>6&&now-WS.lastGlow>90){WS.lastGlow=now;bgGlow(spt.x,spt.y,.9)}
  WS.el.rob.setAttribute('transform',`translate(${p.x.toFixed(2)} ${p.y.toFixed(2)}) rotate(${p.h.toFixed(2)})`);WS.el.rob.innerHTML=robotSVG();
  WS.pops=WS.pops.filter(q=>(q.t+=dt/(q.big?3:1.2))<1);
  WS.el.pops.innerHTML=WS.pops.map(q=>`<text x="${q.x}" y="${(q.y-q.t*10).toFixed(1)}" text-anchor="middle" font-size="${q.big?9:7}" font-weight="900" font-style="italic" font-family="Exo 2,sans-serif" fill="#eef2f7" stroke="#06080c" stroke-width="${q.big?1.6:1.2}" paint-order="stroke" opacity="${(1-q.t*q.t).toFixed(2)}">${q.txt}</text>`).join('');
  padRender(WS.el.pad,s);
  WS.el.gp.textContent=WS.gpBlocked?wt('gpBlocked'):WS.gp?`${wt('gpOn')} ${WS.gp.slice(0,60)}`:wt('gpNone');WS.el.gp.classList.toggle('on',!!WS.gp);
  telemetry(s);WS.prev=JSON.parse(JSON.stringify(s));
}
function tryGrab(manual){const cp=clawPoint();let best=-1,bd=manual?6:5;WS.pieces.forEach((q,i)=>{if(!q.a)return;const d=Math.hypot(q.x-cp[0],q.y-cp[1]);if(d<bd){bd=d;best=i}});
  if(best>=0){WS.held=best;WS.claw=0;piecesRender();vib(15);tone(620,.08,'triangle',.06,880)}}
function drop(){const q=WS.pieces[WS.held],cp=clawPoint(),G=GOALW;q.x=cp[0];q.y=cp[1];WS.held=-1;WS.claw=1;
  if(q.x>G[0]-1&&q.x<G[0]+G[2]+1&&q.y>G[1]-1&&q.y<G[1]+G[3]+1){const pts=robotInfo().caps.lift&&WS.lift>.6?3:1;if(!WS.match||!WS.match.over)WS.score+=pts;q.a=0;WS.pops.push({x:G[0]+G[2]/2,y:G[1]+G[3]+8,t:0,txt:'+'+pts});sChime();vib([20,40,30]);buddyReact('cheer',1300,xt('score'));PRG.blocks++;prgSave();award('score');if(PRG.blocks>=10)award('ten');try{const m=WS.el.field.getScreenCTM(),pt=new DOMPoint(G[0]+G[2]/2,G[1]+G[3]/2).matrixTransform(m);bgPulse(pt.x,pt.y)}catch(e){}
    const sp=PIECES0[Math.floor(Math.random()*PIECES0.length)];setTimeout(()=>{q.x=sp[0];q.y=sp[1];q.a=1;piecesRender()},1200)}
  piecesRender()}
function telemetry(s){const p=WS.pose,f=v=>(v>=0?' ':'')+v.toFixed(2),bar=v=>`<i style="--v:${(Math.abs(v)*50).toFixed(1)}%;--o:${v<0?50-Math.abs(v)*50:50}%"></i>`;
  const ax=[['left_stick_x',s.lx],['left_stick_y',s.ly],['right_stick_x',s.rx],['right_stick_y',s.ry]].map(([k,v])=>`<div class="ax"><span>${k}</span><code>${f(v)}</code>${bar(v)}</div>`).join('')
   +[['left_trigger',s.lt],['right_trigger',s.rt]].map(([k,v])=>`<div class="ax"><span>${k}</span><code>${f(v)}</code><i class="tr" style="--v:${(v*100).toFixed(1)}%"></i></div>`).join('');
  const bn=[['a','a'],['b','b'],['x','x'],['y','y'],['left_bumper','lb'],['right_bumper','rb'],['dpad_up','du'],['dpad_down','dd'],['dpad_left','dl'],['dpad_right','dr'],['back','back'],['start','start'],['guide','guide'],['left_stick_button','ls'],['right_stick_button','rs']].map(([n,k])=>`<b class="${s.b[k]?'on':''}">${n}</b>`).join('');
  const sp=Math.hypot(WS.vel[0],WS.vel[1]);
  WS.el.tele.innerHTML=`${ax}<div class="bt">${bn}</div><div class="rs"><span>x <code>${p.x.toFixed(1)}</code></span><span>y <code>${p.y.toFixed(1)}</code></span><span>heading <code>${(((p.h%360)+360)%360).toFixed(0)}°</code></span><span>speed <code>${sp.toFixed(0)} in/s</code></span><span>${WS.fc?wt('fc'):wt('rc')}</span>${WS.slow?`<span>${wt('slow')}</span>`:''}${WS.held>=0?`<span>${wt('held')}</span>`:''}</div>`}
