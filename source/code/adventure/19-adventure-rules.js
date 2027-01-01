/* ===== Adventure: three days, one team, no rivals =====
   Day 1 gather food, Day 2 get everything ready, Day 3 cook for the big day.
   S.A is the whole game: i which part, p 0 intro 1 playing 2 done, t seconds left, tm seconds played. The host decides, and everyone else follows */
const ONE=()=>!!S&&(S.gm>3||TWG()),ADV=()=>!!S&&S.gm===5&&!!S.A;
const AST=[['gather',0,180],['wild',0,55],['sur',0,45],['cart',0,6],['prep',1,130],['cook',2,170],['feast',2,85],['party',2,9999]],ADAY=i=>i===0||i===4||i===5;
/* one free helper before each day */
const AUP=[[['Carabao helper','Carries food to the cart for you'],['Big net','Every fish counts as two'],['Fast shoes','Everyone runs faster, all three days']],
 [['Sharp knives','Shorter jobs at the tables'],['Tall ladder','Each decoration counts as two'],['Helper dog','Takes ready food to the shelf for you']],
 [['Food cart','Run much faster while you carry food'],['Hot coals','Shorter cooking jobs'],['Drummer','Guests wait longer']]];
const APAL=['Filipino village','Korean village','Japanese village'];
const AWILD=[{n:'Pull in the net',how:'Press the keys in the box one after the other, then E on the green ring. A wrong key lets the net slip!'},{n:'Dig up clams',how:'Ride your sled to a clam and press the four keys over it. Hurry, the sea is coming back!',goal:[8,14,19]},{n:'Dig bamboo shoots',how:'Walk to a shoot and press the four keys over it. If the boar comes, go near it and press E to scare it off!',goal:[6,10,14]}];
const ASUR=[{n:'A giant radish!',how:'Press the keys in the box one after the other, then E on the green ring. A wrong key and it slips back!'},{n:'Windy day!',how:'The chickens got out. Catch them with E and carry them to the pen',goal:[4,6,6]}];
const AFEAST=[{n:'Roast the lechon',how:'Fill it and sew it shut. Roast it together: one turns, one rakes, one brushes. Then carry it to the party',end:'The lechon is golden and crispy!'},{n:'Rice cake tower',how:'Pound the rice in turns, then work as one: cart, hook and balance. You swap jobs halfway',end:'What a tower of rice cakes!'},{n:'Cut the big tuna',how:'One pulls left, one pulls right, one catches the slices. You swap jobs halfway',end:'Fresh tuna for everybody!'}];
const ATB=[[60,176],[60,250],[420,176],[420,250],[240,264]],AUC=[[0,0,0],[30,20,25],[35,40,30]],AEND=[95,103,97];
const aNew=()=>({i:0,p:0,t:20,tm:0,n:1,c:0,h:3,u:[],v:{},g:[0,0,0,0,0,0,0,0,0,0],d:[0,0,0,0,0,0],dc:0,lp:0,fl:0,rs:0,fe:[0,0,0,0],nb:[0,0],m:0,f:0,bg:[0,0,0],bl:0,bt:-9,bk:-1,bm:0,it:[],ct:[],or:[],ot:0,oi:0,sv:0,up:0,tg:[],tb:[0,0,0,0,0],te:[0,0,0,0,0],um:0,rn:0,z:[],zn:0,fm:0,wn:0});
/* never trust what comes over the wire: the same shape as aNew, and only numbers */
const aNum=v=>typeof v==='number'&&isFinite(v)?clamp(v,-999,99999):0;
const aIn=x=>{const A=aNew();if(!x||typeof x!=='object')return A;for(const k in A){const w=A[k],v=x[k];if(typeof w==='number')A[k]=v===undefined?w:aNum(v);else if(Array.isArray(w))A[k]=arr(v,12).map(e=>Array.isArray(e)?e.slice(0,8).map(aNum):aNum(e))}
 A.tg=arr(x.tg,4).map(e=>arr(e,8).map(v=>Array.isArray(v)?v.slice(0,4).map(aNum):aNum(v)));for(const[k,l]of[['g',10],['d',6],['bg',3],['tb',5],['te',5]])while(A[k].length<l)A[k].push(0);A.i=int(A.i,0,7);A.p=int(A.p,0,2);A.n=int(A.n,1,3);if(x.v&&typeof x.v==='object')for(const i of Object.keys(x.v).slice(0,6))A.v[i.slice(0,64)]=int(x.v[i],0,3);return A};
