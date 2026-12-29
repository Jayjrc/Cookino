/* ===== Feast: one team, no rivals, cook and serve at the same time (Jay, Dec 27 and 28) =====
   This part: what all three places share, and the whole of Korea. The Philippines is in 22a, Japan in 22b.
   S.Z is the whole game, like S.A in Adventure. The host decides and everyone follows. The stage is 640 by 360.
   In somebody's hands: f, then the dish, then how many stations are done, then the portions. k hot charcoal, b side dishes, l the lechon, e empty boxes, @ a wrapped bento, its number and its foods, g banana leaves, c the cart */
const FEA=()=>!!S&&S.gm===6&&!!S.Z;
const FLEN=420,FT={two:135,team:240,rush:285,last:375};
const zNew=()=>({p:0,t:12,tm:0,n:1,h:0,sv:0,lo:0,fi:0,ev:0,et:0,z:[],zn:0,o:[],nx:[],oi:0,ot:3,rd:{},sp:[[],[],[]],
 co:[0,0,0],gr:[[],[],[],[],[],[]],sb:[3,3,3,3,3,3,3,3,3],tb:[[],[],[]],se:[0,0,0],
 kt:[0,0,0],kv:[0,0,0],kl:[0,0,0],km:[1,1,1],kn:[0,0,0],kw:[0,0,0],kr:Array(9).fill(0),kf:Array(18).fill(0),kb:[0,0,0],kj:[0,0,0],kg:[[],[],[]],kh:.7,ks:[0,0,0],kz:0,kc:0,kp:[0,0,0],ko:[0,0,0],lr:0,lc:0,lm:0,lx:56,ly:152,
 ji:0,jp:0,jt:9,jo:[],jb:[[1,0,0],[1,0,0],[1,0,0]],jq:0,jz:[-1,-1,-1],jw:[],jx:570,jy:208,jf:0,js:0,jl:0});
const zNum=v=>typeof v==='number'&&isFinite(v)?clamp(v,-999,99999):0,zDeep=(v,d=0)=>Array.isArray(v)?d>2?0:v.slice(0,18).map(e=>zDeep(e,d+1)):zNum(v);
const ZDEEP=/^(sp|gr|tb|o|z|nx|kg|jo|jb|jw)$/,ZOPEN=/^(o|z|nx|jo|jw)$/;
const zIn=x=>{const A=zNew();if(!x||typeof x!=='object')return A;for(const k in A){const w=A[k],v=x[k];if(v===undefined)continue;if(typeof w==='number')A[k]=zNum(v);else if(Array.isArray(w)&&Array.isArray(v)){const q=zDeep(v),deep=ZDEEP.test(k);A[k]=(deep?q.map(e=>Array.isArray(e)?e:[]):q.map(e=>Array.isArray(e)?0:e));if(!ZOPEN.test(k)){A[k]=A[k].slice(0,w.length);while(A[k].length<w.length)A[k].push(deep?[]:0)}}}
 A.p=int(A.p,0,2);A.n=int(A.n,1,3);A.ji=int(A.ji,0,9);if(x.rd&&typeof x.rd==='object')for(const i of Object.keys(x.rd).slice(0,6))A.rd[i.slice(0,64)]=1;return A};
const zOut=A=>{const o={};for(const k in A)o[k]=aR(A[k]);return o};
const zC=()=>THEMES[S.mx[0]].cu;
/* the places to work: k name, r how far it reaches, n how many chefs fit, w what the sign says */
const ZST=[
 [{k:'fire',r:[8,100,104,142],n:1,w:'Roasting fire'},{k:'pot',r:[112,92,180,142],n:1,w:'Rice pot'},{k:'stove',r:[190,94,262,142],n:2,w:'Sisig stove'},{k:'grill',r:[276,96,400,142],n:1,w:'Charcoal grill'},{k:'prep',r:[414,97,554,142],n:3,w:'Prep table'},{k:'halo',r:[584,304,636,356],n:2,w:'Halo-halo'},{k:'carve',r:[552,106,638,142],n:2,w:'Carving table'}],
 [{k:'coal',r:[22,60,84,102],n:3,w:'Fire pit'},{k:'meat',r:[160,60,280,102],n:3,w:'Meat'},{k:'side',r:[356,60,480,102],n:3,w:'Side dishes'},{k:'mush',r:[556,60,628,102],n:2,w:'Mushrooms'},{k:'prep',r:[154,146,218,170],n:2,w:'Prep table',mid:1},{k:'stove',r:[399,142,487,170],n:2,w:'Clay pot stove'},{k:'jars',r:[4,322,96,350],n:2,w:'Kimchi jars'}],
 [{k:'rice',r:[24,304,88,352],n:1,w:'Rice'},{k:'grill',r:[112,304,200,352],n:2,w:'Salmon grill'},{k:'pan',r:[222,304,288,352],n:2,w:'Egg pan'},{k:'fry',r:[310,304,388,352],n:2,w:'Shrimp fryer'},{k:'veg',r:[410,304,508,352],n:3,w:'Vegetables'},{k:'box',r:[530,304,602,352],n:1,w:'Empty boxes'},{k:'ice',r:[89,304,111,352],n:1,w:'Salmon'}]];
