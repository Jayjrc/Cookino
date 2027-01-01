/* ───────── Feast on the screen: the place, the food, the people, the bubbles. Korea is here, the beach is in 23a, the station in 23b ───────── */
const bt0=L=>{const b=el('button','g rst now','Restart');L.rs=b};
let zPlace=null,zPlaceC=-1,zBake=0,zCv=null,zG=null,zSt='',zPos=new Map(),zPops=[],zZ=-1,zBarK='',zOvK='',zChK='',zEvT=0,zStarN=-1;
/* the pictures of a place are made once, while the start card is open. The station has four seasons */
const zJP=[null,null,null,null,null],zLoad=()=>{const C=zC(),go=f=>{if(!zBake){zBake=1;setTimeout(()=>{try{f()}finally{zBake=0}},60)}};if(C===2){const D=jT().D,n=[D,2,1,4,3].find(d=>!zJP[d]);if(n)go(()=>{zJP[n]=FART.bake(2,n)});zPlaceC=2;zPlace=zJP[D];return!!zPlace}if(zPlaceC===C&&zPlace)return true;if(zPlaceC!==C)zPlace=null;go(()=>{zPlace=FART.bake(C);zPlaceC=C});return false};
const zWaitArt=()=>!!S.P[meId]&&!window.ZNOART&&!(zPlaceC===zC()&&zPlace&&zCardK===zC());
const zPic=(n,z=.5)=>FART.food(n,z),zPicD=(d,z=.5)=>zC()===2?FART.pieceC(FART.FCODE[d],0,z>.6?20:14):zC()===0&&d>8?kPartC(KPN[d-9]):zPic(zD(d).n,z);
/* food on the banana leaves: the small pictures from the big scene */
const ZLF=[null,['zl',34,18],['zs',34,18],['zf',52,24],['zE',42,17],['zT',40,20],['zm',34,16],null,null];
const zMC=new Map(),zMid=c=>{let m=zMC.get(c);if(!m){const w=c.width,h=c.height,D=c.getContext('2d').getImageData(0,0,w,h).data;let a=w,b=h,e=0,f=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(D[(y*w+x)*4+3]>150){if(x<a)a=x;if(x>e)e=x;if(y<b)b=y;if(y>f)f=y}zMC.set(c,m=e<a?[w/2,h/2]:[(a+e+1)/2,(b+f+1)/2])}return m};
const zSmall=(g,n,x,y,w)=>{const c=zPic(n,w/76),[a,b]=zMid(c);g.drawImage(c,Math.round(x*2-a)/2,Math.round(y*2-b)/2,c.width/2,c.height/2)};
/* what a chef carries, over the hands */
function zHeld(X,g,h,x,y,now){const H=zH(h),Y=y-43,C=zC();if(!H.k||'lc'.includes(H.k))return;
 if(H.k==='k'){X.pl('cbk9',26,26,x-13,Y-14,(p,q)=>{p(tube([4,10,8,2,18,2,22,10],1),['#6a6476','#2c2836','#aaa4b8'],1);p(poly(2,10,24,10,21,25,5,25),['#6a6476','#2c2836','#aaa4b8'],3);p(ov(13,10,11,4.6),['#ff7a2c','#b02c10','#ffd860'],3)});return}
 if(H.k==='b'){X.pl('bntr',36,18,x-18,Y-8,p=>{p(rr(1,6,34,10,3),['#c8935a','#7c4e2a','#f0c890'],2);for(const[a,c]of[[8,['#fff2c0','#c8a860','#ffffff']],[18,['#f0b43c','#a87018','#ffe49a']],[28,['#6cb838','#2c641c','#c0f088']]]){p(ov(a,7,5,4),['#fffaf0','#b8a890','#ffffff'],1);p(ov(a,6,3.4,2.2),c,1)}});return}
 if(H.k==='g'){FART.leafT(X,x,Y+2);if(h[1]==='2')FART.leafT(X,x+3,Y-3);return}
 if(H.k==='e'){for(let i=0;i<int(+h[1]||1,1,3);i++)X.pl('ebx',34,12,x-17,Y-i*6,p=>{p(rr(1,2,32,9,2),['#c8382a','#6a140e','#ff8c74'],2);p(rr(4,1,26,3,1),['#2c1c24','#140a10','#4a3440'],0)});return}
 if(H.k==='@'){FART.wrap9(X,x,Y,JWR[jSlot(h)]);return}
 const D=zD(H.d);
 if(C===2&&zRdy(h)){const k=FART.FCODE[H.d],[w,hh]=FART.BX[k],c=10,n=Math.max(1,H.u);X.pl('jtry',44,14,x-22,Y+1,p=>p(rr(1,1,42,12,4),['#5a4654','#2c1e2a','#8a7484'],2));X.g9=g;for(let i=0;i<Math.min(2,n);i++)FART.piece9(X,k,Math.round(x-w*c/2+(n>1?i*8-4:0)),Math.round(Y+7-hh*c-(n>1?i*3:0)),c);return}
 if(zRdy(h)){if(C===0&&H.d===0)X.pl('rctr'+H.u,46,22,x-23,Y-10,p=>{p(ov(23,15,22,6.6),['#c8935a','#7c4e2a','#f0c890'],2);const o=[ov(14,11,8,5),ov(30,11,8,5),ov(22,8,8,5)].slice(0,Math.max(1,H.u));p(many(...o),['#fffaf0','#d8ccb8','#ffffff'],3)});else if(C===0&&H.d>8){X.pl('lftr',50,20,x-25,Y-6,p=>p(curve(1,10,12,2,38,2,49,10,38,18,12,18,1,10),['#4f9f46','#22602c','#98d878'],3));FART.part8(X,KPN[H.d-9],x,Y)}else if(C===0&&H.d===7){FART.sisP(X,x,Y-2,0);FART.steam(g,x,Y-12,5,16,.5,'#fff6e8',now/2400%1)}else if(C===0&&ZLF[H.d]){X.pl('lftr',50,20,x-25,Y-6,p=>p(curve(1,10,12,2,38,2,49,10,38,18,12,18,1,10),['#4f9f46','#22602c','#98d878'],3));const[i,w,hh]=ZLF[H.d];X.pl(i,w,hh,x-w/2,Y-hh/2,()=>{})}else zSmall(g,D.n,x,Y+1,32);return}
 if(C===2&&H.d===1){X.pl('jtry',44,14,x-22,Y+1,p=>p(rr(1,1,42,12,4),['#5a4654','#2c1e2a','#8a7484'],2));FART.sal9(X,x-19,Y-6,1);return}
 if(D.g&&zStep(h)?.[0]==='table'){X.pl('mtry',44,20,x-22,Y-8,p=>p(rr(1,3,42,16,4),['#5a4654','#2c1e2a','#8a7484'],2));H.d===0?FART.belly(X,x,Y,0):H.d===1?FART.ribC(X,x,Y,0):FART.musC(X,x,Y,0);return}
 const c=D.raw;X.pl('rwb'+c.join(''),34,20,x-17,Y-8,p=>{p(rr(1,8,32,11,3),['#d8a860','#8a5c28','#f8dca0'],3);for(const[a,b,i]of[[9,8,0],[18,6,0],[25,9,1],[14,11,1]])p(ov(a,b,5.4,4.2),[c[i],mixC(c[i],'#2a1008',.45),mixC(c[i],'#ffffff',.55)],2)})}
