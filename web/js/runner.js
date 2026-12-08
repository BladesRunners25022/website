/* Blades Runner mark: a human athlete running on a circuit trace */
const BR=(()=>{
const R=Math.PI/180,f=n=>n.toFixed(2);
const add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k];
const lerp=(A,B,k)=>[A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k];
const dirA=a=>[Math.sin(a),Math.cos(a)]; // angle from straight down, + = forward
/* smooth closed path through points (midpoint quadratic) */
function smooth(P){const n=P.length,m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];let s=m(P[n-1],P[0]),d=`M${f(s[0])} ${f(s[1])}`;
  for(let i=0;i<n;i++){const p=P[i],q=m(P[i],P[(i+1)%n]);d+=`Q${f(p[0])} ${f(p[1])} ${f(q[0])} ${f(q[1])}`}return d+'Z'}
/* limb with separate back/front radius profiles (5 samples A->B); n side = back for a downward limb */
function limb(A,B,back,front,c,hi){
  back=back.map(v=>v*.72);front=front.map(v=>v*.72);
  const dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy)||1,u=[dx/L,dy/L],n=[-u[1],u[0]],ts=[0,.25,.5,.75,1];
  const P=[];ts.forEach((t,i)=>P.push(add(lerp(A,B,t),n,back[i])));P.push(add(B,u,front[4]*.95));
  for(let i=4;i>=0;i--)P.push(add(lerp(A,B,ts[i]),n,-front[i]));P.push(add(A,u,-back[0]*.95));
  const stk=c===C.plate?` stroke="${C.edge}" stroke-width=".85"`:c===C.plateFar?` stroke="${C.edgeFar}" stroke-width=".7"`:'';
  let s=`<path d="${smooth(P)}" fill="${c}"${stk}/>`;
  if(hi){const Q=[];ts.slice(1,4).forEach((t,i)=>Q.push(add(lerp(A,B,t),n,-front[i+1]*.15)));for(let i=3;i>=1;i--)Q.push(add(lerp(A,B,ts[i]),n,-front[i]*.75));
    s+=`<path d="${smooth(Q)}" fill="${hi}" opacity=".28"/>`}
  return s;
}
const local=(O,fw,up)=>p=>[O[0]+fw[0]*p[0]+up[0]*p[1],O[1]+fw[1]*p[0]+up[1]*p[1]];
/* jog cycle: each foot plants and pushes back at ground speed; both feet leave the ground between steps */
const GAIT={T:820,stance:.21,Lc:20,L1:22.6,L2:22.6,bob:3.8};
const GSPEED=2*GAIT.Lc/(GAIT.stance*GAIT.T); // inches per ms, matched by the trace
const sstep=u=>u*u*(3-2*u);
/* swing foot path relative to the hip (x forward, h above ground): push-off, heel lift, knee drive, reach, land */
const SW_U=[0,.13,.33,.54,.75,.9,1],SW_P=[[-20,0],[-26,6],[-14,13],[8,15],[28,10],[33,5],[20,0]];
function swingPath(u){let i=0;while(i<SW_U.length-2&&u>SW_U[i+1])i++;const t=(u-SW_U[i])/(SW_U[i+1]-SW_U[i]);
  const P=k=>SW_P[Math.max(0,Math.min(SW_P.length-1,k))],p0=P(i-1),p1=P(i),p2=P(i+1),p3=P(i+2),t2=t*t,t3=t2*t;
  return[0,1].map(j=>.5*((2*p1[j])+(-p0[j]+p2[j])*t+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*t2+(-p0[j]+3*p1[j]-3*p2[j]+p3[j])*t3))}