const zS=()=>ZST[zC()],zRect=(s,i)=>{const[a,b,c,d]=s.r;return[a+(c-a)*i/s.n,b,a+(c-a)*(i+1)/s.n,d]};
/* the menu. n the picture, l the name, st the way through the kitchen: a place, and the short jobs done there. last: the finale. raw: what it looks like on the way */
const ZD=[
 [{n:'Garlic rice',st:[['pot',['pgar','pric']]],raw:['#fff4d8','#e0a040']},{n:'Lumpia',st:[['prep',['lu0','lu2']],['stove',['pfry']]],raw:['#f8e4bc','#c8785a']},{n:'Grilled shrimp',st:[['grill',[]]],raw:['#a8b0b0','#e0ece8']},{n:'Grilled fish',st:[['prep',['pstf']],['grill',[]]],raw:['#a8b8c8','#e2452f']},{n:'Grilled eggplant',st:[['grill',[]]],raw:['#6a3c88','#6a7c38']},{n:'Salted egg and tomato',st:[['prep',['ptom','pegg','pmix']]],raw:['#e84428','#ffffff']},{n:'Mango',st:[['prep',['pman','psco','popn']]],raw:['#ffc83c','#f0a02c']},{n:'Sisig',st:[],raw:['#b0683a','#ffb02c']},{n:'Halo-halo',last:1,st:[['halo',['hbea','hice','htop']]],raw:['#d8f0fc','#6c3ca4']},{n:'skin',l:'Crispy skin',st:[['carve',['plec']]],raw:['#b84a1c','#ffa850']},{n:'belly',l:'Lechon belly',st:[['carve',['plec']]],raw:['#f4e0c8','#d8842c']},{n:'ribs',l:'Lechon ribs',st:[['carve',['plec']]],raw:['#a8441c','#fff4e0']}],
 [{n:'Pork belly',st:[['meat',[]],['table',['scis']]],g:[7,15,22],raw:['#f08c88','#ffc8c4']},{n:'Short ribs',st:[['meat',[]],['table',[]]],g:[5.5,11,16],raw:['#c04a44','#f8ecd8']},{n:'Mushrooms and garlic',st:[['mush',[]],['prep',['kmus']],['table',[]]],g:[7,15,22],raw:['#fbecc8','#a86c3c']},{n:'Kimchi',st:[['jars',['kjar']],['prep',['kcut']]],raw:['#e0481c','#ffb878']},{n:'Scallion salad',st:[['prep',['kscl','ktos']]],raw:['#6cb838','#fff8e4']},{n:'Steamed egg',st:[['prep',['kwhi']],['stove',['kpuf']]],raw:['#ffd860','#fff4a8']},{n:'Kimchi jjigae',l:'Kimchi stew',st:[['prep',['kprk']],['stove',['kstw','ktof']]],raw:['#e0481c','#f0a090']},{n:'Kimchi fried rice',last:1,st:[['table',['krc','kfry','kegg']]],raw:['#fff6e8','#e8743c']},{n:'Boricha',l:'Barley tea',st:[['stove',['ktea','kpou']]],raw:['#b8742c','#e8b878']}],

 [{n:'rice',l:'Rice',st:[['rice',['jric']]],raw:['#fffaf4','#d8341c']},{n:'sal',l:'Salmon',st:[['ice',[]],['grill',[]]],raw:['#ff9058','#ffe0c8']},{n:'egg',l:'Rolled egg',st:[['pan',['eggcrack','eggsheet']]],raw:['#ffd84f','#fff6b0']},{n:'shr',l:'Fried shrimp',st:[['fry',['jtem']]],raw:['#f0a840','#f0562c']},{n:'roll',l:'Rolls',st:[['veg',['jrol','jsix']]],raw:['#2c4438','#fffaf4']},{n:'broc',l:'Broccoli',st:[['veg',[]]],raw:['#5cb03c','#b8f080']},{n:'pic',l:'Pickles',st:[['veg',[]]],raw:['#f07ca8','#ffd0e4']},{n:'bean',l:'Beans',st:[['veg',[]]],raw:['#74c048','#ccf49c']},{n:'lot',l:'Lotus root',st:[['veg',[]]],raw:['#e8d0a0','#fff6dc']}]];
