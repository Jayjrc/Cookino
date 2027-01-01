/* ===== Feast in Japan: the bento train station (Dec 28, made clearer after Jay's play test) =====
   At most three bentos at a time. Bento 1, 2 and 3 have one colour each: the same number is on the window, on the box and on the card.
   ji which train of the plan, jp 0 the track is empty, 1 it rolls in, 2 it stands, 3 it leaves, jt the time left of that. jq passengers of this train who still have to ask.
   jo what the passengers want: [window, number, time left, all the time, food, food, food, 1, is it packed, which bento 0 to 2].
   jb the three boxes on the table: [0 no box, 1 open, 2 wrapped, for which order, how well, what is inside...].
   jw the bentos on the cart: [how well, which bento, foods...], jx and jy where it stands. jf the party bento. jl counts for the end.
   kg the salmon grill, the same as in the Philippines: two places, each [side, time, how well]. The times are in KGR */
const JLAST=378,JWN=[42,96,206,262,320,378,434],JBX=[108,164,220],JCOL=['#d83a2c','#3468c8','#3a9444'],JCART=2;
/* T the train: 4 blossom, 1 steam, 3 bullet, 2 lantern inn. D the season: 2 spring, 1 autumn, 4 snow, 3 festival night. n how many passengers ask, with 1, 2 or 3 chefs.
   The first train is a lesson: one passenger, and it waits. Until the third train rice and boxes are ready */
const JPLAN=[{T:4,D:2,gap:4,stop:0,n:[1,1,1],lesson:1},{T:1,D:1,gap:11,stop:62,n:[2,4,5]},{T:1,D:1,gap:14,stop:60,n:[3,5,6]},{T:3,D:4,gap:27,stop:18,n:[2,3,3]},{T:3,D:4,gap:25,stop:17,n:[2,3,3]},{T:2,D:3,gap:14,stop:999,n:[99,99,99]}],JMV={4:[3.4,3.6],1:[3.6,3.8],3:[1.2,1.2],2:[3.6,3.6]};
/* the two places on the grill, and the salmon that still needs one */
const JLX=[135,177],jFree2=X=>[0,1].filter(i=>!X.kg[i].length),jRaw=X=>Object.values(S.P).filter(p=>p.h.startsWith('f11')).length;
const jT=(X=S.Z)=>JPLAN[Math.min(X.ji,JPLAN.length-1)],jFoods=o=>[o[4],o[5],o[6]].filter(v=>v>0),jKey=L=>[...L].filter(v=>v>0).sort().join(''),jGoal=X=>[3,6,8][X.n-1],jEasy=X=>X.ji<JCART;
/* a wrapped bento in somebody's hands: @, which bento, then its foods */
const jWrap=h=>h[0]==='@'?[...h.slice(2)].map(Number):[],jSlot=h=>int(+h[1]||0,0,2);
const jFree=X=>[1,0,0,...(jEasy(X)?[0]:[])];
function jOne(X,win,slot){const e=X.ji;if(jT(X).lesson)return[win,++X.zn,1,1,1,5,0,1,0,slot];const i=X.oi++,pool=[1,2,3,4,5,6,7,8],n=S.df>1&&e>0&&i%3===1||e>4&&i%3===0&&S.df?3:2,L=[...pool].sort((a,b)=>rng(S.sd+e*97+i*13+a*7)-rng(S.sd+e*97+i*13+b*7)),c=L.filter(d=>d<4),v=L.filter(d=>d>3),F=[c[0],n>2?c[1]:rng(S.sd+i*5+e)<.4?c[1]:v[0]];if(n>2)F.push(v[0]);return[win,++X.zn,1,1,F[0],F[1],F[2]||0,1,0,slot]}
const jMany=X=>{const P=jT(X),n=P.n[X.n-1];return P.lesson||n>50?n:Math.max(1,n-(S.df?0:1)+(S.df>1&&X.n>1?1:0))};
const jPat=X=>[72,60,52][S.df]*[1.25,1,1][X.n-1];
function jNext(X){X.jo=[];X.jq=jMany(X);X.js=0;X.ot=0;jFill(X)}
function jStart(X){X.ji=0;X.jp=0;X.jt=jT(X).gap;X.jb=[jFree(X),jFree(X),jFree(X)];X.jw=[];X.jx=570;X.jy=208;X.jf=-1;X.jl=0;jNext(X)}
const jOrder=(X,id)=>X.jo.find(o=>o[1]===id),jSl=(X,i)=>X.jo.find(o=>o[9]===i);
/* every free number gets the next passenger. Food that is in the box already stays when it fits */
function jFill(X){const last=jT(X).stop>900,cap=last?[2,3,3][X.n-1]:3;for(let i=0;i<3;i++){if(X.jq<1||jSl(X,i)||X.jo.length>=cap)continue;if(X.jp===3||X.jp===2&&(X.jt<(last?28:17)||X.ot>0))continue;
  const used=X.jo.map(o=>o[0]),W=(jT(X).lesson?[2]:[[0,1,2],[3,4],[5,6]][i]).filter(w=>used.every(u=>Math.abs(u-w)>1)&&w!==X.jz[i]),w=W.length?W[Math.floor(rng(S.sd+X.zn*7+i)*W.length)]:[...JWN.keys()].find(w=>used.every(u=>Math.abs(u-w)>1));if(w===undefined)continue;
  const o=jOne(X,w,i),F=[0,...jFoods(o)],b=X.jb[i];X.jz[i]=w;X.jq--;if(X.jp===2)o[2]=o[3]=last?Math.min(jPat(X),X.jt+4):X.jt;X.jo.push(o);
  if(b[0]===2&&jKey(b.slice(3))===jKey(F)){b[1]=o[1];o[8]=1}else if(b[0]===1){const has=[...new Set([...b.slice(3).filter(d=>F.includes(d)),...(jEasy(X)?[0]:[])])];X.jb[i]=[1,o[1],b[2],...has]}else X.jb[i]=jEasy(X)||b[0]===2?[1,o[1],0,...(jEasy(X)?[0]:[])]:[0,o[1],0];
  if(X.jp===2)X.ot=[5,2.5,1.5][X.n-1]}}
