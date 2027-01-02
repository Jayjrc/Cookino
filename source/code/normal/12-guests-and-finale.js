/* ───────── customers. Every open order is a table of two, waiting for that dish ───────── */
/* people in town, plainer than the chefs. top is their shirt */
const FOLK=[
 {s:['#f3c9a0','#d6a078'],h:['#2d2126','#1a1216','#5a464e'],f:'plain',top:['#e2604a','#a83c2c']},
 {s:['#fbdcc0','#e3b592'],h:['#5a3522','#3c2114','#8a5a3a'],f:'pony',top:['#5f9ae0','#3a6cb0']},
 {s:['#c98d5e','#a56e44'],h:['#221a1c','#120c0e','#4a3a40'],f:'long',top:['#f2c23a','#c08a1a']},
 {s:['#efc096','#d09a6e'],h:['#3a2a26','#221614','#6a504a'],f:'ballcap',top:['#6fb56a','#417a40'],hat:['#e2452f','#a82c1e','#ff8a70']},
 {s:['#a9683f','#874e2c'],h:['#1e1618','#100a0c','#48383e'],f:'pony',top:['#f08ab0','#b85a80']},
 {s:['#f7d0ae','#dba684'],h:['#c8c4cc','#928e9a','#f0eef4'],f:'plain',top:['#8a7ac8','#5c4e98']},
 {s:['#e8b48a','#c98f66'],h:['#6e4028','#4a2818','#a06a48'],f:'long',top:['#fff3dc','#ccb898']},
 {s:['#8d5a3a','#6e432a'],h:['#1a1416','#0c080a','#40343a'],f:'ballcap',top:['#48a8a0','#2c7470'],hat:['#4c78cf','#2f4f98','#8ab0f0']}];
let seats=[],seatKey='',runs=[],waiter={x:0,y:0,d:3,job:-1,back:true,m:0,at:0};
/* the number of the table this goes to: the one that has waited longest, or has waited longest for a drink */
const orderFor=(T,h)=>h===DRINK?T.dk[0]||T.o.find(o=>o.w===1):T.o.find(o=>!S?.gm||PLATE+TH.menu[o.r].k===h);
const tableFor=(T,h)=>{const o=orderFor(T,h);return o?seats.findIndex(s=>(s.st==='wait'||s.dw)&&s.n===o.n)+1:0};
/* keep the tables in step with the open orders */
function seatThem(T,key,ph,now){
 if(key!==seatKey){seatKey=key;runs=[];waiter.job=-1;waiter.key='';seats=[0,1,2].map(i=>({st:'idle',at:now-900+i*350,who:Math.random()*64|0}))}
 const ids=new Set(T.o.map(o=>o.n));
 for(const s of seats){
  if(s.st==='wait'&&!ids.has(s.n)){const z=T.z.find(z=>z[0]===s.n&&z[1]<9);s.st=ph!=='p'?'idle':z?'coming':'cross';if(z){s.r=z[1];runs.push({i:seats.indexOf(s)})}s.since=now;s.word=Math.random()*3|0}
  {const d=(s.st==='eat'||s.st==='coming')&&T.dk.find(d=>d.n===s.n);if(d){s.dw=1;s.dt=d.t/d.m;if(s.st==='eat')s.since=Math.max(s.since,now-4100)}else if(s.dw){s.dw=0;if(ph==='p'&&T.z.some(z=>z[0]===s.n&&z[1]===9)&&!s.cup){s.cup=1;s.since=now;runs.push({i:seats.indexOf(s),cup:1})}}}
  if((s.st==='eat'&&now-s.since>5200)||(s.st==='cross'&&now-s.since>1500)){s.st='idle';s.at=now;s.who=(s.who+1+(Math.random()*20|0))%64}}
 for(const o of T.o){let s=seats.find(s=>s.st==='wait'&&s.n===o.n);
  if(!s){s=seats.filter(s=>s.st==='idle').sort((a,b)=>a.at-b.at)[0]||seats.filter(s=>s.st==='eat'||s.st==='cross').sort((a,b)=>a.since-b.since)[0];if(!s)continue;if(s.st!=='idle'){s.at=now;s.who=(s.who+7)%64}s.st='wait';s.dw=0;s.n=o.n;s.cup=o.w===2?2:0}
  s.t=o.t/o.m;s.sec=o.t;s.w=o.w;s.ask=o.r;s.g=o.g||0;s.gt=o.gt||0;if(o.w===2&&!s.cup){s.cup=1;runs.push({i:seats.indexOf(s),cup:1})}}}
/* where the three tables stand: down the left side on a wide screen, above the kitchen on a narrow one */
const besideKitchen=()=>SIDE;
const seatAt=i=>SIDE?[ox-40,oy+60+i*61]:[Math.round(ox+KW*[.34,.615,.89][i]),oy+KH+48];
/* where the server waits, and where they stand to hand over a plate */
const post=()=>SIDE?[ox-9,oy+172]:[ox+40,oy+KH+22];
const reach=i=>{const[x,y]=seatAt(i);return SIDE?[ox-9,y+5]:[x-2,y+13]};
function walkWaiter(now,dt){
 const w=waiter,[px,py]=post(),k=ox+','+oy+','+SIDE;if(w.key!==k){w.key=k;w.x=px;w.y=py;w.job=-1;runs=seats.flatMap((s,i)=>[...(s.cup===1?[{i,cup:1}]:[]),...(s.st==='coming'?[{i}]:[])])}
 if(w.job<0&&runs.length&&Math.hypot(w.x-px,w.y-py)<3){w.run=runs.shift();w.job=w.run.i;w.at=now+260}
 const goal=w.job>=0?reach(w.job):[px,py];w.m=0;
 if(now>=w.at){ /* step down into the aisle first, then along it */
  const v=(SIDE?88:125)*dt*(runs.length?1.35:1);let[gx,gy]=goal;const aisle=SIDE?null:seatAt(0)[1]+13;
  if(!SIDE&&Math.abs(w.x-gx)>2)gy=aisle;const dy=gy-w.y,dx=gx-w.x;
  if(Math.abs(dy)>1&&(SIDE||Math.abs(dy)>1)){w.y+=Math.sign(dy)*Math.min(v,Math.abs(dy));w.d=dy>0?0:3;w.m=1}
  else if(Math.abs(dx)>1){w.x+=Math.sign(dx)*Math.min(v,Math.abs(dx));w.d=dx>0?2:1;w.m=1}
  else if(w.job>=0){const s=seats[w.job];if(w.run.cup){if(s?.cup===1)s.cup=2}else if(s&&s.st==='coming'){s.st='eat';s.since=now}w.job=-1;w.at=now+420;w.d=SIDE?1:3}
  else w.d=SIDE?2:3}}