const zD=d=>ZD[zC()][int(d,0,ZD[zC()].length-1)],zN=d=>zD(d).l||zD(d).n,zLow=d=>zN(d).replace(/^[A-Z]/,c=>c.toLowerCase()),zFin=()=>ZD[zC()].findIndex(d=>d.last);
const zH=h=>({k:h[0]||'',d:int(parseInt(h[1],36)||0,0,11),s:int(+h[2]||0,0,5),u:int(+h[3]||0,0,3)}),zRdy=h=>{const q=zH(h);return q.k==='f'&&q.s>=zD(q.d).st.length},zStep=h=>{const q=zH(h);return q.k==='f'?zD(q.d).st[q.s]||null:null};
/* ───────── where the guests sit in Korea: two at each table who ask ───────── */
const ZTB=[122,320,518];
const zBub=s=>zC()===0?[KX[int(s/3|0,0,2)]+[-58,0,56][s%3],174]:[[62,172],[214,238],[370,172],[412,238],[578,172],[612,238]][s]||[320,180];
const zAct1=(t=S.Z.tm)=>[0,1,2,3,4,5].filter(s=>t>=[0,FT.two,195][s>>1]);
const zOpen=(t,X=S.Z)=>X.tm>=[0,FT.two,195][t];
/* ───────── what the kitchen still needs ───────── */
const zFly=(d,X=S.Z)=>{let n=0;for(const i in S.P){const q=zH(S.P[i].h);if(q.k==='f'&&q.d===d)n++}for(const s of X.sp)if(s.length&&s[0]===1&&s[1]===d)n++;if(zC()===1)for(const g of X.gr)if(g.length&&g[0]===d+1&&g[1]<4)n++;if(zC()===0)X.kg.forEach((g,i)=>{if(g.length&&g[0]<3&&[3,2,4][i]===d)n++});return n};
const zNeed=(d,X=S.Z)=>{const C=zC();return C===0&&d!==8?kNeed(d,X):C===2?jNeed(d,X):X.o.filter(o=>o[1]===d).length-zFly(d,X)};
/* the three places to leave food. X.nx holds who asks next in Korea: [seat, dish] */
const ZSP=[[[132,333],[170,333],[208,333]],[[229,138],[253,138],[277,138]],[[422,236],[478,236],[534,236]]],zSoon=()=>S.Z.nx.filter(e=>Array.isArray(e)&&e.length>1),zSoonD=d=>zSoon().some(e=>e[1]===d);
const zAsk=(d,X=S.Z)=>X.o.filter(o=>o[1]===d).length,zEarly=(X=S.Z)=>{let n=0;for(let d=0;d<9;d++)n+=Math.max(0,zFly(d,X)-zAsk(d,X));return n};
/* may this dish be started before a guest asks: a cloud shows it, it can be finished in the kitchen, and there is a place left for it */
const zAhead=(d,X=S.Z)=>{const C=zC();return C===0?kSoon(d,X):C===2?false:!zD(d).st.some(q=>q[0]==='table')&&zD(d).st.length>0&&zAsk(d,X)+X.nx.filter(e=>e[1]===d).length>zFly(d,X)&&zEarly(X)<3};
const zMade=()=>{const X=S.Z,M=new Set();if(zC()===2)return M;for(let d=0;d<9;d++){const u=zFly(d,X)-X.sp.filter(e=>e.length&&e[1]===d).length;if(zD(d).last&&zC()===1)for(const o of peers()){const w=num(o.me?me.w:o.p.w,-1,200,-1);if(w>=116&&w<119)for(const e of X.o)if(e[1]===d&&e[0]>>1===w-116)M.add(e)}for(const o of X.o.filter(o=>o[1]===d).sort((a,b)=>a[2]-b[2]).slice(0,u))M.add(o)}return M};
/* the dish to start at a place: what runs out first. Then what comes next */
const zPick=k=>{const X=S.Z,D=ZD[zC()],C=zC(),ok=d=>D[d].st[0]?.[0]===k&&zNeed(d)>0;if(C===2)return jPick(k);if(C===0&&k!=='halo')return kPick(k);const o=[...X.o].sort((a,b)=>a[2]-b[2]).find(o=>ok(o[1]));if(o)return o[1];const n=zSoon().find(e=>D[e[1]].st[0]?.[0]===k&&zAhead(e[1]));return n?n[1]:-1};
const zPop=(X,n,x,y,k=0)=>{X.z.push([++X.zn,n,Math.round(x),Math.round(y),k]);if(X.z.length>9)X.z.shift()},zPay=(X,n,x,y,k=0)=>{X.h=Math.max(0,X.h+n);zPop(X,n,x,y,k)};
const zServe=(X,j,q)=>{const o=X.o[j],D=zD(o[1]),[x,y]=zBub(o[0]),h=3+(o[2]/o[3]>.5?1:0)+(mark(q)>=.75?1:0)+(D.last?2:0);X.o.splice(j,1);X.sv++;zPay(X,h,x,y-26,h>4?1:0)};
const aHand2=()=>(S.P[meId]?.h||'')[0]||'',zWalk=()=>{const h=aHand2();return h==='l'?.62:h==='c'?.85:1};
const zLast=X=>X.t<62;
/* where a chef stands. Only the host asks */
const zAt=id=>{const o=peers().find(o=>o.id===id);return!o?null:o.me?[me.x,me.y]:[num(o.p.x,0,960),num(o.p.y,0,540)]};
/* ───────── what a chef does. kd says what, st where, q how well ───────── */
function zAct(S,id,st,kd,q){const X=S.Z,p=S.P[id];if(!X||!p||S.ph!=='p')return'';const ids=Object.keys(S.P).sort(),bit=1<<Math.max(0,ids.indexOf(id)),h=p.h,H=zH(h),C=zC(),hold=(i,m)=>{p.h=i;if(m)p.q=m},drop=()=>{p.h='';p.q=[0,0,0]},f=(d,s,u='')=>'f'+d.toString(36)+s+u,more=()=>mix(p.q,[clamp(num(q,0,1,.5),0,1),1,bit]);
 if(kd===30){if(X.p===0){X.rd[id]=1;return'ok'}return''}
 if(X.p!==1)return'';
 if(kd===20){const d=int(st,0,11);if(h)return'full';if(zNeed(d)<1&&!zAhead(d)&&host)return'none';const z=!zD(d).st[0]||!zD(d).st[0][1].length;hold(f(d,z?1:0,z&&C===2&&zD(d).st.length<2?jPort(d,X):''),[z?.9:0,z?1:0,0]);return'take'}
 if(kd===21){const s=zStep(h);if(!s||s[0]==='table')return'no';const n=H.s+1,fin=n>=zD(H.d).st.length;hold(f(H.d,n,fin?C===0&&H.d===0?3:C===2?jPort(H.d,X):'':''),more());return'done'}
 /* the three places: E puts down, E picks up */
 if(kd===22){const i=int(st,0,2);if(X.sp[i].length||!zKeep(h))return'no';X.sp[i]=[1,H.d,H.s,H.u,...p.q];drop();return'put'}
 if(kd===23){const i=int(st,0,2),s=X.sp[i];if(!s.length||h)return'no';X.sp[i]=[];hold(f(s[1],s[2],s[3]||''),[s[4]||0,s[5]||0,s[6]||0]);return'take'}
 if(kd===31){if(st===99){if(!h)return'no';if(H.k==='l'){kLay(X,id);return'put'}if(H.k==='@')jLost(X,h);drop();return'put'}
  const o=S.P[ids[st]];if(!o||o===p||o.h||!h||'lc'.includes(H.k))return'no';o.h=h;o.q=[...p.q];drop();return'throw'}
 if(C===0)return kAct(S,X,p,id,ids,bit,st,kd,q,H,hold,drop,f);if(C===2)return jAct(S,X,p,id,bit,st,kd,q,H,hold,drop);
 if(kd===24){if(!zRdy(h))return'no';const t=int(st,0,2),d=H.d;
  if(C===1){const j=X.o.findIndex(o=>o[0]>>1===t&&o[1]===d);if(j<0){if(X.o.some(o=>o[1]===d)||!zLast(X)&&zSoonD(d))return'no';zPay(X,1,ZTB[t],196);drop();return'serve'}if(d===3||d===4)X.sb[t*3+(d===4?0:1)]=3;else{X.tb[t].push([d+1,16]);if(X.tb[t].length>2)X.tb[t].shift()}zServe(X,j,p.q);drop();return'serve'}
  }
 if(kd===28&&C===1){
  if(st===0){if(h)return'no';hold('k0');return'take'}if(st<4){const t=st-1;if(H.k!=='k'||X.co[t]||!zOpen(t))return'no';X.co[t]=1;drop();zPay(X,1,ZTB[t],196);if(X.ev===1&&[0,1,2].every(i=>X.co[i]||!zOpen(i))){X.ev=0;zPay(X,8,320,190,3)}return'light'}
  if(st===4){if(h)return'no';hold('b0');return'take'}if(st<8){const t=st-5;if(H.k!=='b'||X.sb[t*3+2]>=3)return'no';X.sb[t*3+2]=3;drop();zPay(X,1,ZTB[t]+59,200);return'put'}
  if(st>=10&&st<13){const t=st-10,s=zStep(h);if(!s||s[0]!=='table')return'no';const g=t*2+(H.d===2?1:0);if(!X.co[t]||X.gr[g].length||X.gr[t*2][0]===8)return'no';X.gr[g]=[H.d+1,1,0,mark(p.q)];drop();return'lay'}
  const g=st%10,G1=X.gr[g];if(st>=20&&st<26){if(!G1?.length||G1[1]!==1)return'no';const T=zD(G1[0]-1).g;if(G1[2]<T[0]-.4&&host)return'raw';G1[3]=(G1[3]+(G1[2]<T[1]?1:.35))/2;G1[1]=2;G1[2]=0;return'flip'}
  if(st>=30&&st<36){if(!G1?.length||G1[1]!==2)return'no';const d=G1[0]-1,T=zD(d).g,j=X.o.findIndex(o=>o[0]>>1===g>>1&&o[1]===d);if(G1[2]<T[0]-.4&&host)return'raw';const m=(G1[3]*2+(G1[2]<T[1]?1:.35)+(q>0?q:.8))/4;X.gr[g]=[];if(j<0){zPay(X,1,ZTB[g>>1],196);return'serve'}X.tb[g>>1].push([d+1,16]);if(X.tb[g>>1].length>2)X.tb[g>>1].shift();zServe(X,j,[m,1,bit]);return'serve'}
  if(st>=40&&st<46){if(!G1?.length||G1[1]!==3)return'no';G1[3]++;if(G1[3]>=4){X.gr[g]=[];return'out'}return'press'}
  if(st>=50&&st<53){const t=st-50,j=X.o.findIndex(o=>o[0]>>1===t&&o[1]===7);if(j<0||!X.co[t])return'no';X.tb[t]=[[8,40]];zServe(X,j,[q,1,bit]);return'serve'}
  return'no'}
 return''}
