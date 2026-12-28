/* ===== Feast: one team, no rivals, cook and serve at the same time (Jay, Dec 27) =====
   S.Z is the whole game, like S.A in Adventure. The host decides and everyone follows. The stage is 640 by 360.
   In somebody's hands: f, then the dish, then how many stations are done, then the portions of rice. k hot charcoal, b side dishes, x dirty plates, l the lechon */
const FEA=()=>!!S&&S.gm===6&&!!S.Z;
const FLEN=420,FT={two:135,team:240,rush:285,last:375};
const zNew=()=>({p:0,t:20,tm:0,n:1,h:0,sv:0,lo:0,fi:0,ev:0,et:0,z:[],zn:0,o:[],nx:[],oi:0,ot:3,rd:{},sp:[[],[],[]],
 co:[0,0,0],gr:[[],[],[],[],[],[]],sb:[3,3,3,3,3,3,3,3,3],tb:[[],[],[]],
 bt:Array.from({length:14},()=>[]),dp:0,pl:6,tu:0,ts:0,ea:[],
 lf:[0,0,0,0,0],ri:[0,0,0,0,0],fd:[[],[],[],[],[]],lr:0,lc:0,ls:0});
const zNum=v=>typeof v==='number'&&isFinite(v)?clamp(v,-999,99999):0,zDeep=(v,d=0)=>Array.isArray(v)?d>2?0:v.slice(0,16).map(e=>zDeep(e,d+1)):zNum(v);
const zIn=x=>{const A=zNew();if(!x||typeof x!=='object')return A;for(const k in A){const w=A[k],v=x[k];if(v===undefined)continue;if(typeof w==='number')A[k]=zNum(v);else if(Array.isArray(w)&&Array.isArray(v)){const q=zDeep(v),deep=/^(sp|gr|tb|bt|fd|o|z|ea|nx)$/.test(k);A[k]=(deep?q.map(e=>Array.isArray(e)?e:[]):q.map(e=>Array.isArray(e)?0:e));if(!/^(o|z|nx|ea)$/.test(k)){A[k]=A[k].slice(0,w.length);while(A[k].length<w.length)A[k].push(deep?[]:0)}}}
 A.p=int(A.p,0,2);A.n=int(A.n,1,3);if(x.rd&&typeof x.rd==='object')for(const i of Object.keys(x.rd).slice(0,6))A.rd[i.slice(0,64)]=1;return A};
const zOut=A=>{const o={};for(const k in A)o[k]=aR(A[k]);return o};
const zC=()=>THEMES[S.mx[0]].cu;
/* the places to work: k name, r how far it reaches, n how many chefs fit, w what the sign says and where */
const ZST=[
 [{k:'fire',r:[166,202,268,245],n:1,w:'Roasting fire'},{k:'pot',r:[163,118,229,168],n:1,w:'Rice pot'},{k:'pan',r:[259,118,317,168],n:1,w:'Frying pan'},{k:'grill',r:[344,117,444,168],n:2,w:'Charcoal grill'},{k:'prep',r:[290,218,390,244],n:2,w:'Prep table',mid:1},{k:'halo',r:[452,118,504,168],n:2,w:'Halo-halo table'}],
 [{k:'coal',r:[22,60,84,102],n:3,w:'Fire pit'},{k:'meat',r:[160,60,280,102],n:3,w:'Meat'},{k:'side',r:[356,60,480,102],n:3,w:'Side dishes'},{k:'mush',r:[556,60,628,102],n:2,w:'Mushrooms'},{k:'prep',r:[154,146,218,170],n:2,w:'Prep table',mid:1},{k:'stove',r:[399,142,487,170],n:2,w:'Clay pot stove'},{k:'jars',r:[4,322,96,350],n:2,w:'Kimchi jars'}],
 [{k:'cut',r:[140,235,300,275],n:2,w:'Cutting table'},{k:'sink',r:[140,165,200,204],n:1,w:'Wash sink'},{k:'roll',r:[238,157,302,204],n:2,w:'Rolling board'},{k:'stove',r:[340,159,400,204],n:2,w:'Stove'},{k:'rice',r:[340,248,426,276],n:2,w:'Rice table',mid:1},{k:'drink',r:[440,161,500,204],n:2,w:'Drink stand'}]];
const zS=()=>ZST[zC()],zMid=()=>zS().findIndex(s=>s.mid),zSid=(k,i=0)=>10+zS().findIndex(s=>s.k===k)*4+i,zRect=(s,i)=>{const[a,b,c,d]=s.r;return s.v?[a,b+(d-b)*i/s.n,c,b+(d-b)*(i+1)/s.n]:[a+(c-a)*i/s.n,b,a+(c-a)*(i+1)/s.n,d]};
/* the menu. n the picture, l the name, st the way through the kitchen: a place, and the short jobs done there. last: the finale. raw: what it looks like on the way */
const ZD=[
 [{n:'Garlic rice',st:[['pot',['pgar','pric']]],raw:['#fff4d8','#e0a040']},{n:'Lumpia',st:[['prep',['lu0','lu2']],['pan',['pfry','pdip']]],raw:['#f8e4bc','#c8785a']},{n:'Grilled shrimp',st:[['grill',['pshr','pcal']]],raw:['#ff8a4c','#ffd0a4']},{n:'Grilled fish',st:[['prep',['pstf']],['grill',['pfis']]],raw:['#a8b8c8','#e2452f']},{n:'Lechon',st:[],raw:['#c8782c','#f0dcc0']},{n:'Salted egg and tomato',st:[['prep',['ptom','pegg','pmix']]],raw:['#e84428','#ffffff']},{n:'Grilled eggplant',st:[['grill',['pegp']],['prep',['ppel','padd']]],raw:['#3a2c30','#6a7c38']},{n:'Mango',st:[['prep',['pman','psco','popn']]],raw:['#ffc83c','#f0a02c']},{n:'Halo-halo',last:1,st:[['halo',['hbea','hice','htop']]],raw:['#d8f0fc','#6c3ca4']}],
 [{n:'Pork belly',st:[['meat',[]],['table',['scis']]],g:[7,15,22],raw:['#f08c88','#ffc8c4']},{n:'Short ribs',st:[['meat',[]],['table',[]]],g:[5.5,11,16],raw:['#c04a44','#f8ecd8']},{n:'Mushrooms and garlic',st:[['mush',[]],['prep',['kmus']],['table',[]]],g:[7,15,22],raw:['#fbecc8','#a86c3c']},{n:'Kimchi',st:[['jars',['kjar']],['prep',['kcut']]],raw:['#e0481c','#ffb878']},{n:'Scallion salad',st:[['prep',['kscl','ktos']]],raw:['#6cb838','#fff8e4']},{n:'Steamed egg',st:[['prep',['kwhi']],['stove',['kpuf']]],raw:['#ffd860','#fff4a8']},{n:'Kimchi jjigae',l:'Kimchi stew',st:[['prep',['kprk']],['stove',['kstw','ktof']]],raw:['#e0481c','#f0a090']},{n:'Kimchi fried rice',last:1,st:[['table',['krc','kfry','kegg']]],raw:['#fff6e8','#e8743c']},{n:'Boricha',l:'Barley tea',st:[['stove',['ktea','kpou']]],raw:['#b8742c','#e8b878']}],
 [{n:'Salmon sushi',l:'Salmon nigiri',st:[['cut',['jsal']],['rice',['jprs','jls']]],raw:['#ff9058','#ffe0c8']},{n:'Tuna nigiri',st:[['cut',['jtun']],['rice',['jprs','jlt']]],raw:['#c8283c','#f07080']},{n:'Shrimp nigiri',st:[['stove',['jbse','jopn']],['rice',['jlb']]],raw:['#fff0e4','#ff8c54']},{n:'Salmon roe sushi',st:[['rice',['jprs']],['roll',['jwrp','jroe']]],raw:['#fffaf2','#ff7418']},{n:'Cucumber roll',st:[['rice',['jcuc']],['roll',['jrol','jsix']]],raw:['#fffaf2','#6cc04a']},{n:'Edamame',st:[['stove',['jede','jdra','jslt']]],raw:['#7cd048','#357c24']},{n:'Miso soup',st:[['stove',['jmis','jmel']]],raw:['#c8873c','#fffaf0']},{n:'Yuzu soda',st:[['drink',['jice','jyuz','jsod']]],raw:['#fff0a0','#f8cc3c']},{n:'Matcha',last:1,st:[['drink',['jpow','jhot','chasen']]],raw:['#8cc04a','#4b4450']}]];
