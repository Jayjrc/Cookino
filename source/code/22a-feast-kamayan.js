/* ===== Feast in the Philippines: three kamayan tables (Dec 28) =====
   Lay the leaves full before the group sits down. Then all six eat at once, and the team fills the holes. One charcoal grill for everybody.
   kt a table: 0 closed, 1 being laid, 2 eating, 3 has to be cleared, 4 dessert. kl and km the time left. kw which foods this group wants.
   kv how many banana leaves lie on it: food only goes on two leaves.
   kr the rice, three parts for each table. kf the food, six kinds for each table. kg the grill: fish, shrimp, eggplant, each [side, time, how well]. */
/* one side is golden after 5 seconds. Up to 9.5 is perfect, after 18 it burns */
const KGR=[5,9.5,18],KX=[106,320,534],KLN=[3,2,4],KLX=[306,345,379];
/* the grill of the Philippines and of Japan. xs, y: where the hearts pop up when something burns */
const zGrill=(X,dt,host,xs,y)=>X.kg.forEach((g,i)=>{if(!g.length||g[0]>2)return;g[1]+=dt*[.85,1,1.12][S.df];if(host&&g[1]>KGR[2]){X.kg[i]=[3,0,0];zPay(X,-2,xs[i],y,5)}});
const kOpen=(t,X=S.Z)=>X.tm>=[[0,125,250],[0,60,190],[0,30,110]][X.n-1][t];
const kWants=(t,X=S.Z)=>[1,2,3,4,5,6].filter(d=>X.kw[t]>>d&1),kAmt=(t,d,X=S.Z)=>X.kf[t*6+d-1];
/* with one chef everything goes slower. While the lechon is carried it goes slower too */
const kSlow=X=>[.52,.66,.8][X.n-1]*[.78,1,1.2][S.df]*(X.ev===3?X.lc>1?.8:X.lm?X.n<3?.4:.7:1:1);
const kParts=X=>[1,2,2][X.n-1],kAsks=(t,X=S.Z)=>X.ev===3&&X.lc===2&&(X.kt[t]===1||X.kt[t]===2)&&X.kv[t]>1&&X.kp[t]<kParts(X),kPart=(t,X=S.Z)=>(t+X.kp[t]+S.sd)%3,KPN=['skin','belly','ribs'],kPd=(t,X=S.Z)=>9+kPart(t,X);
function kNew(X,t){X.kt[t]=1;X.kn[t]++;const n=clamp([2,3,4][S.df]+(X.n>1&&X.kn.reduce((a,b)=>a+b)>1?1:0)-(X.n<2&&S.df>1?1:0),2,5),L=[1,2,3,4,5,6].sort((a,b)=>rng(S.sd+t*31+X.kn[t]*17+a*7)-rng(S.sd+t*31+X.kn[t]*17+b*7)),g=L.find(d=>d>1&&d<5),p=L.find(d=>d===1||d>4),w=[g,p,...L.filter(d=>d!==g&&d!==p)].slice(0,n);
 X.kw[t]=w.reduce((a,d)=>a|1<<d,0);for(let i=0;i<3;i++)X.kr[t*3+i]=0;for(let i=0;i<6;i++)X.kf[t*6+i]=0;X.kv[t]=0;X.km[t]=X.kl[t]=(n+1.4)*17+12;X.kb[t]=X.kj[t]=0}
