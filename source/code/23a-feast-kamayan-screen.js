/* ───────── the kamayan beach on the screen ───────── */
/* a food from the leaves, as it is, still raw or burnt */
const KTN={},kTone=(q,w,h,tone)=>KTN[q+tone]??=(()=>{const[c,g]=mk(w*2,h*2);g.setTransform(2,0,0,2,0,0);g.imageSmoothingEnabled=false;FART.env(g,8,X=>X.pl(q,w,h,0,0,()=>{}));if(tone){g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';g.globalAlpha=tone===2?.74:.42;g.fillStyle=tone===2?'#1c1210':q==='zE'?'#5a2c84':'#8ca4b4';g.fillRect(0,0,w*2,h*2)}return c})();
/* one food on the grill, here and in Japan: cx, cy its middle, pic(0 golden, 1 raw, 2 burnt) */
function zCook(X,g,e,i,cx,cy,w,h,pic,t,by=cy+13){const tone=e[0]===3?2:e[0]===1?e[1]<KGR[0]-.2?1:0:0,u=e[0]===2?clamp(e[1]/.55,0,1):1,hop=u<1?-20*Math.sin(u*3.14):0,sy=u<1?Math.cos(u*6.283):1,H=Math.max(2,Math.abs(sy)*h),y=cy+hop;
   /* it flies up, turns over once and lands in the fire with a burst of sparks */
   g.save();g.translate(cx,y);g.scale(1,sy<0?-1:1);g.drawImage(pic(u<.5?1:tone),Math.round(-w/2),Math.round(-H/2),w,H);g.restore();
   if(e[0]===2&&e[1]<1.1){const v=e[1]/1.1;for(let k=0;k<12;k++){const a=k*.524+i;g.globalAlpha=1-v;R(g,k%2?'#ffe26a':'#ff9a3c',cx+Math.cos(a)*(8+v*26),cy+Math.sin(a)*(5+v*15)-v*8,2,2)}g.globalAlpha=1;if(u>=1)for(const a of[-12,0,12])FART.firePl(X,cx+a,cy+10,.7)}
   if(e[0]<3&&e[1]>KGR[0]){const v=.5+.5*Math.sin(t*9);g.globalAlpha=.25+.3*v;for(const a of[-1,1])R(g,'#fff4b0',cx+a*w*.42,cy-8+v*2,2,2);g.globalAlpha=1}
   /* a small bar shows how far this side is: green is the moment to flip */
   if(e[0]<3){const W=26,x=cx-13,G=KGR,z=clamp(e[1]/G[2],0,1);R(g,'#43230f',x-1,by,W+2,4.4);R(g,'#e8d8b8',x,by+1,W*G[0]/G[2],2.4);R(g,'#5cc040',x+W*G[0]/G[2],by+1,W*(G[1]-G[0])/G[2],2.4);R(g,'#e2452f',x+W*G[1]/G[2],by+1,W*(1-G[1]/G[2]),2.4);R(g,'#ffffff',x+W*z-1,by-1,2.4,6);R(g,'#43230f',x+W*z-1.6,by-1,.7,6)}
   FART.steam(g,cx,cy-12,e[0]===3?9:e[1]>KGR[1]?9:5,e[0]===3?28:22,e[0]===3?.6:.4,e[0]===3||e[1]>KGR[1]?'#5a4c54':'#fff6e8',(t*.4+i*.3)%1)}
/* where the food lies on a table: two rows of up to four, spread evenly. Every kind the group wants shows at least once */
const kRows=w=>{const n=w.length,m=n<3?n+1:Math.min(4,n),R=[[],[]];for(let k=0;k<m;k++){R[0].push(w[k%n]);R[1].push(w[(k+(n>4?4:n>2?2:1))%n])}return R.map((r,j)=>{const W=r.map(d=>ZLF[d][1]),s=W.reduce((a,b)=>a+b),gap=(162-s)/(r.length+1);let x=5+gap;return r.map((d,i)=>{const X=x+W[i]/2;x+=W[i]+gap;return[d,X,j?47:10]})}).flat()};
function kDraw(X,g,A,now,who){const Z=S.Z,t=calm?0:now/1000,hold=who.filter(o=>o.h==='l0'),fire=(Z.lc<2||Z.lc===4)&&!Z.lm&&Z.ly<154&&Z.lx<80;
 A(142.2,()=>{FART.steam(g,146,92,7,24,.45,'#fff6e8',t*.3%1);FART.steam(g,209,100,6,18,.4,'#fff6e8',t*.35%1);FART.steam(g,243,100,6,18,.4,'#fff6e8',(t*.35+.4)%1);
  for(let i=0;i<9;i++)R(g,Math.sin(t*9+i*2)>0?'#ff9a3c':'#e2502c',28+i*7,133+(i%2)*2,3,2);if(fire){FART.pigR(X,56,142,Math.round(Z.lr));FART.steam(g,56,96,4,18,.3,'#fff6e8',t*.4%1)}if(Z.lc===2||Z.lc===3)FART.carv8(X,595,142);
  for(let i=0;i<9;i++){g.globalAlpha=.14+.12*Math.sin(t*6+i*1.7);disc(g,288+(i*37)%100,108+(i*13)%14,4,'#ffd060');g.globalAlpha=1}
  if(Z.tm<FT.last)Z.kg.forEach((e,i)=>{if(!e.length)return;const[q,w,h]=ZLF[KLN[i]];zCook(X,g,e,i,KLX[i],112,w,h,z=>kTone(q,w,h,z),t)})});
 KX.forEach((cx,k)=>{const P=Z.kt[k],x0=cx-86,y0=214;if(!P)return;const cheer=j=>Z.p===2||zPops.some(p=>p.k<4&&Math.abs(p.x-cx)<60&&now-p.a<1300)||P===2&&!calm&&Math.floor(now/700+j*1.7+k)%5===0?'~':'';
  if(P!==3)[[-58,0],[0,2],[56,4]].forEach(([d,i],j)=>zPut(A,g,0,(i+k*2+Z.kn[k]*3)%5,cx+d,214,cheer(j),0));if(P===2||P===4)[[-58,4],[0,1],[56,3]].forEach(([d,i],j)=>zPut(A,g,0,(i+k+Z.kn[k]*3)%5,cx+d,307,cheer(j+3),3));
  /* the banana leaves. A dashed line shows where the next one goes */
  A(230.5,()=>{const n=P===1?Z.kv[k]:2;if(n>0)FART.leafP(X,x0+2,y0+3,k);if(n>1)FART.leafP(X,x0+58,y0+3,k+1);else{const x=x0+(n?58:2),y=y0+3,pt=u=>{const L=[[1,25],[10,9],[34,3],[70,3],[98,9],[111,24],[98,41],[72,47],[34,47],[10,41]],i=Math.floor(u*10)%10,f=u*10%1,a=L[i],b=L[(i+1)%10];return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]};for(let i=0;i<150;i++)if((i+Math.floor(t*6))%9<5){const[a,b]=pt(i/150);R(g,'#fff8c8',x+a-.8,y+b-.8,2,2)}}});
  A(231,()=>{const w=kWants(k,Z);if(P===1&&Z.kv[k]<2)return;if(P===3||P===4)for(let i=0;i<(P===3?46:14);i++)R(g,['#fffaf0','#e8c88c','#c86a3c','#8a5a34'][i%4],x0+16+rnd9(i+k)*138,y0+10+rnd9(i+8+k)*40,i%3?2:3,1.6);if(P>2)return;
   for(let i=0;i<3;i++){const r=Z.kr[k*3+i],x=x0+14+i*48;if(r>.36)X.pl('zr0',58,22,x,y0+16,()=>{});else{if(P===1&&r<=.02){g.globalAlpha=.3;X.pl('zr0',58,22,x,y0+16,()=>{});g.globalAlpha=1}else if(r>.02)X.pl('zr1',32,18,x+13,y0+18,()=>{});if(P===2)for(let j=0;j<9;j++)R(g,'#fffaf0',x+6+rnd9(j+i*9+k)*44,y0+17+rnd9(j+i*5+4)*19,2,1.4)}}
   const seen={};kRows(w).forEach(([d,x,y])=>{const n=seen[d]=(seen[d]||0)+1,a=kAmt(k,d,Z),on=a>(n<2?.02:n<3?.42:.66),[q,ww,h]=ZLF[d];if(!on&&!(P===1||a<=.02&&n<2))return;g.globalAlpha=on?1:.3;X.pl(q,ww,h,Math.round(x0+x-ww/2),Math.round(y0+y-h/2),()=>{});g.globalAlpha=1});
   if(Z.ks[1]>1&&Z.ks[0]===k){FART.sisP(X,cx,y0+27,Z.ks[1]===2?0:2);FART.steam(g,cx,y0+18,7,24,.55,'#fff6e8',t*.4%1)}})});
 /* the lechon on its pole */
 if((Z.lc===1||Z.lc===4)&&!fire){let a=hold[0],b=hold[1];if(Z.lm&&a){if(!b){b={x:clamp(a.x+(a.x>320?-92:92),16,624),y:a.y};zPut(A,g,0,2,Math.round(b.x),Math.round(b.y),'~',0)}A(Math.max(a.y,b.y)+.5,()=>FART.pig8(X,Math.round((a.x+b.x)/2),Math.round(Math.max(a.y,b.y)-21)))}else A(Z.ly-.5,()=>{X.shad(Z.lx,Z.ly,50,.26);FART.pig8(X,Math.round(Z.lx),Math.round(Z.ly-14))})}
 }
function kSigns(X,g,now,who){const Z=S.Z;if(Z.p!==1)return;const late=Z.tm>=FT.last;
 if(!late){Z.kg.forEach((e,i)=>{if(e.length&&e[0]<3&&e[1]>=KGR[0])zSign(g,X,KLX[i]+(i?0:6),102,e[1]>KGR[1]+2,'icT',now)})}
 KX.forEach((cx,k)=>{const P=Z.kt[k];if(late)return;if(P===3)zSign(g,X,cx,246,0,'icL',now);
  if(P===2){let b=-1,v=.37;for(let i=0;i<3;i++)if(Z.kr[k*3+i]<v&&!(i===1&&Z.ks[1]>1&&Z.ks[0]===k)){v=Z.kr[k*3+i];b=i}if(b>=0)zSign(g,X,cx-48+b*48,244,v<=.02,'icR',now)}
  if(Z.ks[1]===2&&Z.ks[0]===k)zSign(g,X,cx,234,0,'icE',now)});
 /* two people have to hold the lechon: green for each one who does */
 if(Z.ev===3&&!Z.lm&&Z.lc<2&&Z.p===1){const lx=Math.round(clamp(Z.lx,26,614)),ly=Math.round(Z.ly<154&&Z.lx<80?98:Z.ly-42),n=who.filter(o=>o.h==='l0').length;X.pl('pw8',44,28,lx-22,ly-26,p=>{p(poly(18,20,26,20,22,27),['#fff6e0','#b89868','#ffffff'],1);p(rr(1,1,42,22,4),['#fff6e0','#b89868','#ffffff'],2)});FART.who8(X,lx-9,ly-14,n>0?1:0);FART.who8(X,lx+9,ly-14,n>1?1:0)}}
/* which place glows */
const kGlow=o=>o.lane>=0?[KLX[o.lane]-18,98,KLX[o.lane]+18,128]:o.tb>=0&&o.id<106?[KX[o.tb]-87,213,KX[o.tb]+87,273]:o.id===57?ZST[0][2].r:o.leaf?[261,313,379,345]:o.carve?[553,104,637,144]:o.id===60?[S.Z.lx-(S.Z.lc?76:50),S.Z.ly-40,S.Z.lx+(S.Z.lc?76:50),S.Z.ly+2]:o.tb>=0?[KX[o.tb]-87,213,KX[o.tb]+87,273]:null;
/* the card over a table: what is still missing. A bar for the time */
function kPaint(X,g,K,{txt,pic,box},now){if(X.p!==1)return;const near=(x,W)=>zName.some(q=>Math.abs(q.x-x)<W/2+9&&q.fy>150&&q.fy-42<176),bar=(x,y,W,u)=>{g.fillStyle='#43230f';g.fillRect((x-W/2)*K,y*K,W*K,3.6*K);g.fillStyle=u>.5?'#5cb044':u>.28?'#f0a02a':'#e2452f';g.fillRect((x-W/2+.7)*K,(y+.6)*K,(W-1.4)*clamp(u,0,1)*K,2.4*K)};
 KX.forEach((cx,k)=>{const P=X.kt[k];if(P!==1&&P!==2||X.tm>=FT.last)return;const M=[];if(P===1&&X.kv[k]<2)M.push(-1);if(P===1&&kLack(k,0,X))M.push(0);for(const d of kWants(k,X))if(kLack(k,d,X))M.push(d);if(!M.length&&P===2)return;const W=Math.max(38,M.length*19+8),sis=X.ks[1]===1&&X.ks[0]===k||kAsks(k,X),x=cx-(sis?16:0),u=P===1?X.kl[k]/X.km[k]:1-X.kb[k]/([22,14,11][S.df]*[1.5,1.1,1][X.n-1]),hot=u<.28;
  g.globalAlpha=near(x,W)?.38:1;box(x,174,W,25,hot&&Math.floor(now/250)%2?'#ffb8a0':'#fff6e0');M.forEach((d,i)=>{const[q,w,h]=d<0?['icL',20,16]:d?ZLF[d]:['zr1',32,18],c=d<0?kLeafC():kTone(q,w,h,0),z=Math.min(17/w,14/h);pic(c,x-(M.length-1)*9.5+i*19,159,w*z)});bar(x,169,W-6,u);g.globalAlpha=1});
 KX.forEach((cx,k)=>{const a=kAsks(k,X),s=X.ks[1]===1&&X.ks[0]===k;if(!a&&!s)return;const u=a?X.ko[k]/72:X.ks[2]/46,x=cx+56;g.globalAlpha=near(x,30)?.5:1;box(x,174,30,28,u<.28&&Math.floor(now/250)%2?'#ffb8a0':a?'#fff0b8':'#fff6e0');a?pic(kPartC(KPN[kPart(k,X)]),x,157,24):pic(zPic('Sisig',.5),x,157.5,26);bar(x,169,25,u);g.globalAlpha=1})}
let kLC=null;const kLeafC=()=>kLC??=(()=>{const[c,g]=mk(40,32);g.setTransform(2,0,0,2,0,0);g.imageSmoothingEnabled=false;FART.env(g,8,X=>FART.icL(X,10,8));return c})();
const KPC={},kPartC=k=>KPC[k]??=(()=>{const[c,g]=mk(48,36);g.setTransform(2,0,0,2,0,0);g.imageSmoothingEnabled=false;FART.env(g,8,X=>FART.part8(X,k,12,9));return c})();
function kTip(X,h,H,st){const n=Object.values(S.P).filter(p=>p.h==='l0').length,solo=Object.keys(S.P).length<2;
 if(H.k==='l')return!X.lm?'Too heavy for one! Another chef has to help':kAtTable(X)?'Put it on the carving table with E':solo?'A guest helps. Go right to the carving table':'Stay together. Go right to the carving table';
 if(H.k==='g')return'Lay the leaves on a bare table';
 if(X.ev===3&&!X.lm&&X.lc<2&&n)return'Help with the lechon! E at the other end';
 if(st)return'Next: '+zS().find(s=>s.k===st[0]).w.toLowerCase()+'. Follow the glow';
 if(H.k==='f'&&H.d===7)return'Quick, before it cools! Bring it to the table';
 if(zRdy(h)&&H.d<7&&!X.kv.some((v,t)=>v>1&&kLack(t,H.d,X))&&X.kt.some((p,t)=>p===1&&X.kv[t]<2))return'The table needs banana leaves first';
 if(zRdy(h))return kWantsNow(H.d,X)?H.d===0?'Pour the rice where the leaf is empty':H.d===8?'Bring it to a guest who asked':'Lay it on a table where it is missing':'Not needed yet. Save it at the bottom left';
 if(X.tm>=FT.last)return X.o.length?'Halo-halo for dessert!':'Dessert is coming';if(kLeaf(X)>0)return'Take banana leaves from the pile below';if(X.kg.some(e=>e.length&&e[0]<3&&e[1]>=KGR[0]))return'The grill is ready: flip it or take it off';
 if(X.ks[1]===2)return'Mix the sisig at the table with F';if(X.ks[1]===1)return'Sisig! Take the hot plate from the stove';if(X.ev===3&&!X.lm&&X.lc<2)return solo?'The lechon is ready! Lift it with E':'The lechon is ready! Two chefs lift it';if(X.kt.some(p=>p===3)&&X.tm<FT.last)return'A group has left. Clear the table with E';
 const w=X.sp.find(e=>e.length&&kWantsNow(e[1],X));if(w)return zN(w[1])+' waits at the bottom left';
 if(X.lc===2&&X.ev===3){const d=[9,10,11].find(d=>kNeed(d,X)>0);if(d)return'Chop the lechon with F. They want '+['crispy skin','belly','ribs'][d-9]}let b=-1,v=-9;for(let d=0;d<7;d++)if(kNeed(d,X)>0&&kUrge(d,X)>v){v=kUrge(d,X);b=d}if(b>=0)return zN(b)+': start at the '+zS().find(q=>q.k===zD(b).st[0][0]).w.toLowerCase();return X.kt.includes(1)?'Everything is being made. Help your team':'All full. Cook ahead'}