const zD=d=>ZD[zC()][int(d,0,8)],zN=d=>zD(d).l||zD(d).n,zLow=d=>zN(d).replace(/^[A-Z]/,c=>c.toLowerCase()),zFin=()=>ZD[zC()].findIndex(d=>d.last);
const zH=h=>({k:h[0]||'',d:int(+h[1]||0,0,8),s:int(+h[2]||0,0,5),u:int(+h[3]||0,0,3)}),zRdy=h=>{const q=zH(h);return q.k==='f'&&q.s>=zD(q.d).st.length},zStep=h=>{const q=zH(h);return q.k==='f'?zD(q.d).st[q.s]||null:null};
/* ───────── where the guests sit ───────── */
const ZTB=[122,320,518],ZJT=[156,216,282,344,410,470],ZPX=[126,223,320,417,514],ZPG=[[0,1],[2],[3,4],[5,6],[7,8]],ZPC=[[159,317],[320,317],[481,317],[105,208],[535,208]],ZPY=[186,268],zPt=s=>s<2?0:s<3?1:s<5?2:s<7?3:4;
/* seats: Korea two at each table, Japan 10 along the river (6 at the top, 2 on each side), Philippines 9 guests at 5 parts of the table: 3 in front, one on each side */
const zBub=s=>{const C=zC();return C===1?[[62,172],[214,238],[370,172],[412,238],[578,172],[612,238]][s]:C===2?s<6?[ZJT[s],62]:s<8?[[24,172],[43,252]][s-6]:[[616,172],[597,252]][s-8]:s<5?[ZPX[s],316]:[s<7?58:582,ZPY[(s-5)%2]-47]};
const zAct1=(t=S.Z.tm,n=S.Z.n)=>{const C=zC();if(C===1)return[0,1,2,3,4,5].filter(s=>t>=[0,FT.two,195][s>>1]);if(C===2)return t<FT.two?[0,1,2,3,4,5]:[0,1,2,3,4,5,6,7,8,9];return[1,0,2,3,4].slice(0,t<FT.two&&n<3?n+2:5)};
const zOpen=(t,X=S.Z)=>X.tm>=[0,FT.two,195][t];
/* ───────── the river: a closed loop, eight boats. The last one brings the empty plates back ───────── */
const ZRV=[[100,126],[540,126],[566,152],[566,302],[540,328],[100,328],[74,302],[74,152]],ZRL=ZRV.map((p,i)=>{const q=ZRV[(i+1)%8];return Math.hypot(q[0]-p[0],q[1]-p[1])}),ZRT=ZRL.reduce((a,b)=>a+b),ZSP=36;
const zBoat=(i,tm)=>{let d=((tm*ZSP+i*ZRT/8)%ZRT+ZRT)%ZRT;for(let k=0;k<8;k++){if(d<=ZRL[k]){const a=ZRV[k],b=ZRV[(k+1)%8],u=d/ZRL[k];return[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,k===0||k===4?0:1,k]}d-=ZRL[k]}return[100,126,0,0]};
const zSeatXY=s=>s<6?[ZJT[s],126]:s<8?[74,[222,264][s-6]]:[566,[222,264][s-8]];
/* ───────── what the kitchen still needs ───────── */
const zFly=(d,X=S.Z)=>{let n=0;for(const i in S.P){const q=zH(S.P[i].h);if(q.k==='f'&&q.d===d)n+=zC()===0&&d===0?1:1}for(const s of X.sp)if(s.length&&s[0]===1&&s[1]===d)n++;for(const b of X.bt)if(b.length&&b[0]===d+1)n++;for(const g of X.gr)if(g.length&&g[0]===d+1&&g[1]<4)n++;return n};
const zNeed=(d,X=S.Z)=>{const n=X.o.filter(o=>o[1]===d).length;if(zC()===0&&d===0){let u=0;for(const i in S.P){const q=zH(S.P[i].h);if(q.k==='f'&&q.d===0)u+=q.u||3}return Math.max(0,Math.ceil((n-u)/3))}return n-zFly(d,X)};
/* the orders somebody is already making: a green chef hat sits on their bubbles */
/* the three places for food that is ready, and who asks next: X.nx holds [seat, dish]. Only what a cloud shows is worth making early (Jay, Dec 28) */
const ZRS=[[403,425.5,448],[230,251.6,273.2],[438.5,462,485.5]],ZRY=[210,138,245],ZRR=[[392,218,460,244],[220,146,286,170],[428,248,498,276]],zSoon=()=>S.Z.nx.filter(e=>Array.isArray(e)&&e.length>1),zSoonD=d=>zSoon().some(e=>e[1]===d);
const zAsk=(d,X=S.Z)=>X.o.filter(o=>o[1]===d).length,zEarly=(X=S.Z)=>{let n=0;for(let d=0;d<9;d++)if(!(zC()===0&&d===0))n+=Math.max(0,zFly(d,X)-zAsk(d,X));return n};
/* may this dish be started before a guest asks: a cloud shows it, it can be finished in the kitchen, and there is a place left for it */
const zAhead=(d,X=S.Z)=>!zD(d).st.some(q=>q[0]==='table')&&zD(d).st.length>0&&zAsk(d,X)+X.nx.filter(e=>e[1]===d).length>zFly(d,X)&&zEarly(X)<3;
const zMade=()=>{const X=S.Z,M=new Set();for(let d=0;d<9;d++){let u=0;if(zC()===0&&d===0){for(const i in S.P){const q=zH(S.P[i].h);if(q.k==='f'&&q.d===0)u+=q.u||3}}else u=zFly(d,X)-X.sp.filter(e=>e.length&&e[1]===d).length;if(zD(d).last)for(const o of peers()){const w=num(o.me?me.w:o.p.w,-1,200,-1);if(zC()===1&&w>=116&&w<119)for(const e of X.o)if(e[1]===d&&e[0]>>1===w-116)M.add(e)}for(const o of X.o.filter(o=>o[1]===d).sort((a,b)=>a[2]-b[2]).slice(0,u))M.add(o)}return M};
/* the dish to start at a place: the order that runs out first. Then what a cloud shows */
const zPick=k=>{const X=S.Z,D=ZD[zC()],ok=d=>D[d].st[0]?.[0]===k&&zNeed(d)>0,o=[...X.o].sort((a,b)=>a[2]-b[2]).find(o=>ok(o[1]));if(o)return o[1];const n=zSoon().find(e=>D[e[1]].st[0]?.[0]===k&&zAhead(e[1]));return n?n[1]:-1};
const zPop=(X,n,x,y,k=0)=>{X.z.push([++X.zn,n,Math.round(x),Math.round(y),k]);if(X.z.length>6)X.z.shift()},zPay=(X,n,x,y,k=0)=>{X.h=Math.max(0,X.h+n);zPop(X,n,x,y,k)};
const zServe=(X,j,q)=>{const o=X.o[j],D=zD(o[1]),[x,y]=zBub(o[0]),h=3+(o[2]/o[3]>.5?1:0)+(mark(q)>=.75?1:0)+(D.last?2:0);X.o.splice(j,1);X.sv++;zPay(X,h,x,y-26,h>4?1:0)};
const zWalk=()=>S.Z.lc===1&&aHand2()==='l'?Object.keys(S.P).filter(i=>S.P[i].h[0]==='l').length>1?.95:.72:1,aHand2=()=>(S.P[meId]?.h||'')[0]||'';
const zLast=X=>X.t<62;
/* ───────── what a chef does. kd says what, st where, q how well ───────── */
function zAct(S,id,st,kd,q){const X=S.Z,p=S.P[id];if(!X||!p||S.ph!=='p')return'';const ids=Object.keys(S.P).sort(),bit=1<<Math.max(0,ids.indexOf(id)),h=p.h,H=zH(h),C=zC(),hold=(i,m)=>{p.h=i;if(m)p.q=m},drop=()=>{p.h='';p.q=[0,0,0]},f=(d,s,u='')=>'f'+d+s+u,more=()=>mix(p.q,[clamp(num(q,0,1,.5),0,1),1,bit]);
 if(kd===30){if(X.p===0){X.rd[id]=1;return'ok'}if(X.p===1&&X.ev===2&&C===2){X.tu++;return'hit'}return''}
 if(X.p!==1)return'';
 if(kd===20){const d=int(st,0,8);if(h)return'full';if(zNeed(d)<1&&!zAhead(d)&&host)return'none';if(C===2&&d===1&&X.ts>0){X.ts--;hold(f(1,1),[.9,1,0]);return'take'}hold(f(d,zD(d).st[0][1].length?0:1),[0,0,0]);return'take'}
 if(kd===21){const s=zStep(h);if(!s||s[0]==='table')return'no';hold(f(H.d,H.s+1,C===0&&H.d===0?3:''),more());return'done'}
 if(kd===22){const i=int(st,0,2);if(X.sp[i].length||!zRdy(h)||C===0&&(H.d===0||H.d===4))return'no';X.sp[i]=[1,H.d,H.s,H.u,...p.q];drop();return'put'}
 if(kd===23){const i=int(st,0,2),s=X.sp[i];if(!s.length||h)return'no';X.sp[i]=[];hold(f(s[1],s[2],s[3]||''),[s[4]||0,s[5]||0,s[6]||0]);return'take'}
 if(kd===24){if(!zRdy(h))return'no';const t=int(st,0,C===0?4:7),d=H.d;
  if(C===1){const j=X.o.findIndex(o=>o[0]>>1===t&&o[1]===d);if(j<0){if(X.o.some(o=>o[1]===d)||!zLast(X)&&zSoonD(d))return'no';zPay(X,1,ZTB[t],196);drop();return'serve'}if(d===3||d===4)X.sb[t*3+(d===4?0:1)]=3;else{X.tb[t].push([d+1,16]);if(X.tb[t].length>2)X.tb[t].shift()}zServe(X,j,p.q);drop();return'serve'}
  if(C===0){const j=X.o.findIndex(o=>zPt(o[0])===t&&o[1]===d);if(d===0){if(!X.lf[t]||X.ri[t]>2.2)return'no';X.ri[t]=3;if(j>=0)zServe(X,j,p.q);else zPay(X,1,ZPC[t][0],ZPC[t][1]-20);if(H.u>1)p.h=f(0,H.s,H.u-1);else drop();return'serve'}if(j<0){if(X.o.some(o=>o[1]===d)||!zLast(X)&&zSoonD(d))return'no';zPay(X,1,ZPC[t][0],ZPC[t][1]-20);drop();return'serve'}X.fd[t].push([d+1,30]);if(X.fd[t].length>4)X.fd[t].shift();zServe(X,j,p.q);drop();return'serve'}
  return'no'}
 if(kd===25){const i=int(st,0,13);if(!zRdy(h)||X.bt[i].length)return'no';if(X.pl<1)return'plates';X.pl--;X.bt[i]=[H.d+1,0,mark(p.q)];drop();return'put'}
 if(kd===26){if(h||X.dp<1)return'no';const n=Math.min(5,X.dp);X.dp-=n;hold('x'+n);return'take'}
 if(kd===27){if(H.k!=='x')return'no';X.pl+=int(+h[1],1,5);drop();return'wash'}
 if(kd===28&&C===1){
  if(st===0){if(h)return'no';hold('k0');return'take'}if(st<4){const t=st-1;if(H.k!=='k'||X.co[t]||!zOpen(t))return'no';X.co[t]=1;drop();zPay(X,1,ZTB[t],196);if(X.ev===1&&[0,1,2].every(i=>X.co[i]||!zOpen(i))){X.ev=0;zPay(X,8,320,190,3)}return'light'}
  if(st===4){if(h)return'no';hold('b0');return'take'}if(st<8){const t=st-5;if(H.k!=='b'||X.sb[t*3+2]>=3)return'no';X.sb[t*3+2]=3;drop();zPay(X,1,ZTB[t]+59,200);return'put'}
  if(st>=10&&st<13){const t=st-10,s=zStep(h);if(!s||s[0]!=='table')return'no';const g=t*2+(H.d===2?1:0);if(!X.co[t]||X.gr[g].length||X.gr[t*2][0]===8)return'no';X.gr[g]=[H.d+1,1,0,mark(p.q)];drop();return'lay'}
  const g=st%10,G1=X.gr[g];if(st>=20&&st<26){if(!G1?.length||G1[1]!==1)return'no';const T=zD(G1[0]-1).g;if(G1[2]<T[0]-.4&&host)return'raw';G1[3]=(G1[3]+(G1[2]<T[1]?1:.35))/2;G1[1]=2;G1[2]=0;return'flip'}
  if(st>=30&&st<36){if(!G1?.length||G1[1]!==2)return'no';const d=G1[0]-1,T=zD(d).g,j=X.o.findIndex(o=>o[0]>>1===g>>1&&o[1]===d);if(G1[2]<T[0]-.4&&host)return'raw';const m=(G1[3]*2+(G1[2]<T[1]?1:.35)+(q>0?q:.8))/4;X.gr[g]=[];if(j<0){zPay(X,1,ZTB[g>>1],196);return'serve'}X.tb[g>>1].push([d+1,16]);if(X.tb[g>>1].length>2)X.tb[g>>1].shift();zServe(X,j,[m,1,bit]);return'serve'}
  if(st>=40&&st<46){if(!G1?.length||G1[1]!==3)return'no';G1[3]++;if(G1[3]>=4){X.gr[g]=[];return'out'}return'press'}
  if(st>=50&&st<53){const t=st-50,j=X.o.findIndex(o=>o[0]>>1===t&&o[1]===7);if(j<0||!X.co[t])return'no';X.tb[t]=[[8,40]];zServe(X,j,[q,1,bit]);return'serve'}
  return'no'}
 if(kd===29&&C===0){
  if(st<5){if(X.lf[st])return'no';X.lf[st]=1;zPay(X,1,ZPC[st][0],ZPC[st][1]-14);return'leaf'}
  if(st===10){X.lr=Math.min(5,X.lr+1);return'turn'}
  if(st===11){if(h||X.lr<5||X.lc>1)return'no';if(ids.filter(i=>S.P[i].h[0]==='l').length>1)return'no';X.lc=1;hold('l0');return'take'}
  if(st===12){if(H.k!=='l')return'no';X.lc=2;for(const i of ids)if(S.P[i].h[0]==='l')S.P[i].h='';return'put'}
  if(st===13){if(X.lc!==2)return'no';X.lc=3;X.ls=[3,4,5][X.n-1];X.ev=0;zPay(X,8,340,182,3);return'done'}
  if(st===14){if(h||X.lc!==3||X.ls<1)return'no';X.ls--;hold(f(4,0),[.9,1,0]);return'take'}return'no'}
 if(kd===31){if(st===99){if(!h)return'no';if(H.k==='l'&&ids.filter(i=>S.P[i].h[0]==='l').length<2)X.lc=0;if(H.k==='x')X.dp+=int(+h[1],1,5);if(H.k==='f'&&H.d===4)X.ls++;drop();return'put'}
  const o=S.P[ids[st]];if(!o||o===p||o.h||!h||H.k==='l')return'no';o.h=h;o.q=[...p.q];drop();return'throw'}
 return''}