/* what a box still needs. A place without a box needs everything */
const jMiss=(b,X)=>{const o=jOrder(X,b[1]);return!o||o[8]||b[0]===2?[]:[0,...jFoods(o)].filter(d=>b[0]===0||!b.slice(3).includes(d))};
const jWant=(d,X)=>X.jb.filter(b=>jMiss(b,X).includes(d)).length;
const jHave=(d,X)=>{let n=0;for(const i in S.P){const q=zH(S.P[i].h);if(q.k==='f'&&q.d===d)n+=q.u||1}for(const s of X.sp)if(s.length&&s[1]===d)n+=s[3]||1;if(d===1)n+=X.kg.filter(g=>g.length&&g[0]<3).length;return n};
const jNeed=(d,X=S.Z)=>X.tm>=JLAST?0:jWant(d,X)-jHave(d,X),jPort=(d,X)=>clamp(jWant(d,X)-jHave(d,X)+(Object.values(S.P).some(p=>{const q=zH(p.h);return q.k==='f'&&q.d===d&&!q.u})?1:0),1,3);
const jWants=(d,X)=>X.jb.some(b=>b[0]===1&&jMiss(b,X).includes(d)),jNoBox=X=>X.jb.filter(b=>!b[0]).length;
const jUrge=(d,X)=>{let v=-1.5;for(const b of X.jb)if(jMiss(b,X).includes(d)){const o=jOrder(X,b[1]);v=Math.max(v,2-jMiss(b,X).length*.25-(X.jp===2&&!jT(X).lesson?o[2]/o[3]:.5))}return v};
/* what to start at a place: for the bento that is open on the card first */
const jPick=k=>{const X=S.Z,o=asBot?null:jSl(X,jPin),b=o&&X.jb[jPin],M=b?jMiss(b,X):[];let r=-1,v=-9;for(let d=0;d<9;d++){if(zD(d).st[0][0]!==k||jNeed(d,X)<1)continue;const u=jUrge(d,X)+(zD(d).st[0][1].length?0:-.1)+(M.includes(d)?9:0);if(u>v){v=u;r=d}}return r};
const jXY=w=>[JWN[w]||320,118];
/* a packed bento was put away or given to somebody else: its passenger still waits */
const jLost=(X,h)=>{const o=jSl(X,jSlot(h));if(o&&o[8]&&jKey(jFoods(o))===jKey(jWrap(h)))o[8]=0,X.jb[o[9]][0]||(X.jb[o[9]]=jEasy(X)?[1,o[1],0,0]:[0,o[1],0])};
function jTick(X,dt,host,at){X.jt-=dt;const P=jT(X);
 if(X.jp===2&&!P.lesson)for(const o of X.jo)o[2]=Math.max(0,o[2]-dt);
 if(X.tm<JLAST)zGrill(X,dt,host,JLX,300);if(!host)return;jCart(X);
 if(X.tm>=JLAST){if(X.jf<0){X.jf=0;X.jo=[];X.jq=0;X.jw=[];for(const i in S.P)if(S.P[i].h){S.P[i].h='';S.P[i].q=[0,0,0]}X.sp=[[],[],[]];X.kg=[[],[],[]];X.jb=[0,1,2].map(()=>[0,0,0]);X.ji=5;X.jp=2;X.jt=99}if(X.jf>=jGoal(X)){if(!X.jl){zPay(X,10,162,206,3);X.jl=.01}X.jl+=dt;if(X.jl>1.4&&X.jp===2){X.jp=3;X.jt=JMV[2][1]}}return}
 if(X.jp===0&&X.jt<=0){X.jp=1;X.jt=JMV[P.T][0]}
 else if(X.jp===1&&X.jt<=0){X.jp=2;X.jt=P.lesson?999:P.stop>900?JLAST-X.tm:P.stop*[1.12,1,.94][S.df]*[1.12,1,1][X.n-1];for(const o of X.jo)o[2]=o[3]=P.stop>900?jPat(X):X.jt}
 else if(X.jp===2&&P.lesson){if(!X.jo.length&&X.js){X.jp=3;X.jt=JMV[P.T][1]}}
 else if(X.jp===2&&P.stop>900)X.jo=X.jo.filter(o=>{if(o[2]>0)return true;X.lo++;zPay(X,-2,...jXY(o[0]),4);X.ot=[5,2.5,1.5][X.n-1];return false});
 else if(X.jp===2&&X.jt<=0){const n=X.jo.length;for(const o of X.jo){X.lo++;zPay(X,-2,...jXY(o[0]),4)}if(!n&&X.js)zPay(X,4,320,92,3);X.jo=[];X.jq=0;X.jp=3;X.jt=JMV[P.T][1]}
 else if(X.jp===2&&!X.jo.length&&(X.jq<1||X.jt<17)&&X.jt>2.5&&X.js)X.jt=2.5;
 else if(X.jp===3&&X.jt<=0){/* a fast team sees the same kind of train once more */if(!(X.ji===2&&X.tm<195||X.ji===4&&X.tm<285))X.ji++;X.jp=0;X.jt=jT(X).gap;jNext(X)}
 if(X.jp<3)jFill(X)}