/* only food that is finished in the kitchen may wait on the three places */
const zKeep=h=>{const s=zStep(h),q=zH(h);return q.k==='f'&&(zRdy(h)||!!s&&s[0]==='table')&&!(zC()===0&&(q.d===7||q.d===8))};
/* ───────── the clock and the guests. The host runs this, the others only let the clocks run ───────── */
const ZGOAL=[[[[85,130,165],[135,215,275],[180,280,360]],[[80,130,165],[120,190,240],[160,245,315]],[[80,125,160],[115,175,225],[140,220,280]]],[[[85,130,165],[105,165,210],[125,195,250]],[[95,145,185],[125,195,250],[160,250,320]],[[95,145,185],[115,180,230],[160,250,325]]],[[[70,110,145],[90,140,180],[110,165,220]],[[75,120,155],[85,130,165],[120,190,245]],[[75,115,150],[75,115,145],[120,190,245]]]],zGoals=()=>ZGOAL[zC()][S.df][S.Z.n-1],zStars=()=>zGoals().filter(g=>S.Z.h>=g).length;
const zCap=X=>X.n+1+(S.df>1&&X.n>1?1:0)+(X.n>1&&X.tm>=FT.rush&&X.tm<FT.last?1:0),zWait=(X,d)=>([125,58,48][S.df]+(zD(d).st.length>1?14:0))*[1.3,1.08,1][X.n-1];
/* the next dish: a bag with everything on the menu, so nothing comes back too soon */
const zBag=X=>{const L=[0,1,2,3,4,5,6,7,8].filter(d=>!zD(d).last);const k=X.oi++,r=Math.floor(k/L.length);return[...L].sort((a,b)=>rng(S.sd+r*917+a*31)-rng(S.sd+r*917+b*31))[k%L.length]};
function zStart(X){X.p=1;X.t=FLEN;X.tm=0;X.ot=4;X.nx=[];for(const i in S.P){S.P[i].h='';S.P[i].q=[0,0,0]}for(const b of bots){b.path=null;b.job=null;b.go=-1;b.fresh=true}if(zC()===2)jStart(X);if(zC()===0)X.kz=130}
const zAdd=(X,s,d,m)=>X.o.push([s,d,m,m,++X.zn]);
const zFits=(X,s,d,list)=>!(list.some(o=>o[0]===s)||list.some(o=>o[0]>>1===s>>1&&(o[1]===d||d<2&&o[1]<2)));
/* keep the clouds filled: two, or three with three chefs */
function zClouds(X,L){const want=X.n>2?3:2;X.nx=X.nx.filter(e=>L.includes(e[0]));for(let g=0;X.nx.length<want&&g<8;g++){const d=zBag(X);if(X.nx.some(e=>e[1]===d))continue;const all=[...X.o,...X.nx],f=L.filter(s=>zFits(X,s,d,all));if(!f.length)continue;let s=f[Math.floor(rng(S.sd+X.oi*53+g)*f.length)];if(d===3||d===4){const i=d===4?0:1;s=[...f].sort((a,b)=>X.sb[(a>>1)*3+i]-X.sb[(b>>1)*3+i])[0]}X.nx.push([s,d])}}
function zSpawn(X){const C=zC(),L=C?zAct1():[0,1,2,3,4,5,6,7,8].filter(s=>X.kt[s/3|0]===4),busy=X.o.map(o=>o[0]),fin=zFin();
 if(X.tm>=FT.last){X.nx=[];const most=C===1?3:[2,4,6][X.n-1];if(X.fi<most&&X.ot<=0){const S0=C===1?[0,2,4].filter(s=>!busy.includes(s)&&!X.o.some(o=>o[0]>>1===s>>1&&o[1]===fin)&&X.gr[s].length===0):L.filter(s=>!busy.includes(s));if(S0.length){zAdd(X,S0[Math.floor(rng(S.sd+X.fi*71)*S0.length)],fin,Math.max(20,X.t+3));X.fi++;X.ot=[7,3.5,2][X.n-1]}}return}
 if(C===0)return;if(X.t<62){X.nx=[];return}
 const n=X.o.length;zClouds(X,L);if(X.ot>0&&n>0||n>=zCap(X))return;
 const i=X.nx.findIndex(([s,d])=>zFits(X,s,d,X.o)&&!(d<2&&X.gr[(s>>1)*2].length));if(i<0)return;const[s,d]=X.nx.splice(i,1)[0];if(d===3||d===4)X.sb[(s>>1)*3+(d===4?0:1)]=0;
 zAdd(X,s,d,zWait(X,d));const slow=X.tm<FT.two?1.35:X.tm<FT.team?1:X.ev?1.5:X.tm<FT.rush?1:.8;X.ot=[17,10.5,7.6][X.n-1]*[1.2,.78,.67][S.df]*slow}