/* ───────── the clock and the guests. The host runs this, the others only let the clocks run ───────── */
const ZGOAL=[[[[65,110,135],[150,210,245],[225,300,345]],[[65,115,140],[170,235,275],[250,335,385]],[[65,105,130],[165,225,270],[265,360,410]]],[[[55,90,115],[110,155,180],[145,190,220]],[[55,90,115],[130,180,210],[175,235,270]],[[55,90,110],[135,190,225],[190,255,295]]],[[[45,75,90],[95,135,160],[140,185,210]],[[45,80,100],[110,150,180],[165,220,250]],[[50,85,105],[110,155,180],[175,235,270]]]],zGoals=()=>ZGOAL[zC()][S.df][S.Z.n-1],zStars=()=>zGoals().filter(g=>S.Z.h>=g).length;
const zCap=X=>X.n+1+(S.df>1&&X.n>1?1:0)+(X.n>1&&X.tm>=FT.rush&&X.tm<FT.last?1:0),zWait=(X,d)=>([125,70,52][S.df]+(zD(d).st.length>1?14:0)+(zC()===2?16:0)+(d===8&&zC()===2?0:0))*[1.3,1.08,1][X.n-1];
/* the next dish: a bag with everything on the menu, so nothing comes back too soon */
const zBag=X=>{const C=zC(),L=[0,1,2,3,4,5,6,7,8].filter(d=>!zD(d).last&&!(C===0&&(d===0||d===4)));const k=X.oi++,r=Math.floor(k/L.length);return[...L].sort((a,b)=>rng(S.sd+r*917+a*31)-rng(S.sd+r*917+b*31))[k%L.length]};
function zStart(X){X.p=1;X.t=FLEN;X.tm=0;if(zC()===0){const a=zAct1(0,X.n);X.lf=X.lf.map((_,k)=>a.includes(k)?0:1)}X.ot=4;X.pl=4+X.n*2;X.nx=[];for(const i in S.P){S.P[i].h='';S.P[i].q=[0,0,0]}for(const b of bots){b.path=null;b.job=null;b.go=-1;b.fresh=true}}
const zAdd=(X,s,d,m)=>X.o.push([s,d,m,m,++X.zn]);
const zFits=(X,s,d,list)=>{const C=zC();if(list.some(o=>o[0]===s))return false;if(C===1&&(list.some(o=>o[0]>>1===s>>1&&(o[1]===d||d<2&&o[1]<2))))return false;if(C===0&&s===2&&X.ri[1]<1.2)return false;return true};
/* keep the clouds filled: two, or three with three chefs */
function zClouds(X,L){const want=X.n>2?3:2;X.nx=X.nx.filter(e=>L.includes(e[0]));for(let g=0;X.nx.length<want&&g<8;g++){const d=zBag(X);if(X.nx.some(e=>e[1]===d))continue;const all=[...X.o,...X.nx],f=L.filter(s=>zFits(X,s,d,all));if(!f.length)continue;let s=f[Math.floor(rng(S.sd+X.oi*53+g)*f.length)];if(zC()===1&&(d===3||d===4)){const i=d===4?0:1;s=[...f].sort((a,b)=>X.sb[(a>>1)*3+i]-X.sb[(b>>1)*3+i])[0]}X.nx.push([s,d])}}
function zSpawn(X){const C=zC(),L=C?zAct1():zAct1().filter(k=>X.lf[k]).flatMap(k=>ZPG[k]),busy=X.o.map(o=>o[0]),fin=zFin();
 if(X.tm>=FT.last){X.nx=[];const most=C===1?3:[2,4,6][X.n-1];if(X.fi<most&&X.ot<=0){const S0=C===1?[0,2,4].filter(s=>!busy.includes(s)&&!X.o.some(o=>o[0]>>1===s>>1&&o[1]===fin)&&X.gr[s].length===0):L.filter(s=>!busy.includes(s));if(S0.length){zAdd(X,S0[Math.floor(rng(S.sd+X.fi*71)*S0.length)],fin,Math.max(20,X.t+3));X.fi++;X.ot=[7,3.5,2][X.n-1]}}return}
 if(X.t<62){X.nx=[];return}
 if(C===0){for(const k of zAct1()){if(!X.lf[k]||X.ri[k]>0||X.o.some(o=>o[1]===0&&zPt(o[0])===k)||X.o.filter(o=>o[1]===0).length>X.n)continue;const s=ZPG[k].find(s=>!busy.includes(s)&&!X.nx.some(e=>e[0]===s))??ZPG[k].find(s=>!busy.includes(s));if(s===undefined)continue;zAdd(X,s,0,zWait(X,0));busy.push(s)}
  if(X.ls+Object.values(S.P).filter(p=>p.h.startsWith('f4')).length>X.o.filter(o=>o[1]===4).length){const s=L.find(s=>!busy.includes(s)&&!X.nx.some(e=>e[0]===s))??L.find(s=>!busy.includes(s));if(s!==undefined){zAdd(X,s,4,zWait(X,4));busy.push(s)}}}
 const n=X.o.filter(o=>C||o[1]!==0&&o[1]!==4).length;zClouds(X,L);if(X.ot>0&&n>0||n>=zCap(X))return;
 const i=X.nx.findIndex(([s,d])=>zFits(X,s,d,X.o)&&!(C===1&&d<2&&X.gr[(s>>1)*2].length));if(i<0)return;const[s,d]=X.nx.splice(i,1)[0];if(C===1&&(d===3||d===4))X.sb[(s>>1)*3+(d===4?0:1)]=0;
 zAdd(X,s,d,zWait(X,d));const slow=X.tm<FT.two?1.35:X.tm<FT.team?1:X.ev?1.5:X.tm<FT.rush?1:.8;X.ot=[17,10.5,7.6][X.n-1]*[1.2,.86,.7][S.df]*slow}