function jAct(S,X,p,id,bit,st,kd,q,H,hold,drop){const h=p.h;if(kd!==28)return'';
 const give=(o,L,q,src)=>{const ok=jKey(L)===jKey(jFoods(o)),[x,y]=jXY(o[0]),n=ok?4+(o[2]/o[3]>.45?1:0)+(q>=.75?1:0)+(L.length>2?1:0):1;if(src!==o[9])jLost(X,'@'+src+L.join(''));X.jo=X.jo.filter(e=>e!==o);X.sv++;X.js++;X.ot=Math.max(X.ot,1.2);const b=X.jb[o[9]];if(!o[8]&&b[1]===o[1])b[1]=0;zPay(X,n,x,y-26,ok?n>5?1:0:8);return ok?'serve':'wrong'},away=i=>{X.jb[i]=[jEasy(X)?1:0,X.jb[i][1],0,...(jEasy(X)?[0]:[])]};
 if(st<3){const b=X.jb[st];if(!zRdy(h)||b[0]!==1||!jMiss(b,X).includes(H.d))return'no';b.push(H.d);b[2]=(b[2]*(b.length-4)+(mark(p.q)||.8))/(b.length-3);if(H.u>1)p.h='f'+H.d+H.s+(H.u-1);else drop();return'put'}
 if(st<6){const i=st-3,b=X.jb[i],o=jOrder(X,b[1]);if(b[0]!==1||!o||o[8]||jMiss(b,X).length)return'no';X.jb[i]=[2,b[1],(b[2]+q*2)/3,...b.slice(3).filter(d=>d>0)];o[8]=1;return'pack'}
 if(st<9){const i=st-6,b=X.jb[i];if(h||b[0]!==2)return'no';hold('@'+i+b.slice(3).join(''),[b[2],1,bit]);away(i);return'take'}
 if(st===9){const n=jNoBox(X);if(h||!n)return'no';hold('e'+n,[0,0,0]);return'take'}
 if(st===10){if(H.k!=='e')return'no';let n=int(+h[1]||1,1,3);X.jb=X.jb.map(b=>!b[0]&&n-->0?[1,b[1],0]:b);drop();return'put'}
 if(st>=20&&st<27){const o=X.jo.find(o=>o[0]===st-20);if(!o||X.jp!==2||h[0]!=='@')return'no';const r=give(o,jWrap(h),p.q[0],jSlot(h));drop();return r}
 if(st>=30&&st<37){const o=X.jo.find(o=>o[0]===st-30);if(!o||X.jp!==2)return'no';const i=X.jw.findIndex(b=>jKey(b.slice(2))===jKey(jFoods(o)));if(i<0)return'no';const b=X.jw.splice(i,1)[0];return give(o,b.slice(2),b[0],b[1])}
 if(st===40){if(h[0]!=='@'||X.jw.length>2)return'no';X.jw.push([p.q[0],jSlot(h),...jWrap(h)]);drop();return'put'}
 if(st===41){if(h||Object.values(S.P).some(p=>p.h==='c'))return'no';hold('c',[0,0,0]);return'take'}
 if(st===43){if(h||!X.jw.length)return'no';const g=X.jp===2?X.jw.findIndex(b=>X.jo.some(o=>jKey(jFoods(o))===jKey(b.slice(2)))):-1,b=X.jw.splice(g<0?X.jw.length-1:g,1)[0];hold('@'+b[1]+b.slice(2).join(''),[b[0],1,bit]);return'take'}
 if(st>=44&&st<47){const i=st-44,b=X.jb[i];if(h!=='c'||b[0]!==2||X.jw.length>2)return'no';X.jw.push([b[2],i,...b.slice(3)]);away(i);return'put'}
 /* the salmon grill: lay, flip, take, throw away */
 if(st>=60&&st<62){const i=st-60;if(!h.startsWith('f11')||X.kg[i].length)return'no';X.kg[i]=[1,0,.8];drop();return'lay'}
 if(st>=62&&st<64){const g=X.kg[st-62];if(g[0]!==1||g[1]<KGR[0]-.3)return'no';const ok=g[1]<KGR[1];g[2]=(g[2]+(ok?1:.6))/2;g[0]=2;g[1]=0;if(ok)zPay(X,1,JLX[st-62],284,9);return ok?'perfect':'flip'}
 if(st>=64&&st<66){const i=st-64,g=X.kg[i];if(h||g[0]!==2||g[1]<KGR[0]-.3)return'no';const m=(g[2]+(g[1]<KGR[1]?1:.6))/2;X.kg[i]=[];hold('f12',[m,1,bit]);return'take'}
 if(st>=66&&st<68){if(X.kg[st-66][0]!==3)return'no';X.kg[st-66]=[];return'out'}
 if(st===50){if(X.jf<0||X.jf>=jGoal(X))return'no';X.jf++;zPay(X,q>=.75?3:2,162,200);return'pack'}
 return'no'}