const bubbles=[];/* drawn after the kitchen, so that no wall covers them */
function dine(g,T,df,now,mark){
 if(!TH.top)return;const beside=besideKitchen(),gm=mode==='play'&&S?S.gm:0;
 seats.forEach((s,i)=>{
  const[x,y]=seatAt(i),q=s.st==='wait'?clamp(s.t,0,1):1,come=clamp((now-s.at)/900,0,1),leaving=s.st==='cross'?clamp((now-s.since-500)/1000,0,1):0,off=Math.round(((1-come)*(1-come)+leaving*leaving)*(beside?-56:i>1?Math.min(60,ox+KW+14-x-18):60*(i-1||1))),walk=come<1||leaving>0;
  const lit=mark===i+1||s.st==='coming';if(TH.pad)TH.pad(R,g,x,y);if(lit){const b=calm?0:Math.floor(now/200)%2;g.globalAlpha=.85;R(g,'#ffd84f',x-27-b,y-15-b,55+b*2,2);R(g,'#ffd84f',x-27-b,y+10+b,55+b*2,2);R(g,'#ffd84f',x-27-b,y-15-b,2,27+b*2);R(g,'#ffd84f',x+26+b,y-15-b,2,27+b*2);g.globalAlpha=1}TH.chairs(R,g,x,y,i);
  const hide=beside&&walk&&ox>=98;if(hide){g.save();g.beginPath();g.rect(ox-78,0,9999,9999);g.clip()}
  for(const[a,d,k]of[[-18,2,0],[18,1,3]]){const beat=now/260+i*1.7+k,hop=calm||walk?0:s.st==='eat'?(Math.sin(beat*2)>0?1:0):s.st==='wait'&&q<.25?(Math.sin(beat*4)>.2?1:0):Math.sin(beat*.7+k)>.85?1:0,shake=!calm&&s.st==='wait'&&q<.25?(Math.floor(now/90+k)%2):0;
   chef(g,x+a+off+shake,y+2-hop,walk?((leaving>0)===(off>0)?2:1):d,walk&&!calm?1+Math.floor(now/110+k)%4:0,rFolk(s,k)||FOLK[(s.who*3+k*(1+s.who%2)+i)%FOLK.length],-1,'',false)}
  if(hide)g.restore();TH.top(R,g,x,y,i);if(s.cup===2&&(s.st==='wait'||s.st==='coming'||s.st==='eat'))drinkArt(g,x-13,y-18);
  if(s.st==='eat'){const a=(now-s.since)/5200;if(a<.75)thing(g,PLATE+TH.menu[s.r].k,x-5,y-17);else plate(g,x-5,y-14);
   if(!calm)for(let k=0;k<3;k++){const u=((now-s.since)/1300+k/3)%1,hx=x-8+k*8+Math.sin(u*6+k)*2,hy=y-24-u*18;g.globalAlpha=1-u;R(g,'#7a1c30',hx-1,hy,5,3);R(g,'#7a1c30',hx,hy+3,3,1);R(g,'#ff6a88',hx-1,hy-1,2,3);R(g,'#ff6a88',hx+2,hy-1,2,3);R(g,'#ff6a88',hx,hy,3,3);R(g,'#ffc0cc',hx-1,hy-1,1,1);g.globalAlpha=1}}
  if(s.st==='coming'){R(g,'#43230f',x-8,y-36,17,13);R(g,'#d8f4b8',x-7,y-35,15,11);for(const[a,b]of[[-4,-29],[-3,-28],[-2,-27],[-1,-28],[0,-29],[1,-30],[2,-31],[3,-32]])R(g,'#3f8a2c',x+a,y+b,2,2)}
  if(s.st==='cross')for(const a of[-18,18]){if(hide&&x+a+off<ox-72)continue;R(g,'#43230f',x+a+off-4,y-36,9,12);R(g,'#fffaf0',x+a+off-3,y-35,7,10);R(g,'#d8301f',x+a+off-1,y-34,3,5);R(g,'#d8301f',x+a+off-1,y-28,3,2)}
  /* what they ordered, and how much longer they will wait */
  if(s.st==='wait'&&come>=1&&mode!=='play'){bubbles.push(()=>{const by=y-50+(calm?0:Math.round(Math.sin(now/420+i*2)*.6)),hot=q<.25&&Math.floor(now/220)%2,B='#43230f',bg=hot?'#ffd0c4':'#fffaf0';
   R(g,B,x-11,by,23,24);R(g,B,x-12,by+1,25,22);R(g,bg,x-11,by+1,23,22);R(g,B,x-3,by+24,7,1);R(g,bg,x-2,by+23,5,1);R(g,B,x-2,by+25,5,1);R(g,bg,x-1,by+24,3,1);R(g,B,x-1,by+26,3,1);
   {const want=(a,b)=>gm?thing(g,PLATE+TH.menu[s.ask].k,a,b):dome(g,a+1,b);if(s.w===1){R(g,B,x+11,by+1,8,22);R(g,bg,x+11,by+2,7,20);want(x-11,by+4);drinkArt(g,x+3,by+4)}else want(x-7,by+4)}R(g,B,x-9,by+17,19,4);R(g,'#e6d3ae',x-8,by+18,17,2);R(g,q<.25?'#d23c28':q<.5?'#ee9a2b':'#6db23c',x-8,by+18,Math.max(1,Math.round(17*q)),2)})}
  /* the table's number */
  if(!nMode()){R(g,'#43230f',x-4,y,9,11);R(g,lit?'#ffd84f':'#fff3cf',x-3,y+1,7,9);for(const[a,b,c,e]of[[[0,0,1,7],[-1,1,1,1],[-1,6,3,1]],[[-1,0,3,1],[1,1,1,2],[-1,3,3,1],[-1,4,1,2],[-1,6,3,1]],[[-1,0,3,1],[1,1,1,5],[-1,3,2,1],[-1,6,3,1]]][i])R(g,'#43230f',x+a,y+2+b,c,e)}
  if(s.st==='idle'&&come>=1){const n=calm?3:1+Math.floor(now/450+i)%3;R(g,'#43230f',x-8,y-32,17,9);R(g,'#fffaf0',x-7,y-31,15,7);for(let k=0;k<n;k++)R(g,'#8a6a4a',x-5+k*4,y-28,2,2)}})}
/* the server: waits by the Serve counter, then walks each dish over */
function drawWaiter(g,now,ready){const w=waiter,l=TH.server;if(!l)return;const u=w.job>=0?w.run:runs[0],s=u&&seats[u.i],h=!s?'':u.cup?(s.cup===1?DRINK:''):s.st==='coming'&&s.r!=null?PLATE+TH.menu[s.r].k:'';
 chef(g,w.x,w.y,w.d,w.m&&!calm?1+Math.floor(now/90)%4:0,l,-1,w.d===3?'':h,false);if(h&&w.d===3){const x=Math.round(w.x),y=Math.round(w.y);R(g,'#1a1420',x+6,y-13,3,6);R(g,l.s[0],x+7,y-12,1,4);thing(g,h,x+1,y-25)}
 if(ready&&!h&&w.job<0){const y=w.y-40-(calm?0:Math.floor(now/250)%2);R(g,'#43230f',w.x-5,y,11,14);R(g,'#ffd84f',w.x-4,y+1,9,12);R(g,'#43230f',w.x-1,y+3,3,5);R(g,'#43230f',w.x-1,y+9,3,2)}}

POCHA.guest=(g,x,y,d,k)=>chef(g,x,y,d,0,FOLK[k%FOLK.length],-1,'',false);POCHA.walk=(g,x,y,d,k,s)=>chef(g,x,y,d,1+s%4,FOLK[k%FOLK.length],-1,'',false);
/* a table that has its food and still waits for the drink */
function drinkCards(now){const side=besideKitchen();seats.forEach((s,i)=>{if(!s.dw||s.st!=='eat')return;const[sx,sy]=seatAt(i),w=30*hi,h=24*hi,X=side?2*hi:sx*hi-w/2,Y=(sy-(side?46:50))*hi,e=.8*hi,q=clamp(s.dt||0,0,1),box=(c,x,y,a,b)=>{cx.fillStyle=c;cx.fillRect(Math.round(x),Math.round(y),Math.round(a),Math.round(b))};
 cx.save();cx.imageSmoothingEnabled=true;box('#43230f',X-e,Y-e,w+e*2,h+e*2);box('#43230f',side?sx*hi-2*hi:X+w/2-2*hi,Y+h,4*hi,2.4*hi);box('#dff4ff',X,Y,w,h);cx.drawImage(hdDrink(),X+2*hi,Y+1.5*hi,13*hi,16.5*hi);cx.textAlign='center';cx.textBaseline='middle';cx.fillStyle='#1f5f78';cx.font=`700 ${5*hi}px "Fredoka","Trebuchet MS",sans-serif`;cx.fillText('Drink',X+22*hi,Y+7*hi);cx.fillText('please',X+22*hi,Y+12.6*hi);box('#43230f',X+hi,Y+h-4.4*hi,w-2*hi,3.4*hi);box('#e6d3ae',X+1.5*hi,Y+h-3.9*hi,w-3*hi,2.4*hi);box(q<.3?'#e02a18':'#4aa0d8',X+1.5*hi,Y+h-3.9*hi,(w-3*hi)*q,2.4*hi);cx.restore()})}