const kSit=(X,t)=>{X.kt[t]=2;X.km[t]=X.kl[t]=66;X.kb[t]=X.kj[t]=0};
/* what is missing at a table, and what will be missing soon */
const kLack=(t,d,X,m=.36)=>{const p=X.kt[t];if(p!==1&&p!==2)return 0;if(d===0){let n=0;for(let i=0;i<3;i++)if(X.kr[t*3+i]<(p===1?.6:m))n++;return n}return X.kw[t]>>d&1&&kAmt(t,d,X)<(p===1?.3:m)?1:0};
const kCount=(d,X,m)=>[0,1,2].reduce((a,t)=>a+(X.kt[t]===2&&X.kl[t]<9?0:kLack(t,d,X,m)),0);
const kHave=(d,X)=>{if(d)return zFly(d,X);let u=0;for(const i in S.P){const q=zH(S.P[i].h);if(q.k==='f'&&q.d===0)u+=q.u||3}for(const s of X.sp)if(s.length&&s[1]===0)u+=s[3]||3;return u};
const kNeed=(d,X=S.Z)=>d===7?0:d>8?[0,1,2].filter(t=>kAsks(t,X)&&kPd(t,X)===d).length-zFly(d,X):X.t<48?0:d?kCount(d,X)-kHave(d,X):Math.ceil((kCount(0,X)-kHave(0,X))/3);
/* cooking ahead: the food is still on the leaves, but it goes down, and there is a free leaf for it */
const kSoon=(d,X=S.Z)=>d<7&&X.t>70&&X.sp.some(e=>!e.length)&&(d?kCount(d,X,.8)>zFly(d,X):kCount(0,X,.75)>=2&&kHave(0,X)<2);
const kWantsNow=(d,X)=>d>8?[0,1,2].some(t=>kAsks(t,X)&&kPd(t,X)===d):[0,1,2].some(t=>kLack(t,d,X)>0)||d===8&&X.o.some(o=>o[1]===8);
const kUrge=(d,X)=>{let v=-1.5;if(d>8){for(let t=0;t<3;t++)if(kAsks(t,X)&&kPd(t,X)===d)v=Math.max(v,2.6-X.ko[t]/72);return v}for(let t=0;t<3;t++)if(kLack(t,d,X))v=Math.max(v,X.kt[t]===1?2-2*X.kl[t]/X.km[t]:1.6);return v+(d===0?.6:0)};
const kPick=k=>{const X=S.Z;let b=-1,v=-9;for(const d of[0,1,2,3,4,5,6,9,10,11]){if(zD(d).st[0][0]!==k)continue;const n=kNeed(d,X)>0,u=n?kUrge(d,X):kSoon(d,X)?-3:-9;if(u>v){v=u;b=d}}return b};
const kHoles=(t,X=S.Z)=>{let n=0;for(let i=0;i<3;i++)if(X.kr[t*3+i]<=.02)n++;for(const d of kWants(t,X))if(kAmt(t,d,X)<=.02)n++;return n};
/* leaves that chefs already carry to a table */
const kLeaf=X=>[0,1,2].reduce((a,t)=>a+(X.kt[t]===1?2-X.kv[t]:0),0)-Object.values(S.P).reduce((a,p)=>a+(p.h[0]==='g'?+p.h[1]||0:0),0);
const kFull=(t,X)=>X.kv[t]>1&&![0,1,2].some(i=>X.kr[t*3+i]<.5)&&!kWants(t,X).some(d=>kAmt(t,d,X)<.3);
/* put the lechon down where it is. It is never lost */
const kLay=(X,id)=>{const L=Object.keys(S.P).filter(i=>S.P[i].h==='l0');if(X.lm){const a=zAt(id),b=L.filter(i=>i!==id).map(zAt)[0];if(a){const m=b||[a[0]+(a[0]>320?-92:92),a[1]];X.lx=clamp((a[0]+m[0])/2,70,570);X.ly=clamp((a[1]+m[1])/2,156,196)}}S.P[id].h='';S.P[id].q=[0,0,0];if(L.length<3)X.lm=0};
const kTill=[FT.team,FT.last-22];
function kTick(X,dt,host,at,wAt){const sl=kSlow(X)*dt;
 /* the grill works like in Korea: lay it, flip it when it is golden, take it off when the other side is golden. Nothing cooks while a chef is right there with a full mind on it: it only burns after a good while */
 zGrill(X,dt,host,KLX,116);
 for(let t=0;t<3;t++){const cx=KX[t];if(host&&!X.kt[t]&&kOpen(t,X)&&X.t>110)kNew(X,t);
  if(X.kt[t]===1){X.kl[t]=Math.max(0,X.kl[t]-sl);if(host&&kFull(t,X)){const h=4+(X.kl[t]/X.km[t]>.35?2:0);zPay(X,h,cx,176,3);X.sv++;kSit(X,t)}else if(host&&X.kl[t]<=0){X.lo++;zPay(X,-3,cx,176,4);kSit(X,t)}}
  else if(X.kt[t]===2){X.kl[t]=Math.max(0,X.kl[t]-dt*(X.ev===3&&X.lm?.4:1));for(let i=0;i<3;i++)X.kr[t*3+i]=Math.max(0,X.kr[t*3+i]-sl*(.6+rng(S.sd+t*19+i*7+X.kn[t]*5)*.9)/40);for(let d=1;d<7;d++)X.kf[t*6+d-1]=Math.max(0,X.kf[t*6+d-1]-sl*(.6+rng(S.sd+t*23+d*11+X.kn[t]*3)*.9)/44);
   const n=kHoles(t,X);if(n>(S.df?0:1))X.kb[t]+=dt*(n>2?1.6:1);else X.kb[t]=Math.max(0,X.kb[t]-dt);if(!n){X.kj[t]+=dt;if(host&&X.kj[t]>=11){X.kj[t]=0;zPay(X,1,cx+[-58,0,56][Math.floor(X.tm)%3],168)}}
   if(host&&X.kb[t]>=[22,14,11][S.df]*[1.5,1.1,1][X.n-1]){X.kb[t]=0;X.lo++;zPay(X,-2,cx+52,196,4)}
   if(host&&X.kl[t]<=0){X.kt[t]=3;zPay(X,3,cx,176,1);X.sv++;if(X.ks[1]&&X.ks[0]===t)X.ks=[0,0,0]}}
  if(host&&X.tm>=FT.last&&X.kt[t]!==4&&X.kn[t]){if(X.kt[t]===2)zPay(X,2,cx,176,1);X.kt[t]=4;X.ks=[0,0,0]}}
 /* sisig: a surprise order on a hot plate */
 if(Object.values(S.P).some(p=>p.h.startsWith('f7')))X.kc+=dt;
 if(X.ks[1]){X.ks[2]-=dt*(X.ks[1]<3?[.6,.9,1][X.n-1]*(X.ev===3?.4:1):1);if(host&&X.ks[2]<=0){if(X.ks[1]===1){const t=X.ks[0];X.lo++;zPay(X,-2,KX[t]+56,150,4)}X.ks=[0,0,0];X.kz=X.tm+[48,34,30][X.n-1]}}
 else if(host&&X.tm>X.kz&&X.kz>0&&X.t>85&&!(X.ev===3&&X.n<3)){const t=[0,1,2].filter(t=>X.kt[t]===2&&X.kl[t]>30);if(t.length){X.ks=[t[Math.floor(rng(S.sd+Math.floor(X.tm))*t.length)],1,46]}}
 /* the lechon: turned five times, then two chefs carry it past the tables */
 if(host&&!X.lc&&X.ev!==3&&X.tm>=FT.team&&X.lr>=5&&X.tm<kTill[1]-20){X.ev=3;X.kp=[0,0,0];X.ko=[0,0,0]}
 if(host&&X.lm&&Object.values(S.P).filter(p=>p.h==='l0').length<(Object.keys(S.P).length>1?2:1))X.lm=0;
 if(X.ev===3){for(let t=0;t<3;t++)if(kAsks(t,X)){if(X.ko[t]<=0)X.ko[t]=72;X.ko[t]-=dt*[.8,1,1.25][S.df];if(host&&X.ko[t]<=0){X.kp[t]++;X.ko[t]=0;X.lo++;zPay(X,-2,KX[t]+56,150,4)}}
  const all=X.lc===2&&![0,1,2].some(t=>X.kn[t]&&X.kp[t]<kParts(X));if(host&&(all||X.tm>=kTill[1])){if(all)zPay(X,4,320,150,3);X.lc=X.lc===2?3:4;X.ev=0;X.lm=0;for(const i in S.P){const h=S.P[i].h;if(h[0]==='l'||/^f[9ab]/.test(h))S.P[i].h=''}X.sp=X.sp.map(e=>e[1]>8?[]:e)}}}