/* the three places to leave food, and what waits there. zGl: the one that glows */
let zGl=new Set();
const zPlaces=(X,g,A)=>{const Z=S.Z,C=zC();ZSP[C].forEach(([x,y],i)=>A([357.6,168.6,257.6][C],()=>{FART.spot9(g,X,x,y,'ltm'[C],zGl.has(i));const e=Z.sp[i];if(!e.length)return;if(C===2){const k=FART.FCODE[e[1]],[w,h]=FART.BX[k],c=11;X.g9=g;for(let j=0;j<Math.min(2,Math.max(1,e[3]));j++)FART.piece9(X,k,Math.round(x-w*c/2+(e[3]>1?j*6-3:0)),Math.round(y-h*c/2+(e[3]>1?2-j*4:0)),c)}else if(C===0&&e[1]===0){FART.BC&&X.pl('zr1',32,18,x-16,y-10,()=>{})}else if(C===0&&e[1]>8)FART.part8(X,KPN[e[1]-9],x,y-1);else if(C===0&&ZLF[e[1]]){const[q,w,h]=ZLF[e[1]];X.pl(q,w,h,Math.round(x-w/2),Math.round(y-h/2),()=>{})}else zSmall(g,zD(e[1]).n,x,y,21)}))};
/* what lies on the Korean tables right now */
function zFoodOn(X,g,A,now){const Z=S.Z,t=calm?0:now/1000;
 {ZTB.forEach((x,k)=>{const y=240,open=zOpen(k);A(231,()=>{if(Z.co[k]<1){g.globalAlpha=.62;disc(g,x,y,33,'#241a22',.63);g.globalAlpha=1;for(let i=0;i<9;i++)R(g,i%2?'#6a5a60':'#8a7a78',x-24+(i*17)%48,y-12+(i*11)%24,4,2)}else for(let i=0;i<5;i++){g.globalAlpha=.16+.12*Math.sin(t*5+i*2+k);disc(g,x-22+(i*23)%46,y-10+(i*13)%24,5,'#ffd060');g.globalAlpha=1}
   if(!open)return;const B=[['#6cb838','#2c641c','#c0f088'],['#e2432c','#94201a','#ff9a78'],['#fff2c0','#c8a860','#ffffff'],['#f0b43c','#a87018','#ffe49a']];[[-58,-16],[-58,18],[58,-16],[58,18]].forEach(([a,b],i)=>{const l=Z.sb[k*3+Math.min(2,i)],f=l>1.6?2:l>.25?1:0;X.pl('sbw'+i+f,24,16,x+a-12,y+b-9,p=>{p(ov(12,9,11,6.6),['#fffaf0','#b8a890','#ffffff'],1);if(f)p(ov(12,f>1?7:8,f>1?8:5,f>1?5:3),B[i],2);else p(ov(12,8,7,3.6),['#dcd4c8','#b0a498','#fffaf0'],1,0)})});
   Z.tb[k].forEach((e,i)=>{if(e[0]!==8)zSmall(g,zD(e[0]-1).n,x+(i?58:-58),y+1,20)});if(Z.tb[k][0]?.[0]===8)FART.riceG(X,x,y,3,1);
   /* each food turns over on its own, like at the beach, and has its own bar */
   const two=Z.gr[k*2].length&&Z.gr[k*2+1].length;for(const j of[1,0]){const e=Z.gr[k*2+j];if(!e.length||e[0]===8)continue;const G=zD(e[0]-1).g,cx=x+(two?j?16:-14:0),u=e[1]===2?clamp(e[2]/.55,0,1):1,hop=u<1?-20*Math.sin(u*3.14):0,cs=u<1?Math.cos(u*6.283):1,sy=(cs<0?-1:1)*Math.max(.14,Math.abs(cs)),tn=e[1]===3||e[2]>G[1]+2?2:e[1]===1&&e[2]<G[0]*.8?0:1;
     g.save();g.translate(cx,y+hop);g.scale(1,sy);zKGr(X,e[0],two,tn);g.restore();
     if(e[1]===2&&e[2]<1.1){const v=e[2]/1.1;for(let q=0;q<12;q++){const a=q*.524+k;g.globalAlpha=1-v;R(g,q%2?'#ffe26a':'#ff9a3c',cx+Math.cos(a)*(8+v*24),y+Math.sin(a)*(5+v*14)-v*8,2,2)}g.globalAlpha=1}
     if(e[1]===3)for(let i=0;i<5;i++)FART.firePl(X,cx-16+i*8,y+4+(i%2)*8,1+((Math.floor(now/120)+i)%3)*.1);else{FART.steam(g,cx,y-14,e[2]>G[1]?12:5,e[2]>G[1]?28:20,e[2]>G[1]?.6:.3,e[2]>G[1]?'#6a5c64':'#fff6e8',t*.4%1);zGBar(g,cx,y+21,e[2],G)}}})})}
}
/* meat and mushrooms on a round grill, drawn around the middle. d the dish + 1, two: two foods share the grill */
const zKGr=(X,d,two,s)=>{const F=d===1?FART.belly:FART.ribC,f=d===1?FART.bellyS:FART.ribS;if(d===3)for(const[a,b]of two?[[-5,-8],[7,-6],[-5,8],[7,7]]:[[-13,-8],[0,-10],[13,-8],[-7,8],[7,8]])FART.mus1(X,a,b,s);else if(two)for(const[a,b]of[[3,-10],[-1,1],[3,12]])f(X,a,b,s);else for(const b of[-11,1,13])F(X,0,b,s)};
/* how far this side is: green is the moment to flip. The same bar as on the beach */
const zGBar=(g,cx,by,v,G)=>{const W=26,x=cx-13,z=clamp(v/G[2],0,1);R(g,'#43230f',x-1,by,W+2,4.4);R(g,'#e8d8b8',x,by+1,W*G[0]/G[2],2.4);R(g,'#5cc040',x+W*G[0]/G[2],by+1,W*(G[1]-G[0])/G[2],2.4);R(g,'#e2452f',x+W*G[1]/G[2],by+1,W*(1-G[1]/G[2]),2.4);R(g,'#ffffff',x+W*z-1,by-1,2.4,6);R(g,'#43230f',x+W*z-1.6,by-1,.7,6)};
const rnd9=i=>{const x=Math.sin(i*127.1+3.7)*43758.5453;return x-Math.floor(x)};
const zPut=(A,g,C,i,x,y,h,d,Y,D=0)=>A(Y??y,()=>{const c=FART.guest(C,i,x,y,h,d,D);g.drawImage(c.c,c.x,c.y,56,60)});
const zGuests=(A,g,now)=>{const put=(i,x,y,h,d)=>zPut(A,g,1,i,x,y,h,d),cheer=(s,k)=>zPops.some(p=>p.seat===s&&now-p.a<1300)?'~':(Math.floor(now/900+k*1.7)%7===0&&!calm?'~':'');
 ZTB.forEach((x,t)=>{if(!zOpen(t))return;[[-60,0],[34,1],[59,3]].forEach(([d,i],j)=>put((i+t*2)%5,x+d,216,cheer(t*2+(j?1:0),j+t),0));[[-54,4],[-18,1],[18,3],[54,0]].forEach(([d,i],j)=>put((i+t)%5,x+d,303,cheer(-9,j*3+t),3))})};