const aR=v=>Array.isArray(v)?v.map(aR):typeof v==='number'?r2(v):v,aOut=A=>{const o={};for(const k in A)o[k]=aR(A[k]);return o};
/* the plan of this game: six dishes from one country, and the wild food on the farm. Everyone works it out from the same seed */
let aK='',aV=null;
function aM(){const k=S.sd+'.'+S.mx.join();if(k===aK)return aV;aK=k;const keep=TH,D=[],F=[],C=THEMES[S.mx[0]].cu,want=[];
 S.mx.forEach((ti,c)=>{TH=THEMES[ti];const a=[0,1,2].sort((x,y)=>rng(S.sd+c*97+x*31)-rng(S.sd+c*97+y*31)).slice(0,2).sort();
  for(const mi of a){const r=TH.menu[mi],st=steps(r).filter(k=>k.length===1),low=st.filter(k=>TH.ing[k.toUpperCase()]?.cut&&k!==k.toUpperCase()),cu=low.map(k=>k.toUpperCase()),w=cooks(r),wr0=w.find(m=>m.ty==='B'),late=wr0&&[...wr0.c].some(k=>digit(k)&&w.some(m=>m.d===k&&m.ty!=='B')),wr=late?null:wr0,jobs=[],T1={chop:0,shave:0};
   const first=cu.find(k=>wild(k))||cu[0];if(first)jobs.push({t:TH.ing[first].cut===1||TH.ing[first].cut==='chop'||TH.ing[first].cut==='shave'?0:1,item:first});{const two=cu.find(k=>k!==first);if(two&&!wr)jobs.push({t:/^(1|chop|shave)$/.test(TH.ing[two].cut)?0:1,item:two})}for(const m of w)if(wr&&m!==wr&&m.ty==='B'&&![...m.c].some(k=>digit(k)&&w.some(q=>q.d===k&&q.ty!=='B')))jobs.push({t:2,item:m.c,w:1});if(wr&&!jobs.some(j=>j.item===wr.c))jobs.push({t:2,item:wr.c,w:1});if(!jobs.length)jobs.push({t:1,item:st[0].toUpperCase(),mix:1});
   const hot=w.filter(m=>m.ty!=='B'),main=hot.filter(m=>!/^(cooked|boiled) (rice|noodles|egg)/.test(TH.out[m.d]?.n||'')).at(-1)||hot.at(-1);
   const raw=[...new Set(st.map(k=>k.toUpperCase()))];const cks=hot.map(m=>({ty:m.ty,c:m.c,d:m.d,n:TH.out[m.d]?.n,wr:late&&m.c.includes(wr0.d)?wr0.c:''})).sort((a,b)=>/broth/.test(b.n)-/broth/.test(a.n));D.push({ti,mi,n:r.n,k:r.k,jobs,cooks:cks,wl:late&&!cks.some(q=>q.wr)?wr0.c:'',cook:cks[0]||null,w:[],raw:raw.map(k=>TH.ing[k]?.n).filter(Boolean)});for(const k of raw)if(wild(k))want.push([TH.ing[k].n,ti,k,wild(k)[0],D.length-1])}});
 const max={crop:3,tree:2,egg:1,milk:1,fish:1},cnt={crop:0,tree:0,egg:0,milk:0,fish:0},add=(n,ti,k,w,need)=>{let j=F.findIndex(f=>f.n===n);if(j<0){if(cnt[w]>=max[w])return -1;cnt[w]++;j=F.push({n,ti,k,w,need:0,at:cnt[w]-1})-1}if(need)F[j].need=1;return j};
 for(const[n,ti,k,w,d]of want){const j=add(n,ti,k,w,1);if(j>=0)D[d].w.push(j)}
 /* every spot on the farm grows something, also when no dish needs it today */
 THEMES.forEach((t,ti)=>{if(t.cu!==C)return;TH=t;for(const k in t.ing){const w=wild(k);if(w&&(w[0]!=='tree'||!cnt.tree))add(t.ing[k].n,ti,k,w[0],0)}});
 TH=keep;return aV={C,D,F}}