function zTick(S,dt,host,wAt){const X=S.Z;S.t=600;if(S.ph==='c'){S.cd-=dt;if(S.cd<=0&&host)S.ph='p';return}if(S.ph!=='p')return;
 if(X.p===0){X.t=Math.max(0,X.t-dt);const hum=Object.keys(S.P).filter(i=>i[0]!=='~');if(host){X.n=clamp(Object.keys(S.P).length,1,3);if(hum.length&&hum.every(i=>X.rd[i]))X.t=Math.min(X.t,.6);if(X.t<=0)zStart(X)}return}
 if(X.p===2)return;X.t=Math.max(0,X.t-dt);X.tm+=dt;const C=zC(),at=t=>X.tm>=t&&X.tm-dt<t,burn=[.8,1,1.25][S.df];X.ot-=dt;
 const coming=C===2?X.o.map(o=>o[1]).filter(d=>X.bt.some(b=>b[0]===d+1)):[];
 for(const o of X.o){let k=1;if(C===2){const i=coming.indexOf(o[1]);if(i>=0){k=.35;coming.splice(i,1)}}if(C===1){if(X.gr.some((g,i)=>g[0]===o[1]+1&&i>>1===o[0]>>1&&g[1]<3))k=.6;if(X.sb[(o[0]>>1)*3+2]<=0)k*=1.2}if(C===0&&X.ri[zPt(o[0])]<=0&&o[1]!==0&&X.lf[zPt(o[0])])k=1.2;if(zD(o[1]).last)k=1;o[2]-=dt*k}
 if(C===1){X.gr.forEach((g,i)=>{if(!g.length||g[1]>2||!X.co[i>>1])return;let busy=false;for(const id in S.P)if(wAt(id)===110+i)busy=true;if(busy)return;g[2]+=dt*burn;if(host&&g[2]>zD(g[0]-1).g[2]){g[1]=3;g[2]=0;g[3]=0;const q=ZTB[i>>1];zPop(X,0,q,196,5)}});for(let t=0;t<3;t++)if(zOpen(t)){X.sb[t*3+2]=Math.max(0,X.sb[t*3+2]-dt/[46,30,24][X.n-1]);for(const j of[0,1])X.sb[t*3+j]=Math.max(X.o.some(o=>o[0]>>1===t&&o[1]===4-j)?0:.6,X.sb[t*3+j]-dt/40)}
  for(const L of X.tb){for(const e of L)e[1]-=dt;while(L.length&&L[0][1]<=0)L.shift()}}
 if(C===0){for(let k=0;k<5;k++){if(X.lf[k]&&X.ri[k]>0)X.ri[k]=Math.max(0,X.ri[k]-dt*(.75+rng(S.sd+k*19+Math.floor(X.tm/60))*.6)/([44,37,32][S.df]*[1.7,1.2,1][X.n-1]));const L=X.fd[k];for(const e of L)e[1]-=dt;while(L.length&&L[0][1]<=0)L.shift()}}
 if(C===2){for(const b of X.bt)if(b.length)b[1]+=dt;for(const e of X.ea)e[1]-=dt}
 if(!host)return;X.n=clamp(Object.keys(S.P).length,1,3);if(at(FT.last))X.ot=0;if(at(FT.team)){X.et=45;if(C===1){X.ev=1;X.co=[0,0,0]}if(C===2){X.ev=2;X.tu=0}if(C===0)X.ev=3}
 if(X.ev){X.et-=dt;if(X.ev===2&&X.tu>=[16,26,34][X.n-1]){X.ev=0;X.ts=4;zPay(X,8,225,214,3)}else if(X.et<=0&&X.ev<3){if(X.ev===2)X.ts=2;X.ev=0}}
 X.o=X.o.filter(o=>{if(o[2]>0)return true;const[x,y]=zBub(o[0]);X.lo++;if(zD(o[1]).last)X.lo--;zPay(X,-2,x,y-20,4);return false});
 if(C===2){for(let i=0;i<14;i++){const b=X.bt[i];if(!b.length)continue;const[x,y]=zBoat(i>>1,X.tm);let took=false;for(let j=0;j<X.o.length;j++){const o=X.o[j];if(o[1]!==b[0]-1)continue;const[a,c]=zSeatXY(o[0]),near=o[0]<6?y===126&&Math.abs(x-a)<13:Math.abs(x-a)<8&&Math.abs(y-c)<13;if(!near)continue;X.ea.push([o[0],9,b[0]]);zServe(X,j,[b[2],1,0]);X.bt[i]=[];took=true;break}
   if(!took&&b[1]>7&&!zSoonD(b[0]-1)&&!X.o.some(o=>o[1]===b[0]-1)&&y===126){zPay(X,1,clamp(x,60,580),110);X.bt[i]=[];X.dp++;took=true}if(!took&&b[1]>[95,78,62][S.df]){X.bt[i]=[];X.dp++;zPay(X,-1,clamp(x,60,580),clamp(y,80,320),6)}}
  for(const e of X.ea)if(e[1]<=0)X.dp++;X.ea=X.ea.filter(e=>e[1]>0)}
 zSpawn(X);
 if(X.t<=0||X.tm>FT.last+8&&!X.o.length&&X.fi>=(C===1?3:[2,4,6][X.n-1])&&X.t<30){X.p=2;X.t=0;for(const i in S.P){S.P[i].h='';S.P[i].q=[0,0,0]}}}