const zName=[];
/* signs that say what to do now: yellow soon, red now */
const zSign=(g,X,x,y,lv,ic,now)=>{const s=lv&&!calm?Math.round(Math.sin(now/55)*1.2):0;FART.sign8(g,X,Math.round(x)+s,Math.round(y),lv?1:0,(a,b)=>FART[ic](X,a,b+(ic==='fan8'?1:0)))};
function zSigns(X,g,now){const Z=S.Z;ZTB.forEach((x,t)=>{if(!zOpen(t)||Z.p!==1)return;const l=Z.sb[t*3+2];if(l<1.2)zSign(g,X,x+58,246,l<=.25,'icB',now);
  /* a flip sign over each food that is ready, like on the beach */const two=Z.gr[t*2].length&&Z.gr[t*2+1].length;for(const j of[0,1]){const e=Z.gr[t*2+j];if(!e.length||e[1]>2||e[0]===8)continue;const G=zD(e[0]-1).g;if(e[2]>=G[0])zSign(g,X,x+(two?j?15:-17:0),215,e[2]>G[1]+2,'icT',now)}})}
/* everything that moves. who: the chefs, [{x, y, h, d, m, lk, me}] */
function zScene(g,now,who){const Z=S.Z,C=zC();FART.env(g,8,X=>{const L=[],A=(y,f)=>L.push([y,f]);
  if(C===2)jTrain(X,g,now);
  for(const o of zPlace.occ)A(o.y===200?196:o.y===346?330:o.y,()=>g.drawImage(o.c,o.x,o.t,o.c.width/2,o.c.height/2));
  if(C===1){zFoodOn(X,g,A,now);zGuests(A,g,now)}else if(C===0)kDraw(X,g,A,now,who);else jDraw(X,g,A,now,who);zPlaces(X,g,A);
  for(const o of who){const{x,y,d,m}=o;A(y,()=>{if(o.me)for(let a=0;a<6.283;a+=.09)R(g,'#ffd23a',x+Math.cos(a)*13-.5,y+Math.sin(a)*4-.5,1.5,1.5);const f=Math.floor(now/110)%2;X.HX.ch(o.lk,x,y-(m&&f?1:0),o.h||Z.p===2&&Math.floor(now/400+x)%2?'~':'',d,1,m?f?1:2:0);if(o.h)zHeld(X,g,o.h,x,y-(m&&f?1:0),now)})}
  L.sort((a,b)=>a[0]-b[0]);for(const q of L)q[1]();
  (C===1?zSigns:C===0?kSigns:jSigns)(X,g,now,who)})}
