/* ===== Feast in Japan: the bento train station (Dec 28) =====
   ji which train of the plan, jp 0 the track is empty, 1 it rolls in, 2 it stands, 3 it leaves, jt the time left of that.
   jo what the passengers want: [window, number, time left, all the time, food, food, food, can be seen]. jb the three boxes on the table: [1 open or 2 wrapped, for whom, how well, what is inside...].
   jw the bentos on the cart, jx and jy where it stands. jf the party bento. jl counts for the end */
const JLAST=378,JWN=[42,96,206,262,320,378,434],JBX=[108,164,220];
/* T the train: 4 blossom, 1 steam, 3 bullet, 2 lantern inn. D the season: 2 spring, 1 autumn, 4 snow, 3 festival night */
const JPLAN=[{T:4,D:2,gap:9,stop:58},{T:1,D:1,gap:14,stop:52},{T:1,D:1,gap:14,stop:50},{T:3,D:4,gap:25,stop:16},{T:3,D:4,gap:24,stop:16},{T:2,D:3,gap:14,stop:999}],JMV={4:[3.4,3.6],1:[3.6,3.8],3:[1.2,1.2],2:[3.6,3.6]};
const jT=(X=S.Z)=>JPLAN[Math.min(X.ji,JPLAN.length-1)],jFoods=o=>[o[4],o[5],o[6]].filter(v=>v>0),jKey=L=>[...L].filter(v=>v>0).sort().join(''),jGoal=X=>[3,6,8][X.n-1];
const jWrap=h=>h[0]==='w'?[...h.slice(1)].map(Number):[];
function jOne(X,win,i){const e=X.ji,pool=e<1?[1,2,3,5,6]:[1,2,3,4,5,6,7,8],n=S.df>1&&e>0&&i%3===1||e>4&&i%3===0&&S.df?3:2,L=[...pool].sort((a,b)=>rng(S.sd+X.ji*97+i*13+a*7+X.oi)-rng(S.sd+X.ji*97+i*13+b*7+X.oi)),c=L.filter(d=>d<4),v=L.filter(d=>d>3),F=[c[0],n>2?c[1]:rng(S.sd+i*5+X.ji)<.5&&e>0?c[1]:v[0]];if(n>2)F.push(v[0]);X.oi++;return[win,++X.zn,1,1,F[0],F[1],F[2]||0,0]}
const jMany=X=>Math.max(1,[[2,3,4],[2,4,5],[3,4,6],[2,3,4],[2,3,4],[2,3,4]][Math.min(5,X.ji)][X.n-1]-(S.df?0:1)+(S.df>1&&X.ji!==5&&X.n>1?1:0));
function jNext(X){const W=[...JWN.keys()].sort((a,b)=>rng(S.sd+X.ji*31+X.oi+a*7)-rng(S.sd+X.ji*31+X.oi+b*7)),n=Math.min(7,jMany(X));X.jo=[];for(let i=0;i<n;i++){const o=jOne(X,W[i],i);o[7]=jT(X).T===3||i<(X.n>2?3:2)?1:0;X.jo.push(o)}X.js=0}
function jStart(X){X.ji=0;X.jp=0;X.jt=jT(X).gap;X.jb=[[1,0,0],[1,0,0],[1,0,0]];X.jw=[];X.jx=570;X.jy=208;X.jf=-1;X.jl=0;jNext(X)}
/* bentos that are ready or in a box already, by what is inside */
const jDone=X=>[...X.jb.filter(b=>b[0]===2).map(b=>jKey(b.slice(3))),...X.jw.map(b=>jKey(b.slice(1))),...Object.values(S.P).filter(p=>p.h[0]==='w').map(p=>jKey(jWrap(p.h)))];
/* the orders that still need a box, the most urgent first */
const jOpen=X=>{const D=jDone(X),B=X.jb.filter(b=>b[0]===1&&b[1]).map(b=>b[1]);return X.jo.filter(o=>o[7]).sort((a,b)=>a[2]-b[2]||a[1]-b[1]).filter(o=>{const i=D.indexOf(jKey(jFoods(o)));if(i>=0){D.splice(i,1);return false}return true}).filter(o=>!B.includes(o[1]))};
const jOrder=(X,id)=>X.jo.find(o=>o[1]===id),jMiss=(b,X)=>{const o=b[0]===1&&b[1]&&jOrder(X,b[1]);return o?[0,...jFoods(o)].filter(d=>!b.slice(3).includes(d)):[]};
/* every open box gets a passenger. What is inside already stays when it fits */
function jMatch(X){const L=jOpen(X);X.jb.forEach(b=>{if(b[0]!==1||b[1]&&jOrder(X,b[1]))return;b[1]=0;if(!L.length)return;const has=b.slice(3).filter(v=>v>0);let i=L.findIndex(o=>has.every(d=>jFoods(o).includes(d)));if(i<0){i=0}const o=L.splice(i,1)[0],F=[0,...jFoods(o)];b.splice(0,b.length,1,o[1],b[2],...b.slice(3).filter(d=>F.includes(d)))})}
const jWant=(d,X)=>{let n=0;for(const b of X.jb)if(jMiss(b,X).includes(d))n++;for(const o of jOpen(X))if(d===0||jFoods(o).includes(d))n++;return n};
const jHave=(d,X)=>{let n=0;for(const i in S.P){const q=zH(S.P[i].h);if(q.k==='f'&&q.d===d)n+=q.u||1}for(const s of X.sp)if(s.length&&s[1]===d)n+=s[3]||1;return n};
const jNeed=(d,X=S.Z)=>X.tm>=JLAST?0:jWant(d,X)-jHave(d,X),jPort=(d,X)=>clamp(jWant(d,X)-jHave(d,X)+(Object.values(S.P).some(p=>{const q=zH(p.h);return q.k==='f'&&q.d===d&&!q.u})?1:0),1,3);
const jWants=(d,X)=>X.jb.some(b=>jMiss(b,X).includes(d));
const jUrge=(d,X)=>{let v=-1.5;for(const b of X.jb)if(jMiss(b,X).includes(d)){const o=jOrder(X,b[1]);v=Math.max(v,2-jMiss(b,X).length*.25-(X.jp===2?o[2]/o[3]:.5))}return v};
const jPick=k=>{const X=S.Z;let b=-1,v=-9;for(let d=0;d<9;d++){if(zD(d).st[0][0]!==k||jNeed(d,X)<1)continue;const u=jUrge(d,X)+(zD(d).st[0][1].length?0:-.1);if(u>v){v=u;b=d}}return b};
const jXY=w=>[JWN[w]||320,118];
function jTick(X,dt,host,at){X.jt-=dt;
 if(X.jp===2)for(const o of X.jo)o[2]=Math.max(0,o[2]-dt);
 if(!host)return;jCart(X);
 if(X.tm>=JLAST){if(X.jf<0){X.jf=0;X.jo=[];X.jw=[];for(const i in S.P)if(S.P[i].h){S.P[i].h='';S.P[i].q=[0,0,0]}X.sp=[[],[],[]];X.jb=[[],[],[]].map(()=>[0,0,0]);if(X.jp<2){X.jp=2;X.jt=99}}if(X.jf>=jGoal(X)){if(!X.jl){zPay(X,10,162,206,3);X.jl=.01}X.jl+=dt;if(X.jl>1.4&&X.jp===2){X.jp=3;X.jt=JMV[2][1]}}return}
 const P=jT(X);
 if(X.jp===0&&X.jt<=0){X.jp=1;X.jt=JMV[P.T][0]}
 else if(X.jp===1&&X.jt<=0){X.jp=2;X.jt=P.stop>900?JLAST-X.tm:P.stop*[1.12,1,.94][S.df]*[1.12,1,1][X.n-1];for(const o of X.jo){o[7]=1;o[2]=o[3]=P.stop>900?[68,58,50][S.df]*[1.25,1,1][X.n-1]:X.jt}}
 else if(X.jp===2&&P.stop>900){/* the last train stays: when somebody has eaten, the next one asks */
  X.jo=X.jo.filter(o=>{if(o[2]>0)return true;X.lo++;zPay(X,-2,...jXY(o[0]),4);return false});if(X.jo.length<jMany(X)&&X.jt>30&&(X.ot<=0||!X.jo.length)){const f=[...JWN.keys()].filter(w=>!X.jo.some(o=>o[0]===w)),o=jOne(X,f[Math.floor(rng(S.sd+X.oi*7)*f.length)],X.oi);o[7]=1;o[2]=o[3]=Math.min(X.jt+4,[68,58,50][S.df]*[1.25,1,1][X.n-1]);X.jo.push(o);X.ot=[15,8.5,6][X.n-1]*[1.2,1,.85][S.df]}}
 else if(X.jp===2&&X.jt<=0){const n=X.jo.length;for(const o of X.jo){X.lo++;zPay(X,-2,...jXY(o[0]),4)}if(!n&&X.js)zPay(X,4,320,92,3);X.jo=[];X.jp=3;X.jt=JMV[P.T][1]}
 else if(X.jp===2&&!X.jo.length&&X.jt>3&&X.js)X.jt=3;
 else if(X.jp===3&&X.jt<=0){/* a fast team sees the same kind of train once more */if(!(X.ji===2&&X.tm<185||X.ji===4&&X.tm<282))X.ji++;X.jp=0;X.jt=jT(X).gap;jNext(X)}
 jMatch(X)}