/* ───────── on this player's screen: walking ───────── */
const ZWK=[[136,168,504,291],[8,103,632,322],[103,152,537,304]];
const ZWL=[[[166,216,266,252],[166,203,204,218],[290,216,462,242]],
 [[152,148,289,169],[397,144,489,169],[106,158,138,172],[304,158,336,172],[502,158,534,172],...ZTB.map(x=>[x-77,219,x+77,306]),[0,182,40,200],[606,180,640,198]],
 [[142,168,198,203],[240,168,300,203],[342,168,398,203],[442,168,498,203],[142,246,298,276],[342,246,498,276]]];
const zOpenAt=(x,y,C=zC())=>{const b=ZWK[C];if(x<b[0]||x>b[2]||y<b[1]||y>b[3]||C===2&&y+Math.min(x-100,540-x)<178)return false;return!ZWL[C].some(r=>x>r[0]-6&&x<r[2]+6&&y>r[1]&&y<r[3]+2)};
const zHome=i=>[[[320,196],[290,275],[480,250]],[[220,130],[360,130],[320,190]],[[320,225],[420,225],[316,292]]][zC()][i%3];
function zMove(dt){const X=S.Z;me.m=0;if(X.p!==1||G||!S.P[meId])return;const k=(...a)=>a.some(q=>keys.has(q));let x=(k('d','arrowright')?1:0)-(k('a','arrowleft')?1:0)+stick.x,y=(k('s','arrowdown')?1:0)-(k('w','arrowup')?1:0)+stick.y;const l=Math.hypot(x,y);dashCd-=dt;dash-=dt;
 if(!zOpenAt(me.x,me.y)){let b=1e9,t=null;for(let j=ZWK[zC()][1];j<=ZWK[zC()][3];j+=4)for(let i=ZWK[zC()][0];i<=ZWK[zC()][2];i+=4)if(zOpenAt(i,j)){const d=Math.hypot(i-me.x,j-me.y);if(d<b){b=d;t=[i,j]}}if(t)[me.x,me.y]=t}
 if(l<=.2)return;if(l>1){x/=l;y/=l}me.m=1;me.d=Math.abs(x)>Math.abs(y)*1.05?x<0?1:2:y<0?3:0;const v=(dash>0?240:118)*zWalk()*dt,n=Math.max(1,Math.ceil(v/2));
 for(let i=0;i<n;i++){const sx=x*v/n,sy=y*v/n;if(zOpenAt(me.x+sx,me.y))me.x+=sx;else if(Math.abs(y)<.3)for(const o of[-5,5,-11,11])if(zOpenAt(me.x+sx,me.y+o)){me.y+=Math.sign(o)*v/n*.8;break}if(zOpenAt(me.x,me.y+sy))me.y+=sy;else if(Math.abs(x)<.3)for(const o of[-5,5,-11,11,17,-17])if(zOpenAt(me.x+o,me.y+sy)){me.x+=Math.sign(o)*v/n*.8;break}}}
/* a job: one or more short games, then what it gives */
function zJob(L,cb){if(asBot){aBJ=[L.length*.8,cb];return}const list=L.map(k=>({t:'cook',look:k,title:FART.JOBN[k]||HGS[k]||{chasen:'Whisk until it is foamy'}[k]||'',skin:'',n:CK[k].n||1,item:'~',c:['#e9e2d0','#cfc6b0','#ffffff']}));if(/^lu0/.test(L[0]))list[0].title='Lay the filling';if(L[1]==='lu2')list[1].title='Roll it tight';
 G={kind:'feast',th:S.th,st:Math.max(0,me.w),L:lv(S),list,at:-1,marks:0,was:'',need:false,wait:0,solo:list,cb};keys.clear();nextJob();$('game').hidden=false;requestAnimationFrame(jobRoom);$('touch').style.visibility='hidden';publish(true)}