function zDraw(now){const Z=S.Z,C=zC();if(!zCv){[zCv,zG]=mk(1280,720);zG.imageSmoothingEnabled=false}const g=zG;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;if(!zPlace||zPlaceC!==C){R(g,'#3a2214',0,0,1280,720);return}g.drawImage(zPlace.base,0,0);g.setTransform(2,0,0,2,0,0);zName.length=0;const who=[];
  if(Z.p>0)for(const o of peers()){const p=S.P[o.id];if(!p)continue;let q=zPos.get(o.id);const tx=o.me?me.x:num(o.p.x,0,960,300),ty=o.me?me.y:num(o.p.y,0,540,240);if(!q||Math.hypot(q.x-tx,q.y-ty)>110)zPos.set(o.id,q={x:tx,y:ty});const e=o.me?1:.24;q.x+=(tx-q.x)*e;q.y+=(ty-q.y)*e;const x=Math.round(q.x*2)/2,y=Math.round(q.y*2)/2,d=o.me?me.d:int(o.p.d,0,3),m=o.me?me.m:o.p.m?1:0,work=num(o.p.w,-1,200,-1)>=0,lk=int(o.p.k,0,11);
   zName.push({x,fy:y,held:!!p.h,y:y-(p.h==='l0'?64:p.h&&p.h!=='c'?68:48),id:o.id,n:o.me?'':nick(o.p.n),work:work&&!o.me,help:o.p.hp});who.push({x,y,d,m,h:p.h,lk,me:o.me,id:o.id})}
  zScene(g,now,who);
  FART.env(g,8,X=>{FART.hud(g,X,Z.p===1?Math.floor(Math.ceil(Z.t)/60)+':'+String(Math.ceil(Z.t)%60).padStart(2,'0'):Z.p?'0:00':'7:00',String(Math.round(Z.h)));
   /* the star bar: the stars stand where the goals are */
   const G=zGoals(),u=Math.min(1,Z.h/G[2]);FART.barP(X);R(g,'#43230f',251,38,136,7);R(g,'#dcc8a4',252,39,134,5);if(u>0){R(g,'#ff5c50',252,39,Math.round(134*u),5);R(g,'#ffb0a0',252,39,Math.round(134*u),1.4)}G.forEach((v,i)=>FART.star8(X,Math.round(252+134*v/G[2]-(i>1?5:0)),41,Z.h>=v?1:0));
   if(C===2)jStrip(X,g);
   /* a broken heart falls where hearts were lost */
   for(const p of zPops)if(p.k===4||p.k===5||p.k===7){const v=clamp((now-p.a)/1600,0,1);g.globalAlpha=clamp((1-v)*3,0,1);FART.lost8(X,Math.round(p.x),Math.round(p.y+v*14-Math.sin(Math.min(1,v*4)*3.14)*7));g.globalAlpha=1}})}