/* everything in reach on the platform */
function jSpots(X,h,H,step,rdy,add,work){const last=X.tm>=JLAST,B=ZST[2][5].r;
 if(last){if(X.jf>=0&&X.jf<jGoal(X)&&!h)for(let i=0;i<3;i++)add(100+i,[JBX[i]-26,222,JBX[i]+26,274],'f','Pack the party bento together',()=>work(100+i,['pack'],q=>{if(send(50,28,q)==='pack')sfx('correct',.5)},{f:[[1,2],[3,4],[2,8],[4,1]][(X.jf+i)%4],n:2,sd:X.jf*7+i},1.4),{on:!zBusy(100+i),gl:1,first:1,party:1,box:i,bp:12});return}
 X.jb.forEach((b,i)=>{const r=[JBX[i]-26,222,JBX[i]+26,274],id=100+i,o=jOrder(X,b[1]),M=jMiss(b,X),w=zBusy(id);
  if(b[0]===1&&rdy&&M.includes(H.d))add(103+i,r,'e','Put '+(H.d>3?'the ':'')+zLow(H.d)+' in box '+(i+1),()=>{if(send(i,28)==='put')sfx('ingredient_pop')},{on:1,gl:1,first:.5+(i===jPin&&!asBot?.3:0),box:i,bp:12});
  else if(b[0]===1&&!h&&o&&!o[8]&&!M.length)add(id,r,'f','Pack bento '+(i+1),()=>{const o=jOrder(X,b[1]);if(!o)return;work(id,['pack'],q=>{if(send(3+i,28,q)==='pack')sfx('oven_ding',.5);else zGone()},{f:jFoods(o),n:Math.min(4,(X.ji<2?2:3)+(S.df>1?1:0)-(S.df<1&&X.ji>1?1:0)),sd:o[1]},1.8)},{on:!w,gl:1,first:.7,box:i,bp:11});
  else if(b[0]===2&&h==='c')add(106+i,r,'e',X.jw.length>2?'The cart is full':'Load bento '+(i+1)+' on the cart',()=>{if(send(44+i,28)==='put')sfx('ingredient_pop')},{on:X.jw.length<3,gl:X.jw.length<3,first:.8,box:i});
  else if(b[0]===2&&!h)add(106+i,r,'e','Take bento '+(i+1),()=>{if(send(6+i,28)==='take')sfx('ingredient_pop')},{on:1,gl:1,first:.5,box:i,bp:X.jp===2?o?11.6:0:!jEasy(X)&&X.jw.length<3?6:0})});
 if(H.k==='e')add(109,[JBX[0]-26,222,JBX[2]+26,274],'e','Put the boxes on the table',()=>{if(send(10,28)==='put')sfx('ingredient_pop')},{on:1,gl:1,first:1,box:3,bp:12});
 const none=jNoBox(X),wait=X.jb.filter(b=>!b[0]&&jMiss(b,X).length).length;if(!h&&!jEasy(X))add(30,B,'e',none?'Take '+(none>1?none+' empty boxes':'an empty box'):'Empty boxes: the table is full',()=>{if(!none)return aNo('There is a box in every place already');if(send(9,28)==='take')sfx('ingredient_pop')},{on:none>0,gl:wait>0,at:[566,296],bp:none&&!Object.values(S.P).some(p=>p.h[0]==='e')?wait?12+wait:none>2?6:0:0});
 /* salmon: from the ice box to the grill, flip it, take it off. Everything here is E */
 const free=jFree2(X),raw=H.k==='f'&&H.d===1&&!rdy;
 if(!h&&jNeed(1,X)>0){const ok=free.length>jRaw(X);add(49,ZST[2][6].r,'e',ok?'Take a salmon':'The grill is full',()=>{if(!ok)return aNo('Both places on the grill are taken');const r=send(1,20);if(r==='take')sfx('ingredient_pop');else zGone()},{on:ok,gl:ok,dish:1,bp:ok?6+jUrge(1,X):0})}else if(!h)add(49,ZST[2][6].r,'e','Salmon',()=>aNo('Nobody needs more salmon now'),{on:0});
 JLX.forEach((x,i)=>{const g=X.kg[i],r=[x-20,304,x+20,352];
  if(!g.length){if(raw)add(50+i,r,'e','Lay the salmon on the grill',()=>{if(send(60+i,28)==='lay')sfx('sizzle',.4)},{on:1,gl:1,first:1,lane:i,bp:12});return}
  if(g[0]===3)return add(53+i,r,'e','Throw the burnt salmon away',()=>{if(send(66+i,28)==='out')sfx('whoosh',.3)},{on:1,gl:1,first:h?0:1.2,lane:i,bp:h?0:9});
  if(g[1]<KGR[0])return add(53+i,r,'e',g[0]===1?'Not golden yet':'The other side needs a moment',()=>aNo('Not golden yet. Wait a little'),{on:0});
  if(g[0]===1)add(53+i,r,'e','Flip the salmon',()=>{const q=send(62+i,28);if(q==='flip'||q==='perfect'){sfx('sizzle',.7);sfx('whoosh',.35);if(q==='perfect')sfx('correct',.5);aHit=1}},{on:1,gl:1,first:h&&!raw?.5:1.4,lane:i,bp:11});
  else if(!h)add(50+i,r,'e','Take the salmon off',()=>{if(send(64+i,28)==='take')sfx('ingredient_pop')},{on:1,gl:1,first:1.4,lane:i,bp:11.5});
  else add(50+i,r,'e','Free your hands to take the salmon',()=>aNo('Free your hands first'),{on:0})});
 /* the windows */
 if(X.jp===2)for(const o of X.jo){const x=JWN[o[0]],F=jKey(jFoods(o)),r=[x-22,166,x+22,180];
  if(h[0]==='@'){const ok=jKey(jWrap(h))===F;add(110+o[0],r,'e',ok?'Give it to window '+(o[9]+1):'Window '+(o[9]+1)+' asked for something else',()=>{const q=send(20+o[0],28);if(q==='serve'){sfx('dish_complete');sfx('coin_reward',.4)}else if(q==='wrong')sfx('oops',.4)},{on:1,gl:ok,first:ok?1+(jSlot(h)===o[9]?.3:0):0,win:o[0],bp:ok?13+(1-o[2]/o[3])+(jSlot(h)===o[9]?1:0):0})}
  if(h==='c'&&X.jw.some(b=>jKey(b.slice(2))===F))add(110+o[0],[x-24,166,x+66,206],'e','Hand over bento '+(o[9]+1),()=>{if(send(30+o[0],28)==='serve'){sfx('dish_complete');sfx('coin_reward',.4)}},{on:1,gl:1,first:1.2,win:o[0]})}
 /* the cart comes with the third train */
 if(jEasy(X))return;const cr=[X.jx-34,X.jy-14,X.jx+48,X.jy+2];if(h[0]==='@'&&X.jw.length<3)add(118,cr,'e','Put it on the cart',()=>{if(send(40,28)==='put')sfx('ingredient_pop')},{on:1,gl:X.jp!==2,first:.2,cart:1,bp:X.jp===2?4:8});
 if(!h&&!Object.values(S.P).some(p=>p.h==='c'))add(119,cr,'f','Push the cart',()=>{if(send(41,28)==='take'){const x=clamp(X.jx+44,60,628);me.x=x;me.y=clamp(X.jy-2,178,206);sfx('ui_tap',.4)}},{on:1,gl:X.jw.length>0&&X.jp===2,first:-.2,cart:1});
 if(!h&&X.jw.length)add(118,cr,'e','Take a bento from the cart',()=>{if(send(43,28)==='take')sfx('ingredient_pop')},{on:1,gl:0,first:-.3,cart:1,bp:X.jp===2&&X.jw.some(b=>X.jo.some(o=>jKey(jFoods(o))===jKey(b.slice(2))))?11.4:0})}