const aD=i=>aM().D[int(i,0,5)],aF=i=>aM().F[int(i,0,aM().F.length-1)],aK0=()=>AST[S.A.i][0],aRad=()=>S.sd%2===0,aHas=(d,k)=>S.A.u[d]===k;
const aBeat=(X=S.A)=>{const k=AST[X.i][0];return k==='feast'||k==='wild'&&aM().C===0||k==='sur'&&aRad()};
const aGoal=f=>aM().F[f].need?[2,3,4][S.A.n-1]:1,aCap=d=>{const w=aD(d).w;return Math.min(4,w.length?1+Math.min(...w.map(f=>S.A.g[f])):3)},aTgt=d=>Math.min(aCap(d),AHARD()?2:S.A.n>1?2:1),AHARD=()=>S?.gm===5&&S.df===2,ASHORT={gather:.48,wild:.6,sur:.6,prep:.65,feast:.68},aLen=i=>AHARD()?Math.round(AST[i][2]*(AST[i][0]==='prep'&&S.A.n>1?.74:ASHORT[AST[i][0]]||1)):AST[i][2];
const aGoalN=()=>{const k=aK0(),C=aM().C;return k==='wild'?AWILD[C].goal?.[S.A.n-1]||0:k==='sur'?ASUR[1].goal[S.A.n-1]:0};
/* the beat: one note every so often. One chef gets a mix of both keys, in a team most chefs keep a steady F */
const aIv=()=>[.98,.86,.72][S.df],aBN=i=>Math.floor((aLen(i)-3.5)/aIv()),aBAt=k=>2.2+k*aIv();
const aRole=id=>Math.max(0,Object.keys(S.P).sort().indexOf(id)),aKeyAt=(k,r,n)=>n<2?rng(S.sd+k*37+S.A.i*11)<.4?'e':'f':r===0?k%2?'e':'f':'f';
const aOrder=()=>{const X=S.A,busy=Object.values(S.P).map(p=>/^[rpcd]\d/.test(p.h)?+p.h[1]:-1);for(const o of[...X.or].sort((a,b)=>a[2]-b[2])){const j=busy.indexOf(o[1]);if(j>=0)busy.splice(j,1);else return o[1]}return-1};
const aNext=()=>{const X=S.A,hand=d=>Object.values(S.P).filter(p=>/^[rp]\d/.test(p.h)&&+p.h[1]===d).length;let b=-1,m=99;for(let d=0;d<6;d++){const n=X.d[d]+hand(d),v=n/Math.max(1,aTgt(d));if(n<aCap(d)&&v<m){m=v;b=d}}return b};
function aPay(X,n,x,y,s=0){X.c=Math.round(X.c+n);X.z.push([++X.zn,Math.round(n),x,y,s]);if(X.z.length>5)X.z.shift()}
/* what a chef does. st says to what, q how well. 26 pick a helper, 28 food picked, 29 put down, 30 on the beat, 31 the rest */
function aAct(S,id,st,kd,q){const X=S.A,p=S.P[id];if(!X||!p||S.ph!=='p')return'';
 const ids=Object.keys(S.P).sort(),bit=1<<Math.max(0,ids.indexOf(id)),K=AST[X.i][0],h=p.h,me0=peers().find(o=>o.id===id)?.p,px=num(me0?.x,0,960,240),py=num(me0?.y,0,540,200),hold=(i,m)=>{p.h=i;p.q=mix(m,[0,0,bit])},drop=()=>{p.h='';p.q=[0,0,0]};
 if(kd===26){if(X.p===0&&ADAY(X.i)){const k=int(st,0,3);if(k<3&&X.c<AUC[AST[X.i][1]][k])return'no';X.v[id]=k}return'ok'}
 if(X.p!==1)return'';const M=aM();if(kd===27)return tAct(S,id,st,q);
 if(kd===30){
  if(K==='gather'){if(X.bg[0]<=0)return'no';X.bg[1]+=X.bl&&X.bl!==bit?2.4:AHARD()&&X.n>1?.35:1;X.bl=bit;return'pull'}
  if(!aBeat(X))return'no';if(st===152){const L=aList(X).length;X.m=Math.max(Math.floor(X.m*L+1e-6)/L,X.m-(AHARD()?.07:.03));return'slip'}X.m=Math.min(1,X.m+aGain(X,clamp(num(q,0,1,.5),.4,1)));X.f++;return'hit'}
 if(kd===28){const f=int(st,0,M.F.length-1);if(K!=='gather'||h)return'no';const gold=q>.93?1:0;if(X.u[0]===0){X.g[f]+=M.F[f].w==='fish'&&X.u[0]===1?2:1;aPay(X,gold?5:2,px,py-60,gold?1:0)}else hold('g'+f+gold,[q,1,bit]);return'take'}
 if(kd===29){
  if(st===0&&K==='gather'&&h[0]==='g'){const f=int(+h[1],0,M.F.length-1),gold=h[2]==='1';X.g[f]+=M.F[f].w==='fish'&&X.u[0]===1?2:1;aPay(X,gold?5:2,aFm().cart[0],aFm().cart[1]-60,gold?1:0);drop();return'put'}
  if(st===1&&K==='prep'&&h[0]==='p'){const d=int(+h[1],0,5);X.d[d]++;aPay(X,3,334,150);drop();return'put'}
  if(st===30&&h==='z0'){X.fm++;aPay(X,4,430,130);drop();return'put'}
  if(st===20){if(h==='l0'&&!ids.some(i=>i!==id&&S.P[i].h==='l0'))X.lp=0;if(h==='z0')X.it.push([clamp(px,30,400),clamp(py,160,250),0,0]);if(K==='cook'&&/^[pcd]/.test(h))X.d[int(+h[1],0,5)]++;drop();return'put'}
  if(st>=10&&st<15&&h[0]==='d'){const t=st-10,d=int(+h[1],0,5),j=X.or.findIndex(o=>o[0]===t&&o[1]===d);if(j<0)return'no';const o=X.or.splice(j,1)[0],hands=[1,2,4].filter(v=>p.q[2]&v).length,sum=(20+10*mark(p.q)+10*clamp(o[2]/o[3],0,1))*[1,1,1.2,1.4][hands];X.sv++;X.tb[t]=d+1;X.te[t]=AHARD()?3.5:6;aPay(X,sum,ATB[t][0],ATB[t][1]-50,hands>1?2:0);drop();return'serve'}
  return'no'}
 if(kd===31){
  if(st===0){if(X.ct[2]!==1)return'no';X.ct=[X.ct[0],X.ct[1],2,3];aPay(X,8,px,py-60);return'cat'}
  if(st===1){if(h||K!=='prep')return'no';const d=aNext();if(d<0)return'none';hold('r'+d+'0');return'take'}
  if(st===2&&h[0]==='r'&&K==='prep'){const d=int(+h[1],0,5),s=int(+h[2],0,3)+1,m=mix(p.q,[q,1,bit]);if(s<M.D[d].jobs.length)hold('r'+d+s,m);else if(X.u[1]===2){X.d[d]++;aPay(X,3,px,py-60);drop()}else hold('p'+d,m);return'chop'}
  if(st===3){if(K!=='wild'||!X.ct.length)return'no';X.ct[2]=1;X.ct[3]=6;aPay(X,2,px,py-60);return'boo'}
  if(st===4){if(h||K!=='prep')return'no';hold('k0');return'take'}
  if(st===5&&h==='k0'){X.dc=Math.min(8,X.dc+(X.u[1]===1?2:1));aPay(X,3,240,120);drop();return'hang'}
  if(st===6){if(h||K!=='prep'||X.lp>1||ids.filter(i=>S.P[i].h==='l0').length>1)return'no';X.lp=1;hold('l0');return'take'}
  if(st===7&&h==='l0'){if(AHARD()&&X.n>1&&ids.filter(i=>S.P[i].h==='l0').length<2)return'heavy';X.lp=2;X.dc=Math.min(8,X.dc+3);aPay(X,12,240,120,2);for(const i of ids)if(S.P[i].h==='l0')S.P[i].h='';return'hang'}
  if(st===72||st===73||st>=80&&st<85)return HRD()||HSOL()?hAct(X,st,bit,me0||{}):'no';
  if(st===8){if(h||K!=='cook')return'no';const d=aOrder();if(d<0)return'none';if(X.d[d]>0){X.d[d]--;hold('p'+d,[.8,1,0])}else hold('r'+d+'0');return'take'}
  if(st===9&&h[0]==='r'&&K==='cook'){hold('p'+h[1],mix(p.q,[q,1,bit]));return'chop'}
  if(st===10&&h[0]==='p'&&K==='cook'){const n=int(+h[2]||0,0,5)+1,m=mix(p.q,[q,1,bit]);hold(n<M.D[+h[1]].cooks.length?'p'+h[1]+n:'c'+h[1],m);return'chop'}
  if(st===11&&(h[0]==='c'||h[0]==='p')&&K==='cook'){hold('d'+h[1],mix(p.q,[q,1,bit]));return'chop'}
  if(st>=40&&st<45){if(!X.rn||X.um>>(st-40)&1)return'no';X.um|=1<<(st-40);aPay(X,2,ATB[st-40][0],ATB[st-40][1]-60);return'put'}
  if(st>=60&&st<66){const o=S.P[ids[st-60]];if(o&&o.h&&h&&HRD()&&hTake(p,o,ids[st-60])){const a=o.h,b=o.q;o.h=h;o.q=[...p.q];p.h=a;p.q=[...b];return'throw'}if(!o||o===p||o.h||!h||/^[lz]/.test(h))return'no';o.h=h;o.q=[...p.q];drop();return'throw'}
  if(st>=100&&st<112){const o=X.it[st-100];if(!o||o[2])return'no';if(K==='sur'){if(h)return'no';X.it.splice(st-100,1);hold('z0');return'take'}o[2]=1;o[3]=4;X.fm++;aPay(X,M.C===2?4:2,o[0],o[1]-30);return'dig'}}
 return''}