/* a big card over each table: the dish they want, its name, any drink, and how long they will still wait */
const picOf={};const orderPic=k=>k[0]===PLATE&&TH.menu.some(r=>r.k===k.slice(1))?hdDish(k):picOf[TH.id+k]??=(()=>{const[c,g]=mk(16,14);k==='?'?dome(g,2,1):thing(g,k,1,2);return c})();
/* the order this chef is cooking for */
const myOrder=()=>{const p=S?.P[meId],top=pinned();if(top)return top;if(p&&NRM()){const m=crewMap(p.t).by;for(const o of S.T[p.t].o)if(m.get(o.n).some(q=>q.me))return o;return null}return p?S.T[p.t].o.find(o=>STN()?o.n===jobN:!S.gm||o.r===pick):null};
function orderCards(now,d){if(nMode())return tableSigns(now);
 drinkCards(now);
 const dark=blind(),mineN=dark?-9:myOrder()?.n,crewN=!TALK()&&S.P[meId]&&NRM()&&mates(S.P[meId].t).length?crewMap(S.P[meId].t).by:null,side=besideKitchen(),W=(side?Math.min(86,ox-8):72)*hi,H=26*hi,z0=clamp(5.8*hi,10.5*d,17*d),font=z=>cx.font=`700 ${z}px "Fredoka","Trebuchet MS",sans-serif`,box=(c,x,y,w,h)=>{cx.fillStyle=c;cx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
 /* beside the kitchen a table shows a big picture of its dish and the time left. The words are in the order list */
 if(side){cx.save();cx.imageSmoothingEnabled=true;cx.imageSmoothingQuality='high';cx.textBaseline='middle';cx.textAlign='left';
  seats.forEach((s,i)=>{if(s.st!=='wait'||now-s.at<900)return;const[sx,sy]=seatAt(i),q=s.t,late=q<.25,beat=!calm&&late&&Math.floor(now/160)%2,own=s.n===mineN,w=Math.min(60*hi,(ox-5)*hi),h=27*hi,X=2*hi,Y=(sy-49)*hi+(beat?hi*.6:0),e=Math.round(.8*hi),bg=late?(beat?'#ff9c84':'#ffd0c2'):own?'#ffe27a':'#fffaf0';
   box('#43230f',X-e,Y-e,w+e*2,h+e*2);box('#43230f',sx*hi-2*hi,Y+h,4*hi,2.4*hi);box(bg,X,Y,w,h);
   const pw=27*hi,ph=pw*120/152;cx.drawImage(hdDish(PLATE+TH.menu[s.ask].k),X+.5*hi,Y+.3*hi,pw,ph);
   /* the name, as large as fits in the space beside the picture */
   const tx=X+pw+1.6*hi,tw=X+w-tx-hi,W=TH.menu[s.ask].n.split(' '),dr=s.w===1,room=dr?11.5*hi:20*hi;let z=6*hi,L;for(;;){font(z);L=[''];for(const a of W){const t=(L[L.length-1]+' '+a).trim();if(cx.measureText(t).width<=tw||!L[L.length-1])L[L.length-1]=t;else L.push(a)}if(z<=3*hi||L.length*z*1.02<=room&&L.every(t=>cx.measureText(t).width<=tw))break;z*=.95}
   cx.fillStyle='#3a1c0b';const y0=Y+hi+(room-L.length*z*1.02)/2+z*.5;L.forEach((t,n)=>cx.fillText(t,tx,y0+n*z*1.02));
   if(dr){cx.drawImage(hdDrink(),tx,Y+12*hi,7.1*hi,9*hi);font(4*hi);cx.fillStyle='#1f5f78';cx.fillText('+ drink',tx+8*hi,Y+17*hi)}
   const c=late?'#e02a18':q<.5?'#ee9a2b':'#5cae34',by=Y+h-4.6*hi,bw=w-14*hi;box('#43230f',X+hi,by,bw,3.6*hi);box('#e6d3ae',X+1.5*hi,by+.5*hi,bw-hi,2.6*hi);box(c,X+1.5*hi,by+.5*hi,(bw-hi)*clamp(q,0,1),2.6*hi);font(4.4*hi);cx.textAlign='right';cx.fillStyle=late?'#b3180a':q<.5?'#a34a00':'#2f6a1e';cx.fillText(secs(s.sec),X+w-hi,by+1.9*hi);cx.textAlign='left'});
  cx.restore();return}
 cx.imageSmoothingEnabled=true;
 cx.textBaseline='middle';
 {const g=seats.map((s,i)=>s.st==='wait'&&s.g?[i,s.g]:0).filter(Boolean);if(g.length>1&&g[0][1]===g[1][1]){const[a,b]=[seatAt(g[0][0]),seatAt(g[1][0])];cx.fillStyle='#ff8ac8';const T=(x,y,w,h)=>cx.fillRect(Math.round(x*hi),Math.round(y*hi),Math.round(w*hi),Math.round(h*hi));side?T(a[0]-2,Math.min(a[1],b[1])-10,4,Math.abs(a[1]-b[1])):T(Math.min(a[0],b[0]),a[1]-4,Math.abs(a[0]-b[0]),4)}}
 seats.forEach((s,i)=>{if(s.st!=='wait'||now-s.at<900)return;
  const[sx,sy]=seatAt(i),q=s.t,late=q<.25,slow=q<.5,own=s.n===mineN,beat=!calm&&late&&Math.floor(now/160)%2,X=clamp(sx*hi-W/2,hi,cv.width-W-hi)+(beat?hi:0),Y=(sy-(side?50:52))*hi,b=1.4*hi;
  box('#43230f',X-b,Y-b,W+b*2,H+b*2);box('#43230f',sx*hi-3*hi,Y+H,6*hi,3*hi);
  box(late?(beat?'#ff8a70':'#ffc0ae'):own?'#ffd84f':'#fffaf0',X,Y,W,H);
  /* the dish, on its own light tile */
  const k=Math.max(1,Math.round(1.4*hi)),pw=16*k,ph=14*k,py=Y+hi;box(own&&!late?'#fff3b8':'#ffffff',X+hi,py,pw,ph);if(dark){cx.fillStyle='#8a4a12';font(ph*.8);cx.textAlign='center';cx.fillText('?',X+hi+pw/2,py+ph*.55)}else cx.drawImage(orderPic(S.gm?PLATE+TH.menu[s.ask].k:'?'),X+hi,py,pw,ph);
  const dr=!dark&&s.w===1,dw=dr?11*hi:0,tx=X+hi*2.5+pw,tw=X+W-hi-dw-tx;if(dr){cx.drawImage(orderPic(DRINK),3,0,13,14,X+W-dw-hi*.5,Y+2*hi,11*hi,11.8*hi)}
  /* its name, on two lines if it needs them */
  const words=(dark?'Ask your team!':S.gm?TH.menu[s.ask].n:'Any dish').split(' ');let z=z0*1.12,L;for(;;){font(z);L=[''];for(const w of words){const t=(L[L.length-1]+' '+w).trim();if(cx.measureText(t).width<=tw||!L[L.length-1])L[L.length-1]=t;else L.push(w)}if(z<=z0*.62||L.length<3&&L.every(t=>cx.measureText(t).width<=tw))break;z*=.94}
  cx.textAlign='left';cx.fillStyle='#43230f';L.slice(0,3).forEach((t,n)=>cx.fillText(t,tx,Y+hi+z*.6+n*z*1.02));
  const zt=Math.min(z0*.92,H*.24);font(zt);cx.fillStyle=late?'#9c1408':slow?'#a34a00':'#4a7a22';{const T=Math.ceil(s.sec),yt=Y+H-4.5*hi-zt*.55;if(Y+hi+Math.min(3,L.length)*z*1.02<=yt-zt*.4)cx.fillText(s.gt>0?'Bonus: '+Math.ceil(s.gt)+'s!':(late?'Hurry! ':'')+(T<60?T+'s':Math.floor(T/60)+':'+String(T%60).padStart(2,'0')),tx,yt)}
  box('#43230f',X+hi,Y+H-4*hi,W-2*hi,3*hi);box('#e6d3ae',X+1.6*hi,Y+H-3.4*hi,W-3.2*hi,1.8*hi);box(late?'#e02a18':slow?'#ee9a2b':'#6db23c',X+1.6*hi,Y+H-3.4*hi,(W-3.2*hi)*clamp(q,0,1),1.8*hi);
  if(side){font(z0*.8);const on=crewN?.get(s.n)||[],pals=on.filter(q=>!q.me),t=(s.g?'Party! ':'')+'Table '+(i+1)+(s.g?'':crewN?on.length?': '+(on.length>pals.length?'you'+(pals.length?' + '+pals.map(short).join(' + '):''):pals.map(short).join(' + ')):': nobody yet!':own&&S.gm?', yours':''),w=cx.measureText(t).width+z0*.7,yy=Y-b-z0*.35;box('#43230f',X-b,yy-z0*.6,w,z0*1.2);cx.fillStyle=s.g?'#ffb0dc':own&&S.gm?'#ffd84f':crewN?pals[0]?.hue||'#ff9a80':'#fff3cf';cx.fillText(t,X-b+z0*.35,yy)}
  cx.textAlign='center'});
 cx.textBaseline='alphabetic'}
/* tables speak up as they wait: a polite bell at half time, a grumble at a quarter, an alarm in the last seconds */
let nagKey='',nagAt=0;const nags=new Map();
function nag(T,key,now){
 if(key!==nagKey){nagKey=key;nags.clear()}
 let last=false;for(const o of T.o){const q=o.t/o.m,l=q<.12?3:q<.25?2:q<.5?1:0,was=nags.get(o.n);
  if(was===undefined)chime('order');else if(l>was&&l<3)chime(l===1?'waiting':'cross');nags.set(o.n,Math.max(l,was||0));if(l===3&&o.t>0)last=true}
 if(last&&now-nagAt>850){nagAt=now;chime('alarm')}}
/* ───────── the finale: both teams face each other while the head chef counts the points and names the winner ───────── */
/* ───────── the results: a scoreboard, the MVP and the awards. Everything comes from what each chef did in the match ───────── */
/* st, for each chef: 0 points, 1 dishes, 2 prep jobs, 3 pots and pans, 4 drinks, 5 cooking marks added up, 6 how many marks */
const crewStats=()=>{const by=new Map(peers().map(p=>[p.id,p.p]));return Object.keys(S.P).map(id=>{const p=S.P[id],q=by.get(id)||{},st=p.st||[0,0,0,0,0,0,0];return{id,t:p.t,n:nick(q.n),k:int(q.k,0,11),me:id===meId,pts:Math.round(st[0]),dishes:st[1],prep:st[2],cook:st[3],drinks:st[4],skill:st[6]?st[5]/st[6]:0,marks:st[6]}}).sort((a,b)=>b.pts-a.pts||b.dishes-a.dishes)};
const mvpOf=L=>L.length>1&&L[0].pts>0?L[0]:null;
function awardsOf(L){
 const top=(f,min)=>{const b=[...L].sort((x,y)=>f(y)-f(x))[0];return b&&f(b)>=min?b:null},A=[],add2=(title,c,text)=>c&&A.push({title,c,text}),many=(n,a,b)=>n+' '+(n===1?a:b);
 let c=top(x=>x.marks>2?x.skill:0,.01);add2('Best cooking',c,c&&Math.round(c.skill*100)+'% average');
 c=top(x=>x.prep,1);add2('Prep master',c,c&&many(c.prep,'prep job','prep jobs'));
 c=top(x=>x.cook,1);add2('Stove star',c,c&&many(c.cook,'pot or pan','pots and pans'));
 c=top(x=>x.drinks,1);add2('Drink maker',c,c&&many(c.drinks,'drink','drinks'));return A}
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=KT(text);return e};
const face1=(k,cls)=>{const i=new Image;i.src=faces[k];i.alt='';i.className=cls||'';return i};
function results(){
 const duo=vs(),L=crewStats(),mvp=mvpOf(L),box=$('res'),sides=duo?[0,1]:[0],[a,b]=S.T,minus=v=>typeof v==='string'?v:v<0?'−'+-v:String(v);
 $('win').textContent=TWG()?'You made it! '+starRow(tStars()):!duo?'Kitchen closed':a.s===b.s?'It’s a tie':TEAMS[a.s>b.s?0:1]+' wins';
 /* the scoreboard: by stage, then by how the points were earned */
 const t=el('table','board'),row=(name,vals,cls)=>{const r=el('tr',cls);r.append(el('th','',name),...vals.map((v,i)=>el('td',duo&&vals[0]!==vals[1]&&v===Math.max(...vals)?'hi':'',minus(v))));return r};
 const head=el('tr','head');head.append(el('th','','Scoreboard'),...sides.map(i=>el('td','t'+i,TEAMS[i])));t.append(head,...COURSE.map((c,i)=>row(c,sides.map(s=>S.T[s].g[i]))),...(TWG()?[row('Goal of each course',[COURSE.map((_,i)=>tGoal(S,i)).join(', ')],'way'),row('Stars of each course',[S.sr.map(starRow).join(' ')],'way'),row('Tried again',[S.rt],'way')]:[]),row('Final score',sides.map(s=>S.T[s].s),'total'),
  ...WAYS.map((w,j)=>j<6||STN()?row(w,sides.map(s=>S.T[s].b[j]),'way'):null).filter(Boolean),row('Dishes served',sides.map(s=>S.T[s].d),'way'));
 const right=el('div','right');
 if(mvp){const m=el('div','mvp t'+mvp.t),x=el('div');x.append(el('span','tag','MVP'),el('b','',mvp.n+(mvp.me?' (you)':'')),el('span','',mvp.pts+' points, '+mvp.dishes+(mvp.dishes===1?' dish':' dishes')+(mvp.marks?', '+Math.round(mvp.skill*100)+'% cooking':'')));m.append(face1(mvp.k),x);right.append(m)}
 const aw=el('div','awards');for(const w of awardsOf(L)){const e=el('div','aw'),x=el('div');x.append(el('b','',w.title),el('span','',L.length>1?w.c.n+', '+w.text:w.text));e.append(face1(w.c.k),x);aw.append(e)}
 const best=sides.map(s=>[...S.T[s].best,s]).sort((x,y)=>y[0]-x[0])[0];
 if(best&&best[0]>0){const keep=TH;TH=THEMES[best[2]];const r=TH.menu[best[1]],e=el('div','aw'),x=el('div');x.append(el('b','','Dish of the match'),el('span','',r.n+', '+best[0]+' points'));e.append(img(PLATE+r.k),x);TH=keep;aw.append(e)}
 if(aw.children.length)right.append(aw);if(REST()){$('win').textContent=S.R.e===1?'Your restaurant made it!':'The restaurant closed on day '+(S.cs+1);}
 if(L.length>1){const p=el('table','crewt'),h=el('tr','head');h.append(...['Chef','Points','Dishes','Cooking'].map((q,i)=>el(i?'td':'th','',q)));p.append(h,...L.map(c=>{const r=el('tr','t'+c.t+(c.me?' me':'')),n=el('th');n.append(face1(c.k),el('span','',c.n));r.append(n,el('td','',c.pts),el('td','',c.dishes),el('td','',c.marks?Math.round(c.skill*100)+'%':'–'));return r}));right.append(p)}
 if(!right.children.length)right.append(el('p','note','Serve some dishes to earn awards.'));box.replaceChildren(REST()?rBoard():t,right);$('card').scrollTop=0}