function jAct(S,X,p,id,bit,st,kd,q,H,hold,drop){const h=p.h;if(kd!==28)return'';
 const give=(o,L,q)=>{const ok=jKey(L)===jKey(jFoods(o)),[x,y]=jXY(o[0]),n=ok?4+(o[2]/o[3]>.45?1:0)+(q>=.75?1:0)+(L.length>2?1:0):1;X.jo=X.jo.filter(e=>e!==o);X.sv++;X.js++;zPay(X,n,x,y-26,ok?n>5?1:0:8);return ok?'serve':'wrong'};
 if(st<3){const b=X.jb[st];if(!zRdy(h)||!jMiss(b,X).includes(H.d))return'no';b.push(H.d);b[2]=(b[2]*(b.length-4)+(mark(p.q)||.8))/(b.length-3);if(H.u>1)p.h='f'+H.d+H.s+(H.u-1);else drop();return'put'}
 if(st<6){const i=st-3,b=X.jb[i];if(b[0]!==1||!b[1]||jMiss(b,X).length)return'no';X.jb[i]=[2,b[1],(b[2]+q*2)/3,...b.slice(3).filter(d=>d>0)];return'pack'}
 if(st<9){const i=st-6,b=X.jb[i];if(h||b[0]!==2)return'no';hold('w'+b.slice(3).join(''),[b[2],1,bit]);X.jb[i]=[0,0,0];return'take'}
 if(st===9){const n=X.jb.filter(b=>!b[0]).length;if(h||!n)return'no';hold('e'+n,[0,0,0]);return'take'}
 if(st===10){if(H.k!=='e')return'no';let n=int(+h[1]||1,1,3);X.jb=X.jb.map(b=>!b[0]&&n-->0?[1,0,0]:b);drop();return'put'}
 if(st>=20&&st<27){const o=X.jo.find(o=>o[0]===st-20);if(!o||X.jp!==2||h[0]!=='w')return'no';const r=give(o,jWrap(h),p.q[0]);drop();return r}
 if(st>=30&&st<37){const o=X.jo.find(o=>o[0]===st-30);if(!o||X.jp!==2)return'no';const i=X.jw.findIndex(b=>jKey(b.slice(1))===jKey(jFoods(o)));if(i<0)return'no';const b=X.jw.splice(i,1)[0];return give(o,b.slice(1),b[0])}
 if(st===40){if(h[0]!=='w'||X.jw.length>2)return'no';X.jw.push([p.q[0],...jWrap(h)]);drop();return'put'}
 if(st===41){if(h||Object.values(S.P).some(p=>p.h==='c'))return'no';hold('c',[0,0,0]);return'take'}
 if(st===43){if(h||!X.jw.length)return'no';const g=X.jp===2?X.jw.findIndex(b=>X.jo.some(o=>jKey(jFoods(o))===jKey(b.slice(1)))):-1,b=X.jw.splice(g<0?X.jw.length-1:g,1)[0];hold('w'+b.slice(1).join(''),[b[0],1,bit]);return'take'}
 if(st>=44&&st<47){const i=st-44,b=X.jb[i];if(h!=='c'||b[0]!==2||X.jw.length>2)return'no';X.jw.push([b[2],...b.slice(3)]);X.jb[i]=[0,0,0];return'put'}
 if(st===50){if(X.jf<0||X.jf>=jGoal(X))return'no';X.jf++;zPay(X,q>=.75?3:2,162,200);return'pack'}
 return'no'}