function legAt(H,ph,gy){
  const G=GAIT;let x,h,flat=1,u=0;
  if(ph<G.stance){x=G.Lc-2*G.Lc*(ph/G.stance);h=0}
  else{u=(ph-G.stance)/(1-G.stance);[x,h]=swingPath(u);flat=0}
  let A=[H[0]+x,gy-2.4-h];
  // two-bone IK, knee bends forward
  let dx=A[0]-H[0],dy=A[1]-H[1],d=Math.hypot(dx,dy);const mx=G.L1+G.L2-.05;if(d>mx){A=[H[0]+dx/d*mx,H[1]+dy/d*mx];dx=A[0]-H[0];dy=A[1]-H[1];d=mx}
  const a=Math.atan2(dx,dy),c=Math.max(-1,Math.min(1,(G.L1*G.L1+d*d-G.L2*G.L2)/(2*G.L1*d))),th=a+Math.acos(c);
  const K=add(H,dirA(th),G.L1),sh=Math.atan2(A[0]-K[0],A[1]-K[1]);
  // foot: flat while planted, toe drops behind during the kick, toe up just before landing
  let fa=flat?Math.PI/2:sh+(95-55*Math.sin(Math.PI*u)+(u>.8?(u-.8)*60:0))*R;
  if(flat&&ph<.05)fa=Math.PI/2+(1-ph/.05)*12*R; // heel strike
  if(flat&&ph>G.stance-.06)fa=Math.PI/2-((ph-(G.stance-.06))/.06)*35*R; // toe-off
  const fd=[Math.sin(fa),Math.cos(fa)];
  return{H,K,A,u:dirA(sh),fd,heel:add(A,fd,-2.8),toe:add(A,fd,8.6)};
}
/* arms: swing further forward than back; elbow closes on the forward swing and opens behind */
function armAt(S,ph){const c=Math.cos(2*Math.PI*(ph-.1)),ua=(c<0?-56*c:-40*c)*R,el=(96+24*c)*R,E=add(S,dirA(ua),12.2),fa=ua+el,W=add(E,dirA(fa),10.6);return{S,E,W,fa,ua}}
function pose(t,x,gy){
  const G=GAIT,ph=((t/G.T)%1+1)%1;
  // lean breathes with the stride: a little more at each push-off
  const lean=(12+2.2*Math.sin(4*Math.PI*(ph-G.stance*.8)))*R,up=[Math.sin(lean),-Math.cos(lean)],fw=[Math.cos(lean),Math.sin(lean)];
  const hh=38.4+G.bob*(1-Math.cos(4*Math.PI*(ph-G.stance/2)))/2,hy=gy-2.4-hh;
  const H=[x,hy];
  const L1=legAt(H,ph,gy),L2=legAt(H,(ph+.5)%1,gy);
  // shoulders counter-rotate against the hips (seen from the side as a small fore/aft shift)
  const sw=Math.cos(2*Math.PI*(ph-.1));
  const S=add(add(H,up,21.5),fw,.6),Sn=add(S,fw,-1.3*sw),Sf=add(S,fw,1.3*sw);
  return{q:ph,t,H,S,up,fw,lean,near:L1,far:L2,nearA:armAt(Sn,(ph+.5)%1),farA:armAt(Sf,ph)};
}
/* look: one flowing silhouette with a single outer outline; tapered limbs blend into the body */
const SIL_BASE={body:'#f2f6fe',limb:'#d9e5f7',far:'#2f62c9',farShoe:'#1f4fb0',accent:'#2a7bff',accentHi:'#7cb6ff'},SIL_GOLD={body:'#fff4d6',limb:'#f2d58a',far:'#b07a12',farShoe:'#8a5c08',accent:'#f2b01e',accentHi:'#ffd970'};
const SIL={body:'#f2f6fe',limb:'#d9e5f7',far:'#2f62c9',farShoe:'#1f4fb0',accent:'#2a7bff',accentHi:'#7cb6ff',dark:'#0a1222',edge:'#06080c'};
function taper(A,B,ra,rb){const dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy)||1e-3,u=[dx/L,dy/L],n=[-u[1],u[0]];
  const p1=add(A,n,ra),p2=add(B,n,rb),p3=add(B,n,-rb),p4=add(A,n,-ra);
  return `M${f(p1[0])} ${f(p1[1])}L${f(p2[0])} ${f(p2[1])}A${rb} ${rb} 0 0 0 ${f(p3[0])} ${f(p3[1])}L${f(p4[0])} ${f(p4[1])}A${ra} ${ra} 0 0 0 ${f(p1[0])} ${f(p1[1])}Z`}