let endAt=0,cue=0;const WIN=7.2,MVP=WIN+4.4,CARD=MVP+2.6;
/* a burst of filtered noise, for drums, crashes, claps and crowds */
let hush;function noise(at,len,vol,freq,q=1,type='bandpass',rise=.005){if(!hush){hush=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const a=hush.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),t=ac.currentTime+at;s.buffer=hush;s.loop=true;f.type=type;f.frequency.value=freq;f.Q.value=q;g.gain.setValueAtTime(.0008,t);g.gain.exponentialRampToValueAtTime(vol,t+Math.min(rise,len*.8));g.gain.exponentialRampToValueAtTime(.0008,t+len);s.connect(f).connect(g).connect(outF);s.start(t,Math.random());s.stop(t+len+.05)}
const FX={
 /* the cow. A low voice that slides up and then falls, with its mouth opening and closing */
 moo(){const t=ac.currentTime+.05,L=1.35,g=ac.createGain(),f=ac.createBiquadFilter(),e=ac.createBiquadFilter();f.type='lowpass';f.Q.value=2.2;f.frequency.setValueAtTime(260,t);f.frequency.linearRampToValueAtTime(760,t+.4);f.frequency.linearRampToValueAtTime(620,t+.95);f.frequency.linearRampToValueAtTime(240,t+L);e.type='peaking';e.frequency.value=330;e.Q.value=1.6;e.gain.value=9;g.gain.setValueAtTime(.0008,t);g.gain.exponentialRampToValueAtTime(.2,t+.16);g.gain.setValueAtTime(.2,t+.85);g.gain.exponentialRampToValueAtTime(.0008,t+L);for(const[d,ty,v]of[[1,'sawtooth',.5],[1.008,'sawtooth',.32],[.5,'sine',.35]]){const o=ac.createOscillator(),k=ac.createGain();k.gain.value=v;o.type=ty;o.frequency.setValueAtTime(118*d,t);o.frequency.linearRampToValueAtTime(158*d,t+.32);o.frequency.linearRampToValueAtTime(150*d,t+.8);o.frequency.exponentialRampToValueAtTime(96*d,t+L);o.connect(k).connect(f);o.start(t);o.stop(t+L+.05)}f.connect(e).connect(g).connect(outF)},
 squirt(){noise(0,.16,.09,3200,1.4,'bandpass',.02)},
 step(){noise(0,.07,.14,260,1,'lowpass')},
 ahem(){note1('sawtooth',150,130,0,.13,.16);note1('sawtooth',175,105,.2,.26,.18)},
 talk(n=8){for(let i=0;i<n;i++){const p=210+Math.random()*110;note1('triangle',p,p*(.9+Math.random()*.25),i*.075,.065,.13)}},
 bell(){note1('sine',1760,1750,0,.6,.16);note1('sine',2640,2630,0,.4,.07)},
 tick(u=0){note1('square',500+u*700,500+u*700,0,.03,.05)},
 roll(len){for(let t=0,i=0;t<len;t+=.05,i++)noise(t,.07,.05+.16*(t/len),i%2?220:300,1.2)},
 boom(){note1('sine',130,42,0,.5,.4);noise(0,.25,.25,180,.7,'lowpass')},
 crash(v=.2){noise(0,1.7,v,6500,.4,'highpass')},
 fanfare(){for(const[f,t,l]of[[392,0,.13],[392,.15,.13],[392,.3,.13],[523,.45,.42],[466,.9,.2],[523,1.12,.75]])for(const[k,v]of[[1,.12],[1.26,.08],[1.5,.08],[.5,.09]])note1('sawtooth',f*k,f*k,t,l,v)},
 cheer(len=3,v=.16){noise(0,len,v,1100,.6,'bandpass',.35);noise(.1,len*.9,v*.7,1900,.8,'bandpass',.5);for(let i=0;i<9;i++){const p=420+Math.random()*420;note1('triangle',p,p*(1.3+Math.random()*.5),.05+Math.random()*len*.6,.28+Math.random()*.25,.035)}},
 clap(len=3){for(let t=.1;t<len;t+=.022+Math.random()*.03)noise(t,.035,.05+.09*Math.random()*Math.min(1,(len-t)*1.2),1300+Math.random()*1500,1.5)},
 pop(){note1('sine',420,1300,0,.09,.2);noise(0,.13,.2,2600,.7);noise(.08,.5,.05,5200,.5,'highpass')},
 aww(){for(const[a,b,t,l]of[[311,300,0,.26],[294,284,.3,.26],[277,268,.6,.26],[262,190,.9,.75]])note1('sawtooth',a,b,t,l,.13)},
 sparkle(){[1047,1319,1568,2093,2637].forEach((f,i)=>note1('sine',f,f,i*.07,.35,.08))},
 whistle(){note1('sine',900,2100,0,.2,.09);note1('sine',2100,1200,.24,.32,.09)}};