function zTick(S,dt,host,wAt){const X=S.Z;S.t=600;if(S.ph==='c'){S.cd-=dt;if(S.cd<=0&&host)S.ph='p';return}if(S.ph!=='p')return;
 /* the start card is open: the clock of the round does not run. Everybody ready, or a few seconds, and it begins */
 if(X.p===0){X.t=Math.max(0,X.t-dt);const hum=Object.keys(S.P).filter(i=>i[0]!=='~');if(host){X.n=clamp(Object.keys(S.P).length,1,3);if(zWaitArt())X.t=Math.max(X.t,1.5);else if(hum.length&&hum.every(i=>X.rd[i]))X.t=Math.min(X.t,.4);if(X.t<=0)zStart(X)}return}
 if(X.p===2)return;X.t=Math.max(0,X.t-dt);X.tm+=dt;const C=zC(),at=t=>X.tm>=t&&X.tm-dt<t,burn=[.8,1,1.25][S.df];X.ot-=dt;if(host)X.n=clamp(Object.keys(S.P).length,1,3);
 for(const o of X.o){let k=1;if(C===1){if(X.gr.some((g,i)=>g[0]===o[1]+1&&i>>1===o[0]>>1&&g[1]<3))k=.6;if(X.sb[(o[0]>>1)*3+2]<=0)k*=1.2}if(zD(o[1]).last)k=1;o[2]-=dt*k}
 if(C===1){X.gr.forEach((g,i)=>{if(!g.length||g[1]>2||!X.co[i>>1])return;let busy=false;for(const id in S.P)if(wAt(id)===110+i)busy=true;if(busy)return;g[2]+=dt*burn;if(host&&g[2]>zD(g[0]-1).g[2]){g[1]=3;g[2]=0;g[3]=0;zPay(X,-2,ZTB[i>>1]+14,226,5)}});
  for(let t=0;t<3;t++)if(zOpen(t)){X.sb[t*3+2]=Math.max(0,X.sb[t*3+2]-dt/[46,30,24][X.n-1]);for(const j of[0,1])X.sb[t*3+j]=Math.max(X.o.some(o=>o[0]>>1===t&&o[1]===4-j)?0:.6,X.sb[t*3+j]-dt/40);
   /* an empty bowl for too long costs a heart */if(X.sb[t*3+2]<=0){X.se[t]+=dt;if(host&&X.se[t]>[20,12,9][S.df]){X.se[t]=0;zPay(X,-1,ZTB[t]-59,240,7)}}else X.se[t]=0}
  for(const L of X.tb){for(const e of L)e[1]-=dt;while(L.length&&L[0][1]<=0)L.shift()}}
 if(C===0)kTick(X,dt,host,at,wAt);if(C===2)jTick(X,dt,host,at);
 if(!host)return;if(at(FT.last))X.ot=0;if(at(FT.team)&&C===1){X.et=45;X.ev=1;X.co=[0,0,0]}
 if(X.ev===1){X.et-=dt;if(X.et<=0)X.ev=0}
 X.o=X.o.filter(o=>{if(o[2]>0)return true;const[x,y]=zBub(o[0]);if(!zD(o[1]).last)X.lo++;zPay(X,-2,x,y-20,4);return false});
 if(C<2)zSpawn(X);
 const fin=C===2?X.jf>=jGoal(X)&&X.jl>5:X.tm>FT.last+8&&!X.o.length&&X.fi>=(C===1?3:[2,4,6][X.n-1])&&X.t<30;
 if(X.t<=0||fin){X.p=2;X.t=0;for(const i in S.P){S.P[i].h='';S.P[i].q=[0,0,0]}}}
/* ───────── on this player's screen: walking ───────── */
const ZWK=[[12,148,628,320],[8,103,632,322],[10,176,630,297]];
const ZWL=[[...KTX().map(x=>[x-86,203,x+86,305]),[584,304,640,360]],
 [[152,148,289,169],[397,144,489,169],[106,158,138,172],[304,158,336,172],[502,158,534,172],...ZTB.map(x=>[x-77,219,x+77,306]),[0,182,40,200],[606,180,640,198]],
 [[72,217,252,275],[388,217,568,275]]];