const zBusy=n=>peers().find(o=>!o.me&&S.P[o.id]&&o.p.w===n),zGone=()=>aNo('Nobody needs that any more');
/* the free place on a boat close to a chef, or -1 */
const zNearBoat=()=>{const X=S.Z;let b=-1,m=62;for(let i=0;i<7;i++){const[x,y]=zBoat(i,X.tm),d=Math.hypot(x-me.x,y-me.y);if(d<m)for(const j of[0,1])if(!X.bt[i*2+j].length){m=d;b=i*2+j;break}}return b},zBank=()=>{const C=ZWK[2];return me.x<128||me.x>512||me.y>279||me.y<184};
/* everything in reach. f and e: what the two keys do here. gl: it glows. bp: how much an NPC wants it */
function zSpots(){const X=S.Z,C=zC(),h=aHand(),H=zH(h),L=[],ST=zS(),step=zStep(h),rdy=zRdy(h),mid=zMid(),add=(id,r,k,tx,go,o)=>L.push({id,r,k,tx,go,...o});if(X.p!==1)return L;
 const work=(id,jobs,cb)=>{const w=zBusy(id);if(w)return aNo(short(w)+' is working here');zJob(jobs,cb)},take=(d)=>{const r=send(d,20);if(r==='none')zGone();return r==='take'};
 ST.forEach((s,si)=>{for(let i=0;i<s.n;i++){const id=10+si*4+i,r=zRect(s,i),up=[(r[0]+r[2])/2,s.r[1]-8],busy=!!zBusy(id);
  /* the food in your hands goes here next */
  if(step&&step[0]===s.k){const D=zD(H.d),j=step[1];add(id,r,'f',FART.JOBN[j[0]]||HGS[j[0]]||zN(H.d),()=>work(id,j,q=>{if(send(0,21,q)==='done')sfx('oven_ding',.4)}),{on:!busy,gl:1,at:up,bp:10});}
  else if(!h&&!(C===2&&s.k==='cut'&&X.ev===2)){const d=zPick(s.k);if(d>=0){const now=zNeed(d)>0,calm1=now||!X.o.some(o=>zNeed(o[1])>0&&zD(o[1]).st[0]&&!zD(o[1]).last),wish=now?6+zUrge(d):calm1?3:1.5,j=zD(d).st[0][1],free=C===2&&d===1&&X.ts>0;if(!j.length||free)add(id,r,'e','Take the '+(free?'tuna slices':d===2?'mushrooms and garlic':zLow(d)),()=>{if(take(d))sfx('ingredient_pop')},{on:1,gl:calm1,at:calm1?up:null,dish:d,bp:wish});
   else add(id,r,'f',zN(d)+': '+(FART.JOBN[j[0]]||HGS[j[0]]).replace(/^[A-Z]/,c=>c.toLowerCase()),()=>{const w=zBusy(id);if(w)return aNo(short(w)+' is working here');if(!take(d))return;zJob(j,q=>{if(send(0,21,q)==='done')sfx('oven_ding',.4)})},{on:!busy,gl:calm1,at:calm1?up:null,dish:d,bp:wish})}
   else if(!s.mid&&!/^(coal|side|sink|fire)$/.test(s.k))add(id,r,'f',s.w,()=>aNo('Nobody asked for this now'),{on:0})}
  }});
 /* food that is ready can wait, each dish in its own place at the end of the middle table */
 {const nm=['leaf','tray','mat'][C],free=X.sp.findIndex(e=>!e.length),ask=X.o.some(o=>o[1]===H.d),put=rdy&&!(C===0&&(H.d===0||H.d===4))&&(!ask&&zSoonD(H.d)||C===2&&X.pl<1);
  if(put)add(140,ZRR[C],'e',free<0?'All three places are full':C===2&&X.pl<1?'No clean plates: let it wait here':'Put it on a free '+nm,()=>{const i=X.sp.findIndex(e=>!e.length);if(i<0)return aNo('All three places are full. Hold it until a guest asks');if(send(i,22)==='put')sfx('ingredient_pop')},{on:free>=0,gl:free>=0,spot:free,first:.6,bp:free>=0?C===2&&ask?7:12:0});
  if(!h)X.sp.forEach((e,i)=>{if(!e.length)return;const asked=X.o.some(o=>o[1]===e[1]),old=!asked&&!zSoonD(e[1]);if(asked&&C===2&&X.pl<1)return;const x=ZRS[C][i];if(asked||old)add(141+i,[x-10,ZRR[C][1],x+10,ZRR[C][3]],'e',asked?'Take the '+zLow(e[1])+', a guest wants it':'Take the '+zLow(e[1]),()=>{if(send(i,23)==='take')sfx('ingredient_pop')},{on:1,gl:asked,spot:i,first:asked?1.2:-.4,bp:asked?11:2})})}
 if(C===1){const need=[0,1,2].filter(t=>zOpen(t)&&!X.co[t]).length>Object.values(S.P).filter(p=>p.h[0]==='k').length,lack=Object.values(S.P).some(p=>p.h[0]==='b')?undefined:[0,1,2].find(t=>zOpen(t)&&X.sb[t*3+2]<1.2);
  if(!h&&need)add(4,ST[0].r,'e','Take hot charcoal',()=>{if(send(0,28)==='take')sfx('ingredient_pop')},{on:1,gl:1,at:[53,44],bp:[0,1,2].filter(t=>zOpen(t)&&!X.co[t]).length>Object.values(S.P).filter(p=>p.h[0]==='k').length?9:0});
  if(!h)add(5,ST[2].r,'e','Take side dishes',()=>{if(send(4,28)==='take')sfx('ingredient_pop')},{on:lack!==undefined,gl:lack!==undefined,bp:lack!==undefined&&!Object.values(S.P).some(p=>p.h[0]==='b')?4:0});
  ZTB.forEach((x,t)=>{if(!zOpen(t))return;const r=[x-75,214,x+75,304],o=X.o.filter(o=>o[0]>>1===t),ask=o.some(o=>o[1]===H.d),mine=rdy&&(ask||!X.o.some(o=>o[1]===H.d)&&(zLast(X)||!zSoonD(H.d)));
   if(H.k==='k'&&!X.co[t])add(100+t,r,'e','Light the grill',()=>{if(send(1+t,28)==='light')sfx('correct',.5)},{on:1,gl:1,first:1,bp:12});
   if(H.k==='b')add(103+t,r,'e',X.sb[t*3+2]<3?'Fill the side dishes':'These are still full',()=>{if(send(5+t,28)==='put')sfx('ingredient_pop')},{on:X.sb[t*3+2]<2.9,gl:X.sb[t*3+2]<1.5,bp:12-X.sb[t*3+2]});
   if(mine)add(106+t,r,'e','Serve the '+zLow(H.d),()=>{if(send(t,24)==='serve'){sfx('dish_complete');sfx('coin_reward',.4)}},{on:1,gl:1,first:1,bp:12});
   if(step&&step[0]==='table'&&(ask||!X.o.some(o=>o[1]===H.d))){const g=t*2+(H.d===2?1:0),ok=X.co[t]&&!X.gr[g].length;add(119+t,r,'e',!X.co[t]?'This grill needs hot charcoal':X.gr[g].length?'The grill is full':'Lay it on the grill',()=>{if(!ok)return aNo(!X.co[t]?'This grill needs hot charcoal first':'The grill is full');if(send(10+t,28)==='lay')sfx('sizzle',.4)},{on:ok,gl:ok,first:1,bp:12})}
   if(!h&&o.some(o=>o[1]===7)){const ok=X.co[t]&&!X.gr[t*2].length&&!X.gr[t*2+1].length;add(116+t,r,'f','Kimchi fried rice on the grill',()=>{if(!ok)return aNo(X.co[t]?'Clear the grill first':'This grill needs hot charcoal first');work(116+t,zD(7).st[0][1],q=>{if(send(50+t,28,q)==='serve'){sfx('dish_complete');sfx('coin_reward',.4)}else zGone()})},{on:ok&&!zBusy(116+t),gl:ok,first:1,bp:11})}
   for(const j of[0,1]){const g=t*2+j,e=X.gr[g];if(!e.length)continue;const D=zD(e[0]-1),gold=e[2]>=D.g[0],id=110+g,w=zBusy(id),pr=e[1]===3?3:gold?2+e[2]/D.g[2]*.5:0;
    if(e[1]===3)add(id,r,'f','Put out the fire!',()=>{const q=send(40+g,28);sfx('whoosh',.3);aHit=1},{on:1,gl:1,first:4,alert:1,at:[x+(j?18:-6),232],bp:11});
    else if(e[1]===1){if(!h||gold)add(id,r,'f',gold?'Flip it!':'Not golden yet',()=>{if(!gold)return aNo('Not golden yet. Wait a little');if(send(20+g,28)==='flip'){sfx('sizzle',.4);sfx('correct',.3)}},{on:gold,gl:gold,first:gold?pr:0,at:gold?[x,214]:null,bp:gold?10:0,k2:1})}
    else if(!w){const cut=e[0]===1;add(id,r,cut?'f':'e',gold?cut?'Cut it with scissors':'Serve the '+zLow(e[0]-1):'The other side needs a moment',()=>{if(!gold)return aNo('Not golden yet. Wait a little');if(h&&cut)return aNo('Free your hands first');const done=q=>{if(send(30+g,28,q)==='serve'){sfx('dish_complete');sfx('coin_reward',.4)}else zGone()};cut?work(id,['scis'],done):done(0)},{on:gold&&!(h&&cut),gl:gold,first:gold?pr:0,at:gold?[x,214]:null,bp:gold?10:0})}}})}
 if(C===2){const pb=zBoat(7,X.tm);
  if(X.ev===2&&!h)for(let i=0;i<2;i++)add(10+i,zRect(ST[0],i),'f','Everyone: cut the big tuna!',()=>{send(0,30);sfx('chop_single',.5);aHit=1},{on:1,gl:1,first:3,at:[225,214],bp:10,mash:1});
  if(rdy){const j=zNearBoat(),bot=!!asBot,bank=bot?zBankFor(X.o.find(o=>o[1]===H.d)):[me.x-8,me.y-8,me.x+8,me.y+8],in1=bot||zBank();if(in1)add(130,bank,'e',X.pl<1?'No clean plates! Wash some first':j<0?'Wait for a boat':'Put it on the boat',()=>{if(X.pl<1)return aNo('No clean plates! Take the empty ones and wash them');const k=zNearBoat();if(k<0)return aNo('Wait for a boat with room');if(send(k,25)==='put')sfx('ingredient_pop')},{on:X.pl>0&&j>=0||bot&&X.pl>0,gl:0,first:1,bp:12})}
  if(!h&&X.dp>0){const d=Math.hypot(pb[0]-me.x,pb[1]-me.y),r=asBot?zBankAt(pb):d<62?[me.x-8,me.y-8,me.x+8,me.y+8]:null;if(r)add(131,r,'e','Take '+X.dp+' empty plate'+(X.dp>1?'s':''),()=>{const q=zBoat(7,X.tm);if(Math.hypot(q[0]-me.x,q[1]-me.y)>72)return;if(send(0,26)==='take')sfx('ingredient_pop')},{on:1,first:.6,bp:X.pl<=1?11:X.pl<4&&X.dp>2?5:0})}
  if(H.k==='x')add(132,ST[1].r,'f','Wash the plates',()=>work(132,['wash'],q=>{if(send(0,27,q)==='wash')sfx('correct',.5)}),{on:!zBusy(132),gl:1,at:[170,143],bp:12});else if(!h)add(132,ST[1].r,'f','Wash sink: '+X.pl+' clean plate'+(X.pl===1?'':'s'),()=>aNo('Empty plates come back on the boat with the flag'),{on:0})}
 if(C===0){const act=zAct1();ZPC.forEach((q,k)=>{const r=k<3?[[132,255,384][k],290,[255,384,508][k],302]:k===3?[124,172,134,284]:[506,172,516,284],o=X.o.find(o=>zPt(o[0])===k&&o[1]===H.d);if(!act.includes(k))return;
   if(!X.lf[k]&&!h)add(100+k,r,'e','Lay a banana leaf',()=>{if(send(k,29)==='leaf')sfx('ingredient_pop')},{on:1,first:1,gl:1,part:k,bp:9});
   if(rdy){const rice=H.d===0,ok=X.lf[k]&&(rice?X.ri[k]<=2.2:!!o||!X.o.some(o=>o[1]===H.d)&&(zLast(X)||!zSoonD(H.d)));if(ok)add(100+k,r,'e',rice?'Pour a line of rice':'Lay it on the leaves',()=>{if(send(k,24)==='serve'){sfx('dish_complete',.8);sfx('coin_reward',.4)}},{on:1,first:1,gl:rice?X.ri[k]<=.8||!!o:1,part:k,bp:rice?(o?13:X.ri[k]<=1?11.5:0):12})}});
  const turns=Math.min(5,Math.floor((X.tm-20)/40)+1),F=ST[0].r,at=[216,188];
  if(X.lc===0&&!h){if(X.lr<5&&X.tm>20&&X.lr<turns)add(10,F,'f','Turn the lechon',()=>work(10,['ptrn'],q=>{send(10,29,q);sfx('correct',.4)}),{on:!zBusy(10),gl:1,at,bp:5+(turns-X.lr)});else if(X.lr>=5&&X.ev===3)add(10,F,'e','Lift the lechon together',()=>{if(send(11,29)==='take')sfx('ingredient_pop')},{on:1,gl:1,first:1,at,bp:10});else if(X.lr<5)add(10,F,'f','The lechon is roasting: '+X.lr+' of 5 turns',()=>aNo('It is good for now. Turn it again soon'),{on:0})}
  if(X.lc===1&&!h){const c=peers().find(q=>S.P[q.id]?.h==='l0'),n=Object.values(S.P).filter(p=>p.h==='l0').length;if(c&&n===1){const x=num(c.p.x,0,960),y=num(c.p.y,0,540);add(60,[x-34,y-14,x+34,y+14],'e','Take the other end',()=>{if(send(11,29)==='take')sfx('ingredient_pop')},{on:1,gl:0,first:2,bp:11})}}
  const P=ST[mid].r;if(H.k==='l')add(61,P,'e','Put the lechon on the table',()=>{if(send(12,29)==='put')sfx('dish_complete')},{on:1,gl:1,first:2,at:[340,190],bp:14});
  if(X.lc===2&&!h)for(let i=0;i<2;i++)add(10+mid*4+i,zRect(ST[mid],i),'f','Chop the lechon',()=>work(62,['plec'],q=>{if(send(13,29,q)==='done')sfx('oven_ding',.5)}),{on:!zBusy(62)&&!zBusy(10+mid*4+i),gl:1,first:2,at:[340,190],bp:12});
  if(X.lc===3&&X.ls>0&&!h&&X.o.some(o=>o[1]===4))add(63,P,'e','Take the lechon',()=>{if(send(14,29)==='take')sfx('ingredient_pop')},{on:1,gl:0,first:.4,bp:X.o.filter(o=>o[1]===4).length>zFly(4)?9:0})}
 return L}