const circ=(c,r)=>`M${f(c[0]-r)} ${f(c[1])}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;
function legShapes(Lg,fill,shoe){return[[taper(Lg.H,Lg.K,4.7,3.2),fill],[taper(Lg.K,Lg.A,3.1,1.9),fill],[taper(Lg.heel,Lg.toe,2.5,2.2),shoe]]}
function armShapes(Ar,fill){const hand=add(Ar.W,dirA(Ar.fa),1.2);return[[taper(Ar.S,Ar.E,3,2.2),fill],[taper(Ar.E,Ar.W,2.2,1.7),fill],[circ(hand,2.3),fill]]}
const silhouette=(shapes,ew)=>shapes.map(([d])=>`<path d="${d}" fill="${SIL.edge}" stroke="${SIL.edge}" stroke-width="${ew}" stroke-linejoin="round"/>`).join('')+shapes.map(([d,c])=>`<path d="${d}" fill="${c}"/>`).join('');
/* ---- action poses (stand, look, wrist, stretch, cheer, thumb, shrug, wave, sit) blended with the run ---- */
function ikLeg(H,A,fd){const G=GAIT;let dx=A[0]-H[0],dy=A[1]-H[1],d=Math.hypot(dx,dy);const mx=G.L1+G.L2-.05;if(d>mx){A=[H[0]+dx/d*mx,H[1]+dy/d*mx];dx=A[0]-H[0];dy=A[1]-H[1];d=mx}
  const a=Math.atan2(dx,dy),c=Math.max(-1,Math.min(1,(G.L1*G.L1+d*d-G.L2*G.L2)/(2*G.L1*d))),K=add(H,dirA(a+Math.acos(c)),G.L1);
  return{H,K,A,fd,heel:add(A,fd,-2.8),toe:add(A,fd,8.6)}}
const armAng=(S,ua,el)=>{ua*=R;el*=R;const E=add(S,dirA(ua),12.2),fa=ua+el;return{S,E,W:add(E,dirA(fa),10.6),fa}};
function actPose(x,gy,act,at){
  const w=Math.sin(at*.006),w2=Math.sin(at*.012);let lean=3,hy=gy-2.4-43.6,nf=2.5,ff=-3.5,head=0,arms=[[8,18],[-6,14]],lift=0;
  if(act==='look'){head=-14*Math.sin(at*.0025)}
  if(act==='wrist'){arms=[[62,104],[-6,14]];head=16}
  if(act==='stretch'){arms=[[172,8],[164,14]];lean=-5;lift=1.6+1.2*Math.max(0,w)}
  if(act==='cheer'){const j=Math.abs(Math.sin(at*.011));arms=[[158+8*w2,24],[148-8*w2,28]];lift=j*7;head=-10}
  if(act==='thumb'){arms=[[72,104],[-6,14]];head=-4}
  if(act==='shrug'){arms=[[28,74],[18,80]];head=12;lift=.8}
  if(act==='hang'){arms=[[176,4],[170,8]];lift=0;head=-6;nf=1;ff=-1}
  if(act==='dance'){const b2=Math.sin(at*.012),b3=Math.sin(at*.024);arms=[[90+70*b2,60-40*b2],[90-70*b2,60+40*b2]];lift=Math.abs(b3)*4;lean=6*b2;head=10*b2;nf=4+3*b2;ff=-4+3*b2}
  if(act==='wave'){arms=[[150,18+28*Math.sin(at*.014)],[-6,14]];head=-6}
  if(act==='sit'){const H=[x-4,gy-9],fd=[1,0],up=[Math.sin(-4*R),-Math.cos(-4*R)],fw=[Math.cos(-4*R),Math.sin(-4*R)];
    const S=add(add(H,up,21.5),fw,.6);return{q:.5,H,S,up,fw,lean:-4*R,near:ikLeg(H,[x+13,gy-2.4],fd),far:ikLeg(H,[x+10,gy-2.4],fd),nearA:armAng(S,40,-30),farA:armAng(S,30,-24),head:34}}
  const lr=lean*R,up=[Math.sin(lr),-Math.cos(lr)],fw=[Math.cos(lr),Math.sin(lr)],H=[x,hy-lift],fd=[1,0];
  const S=add(add(H,up,21.5),fw,.6),A1=armAng(S,arms[0][0],arms[0][1]),A2=armAng(S,arms[1][0],arms[1][1]);
  return{q:.5,H,S,up,fw,lean:lr,near:ikLeg(H,[x+nf,gy-2.4-lift*.2],fd),far:ikLeg(H,[x+ff,gy-2.4-lift*.2],fd),nearA:A1,farA:A2,head}
}
const lp=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];
function blendPose(r,t,x,gy,o){const p=actPose(x,gy,o.act,o.at||0),k=Math.max(0,Math.min(1,o.k));if(k>=1)return p;
  const L=(A,B)=>({H:lp(A.H,B.H,k),K:lp(A.K,B.K,k),A:lp(A.A,B.A,k),heel:lp(A.heel,B.heel,k),toe:lp(A.toe,B.toe,k),fd:lp(A.fd,B.fd,k)});
  const Ar=(A,B)=>({S:lp(A.S,B.S,k),E:lp(A.E,B.E,k),W:lp(A.W,B.W,k),fa:A.fa+(B.fa-A.fa)*k});
  const lean=r.lean+(p.lean-r.lean)*k;
  return{q:r.q,H:lp(r.H,p.H,k),S:lp(r.S,p.S,k),up:[Math.sin(lean),-Math.cos(lean)],fw:[Math.cos(lean),Math.sin(lean)],lean,near:L(r.near,p.near),far:L(r.far,p.far),nearA:Ar(r.nearA,p.nearA),farA:Ar(r.farA,p.farA),head:(p.head||0)*k}}
function runner(t,x,gy,id,o){
  const b=o&&o.act&&o.k>0?blendPose(pose(t,x,gy),t,x,gy,o):pose(t,x,gy);
  const {H,S,up,fw}=b,N=b.near,F=b.far,A1=b.nearA,A2=b.farA,T0=local(H,fw,up);
  let s='';
  // scarf
  const n0=T0([-1.6,22.6]),wv=t*.018,mv=o&&o.k?1-.75*o.k:1,top=[],bot=[];
  for(let i=0;i<=7;i++){const k=i/7,px=n0[0]-i*3.4*mv-(1-mv)*i*.6,py=n0[1]+i*.55+(1-mv)*i*2.4+Math.sin(wv-i*.95)*(.4+i*.55)*mv,w=2.3*(1-k)+.5;top.push([px,py-w]);bot.push([px,py+w])}
  s+=`<path d="${smooth([...top,...bot.reverse()])}" fill="${SIL.accent}" stroke="${SIL.edge}" stroke-width="1.2" stroke-linejoin="round"/>`;
  // far side: its own silhouette, behind
  s+=silhouette([...armShapes(A2,SIL.far),...legShapes(F,SIL.far,SIL.farShoe)],1.6);
  // near side: torso, neck, head, near leg and near arm merged into one shape
  const hc=add(add(S,up,9.4),fw,1.4),rot=b.lean/R*.35+Math.sin(4*Math.PI*b.q)*1.2+(b.head||0)+(o&&o.look||0),rr=rot*Math.PI/180;
  const HR=p=>{const dx=p[0],dy=p[1];return[hc[0]+dx*Math.cos(rr)-dy*Math.sin(rr),hc[1]+dx*Math.sin(rr)+dy*Math.cos(rr)]};
  const torso=smooth([[-4.6,-2],[4.4,-2],[4.4,6],[6.6,14.5],[5.4,20.6],[1.8,23.6],[-2.2,23.6],[-4.9,20.8],[-5.7,13.5],[-4.4,6]].map(T0));
  const head=smooth([[-6.2,-1],[-5.6,-5.4],[-1.6,-7.2],[3.4,-6.6],[6.4,-3.4],[7,0],[6.4,3.6],[3.2,6.6],[-1.6,6.8],[-5.4,3.8]].map(HR));
  const fin=`M${[[-3,-6],[-9.4,-8.2],[-5.4,-2.6]].map(HR).map(p=>f(p[0])+' '+f(p[1])).join('L')}Z`;
  const near=[[fin,SIL.accent],[torso,SIL.body],[taper(add(S,up,1),add(S,up,6),2.6,2.4),SIL.body],[head,SIL.body],...legShapes(N,SIL.limb,SIL.accent),...armShapes(A1,SIL.limb)];
  s+=silhouette(near,1.9);
  // details on top: soft shading, emblem, visor, sole
  s+=`<path d="${smooth([[-4.5,-1.6],[-5.5,13.5],[-4.7,20.4],[-3,21],[-3.4,13],[-3,-1.6]].map(T0))}" fill="#c9d7ee" opacity=".8"/>`;
  s+=`<path d="M${[[3.1,18.4],[.8,14.6],[2.7,14.6],[1.4,10.6],[4.4,15.6],[2.5,15.6]].map(T0).map(p=>f(p[0])+' '+f(p[1])).join('L')}Z" fill="${SIL.accent}"/>`;
  s+=`<path d="M${[[-3.6,-2.4],[5.6,-2.4],[7.3,-.6],[7,1.2],[5.2,2],[-3.6,2]].map(HR).map(p=>f(p[0])+' '+f(p[1])).join('L')}Z" fill="${SIL.dark}" stroke-linejoin="round"/>`;
  const v1=HR([-1.2,-.2]),v2=HR([5.8,-.2]);s+=`<path d="M${f(v1[0])} ${f(v1[1])}L${f(v2[0])} ${f(v2[1])}" stroke="#8fc3ff" stroke-width="1.3" stroke-linecap="round" filter="url(#glow)"/>`;
  const so=(Lg,c)=>{const n=[Lg.fd[1],-Lg.fd[0]],a=add(Lg.heel,n,-1.6),z=add(Lg.toe,n,-1.4);return `<path d="M${f(a[0])} ${f(a[1])}L${f(z[0])} ${f(z[1])}" stroke="${c}" stroke-width="1.4" stroke-linecap="round"/>`};
  s+=so(N,'#eef2f7');
  // redraw the near arm over the body detail so it stays in front, with a soft contact shadow
  const arm=armShapes(A1,SIL.limb);s+=arm.map(([d])=>`<path d="${d}" fill="#9fb3d4" transform="translate(-.7 .5)" opacity=".55"/>`).join('')+arm.map(([d,c])=>`<path d="${d}" fill="${c}"/>`).join('');
  return s;
}
function trace(t,gy,W,sc=1){
  const off=(t*GSPEED*sc)%60;let s=`<path d="M0 ${gy}H${W}" stroke="#5b6678" stroke-width="3" stroke-linecap="round"/>`;
  for(let x=-off;x<W+20;x+=60){s+=`<path d="M${f(x)} ${gy}V${gy+8}L${f(x+10)} ${gy+18}H${f(x+34)}" fill="none" stroke="#243145" stroke-width="2" stroke-linejoin="round"/><circle cx="${f(x+34)}" cy="${gy+18}" r="3" fill="#07090d" stroke="#5b6678" stroke-width="1.6"/><circle cx="${f(x)}" cy="${gy}" r="3.4" fill="#07090d" stroke="#8c97a8" stroke-width="1.8"/>`}
  for(let k=0;k<3;k++){const x=W-((t*0.22+k*W/2.6)%(W+60));s+=`<rect x="${f(x)}" y="${gy-2.5}" width="24" height="5" rx="2.5" fill="#2a7bff" filter="url(#glow)"/><circle cx="${f(x+21)}" cy="${gy}" r="2" fill="#eef2f7"/>`}
  return s;
}
function trail(t,x,y){let s='';const sp=(t*GSPEED*1.6)%30;for(let i=0;i<3;i++){const yy=y+i*11,xx=x-((sp+i*10)%30);s+=`<line x1="${f(xx)}" y1="${f(yy)}" x2="${f(xx-14+i*3)}" y2="${f(yy)}" stroke="#2a7bff" stroke-width="2" stroke-linecap="round" opacity="${f(.18+.15*(i%2))}"/>`}return s}
const DEFS='<defs><filter id="glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="1.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>';
function scene(t,W=240,gy=140,x=120,sc=1.3,id='a',lite=false,o){
  const fig=(tt,dx,op,gid)=>`<g transform="translate(${dx} 0)" opacity="${op}">${runner(tt,x,gy,gid)}</g>`;
  return `<defs><radialGradient id="aura${id}" cx="50%" cy="60%" r="50%"><stop offset="0" stop-color="#2a7bff" stop-opacity=".22"/><stop offset="1" stop-color="#2a7bff" stop-opacity="0"/></radialGradient></defs>`
   +`<ellipse cx="${x}" cy="${gy-40*sc}" rx="${48*sc}" ry="${52*sc}" fill="url(#aura${id})"/>`
   +trace(t,gy,W,sc)+`<ellipse cx="${x}" cy="${gy+1}" rx="${16*sc}" ry="1.6" fill="#2a7bff" opacity=".35" filter="url(#glow)"/>`
   +`<g transform="translate(${x} ${gy}) scale(${sc}) translate(${-x} ${-gy})">${lite||(o&&o.k>.3)?'':trail(t,x-30,gy-58)}${runner(t,x,gy,id,o)}</g>`;
}
return{scene,DEFS,runner,GSPEED:()=>GSPEED,gold:on=>Object.assign(SIL,on?SIL_GOLD:SIL_BASE)};
})();