function KTX(){return[106,320,534]}
const zOpenAt=(x,y,C=zC())=>{const b=ZWK[C];if(x<b[0]||x>b[2]||y<b[1]||y>b[3])return false;return!ZWL[C].some(r=>x>r[0]-6&&x<r[2]+6&&y>r[1]&&y<r[3]+2)};
const zHome=i=>[[[213,196],[427,196],[320,198]],[[220,130],[360,130],[320,190]],[[270,232],[368,232],[270,285]]][zC()][i%3];
/* the lechon needs two. They stay close to each other: nobody can run ahead */
const zMate=()=>{for(const o of peers())if(o.id!==meId&&S.P[o.id]?.h==='l0')return[num(o.p.x,0,960),num(o.p.y,0,540)];return null};
const zTied=(x,y)=>{const h=aHand2(),X=S.Z;if(h==='c')return x>56&&y<209;if(h!=='l')return true;if(!X.lm)return false;const b=zMate();if(!b)return Object.keys(S.P).length<2&&y<196;const d=Math.hypot(x-b[0],y-b[1]),d0=Math.hypot(me.x-b[0],me.y-b[1]);return y<200&&(d<=108||d<d0)&&(d>=84||d>d0)};
function zMove(dt){const X=S.Z;me.m=0;if(X.p!==1||G||!S.P[meId])return;const k=(...a)=>a.some(q=>keys.has(q));let x=(k('d','arrowright')?1:0)-(k('a','arrowleft')?1:0)+stick.x,y=(k('s','arrowdown')?1:0)-(k('w','arrowup')?1:0)+stick.y;const l=Math.hypot(x,y);dashCd-=dt;dash-=dt;
 if(!zOpenAt(me.x,me.y)){let b=1e9,t=null;for(let j=ZWK[zC()][1];j<=ZWK[zC()][3];j+=4)for(let i=ZWK[zC()][0];i<=ZWK[zC()][2];i+=4)if(zOpenAt(i,j)){const d=Math.hypot(i-me.x,j-me.y);if(d<b){b=d;t=[i,j]}}if(t)[me.x,me.y]=t}
 if(l<=.2)return;if(l>1){x/=l;y/=l}me.m=1;me.d=Math.abs(x)>Math.abs(y)*1.05?x<0?1:2:y<0?3:0;const v=(dash>0?240:118)*zWalk()*dt,n=Math.max(1,Math.ceil(v/2));
 for(let i=0;i<n;i++){const sx=x*v/n,sy=y*v/n;if(zOpenAt(me.x+sx,me.y)&&zTied(me.x+sx,me.y))me.x+=sx;else if(Math.abs(y)<.3&&!'lc'.includes(aHand2()||'-'))for(const o of[-5,5,-11,11])if(zOpenAt(me.x+sx,me.y+o)){me.y+=Math.sign(o)*v/n*.8;break}if(zOpenAt(me.x,me.y+sy)&&zTied(me.x,me.y+sy))me.y+=sy;else if(Math.abs(x)<.3&&!'lc'.includes(aHand2()||'-'))for(const o of[-5,5,-11,11,17,-17])if(zOpenAt(me.x+o,me.y+sy)){me.x+=Math.sign(o)*v/n*.8;break}}}
/* a job: one or more short games, then what it gives. pk: what goes into the box in the packing game */
function zJob(L,cb,pk,w){if(asBot){aBJ=[w||L.length*.8,cb];return}const list=L.map(k=>({t:'cook',look:k,title:FART.JOBN[k]||HGS[k]||'',skin:'',n:CK[k].n||1,item:'~',c:['#e9e2d0','#cfc6b0','#ffffff']}));if(/^lu0/.test(L[0]))list[0].title='Lay the filling';if(L[1]==='lu2')list[1].title='Roll it tight';
 G={kind:'feast',st:Math.max(0,me.w),L:lv(S),list,at:-1,marks:0,was:'',need:false,wait:0,solo:list,cb,pk};keys.clear();nextJob();$('game').hidden=false;requestAnimationFrame(jobRoom);$('touch').style.visibility='hidden';publish(true)}