/* where food can come out of the ground */
const aSpot=(C,j,tide)=>{const u=rng(S.sd+j*131+7),v=rng(S.sd+j*77+3);return C===2?[Math.round(40+u*330),Math.round(150+v*66),0,0]:[Math.round(110+u*280),Math.round(Math.max(150,tide+24)+v*Math.max(8,252-Math.max(150,tide+24))),0,0]};
const aSpotF=(X,C,tide)=>{let b=null,m=-1;for(let k=0;k<9;k++){const o=aSpot(C,X.wn++,tide),d=Math.min(99,...X.it.filter(q=>q&&!q[2]).map(q=>Math.hypot(q[0]-o[0],(q[1]-o[1])*1.4)));if(d>m){m=d;b=o}if(d>44)break}return b};
const aTide=X=>110+clamp(X.tm/aLen(1),0,1)*112;
function aStart(S){const X=S.A,K=AST[X.i][0],M=aM();X.p=1;X.t=aLen(X.i);X.tm=0;X.n=clamp(Object.keys(S.P).length,1,3);X.m=0;X.f=0;X.fm=0;X.it=[];X.ct=[];X.bk=-1;X.bm=0;X.bt=-9;X.bl=0;X.bg=[0,0,0];X.fe=[0,0,0,0];X.nb=[0,0];for(const b of bots){b.nx=undefined;b.hold=0}
 for(const i in S.P){S.P[i].h='';S.P[i].q=[0,0,0]}
 if(K==='wild'&&M.C){X.wn=0;for(let j=0;j<(M.C===2?5:7);j++)X.it.push(aSpotF(X,M.C,110));if(M.C===2)X.ct=[420,200,0,3]}
 if(K==='sur'&&!aRad())X.it=[[300,170,0,0],[296,222,0,0],[186,206,0,0],[150,232,0,0],[340,244,0,0],[90,186,0,0]].slice(0,aGoalN());
 if(K==='prep')X.lp=0;if(K==='cook'){X.or=[];X.ot=1;X.rn=0;X.um=0}}
