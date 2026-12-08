/* ---------- code lab: editable code, typing intro, tooltips, interpreter + mini field ---------- */
const SAMPLE={
auto:{file:'BlueAuto.java',lines:[
 ['@Autonomous(name = "Blue Auto")'],['public class BlueAuto extends LinearOpMode {'],['  @Override'],['  public void runOpMode() {'],
 ['    Robot robot = new Robot(hardwareMap);'],['    waitForStart();'],[''],
 ['    robot.driveForward(30);',['drive up to the block','avancer jusqu’au bloc']],
 ['    robot.claw.close();',['grab it','l’attraper']],
 ['    robot.driveForward(18);'],
 ['    robot.turnTo(90);',['face the goal','se tourner vers le but']],
 ['    robot.driveForward(24);'],
 ['    robot.lift.raise();'],
 ['    robot.claw.open();',['drop it in the goal','le lâcher dans le but']],
 ['    robot.lift.lower();'],
 ['    robot.driveBackward(24);'],
 ['    robot.strafeLeft(36);',['park','se garer']],
 ['  }'],['}']]},
tele:{file:'DriverControl.java',lines:[
 ['@TeleOp(name = "Driver Control")'],['public class DriverControl extends LinearOpMode {'],['  @Override'],['  public void runOpMode() {'],
 ['    Robot robot = new Robot(hardwareMap);'],['    waitForStart();'],
 ['    while (opModeIsActive()) {'],
 ['      double y  = -gamepad1.left_stick_y;',['forward / back','avant / arrière']],
 ['      double x  =  gamepad1.left_stick_x;',['sideways','de côté']],
 ['      double rx =  gamepad1.right_stick_x;',['turn','rotation']],
 ['      robot.drive.mecanum(y, x, rx);',['mix all three','combine les trois']],
 ['      if (gamepad1.a) robot.claw.toggle();'],
 ['      if (gamepad1.dpad_up) robot.lift.raise();'],
 ['      telemetry.update();'],['    }'],['  }'],['}']]},
vision:{file:'TagAlign.java',lines:[
 ['@Autonomous(name = "Tag Align")'],['public class TagAlign extends LinearOpMode {'],['  @Override'],['  public void runOpMode() {'],
 ['    Robot robot = new Robot(hardwareMap);'],
 ['    AprilTagProcessor tags = AprilTagProcessor.easyCreateWithDefaults();'],
 ['    VisionPortal.easyCreateWithDefaults(robot.webcam, tags);'],
 ['    waitForStart();'],[''],
 ['    AprilTagDetection tag = robot.findTag(tags);',['look for a tag','chercher un tag']],
 ['    robot.turnBy(tag.ftcPose.bearing);',['point at it','pointer vers lui']],
 ['    robot.driveForward(tag.ftcPose.range - 12);',['stop 12 in. away','s’arrêter à 12 pouces']],
 ['  }'],['}']]}};