const zBusy=n=>peers().find(o=>!o.me&&S.P[o.id]&&o.p.w===n),zGone=()=>aNo('Nobody needs that any more');
/* everything in reach. f and e: what the two keys do here. gl: it glows. bp: how much an NPC wants it */
function zSpots(){const X=S.Z,C=zC(),h=aHand(),H=zH(h),L=[],ST=zS(),step=zStep(h),rdy=zRdy(h),add=(id,r,k,tx,go,o)=>L.push({id,r,k,tx,go,...o});if(X.p!==1)return L;
 const work=(id,jobs,cb,pk,wt)=>{const w=zBusy(id);if(w)return aNo(short(w)+' is working here');zJob(jobs,cb,pk,wt)},take=(d)=>{const r=send(d,20);if(r==='none')zGone();return r==='take'},say=j=>FART.JOBN[j]||HGS[j]||'';
 ST.forEach((s,si)=>{if(C===0&&(/grill|fire/.test(s.k)||s.k==='carve'&&X.lc!==2)||s.k==='box'||C===2&&(X.tm>=JLAST||s.k==='grill'||s.k==='ice'))return;for(let i=0;i<s.n;i++){const id=10+si*4+i,r=zRect(s,i),up=[(r[0]+r[2])/2,s.r[1]-8],busy=!!zBusy(id);
  /* the food in your hands goes here next */
  if(step&&step[0]===s.k){const j=step[1];add(id,r,'f',say(j[0])||zN(H.d),()=>work(id,j,q=>{if(send(0,21,q)==='done')sfx('oven_ding',.4)}),{on:!busy,gl:1,at:up,bp:10});}
  else if(!h){const d=zPick(s.k);if(d>=0){const now=zNeed(d)>0,calm1=now||C===0||!X.o.some(o=>zNeed(o[1])>0&&zD(o[1]).st[0]&&!zD(o[1]).last),wish=now?6+zUrge(d):calm1?3:1.5,j=zD(d).st[0][1];if(!j.length)add(id,r,'e','Take the '+(d===2&&C===1?'mushrooms and garlic':zLow(d)),()=>{if(take(d))sfx('ingredient_pop')},{on:1,gl:calm1,at:calm1?up:null,dish:d,bp:wish});
   else add(id,r,'f',zN(d)+': '+say(j[0]).replace(/^[A-Z]/,c=>c.toLowerCase()),()=>{const w=zBusy(id);if(w)return aNo(short(w)+' is working here');if(!take(d))return;zJob(j,q=>{if(send(0,21,q)==='done')sfx('oven_ding',.4)})},{on:!busy,gl:calm1,at:calm1?up:null,dish:d,bp:wish})}
   else if(!/^(coal|side)$/.test(s.k)&&!s.mid)add(id,r,'f',s.w,()=>aNo('Nobody needs this now'),{on:0})}
  }});
 /* the three places for food that is ready. Only E, and one press does one thing */
 if(!(C===2&&X.tm>=JLAST)){const nm=['tray','tray','mat'][C],put=zKeep(h),wants=put&&zWants(H.d);
  ZSP[C].forEach(([x,y],i)=>{const e=X.sp[i],r=C===1?[x-10,y-14,x+10,y+30]:C===0?[x-17,y-12,x+17,y+12]:[x-24,y-20,x+24,y+38];
   if(put&&!e.length)add(140+i,r,'e','Put it on the '+nm,()=>{if(send(i,22)==='put')sfx('ingredient_pop')},{on:1,gl:!wants,spot:i,first:C===0&&me.y>306&&!wants?1:-.1,bp:wants||X.sp.findIndex(e=>!e.length)!==i?0:7});
   else if(put&&X.sp.every(e=>e.length))add(140+i,r,'e','This '+nm+' is full',()=>{sfx('oops',.4);aNo('All three are full. Keep it in your hands')},{on:0,first:-1});
   else if(!h&&e.length){const w=zWants(e[1]);add(140+i,r,'e','Take the '+zLow(e[1]),()=>{if(send(i,23)==='take')sfx('ingredient_pop')},{on:1,gl:w,spot:i,first:w?.6:-.4,bp:w?11:0})}})}
 if(C===0)kSpots(X,h,H,step,rdy,add,work,take);if(C===2)jSpots(X,h,H,step,rdy,add,work,take);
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
 return L}
/* does somebody wait for this dish right now */
const zWants=d=>{const X=S.Z,C=zC();return C===0?kWantsNow(d,X):C===2?jWants(d,X):X.o.some(o=>o[1]===d)};
const zUrge=d=>{const X=S.Z,C=zC();if(C===2)return jUrge(d,X);if(C===0&&d!==8)return kUrge(d,X);const o=X.o.filter(o=>o[1]===d).map(o=>1-o[2]/o[3]);return o.length?Math.max(...o)*2:-1.5};
const zDist=r=>Math.hypot(Math.max(r[0]-me.x,0,me.x-r[2]),Math.max(r[1]-me.y,0,me.y-r[3]));
/* the best thing to do for each key */
function zFind(L,k){let b=null,s=1e9;for(const o of L){if(k&&o.k!==k)continue;const d=zDist(o.r);if(d>19)continue;const v=d+(o.on?0:60)-(o.first||0)*24+(o.low?18:0)+Math.abs((o.r[0]+o.r[2])/2-me.x)*.02;if(v<s){s=v;b=o}}return b}
function zKey(k){if(!FEA())return;const X=S.Z;if(G||S.ph!=='p'||!S.P[meId])return;if(X.p===0){if(k==='e'||k==='f'){send(0,30);sfx('ui_tap',.4)}return}if(X.p!==1||'123c'.includes(k))return;const h=aHand();
 if(k==='h'){helpT=performance.now()+5000;publish(true);aSay('You called for help');return}
 if(k==='q'){if(!h)return;send(99,31);aSay(h[0]==='l'?'You put the lechon down':h[0]==='c'?'You let go of the cart':'You put it away');return}
 if(k==='r'&&(h==='l0'||h==='c'))return zKey('q');if(k==='r'){if(!h||'lc'.includes(h[0]))return aNo('Pick up food first, then throw it to a teammate');const ids=Object.keys(S.P).sort(),o=peers().filter(q=>!q.me&&S.P[q.id]&&!S.P[q.id].h).map(q=>[Math.hypot(num(q.p.x,0,960)-me.x,num(q.p.y,0,540)-me.y),q.id]).sort((a,b)=>a[0]-b[0])[0];if(!o||o[0]>230)return aNo('Nobody with free hands is close enough');if(send(ids.indexOf(o[1]),31)==='throw')sfx('whoosh',.5);return}
 if(k!=='e'&&k!=='f')return;const L=zSpots();/* E lets go of the lechon or the cart when there is nothing else to do with it */if(k==='e'&&(h==='l0'||h==='c')&&!zFind(L.filter(o=>o.on),'e'))return zKey('q');const s=zFind(L,k)||zFind(L);if(!s)return;if(s.k!==k&&s.on)return aNo('Press '+(coarse()?s.k==='e'?'Grab':'Cook':KN(s.k).toUpperCase())+' for that');me.w=s.id;s.go();if(!G)me.w=-1}