/* the host keeps the cart with the chef who pushes it */
const jCart=X=>{const i=Object.keys(S.P).find(i=>S.P[i].h==='c');if(!i)return;const a=zAt(i);if(a){X.jx=clamp(a[0]-44,14,584);X.jy=clamp(a[1]+2,178,210)}};
/* ───────── the open bento: which one the card shows, and what to do next for it. Only on this player's screen ───────── */
let jPin=0,jPinO=-1,jPinK=false;
const JACT=['Cook the rice','Take a salmon','Roll the egg','Fry the shrimp','Make the rolls','Get the broccoli','Get the pickles','Get the beans','Get the lotus root'];
const jOpenB=i=>{const o=jSl(S.Z,i);if(!o)return aNo('No passenger has number '+(i+1)+' now');jPin=i;jPinO=o[1];jPinK=true;sfx('ui_tap',.4)};
/* st the step 1 to 3, tx the instruction, R the place that glows, L a dotted line from there to where the food goes, wait: nothing to do here */
function jWay(i){const X=S.Z,h=aHand(),H=zH(h),o=jSl(X,i),b=X.jb[i],bx=[JBX[i]-25,221,JBX[i]+25,254],box=[JBX[i],258],win=o?[JWN[o[0]],160]:null,wr=o&&[JWN[o[0]]-25,82,JWN[o[0]]+25,120],stn=k=>{const s=ZST[2].find(s=>s.k===k).r;return[s[0],297,s[2],340]},from=k=>{const s=ZST[2].find(s=>s.k===k).r;return[(s[0]+s[2])/2,292]};
 if(X.tm>=JLAST)return X.jl||X.jf>=jGoal(X)?{st:0,tx:'What a feast!',wait:1}:{st:2,tx:'Pack the party bento together',R:[82,216,246,256]};
 if(h==='c')return X.jw.length?X.jp===2?{st:3,tx:'Push the cart to the windows',R:wr}:{st:3,tx:'Wait for the train',wait:1}:{st:3,tx:'Load bentos on the cart',R:X.jb.some(b=>b[0]===2)?[JBX[0]-26,221,JBX[2]+26,254]:null,wait:!X.jb.some(b=>b[0]===2)};
 if(H.k==='e')return{st:2,tx:'Put the boxes on the table',R:[JBX[0]-26,221,JBX[2]+26,254]};
 if(h[0]==='@'){const q=X.jo.find(o=>jKey(jFoods(o))===jKey(jWrap(h))&&o[9]===jSlot(h))||X.jo.find(o=>jKey(jFoods(o))===jKey(jWrap(h)));if(!q)return{st:3,tx:'Nobody here wants this one',R:jEasy(X)?null:[X.jx-36,X.jy-34,X.jx+36,X.jy+2],wait:jEasy(X)};if(X.jp!==2)return jEasy(X)?{st:3,tx:'Wait for the train',wait:1}:{st:3,tx:'Put it on the cart',R:[X.jx-36,X.jy-34,X.jx+36,X.jy+2]};return{st:3,tx:'Give it to window '+(q[9]+1),R:[JWN[q[0]]-25,82,JWN[q[0]]+25,120],i:q[9]}}
 /* the grill does not wait: what is golden comes first, unless a teammate with free hands stands there already */
 const gl=j=>[JLX[j]-21,300,JLX[j]+21,320],gt=j=>X.kg[j][0]===3?'Throw the burnt salmon away':X.kg[j][0]===1?'Flip the salmon':'Take the salmon off',hot=[0,1].filter(j=>X.kg[j].length&&X.kg[j][0]<3&&X.kg[j][1]>=KGR[0]).sort((a,b)=>X.kg[b][1]-X.kg[a][1])[0],bad=[0,1].find(j=>X.kg[j][0]===3),free=jFree2(X);
 if(h.startsWith('f11')){const j=free.sort((a,b)=>Math.abs(JLX[a]-me.x)-Math.abs(JLX[b]-me.x))[0]??bad;return j===undefined?{st:1,tx:'Wait for a place on the grill',wait:1,d:1}:{st:1,tx:X.kg[j].length?gt(j):'Lay it on the grill',R:gl(j),d:1}}
 if(!h&&hot!==undefined&&!peers().some(p=>!p.me&&S.P[p.id]&&!S.P[p.id].h&&zDistTo(p.p,gl(hot))<Math.min(40,zDist(gl(hot)))))return{st:1,tx:gt(hot),R:gl(hot),d:1};
 if(H.k==='f'){const s=zStep(h);if(s){const t=[i,0,1,2].find(j=>jMiss(X.jb[j],X).includes(H.d))??i;return{st:1,tx:JACT[H.d],R:stn(s[0]),d:H.d,i:t,L:[from(s[0]),[JBX[t],258]]}}const t=[i,0,1,2].find(j=>X.jb[j][0]===1&&jMiss(X.jb[j],X).includes(H.d));if(t!==undefined)return{st:2,tx:'Put '+(H.d>3?'the ':'')+zLow(H.d)+' in box '+(t+1),R:[JBX[t]-25,221,JBX[t]+25,254],i:t,d:H.d};const f=X.sp.findIndex(e=>!e.length);return{st:0,tx:'Save it for later',R:f>=0?[ZSP[2][f][0]-24,ZSP[2][f][1]-15,ZSP[2][f][0]+24,ZSP[2][f][1]+15]:null}}
 if(!o)return{st:0,tx:X.jp===3||X.jp===0?'The next train is coming':'Wait for the next passenger',wait:1};
 if(b[0]===2)return X.jp===2?{st:3,tx:'Take bento '+(i+1),R:bx,L:[[JBX[i],214],win]}:jEasy(X)?{st:3,tx:'Ready! Wait for the train',wait:1}:{st:3,tx:'Put it on the cart',R:bx,L:[[JBX[i],214],[X.jx,X.jy-10]]};
 if(o[8]){if(X.jw.some(b=>b[1]===i)&&X.jp===2)return{st:3,tx:'Take it from the cart',R:[X.jx-36,X.jy-34,X.jx+36,X.jy+2],L:[[X.jx,X.jy-34],win]};return{st:3,tx:'It is on its way',wait:1}}
 if(!b[0])return Object.values(S.P).some(p=>p.h[0]==='e')?{st:2,tx:'A new box is coming',wait:1}:{st:2,tx:'Get an empty box',R:stn('box'),L:[from('box'),box]};
 const M=jMiss(b,X);if(!M.length)return zBusy(100+i)?{st:2,tx:'Your team packs it',wait:1}:{st:2,tx:'Pack bento '+(i+1),R:bx};
 const s=X.sp.findIndex(e=>e.length&&M.includes(e[1]));if(s>=0)return{st:2,tx:'Take '+zLow(X.sp[s][1])+' from the mat',R:[ZSP[2][s][0]-24,ZSP[2][s][1]-15,ZSP[2][s][0]+24,ZSP[2][s][1]+15],d:X.sp[s][1],L:[[ZSP[2][s][0]-26,ZSP[2][s][1]],[JBX[2]+30,236]]};
 const full=free.length<=jRaw(X),d=M.find(d=>jNeed(d,X)>0&&!(d===1&&full));if(d===undefined){if(M.includes(1)&&bad!==undefined&&jNeed(1,X)>0)return{st:1,tx:gt(bad),R:gl(bad),d:1};return{st:1,tx:M.includes(1)&&X.kg.some(g=>g.length&&g[0]<3)?'The salmon is on the grill':'Your team brings the rest',wait:1}}const k=zD(d).st[0][0];return{st:1,tx:JACT[d],R:stn(k),d,L:[from(k),box]}}
/* which bento is open: the one the player chose, else the one that needs this player most */
function jAuto(){const X=S.Z;if(zC()!==2)return null;const o=X.jo.find(o=>o[1]===jPinO);if(!o)jPinK=false;else jPin=o[9];const w=o?jWay(jPin):null;
 if(jPinK&&w)return w;if(w&&!w.wait)return w.i>=0?jTo(w):w;
 const L=[...X.jo].sort((a,b)=>(a[2]/a[3])-(b[2]/b[3])||a[9]-b[9]);let r=null;for(const o of L){const w=jWay(o[9]);if(!w.wait){jPin=o[9];jPinO=o[1];return w.i>=0?jTo(w):w}r??=[o,w]}if(w)return w;if(r){jPin=r[0][9];jPinO=r[0][1];return r[1]}return jWay(jPin)}
const jTo=w=>{const o=jSl(S.Z,w.i);if(o){jPin=w.i;jPinO=o[1]}return w};