function aDone(S){const X=S.A,K=AST[X.i][0],M=aM();X.p=2;X.t=K==='cart'?.1:3.4;X.wn=0;for(const i in S.P){S.P[i].h='';S.P[i].q=[0,0,0]}
 if(K==='gather')X.wn=M.F.every((f,j)=>X.g[j]>=aGoal(j))?1:0;if(K==='prep')X.wn=[0,1,2,3,4,5].every(d=>X.d[d]>=aTgt(d))?1:0;if(K==='wild'&&M.C||K==='sur'&&!aRad())X.wn=X.fm>=aGoalN()?1:0;
 if(aBeat(X)){X.wn=X.m>=.8?1:0;const n=Math.round(X.m*(K==='feast'?80:25));aPay(X,n,240,120)}else if(X.wn)aPay(X,20,240,120);if(K==='cook')X.wn=X.h>0?1:0;if(K==='feast')X.te[0]=X.m;if(AHARD()&&!X.wn&&/^(gather|wild|sur|prep|feast)$/.test(K))X.h=Math.max(0,X.h-1);if(AHARD()&&X.h<=0){X.fl=1;X.wn=0;X.t=8}else if(AHARD()&&K!=='cart')X.t=4.6}
function aStars(){const X=S.A;return 1+(X.te[0]>=.8?1:0)+(X.up<=1&&X.sv>=[4,7,10][X.n-1]?1:0)}
function aTick(S,dt,host){const X=S.A;S.t=600;
 if(S.ph==='c'){S.cd-=dt;if(S.cd<=0&&host)S.ph='p';return}
 if(S.ph!=='p')return;const K=AST[X.i][0],M=aM();
 if(X.p!==1){X.t-=dt;const hum=Object.keys(S.P).filter(i=>i[0]!=='~');
  if(host&&X.p===0&&ADAY(X.i)&&hum.length&&hum.every(i=>X.v[i]!==undefined))X.t=Math.min(X.t,2.2);
  if(!host||X.t>0)return;
  if(X.p===0){if(ADAY(X.i)){const n=[0,0,0,0];for(const i in X.v)n[X.v[i]]++;const m=Math.max(...n),day=AST[X.i][1],w=m?n.indexOf(m):day?3:Math.floor(Math.random()*3);X.u[day]=w<3&&X.c>=AUC[day][w]?(X.c-=AUC[day][w],w):-1;X.v={}}aStart(S)}
  else if(X.fl){const n=X.rs+1;S.A=aNew();S.A.rs=n;S.A.t=22;for(const i in S.P){S.P[i].h='';S.P[i].q=[0,0,0]}return}else{X.i++;X.p=0;X.t=ADAY(X.i)?22:8;if(AST[X.i][0]==='cart'||AST[X.i][0]==='party')aStart(S)}return}
 if(K==='party')return;X.t=Math.max(0,X.t-dt);X.tm+=dt;
 const ps=host?peers().filter(o=>S.P[o.id]).map(o=>[num(o.p.x,0,960,240),num(o.p.y,0,540,200)]):[],near=(x,y)=>ps.reduce((b,q)=>{const d=Math.hypot(q[0]-x,q[1]-y);return d<b[0]?[d,q]:b},[1e9,null]);let end=X.t<=0;
 if(K==='gather'){if(X.bg[0]>0){X.bg[0]-=dt;const need=X.n>1?20:15;if(host&&X.bg[1]>=need){X.bg=[0,0,0];const f=M.F.findIndex(f=>f.w==='fish');if(f>=0)X.g[f]+=2;aPay(X,15,...aFm().fat,2)}else if(X.bg[0]<=0)X.bg=[0,0,0]}else if(host&&(X.tm>34&&X.tm-dt<=34||X.tm>(AHARD()?62:88)&&X.tm-dt<=(AHARD()?62:88))){X.bg=[16,0,0];X.bl=0}
  if(host&&M.F.every((f,j)=>X.g[j]>=aGoal(j)))end=true}
 if(host&&aBeat(X))tTick(S,dt);if(aBeat(X)&&X.m>=1)end=true;
 if(K==='wild'&&M.C){const tide=aTide(X);if(host){X.it.forEach((o,j)=>{if(o[2]){o[3]-=dt;if(o[3]<=0)X.it[j]=aSpotF(X,M.C,tide)}else if(M.C===1&&o[1]<tide+6)X.it[j]=aSpotF(X,1,tide)});
   if(M.C===2&&X.ct.length){const b=X.ct;b[3]-=dt;if(b[2]){b[0]=Math.min(424,b[0]+90*dt);if(b[3]<=0)b[2]=0}else if(b[3]<=0){let bd=1e9,t=-1;X.it.forEach((o,j)=>{const d=Math.hypot(o[0]-b[0],o[1]-b[1]);if(!o[2]&&d<bd){bd=d;t=j}});if(t>=0){const o=X.it[t],v=(20+S.df*7)*dt;if(bd<10){o[2]=1;o[3]=5;b[3]=1.5}else{b[0]+=(o[0]-b[0])/bd*v;b[1]+=(o[1]-b[1])/bd*v}}}}
   if(X.fm>=aGoalN())end=true}}
 if(K==='sur'&&!aRad()&&host){for(const o of X.it){const[d,q]=near(o[0],o[1]);let vx,vy;if(d<44&&q){vx=(o[0]-q[0])/d*58;vy=(o[1]-q[1])/d*58}else{const a=rng(S.sd+Math.floor(X.tm/1.4)*17+Math.round(o[3]))*6.28;if(!o[3])o[3]=1+Math.floor(Math.random()*99);vx=Math.cos(a)*24;vy=Math.sin(a)*18}o[0]=clamp(o[0]+vx*dt,24,404);o[1]=clamp(o[1]+vy*dt,170,254)}if(X.fm>=aGoalN())end=true}
 if(K==='prep'){if(X.ct.length){const c=X.ct;if(c[2]===2){c[3]-=dt;if(c[3]<=0)X.ct=[]}else if(c[2]===1){c[3]+=dt;const P=[[470,226],[340,220],[200,216],[130,232],[300,258],[320,218],[160,212],[-20,226]],u=c[3]/2.1,i=Math.floor(u),f=u-i;if(i>=P.length-1){if(host){X.ct=[];X.c=Math.max(0,X.c-5);X.z.push([++X.zn,-5,40,180,3])}}else{c[0]=P[i][0]+(P[i+1][0]-P[i][0])*f;c[1]=P[i][1]+(P[i+1][1]-P[i][1])*f}}}else if(host&&X.tm>42&&X.tm-dt<=42)X.ct=[470,226,1,0];else if(host&&AHARD()&&X.tm>74&&X.tm-dt<=74)X.ct=[470,226,1,0];
  if(host&&X.dc>=8&&[0,1,2,3,4,5].every(d=>X.d[d]>=aTgt(d)))end=true}
 if(K==='cook'){for(let t=0;t<5;t++)if(X.tb[t]){X.te[t]-=dt;if(X.te[t]<=0)X.tb[t]=0}
  for(const o of X.or)o[2]-=dt*(X.rn&&!(X.um>>o[0]&1)?2:1);
  if(host){if(X.tm>58&&X.tm-dt<=58){X.rn=1;X.um=0}if(X.tm>98&&X.tm-dt<=98){X.rn=0;X.um=0}
   X.or=X.or.filter(o=>{if(o[2]>0)return true;X.h=Math.max(0,X.h-1);X.up++;X.z.push([++X.zn,0,ATB[int(o[0],0,4)][0],ATB[int(o[0],0,4)][1]-50,4]);return false});
   X.ot-=dt;const free=[0,1,2,3,4].filter(t=>!X.tb[t]&&!X.or.some(o=>o[0]===t)),most=(AHARD()?[3,4,4]:[2,3,5])[X.n-1];if(X.t>(AHARD()?16:22)&&free.length&&X.or.length<most&&(X.ot<=0||!X.or.length)){const j=X.oi++,t=free[Math.floor(rng(S.sd+j*53)*free.length)],part=Math.min(2,Math.floor(X.tm/aLen(5)*3.4)),d=part*2+(rng(S.sd+j*71)<.5?0:1),w=([85,68,[35,46,48][X.n-1]][S.df]+9*Math.max(0,M.D[d].cooks.length-1))*(X.u[2]===2?1.4:1);X.or.push([t,d,w,w,j]);X.ot=(AHARD()?[9.5,9.6,9.4]:[15,10,7])[X.n-1]*[1.15,1,1][S.df]}
   if(X.h<=0||X.t<(AHARD()?16:22)&&!X.or.length)end=true}}
 hTick(S,dt,host);if(host&&end)aDone(S)}