/* is the lechon in front of the carving table */
const kAtTable=X=>{const L=Object.keys(S.P).filter(i=>S.P[i].h==='l0').map(zAt).filter(Boolean);if(!L.length)return false;const m=L.length>1?(L[0][0]+L[1][0])/2:L[0][0]-46;return m>=535&&L[0][1]<196};
function kAct(S,X,p,id,ids,bit,st,kd,q,H,hold,drop,f){const h=p.h;
 if(kd===24){if(H.d!==8||!zRdy(h))return'no';const t=int(st,0,2),j=X.o.findIndex(o=>(o[0]/3|0)===t&&o[1]===8);if(j<0)return'no';zServe(X,j,p.q);drop();return'serve'}
 if(kd!==29)return'';
 if(st<3){if(H.d!==0||!zRdy(h)||X.kv[st]<2)return'no';const t=st;if(X.kt[t]!==1&&X.kt[t]!==2)return'no';let i=int(Math.round(q*2),0,2);if(X.kr[t*3+i]>.75)i=[0,1,2].sort((a,b)=>X.kr[t*3+a]-X.kr[t*3+b])[0];if(X.kr[t*3+i]>.75)return'no';const hole=X.kt[t]===2&&X.kr[t*3+i]<=.36;X.kr[t*3+i]=1;zPay(X,hole||X.kt[t]===1?1:0,KX[t]-48+i*48,200);if(H.u>1)p.h=f(0,H.s,H.u-1);else drop();return'serve'}
 if(st<6){const t=st-3,d=H.d;if(!zRdy(h)||!d||d>6||X.kv[t]<2||X.kt[t]!==1&&X.kt[t]!==2||!(X.kw[t]>>d&1)||kAmt(t,d,X)>.85)return'no';const lo=kAmt(t,d,X)<=.36;X.kf[t*6+d-1]=1;zPay(X,(lo?2:1)+(mark(p.q)>=.75&&lo?1:0),KX[t],196);drop();return'serve'}
 if(st<9){const t=st-6;if(h||X.kt[t]!==3)return'no';zPay(X,1,KX[t],196);X.kv[t]=0;if(X.t>100)kNew(X,t);else X.kt[t]=0;return'clear'}
 if(st===10){X.lr=Math.min(5,X.lr+1);return'turn'}
 if(st===11){if(h||X.ev!==3||X.lc>1||ids.filter(i=>S.P[i].h==='l0').length>1)return'no';X.lc=1;hold('l0',[0,0,0]);if(ids.length<2||ids.filter(i=>S.P[i].h==='l0').length>1)X.lm=1;return'take'}
 /* the lechon goes on the carving table, once. Then its pieces are food like any other */
 if(st===12){if(H.k!=='l'||!X.lm||!kAtTable(X))return'no';X.lc=2;X.lm=0;X.kp=[0,0,0];X.ko=[0,0,0];for(const i of ids)if(S.P[i].h==='l0')S.P[i].h='';zPay(X,6,595,96,3);return'put'}
 if(st>=20&&st<23){const t=st-20;if(!zRdy(h)||!kAsks(t,X)||kPd(t,X)!==H.d)return'no';X.kp[t]++;const n=4+(X.ko[t]>36?1:0)+(mark(p.q)>=.75?1:0);X.ko[t]=0;X.sv++;zPay(X,n,KX[t]+56,150,1);drop();return'serve'}
 /* banana leaves */
 if(st===60){if(h||kLeaf(X)<1)return'no';hold('g'+Math.min(2,kLeaf(X)),[0,0,0]);return'take'}
 if(st>60&&st<64){const t=st-61,n=+h[1]||0;if(H.k!=='g'||X.kt[t]!==1||X.kv[t]>1)return'no';X.kv[t]++;zPay(X,X.kv[t]>1?1:0,KX[t],196);if(n>1)p.h='g'+(n-1);else drop();return'leaf'}
 if(st===30){if(h||X.ks[1]!==1||Object.values(S.P).some(p=>p.h.startsWith('f7')))return'no';X.kc=0;hold(f(7,0),[.9,1,0]);return'take'}
 if(st===31){if(H.d!==7||H.k!=='f'||X.ks[1]!==1)return'no';X.ks=[X.ks[0],2,60];zPay(X,X.kc<16?2:1,KX[X.ks[0]],196);drop();return'put'}
 if(st===32){if(X.ks[1]!==2)return'no';const t=X.ks[0];X.ks=[t,3,13];X.sv++;zPay(X,4+(q>=.75?1:0),KX[t],176,1);return'serve'}
 if(st>40&&st<44){const i=st-41;if(X.kg[i].length)return'no';const d=KLN[i];if(h?!(H.k==='f'&&H.d===d&&H.s===zD(d).st.length-1):d===3||kNeed(d,X)<1&&!kSoon(d,X)&&host)return'no';X.kg[i]=[1,0,h?mark(p.q)||.8:.8];if(h)drop();return'lay'}
 if(st>43&&st<47){const g=X.kg[st-44];if(!g.length||g[0]!==1||g[1]<KGR[0]-.3&&host)return'no';const ok=g[1]<KGR[1];g[2]=(g[2]+(ok?1:.6))/2;g[0]=2;g[1]=0;if(ok)zPay(X,1,KLX[st-44],96,9);return ok?'perfect':'flip'}
 if(st>46&&st<50){const i=st-47,g=X.kg[i];if(h||!g.length||g[0]!==2||g[1]<KGR[0]-.3&&host)return'no';const m=(g[2]+(g[1]<KGR[1]?1:.6))/2;X.kg[i]=[];hold(f(KLN[i],zD(KLN[i]).st.length),[m,1,bit]);return'take'}
 if(st>49&&st<53){if(X.kg[st-50][0]!==3)return'no';X.kg[st-50]=[];return'out'}
 return'no'}