/* words and bubbles, sharp at every size */
function zPaint(now,L,nf,ne){const c=$('acv'),w=innerWidth,h=innerHeight-(coarse()?0:38),z=Math.min(w/640,h/360),dpr=devicePixelRatio||1,K=2*clamp(Math.ceil(z*dpr/2-.01),1,3);if(c.width!==640*K){c.width=640*K;c.height=360*K}const cs=Math.floor(640*z)+'px';if(c.style.width!==cs){c.style.width=cs;c.style.height=Math.floor(360*z)+'px'}
 const g=c.getContext('2d'),X=S.Z,C=zC();g.imageSmoothingEnabled=false;g.drawImage(zCv,0,0,640*K,360*K);g.textAlign='center';g.textBaseline='middle';const F=(s,b=700)=>g.font=`${b} ${s*K}px "Fredoka","Trebuchet MS",sans-serif`,
 txt=(t,x,y,s,c1='#fff6e0',o='#43230f',lw=2.6)=>{F(s);g.lineJoin='round';g.lineWidth=lw*K;g.strokeStyle=o;g.strokeText(t,x*K,y*K);g.fillStyle=c1;g.fillText(t,x*K,y*K)},pic=(p,x,y,W)=>{const s=W/p.width;g.imageSmoothingEnabled=true;g.drawImage(p,(x-W/2)*K,(y-p.height*s/2)*K,W*K,p.height*s*K);g.imageSmoothingEnabled=false},
 box=(x,y,W,H,col='#fff6e0',tail=1)=>{x=clamp(x,W/2+3,637-W/2);const l=(x-W/2)*K,t=(y-H)*K;g.fillStyle='#43230f';g.beginPath();g.roundRect(l-1.2*K,t-1.2*K,(W+2.4)*K,(H+2.4)*K,3.5*K);g.fill();if(tail){g.beginPath();g.moveTo((x-4.4)*K,y*K);g.lineTo((x+4.4)*K,y*K);g.lineTo(x*K,(y+5.4)*K);g.fill()}g.fillStyle=col;g.beginPath();g.roundRect(l,t,W*K,H*K,2.6*K);g.fill();if(tail){g.beginPath();g.moveTo((x-2.8)*K,(y-1)*K);g.lineTo((x+2.8)*K,(y-1)*K);g.lineTo(x*K,(y+3.4)*K);g.fill()}return x};
 /* somebody is making this one */
 const hat=(x,y)=>{const c=(a,b,q,f)=>{g.fillStyle=f;g.beginPath();g.arc((x+a)*K,(y+b)*K,q*K,0,7);g.fill()},b=(a,e,w,h,f)=>{g.fillStyle=f;g.fillRect((x+a)*K,(y+e)*K,w*K,h*K)};c(0,0,7.6,'#43230f');c(0,0,6.4,'#5cb044');for(const[a,e]of[[-2.5,-1.2],[2.5,-1.2],[0,-2.4]])c(a,e,2.3,'#ffffff');b(-2.8,-1,5.6,4.6,'#ffffff');b(-2.8,2,5.6,.8,'#b8c8b0')};
 /* the glow: the next places for the food in your hands, or places with something to do */
 if(X.p===1&&!G&&guide&&C!==2){const u=calm?.7:.45+.35*Math.sin(now/210),done=new Set();for(const o of L){let R4=C===0?kGlow(o):null;const ss=!R4&&o.id>9&&o.id<40?zS()[(o.id-10)>>2]:null,id=ss?ss.k:o.id;if(!o.gl||!o.on||done.has(id)||o.spot>=0)continue;done.add(id);let[a,b,e,f]=R4||(ss?ss.r:o.r);if(!R4){if(C===1&&o.id>=100&&o.id<126){const t=o.id>=119?o.id-119:o.id>=116?o.id-116:o.id>=110?(o.id-110)>>1:(o.id-100)%3;[a,b,e,f]=[ZTB[t]-41,213,ZTB[t]+41,268]}else if(C!==2)b=Math.min(b,f-30)}g.globalAlpha=u;g.strokeStyle='#ffe23a';g.lineWidth=2.4*K;g.beginPath();g.roundRect((a+1)*K,(b+1)*K,(e-a-2)*K,(f-b-2)*K,5*K);g.stroke();g.globalAlpha=u*.22;g.fillStyle='#ffe26a';g.fill();g.globalAlpha=1}}
 /* every place has its name. It fades when a chef stands on it */
 if(X.p===1)for(const[t,x,y]of zNames()){const w=t.length*1.75+4,on=zName.some(q=>Math.abs(q.x-x)<w+9&&q.fy>y-5&&q.y+4<y+4);g.globalAlpha=on?.22:1;txt(t,x,y,6.4,'#fff0cc','#43230f',2);g.globalAlpha=1}
 const seen=new Set();for(const o of L){const d=o.dish>=0?o.dish:o.dish2>=0?o.dish2:-1,key=o.id<40?(o.id-10)>>2:o.id;if(d<0||!o.at||!o.on||seen.has(key)||C===2&&d!==jW?.d)continue;seen.add(key);const s=o.id<40?zS()[(o.id-10)>>2]:null,x=s?s.mid?o.at[0]:(s.r[0]+s.r[2])/2:o.at[0],y=C===2?354:o.at[1];box(x,y,26,19,'#ffe27a',C===2?0:1);pic(zPicD(d,.5),x,y-9.6,C===2?19:23)}
 for(const o of L)if(o.alert||o.id===10&&C===0&&o.on&&o.at){const[x,y]=o.at;if(Math.floor(now/250)%2)txt('!',x,y,15,'#ffdc4a','#a8281f')}
 /* who asks next, and for what: a small pale cloud without a clock */
 if(X.p===1&&C===1)for(const[q,d]of zSoon()){if(X.o.some(o=>o[0]===q))continue;const[x,y0]=zBub(q),y=y0+1,c=(a,b,w,f)=>{g.fillStyle=f;g.beginPath();g.arc((x+a)*K,(y+b)*K,w*K,0,7);g.fill()};g.globalAlpha=.94;for(const[o,f]of[[1.3,'#6a5c6c'],[0,'#e6e0ee']]){for(const[a,b,w]of[[-10,-12,7.4],[10,-12,7.4],[0,-17,8.4],[0,-10,8],[-5,-7,5.4],[6,-7,5.4]])c(a,b,w+o,f);c(0,1.6,1.9+o*.7,f)}g.globalAlpha=.86;pic(zPic(zD(d).n,.5),x,y-12.4,23);g.globalAlpha=1}
 const made=zMade();X.o.forEach(o=>{const[x,y]=zBub(o[0]),u=clamp(o[2]/o[3],0,1),hot=u<.28,X0=box(x,y,34,28,hot&&Math.floor(now/250)%2?'#ffb8a0':'#fff6e0');pic(zPicD(o[1],.5),X0,y-16.5,29);g.fillStyle='#43230f';g.fillRect((X0-14.5)*K,(y-5.4)*K,29*K,3.8*K);g.fillStyle=u>.5?'#5cb044':u>.28?'#f0a02a':'#e2452f';g.fillRect((X0-13.8)*K,(y-4.7)*K,27.6*u*K,2.4*K);if(made.has(o))hat(X0+15,y-26)});
 for(const q of zName){if(q.n)txt(q.n,clamp(q.x,26,614),q.y,7.4,'#ffe9a8');if(q.work)txt('…',q.x,q.y-9,10);if(q.help)txt('Help!',q.x,q.y-9,10,Math.floor(now/250)%2?'#ff9a80':'#ffe26a')}
 if(C===0)kPaint(X,g,K,{txt,pic,box,F},now);if(C===2)jPaint(X,g,K,{txt,pic,box,F},now);
 if(X.ev===1&&X.p===1&&C===1){const t='New charcoal for every grill!',u=[0,1,2].filter(t=>zOpen(t)&&X.co[t]).length/3;F(10);const W=g.measureText(t).width/K+22,Y=204;box(320,Y,W,19,'#ffd84f',0);g.fillStyle='#43230f';g.fillText(t,320*K,(Y-11.6)*K);g.fillRect((320-W/2+8)*K,(Y-5)*K,(W-16)*K,3*K);g.fillStyle='#5cb044';g.fillRect((320-W/2+8.6)*K,(Y-4.5)*K,(W-17.2)*clamp(u,0,1)*K,2*K)}
 if(X.p===1&&!G&&S.P[meId]){const two=nf&&ne&&nf!==ne&&nf.on&&ne.on?[nf,ne]:[[nf,ne].filter(Boolean).sort((a,b)=>(b.on?1:0)-(a.on?1:0)||zDist(a.r)-zDist(b.r))[0]].filter(Boolean);if(two.length){F(8.6);const T=two.map(o=>(coarse()||!o.on?'':KN(o.k).toUpperCase()+'  ')+KT(o.tx)),W=Math.max(...T.map(t=>g.measureText(t).width/K))+14,H=T.length>1?26:15,low=C===0&&two.some(o=>o.lane>=0),y=low?me.y+H+7:clamp(me.y-(aHand()&&aHand()!=='c'?62:50),66,330),x=box(me.x,y,W,H,two[0].on?'#ffe27a':'#e8dcc8',low?0:1);g.fillStyle='#43230f';T.forEach((t,i)=>g.fillText(t,x*K,(y-H+7.8+i*11)*K))}}
 for(let i=zPops.length;i--;){const p=zPops[i],u=(now-p.a)/1500;if(u>1){zPops.splice(i,1);continue}g.globalAlpha=clamp((1-u)*3,0,1);if(p.k===4||p.k===5||p.k===7)txt(p.t,clamp(p.x,30,600)+25,clamp(p.y,44,330)+u*14,10,'#ffb09a');else txt(p.t,clamp(p.x,46,594),clamp(p.y,66,330)-u*16,p.s,p.c);g.globalAlpha=1}}