const fx1=(n,...a)=>{if(sound&&ac&&ac.state==='running')try{FX[n](...a)}catch{}};
const TEAMS=['Sunflower','Blueberry'],star=()=>mvpOf(crewStats());
const verdict=()=>{const[a,b]=S.T,duo=vs();return{duo,tie:duo&&a.s===b.s,w:flop()?1:!duo||a.s>=b.s?0:1}};
function script(){const v=verdict(),lines=REST()?flop()?['Oh no, chefs…','Three guests left upset','So the restaurant…','is closed. Try again tomorrow!']:['Three days done, chefs!','Let’s count your stars!','Your restaurant gets…',rStars()+(rStars()>1?' stars! Bravo!':' star! Well done!')]:TWG()?['Three courses done, chefs!','Let’s count your stars!','Your team gets…',tStars()+(tStars()>1?' stars! Bravo!':' star! Well done!')]:v.duo?['Time’s up, chefs!','Let’s count those points!','And the winner is…',v.tie?'It’s a tie! You both win!':TEAMS[v.w]+' team! Bravo!']:['Time’s up, chef!','Let’s count those points!','Your final score is…',S.T[0].s+(S.T[0].s>0?' points! Bravo!':' points. Keep practicing!')];return{v,lines}}
/* what happens when, in seconds */
const CUES=[...Array.from({length:7},(_,i)=>[.12+i*.17,()=>fx1('step')]),[.05,()=>sfx('whoosh')],[1.35,()=>fx1('ahem')],[1.95,()=>fx1('talk',8)],[2.9,()=>{fx1('bell');fx1('talk',10)}],...Array.from({length:22},(_,i)=>[3.3+i*.08,()=>fx1('tick',i/22)]),[5.1,()=>{sfx('coin_reward');fx1('talk',7)}],[5.3,()=>fx1('roll',1.85)],
 [WIN,()=>{if(flop())return fx1('aww');fx1('boom');fx1('crash');fx1('fanfare');fx1('cheer',3.6);fx1('clap',4);sfx('dish_complete',.5)}],[WIN+.1,()=>fx1('pop')],[WIN+.45,()=>fx1('pop')],[WIN+.9,()=>{fx1('pop');fx1('whistle')}],[WIN+1.5,()=>{if(verdict().duo&&!verdict().tie)fx1('aww')}],[WIN+2,()=>{fx1('sparkle');fx1('pop')}],[WIN+2.7,()=>{fx1('cheer',2.4,.1);fx1('whistle')}],[WIN+3.1,()=>{if(star())fx1('talk',7)}],[WIN+3.3,()=>{if(star())fx1('roll',1.05)}],[MVP,()=>{if(star()){fx1('boom');fx1('bell');fx1('sparkle');fx1('cheer',2.6,.13);fx1('clap',2.6);sfx('correct',.5)}}],[MVP+.35,()=>fx1('pop')],[MVP+.9,()=>{if(star())fx1('whistle')}],[CARD,()=>sfx('whoosh',.5)],[CARD+.3,()=>sfx('coin_reward',.4)],[CARD+2.2,()=>{fx1('cheer',2,.06);fx1('pop')}]].sort((a,b)=>a[0]-b[0]);
const BOSS={s:['#f3c9a0','#d6a078'],h:['#8a8490','#5e5864','#c8c4cc'],f:'plain',top:['#ffffff','#d4d8e0']};
function boss(g,x,y,d,b){const O='#3a1f1a';chef(g,x,y-b,d,0,BOSS,-1,'',false);x=Math.round(x)-8;y=Math.round(y)-24-b;
 R(g,O,x+1,y-3,14,7);R(g,'#fff',x+2,y-2,12,5);R(g,'#d4d8e0',x+2,y+2,12,1);for(const[a,q,w,h]of[[-1,-12,8,10],[8,-12,8,10],[3,-15,10,11]]){R(g,O,x+a,y+q+1,w,h-2);R(g,O,x+a+1,y+q,w-2,h)}for(const[a,q,w,h]of[[-1,-12,8,10],[8,-12,8,10],[3,-15,10,11]])R(g,'#fff',x+a+1,y+q+1,w-2,h-2);R(g,'#dfe3ea',x+5,y-9,1,7);R(g,'#dfe3ea',x+10,y-9,1,7);
 if(d===0){R(g,'#5e5864',x+4,y+10,3,2);R(g,'#5e5864',x+9,y+10,3,2);R(g,'#5e5864',x+6,y+10,4,1)}R(g,'#e2452f',x+5,y+14,6,2);R(g,'#b8301f',x+7,y+16,2,2)}