/* everything in reach at the beach */
function kSpots(X,h,H,step,rdy,add,work,take){const late=X.tm>=FT.last,G0=ZST[0][3].r;
 /* the grill: lay, flip, take */
 if(!late&&H.k!=='l'){KLN.forEach((d,i)=>{const g=X.kg[i],r=[KLX[i]-17,118,KLX[i]+17,142],at=[KLX[i],104],nm=zLow(d);
   if(!g.length){if(h?H.k==='f'&&H.d===d&&step&&step[0]==='grill':d!==3&&(kNeed(d,X)>0||kSoon(d,X))){const now=!!h||kNeed(d,X)>0;add(50+i,h?[G0[0],118,G0[2],142]:r,'e','Lay the '+nm.replace('grilled ','')+' on the grill',()=>{if(send(41+i,29)==='lay')sfx('sizzle',.4);else zGone()},{on:1,gl:1,first:h?1:.3,lane:i,at:h?null:[KLX[i],92],dish2:h?-1:d,bp:h?12:now?6.6+kUrge(d,X):3})}return}
   if(g[0]===3)add(53+i,r,'f','Scrape off the burnt '+nm.replace('grilled ',''),()=>{send(50+i,29);sfx('whoosh',.3)},{on:1,gl:1,first:1.4,lane:i,bp:h?0:9});
   else if(g[1]>=KGR[0]){if(g[0]===1)add(53+i,r,'f','Flip the '+nm.replace('grilled ',''),()=>{const q=send(44+i,29);if(q==='flip'||q==='perfect'){sfx('sizzle',.7);sfx('whoosh',.35);if(q==='perfect')sfx('correct',.5);aHit=1}},{on:1,gl:1,first:1.4,lane:i,bp:11});else if(!h)add(50+i,r,'e','Take the '+nm,()=>{if(send(47+i,29)==='take')sfx('ingredient_pop')},{on:1,gl:1,first:1.4,lane:i,bp:11.5});else add(50+i,r,'e','Free your hands to take the '+nm,()=>aNo('Free your hands first. Leave the food on a leaf'),{on:0})}});
  }
 KX.forEach((cx,t)=>{const r=[cx-84,213,cx+84,295],P=X.kt[t];if(!P)return;
  if(P===3&&!late){if(!h)add(100+t,r,'e','Clear the table for the next group',()=>{if(send(6+t,29)==='clear')sfx('correct',.4)},{on:1,gl:1,first:.6,tb:t,bp:8.6});return}
  if(P===1&&!late&&H.k==='g')add(100+t,r,'e',X.kv[t]>1?'This table has its leaves':'Lay the leaf on table '+(t+1),()=>{if(X.kv[t]>1)return aNo('This table has its leaves');if(send(61+t,29)==='leaf')sfx('ingredient_pop')},{on:X.kv[t]<2,gl:X.kv[t]<2,first:.8,tb:t,bp:X.kv[t]<2?12.5+X.kv[t]:0});
  if((P===1||P===2)&&!late&&(rdy&&H.d<7&&H.k==='f')&&X.kv[t]<2){add(100+t,r,'e','Lay banana leaves here first',()=>aNo('Lay two banana leaves on this table first. They are at the bottom'),{on:0})}
  else if((P===1||P===2)&&!late){
   if(rdy&&H.d===0){const i=clamp(Math.floor((me.x-(cx-72))/48),0,2),L=asBot?[0,1,2].map(j=>[j,X.kr[t*3+j]]).filter(e=>e[1]<(P===1?.6:.75)):[[i,X.kr[t*3+i]],...[0,1,2].map(j=>[j,X.kr[t*3+j]])].filter(e=>e[1]<=.75);const j=L[0]?.[0];add(100+t,asBot&&L.length?[cx-60+j*48,213,cx-36+j*48,295]:r,'e',L.length?'Pour the rice here':'The rice is still full here',()=>{if(j===undefined)return aNo('The rice is still full here');if(send(t,29,j/2)==='serve')sfx('dish_complete',.6)},{on:L.length>0,gl:L.length>0&&kLack(t,0,X)>0,first:.6,tb:t,bp:L.length?11.5+L.length*.4:0})}
   else if(rdy&&H.d<7){const a=X.kw[t]>>H.d&1?kAmt(t,H.d,X):9,ok=a<=.85;add(100+t,r,'e',ok?'Lay it on the leaves':a>8?'This group did not ask for that':'There is still enough here',()=>{if(!ok)return aNo(a>8?'This group did not ask for that':'There is still enough here. Leave it on a leaf in front');if(send(3+t,29)==='serve'){sfx('dish_complete',.8);sfx('coin_reward',.4)}},{on:ok,gl:ok&&kLack(t,H.d,X)>0,first:.6,tb:t,bp:ok?a<.4?12.5-(P===1?0:a):4:0})}}
  if(H.k==='f'&&H.d===7&&X.ks[1]===1&&X.ks[0]===t)add(100+t,r,'e','Bring the hot plate here',()=>{if(send(31,29)==='put')sfx('sizzle',.5)},{on:1,gl:1,first:1,tb:t,bp:13});
  if(X.ks[1]===2&&X.ks[0]===t&&!h)add(103+t,r,'f','Crack the egg and mix the sisig',()=>work(103+t,['segg','scal','smix'],q=>{if(send(32,29,q)==='serve'){sfx('dish_complete');sfx('coin_reward',.4)}else zGone()}),{on:!zBusy(103+t),gl:1,first:.8,tb:t,bp:10.5});
  if(rdy&&H.d===8){const o=X.o.find(o=>(o[0]/3|0)===t&&o[1]===8);if(o)add(100+t,r,'e','Serve the halo-halo',()=>{if(send(t,24)==='serve'){sfx('dish_complete');sfx('coin_reward',.4)}},{on:1,gl:1,first:.6,tb:t,bp:12})}
  if(rdy&&H.d>8&&kAsks(t,X)){const ok=kPd(t,X)===H.d;add(100+t,r,'e',ok?'Serve the '+zLow(H.d):'They want the '+zLow(kPd(t,X)),()=>{if(!ok)return aNo('They want the '+zLow(kPd(t,X)));if(send(20+t,29)==='serve'){sfx('dish_complete');sfx('coin_reward',.4)}},{on:ok,gl:ok,first:.8,tb:t,bp:ok?13:0})}
  });
 /* the pile of leaves at the bottom */
 {const n=kLeaf(X);if(!h&&!late)add(58,[228,315,381,345],'e',n>0?'Take banana leaves':'No table needs leaves now',()=>{if(n<1)return aNo('No table needs leaves now');if(send(60,29)==='take')sfx('ingredient_pop')},{on:n>0,gl:n>0,at:[320,308],leaf:1,bp:n>0?9.5:0})}
 /* two chefs in front of the carving table put the lechon down */
 if(h==='l0'&&X.lm&&X.lc<2&&kAtTable(X))add(61,[me.x-4,me.y-4,me.x+4,me.y+4],'e','Put it on the carving table',()=>{if(send(12,29)==='put')sfx('dish_complete')},{on:1,gl:1,first:2,carve:1});
 /* sisig from the stove */
 if(X.ks[1]===1&&!h&&!Object.values(S.P).some(p=>p.h.startsWith('f7')))add(57,ZST[0][2].r,'e','Take the sizzling plate',()=>{if(send(30,29)==='take')sfx('sizzle',.5)},{on:1,gl:1,at:[226,86],dish2:7,first:.5,bp:9.5});
 /* the lechon */
 const F=ST0(),turns=Math.min(5,Math.floor((X.tm-14)/38)+1),n=Object.values(S.P).filter(p=>p.h==='l0').length;
 if(X.lc<2&&!h&&!late){if(X.lr<5&&X.tm>14&&X.lr<turns)add(10,F,'f','Turn the lechon',()=>work(10,['ptrn'],q=>{send(10,29,q);sfx('correct',.4)}),{on:!zBusy(10),gl:1,at:[56,96],bp:5.4+(turns-X.lr)*1.6});
  else if(X.ev===3&&n<2){const e=X.lc===0||X.ly<154?46:58,me0=me.x<X.lx?-1:1,o=zMateAny(),sd=o?(o[0]<X.lx?1:-1):me0,r=[X.lx-(X.lc?84:48),X.ly-20,X.lx+(X.lc?84:48),X.ly+6];add(60,r,'e',n?'Take the other end':'Lift the lechon',()=>{if(send(11,29)==='take'){me.x=clamp(X.lx+sd*e,16,624);me.y=clamp(X.ly,150,196);sfx('ingredient_pop');if(!n&&Object.keys(S.P).length>1)aSay('Too heavy for one! It needs a second chef')}},{on:1,gl:1,first:1.2,team:1,at:[X.lx,X.ly-60],bp:n?16:asBot&&kFree(X)?12:0})}
  else if(X.lr<5)add(10,F,'f','The lechon is roasting: '+X.lr+' of 5 turns',()=>aNo('It is good for now. Turn it again soon'),{on:0})}}