const FIELD={auto:{start:[36,132,0],piece:[36,88],goal:[68,78,12,12],park:[24,36,24,24],parkB:[96,96,24,24],claw:1},tele:{start:[72,96,0],claw:0},vision:{start:[44,118,0],tag:[100,4],claw:0}};
const TIPS=[
 [/@Autonomous/,'Tells the Driver Station this is an autonomous program, and the name shown in its menu.','Indique à la Driver Station que c’est un programme autonome, avec le nom affiché dans le menu.'],
 [/@TeleOp/,'Marks the program drivers use during the driver-controlled period.','Indique le programme utilisé par les pilotes pendant la phase pilotée.'],
 [/extends LinearOpMode/,'A LinearOpMode runs top to bottom, one instruction after the other.','Un LinearOpMode s’exécute de haut en bas, une instruction après l’autre.'],
 [/runOpMode/,'Everything the robot does in this program happens inside this method.','Tout ce que fait le robot dans ce programme se passe dans cette méthode.'],
 [/new Robot\(/,'Connects to the motors, servos and sensors declared in the robot configuration.','Se connecte aux moteurs, servos et capteurs déclarés dans la configuration du robot.'],
 [/waitForStart/,'Waits for the referee to start the match.','Attend que l’arbitre lance le match.'],
 [/driveForward|driveBackward/,'Drives a distance in inches (one field tile is 24 in.) using the wheel encoders.','Avance ou recule d’une distance en pouces (une case fait 24 pouces) grâce aux encodeurs.'],
 [/turnTo/,'Turns until the IMU reads this angle. 0 faces up the field, 90 faces right.','Tourne jusqu’à ce que l’IMU indique cet angle. 0 regarde vers le haut, 90 vers la droite.'],
 [/turnBy/,'Turns by this many degrees from where the robot is facing now.','Tourne de ce nombre de degrés à partir de la direction actuelle.'],
 [/strafeLeft|strafeRight/,'Mecanum wheels let the robot slide sideways without turning.','Les roues mecanum permettent au robot de glisser de côté sans tourner.'],
 [/lift\.(raise|lower)/,'Runs the lift motor to a preset encoder position.','Déplace l’ascenseur jusqu’à une position d’encodeur enregistrée.'],
 [/claw\.close/,'Closes the claw servo. If a block is right in front of the claw, the robot grabs it.','Ferme la pince. Si un bloc est juste devant, le robot l’attrape.'],
 [/claw\.open/,'Opens the claw servo and lets go of whatever it holds.','Ouvre la pince et lâche ce qu’elle tient.'],
 [/claw\.toggle/,'Opens the claw if it is closed, closes it if it is open.','Ouvre la pince si elle est fermée, la ferme si elle est ouverte.'],
 [/sleep\(/,'Pauses the program for this many milliseconds.','Met le programme en pause pendant ce nombre de millisecondes.'],
 [/opModeIsActive/,'This loop runs about 50 times per second until the match ends.','Cette boucle tourne environ 50 fois par seconde jusqu’à la fin du match.'],
 [/gamepad1\.(left|right)_stick/,'Reads a joystick, from −1 to 1. Pushing up gives −1, so the sign is flipped.','Lit un joystick, de −1 à 1. Pousser vers le haut donne −1, d’où le signe moins.'],
 [/mecanum\(/,'Mixes the three stick values into a power for each of the four mecanum wheels.','Combine les trois valeurs en une puissance pour chacune des quatre roues mecanum.'],
 [/telemetry/,'Sends live values to the Driver Station screen, useful for debugging.','Envoie des valeurs en direct à l’écran de la Driver Station, utile pour déboguer.'],
 [/AprilTagProcessor/,'AprilTags are square codes placed on the field. This processor finds them in the camera image.','Les AprilTags sont des codes carrés placés sur le terrain. Ce processeur les repère dans l’image.'],
 [/VisionPortal/,'Starts the webcam and feeds every frame to the tag processor.','Démarre la webcam et envoie chaque image au processeur de tags.'],
 [/findTag/,'Waits until a tag is seen. The result gives its distance (range) and angle (bearing).','Attend de voir un tag. Le résultat donne sa distance (range) et son angle (bearing).']];
const CMDS=['driveForward(24)','driveBackward(24)','turnTo(90)','turnBy(-45)','strafeLeft(24)','strafeRight(24)','claw.close()','claw.open()','lift.raise()','lift.lower()','sleep(500)'];
const LT={en:{miss:'Missions',m0:'Free run',m1:'Park in zone B',m2:'Score the block, then park in zone B',m3:'Score the block in under 6 seconds of program time',mOk:'Mission done!',mNo1:'Not in zone B yet.',mNo2:'The block isn’t in the goal.',mNo3:'Too slow: program time ',mHint:'Pick a mission, change the code, press Run. Quick checks it.',run:'Run',again:'Run again',reset:'Reset field',resetCode:'Restore sample',skip:'Show all',sample:'Sample code. Edit it, or replace it with the team’s real code.',hover:'Type in the editor, then press Run. Hover or tap a line to see what it does.',ready:'Ready',typing:'Typing…',done:'Done',line:'Line',auto:'Autonomous',tele:'Driver control',vision:'Vision',sticks:'Gamepad',driveIt:'Drive your own robot in the workshop →',insert:'Insert a command',unknown:'is not a known command',bad:'needs a number',scored:'Block scored!',held:'Block grabbed',parked:'Parked',limit:'Too many steps (max 200)'},
fr:{miss:'Missions',m0:'Libre',m1:'Se garer dans la zone B',m2:'Marquer le bloc, puis se garer dans la zone B',m3:'Marquer le bloc en moins de 6 secondes de programme',mOk:'Mission réussie !',mNo1:'Pas encore dans la zone B.',mNo2:'Le bloc n’est pas dans le but.',mNo3:'Trop lent : temps de programme ',mHint:'Choisis une mission, modifie le code, appuie sur Lancer. Quick vérifie.',run:'Lancer',again:'Relancer',reset:'Réinitialiser',resetCode:'Remettre l’exemple',skip:'Tout afficher',sample:'Code d’exemple. Modifiez-le ou remplacez-le par le vrai code de l’équipe.',hover:'Tapez dans l’éditeur, puis appuyez sur Lancer. Survolez ou touchez une ligne pour voir ce qu’elle fait.',ready:'Prêt',typing:'Écriture…',done:'Terminé',line:'Ligne',auto:'Autonome',tele:'Pilotage',vision:'Vision',sticks:'Manette',driveIt:'Pilotez votre propre robot dans l’atelier →',insert:'Insérer une commande',unknown:'n’est pas une commande connue',bad:'attend un nombre',scored:'Bloc marqué !',held:'Bloc attrapé',parked:'Garé',limit:'Trop d’étapes (200 max)'}};
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function hl(s){return esc(s).replace(/(\/\/.*$)|("[^"]*"?)|(@\w+)|\b(public|class|extends|void|new|while|if|double|return|for|int|else)\b|\b(\d+(?:\.\d+)?)\b|([A-Za-z_]\w*)(?=\()/gm,(m,c,st,an,kw,nu,fn)=>
  c?`<i class="tc">${c}</i>`:st?`<i class="ts">${st}</i>`:an?`<i class="ta">${an}</i>`:kw?`<i class="tk">${kw}</i>`:nu?`<i class="tn">${nu}</i>`:`<i class="tf">${fn}</i>`)}
const sampleText=k=>SAMPLE[k].lines.map(l=>l[0]+(l[1]?'   // '+l[1][L==='fr'?1:0]:'')).join('\n');
const STORE={p:'auto',code:{},seen:{}};
try{const s=JSON.parse(localStorage.getItem('br-code')||'{}');if(s&&typeof s==='object')for(const k of['auto','tele','vision'])if(typeof s[k]==='string')STORE.code[k]=s[k]}catch(e){}
const saveCode=()=>{try{localStorage.setItem('br-code',JSON.stringify(STORE.code))}catch(e){}};
let lab=null;const LH=23,PAD=14;
const MS={cur:0,done:[]};
const DAILY=[{en:'Park in zone A in under 5 s of program time',fr:'Se garer dans la zone A en moins de 5 s de programme',ok:(c)=>inZ(c.P,FIELD.auto.park)&&c.tot<=5000},
 {en:'Score the block using 5 commands or fewer',fr:'Marquer le bloc avec 5 commandes ou moins',ok:c=>c.sc&&c.ri.cmds<=5},
 {en:'Finish facing left (270°)',fr:'Finir tourné vers la gauche (270°)',ok:c=>Math.abs(((c.P.h%360)+360)%360-270)<6},
 {en:'Score the block and finish in zone A',fr:'Marquer le bloc et finir dans la zone A',ok:c=>c.sc&&inZ(c.P,FIELD.auto.park)},
 {en:'Drive at least 100 inches in total',fr:'Rouler au moins 100 pouces au total',ok:c=>c.ri.dist>=100},
 {en:'Score the block without using the lift',fr:'Marquer le bloc sans utiliser l’ascenseur',ok:c=>c.sc&&!c.ri.lift}];
const dayKey=(o=0)=>{const x=new Date(Date.now()-o*864e5);return `${x.getFullYear()}-${x.getMonth()+1}-${x.getDate()}`};
const todayMission=()=>{const x=new Date();return DAILY[(Math.floor(new Date(x.getFullYear(),x.getMonth(),x.getDate()).getTime()/864e5))%DAILY.length]};
const dailyGet=()=>{try{const v=JSON.parse(localStorage.getItem('br-daily')||'{}');return v&&typeof v==='object'?v:{}}catch(e){return{}}};try{const v=JSON.parse(localStorage.getItem('br-miss')||'[]');if(Array.isArray(v))MS.done=v.filter(x=>[1,2,3].includes(x))}catch(e){}
function missBind(){for(const b of document.querySelectorAll('#lmiss button'))b.addEventListener('click',()=>{MS.cur=+b.dataset.m;for(const x of b.parentNode.children)x.setAttribute('aria-pressed',x===b);vib(8)})}
const inZ=(P,Z)=>P.x>Z[0]&&P.x<Z[0]+Z[2]&&P.y>Z[1]&&P.y<Z[1]+Z[3];
function missCheck(total){const t=LT[L],F=FIELD.auto,P=lab.pose,sc=!!lab.piece?.scored;
  if(STORE.p!=='auto'||MS.cur===0){if(sc){buddyReact('thumb',1500,xt('nice'));sChime();vib([15,30,15]);bgPulseEl(lab.el.field)}return}
  if(MS.cur===4){const c={P,sc,tot:total,ri:lab.ri||{cmds:99,lift:true,dist:0}},m=todayMission();
    if(m.ok(c)){const dd=dailyGet(),today=dayKey();if(dd.done!==today){dd.streak=dd.done===dayKey(1)?(dd.streak||0)+1:1;dd.done=today;try{localStorage.setItem('br-daily',JSON.stringify(dd))}catch(e){}}
      if((dd.streak||0)>=3)award('streak3');const sk=document.getElementById('lstreak');if(sk)sk.textContent=(L==='fr'?'Série : ':'Streak: ')+dd.streak+(L==='fr'?' j':' d');const ic=document.querySelector('#lmiss button[data-m="4"] i');if(ic)ic.className='ok';
      setSt(t.mOk,1);buddyReact('cheer',2000,t.mOk);sChime();vib([20,40,30]);bgPulseEl(lab.el.field,true)}
    else{setSt((L==='fr'?'Pas encore : ':'Not yet: ')+m[L],1);buddyReact('shrug',2000,L==='fr'?'Presque !':'Almost!');sBuzz();vib([30,40,30])}return}
  let ok=false,why='';if(MS.cur===1){ok=inZ(P,F.parkB);why=t.mNo1}if(MS.cur===2){ok=sc&&inZ(P,F.parkB);why=!sc?t.mNo2:t.mNo1}if(MS.cur===3){ok=sc&&total<=6000;why=!sc?t.mNo2:t.mNo3+(total/1000).toFixed(1)+' s'}
  if(ok){setSt(t.mOk,1);if(!MS.done.includes(MS.cur)){MS.done.push(MS.cur);try{localStorage.setItem('br-miss',JSON.stringify(MS.done))}catch(e){}}
    const b=document.querySelector(`#lmiss button[data-m="${MS.cur}"] i`);if(b)b.className='ok';if([1,2,3].every(i=>MS.done.includes(i)))award('missions');buddyReact('cheer',2000,t.mOk);sChime();vib([20,40,30]);bgPulseEl(lab.el.field,true)}
  else{setSt(why,1);buddyReact('shrug',2000,why);sBuzz();vib([30,40,30])}}
function labHTML(){const t=LT[L];return `<div class="labw">
 <div class="tabs" role="tablist">${['auto','tele','vision'].map(k=>`<button role="tab" data-p="${k}">${t[k]}</button>`).join('')}<span class="note">${t.sample}</span></div>
 <div class="lab">
  <div class="edw"><div class="ed"><div class="bar"><i></i><i></i><i></i><span id="lfile"></span><button class="skip" id="lrc">${t.resetCode}</button><button class="skip" id="lskip">${t.skip}</button></div>
   <div class="cw" id="lcw"><div class="gut" id="lgut"></div><div class="area" id="larea"><div class="rbar" id="lrb" hidden></div><pre id="lpre" aria-hidden="true"></pre><textarea id="lta" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" aria-label="Code editor"></textarea></div></div></div>
   <div class="tip" id="ltip" hidden></div>
   <div class="cmds"><span>${t.insert}</span>${CMDS.map(c=>`<button data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div>
   <p class="hint2">${t.hover}</p></div>
  <div class="fieldw">
   <svg id="lfield" viewBox="-6 -6 156 156" aria-label="Field"></svg>
   <div class="ctl"><button class="btn pri" id="lrun">${t.run}</button><button class="btn" id="lreset">${t.reset}</button><span class="st" id="lst">${t.ready}</span></div>
   <div class="prog"><b id="lbar"></b></div>
   <div class="miss" id="lmiss"><h4>${t.miss}</h4><div class="mlist">${[0,1,2,3].map(i=>`<button data-m="${i}" aria-pressed="${MS.cur===i}"><i class="${MS.done.includes(i)?'ok':''}"></i>${t['m'+i]}</button>`).join('')}<button data-m="4" class="daily" aria-pressed="${MS.cur===4}"><i class="${dailyGet().done===dayKey()?'ok':''}"></i><span><b>${L==='fr'?'Mission du jour':'Today’s mission'}</b> ${todayMission()[L]}<small id="lstreak">${(L==='fr'?'Série : ':'Streak: ')+(dailyGet().streak||0)+(L==='fr'?' j':' d')}</small></span></button></div><p class="hint2">${t.mHint}</p></div>
   <div class="pad" id="lpad" hidden>${padSVG(false)}<a href="#building" class="drive-link">${t.driveIt}</a></div>
  </div>
 </div></div>`}
function labInit(){
  const root=document.getElementById('labroot');if(!root)return;
  root.innerHTML=labHTML();const $=s=>root.querySelector(s);
  lab={typed:0,total:0,text:'',run:null,el:{ta:$('#lta'),pre:$('#lpre'),gut:$('#lgut'),rb:$('#lrb'),field:$('#lfield'),tip:$('#ltip'),st:$('#lst'),bar:$('#lbar'),run:$('#lrun'),pad:$('#lpad')}};
  for(const b of root.querySelectorAll('.tabs button'))b.addEventListener('click',()=>{STORE.p=b.dataset.p;loadProg()});
  $('#lskip').addEventListener('click',()=>{finishTyping()});
  $('#lrc').addEventListener('click',()=>{delete STORE.code[STORE.p];saveCode();STORE.seen[STORE.p]=false;loadProg()});
  lab.el.run.addEventListener('click',()=>{finishTyping();startRun();lab.el.tip.hidden=true;if(innerWidth<900)lab.el.field.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'})});
  $('#lreset').addEventListener('click',()=>{stopRun();resetWorld();drawField();setSt(LT[L].ready,0)});
  const ta=lab.el.ta;
  ta.addEventListener('input',()=>{STORE.code[STORE.p]=ta.value;saveCode();paint();clearErr()});
  ta.addEventListener('keydown',e=>{
    if(e.key==='Tab'&&!e.shiftKey){e.preventDefault();insertAt('  ')}
    else if(e.key==='Enter'&&!e.isComposing){e.preventDefault();const v=ta.value,p=ta.selectionStart,ls=v.lastIndexOf('\n',p-1)+1,ind=(v.slice(ls).match(/^ */)||[''])[0],extra=/\{\s*$/.test(v.slice(ls,p))?'  ':'';insertAt('\n'+ind+extra)}
    else if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();lab.el.run.click()}});
  const lineAtY=y=>Math.floor((y-PAD)/LH);
  ta.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')showTip(lineAtY(e.offsetY))});
  ta.addEventListener('pointerleave',()=>{lab.el.tip.hidden=true});
  ta.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')setTimeout(()=>showTip(ta.value.slice(0,ta.selectionStart).split('\n').length-1),0)});
  for(const b of root.querySelectorAll('.cmds button'))b.addEventListener('click',()=>{finishTyping();
    const v=ta.value,p=ta.selectionStart,ls=v.lastIndexOf('\n',p-1)+1,le=v.indexOf('\n',p)<0?v.length:v.indexOf('\n',p),line=v.slice(ls,le);
    const ind=line.trim()?(line.match(/^ */)||[''])[0]:'    ',cmd=`robot.${b.dataset.c};`;
    ta.focus();if(line.trim()){ta.setSelectionRange(le,le);insertAt('\n'+ind+cmd)}else{ta.setSelectionRange(ls,le);insertAt(ind+cmd)}});
  missBind();loadProg();
}
function insertAt(s){const ta=lab.el.ta,a=ta.selectionStart,b=ta.selectionEnd;ta.setRangeText(s,a,b,'end');ta.dispatchEvent(new Event('input'))}
function showTip(i){const lines=lab.el.ta.value.split('\n'),tip=lab.el.tip;if(i<0||i>=lines.length){tip.hidden=true;return}
  const t=TIPS.find(x=>x[0].test(lines[i].replace(/\/\/.*$/,'')));if(!t){tip.hidden=true;return}
  tip.textContent=t[L==='fr'?2:1];tip.hidden=false;const cw=document.getElementById('lcw');
  tip.style.top=(cw.offsetTop+cw.parentNode.offsetTop+PAD+(i+1)*LH+6)+'px'}
function loadProg(){
  if(!lab)return;stopRun();const k=STORE.p;
  for(const b of document.querySelectorAll('.tabs button'))b.setAttribute('aria-selected',b.dataset.p===k);
  document.getElementById('lfile').textContent=SAMPLE[k].file;
  lab.text=STORE.code[k]??sampleText(k);lab.total=lab.text.length;
  lab.typed=(STORE.seen[k]||reduce||STORE.code[k]!=null)?lab.total:0;STORE.seen[k]=true;
  lab.el.ta.readOnly=lab.typed<lab.total;lab.el.ta.value=lab.text.slice(0,lab.typed);
  lab.el.pad.hidden=k!=='tele';const mm=document.getElementById('lmiss');if(mm)mm.hidden=k!=='auto';clearErr();resetWorld();drawField();paint();
  setSt(lab.typed<lab.total?LT[L].typing:LT[L].ready,0);
}
function finishTyping(){if(lab.typed<lab.total){lab.typed=lab.total;lab.el.ta.value=lab.text;lab.el.ta.readOnly=false;paint();setSt(LT[L].ready,0)}}
function paint(){
  const v=lab.el.ta.value,typing=lab.typed<lab.total,n=v.split('\n').length;
  lab.el.pre.innerHTML=hl(v)+(typing?'<span class="caret"></span>':'')+'\n';
  if(lab.el.gut.childElementCount!==n)lab.el.gut.innerHTML=Array.from({length:n},(_,i)=>`<span>${i+1}</span>`).join('');
}
function clearErr(){for(const s of lab.el.gut.children)s.classList.remove('err');lab.el.st.classList.remove('bad')}
function setSt(s,k){lab.el.st.textContent=s;lab.el.bar.style.width=(Math.max(0,Math.min(1,k))*100)+'%'}
/* ---- interpreter ---- */
function parse(text){
  const lines=text.split('\n'),steps=[];let i=0;
  const num=(e,i)=>{const x=e.trim();if(/tag\.ftcPose\.(range|bearing)/.test(x)&&/^[\w.\s+\-*/().]+$/.test(x))return{expr:x};
    if(/^[\d\s+\-*/().]+$/.test(x)&&/\d/.test(x)){try{const v=Function('"use strict";return ('+x+')')();if(isFinite(v))return{v}}catch(er){}}return{err:i}};
  for(i=0;i<lines.length;i++){
    const raw=lines[i].replace(/\/\/.*$/,'').trim();if(!raw)continue;
    if(/while\s*\(\s*opModeIsActive\s*\(\s*\)\s*\)/.test(raw)){let d=0,j=i;for(;j<lines.length;j++){const c=lines[j].replace(/\/\/.*$/,'');d+=(c.match(/\{/g)||[]).length-(c.match(/\}/g)||[]).length;if(d<=0&&j>i)break}
      steps.push({l:i,t:'loop',a:i,b:Math.min(j,lines.length-1),ms:7000});i=j;continue}
    if(/new Robot\(|waitForStart\(\)/.test(raw)){steps.push({l:i,t:'wait',ms:300});continue}
    if(/AprilTagProcessor|VisionPortal/.test(raw)){steps.push({l:i,t:'cam',ms:450});continue}
    if(/findTag\(/.test(raw)){steps.push({l:i,t:'scan',ms:1500});continue}
    let m;
    if(m=raw.match(/^sleep\(\s*([^)]*)\)\s*;?$/)){const n=num(m[1],i);if(n.err!=null)return{err:i,why:'bad',cmd:'sleep()'};steps.push({l:i,t:'wait',ms:Math.min(5000,Math.max(0,n.v))});continue}
    if(m=raw.match(/robot\.(driveForward|driveBackward|strafeLeft|strafeRight|turnTo|turnBy)\(\s*(.*?)\s*\)\s*;?$/)){const n=num(m[2],i);if(n.err!=null)return{err:i,why:'bad',cmd:m[1]+'()'};steps.push({l:i,t:m[1],...n});continue}
    if(m=raw.match(/robot\.(claw\.(open|close|toggle)|lift\.(raise|lower))\(\s*\)\s*;?$/)){steps.push({l:i,t:m[1],ms:m[1].startsWith('lift')?650:450});continue}
    if(m=raw.match(/robot\.([\w.]+)\s*\(/)){if(/^(drive\.mecanum|findTag)$/.test(m[1]))continue;return{err:i,why:'unknown',cmd:'robot.'+m[1]+'()'}}
  }
  if(steps.length>200)return{err:0,why:'limit'};
  return{steps};
}
function resetWorld(){const F=FIELD[STORE.p];lab.pose={x:F.start[0],y:F.start[1],h:F.start[2]};lab.lift=0;lab.claw=F.claw;lab.cam=0;lab.scan=0;lab.found=0;lab.stick=[0,0,0];
  lab.piece=F.piece?{x:F.piece[0],y:F.piece[1],held:false,scored:false}:null;lab.msg=''}
const FW=h=>[Math.sin(h*Math.PI/180),-Math.cos(h*Math.PI/180)],LF=h=>[-Math.cos(h*Math.PI/180),-Math.sin(h*Math.PI/180)];
const ease=k=>k<.5?2*k*k:1-(-2*k+2)**2/2,clampF=v=>Math.max(10,Math.min(134,v));
const tipPos=()=>{const p=lab.pose,f=FW(p.h);return[p.x+f[0]*14,p.y+f[1]*14]};
function startRun(){
  stopRun();clearErr();resetWorld();const r=parse(lab.el.ta.value);
  if(r.err!=null){const t=LT[L];buddyReact('shrug',1800,xt('oops'));sBuzz();vib([30,40,30]);lab.el.gut.children[r.err]?.classList.add('err');lab.el.st.classList.add('bad');
    setSt(r.why==='limit'?t.limit:`${t.line} ${r.err+1}: ${r.cmd} ${t[r.why]}`,0);markLine(r.err,true);drawField();return}
  lab.run={steps:r.steps,i:-1,done:0,total:1};lab.ri={cmds:r.steps.filter(x=>/^(drive|strafe|turn|claw|lift)/.test(x.t)).length,lift:r.steps.some(x=>x.t==='lift.raise'),dist:0};bgSweep();lab.el.run.textContent=LT[L].again;nextStep();
}
function stopRun(){if(lab?.run){lab.run=null}if(lab)lab.el.rb.hidden=true}
function markLine(i,bad){const rb=lab.el.rb;rb.hidden=false;rb.classList.toggle('bad',!!bad);rb.style.top=(PAD+i*LH)+'px'}
function nextStep(){
  const r=lab.run;r.i++;
  if(r.i>=r.steps.length){const tot=r.total;lab.run=null;lab.el.rb.hidden=true;const t=LT[L];setSt(lab.piece?.scored?t.scored:t.done,1);missCheck(tot);return}
  const s=r.steps[r.i],p=lab.pose;s.t0=performance.now();s.s0={x:p.x,y:p.y,h:p.h,lift:lab.lift,claw:lab.claw};
  let v=s.v;if(s.expr){const tg=FIELD[STORE.p].tag||[72,0],dx=tg[0]-p.x,dy=tg[1]+4-p.y,range=Math.hypot(dx,dy)-9,bearing=((Math.atan2(dx,-dy)*180/Math.PI-p.h)%360+540)%360-180;
    try{v=Function('tag','"use strict";return ('+s.expr+')')({ftcPose:{range,bearing}})}catch(e){v=0}}
  s.val=+v||0;if(lab.ri&&/^drive|^strafe/.test(s.t))lab.ri.dist+=Math.abs(s.val);
  if(/^drive|^strafe/.test(s.t))s.ms=300+Math.abs(s.val)*24;
  if(s.t==='turnTo'){s.h1=s.val;s.ms=250+Math.abs(((s.val-p.h)%360+540)%360-180)*5}
  if(s.t==='turnBy'){s.h1=p.h+s.val;s.ms=250+Math.abs(s.val)*5}
  if(s.t==='claw.toggle')s.target=lab.claw>.5?0:1;
  markLine(s.l);r.total=r.steps.reduce((a,x)=>a+(x.ms||600),0);
  setSt(`${LT[L].line} ${s.l+1} · ${lab.el.ta.value.split('\n')[s.l].trim()}`,r.done/r.total);
}
function stepRun(now){
  const r=lab.run;if(!r)return;const s=r.steps[r.i],k=Math.min(1,(now-s.t0)/s.ms),e=ease(k),p=lab.pose,s0=s.s0;
  if(s.t==='driveForward'||s.t==='driveBackward'){const f=FW(s0.h),d=s.t==='driveForward'?s.val:-s.val;p.x=clampF(s0.x+f[0]*d*e);p.y=clampF(s0.y+f[1]*d*e)}
  if(s.t==='strafeLeft'||s.t==='strafeRight'){const f=LF(s0.h),d=s.t==='strafeLeft'?s.val:-s.val;p.x=clampF(s0.x+f[0]*d*e);p.y=clampF(s0.y+f[1]*d*e)}
  if(s.t==='turnTo'||s.t==='turnBy'){const d=((s.h1-s0.h)%360+540)%360-180;p.h=s0.h+d*e}
  if(s.t==='lift.raise')lab.lift=s0.lift+(1-s0.lift)*e;
  if(s.t==='lift.lower')lab.lift=s0.lift*(1-e);
  if(s.t==='claw.open'||s.t==='claw.close'||s.t==='claw.toggle'){const tg=s.t==='claw.open'?1:s.t==='claw.close'?0:s.target;lab.claw=s0.claw+(tg-s0.claw)*e}
  if(s.t==='cam')lab.cam=e;
  if(s.t==='scan'){lab.cam=1;lab.scan=Math.sin(k*Math.PI*2)*22;lab.found=k>.7?1:0}
  if(s.t==='loop'){const T=(now-s.t0)/1000,w=1.1,cx=72,cy=74,nx=cx+42*Math.sin(w*T),ny=cy+30*Math.sin(2*w*T);
    const vx=42*w*Math.cos(w*T),vy=60*w*Math.cos(2*w*T);
    if(T<.6){const a=T/.6;p.x=s0.x+(nx-s0.x)*a;p.y=s0.y+(ny-s0.y)*a}else{p.x=nx;p.y=ny}p.h=Math.atan2(vx,-vy)*180/Math.PI;
    lab.stick=[vx/50,vy/66,Math.sin(w*T*2)*.7];lab.claw=Math.sin(T*1.3)>.6?1:0;lab.lift=Math.max(0,Math.sin(T*.9));
    const span=s.b-s.a+1,li=s.a+Math.floor((now/170)%span);markLine(li);
    lab.el.st.textContent=`${LT[L].line} ${li+1} · while (opModeIsActive())`}
  lab.el.bar.style.width=Math.min(100,(r.done+k*s.ms)/r.total*100)+'%';
  // the block follows the claw
  const pc=lab.piece;if(pc){if(pc.held){const t=tipPos();pc.x=t[0];pc.y=t[1]}}
  if(k>=1){
    if(pc&&(s.t==='claw.close'||(s.t==='claw.toggle'&&s.target===0))&&!pc.held){const t=tipPos();if(Math.hypot(t[0]-pc.x,t[1]-pc.y)<8){pc.held=true;pc.scored=false;lab.msg=LT[L].held}}
    if(pc&&(s.t==='claw.open'||(s.t==='claw.toggle'&&s.target===1))&&pc.held){pc.held=false;const G=FIELD[STORE.p].goal;if(G&&pc.x>G[0]-2&&pc.x<G[0]+G[2]+2&&pc.y>G[1]-2&&pc.y<G[1]+G[3]+2){pc.scored=true;pc.x=G[0]+G[2]/2;pc.y=G[1]+G[3]/2}}
    r.done+=s.ms;nextStep()}
}
function drawField(){
  const P=lab.pose,F=FIELD[STORE.p];let s='<rect x="-4" y="-4" width="152" height="152" rx="8" fill="#0a0f17" stroke="#33425a" stroke-width="2"/>';
  for(let i=0;i<6;i++)for(let j=0;j<6;j++)s+=`<rect x="${i*24+.6}" y="${j*24+.6}" width="22.8" height="22.8" rx="2" fill="${(i+j)%2?'#121a27':'#0f1622'}"/>`;
  if(F.parkB){const Z=F.parkB,inP=inZ(P,Z);s+=`<rect x="${Z[0]+1}" y="${Z[1]+1}" width="${Z[2]-2}" height="${Z[3]-2}" rx="3" fill="${inP?'rgba(42,123,255,.14)':'none'}" stroke="${inP?'#2a7bff':'#6fa4ff'}" stroke-dasharray="3 2.5"/><text x="${Z[0]+Z[2]/2}" y="${Z[1]+Z[3]/2+2.5}" text-anchor="middle" font-size="7" font-weight="800" fill="#6fa4ff" font-family="Exo 2,sans-serif">B</text>`;const A=F.park;s+=`<text x="${A[0]+A[2]/2}" y="${A[1]+A[3]/2+2.5}" text-anchor="middle" font-size="7" font-weight="800" fill="#5b6678" font-family="Exo 2,sans-serif">A</text>`}
  if(F.park){const Z=F.park,inP=P.x>Z[0]&&P.x<Z[0]+Z[2]&&P.y>Z[1]&&P.y<Z[1]+Z[3];s+=`<rect x="${Z[0]+1}" y="${Z[1]+1}" width="${Z[2]-2}" height="${Z[3]-2}" rx="3" fill="${inP?'rgba(42,123,255,.12)':'none'}" stroke="${inP?'#2a7bff':'#5b6678'}" stroke-dasharray="3 2.5"/>`}
  if(F.goal){const G=F.goal,sc=lab.piece?.scored;s+=`<rect x="${G[0]}" y="${G[1]}" width="${G[2]}" height="${G[3]}" rx="2.5" fill="${sc?'rgba(42,123,255,.35)':'none'}" stroke="#2a7bff" stroke-width="1.4"${sc?' filter="url(#fglow)"':''}/>`}
  if(F.start)s+=`<rect x="${Math.floor(F.start[0]/24)*24+.6}" y="${Math.floor(F.start[1]/24)*24+.6}" width="22.8" height="22.8" rx="2" fill="none" stroke="#263347" stroke-width="1"/>`;
  if(F.tag){const T=F.tag;s+=`<g transform="translate(${T[0]-5} ${T[1]-3})"><rect width="10" height="10" fill="${lab.found?'#2a7bff':'#eef2f7'}" rx="1"/><rect x="2" y="2" width="3" height="3" fill="#06080c"/><rect x="5" y="5" width="3" height="3" fill="#06080c"/><rect x="5" y="2" width="1.5" height="1.5" fill="#06080c"/></g>`;
    if(lab.cam>0){const h=P.h+lab.scan,a1=(h-28)*Math.PI/180,a2=(h+28)*Math.PI/180,Lc=95,fx=P.x+Math.sin(h*Math.PI/180)*8,fy=P.y-Math.cos(h*Math.PI/180)*8;
      s+=`<path d="M${fx.toFixed(1)} ${fy.toFixed(1)}L${(fx+Math.sin(a1)*Lc).toFixed(1)} ${(fy-Math.cos(a1)*Lc).toFixed(1)}L${(fx+Math.sin(a2)*Lc).toFixed(1)} ${(fy-Math.cos(a2)*Lc).toFixed(1)}Z" fill="#2a7bff" opacity="${.13*lab.cam}"/>`;
      if(lab.found)s+=`<line x1="${fx.toFixed(1)}" y1="${fy.toFixed(1)}" x2="${T[0]}" y2="${T[1]+2}" stroke="#a9cbff" stroke-width=".8" stroke-dasharray="2 2"/>`}}
  const pc=lab.piece,pcSVG=pc?`<rect x="${(pc.x-3.6).toFixed(2)}" y="${(pc.y-3.6).toFixed(2)}" width="7.2" height="7.2" rx="1.6" fill="${pc.scored?'#a9cbff':'#f2f5f9'}" stroke="#2a7bff" stroke-width="${pc.held?1.2:.6}" transform="rotate(${(pc.held?P.h:0).toFixed(1)} ${pc.x.toFixed(2)} ${pc.y.toFixed(2)})"/>`:'';
  if(pc&&!pc.held)s+=pcSVG;
  const lift=lab.lift,cl=lab.claw*28;
  s+=`<g transform="translate(${P.x.toFixed(2)} ${P.y.toFixed(2)}) rotate(${P.h.toFixed(2)})">
   <rect x="-10.5" y="-8" width="4" height="7" rx="1.5" fill="#06080c"/><rect x="6.5" y="-8" width="4" height="7" rx="1.5" fill="#06080c"/><rect x="-10.5" y="2" width="4" height="7" rx="1.5" fill="#06080c"/><rect x="6.5" y="2" width="4" height="7" rx="1.5" fill="#06080c"/>
   <rect x="-8.5" y="-9" width="17" height="18" rx="3.5" fill="#dfe5ee"/><rect x="-6" y="-6" width="12" height="11" rx="2" fill="#c3ccd8"/>
   <rect x="-2" y="${(-4-6*lift).toFixed(2)}" width="4" height="${(8+6*lift).toFixed(2)}" rx="1.5" fill="#2a7bff"/>
   <rect x="-7" y="-9.6" width="14" height="2.2" rx="1.1" fill="#2a7bff"/>
   <rect x="-4.6" y="-16" width="1.6" height="6.5" rx=".8" fill="#8e99ab" transform="rotate(${-cl} -3.8 -9.5)"/><rect x="3" y="-16" width="1.6" height="6.5" rx=".8" fill="#8e99ab" transform="rotate(${cl} 3.8 -9.5)"/>
  </g>`;
  if(pc&&pc.held)s+=pcSVG;
  lab.el.field.innerHTML='<defs><filter id="fglow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>'+s;
  if(STORE.p==='tele'){const st=lab.stick,ps=newPad();ps.lx=Math.max(-1,Math.min(1,st[0]));ps.ly=Math.max(-1,Math.min(1,st[1]));ps.rx=st[2];ps.b.a=lab.run&&lab.claw>.5?1:0;ps.b.du=lab.run&&lab.lift>.5?1:0;padRender(lab.el.pad.querySelector('svg'),ps)}
}
function labTick(now){
  if(!lab||cur()!=='coding'||!document.getElementById('lta'))return;
  if(lab.typed<lab.total){lab.typed=Math.min(lab.total,lab.typed+4);lab.el.ta.value=lab.text.slice(0,lab.typed);if(lab.typed>=lab.total){lab.el.ta.readOnly=false;setSt(LT[L].ready,0)}paint()}
  if(lab.run){stepRun(now);drawField()}
}