const zUrge=d=>{const o=S.Z.o.filter(o=>o[1]===d).map(o=>1-o[2]/o[3]);return o.length?Math.max(...o)*2:-1.5};
const zBankAt=p=>p[0]<90?[100,clamp(p[1],180,296)-8,106,clamp(p[1],180,296)+8]:p[0]>550?[534,clamp(p[1],180,296)-8,540,clamp(p[1],180,296)+8]:p[1]>300?[clamp(p[0],112,494)-10,300,clamp(p[0],112,494)+10,304]:[clamp(p[0],130,510)-10,154,clamp(p[0],130,510)+10,164];
/* an NPC brings the plate to the bank just before the boats reach that guest */
const zBankFor=o=>{if(!o)return[[300,300,340,304],[100,220,106,250]][0];return o[0]<1?[100,190,106,230]:o[0]<6?[ZJT[o[0]]-62,154,ZJT[o[0]]-38,164]:o[0]<8?[180,300,230,304]:[534,186,540,206]};
const zDist=r=>Math.hypot(Math.max(r[0]-me.x,0,me.x-r[2]),Math.max(r[1]-me.y,0,me.y-r[3]));
/* the best thing to do for each key */
function zFind(L,k){let b=null,s=1e9;for(const o of L){if(k&&o.k!==k)continue;const d=zDist(o.r);if(d>19)continue;const v=d+(o.on?0:60)-(o.first||0)*24+(o.low?18:0);if(v<s){s=v;b=o}}return b}
function zKey(k){if(!FEA())return;const X=S.Z;if(G||S.ph!=='p'||!S.P[meId])return;if(X.p===0){if(k==='e'||k==='f'){send(0,30);sfx('ui_tap',.4)}return}if(X.p!==1||'123c'.includes(k))return;const h=aHand();
 if(k==='h'){helpT=performance.now()+5000;publish(true);aSay('You called for help');return}
 if(k==='q'){if(!h)return;send(99,31);aSay('You put it away');return}
 if(k==='r'){if(!h||h[0]==='l')return aNo('Pick up food first, then throw it to a teammate');const ids=Object.keys(S.P).sort(),o=peers().filter(q=>!q.me&&S.P[q.id]&&!S.P[q.id].h).map(q=>[Math.hypot(num(q.p.x,0,960)-me.x,num(q.p.y,0,540)-me.y),q.id]).sort((a,b)=>a[0]-b[0])[0];if(!o||o[0]>230)return aNo('Nobody with free hands is close enough');if(send(ids.indexOf(o[1]),31)==='throw')sfx('whoosh',.5);return}
 if(k!=='e'&&k!=='f')return;const L=zSpots(),s=zFind(L,k)||zFind(L);if(!s)return;if(s.k!==k&&s.on)return aNo('Press '+(coarse()?s.k==='e'?'Grab':'Cook':KN(s.k).toUpperCase())+' for that');me.w=s.id;s.go();if(!G)me.w=-1}