const ST0=()=>ZST[0][0].r,zMateAny=()=>{for(const o of peers())if(o.id!==meId&&S.P[o.id]?.h==='l0')return[num(o.p.x,0,960),num(o.p.y,0,540)];return null};
/* an NPC starts to lift only when no person has to be the second one, or when another NPC can come */
const kFree=X=>bots.filter(b=>S.P[b.id]).length>1&&X.tm>FT.team+5;
/* an NPC who holds the lechon follows the player. Two NPCs walk by themselves */
function kBot(b,dt){const X=S.Z;if(S.P[b.id].h!=='l0'){if(X.ev===3&&!X.lm&&S.P[b.id].h&&!b.job){const L=Object.keys(S.P).filter(i=>S.P[i].h==='l0');if(L.length===1&&!bots.some(o=>o!==b&&S.P[o.id]&&!S.P[o.id].h)){/* somebody waits at the lechon: put the food away and come */const i=X.sp.findIndex(e=>!e.length);act(S,b.id,i>=0&&zKeep(S.P[b.id].h)?i:99,i>=0&&zKeep(S.P[b.id].h)?22:31);b.path=null;b.go=-1;b.wait=.2;return true}}return false}
 b.path=null;b.go=-1;const o=as(b,()=>zMateAny());if(!X.lm||!o){b.w=-1;b.m=0;b.d=o&&o[0]<b.x?1:2;return true}const mate=Object.keys(S.P).find(i=>i!==b.id&&S.P[i].h==='l0'),sd=b.x>=o[0]?1:-1;let tx=clamp(o[0]+sd*92,14,626),ty=clamp(o[1],150,198),v=112;
 if(mate[0]==='~'&&b.id<mate){v=58;tx=578+sd*46;ty=172;if(Math.hypot(b.x-tx,b.y-ty)<8&&Math.hypot(b.x-o[0],b.y-o[1])<108){act(S,b.id,12,29);b.wait=.6;return true}if(Math.hypot(b.x-o[0],b.y-o[1])>114)return true}
 const dx=tx-b.x,dy=ty-b.y,d=Math.hypot(dx,dy);b.w=-1;if(d>2){const s=Math.min(v*dt,d);b.x+=dx/d*s;b.y+=dy/d*s;b.m=1;b.d=Math.abs(dx)>Math.abs(dy)?dx<0?1:2:dy<0?3:0}return true}