/* everything in reach on the platform */
function jSpots(X,h,H,step,rdy,add,work){const last=X.tm>=JLAST,B=ZST[2][5].r;
 if(last){if(X.jf>=0&&X.jf<jGoal(X)&&!h)for(let i=0;i<3;i++)add(100+i,[JBX[i]-26,222,JBX[i]+26,274],'f','Pack the party bento together',()=>work(100+i,['pack'],q=>{if(send(50,28,q)==='pack')sfx('correct',.5)},{f:[[1,2],[3,4],[2,8],[4,1]][(X.jf+i)%4],n:2,sd:X.jf*7+i},1.4),{on:!zBusy(100+i),gl:1,first:1,party:1,box:i,bp:12});return}
 X.jb.forEach((b,i)=>{const r=[JBX[i]-26,222,JBX[i]+26,274],id=100+i,M=jMiss(b,X),w=zBusy(id);
  if(b[0]===1&&rdy&&M.includes(H.d))add(103+i,r,'e','Put '+(H.d>3?'the ':'')+zLow(H.d)+' in the box',()=>{if(send(i,28)==='put')sfx('ingredient_pop')},{on:1,gl:1,first:.5,box:i,bp:12});
  else if(b[0]===1&&!h&&b[1]&&!M.length)add(id,r,'f','Pack this bento',()=>{const o=jOrder(X,b[1]);if(!o)return;work(id,['pack'],q=>{if(send(3+i,28,q)==='pack')sfx('oven_ding',.5);else zGone()},{f:jFoods(o),n:Math.min(4,(X.ji<1?2:3)+(S.df>1?1:0)-(S.df<1?1:0)),sd:o[1]},1.8)},{on:!w,gl:1,first:.7,box:i,bp:11});
  else if(b[0]===2&&h==='c')add(106+i,r,'e',X.jw.length>2?'The cart is full':'Load it on the cart',()=>{if(send(44+i,28)==='put')sfx('ingredient_pop')},{on:X.jw.length<3,gl:X.jw.length<3,first:.8,box:i});
  else if(b[0]===2&&!h)add(106+i,r,'e','Take the wrapped bento',()=>{if(send(6+i,28)==='take')sfx('ingredient_pop')},{on:1,gl:1,first:.5,box:i,bp:X.jp===2?11.6:X.jw.length<3?6:0})});
 if(H.k==='e')add(109,[JBX[0]-26,222,JBX[2]+26,274],'e','Put the boxes on the table',()=>{if(send(10,28)==='put')sfx('ingredient_pop')},{on:1,gl:1,first:1,box:3,bp:12});
 const none=X.jb.filter(b=>!b[0]).length;if(!h)add(30,B,'e',none?'Take '+(none>1?none+' empty boxes':'an empty box'):'Empty boxes: the table is full',()=>{if(!none)return aNo('All three places for boxes are full');if(send(9,28)==='take')sfx('ingredient_pop')},{on:none>0,gl:none>1||none>0&&jOpen(X).length>0,at:[566,296],bp:none&&!Object.values(S.P).some(p=>p.h[0]==='e')?none>2?10:none*2+(jOpen(X).length?3:0):0});
 /* the windows */
 if(X.jp===2)for(const o of X.jo){const x=JWN[o[0]],F=jKey(jFoods(o)),r=[x-22,166,x+22,180];
  if(h[0]==='w'){const ok=jKey(jWrap(h))===F;add(110+o[0],r,'e',ok?'Give them the bento':'They asked for something else',()=>{const q=send(20+o[0],28);if(q==='serve'){sfx('dish_complete');sfx('coin_reward',.4)}else if(q==='wrong')sfx('oops',.4)},{on:1,gl:ok,first:ok?1:0,win:o[0],bp:ok?13+(1-o[2]/o[3]):0})}
  if(h==='c'&&X.jw.some(b=>jKey(b.slice(1))===F))add(110+o[0],[x-24,166,x+66,206],'e','Hand over the bento',()=>{if(send(30+o[0],28)==='serve'){sfx('dish_complete');sfx('coin_reward',.4)}},{on:1,gl:1,first:1.2,win:o[0]})}
 /* the cart */
 const cr=[X.jx-34,X.jy-14,X.jx+48,X.jy+2];if(h[0]==='w'&&X.jw.length<3)add(118,cr,'e','Put it on the cart',()=>{if(send(40,28)==='put')sfx('ingredient_pop')},{on:1,gl:X.jp!==2,first:.2,cart:1,bp:X.jp===2?4:8});
 if(!h&&!Object.values(S.P).some(p=>p.h==='c'))add(119,cr,'f','Push the cart',()=>{if(send(41,28)==='take'){const x=clamp(X.jx+44,60,628);me.x=x;me.y=clamp(X.jy-2,178,206);sfx('ui_tap',.4)}},{on:1,gl:X.jw.length>0&&X.jp===2,first:-.2,cart:1});
 if(!h&&X.jw.length)add(118,cr,'e','Take a bento from the cart',()=>{if(send(43,28)==='take')sfx('ingredient_pop')},{on:1,gl:0,first:-.3,cart:1,bp:X.jp===2&&X.jw.some(b=>X.jo.some(o=>jKey(jFoods(o))===jKey(b.slice(1))))?11.4:0})}
/* the host keeps the cart with the chef who pushes it */
const jCart=X=>{const i=Object.keys(S.P).find(i=>S.P[i].h==='c');if(!i)return;const a=zAt(i);if(a){X.jx=clamp(a[0]-44,14,584);X.jy=clamp(a[1]+2,178,210)}};