/* ───────── NPCs: the same places and the same rules as a player. They take the job nobody is doing ───────── */
let zGr=null,zGk='';
function zGrid(){const C=zC();if(zGk!==C+''){zGk=C+'';const c=8,W=80,H=45,m=new Uint8Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++)m[y*W+x]=zOpenAt((x+.5)*c,(y+.5)*c)?1:0;zGr={c,W,H,m}}return zGr}
function zPath(b,r){const{c,W,H,m}=zGrid(),id=(x,y)=>y*W+x,near=(x,y)=>Math.hypot(Math.max(r[0]-x,0,x-r[2]),Math.max(r[1]-y,0,y-r[3]))<=14;let sx=clamp(Math.floor(b.x/c),0,W-1),sy=clamp(Math.floor(b.y/c),0,H-1);if(!m[id(sx,sy)]){let bd=99,q=null;for(let y=-6;y<7;y++)for(let x=-6;x<7;x++){const X=sx+x,Y=sy+y;if(X>=0&&Y>=0&&X<W&&Y<H&&m[id(X,Y)]&&Math.hypot(x,y)<bd){bd=Math.hypot(x,y);q=[X,Y]}}if(q)[sx,sy]=q}
 const from=new Int32Array(W*H).fill(-2),q=[id(sx,sy)];from[q[0]]=-1;for(let i=0;i<q.length;i++){const n=q[i],x=n%W,y=(n-x)/W;if(near((x+.5)*c,(y+.5)*c)){const o=[];let k=n;while(k>=0){o.unshift([(k%W+.5)*c,(Math.floor(k/W)+.5)*c]);k=from[k]}return o}
  for(const[a,d]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){const X=x+a,Y=y+d;if(X<0||Y<0||X>=W||Y>=H)continue;const k=id(X,Y);if(from[k]!==-2||!m[k]||a&&d&&(!m[id(X,y)]||!m[id(x,Y)]))continue;from[k]=n;q.push(k)}}return null}
function zBotPick(b){const h=aHand(),L=zSpots().filter(o=>o.on&&o.bp>0),others=bots.filter(o=>o!==b),going=new Set(others.map(o=>o.go)),dish=new Set(others.filter(o=>o.path&&o.dish>=0).map(o=>o.dish)),hum=peers().filter(o=>!isNpc(o.id)&&S.P[o.id]);let v=-1e9,w=null;
 for(const o of L){const share=o.mash||o.id===130;if(!share&&going.has(o.id)||zBusy(o.id)&&!o.mash)continue;if(o.dish>=0&&dish.has(o.dish)&&zNeed(o.dish)<2)continue;let s=o.bp*30-zDist(o.r)*.16;if(!h&&!o.mash&&hum.some(q=>!S.P[q.id].h&&zDistTo(q.p,o.r)<34&&zDistTo(q.p,o.r)<zDist(o.r)))s-=140;if(s>v){v=s;w=o}}
 if(w)return w;if(h){const H=zH(h);b.idle=(b.idle||0)+1;if(b.idle>(H.k==='f'?12:4)){b.idle=0;const m=zMid(),i=S.Z.sp.findIndex(e=>!e.length);return'drop'}}return null}
const zDistTo=(p,r)=>{const x=num(p.x,0,960),y=num(p.y,0,540);return Math.hypot(Math.max(r[0]-x,0,x-r[2]),Math.max(r[1]-y,0,y-r[3]))};
/* how good a helper an NPC is: how long a job takes, how fast it walks, how long it thinks. On Medium and Hard they are slow, so the players matter */
const zSl=b=>b.sk||[[1.15,90,.9],[1.5,82,1.4],[1.65,80,1.6]][S.df];
function zBots(dt){const X=S.Z;if(S.ph!=='p'||!X)return;bots.forEach((b,n)=>{if(!S.P[b.id])return;b.m=0;if(b.fresh){b.fresh=false;const i=Object.keys(S.P).sort((a,c)=>(a[0]==='~')-(c[0]==='~')).indexOf(b.id);[b.x,b.y]=zHome(Math.max(0,i));b.path=null;b.job=null;b.go=-1;b.w=-1;b.dish=-1;b.wait=.8+n*.6}
  if(X.p!==1)return;b.wait-=dt;if(b.wait>0)return;if(b.job){const f=b.job;b.job=null;f();b.w=-1;b.go=-1;b.dish=-1;b.wait=zSl(b)[2]+Math.random()*.5;return}
  if(!b.path){const o=as(b,()=>zBotPick(b));if(o==='drop'){act(S,b.id,99,31);b.wait=.6;return}if(!o){b.go=-1;b.dish=-1;b.wait=.45;return}b.idle=0;const p=zPath(b,o.r);if(!p){b.wait=.7;b.go=-1;return}b.go=o.id;b.dish=o.dish??-1;b.path=p;b.age=0;return}
  b.age+=dt;const v=zSl(b)[1]*(S.P[b.id].h==='l0'?Object.values(S.P).filter(p=>p.h==='l0').length>1?.95:.72:1)*dt;if(b.path.length){const[tx,ty]=b.path[0],dx=tx-b.x,dy=ty-b.y,f=Math.hypot(dx,dy);if(f<=v){b.x=tx;b.y=ty;b.path.shift()}else{b.x+=dx/f*v;b.y+=dy/f*v}b.m=1;b.d=Math.abs(dx)>Math.abs(dy)*1.05?dx<0?1:2:dy<0?3:0;if(b.age>(b.go===131||b.go===60?1:9))b.path=null;return}
  b.path=null;const o=as(b,()=>zSpots().find(o=>o.id===b.go&&o.on&&zDist(o.r)<=21));if(!o){b.go=-1;b.dish=-1;b.wait=.2;return}b.d=(o.r[1]+o.r[3])/2<b.y?3:0;
  if(o.mash){as(b,()=>o.go());b.wait=.45;b.go=-1;return}
  if(o.id===130){if(as(b,()=>zNearBoat())<0){b.wait=.35;b.path=[];b.age=0;return}}
  aBJ=null;as(b,()=>{me.w=o.id;o.go()});if(aBJ){const J=aBJ;aBJ=null;b.w=o.id;b.wait=(1+J[0]*3.6)*zSl(b)[0];b.job=()=>as(b,()=>J[1](clamp([.7,.78,.84][S.df]+(Math.random()-.5)*.25,0,1)))}else{b.go=-1;b.dish=-1;b.wait=zSl(b)[2]*.6}})}