/* the names of all places: [name, middle, height] */
const zNames=()=>{const X=S.Z,C=zC(),T=['Table 1','Table 2','Table 3'];if(C===0)return[['Roasting fire',56,138],['Rice pot',146,124],['Sisig stove',226,138],['Charcoal grill',340,139],['Prep table',484,134],['Carving table',595,136],['Save food here',178,347],['Banana leaves',320,347],['Halo-halo',610,345],...T.map((t,i)=>[t,KX[i]-(X.kt[i]===2||X.kt[i]===4?28:0),276])];
 if(C===1)return[['Fire pit',53,97],['Meat',220,97],['Side dishes',418,97],['Mushrooms',592,97],['Prep table',181,168],['Save food here',245,168],['Clay pot stove',443,170],['Kimchi jars',50,351],...T.map((t,i)=>[t,ZTB[i],279])];return jNames()};
function zEvents(now){const X=S.Z,C=zC();if(zZ<0||X.zn<zZ)zZ=X.zn;for(const z of X.z)if(z[0]>zZ){const k=z[4],n=z[1];if(!n&&k<4)continue;if(k===4||k===5||k===7)sfx('oops',.6);let seat=-1,b=60;if(C===1)for(let s=0;s<6;s++){const q=zBub(s),d=Math.hypot(q[0]-z[2],q[1]-26-z[3]);if(d<b){b=d;seat=s}}zPops.push({seat:k<4?seat:-1,k,t:k===4||k===5||k===7?String(-n):k===3?'Team work! +'+n:k===8?'Not what they asked for. +'+n:k===9?'Perfect flip! +'+n:'♥ +'+n,x:z[2],y:z[3],a:now,c:k===8?'#ffe0b0':k===3?'#ffc0e0':'#fff0b0',s:k===3?14:k===9?12:9.5})}zZ=Math.max(zZ,...X.z.map(z=>z[0]),X.zn>zZ&&!X.z.length?X.zn:zZ);
 /* a star turns gold with a short sound */const n=zStars();if(X.p===1&&zStarN>=0&&n>zStarN){sfx('correct',.6);zPops.push({seat:-1,k:3,t:'★'.repeat(n)+' Star reached!',x:320,y:92,a:now,c:'#ffe26a',s:13})}zStarN=X.p===1?n:-1}