function skip(){if(mode!=='end'||!endAt)return;const T=(performance.now()-endAt)/1000,to=T<WIN-.2?WIN:star()&&T>WIN+.6&&T<MVP-.2?MVP:T>=WIN+.6&&T<CARD-.1?CARD:0;if(!to)return;endAt=performance.now()-to*1000;while(cue<CUES.length&&CUES[cue][0]<to)cue++}
function finale(now){
 const T=(now-endAt)/1000,d0=devicePixelRatio||1,W=Math.round(innerWidth*d0),H=Math.round(innerHeight*d0),{v,lines}=script();
 while(cue<CUES.length&&CUES[cue][0]<=T){if(T-CUES[cue][0]<.5)CUES[cue][1]();cue++}
 const small=innerWidth<700,mv=star(),over=mv?CARD:WIN+2.6;$('menu').classList.toggle('wait',T<over);
 /* the camera pulls back to make room for the results */
 const pull=clamp((T-over)/.5,0,1),keep=Math.min(H*.36,(small?250:230)*d0)*(1-pull)+Math.min(H*.66,($('card').offsetHeight+18)*d0)*pull,k=Math.max(1,Math.min(W/178,(H-keep)/112)),h2=Math.ceil(k-.02);
 const w=Math.ceil(W/k)+1,h=Math.ceil(H/k)+1;if(lo.width!==w||lo.height!==h||cv.width!==w*h2){lo.width=w;lo.height=h;cv.width=w*h2;cv.height=h*h2;cv.style.width=w*k/d0+'px';cv.style.height=h*k/d0+'px'}key='';
 const g=lx,cxm=Math.round(w/2),fy=Math.round((H-keep)/k)-4,won=T>=WIN&&!flop(),lost=T>=WIN&&flop(),ease=u=>1-(1-clamp(u,0,1))**3,O='#1c0f14';
 /* curtains, lights and the stage */
 R(g,'#7e1a28',0,0,w,fy);for(let x=0;x<w;x+=10){R(g,'#a02634',x+2,0,5,fy);R(g,'#bc3a44',x+3,0,2,fy);R(g,'#5e121e',x+8,0,2,fy)}
 R(g,'#1c0f1466',0,fy-26,w,14);R(g,'#5e121e',0,0,w,9);for(let x=-6;x<w;x+=22){R(g,'#8e1f2c',x,0,20,8);R(g,'#ffd84f',x,8,20,2);R(g,'#8e1f2c',x+4,10,12,3);R(g,'#ffd84f',x+4,13,12,1)}
 for(let x=5,i=0;x<w;x+=13,i++){const on=calm||(Math.floor(now/220)+i)%3;R(g,on?'#fff3b0':'#c98a3a',x,17,3,3);if(on)glow(g,'#ffe08a',x,17,3,3,won?3:1)}
 R(g,'#b87a44',0,fy-12,w,26);for(let y=fy-12;y<fy+14;y+=5)R(g,'#965c30',0,y,w,1);for(let i=0;i<w/18;i++)R(g,'#965c30',i*18+(i%2)*7,fy-12+(i*5)%25,1,5);
 R(g,O,0,fy+14,w,1);R(g,'#6e3e22',0,fy+15,w,7);R(g,'#8f5638',0,fy+15,w,2);R(g,'#241420',0,fy+22,w,h);
 for(let x=8;x<w;x+=26){R(g,'#43230f',x,fy+17,7,4);R(g,'#ffe9a0',x+1,fy+17,5,1)}
 /* spotlights */
 const beam=(x,r,c,a)=>{g.globalAlpha=a;for(let y=16;y<fy+6;y+=2)R(g,c,x-r*(y/fy)**.8*1.1,y,2*r*(y/fy)**.8*1.1,2);g.globalAlpha=1};
 const L=cxm-Math.min(62,w*.31),Q=cxm+Math.min(62,w*.31);if(!won)beam(cxm,20,'#fff3c0',.16);else for(const s of mv&&T>=WIN+3.1?[mv.t]:v.tie?[0,1]:[v.w])beam(s?Q:L,34,s?'#c8dcff':'#fff0a0',.24);
 /* carpets in the team colors */
 for(const s of v.duo?[0,1]:[0]){const x=s?Q:L;R(g,TEAMD[s],x-34,fy-5,68,9);R(g,TEAM[s],x-33,fy-5,66,7)}
 R(g,O,cxm-15,fy-9,31,14);R(g,'#ffd84f',cxm-14,fy-8,29,3);R(g,'#c98325',cxm-14,fy-5,29,9);R(g,'#e8a93a',cxm-9,fy-4,19,6);
 /* the two teams, face to face */
 const ps=new Map(peers().map(p=>[p.id,p])),tags=[],come=ease(T/1.25);
 for(const s of[0,1]){const m=Object.keys(S.P).filter(i=>S.P[i].t===s&&ps.has(i)).sort((a,b)=>isNpc(a)-isNpc(b)||(a<b?-1:1)),win=won&&(v.tie||s===v.w),gap=m.length>2?20:24;
  m.forEach((id,i)=>{const p=ps.get(id),x0=(s?Q:L)+(i-(m.length-1)/2)*gap*(s?1:-1),x=x0+(s?1:-1)*(1-come)*w*.6,walk=T<1.25,hop=win&&!calm?Math.abs(Math.sin(now/150+i*1.1))*9:0,sad=won&&!win||lost,yy=fy+(i%2)*2;
   chef(g,x,yy-hop,s?1:2,walk&&!calm?1+Math.floor(now/95+i)%4:0,int(p.p.k,0,11),s,'',false);
   if(mv&&id===mv.id&&T>=MVP){const sy=yy-hop-(win&&i===Math.floor((m.length-1)/2)?62:58)-(calm?0:Math.round(Math.sin(now/240)*2)),sx=Math.round(x);glow(g,'#ffe070',sx-5,sy-5,11,10,3);for(const[a,b,ww]of[[0,-6,1],[-1,-5,3],[-1,-4,3],[-6,-3,13],[-5,-2,11],[-4,-1,9],[-3,0,7],[-3,1,7],[-4,2,9],[-4,3,3],[2,3,3],[-5,4,2],[4,4,2]])R(g,O,sx+a-1,sy+b-1,ww+2,3);for(const[a,b,ww]of[[0,-6,1],[-1,-5,3],[-1,-4,3],[-6,-3,13],[-5,-2,11],[-4,-1,9],[-3,0,7],[-3,1,7],[-4,2,9],[-4,3,3],[2,3,3],[-5,4,2],[4,4,2]])R(g,'#ffe14a',sx+a,sy+b,ww,1)}
   if(sad){const u=(now/700+i*.4)%1;R(g,'#8fd0f0',x+(s?6:-8),yy-20+u*7,2,3)}
   if(win&&i===Math.floor((m.length-1)/2)&&T>WIN+.5){const ty=yy-hop-48,tx=Math.round(x);R(g,O,tx-7,ty,15,9);R(g,O,tx-4,ty+8,9,4);R(g,O,tx-2,ty+11,5,4);R(g,O,tx-5,ty+14,11,4);R(g,'#ffd84f',tx-4,ty+1,9,8);R(g,'#fff3b0',tx-3,ty+1,2,6);R(g,'#e8a93a',tx-6,ty+2,2,4);R(g,'#e8a93a',tx+5,ty+2,2,4);R(g,'#e8a93a',tx-1,ty+9,3,6);R(g,'#c98325',tx-4,ty+15,9,2)}
   if(!(win&&i===Math.floor((m.length-1)/2)))tags.push([nick(p.p.n),x,yy-(win?46:37)-(win&&i===Math.floor((m.length-1)/2)?14:0),p.me,i])})}
 const up=ease((T-.9)/.4),look2=T>3.1&&T<5?(Math.floor(T*1.6)%2?1:2):won&&v.duo&&!v.tie&&T<WIN+1.2?(v.w?2:1):0;if(up>0)g.globalAlpha=clamp(up*2,0,1),boss(g,cxm,fy-8-(1-up)*13,look2,won&&!calm?Math.abs(Math.sin(now/180))*3:0),g.globalAlpha=1;
 /* the crowd, from behind */
 for(let r=0;r<(h-fy-30)/17;r++)for(let i=0;i<w/19+1;i++){const x=i*19+(r%2)*9,y=fy+44+r*17,b=calm?0:won?Math.abs(Math.sin(now/(150+i%4*17)+i*1.7+r))*6:Math.sin(now/500+i*2+r)>.9?1:0;chef(g,x,y-b,3,0,FOLK[(i*3+r*5)%FOLK.length],-1,'',false);if(won&&(i+r)%3===0&&!calm){R(g,O,x-10,y-b-20,4,9);R(g,'#f3c9a0',x-9,y-b-19,2,8);R(g,O,x+7,y-b-20,4,9);R(g,'#f3c9a0',x+8,y-b-19,2,8)}}
 /* confetti */
 if(won&&!calm)for(let i=0;i<130;i++){const t0=WIN+(i%4)*.55,u=T-t0;if(u<0)continue;const s=i%2,x=(s?w-6:6)+(s?-1:1)*(18+(i*37)%Math.max(40,w*.62))*(1-Math.exp(-u*1.9))+Math.sin(u*3+i)*3,y=fy-10-(50+(i*53)%70)*(1-Math.exp(-u*2.6))+Math.max(0,u-.45)*(17+i%9);if(y<h&&y>0)R(g,['#ffd84f','#e2452f','#6fb53a','#4c78cf','#ff9ac0','#ffffff'][i%6],x,y,Math.floor(now/90+i)%2?3:1,2)}
 cx.imageSmoothingEnabled=false;cx.drawImage(lo,0,0,w*h2,h*h2);
 const px=d0*h2/k,put=(t,x,y,s,c,a='center')=>{cx.textAlign=a;cx.lineJoin='round';cx.font=`700 ${s*px}px "Fredoka","Trebuchet MS",sans-serif`;cx.lineWidth=6*px;cx.strokeStyle='#2a1210';cx.strokeText(t,x*h2,y*h2);cx.fillStyle=c;cx.fillText(t,x*h2,y*h2)};
 if(T>1)for(const[n,x,y,mine,i]of tags)if(!small||mine)put(n,x,y-(i%2)*(small?0:7),small?12:13,mine?'#fff':'#ffe9a8');
 /* the scores climb while the head chef counts */
 if(T>2.9){const u=ease((T-3.3)/1.75),big=small?28:44;for(const s of v.duo?[0,1]:[0]){const x=v.duo?(s?w-w*.17:w*.17):w*.17,hot=won&&(v.tie||s===v.w);put(REST()||TWG()?'Stars':TEAMS[s],x,30,small?15:22,s?'#b5cdf6':'#ffe07a');put(REST()||TWG()?u<1?'?':String(TWG()?tStars():rStars()):String(Math.round(S.T[s].s*u)),x,30+big*px/h2*.92,big+(hot&&!calm?Math.sin(now/160)*3:0),hot?'#ffe26a':'#fff')}}
 /* what the head chef says */
 if(mv)lines.push('And the MVP is…',mv.n+'! What a chef!');const n=mv&&T>=MVP?5:mv&&T>=WIN+3.1?4:T>=WIN?3:T>=5.1?2:T>=2.9?1:T>=1.9?0:-1;if(n>=0&&pull<.9){const from=[1.9,2.9,5.1,WIN,WIN+3.1,MVP][n],full=lines[n],t=full.slice(0,Math.ceil((T-from)*32)),z=(n===3||n===5?(small?19:30):small?15:21)*px;cx.font=`700 ${z}px "Fredoka","Trebuchet MS",sans-serif`;cx.textAlign='center';cx.textBaseline='middle';
  const bw=cx.measureText(full).width+z*1.4,bh=z*1.9,bx=cxm*h2-bw/2,by=(fy-58)*h2-bh,b=3*px;cx.fillStyle='#2a1210';cx.fillRect(bx-b,by-b,bw+b*2,bh+b*2);cx.fillRect(cxm*h2-9*px,by+bh,18*px,11*px);cx.fillStyle=n===3||n===5?'#ffe27a':'#fffaf0';cx.fillRect(bx,by,bw,bh);cx.fillRect(cxm*h2-6*px,by+bh-1,12*px,8*px);cx.fillStyle='#43230f';cx.fillText(t,cxm*h2,by+bh/2+z*.05);cx.textBaseline='alphabetic'}
 if(T<over-.2&&T>.8)put(coarse()?'Tap to skip':'Click to skip',w/2,h-6,15,'#e8d8c0')}