/* ───────── NPCs: the same places and the same rules as a player. They take the job nobody is doing ───────── */
let zGr=null,zGk='';
function zGrid(){const C=zC();if(zGk!==C+''){zGk=C+'';const c=8,W=80,H=45,m=new Uint8Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++)m[y*W+x]=zOpenAt((x+.5)*c,(y+.5)*c)?1:0;zGr={c,W,H,m}}return zGr}
function zPath(b,r){const{c,W,H,m}=zGrid(),id=(x,y)=>y*W+x,near=(x,y)=>Math.hypot(Math.max(r[0]-x,0,x-r[2]),Math.max(r[1]-y,0,y-r[3]))<=14;let sx=clamp(Math.floor(b.x/c),0,W-1),sy=clamp(Math.floor(b.y/c),0,H-1);if(!m[id(sx,sy)]){let bd=99,q=null;for(let y=-6;y<7;y++)for(let x=-6;x<7;x++){const X=sx+x,Y=sy+y;if(X>=0&&Y>=0&&X<W&&Y<H&&m[id(X,Y)]&&Math.hypot(x,y)<bd){bd=Math.hypot(x,y);q=[X,Y]}}if(q)[sx,sy]=q}
 const from=new Int32Array(W*H).fill(-2),q=[id(sx,sy)];from[q[0]]=-1;for(let i=0;i<q.length;i++){const n=q[i],x=n%W,y=(n-x)/W;if(near((x+.5)*c,(y+.5)*c)){const o=[];let k=n;while(k>=0){o.unshift([(k%W+.5)*c,(Math.floor(k/W)+.5)*c]);k=from[k]}return o}
  for(const[a,d]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){const X=x+a,Y=y+d;if(X<0||Y<0||X>=W||Y>=H)continue;const k=id(X,Y);if(from[k]!==-2||!m[k]||a&&d&&(!m[id(X,y)]||!m[id(x,Y)]))continue;from[k]=n;q.push(k)}}return null}
function zBotPick(b){const h=aHand(),L=zSpots().filter(o=>o.on&&o.bp>0),others=bots.filter(o=>o!==b),going=new Set(others.map(o=>o.go)),dish=new Set(others.filter(o=>o.path&&o.dish>=0).map(o=>o.dish)),hum=peers().filter(o=>!isNpc(o.id)&&S.P[o.id]);let v=-1e9,w=null;
 for(const o of L){if(!o.mash&&going.has(o.id)||zBusy(o.id)&&!o.mash)continue;if(o.dish>=0&&dish.has(o.dish)&&zNeed(o.dish)<2)continue;let s=o.bp*30-zDist(o.r)*.16;if(!h&&!o.mash&&hum.some(q=>!S.P[q.id].h&&zDistTo(q.p,o.r)<34&&zDistTo(q.p,o.r)<zDist(o.r)))s-=o.team?0:140;if(s>v){v=s;w=o}}
 if(w)return w;if(h){const H=zH(h);b.idle=(b.idle||0)+1;if(b.idle>('f@'.includes(H.k)?14:4)){b.idle=0;return'drop'}}return null}
const zDistTo=(p,r)=>{const x=num(p.x,0,960),y=num(p.y,0,540);return Math.hypot(Math.max(r[0]-x,0,x-r[2]),Math.max(r[1]-y,0,y-r[3]))};
/* how good a helper an NPC is: how long a job takes, how fast it walks, how long it thinks. On Medium and Hard they are slow, so the players matter */
const zSl=b=>b.sk||[[1.15,90,.9],[1.5,82,1.4],[1.65,80,1.6]][S.df];
function zBots(dt){const X=S.Z;if(S.ph!=='p'||!X)return;bots.forEach((b,n)=>{if(!S.P[b.id])return;b.m=0;if(b.fresh){b.fresh=false;const i=Object.keys(S.P).sort((a,c)=>(a[0]==='~')-(c[0]==='~')).indexOf(b.id);[b.x,b.y]=zHome(Math.max(0,i));b.path=null;b.job=null;b.go=-1;b.w=-1;b.dish=-1;b.wait=.8+n*.6}
  if(X.p!==1)return;b.wait-=dt;if(b.wait>0)return;if(b.job){const f=b.job;b.job=null;f();b.w=-1;b.go=-1;b.dish=-1;b.wait=zSl(b)[2]+Math.random()*.5;return}
  if(zC()===0&&kBot(b,dt))return;
  if(!b.path){const o=as(b,()=>zBotPick(b));if(o==='drop'){act(S,b.id,99,31);b.wait=.6;return}if(!o){b.go=-1;b.dish=-1;b.wait=.45;return}b.idle=0;const p=zPath(b,o.r);if(!p){b.wait=.7;b.go=-1;return}b.go=o.id;b.dish=o.dish??-1;b.path=p;b.age=0;return}
  b.age+=dt;const v=zSl(b)[1]*dt;if(b.path.length){const[tx,ty]=b.path[0],dx=tx-b.x,dy=ty-b.y,f=Math.hypot(dx,dy);if(f<=v){b.x=tx;b.y=ty;b.path.shift()}else{b.x+=dx/f*v;b.y+=dy/f*v}b.m=1;b.d=Math.abs(dx)>Math.abs(dy)*1.05?dx<0?1:2:dy<0?3:0;if(b.age>9)b.path=null;return}
  b.path=null;const o=as(b,()=>zSpots().find(o=>o.id===b.go&&o.on&&zDist(o.r)<=21));if(!o){b.go=-1;b.dish=-1;b.wait=.2;return}b.d=(o.r[1]+o.r[3])/2<b.y?3:0;
  aBJ=null;as(b,()=>{me.w=o.id;o.go()});if(aBJ){const J=aBJ;aBJ=null;b.w=o.id;b.wait=(1+J[0]*3.6)*zSl(b)[0];b.job=()=>as(b,()=>J[1](clamp([.7,.78,.84][S.df]+(Math.random()-.5)*.25,0,1)))}else{b.go=-1;b.dish=-1;b.wait=zSl(b)[2]*.6}})}