/* ───────── the words at the top and the keys at the bottom ───────── */
const ZTT=['Philippines','Korea','Japan'],ZSUB=['Kamayan feast','K-BBQ night','Bento train station'];
function zTip(){const X=S.Z,h=aHand(),H=zH(h),C=zC(),now=performance.now(),st=zStep(h);if(!document.hasFocus()&&!coarse())return'Click the game to use your keyboard';if(C===2&&X.p===1&&S.P[meId])return'';if(now<aToldT)return aTold;if(X.p!==1)return'';if(!S.P[meId])return'You are watching. You can join the next game';
 if(C===0)return kTip(X,h,H,st);if(C===2)return'';
 if(H.k==='k')return[0,1,2].some(t=>zOpen(t)&&!X.co[t])?'Bring the hot charcoal to a dark grill':'All grills are hot. Put it away with Q';if(H.k==='b')return'Fill the side dishes at a table';
 if(st){if(st[0]==='table')return X.o.some(o=>o[1]===H.d)?'Lay it on the grill of that table':'Not needed yet. Leave it on a tray';return'Next: '+zS().find(s=>s.k===st[0]).w.toLowerCase()+'. Follow the glow'}
 if(zRdy(h))return X.o.some(o=>o[1]===H.d)?'Bring it to the guests who asked for it':X.sp.some(e=>!e.length)?'Not needed yet. Leave it on a tray':'Hold it until a guest asks';
 if([0,1,2].some(t=>zOpen(t)&&!X.co[t]))return'Take hot charcoal to the dark grill';
 if(X.gr.some(g=>g.length&&g[1]<3&&g[2]>=zD(g[0]-1).g[0]))return'The meat is golden! Go to the grill';
 const w=X.sp.find(e=>e.length&&X.o.some(o=>o[1]===e[1]));if(w)return zN(w[1])+' waits on a tray. Bring it';const o=[...X.o].sort((a,b)=>a[2]-b[2]).find(o=>zNeed(o[1])>0);if(o){const D=zD(o[1]),s=D.st[0];if(s)return zN(o[1])+': start at the '+(s[0]==='table'?'grill':zS().find(q=>q.k===s[0]).w.toLowerCase())}const q=zSoon().find(e=>zAhead(e[1]));return q?'You can cook ahead: '+zN(q[1])+' comes next':X.o.length?'Everything is being made. Help your team':'Wait for the next order'}