let evSeen='',ft=performance.now(),lastTick=0,TRAIL=[];
/* the clock of the game. One mistake in a picture or a mini game must never freeze everything: the next frame always comes, and a broken mini game closes */
let frameBad=0;
function frame(now){try{frame0(now);frameBad=0}catch(e){if(++frameBad<3)setTimeout(()=>{throw e});if(frameBad===20&&G){try{closeGame()}catch{}}}requestAnimationFrame(frame)}
function frame0(now){
 if(mode==='play'&&FEA()){const dt=Math.min(.05,Math.max(0,(now-ft)/1000));ft=now;CS=0;GM=6;TH=THEMES[S.th];game(dt);hiss(G?.t==='farm'&&FHAND.LOOK[G.look]?.hs||'');TH=THEMES[S.th];zFrame(now,dt);return}
 if(mode==='play'&&ADV()){const dt=Math.min(.05,Math.max(0,(now-ft)/1000));ft=now;CS=0;GM=5;TH=THEMES[G?.th??S.th];game(dt);hiss(G?.skin==='pot'?'boil_loop':G?.skin==='pan'||G?.t==='flip'&&G.th!=null&&!G.gk?'sizzle_loop':G?.skin==='whisk'?'whisk':'');const T0=TH;TH=THEMES[S.th];aFrame(now,dt);TH=THEMES[G?.th??S.th];return}
 {const on=mode==='home'||mode==='lobby';if($('homecv').hidden===on){$('homecv').hidden=!on;document.body.classList.toggle('hm',on)}if(on){ft=now;HOME(now);return}}
 if(mode==='end'&&S&&endAt){ft=now;TH=THEMES[S.th];CS=S.cs;GM=0;finale(now);return}
 const dt=Math.min(.05,Math.max(0,(now-ft)/1000));ft=now;const play=mode==='play'&&S,ti=S&&mode==='end'?Math.floor(S.th/8):Math.floor(now/7000)%TOUR.length;CS=play?S.cs:0;GM=play?S.gm:0;TH=THEMES[play?S.th:TOUR[ti].i];layout();
 const view=play?(S.P[meId]?.t??0):0;let list=TOUR[ti].list;
 if(play){if(evWas===4&&S.ev?.[0]!==4&&S.ph==='p'&&S.P[meId]&&SPLIT()){closeGame();swapSide(me);pickKey=recKey=topKey='';auto=true;sfx('whoosh');flash(sideOf(me.x)?'You are cooking now. Call out the orders!':'You are prepping now. Call out what is coming!')}evWas=S.ev?.[0]??0;if(S.ph!=='e'&&S.P[meId])move(dt);else target=-1;urgent();if(STN()){const c=S.ph==='p'&&S.P[meId]&&!G?crew():null;if(c){if(c.r){pick=TH.menu.indexOf(c.r);jobN=c.n??-1}else if(c.st<0||!S.P[meId].h)jobN=-1}hint=guideOn()&&!G?duty()||c:null}else hint=guideOn()&&!G?duty()||guideNow():null;if(!guideOn())helpR=-1;game(dt);hiss(G?.kind==='pot'?'boil_loop':G?.kind==='pan'?'sizzle_loop':G?.skin==='whisk'?'whisk':'');{const q=S.ph==='p'?Math.ceil(S.t):0;if(q!==lastTick&&q>0&&q<=5)sfx('timer_tick',.35);lastTick=q}const ps=peers();list=chefs(view,ps,dt);
  if(vs()&&mini.offsetParent){kitchen(mx,1-view,S,chefs(1-view,ps,dt),-1,now)}}
 TRAIL=[];
 sizeKitchen();
 kitchen(kx,view,play?S:TOUR[ti].S,list,play&&S.P[meId]?target:-1,now);if(play){flights(kx,S.T[view],view,now);petDraw(kx,now)}
 const wg=FINE?wx2:lx;farmOn&&play?wg.drawImage(fbg,0,0,lo.width,lo.height):wg.drawImage(bg,0,0);{const w0=POCHA.walk,g0=POCHA.guest;if(farmOn&&play&&TH.kit==='japanese')POCHA.walk=POCHA.guest=()=>{};if(farmOn&&play&&dayFarm()){wg.save();wg.translate(ox,oy);dayLive(wg,calm?4000:now);wg.restore()}else if(!(farmOn&&play&&GM===3))TH.ambient?.(R,wg,lo.width,lo.height,ox,oy,KW,KH,calm?4000:now);POCHA.walk=w0;POCHA.guest=g0;if(farmOn&&play&&FINE)farmLife(wg,now)}{const W=play?S:TOUR[ti].S,T=W.T[view];seatThem(T,play?view+'.'+S.sd+'.'+S.cs:'tour'+ti,play?S.ph:'p',now);if(play&&S.ph==='p'&&S.P[meId])nag(T,view+'.'+S.sd+'.'+S.cs,now);walkWaiter(now,dt);const hold=play&&S.P[meId]?.h||'',mk0=hold===DRINK||TH.menu.some(r=>hold===PLATE+r.k)?tableFor(T,hold):0;dine(wg,T,W.df,now,mk0);wg.drawImage(kb,ox,oy,KW,KH);drawWaiter(wg,now,mk0>0);if(play&&GM===3&&FINE&&wg===wx2)LT.normal(wg,now);bubbles.splice(0).forEach(f=>f())}
 cx.imageSmoothingEnabled=false;cx.drawImage(FINE?wc2:lo,0,0,lo.width*hi,lo.height*hi);
 const d=(devicePixelRatio||1)*hi/sc;cx.textAlign='center';cx.lineJoin='round';
 if(play)nameTags(list,d);const text=(t,x,y,s,c)=>{cx.font=`600 ${s*d}px "Fredoka","Trebuchet MS",sans-serif`;cx.lineWidth=5*d;cx.strokeStyle='#43230f';cx.strokeText(t,x,y);cx.fillStyle=c;cx.fillText(t,x,y)};
 if(play&&(room||bots.length)){const crewN=S.P[meId]&&S.ph==='p'?crewMap(view).all:[],tagsAt=[];for(const c of list){const q=crewN.find(q=>q.id===c.id),x=(ox+OX+c.x)*hi;let y=(oy+OY+c.y-31)*hi;if(!q||c.me){text(c.n,x,y,14,c.me?'#fff':'#ffe9a8');if(c.me&&now<helpT)text('Help!',x,y-15*d,17,'#ff9a80');continue}
  const t0=TALK()?'':doing(q),t=nMode()&&t0!=='NEEDS A HAND!'?'':t0;cx.font=`600 ${12*d}px "Fredoka","Trebuchet MS",sans-serif`;const w=cx.measureText(t).width/2+4*d,X=clamp(x,w,cv.width-w);for(let k=0;k<3;k++)for(const o of tagsAt)if(Math.abs(o.X-X)<o.w+w+6*d&&Math.abs(o.y-y)<32*d)y=o.y-32*d;tagsAt.push({X,w,y});text(c.n,X,y-13*d,14,q.hue);cx.font=`600 ${12*d}px "Fredoka","Trebuchet MS",sans-serif`;if(t){const sos=t==='NEEDS A HAND!';cx.fillStyle=sos&&Math.floor(now/250)%2?'#e2452f':'#43230f';cx.fillRect(X-w,y-10*d,w*2,15*d);cx.fillStyle='#fff3cf';cx.fillText(t,X,y+1.5*d)}if(q.p.hp)text('Help!',x,y-28*d,19,Math.floor(now/250)%2?'#ff9a80':'#ffe26a')}}
 if(play){const T=S.T[view];if(seen&&seen.v===view){for(const z of T.z){const id=z[0]+'.'+z[1];if(seen.z.has(id))continue;const[,q,b,c,f,k,w=0]=z;if(REST()){pops.push({t:'+'+rCoins(S,z[0],q,b+c+f+k+w,rLate(b,f))+' coins',c:'#ffe26a',a:now,big:1},{t:q===9?TH.drink.n:TH.menu[q]?.n,c:'#fff3cf',a:now,y:1});if(c>=b*.42)pops.push({t:'Perfect cooking!',c:'#c8f0a0',a:now,y:2});continue}pops.push({t:'+'+(b+c+f+k+w),c:'#ffe26a',a:now,big:1},{t:(q===9?TH.drink.n:TH.menu[q]?.n)+' '+b,c:'#fff3cf',a:now,y:1},{t:'Good cooking +'+c,c:'#c8f0a0',a:now,y:2});if(q<9)pops.push({t:'Quick +'+f+(k?', streak +'+k:''),c:'#a8dcf8',a:now,y:3});if(z[6])pops.push({t:(z[7]?'Party served together! +':'Teamwork +')+z[6],c:'#ffc0e0',a:now,y:4});if(q<9&&T.cb>1)pops.push({t:'Team combo x'+T.cb,c:'#ffd0f0',a:now,y:5})}
   if(T.m>seen.m){pops.push({t:'A table left',c:'#ffb09a',a:now,big:1},{t:REST()||HTW(S)?'You lost a heart':'−'+(S.gm?DIFF[S.df].lose*LOSEX(S):DIFF[S.df].miss)+' points',c:'#ffb09a',a:now,y:1});sfx('oops');chime('left')}}seen={v:view,m:T.m,z:new Set(T.z.map(z=>z[0]+'.'+z[1]))}}
  if(play&&S.ph!=='e'){const z=clamp(sc/(devicePixelRatio||1)*5.6,10,17)*d;cx.textBaseline='middle';signs((t,x,y,lit,dim)=>{if(dim)cx.globalAlpha=.62;cx.font=`600 ${z}px "Fredoka","Trebuchet MS",sans-serif`;const w=cx.measureText(t).width+z*.8,H=z*1.4,X=clamp((ox+x)*hi,w/2+2*d,Math.min(cv.width,(ox+KW)*hi)-w/2-2*d),Y=(oy+y)*hi;cx.fillStyle='#43230f';cx.fillRect(X-w/2-2*d,Y-H/2-2*d,w+4*d,H+4*d);cx.fillStyle=lit?'#ffd84f':'#fff3cf';cx.fillRect(X-w/2,Y-H/2,w,H);cx.fillStyle='#43230f';cx.fillText(t,X,Y+z*.04);cx.globalAlpha=1});cx.textBaseline='alphabetic'}
 if(play)glowSpot(now);evDraw(now,dt);
 if(play&&S.ph==='p')orderCards(now,d);if(play&&S.ph==='p'){twoSigns(now,d)}if(play){trashTick(now);sosBar(view,now);lesson(dt,now)}
 if(play&&S.ph==='p'){const T=S.T[view],ev=S.ev,m=REST()?rSay(now):T.f?['Fire on the stove! Put it out with E','#ff9a5a']:ev?.[0]===2?['Rush hour! Dishes pay 25% more: '+Math.ceil(ev[1])+'s','#ffe26a']:ev?.[0]===3?['The counters are about to move!','#ffb09a']:ev?.[0]===4?['Trade sides in '+Math.ceil(ev[1])+'! Tell your team what is left','#ffb0dc']:null,k=ev?ev[0]+'.'+S.en:'';if(k!==evSeen){evSeen=k;if(ev)chime(ev[0]===2?'order':'alarm')}if(m&&(calm||Math.floor(now/350)%4))text(m[0],(ox+KW/2)*hi,(oy+OY+30)*hi,24,m[1])}
 /* the station names, painted on the floor */
 if(play&&(S.gm===2||SPLIT())&&S.ph!=='e'){cx.textBaseline='middle';(TWO()?[[S.gm===1?4.5:6,1],[13.5,0]]:[[2.5,2],[7.5,1],[13.5,0]]).forEach(([x,s])=>{const on=STN()?s===role:s===sideOf(me.x);cx.globalAlpha=on?.95:.6;text(PO()[s][0].toUpperCase(),(ox+OX+x*16)*hi,(oy+OY+6.95*16)*hi,clamp(hi*6/d,12,24),on?'#ffe26a':'#fff3cf')});cx.globalAlpha=1;cx.textBaseline='alphabetic'}
 if(0){cx.textBaseline='middle';for(const[x,y,t,q]of FST()&&S.md>2?[[7.4,NEWK()?5.1:2.7,'COOK',1],[4.9,6.95,'SERVE',2],[at(12,7)==='.'?11.55:15,7.3,'FARM',0]]:[[4.9,6.95,'KITCHEN',1],[at(12,7)==='.'?11.55:15,7.3,'FARM',0]]){const on=FST()&&role===q;cx.globalAlpha=on?.95:.6;text(t,(ox+OX+x*16)*hi,(oy+OY+y*16)*hi,clamp(hi*6/d,12,24),on?'#ffe26a':'#fff3cf')}cx.globalAlpha=1;cx.textBaseline='alphabetic'}
 if(play&&TH.wow)seats.forEach((q,i)=>{const a=now-q.since;if(q.st==='eat'&&a>150&&a<2900){const[x,y]=seatAt(i);text(TH.wow[q.word],Math.max(52*d,x*hi),(y-46)*hi,16,'#fff3cf')}});
 for(let i=pops.length;i--;){const p=pops[i],q=(now-p.a)/2600;if(q>1||!play){pops.splice(i,1);continue}cx.globalAlpha=clamp((1-q)*4,0,1);text(p.t,(ox+OX+62)*hi,(oy+OY+(p.big?84:87)-Math.min(q*8,1)*10)*hi+(p.y||0)*19*d,p.big?30:16,p.c);cx.globalAlpha=1}
 if(play){keyBubble(now,d);hud()}}