function zBars(){const X=S.Z,tip=coarse()?zTip().replace(/ (with |)([EF])( at |$)/,(m,w,k,e)=>' '+w+(k==='E'?'Grab':'Cook')+e):zTip(),bk=[X.p,tip,Math.ceil(X.t)].join('|');if(bk!==zBarK){zBarK=bk;const t=$('atip');if(t.textContent!==tip)t.textContent=tip;t.style.visibility=tip?'':'hidden';if(X.p===1&&X.t<=5&&X.t>0)sfx('timer_tick',.35)}
 const ck=zC()+'|'+X.p+'|'+coarse()+(G?1:0);if(ck!==zChK){zChK=ck;$('ago').hidden=true;
  const a=$('actl');a.hidden=X.p!==1||coarse();if(!a.hidden){const it=(ks,t)=>{const s=el('span','');for(const x of ks)s.append(el('kbd','',x));s.append(t);return s};a.replaceChildren(it(['W','A','S','D'],'Walk'),...(zC()===2?[it(['1','2','3'],'Open a bento')]:[]),it(['E'],'Take, put down, serve'),it(['F'],'Cook'),it(['Q'],'Put away'),it(['R'],'Throw to a friend'),it(['Shift'],'Dash'))}}
 zOver()}
function zFrame(now,dt){const X=S.Z;zLoad();const k=X.p+'.'+S.sd;if(k!==zSt){zSt=k;aToldT=0;zBarK=zOvK=zChK='';if(X.p===1){const i=Object.keys(S.P).sort((a,b)=>(a[0]==='~')-(b[0]==='~')||(a<b?-1:1)).indexOf(meId);[me.x,me.y]=zHome(Math.max(0,i));me.d=0;zPos.clear();zPops=[];zZ=-1;zStarN=-1}if(X.p===2&&G)closeGame()}
 if(!G)me.w=-1;zMove(dt);aHit=Math.max(0,aHit-dt*4);
 const L=zSpots(),nf=G?null:zFind(L,'f'),ne=G?null:zFind(L,'e');{const h=!!aHand(),n=L.filter(o=>o.spot>=0&&o.on&&!G&&(zC()===2?o===ne:h?zDist(o.r)<60&&o.gl||o===ne:o.gl||o===ne));zGl=new Set(n.map(o=>o.spot))}zEvents(now);jW=zC()===2&&X.p===1&&S.P[meId]?jAuto():null;GM=3;try{zDraw(now);zPaint(now,L,nf,ne)}finally{GM=6}if(now-aStep>90){aStep=now;zBars()}}