/* one clear picture for each station */
const stationPic={};
function stationIcon(name){return stationPic[name]??=hdTool('stn'+name,72,64,(p,g)=>{const RED=['#e2452f','#96241a','#ff9a80'],CR=['#fff6e4','#c8b48c','#ffffff'];
 if(name==='Farm'){p(curve(4,50,8,40,36,38,64,40,68,50,64,62,36,62,8,62,4,50),['#7a4a2c','#4a2814','#a87048'],8);for(const[x,y]of[[18,50],[50,54],[34,56]])p(ov(x,y,3,2),['#a87048','#7a4a2c','#c89064'],1,0);p(curve(26,46,24,34,36,32,48,34,46,46,40,58,36,58,32,58,26,46),['#f58a2c','#b85414','#ffc070'],9);for(const y of[42,48])p(rr(30,y,7,1.6,0),['#c8641c','#c8641c','#c8641c'],1,0);p(many(ov(24,20,8,14,-.55),ov(48,20,8,14,.55),ov(36,15,8,15)),['#5cb044','#2c6c2c','#a8e070'],7)}
 else if(name==='Prep'){p(rr(4,22,64,38,7),WOOD,7);p(rr(10,27,52,28,4),['#ecc48c','#c4925a','#fbe4b8'],6,0);p(poly(16,14,54,6,54,22,20,30),['#d4dee8','#8494a6','#ffffff'],4);p(rr(53,6,18,10,4),['#7a4428','#40200e','#b07850'],4);for(const[x,y]of[[22,42],[36,40],[50,43],[29,50],[44,50]])p(ov(x,y,6,4.6),['#f58a2c','#b85414','#ffc070'],4)}
 else if(name==='Serve'){p(ov(36,50,33,9),['#fbfaf6','#a8b4c4','#ffffff'],5);p(curve(8,46,8,16,36,14,64,16,64,46,36,52,8,46),['#c8d4e0','#7888a0','#ffffff'],17);p(ov(36,11,5,5),['#f2b632','#a86c14','#fff0a0'],4);p(curve(17,36,18,24,30,21,24,27,22,38,17,36),['#ffffff','#e8f0f8','#ffffff'],3,0)}
 else{/* Cook and Kitchen: a pot on the fire */p(many(ov(18,58,8,5),ov(36,59,9,5),ov(54,58,8,5)),['#ff9a2e','#e2452f','#ffe26a'],4);p(many(rr(0,28,14,9,4),rr(58,28,14,9,4)),STEEL,4);p(curve(9,26,10,50,18,55,36,58,54,55,62,50,63,26,36,34,9,26),name==='Kitchen'?RED:STEEL,14);p(ov(36,26,28,9),STEEL,4);p(ov(36,26,23,6.4),['#e8a040','#a8641c','#ffd890'],7,0);for(const[x,y,c]of[[26,25,LEAF],[40,27,RED],[48,24,LEAF]])p(ov(x,y,4,2.6),c,2);for(const x of[24,37,50])p(tube([x,16,x+3,11,x-2,6,x+2,1],1.5),CR,1,0)}})}
/* the sign that says where you are, when a stage starts or you switch */
let signKey='',signT=0;
function stationSign(now){const b=$('stn');if(!STN()||S.ph!=='p'||!S.P[meId]){b.hidden=true;if(!STN()||S.ph!=='p')signKey='';return}if(S.cs!==shown||now<until){b.hidden=true;return}const k=role+'.'+S.cs+'.'+S.md+S.gm;if(k!==signKey){signKey=k;signT=now+2600;const[n,w]=PO()[role],i=new Image;i.src=stationIcon(n.split(' ')[0]).toDataURL();i.alt='';b.style.borderColor=ZONE[role];const t=el('div');t.append(el('small','','Your station'),el('b','',n),el('span','',w));b.replaceChildren(i,t)}b.hidden=now>signT||!!G}
const postPic=[];const postImg=s=>{const e=new Image;postPic[s]??=(()=>{const[c,g]=mk(16,22);const keep=GM;GM=2;stationArt(g,['B','O','P'][s],0,6,0,null);GM=keep;return c.toDataURL()})();e.src=postPic[s];e.alt='';return e};
/* the three stations to choose from, with who is at each one */
const posts=mates=>PO().map(([n,what],i)=>{const b=document.createElement('button'),k=document.createElement('i'),s=document.createElement('span'),u=document.createElement('u'),w=mates.filter(q=>int(q.p.dp,0,2)===i).map(q=>nick(q.p.n));if(i===role)w.unshift('You are here');s.textContent=n;const on=S.ph==='p',pal=mates.filter(q=>int(q.p.dp,0,2)===i),sos=on&&pal.some(q=>q.p.hp),n0=on&&guideOn()?LOAD[i]:0,slow=sos||i!==role&&pal.length>0&&n0>=3&&!LOAD[role],asking=on&&i===role&&performance.now()<helpT;u.textContent=asking?'Asking for help…':slow?(pal.length?short(pal[0])+' needs help!':'Needs help!'):w.length?w.join(', ')+(i===role&&on&&mates.length&&!coarse()?' (H: help)':''):mates.length?'Nobody here!':what;if(!w.length&&mates.length||slow||asking)u.className='ask';if(slow)b.classList.add('sos');const fc=el('span','fc');const bub=k=>{const s=el('span','fb');s.style.backgroundImage='url('+faces[k]+')';return s};if(i===role)fc.append(bub(look));for(const q of pal.slice(0,2))fc.append(bub(int(q.p.k,0,11)));const bd=document.createElement('em');if(n0){bd.textContent=n0;bd.className='wait'+(n0>=3?' many':'');bd.title=n0+(n0>1?' jobs':' job')+' waiting'}s.append(u);b.classList.add('stb');b.append(k,...[Object.assign(new Image,{src:stationIcon(n.split(' ')[0]).toDataURL(),alt:''}),s,fc,bd]);b.style.setProperty('--z',ZONE[i]);b.style.borderLeft='8px solid '+ZONE[i];b.setAttribute('aria-label',n+', '+what);b.setAttribute('aria-pressed',i===role);b.onclick=()=>{if(i===role&&mates.length)askHelp();else choose(i);$('world').focus({preventScroll:true})};return b});
let tkey='',hudT=0,tipKey='',shown=-1,until=0,recKey='',pickKey='',callKey='',callT=0;const TIER=['Easy','Medium','Hard'];
const img=(k,c)=>{const e=new Image;e.src=icon(k);e.className=c||'';e.alt='';return e};
