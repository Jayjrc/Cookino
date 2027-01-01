/* ───────── what is in the pot ─────────
   Boiled food sits in clear water. Only soups, stews and sauces have a colour of their own */
const RWATER=['#cfe2ea','#94b4c4','#f8ffff'],BWATER=['#a86054','#6e342c','#d49888'],OXW=['#dcc8a0','#a48c60','#f6e8cc'],PKW=['#e6dcc8','#b4a688','#faf4e6'],NDW=['#efe6c6','#beae7c','#fffbe8'],EOW=['#ecd698','#b89c50','#fff8d8'];
const clearPot=o=>!!o&&/^(boiled|cooked|tender|eomuk|leche|sweet bean|mandu|suman)/.test(o.n),liquid=o=>!o?undefined:!clearPot(o)?o.c:o.n==='cooked rice'?RWATER:/bean/.test(o.n)?BWATER:/oxtail/.test(o.n)?OXW:/pork/.test(o.n)?PKW:/noodles/.test(o.n)?NDW:/eomuk/.test(o.n)?EOW:WATER;
const potGrains=(p,c,dot)=>{for(let i=0;i<64;i++){const a=i*2.4,r=Math.sqrt((i+.5)/64);dot(i%4?'#fffdf4':'#d8d0bc',46+Math.cos(a)*r*42,36+Math.sin(a)*r*28,6,3)}};
/* the food in the water of the big pot, going round with the spoon */
function potFood(g,cx,cy,T){const o=TH.out[outOf(G.item)],it=[...G.item],a0=G.a*.6;
 if(o.n==='cooked rice'){for(let i=0;i<170;i++){const a=i*2.4+a0*(1+(i%3)*.15),r=Math.sqrt((i+.5)/170);R(g,i%4?'#fffdf4':'#dcd4c0',cx+Math.cos(a)*r*66,cy+Math.sin(a)*r*47+Math.sin(T*3+i)*1.2,5,2)}return}
 if(o.n==='leche flan'){const y=cy+Math.sin(T*3)*1.5;stamp(g,hdTool('flanmold',110,64,p=>{p(ov(55,34,52,28),STEEL,7);p(ov(55,30,46,22),['#8494a6','#5a6474','#c4ccd8'],4,0);p(ov(55,31,42,19),['#ffd45a','#d89a24','#fff4b0'],12,0)}),cx-55,y-34);return}
 const w=rawPic(G.item,'O',0,.95);if(w){midStamp(g,w,cx+Math.cos(a0)*6,cy+Math.sin(T*3)*2);return}
 if(/noodles/.test(o.n)){for(let i=0;i<34;i++){const a=i*2.1+a0,r=8+(i*17)%44;for(const[o,c,h]of[[1,'#b8965a',3],[0,i%3?'#f8ecc4':'#e8d090',3]])for(let k=0;k<22;k++){const b=a+k*.055;R(g,c,cx+Math.cos(b)*(r+Math.sin(k*.5+i)*3),cy+Math.sin(b)*(r+Math.sin(k*.5+i)*3)*.72+o,4,h)}}return}
 const n=it.length>1?2:/dumpl|quail/.test(o.n)?3:/oxtail/.test(o.n)?3:4,L=[];for(let i=0;i<n*it.length;i++)L.push(it[i%it.length]);L.forEach((k,i)=>{const a=a0+i*6.283/L.length;midStamp(g,hdFood(k,.42,3),cx+Math.cos(a)*38,cy+Math.sin(a)*25+Math.sin(T*3+i*2)*1.5)})}
/* ───────── toppings that land on the food, never beside it or in the air ───────── */
let BLANK=false;const spotMemo={};
/* the dots of a dish that are food: what differs from the empty plate, or lies in the bowl */
const onFood=i=>spotMemo[TH.id+i]??=(()=>{const f=hdDish(i),D=f.getContext('2d').getImageData(0,0,152,120).data;BLANK=true;let B;try{B=hdDish(i).getContext('2d').getImageData(0,0,152,120).data}finally{BLANK=false}const M=new Uint8Array(152*120);for(let k=0;k<M.length;k++)M[k]=D[k*4+3]&&(Math.abs(D[k*4]-B[k*4])+Math.abs(D[k*4+1]-B[k*4+1])+Math.abs(D[k*4+2]-B[k*4+2])>24||B[k*4+3]<9)?1:0;return M})();
const bowlDish=i=>{const d=DISH[TH.menu.find(r=>PLATE+r.k===i)?.n];return Array.isArray(d)&&d[0]==='bowl'};
function foodSpots(i,n,gap,rim=4){const id=TH.id+i+n+'_'+gap+'_'+rim;return spotMemo[id]??=(()=>{const M=onFood(i),bowl=bowlDish(i),on=(x,y)=>x>=0&&y>=0&&x<152&&y<120&&(M[y*152+x]||bowl&&((x-76)/54)**2+((y-57)/16)**2<1),P=[];for(let y=0;y<120;y++)for(let x=0;x<152;x++)if(on(x,y)&&on(x-rim,y)&&on(x+rim,y)&&on(x,y+rim)&&on(x,y-(rim>>1)))P.push([x,y]);const o=[];if(!P.length)return[[76,60]];for(let g1=gap;o.length<n&&g1>1;g1*=.8)for(let k=0;k<900&&o.length<n;k++){const q=P[Math.floor(((k*.618034+g1*.37)%1)*P.length)];if(o.every(z=>Math.hypot(z[0]-q[0],(z[1]-q[1])*1.3)>=g1))o.push(q)}return o})()}
/* what each topping is made of. n small pieces scattered on the food, or a few set down at fixed places */
const oneRing=c=>hdTool('t1ring'+c[0],14,11,p=>{p(ov(7,5.5,6,4.4),c,3);p(ov(7,5.3,2.8,1.9),['#eefad0','#a8cc74','#ffffff'],1,0)}),
 oneOnion=c=>hdTool('t1on'+c[0],24,17,p=>{p(ov(12,8.5,11,7.5),c,3);p(ov(12,8.5,8.4,5.4),['#fff4fa','#e0b0cc','#ffffff'],2);p(ov(12,8.5,5,3),c,2);p(ov(12,8.5,3,1.6),['#fff4fa','#e0b0cc','#ffffff'],1,0)}),
 oneLeaf=(c,k)=>hdTool('t1leaf'+c[0]+k%2,26,20,p=>{p(tube(k%2?[3,17,12,11]:[23,17,14,11],1.4),['#cfe89a','#7aa850','#f0ffc8'],1);p(curve(...(k%2?[8,14,10,3,18,2,25,3,22,12,15,15,8,14]:[18,14,16,3,8,2,1,3,4,12,11,15,18,14])),c,6)}),
 oneStrip=(c,k)=>hdTool('t1strip'+c[0]+k%3,30,12,p=>p(tube([[3,9,15,4,27,6],[3,4,15,8,27,4],[3,6,15,3,27,9]][k%3],1.8),c,2)),
 oneDice=c=>hdTool('t1dice'+c[0],11,10,p=>p(rr(1,1,9,8,2.4),c,4)),
 oneCherry=c=>hdTool('t1ch'+c[0],18,24,p=>{p(tube([9,12,12,2],1),LEAF,1);p(ov(8.5,16,7,6.6),c,7)}),
 oneMound=c=>hdTool('t1mound'+c[0],34,26,p=>{p(curve(2,22,5,11,13,4,18,3,25,7,31,16,31,22,17,25,2,22),c,10);for(const x of[9,15,22])p(tube([x,20,x+4,10],.9),['#dfe4dc','#b4bcb4','#ffffff'],1,0)}),
 oneCitrus=()=>hdTool('t1cit',28,24,p=>{p(ov(14,12,12.5,10.5),['#5a9a34','#2f6420','#a8dc6a'],3);p(ov(14,11.4,10,8),['#fffbe0','#d8d08a','#ffffff'],2);for(let i=0;i<6;i++){const a=i*1.047;p(ov(14+Math.cos(a)*5.2,11.4+Math.sin(a)*4,2.6,2.1),['#f4dc4a','#c4a020','#fffbb0'],2,0)}}),
 oneWasabi=c=>hdTool('t1was',24,18,p=>{p(curve(2,15,5,8,10,4,14,2,18,6,22,13,20,16,11,17,2,15),c,7);p(tube([8,12,13,8,17,12],.9),[c[1],c[1],c[0]],1,0)}),
 oneGinger=()=>hdTool('t1gin',34,24,p=>{for(const[x,y,a]of[[10,15,-.5],[17,12,0],[24,15,.5],[17,17,.1]])p(ov(x,y,9,5.5,a),['#f8b4b0','#c4706c','#ffe4e0'],4)});
const TOPS={ring:[8,13,oneRing],onion:[4,19,oneOnion],leaf:[4,20,oneLeaf],strip:[8,9,oneStrip],mound:[0,0,oneMound,[[76,50]]],cherry:[0,0,oneCherry,[[70,48],[84,51]]],flan:[0,0,c=>toppingArt('flan',c),[[76,30]]]};
/* where the pieces go that belong beside the food. Dish by dish, by their middles */
const BESIDE={'Salmon sushi':[[oneWasabi,122,83],[oneGinger,121,62]],'Chicken inasal and rice':[[oneCitrus,66,97],[oneCitrus,92,99]],'Pancit bihon':[[oneCitrus,110,92],[oneCitrus,38,90]],'Katsu curry':[[oneDice,72,84],[oneDice,80,87],[oneDice,75,78],[oneDice,83,81],[oneDice,67,79],[oneDice,78,73]]};
function drawTopping(g,item,look,q,u,hop){const nm=TH.menu.find(r=>PLATE+r.k===item)?.n,B=BESIDE[nm],T=TOPS[look]||TOPS.ring,L=B?B.map(([f,x,y])=>[f(q),x,y]):(T[3]||foodSpots(item,T[0],T[1],5)).map(([x,y],i)=>[T[2](q,i),x,y]),n=Math.round(L.length*clamp(u,0,1));L.slice(0,n).map((v,i)=>[...v,i]).sort((a,b)=>a[2]-b[2]).forEach(([c,x,y,i])=>stamp(g,c,84+x-c.width/2,50+y-c.height/2-(i>=n-Math.ceil(L.length/Math.max(1,G.n))?hop:0)))}
function drawGather(g,q){
 const L=G.L,T=G.T,now=performance.now(),O='#2e1422',k=G.item,j=G.hit>0?1:0,u=G.t==='beat'?G.i/G.n:0,food=(x,y,z)=>{const c=hdFood(k,z);stamp(g,c,x-c.width/2,y-c.height/2)};
 const ef=()=>{for(const[kk,x]of[['e',30],['f',290]]){const on=G.key===kk,b=on?Math.round(Math.abs(Math.sin(now/130))*5):0;if(on){g.globalAlpha=.4;disc(g,x,88-b,27,'#fff3a0');g.globalAlpha=1}keycap(g,kk,x,88-b,on)}meter(g,60,160,200,u)};
 const sky=(a,b)=>{R(g,a,0,0,320,176);R(g,b,0,0,320,24);for(const[x,y]of[[50,14],[220,26]]){disc(g,x,y,14,'#ffffff',.45);disc(g,x+14,y+3,10,'#ffffff',.5)}};
 if(G.gk==='crop'&&TH.ing[k]?.n==='rice'){riceField(g,u,j,now);ef();return}
 if(G.gk==='crop'){sky('#9fdcf2','#c8ecfa');R(g,'#6fb53a',60,96,200,10);R(g,'#4f9e3c',60,104,200,2);
  const up=Math.round(Math.min(1,u)*62)+(j?5:0),x=160+(j?(G.key==='e'?3:-3):0),top=108-up;
  R(g,O,x-3,top-38,6,40);R(g,'#4f9e3c',x-2,top-38,4,40);for(const[a,b,r]of[[-16,-34,11],[16,-38,11],[0,-48,10]]){disc(g,x+a,top+b,r+1,O,.55);disc(g,x+a,top+b,r,'#5aa83c',.5);R(g,'#a8dc6a',x+a-4,top+b-3,6,2)}
  food(x,top+30,1.15);R(g,O,60,106,200,2);R(g,'#7a4a26',60,108,200,52);for(let i=0;i<3;i++)R(g,'#935d33',60,114+i*16,200,5);
  if(j)for(let i=0;i<10;i++)R(g,'#5a3418',x-30+(i*13)%60,100-(i*7)%16,3,3);ef();return}
 if(G.gk==='tree'){sky('#9fdcf2','#c8ecfa');R(g,'#6fb53a',0,132,320,44);R(g,'#4f9e3c',0,132,320,2);const sw=j?(G.key==='e'?-6:6):Math.round(Math.sin(now/600)*1.5),fell=Math.floor(Math.min(1,u)*3.99);
  R(g,O,150,60,20,76);R(g,'#8a5a34',152,60,16,76);R(g,'#a8743c',153,62,4,72);leafy(R,g,160+sw,52,40,['#1c4030','#34703c','#569c48','#96cc62']);leafy(R,g,128+sw,66,22,['#1c4030','#34703c','#569c48','#96cc62']);leafy(R,g,192+sw,66,22,['#1c4030','#34703c','#569c48','#96cc62']);
  [[130,74],[160,40],[190,72]].forEach(([a,b],i)=>{if(i>=fell)food(a+sw,b+10,.42)});R(g,O,214,128,64,30);R(g,'#b8862a',216,130,60,26);for(let x=218;x<274;x+=6)R(g,'#8a5a1a',x,130,2,26);for(let i=0;i<fell;i++)food(230+i*16,124,.38);
  if(j)for(let i=0;i<8;i++)R(g,'#3f8a2c',130+(i*23)%70,90+(i*11)%40,4,3);ef();return}
 if(G.gk==='fish')return drawFish(g);
 /* the hen lays, the egg rolls down, and you press as it lands in the basket */
 R(g,'#a8663e',0,0,320,176);for(let y=0;y<176;y+=22){R(g,'#8a4e32',0,y,320,2)}R(g,'#e8c060',0,132,320,44);for(let i=0;i<40;i++)R(g,'#c8962a',(i*37)%320,136+(i*13)%36,8,1);
 const w=L.win*1.1,x=20,W=280;R(g,O,x-4,8,W+8,34);R(g,'#fff3cf',x-1,11,W+2,28);R(g,'#f3dfae',x,12,W,26);R(g,'#f0a030',x+W*(.7-w),12,W*w*2,26);R(g,'#ffe23a',x+W*(.7-w*.4),12,W*w*.8,26);const m=x+W*G.v;R(g,O,m-5,4,11,42);R(g,'#ffffff',m-3,6,7,38);R(g,'#e2452f',m-1,8,3,34);
 const hx=clamp(20+G.v*280,40,280);disc(g,hx,96,24,O,.8);disc(g,hx,95,22,'#fffaf0',.78);disc(g,hx+20,80,9,O);disc(g,hx+20,80,7,'#fffaf0');R(g,'#e2452f',hx+16,68,8,5);R(g,O,hx+22,78,2,2);R(g,'#f0a030',hx+27,81,5,3);R(g,'#e8e0d0',hx-16,98,14,4);
 if(G.jump>0)food(hx,100+(1-G.jump/.35)*30,.4);R(g,O,180,128,72,34);R(g,'#b8862a',182,130,68,30);for(let a=184;a<248;a+=6)R(g,'#8a5a1a',a,130,2,30);for(let i=0;i<G.i;i++)food(200+i*16,126,.38);if(G.n>1)ticks(g,G.n,G.i)}
/* the picture of the job in hand. q: the colours of the food */
/* the biggest size at which this food still fits on the board */
const cutZ={};function bigCut(k){const id=TH.id+k;if(!cutZ[id]){let z=2.9;for(;z>1.9;z=Math.round((z-.2)*10)/10){const c=hdFood(k,z,1),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let l=1e3,r=0,u=1e3,b=0;for(let y=0;y<c.height;y+=2)for(let x=0;x<c.width;x+=2)if(d[(y*c.width+x)*4+3]>200){l=Math.min(l,x);r=Math.max(r,x);u=Math.min(u,y);b=Math.max(b,y)}if(b-u<=96&&r-l<=216)break}cutZ[id]=Math.max(1.9,z)}return hdFood(k,cutZ[id],1)}
function drawJob(g,q){if(G.t!=='farm'&&gc.width!==320){gc.width=320;gc.height=176}if(G.over&&lastServe())return dishDone(g);if(G.t==='farm')return farmDraw(g);drawJob1(g,q);jobFx(g)}
function drawJob1(g,q){
 const L=G.L,O='#2e1422',T=G.T,now=performance.now();g.imageSmoothingEnabled=false;if(G.gk&&G.gk!=='milk')return drawGather(g,q);table3(g);if(MG[G.t])return mgDraw(g,q);
 const inP=/^(flip|stir)$/.test(G.t)?G.t==='stir'?3:2:0,food=(k,x,y,z)=>{const c=hdFood(k,z,inP);midStamp(g,c,x,y);return c},foods=(x,y,z,gap,hop=()=>0)=>G.t==='flip'&&G.kind==='pan'&&rawPic(G.item,'N',(G.i+G.v)/(G.n+.4),1.25)?midStamp(g,rawPic(G.item,'N',(G.i+G.v)/(G.n+.4),1.25),x,y-hop(0)):G.t==='flip'&&G.item.length>2?[...G.item].forEach((k,i)=>food(k,x+[-36,32,-6,36][i%4],y-4+[-14,-12,17,18][i%4]-hop(i),.74)):G.t==='flip'&&G.item.length>1?[...G.item].forEach((k,i)=>food(k,x+(i?34:-34),y-hop(i),.9)):[...G.item].forEach((k,i,a)=>food(k,x+(i-(a.length-1)/2)*gap,y-hop(i),z)),shadow=(x,y,a,b)=>{g.globalAlpha=.28;disc(g,x,y,a,'#1a0a14',b/a);g.globalAlpha=1};
 if(G.t==='chop'){
  shadow(160,150,150,14);stamp(g,hdTool('board',300,130,p=>{p(rr(2,10,296,116,14),WOOD,10);p(rr(10,14,280,96,9),['#ecc48c','#c4925a','#fbe4b8'],8,0)}),10,38);for(let i=0;i<14;i++)R(g,'#d8a86c',34+(i*61)%240,62+(i*29)%76,20+(i%4)*8,1);
  const c=bigCut(G.item),n=G.n+1,x0=160-c.width/2,y0=100-c.height/2,w=c.width,sp=5;shadow(160,148,86,8);
  for(let i=0;i<n;i++){const a=Math.round(i*w/n),b=Math.round((i+1)*w/n),off=(Math.min(i,G.i)-G.i/2)*sp;g.drawImage(c,a,0,b-a,c.height,x0+a+off,y0,b-a,c.height)}
  if(!G.over){const t=x0+(G.i+1)/n*w+G.i/2*sp,z=L.win*w;g.globalAlpha=.3;R(g,'#8aff5a',t-z,28,z*2,128);g.globalAlpha=1;R(g,'#8ae054',t-z,28,2,128);R(g,'#8ae054',t+z-2,28,2,128);for(let i=0;i<16;i++)R(g,'#ffffff',t-1,30+i*8,3,5)}
  const kx=x0+G.x*w+G.i/2*sp,down=G.lock>0&&G.i&&G.slip<=0;stamp(g,hdTool('knife',30,150,p=>{p(rr(8,2,14,52,6),['#7a4428','#40200e','#b07850'],6);p(curve(7,54,23,54,24,54,24,100,24,132,15,146,6,128,6,54),STEEL,7)}),kx-15,down?14:-32);
  if(G.slip>0)R(g,'#ff5a40',kx-2,20,5,130);ticks(g,G.n,G.i)}
 if(G.t==='beat'){const u=G.i/G.n,s=G.key==='f'?-1:1,j=G.hit>0?1:0;
  if(G.skin==='shake')drawFinish(g,q,T,shadow);else if(G.skin==='fire'){stamp(g,bigPan(),50,56);const h=1-u;for(const[c,k,w]of[['#d8341f',1,1],['#ff8a2a',.74,.8],['#ffe05a',.42,.55]])for(let i=0;i<13;i++){const x=132+(i-6)*11*w,f=h*k*(66+20*Math.sin(T*11+i*1.9)+(i%3)*10);for(let y=0;y<f;y+=2)R(g,c,x-(1-y/f)*9,126-y,(1-y/f)*18,2)}if(j)for(let i=0;i<26;i++)R(g,i%3?'#ffffff':'#bfe8ff',(s>0?60:150)+(i*13)%70,30+(i*23)%80,5,4);if(u>.4)steam(g,132,70,5,T)}
  else if(G.skin==='crank'){const h=Math.round(46*(1-u*.7));R(g,O,108,8,104,20);R(g,'#5f9ad0',110,10,100,16);R(g,'#a4d0f4',110,10,100,4);for(const x of[108,204])R(g,O,x,26,8,132);R(g,O,122,28,76,h+4);R(g,'#c4ecfa',124,30,72,h);R(g,'#ffffff',128,32,10,h-4);R(g,'#8fd0ec',184,30,12,h);R(g,O,104,80,112,9);R(g,'#c8d4e0',106,82,108,5);const a=now/80*j+(s>0?0:3.1);R(g,O,214,16,26,6);disc(g,240+Math.cos(a)*4,19+Math.sin(a)*10,8,O);disc(g,240+Math.cos(a)*4,19+Math.sin(a)*10,6,'#e2452f');const m=Math.round(40*u);disc(g,160,146,52,O,.24);disc(g,160,145,50,'#fffaf0',.22);for(let i=0;i<m;i++){const w=38-i*.8;R(g,i%5<3?'#eefaff':'#bfe6f6',160-w,144-i,w*2,1)}for(let i=0;i<(j?16:5);i++)R(g,'#ffffff',130+(i*17)%62,90+(i*29+T*90)%44,3,3)}
  else if(G.skin==='knead'){shadow(160,140,86,12);disc(g,160,136,104,'#f6dca4',.22);disc(g,154,133,84,'#fff0c8',.18);for(let i=0;i<40;i++)R(g,'#fff8e4',62+(i*47)%196,112+(i*19)%42,4+i%4,2);const w=j?1.18:1,c=hdFood(G.item,1.7),W=c.width*w,H=c.height*(j?.82:1);g.drawImage(c,160-W/2+s*3,142-H,W,H);mitt(g,84+(s<0?0:10),(s<0&&j?66:34)-(s<0?0:8),'y');mitt(g,180-(s>0?0:10),(s>0&&j?66:34)-(s>0?0:8),'y',1)}
  else if(G.skin==='squeeze'){const f=TH.drink.fruit,c=hdMade(TH.id+'fruit',80,72,g=>part(g,ov(40,36,34,30),[f[1],f[2],f[3]],30)),a=j?10:0;for(const d of[-1,1])g.drawImage(c,160+d*(46-a)-40+a/2,24,80-a,72+a/2);if(j)for(let i=0;i<9;i++)R(g,i%2?q[2]:q[0],146+i*3,64+(i*17)%30,4,8);R(g,O,112,100,96,62);R(g,'#dff2f8',115,100,90,59);const h=Math.round(54*u);R(g,q[0],115,159-h,90,h);if(h>3)R(g,q[2],115,159-h,90,4);R(g,'#ffffff',120,104,5,48)}
  else if(G.skin==='sift'){const y=26+j*5;R(g,O,88,y,144,38);R(g,'#c8d4e0',91,y+3,138,32);R(g,'#f4faff',91,y+3,138,5);R(g,q[0],100,y+3,Math.round(120*(1-u)),14);for(let i=0;i<34;i++)R(g,q[i%2],100+(i*41)%120,68+(i*23+T*110)%58,2,3);R(g,O,84,130,152,28);R(g,'#5a5464',87,132,146,24);R(g,q[0],96+50*(1-u),126,128*u+4,10)}
  else{const rub=G.skin==='rub';shadow(160,132,100,20);stamp(g,hdTool('bowl',220,136,p=>{p(ov(110,68,104,64),['#fffaf0','#b8c0d0','#ffffff'],10);p(ov(110,68,88,52),['#d8dee8','#a0a8bc','#f4f8fc'],12,0)}),50,28);
   disc(g,160,96,84,q[1],.57);disc(g,160,95,82,q[0],.56);for(let i=0;i<Math.round(16+u*70);i++){const a=i*2.4+T*(j?3:.8),r=10+(i*13)%66;R(g,i%3?q[2]:'#ffffffb0',160+Math.cos(a)*r,95+Math.sin(a)*r*.55,5,2)}
   if(rub){food(G.item,160+s*4,92,1.35);for(let i=0;i<u*46;i++)R(g,i%2?'#8a4b26':'#e8a83a',114+(i*37)%92,64+(i*19)%56,3,3);mitt(g,132+s*34,34+j*18,'y',s>0)}
   else stamp(g,hdTool('whisk',44,130,p=>{for(const a of[-14,-7,0,7,14])p(c=>{for(let i=0;i<=30;i++){const t=i/30,x=22+a*Math.sin(t*3.14)*1.25,y=62+t*58;c.moveTo(x+1.4,y);c.arc(x,y,1.4,0,7)}},STEEL,2);p(rr(15,2,14,64,6),WOOD,6)}),138+s*30,-8+j*6)}
  rubSign(g,160,28,G.key);meter(g,60,160,200,u)}
 if(G.t==='grip'){const w=G.hold?0:Math.sin(now/60)*5;shadow(160,150,110,14);stamp(g,bigPot(),50+w,14);disc(g,160+w,90,76,q[1],.73);disc(g,160+w,89,74,q[0],.72);mitt(g,22+w+(G.hold?12:0),66,'y');mitt(g,242+w-(G.hold?12:0),66,'y',1);meter(g,60,160,200,1,G.hold?'#6db23c':'#e2452f')}
 if(G.t==='stir'){if(G.skin==='pot'){const k=Math.round(clamp((G.a+Math.PI/2)/(Math.PI*2*Math.max(1,G.n)),0,1)*5)/5;q=[0,1,2].map(i=>mixC(['#cfe2ea','#94b4c4','#f8ffff'][i],q[i],.12+.88*k))}const cx=160,cy=88;shadow(160,156,100,12);stamp(g,bigPot(),50,12);disc(g,cx,cy,78,q[1],.73);disc(g,cx,cy-1,75,q[0],.72);for(let i=0;i<34;i++){const a=i*2.4+G.a*.8,r=12+(i*17)%58;R(g,i%3?q[2]:q[1],cx+Math.cos(a)*r,cy+Math.sin(a)*r*.72,7,2)}
  for(let i=0;i<9;i++){const a=(T*1.4+i*.31)%1;disc(g,cx-54+(i*37)%108,cy-24+(i*23)%48,1+a*4,q[2])}
  if(G.kind==='pot'&&clearPot(TH.out[outOf(G.item)]))potFood(g,cx,cy,T);else [...(G.item==='~'?'':G.item)].forEach((k,i,a)=>{const w=G.a*.9+i*6.283/a.length+1;food(k,cx+Math.cos(w)*36,cy+Math.sin(w)*22,.7)});
  const sx=cx+Math.cos(G.a)*46,sy=cy+Math.sin(G.a)*32;stamp(g,hdTool('spoon',110,110,p=>{p(tube([18,92,104,6],5),WOOD,6);p(ov(18,92,16,12,-.7),WOOD,9)}),sx-18,sy-92);steam(g,160,46,5,T);
  if(!G.over){const d=nextDir(),P=[[160,24],[256,88],[160,150],[64,88]][d],b=Math.round(Math.abs(Math.sin(now/140))*4);g.globalAlpha=.45;disc(g,P[0],P[1],25,'#fff3a0');g.globalAlpha=1;keycap(g,'',P[0],P[1]-b,1);g.fillStyle='#3a1c0b';for(let i=0;i<9;i++){const w=1+i*2,o=i-5;d===0?g.fillRect(P[0]-i,P[1]-4-b+o,w,1):d===2?g.fillRect(P[0]-i,P[1]-4-b-o,w,1):d===1?g.fillRect(P[0]-o,P[1]-4-b-i,1,w):g.fillRect(P[0]+o,P[1]-4-b-i,1,w)}}
  R(g,O,8,14,24,148);R(g,'#fff3cf',10,16,20,144);R(g,'#5a3a30',12,18,16,140);const h=Math.round(140*clamp(G.turn/(G.n*Math.PI*2),0,1));R(g,'#6db23c',12,158-h,16,h);R(g,'#a8e07a',13,158-h,4,h)}
 if(G.t==='flip'){const w=L.win*1.1,up=G.jump>0?Math.sin(G.jump/.35*Math.PI)*46:0;shadow(150,152,110,12);stamp(g,bigPan(),62,52);if(!up)for(let i=0;i<14;i++){const a=(T*3+i*.37)%1;R(g,'#ffe08a',92+(i*31)%106,88+(i*17)%44-a*8,3,3)}
  foods(144,108-up,G.item.length>2?.8:1.3,G.item.length>2?40:58);if(!up&&G.v>.25){g.globalAlpha=clamp((G.v-.25)*.45,0,.4);disc(g,144,112,60,G.v>.85?'#1a0a08':'#c8701a',.6);g.globalAlpha=1}if(!up)steam(g,146,66,4,T);
  const x=20,W=280;R(g,O,x-4,8,W+8,34);R(g,'#fff3cf',x-1,11,W+2,28);R(g,'#f3dfae',x,12,W,26);R(g,'#f0a030',x+W*(.7-w),12,W*w*2,26);R(g,'#ffe23a',x+W*(.7-w*.4),12,W*w*.8,26);R(g,'#3a1c14',x+W*.9,12,W*.1,26);for(let i=0;i<4;i++)R(g,'#ff7a3a',x+W*.92+i*6,28-i%2*5,3,6);const m=x+W*G.v;R(g,O,m-5,4,11,42);R(g,'#ffffff',m-3,6,7,38);R(g,'#e2452f',m-1,8,3,34);if(G.n>1)ticks(g,G.n,G.i)}
 if(G.t==='pour'){const cup=G.skin==='cup',C=q[0],y1=150-132*G.aim,b=132*L2(),h=Math.round(132*G.v);
  if(cup&&TH.drink.cup!=='glass'){shadow(140,158,60,8);hotCup(g,q)}else if(cup){shadow(140,158,60,8);iceCup(g,q)}
  else drawFinish(g,q,T,shadow);
  if(cup)ckJug(g,q);
  R(g,O,266,10,44,150);R(g,'#fff3cf',269,13,38,144);R(g,'#5a3a30',272,16,32,136);R(g,'#8ae054',272,y1-b,32,b*2);R(g,C,272,152-h,14,h);R(g,q[2],272,152-h,4,h);R(g,O,254,y1-2,60,5);R(g,'#ffffff',256,y1-1,56,2);R(g,'#ffffff',264,150-h,48,4)}
 if(G.t==='notes'){const j=G.hit>0?14:0,done=G.notes.filter(o=>o.r>0).length;
  if(G.skin==='pan'){shadow(150,160,110,10);stamp(g,bigPan(),62,58);foods(144,116-j,G.item.length>2?.75:.95,G.item.length>2?38:54,i=>j&&i%2?8:0);if(!j)for(let i=0;i<10;i++)R(g,'#ffe08a',92+(i*31)%106,90+(i*17)%40,3,3);steam(g,146,74,4,T)}
  else if(G.skin==='drop'){shadow(160,164,60,8);R(g,O,112,72,96,92);R(g,'#e4f4fa',116,72,88,88);R(g,q[0],116,92,88,68);R(g,q[2],116,92,88,4);for(let i=0;i<done*5;i++){disc(g,126+(i*29)%70,150-(i*11)%38,4,i%2?'#3a1c14':'#fffaf0');R(g,'#ffffff90',124+(i*29)%70,147-(i*11)%38,2,2)}if(j)disc(g,160,70,6,'#3a1c14')}
  else if(G.skin==='top')drawFinish(g,q,T,shadow);
  else{shadow(160,156,90,10);stamp(g,hdDish(G.item),84,50);for(let i=0;i<done*3;i++){const x=122+(i*37)%76,y=96+(i*17)%30;disc(g,x,y,4,i%3?'#5aa83c':'#e2452f');R(g,'#ffffff90',x-2,y-2,2,2)}if(j)disc(g,160,72,6,'#5aa83c')}
  sideLane(g);for(const o of G.notes){const x=64+(o.at-T)*140;if(o.r>0||x>345||x<-24)continue;g.globalAlpha=o.r<0?.35:1;keycap(g,o.k,x,33,!o.r);g.globalAlpha=1}}
 if(G.t==='duo'){const beat=G.pal?[...G.pal].findLastIndex(c=>c>'0'&&c<='9'):-1,j=G.hit>0?1:0,k=beat>=0&&T-duoAt(beat)<.3?1:0,lift=G.both?(j&&k?22:j||k?6:0):0;
  if(G.both){shadow(160,164,90,8);g.save();g.beginPath();g.rect(0,58,320,118);g.clip();stamp(g,bigPot(),50,46-lift);disc(g,160,122-lift,76,q[1],.73);disc(g,160,121-lift,74,q[0],.72);for(let i=0;i<12;i++)R(g,q[2],104+(i*37)%108,92+(i*19)%50-lift,7,2);g.restore();steam(g,160,84,5,T)}
  else{shadow(150,164,100,8);stamp(g,bigPan(),52,62);foods(134+(j?-26:k?26:0),118-(j||k)*24,G.item.length>2?.7:.95,G.item.length>2?36:52)}
  mitt(g,6+j*10,94-lift-j*8,'y');mitt(g,258-k*10,94-lift-k*8,'b',1);sideLane(g);
  for(let i=0;i<G.n;i++){const me1=duoMine(i),x=64+(duoAt(i)-T)*124,h=me1?G.own[i]:G.pal[i]>'0'?G.pal[i]:0;if(x>345||x<-24||h&&h!=='x')continue;g.globalAlpha=h==='x'?.35:1;keycap(g,me1?'f':'',x,33,!h,me1?'':'b');if(!me1){disc(g,x,25,5,'#23508a');R(g,'#23508a',x-7,32,15,7)}g.globalAlpha=1}
  ticks(g,G.n,0,162,i=>{const m=G.own[i],o=G.pal[i];return G.both?m==='x'||o==='x'?-1:m&&o>'0'?1:0:duoMine(i)?m==='x'?-1:m?1:0:o==='x'?-1:o>'0'?1:0})}
 if(G.fr){g.globalAlpha=.6;R(g,'#241018',0,0,320,176);g.globalAlpha=1;const b=Math.round(Math.abs(Math.sin(now/200))*6);twoIcon(g,160,82-b,3)}}
/* two people side by side: this job needs two chefs */
const PEOPLE=['....ooooo......ooooo....','...oyYYyyo....obBBbbo...','...oYYyyyo....oBBbbbo...','...oYyyyyo....oBbbbbo...','...oyyyyyo....obbbbbo...','....oyyyo......obbbo....','..oooyyyooo..ooobbbooo..','.oyYYYyyyyyoobBBBbbbbbo.','.oYYyyyyyyyoBBbbbbbbbbo.','.oYyyyyyyyyoBbbbbbbbbbo.','.oYyyyyyyyyoBbbbbbbbbbo.','.oyyyyyyyyyobbbbbbbbbbo.','.oooooooooooooooooooooo.'];
function twoIcon(g,x,y,z=1){x=Math.round(x);y=Math.round(y);const C={o:'#2e1422',y:'#f2a81c',Y:'#ffe07a',b:'#3b92e0',B:'#a4d8ff'};R(g,C.o,x-14*z,y-9*z,28*z,18*z);R(g,'#fff8e4',x-13*z,y-8*z,26*z,16*z);PEOPLE.forEach((r,j)=>[...r].forEach((k,i)=>{if(k!=='.')R(g,C[k],x+(i-12)*z,y+(j-6)*z,z,z)}))}
let G=null;const gc=$('gcv'),gg=gc.getContext('2d');gc.width=320;gc.height=176;
/* ───────── seven hands-on jobs taken from how the dishes are really made ─────────
   roll: gimbap, lumpia and turon. Hold to press the roll tight, let go before it tears.
   fold: gyoza pleats and daifuku. Press the arrow each fold needs.
   turn: takoyaki and kwek-kwek. Move the pick to a golden ball and turn it. Two turns each.
   tilt: caramel in the mold and batter in the pan. Tip the pan until everything is covered.
   pound: mochi in the mortar. Swing the mallet, but never while the helper's hand is in.
   skewer: eomuk and dango. Push the stick through each piece as it comes level.
   stack: halo-halo, mango float and other layered sweets. Drop each layer straight on the last. */
const MG={roll:1,fold:1,turn:1,tilt:1,pound:1,skewer:1,stack:1,wrap:1,sushi:1,farm:1,cook:1},ARR=['↑','→','↓','←'];
const MGSAY={roll:['Hold E to press it tight. Let go before it tears!','Hold to press it tight. Let go before it tears!'],fold:['Drag the way each fold goes, or press the arrow','Swipe the way each fold goes'],turn:['Click the golden balls, or use the arrows and E','Tap a ball when it turns golden'],
 tilt:['Drag or use the arrow keys to tilt the pan','Swipe to tilt the pan until it is all covered'],pound:['Press E to pound, but never while the hand is in!','Tap to pound, but never while the hand is in!'],skewer:['Press E when the piece is level with the stick','Tap when the piece is level with the stick'],stack:['Press E to drop each layer right on top','Tap to drop each layer right on top'],wrap:['Press E to drop the filling in the middle','Tap to drop the filling in the middle'],sushi:['Press the rice together: press E, again and again','Tap to press the rice together']};
const mgStart=()=>{const L=G.L,k=.62+L.spd*.62;G.m={k,hits:0,sum:0,bad:0,say:0,fl:0};const m=G.m;
 if(G.t==='farm')return farmStart();if(G.t==='cook')return;if(G.t==='wrap'||G.t==='sushi')return wrapStart();if(G.t==='roll')Object.assign(m,{v:0,tn:0,good:0,all:0});
 if(G.t==='fold'){m.q=Array.from({length:G.n},()=>0);for(let i=0;i<G.n;i++)do m.q[i]=Math.floor(Math.random()*4);while(i&&m.q[i]===m.q[i-1]);m.par=1.15/k}
 if(G.t==='turn')Object.assign(m,{c:0,b:Array.from({length:G.n},(_,i)=>({h:-.08*i-Math.random()*.25,r:.23+Math.random()*.1,n:0,a:0}))});
 if(G.t==='tilt')Object.assign(m,{x:0,y:0,vx:0,vy:0,dx:0,dy:0,g:new Uint8Array(13*9),tot:0,got:0});if(G.t==='tilt'){for(let j=0;j<9;j++)for(let i=0;i<13;i++)if(mgIn(i,j))m.tot++;mgWet()}
 if(G.t==='pound')Object.assign(m,{in:0,t:1.1,sw:9,near:0,free:0});
 if(G.t==='skewer')Object.assign(m,{ph:Math.random()*6,th:0,at:0});
 if(G.t==='stack')Object.assign(m,{ph:0,off:[],drop:-1,x0:0,miss:0})};
const mgIn=(i,j)=>Math.hypot((i-6)/6.4,(j-4)/4.4)<=1;
function mgWet(){const m=G.m;for(let j=0;j<9;j++)for(let i=0;i<13;i++)if(!m.g[j*13+i]&&mgIn(i,j)&&Math.hypot((i-6)/6-m.x,((j-4)/4-m.y)*.8)<.37){m.g[j*13+i]=1;m.got++}}
const mgBad=(s,t)=>{G.m.bad++;G.slip=.35;beep([140]);if(s){G.m.say=1;$('gh').textContent=s}},mgOk=(f=620)=>{G.hit=.16;beep([f],.03);if(G.m.say){G.m.say=0;$('gh').textContent=KT(how())}};
function mgStep(dt){const m=G.m,L=G.L,k=m.k;m.fl-=dt;if(m.farm)return farmStep(dt);if(m.cook)return ckStep(dt);if(m.steps||m.done)return wrapStep(dt);
 if(G.t==='roll'){m.tn=Math.max(0,m.tn+(G.hold&&G.slip<=0?.95:-1.05)*k*dt);const ok=m.tn>.42&&m.tn<.82;m.all+=dt;if(ok)m.good+=dt;m.v+=dt*(ok?.36:.09)*(G.slip>0?0:1)*(.8+k*.25);if(m.tn>=1){m.tn=.25;m.v=Math.max(0,m.v-.12);mgBad('It tore a little! Ease off sooner')}if(G.n>1&&Math.floor(m.v*6)>m.hits){m.hits++;beep([360+m.hits*50],.02)}if(m.v>=1)endGame(1.12-(1-m.good/m.all)*.7-m.bad*.12)}
 if(G.t==='fold'&&G.T>G.n*m.par*3.2)endGame(.3);
 if(G.t==='turn'){for(const b of m.b){b.a-=dt;if(b.n<2&&b.a<=0)b.h+=dt*b.r*(.75+k*.45)}if(G.T>26)endGame(.4)}
 if(G.t==='tilt'){const a=3.4*(.7+k*.35);m.vx+=m.dx*a*dt;m.vy+=m.dy*a*dt;const f=Math.exp(-1.5*dt);m.vx*=f;m.vy*=f;m.x+=m.vx*dt;m.y+=m.vy*dt;const d=Math.hypot(m.x,m.y);if(d>.8){const nx=m.x/d,ny=m.y/d,v=m.vx*nx+m.vy*ny;m.x=nx*.8;m.y=ny*.8;if(v>0){m.vx-=v*1.35*nx;m.vy-=v*1.35*ny}}const b4=m.got;mgWet();if(m.got>b4&&(m.fl<=0)){m.fl=.12;beep([260+m.got*3],.012)}if(m.got>=m.tot*.96)endGame(1.2-G.T/(9/(.7+k*.35))*.42);else if(G.T>20)endGame(m.got/m.tot*.6)}
 if(G.t==='pound'){m.t-=dt;m.sw+=dt;if(m.t<=0){m.in=1-m.in;m.t=m.in?.42+Math.random()*.35/k:.75/k+Math.random()*.75/k}m.near=clamp(m.near+(m.in?dt*9:-dt*9),0,1);if(!m.in&&m.t<.22)m.near=Math.max(m.near,.25);if(G.T>22)endGame(.35)}
 if(G.t==='skewer'){m.ph+=dt*(1.7+m.hits*.3)*k*1.25;if(m.th>0)m.th-=dt;if(G.T>24)endGame(.3)}
 if(G.t==='stack'){m.ph+=dt*(1.5+m.off.length*.28)*k*1.2;if(m.drop>=0){m.drop+=dt*3.4;if(m.drop>=1){m.drop=-1;const last=m.off.length?m.off[m.off.length-1]:0,d=m.x0-last;if(Math.abs(d)>.62){m.miss++;mgBad('Missed! Try that layer again')}else{m.off.push(last+d*.8);m.sum+=clamp(1.15-Math.abs(d)*1.7,.2,1);mgOk(420+m.off.length*90);sfx('ingredient_pop',.4);if(m.off.length>=G.n)endGame(m.sum/G.n-m.miss*.1)}}}if(G.T>28)endGame(.3)}}
const mgX=()=>Math.sin(G.m.ph)*.95,mgY=()=>Math.sin(G.m.ph)*46;
function mgPress(key='f'){const m=G.m,k=m.k;if(m.farm)return farmPress();if(m.cook)return ckPress(key);if(m.steps||m.done)return wrapPress(key);if(G.t==='roll'){G.hold=true;return}
 if(G.t==='turn'){const b=m.b[m.c];if(b.n>=2||b.a>0)return;if(b.h<.5){mgBad('Not golden yet!');b.h=Math.max(0,b.h-.1);return}const q=b.h<=1?1:clamp(1.4-b.h*.6,.3,.8);m.sum+=q;b.n++;b.h=b.n<2?0:.5;b.a=.3;mgOk(480+b.n*120);if(m.b.every(b=>b.n>=2))endGame(m.sum/(G.n*2)-m.bad*.05);return}
 if(G.t==='pound'){if(m.sw<.26)return;m.sw=0;if(m.near>.45){mgBad('Watch the hand!');m.t=.5;m.in=1;return}m.hits++;G.i=m.hits;G.hit=.16;sfx('chop_single');beep([110],.05);if(m.say){m.say=0;$('gh').textContent=KT(how())}if(m.hits>=G.n)endGame(1.22-G.T/(G.n*(.72/k+.12))*.3-m.bad*.16);return}
 if(G.t==='skewer'){if(m.th>0)return;m.th=.34;const d=Math.abs(mgY())/(60*(L2()+.09));if(d<=1){m.sum+=close(d);m.hits++;m.ph=Math.PI*.5+Math.random();mgOk(460+m.hits*110);sfx('ingredient_pop',.4);if(m.hits>=G.n)endGame(m.sum/G.n-m.bad*.09)}else mgBad('Missed! Wait until it is level');return}
 if(G.t==='stack'&&m.drop<0){m.x0=mgX();m.drop=0;beep([300],.02)}}
function mgDir(d){const m=G.m;if(!m||G.over||G.fr)return;if(m.farm)return farmDir(d);if(m.cook)return ckDir(d);if(m.steps)return wrapDir(d);
 if(G.t==='fold'){if(d===m.q[m.hits]){m.hits++;m.fl=.2;mgOk(380+m.hits*60);if(m.hits>=G.n)endGame(1.24-G.T/(G.n*m.par)*.34-m.bad*.09)}else mgBad()}
 if(G.t==='tilt'){m.dx=[0,1,0,-1][d];m.dy=[-1,0,1,0][d]}
 if(G.t==='turn'){const w=3,h=Math.ceil(G.n/3),x=(m.c%w+[0,1,0,-1][d]+w)%w,y=(Math.floor(m.c/w)+[-1,0,1,0][d]+h)%h;m.c=Math.min(G.n-1,y*w+x);beep([420],.012)}}
/* fingers: swipe for a direction, tap a ball to turn it */
let mgP=null;
function mgTouch(e,type){if(!G||!MG[G.t]||G.over||G.fr)return;const r=gc.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*320,y=(e.clientY-r.top)/r.height*176;if(G.t==='cook'&&G.m.D.touch){if(type==='move'&&!mgP)return;mgP=type==='up'?null:[x,y];return G.m.D.touch(x,y,type,G.m)}
 if(type==='down'){mgP=[x,y];if(G.t==='cook'){const p=G.m.D.p;if(p!=='arr')mgPress(/alt|keep|ask/.test(p)&&x<160?'e':'f');return}if(G.t==='turn'){const i=G.m.b.findIndex((_,i)=>{const[a,b]=ballAt(i);return Math.hypot(a-x,b-y)<26});if(i>=0){G.m.c=i;mgPress()}}else if(G.t==='sushi')mgPress(G.m.mode==='press'&&x<160?'e':'f');else if(!/fold|tilt/.test(G.t))mgPress();return}
 if(type==='move'&&mgP&&(/fold|tilt/.test(G.t)||G.t==='cook'&&G.m.D.p==='arr'||G.t==='wrap'&&/side|seal/.test(wStep()))){const a=x-mgP[0],b=y-mgP[1];if(Math.hypot(a,b)<22)return;mgDir(Math.abs(a)>Math.abs(b)?a>0?1:3:b>0?2:0);mgP=G.t==='tilt'?[x,y]:null}
 if(type==='up')mgP=null}
const ballAt=i=>[88+i%3*72,66+Math.floor(i/3)*58];
/* an arrow on a key */
/* rub left and right: a mouse, a finger or the two arrows */const rubSign=(g,x,y,k)=>{for(const[d,s,w]of[[3,-1,'e'],[1,1,'f']]){const on=k===w,b=on&&!calm?Math.round(Math.abs(Math.sin(performance.now()/130))*4):0;arrowKey(g,d,x+s*(120+b),y,on)}};
const arrowKey=(g,d,x,y,on)=>{keycap(g,'',x,y,on);g.fillStyle='#3a1c0b';for(let i=0;i<9;i++){const w=1+i*2,o=i-5;d===0?g.fillRect(Math.round(x-i),Math.round(y-4+o),w,1):d===2?g.fillRect(Math.round(x-i),Math.round(y-4-o),w,1):d===1?g.fillRect(Math.round(x-o),Math.round(y-4-i),1,w):g.fillRect(Math.round(x+o),Math.round(y-4-i),1,w)}};

function mgDraw(g,q){const m=G.m,T=G.T,now=performance.now(),shadow=(x,y,a,b)=>{g.globalAlpha=.28;disc(g,x,y,a,'#1a0a14',b/a);g.globalAlpha=1},food=(k,x,y,z)=>{const c=hdFood(k,z);stamp(g,c,x-c.width/2,y-c.height/2)};if(!m)return;if(G.t==='farm')return farmDraw(g);if(G.t==='cook')return ckDraw(g);if(G.t==='wrap'||G.t==='sushi')return wrapDraw(g,q);
 if(G.t==='roll'){const mat=G.look==='mat',v=Math.min(1,m.v),y=118-v*66,sq=1-clamp(m.tn,0,1)*.2,W0=mat?['#2f4a3a','#16281e','#5c8068']:['#f2dfae','#c09c5c','#fff8dc'];
  /* the mat or board, the sheet, and what is left to roll */
  if(mat)stamp(g,hdTool('mat',236,140,p=>{for(let i=0;i<17;i++)p(rr(4,3+i*8,228,7.4,3),['#d8bc6c','#9a7c34','#f8e8ac'],3)}),42,16);else stamp(g,hdTool('board2',236,140,p=>{p(rr(2,2,232,134,12),WOOD,8);p(rr(9,9,218,120,8),['#ecc48c','#c4925a','#fbe4b8'],6,0)}),42,16);
  const top=26,h=Math.max(2,y-top);R(g,W0[1],68,top,184,h+8);R(g,W0[0],70,top+2,180,h+4);for(let i=0;i<40;i++)R(g,W0[2],74+(i*47)%172,top+4+(i*31)%Math.max(4,h-2),mat?3:6,1);
  if(mat)for(let i=0;i<Math.floor(h/3);i++)for(let j=0;j<26;j++){const a=74+j*6.8+(i%2)*3,b=top+13+i*3;if(b<y-3)R(g,(i+j)%4?'#fbf8ee':'#e4dcc8',a,b,5,2)}
  const R1=13+v*9,c=mat?W0:['#f6e4b4','#b8904c','#fffae0'];shadow(160,y+R1,104,7);stamp(g,hdTool('log'+mat+Math.round(R1)+Math.round(sq*10)+c[0],208,64,p=>{const H=R1*sq;p(rr(8,32-H,192,H*2,H*.8),c,H);for(const e of[8,200])p(ov(e,32,6,H),mat?['#fbf8ee','#cfc6b0','#ffffff']:q,H*.7)}),56,y-32);
  if(mat)for(const e of[64,256]){disc(g,e,y-3,3,'#f58a2c');disc(g,e+1,y+4,3,'#7cc24a');disc(g,e-1,y+1,2,'#f2cf3a')}else for(let i=0;i<5;i++)R(g,c[1],84+i*38,y-R1*sq+3,1,R1*sq*2-6);
  if(G.slip>0)for(let i=0;i<5;i++)R(g,'#e2452f',130+i*12,y-6+(i%2)*8,9,2);mitt(g,44+(G.hold?6:0),y-20-(G.hold?0:7),'y');mitt(g,220-(G.hold?6:0),y-20-(G.hold?0:7),'y',1);
  /* how tight: loose, just right, too tight */
  const X=290;R(g,'#2e1422',X-3,14,24,150);R(g,'#fff3cf',X-1,16,20,146);R(g,'#6aa0d8',X+1,18,16,142);R(g,'#7ed04a',X+1,160-142*.82,16,142*.4);R(g,'#e2452f',X+1,18,16,142*.18);const t=160-142*clamp(m.tn,0,1);R(g,'#2e1422',X-8,t-4,34,9);R(g,'#ffffff',X-6,t-2,30,5);meter(g,60,160,200,v);return}
 if(G.t==='fold'){const wrap=G.look==='ball',u=m.hits/G.n;shadow(160,104,84,14);
  stamp(g,hdTool('plate2',220,120,p=>{p(ov(110,62,104,52),['#fbf6ea','#b8b0a4','#ffffff'],7);p(ov(110,62,78,37),['#e8e4dc','#b4aca0','#fffef8'],10,0)}),50,42);
  if(wrap){/* the soft dough comes up over the filling, a piece at a time */const c=q;disc(g,160,104,58,c[1],.6);disc(g,160,102,57,c[0],.6);disc(g,160,96,26,'#4f201c',.86);disc(g,160,95,25,'#7a3a33',.86);disc(g,158,88,13,'#e2344a',.95);R(g,'#ffb0b8',152,82,4,3);for(let i=0;i<m.hits;i++){const a=i/G.n*6.283-1.57,x=160+Math.cos(a)*24,y=98+Math.sin(a)*16;stamp(g,hdTool('flap'+c[0],54,46,p=>p(ov(27,23,25,20),c,14)),x-27,y-25-(i===m.hits-1&&m.fl>0?8:0))}if(u>=1)stamp(g,hdTool('daif'+c[0],110,84,p=>p(ov(55,44,50,36),c,26)),105,50)}
  else{/* a dumpling: half a moon with pleats along its edge */{const Y0=10;g.save();g.translate(0,Y0)}stamp(g,hdTool('gyoza0',168,96,p=>{p(curve(8,74,14,26,48,8,84,6,120,8,154,26,160,74,120,88,84,90,48,88,8,74),['#f6e8c8','#c8a86c','#fffaea'],16)}),76,38);for(let i=0;i<m.hits;i++){const t=(i+.5)/G.n,a=Math.PI*(1-t),x=160+Math.cos(a)*68,y=106-Math.sin(a)*58;stamp(g,hdTool('pleat',30,34,p=>p(curve(5,30,4,12,12,4,18,4,26,10,24,30,14,32,5,30),['#fbeed0','#c09c5c','#ffffff'],7)),x-15,y-14-(i===m.hits-1&&m.fl>0?6:0))}if(u<1){const t=(m.hits+.5)/G.n,a=Math.PI*(1-t);disc(g,160+Math.cos(a)*68,106-Math.sin(a)*58,6+Math.sin(now/120)*2,'#ffd84f')}g.restore()}
  /* the folds that are left */
  R(g,'#2e1422',0,4,320,40);R(g,'#4a2a22',0,7,320,34);for(let i=m.hits;i<Math.min(G.n,m.hits+5);i++){const j=i-m.hits,x=72+j*48-(m.fl>0?0:0);g.globalAlpha=j?.55:1;if(!j){R(g,G.slip>0?'#ff5a40':'#8ae054',x-25,4,50,40);R(g,'#4a2a22',x-22,7,44,34)}arrowKey(g,m.q[i],x,j?24:23-Math.abs(Math.sin(now/140))*2,!j);g.globalAlpha=1}ticks(g,G.n,m.hits);return}
 if(G.t==='turn'){const tk=G.look!=='orange',raw=tk?['#f8ecc8','#cdb47c','#fffce8']:['#fbb060','#c87420','#ffdca0'],done=q;shadow(160,160,140,10);stamp(g,hdTool('takopan',272,150,p=>{p(rr(4,4,264,140,16),['#4a4654','#221e2a','#7c7888'],10);for(let i=0;i<6;i++)p(ov(64+i%3*72,46+Math.floor(i/3)*58,30,25),['#2e2a36','#14121a','#4a4654'],16,0)}),24,18);
  m.b.forEach((b,i)=>{const[x,y]=ballAt(i),h=clamp(b.h,0,1.6),col=b.n>=2?done:h<.5?raw.map((c,j)=>mixC(c,done[j],h*.5)):h<=1?done:done.map(c=>mixC(c,'#2a120a',clamp((h-1)*1.3,0,.75))),key=col.join(''),up=b.a>0?Math.sin(b.a/.3*3.14)*12:0;
   if(b.n<2&&h>=.5&&h<=1){g.globalAlpha=.5+.3*Math.sin(now/110);disc(g,x,y,32,'#fff08a',.86);g.globalAlpha=1}
   if(b.n===0){disc(g,x,y,26,'#14121a',.84);stamp(g,hdTool('tkh'+key,58,50,p=>p(ov(29,25,25,20),col,8)),x-29,y-25-up);if(tk){disc(g,x-5,y-2,5,'#c8506a');R(g,'#7cc24a',x+6,y-6,4,3);R(g,'#e2452f',x+3,y+6,4,3)}else disc(g,x,y,8,'#fff2d8')}
   else stamp(g,hdTool('tkb'+key,58,58,p=>p(ov(29,29,24,b.n>=2?24:21),col,20)),x-29,y-32-up);
   if(b.n>=2){R(g,'#7ed04a',x+14,y-26,4,9);R(g,'#7ed04a',x+18,y-30,4,13);R(g,'#7ed04a',x+10,y-22,4,6)}else{const w=30;R(g,'#2e1422',x-w/2-2,y+22,w+4,7);R(g,h<.5?'#f0c060':h<=1?'#7ed04a':'#e2452f',x-w/2,y+24,Math.round(w*clamp(h/1.2,0,1)),3)}});
  const[x,y]=ballAt(m.c),b=m.b[m.c].a>0?8:0;for(const[a,c]of[[-34,-30],[26,-30],[-34,20],[26,20]]){R(g,'#ffffff',x+a,y+c,8,3);R(g,'#ffffff',x+(a<0?a:a+5),y+c+(c<0?0:-5),3,8)}stamp(g,hdTool('pick',70,70,p=>{p(tube([6,64,40,30],1.6),STEEL,2);p(tube([40,30,64,6],4.4),WOOD,5)}),x+4,y-66+b);return}
 if(G.t==='tilt'){const mold=G.look==='mold',tx=m.dx*7,ty=m.dy*5;shadow(160,156,110,10);
  if(mold)stamp(g,hdTool('llanera',240,150,p=>{p(ov(120,75,114,70),STEEL,9);p(ov(120,75,98,57),['#b8c4d0','#78889c','#e8f0f8'],20,0)}),40+tx,12+ty);else stamp(g,hdTool('pan2',300,150,p=>{p(rr(222,62,76,20,8),['#4a4450','#241e2c','#807888'],7);p(ov(120,75,114,70),['#6a6474','#332c3c','#a49cb0'],9);p(ov(120,75,98,57),['#3e3846','#241e2c','#5c5468'],30,0)}),40+tx,12+ty);
  for(let j=0;j<9;j++)for(let i=0;i<13;i++)if(m.g[j*13+i]){const x=160+tx+(i-6)*14.6,y=87+ty+(j-4)*11.6;disc(g,x,y+1,11,q[1],.8)}for(let j=0;j<9;j++)for(let i=0;i<13;i++)if(m.g[j*13+i]){const x=160+tx+(i-6)*14.6,y=86+ty+(j-4)*11.6;disc(g,x,y,10,q[0],.8);if((i*3+j)%4===0)R(g,q[2],x-3,y-2,6,1)}
  for(let j=0;j<9;j++)for(let i=0;i<13;i++)if(!m.g[j*13+i]&&mgIn(i,j)&&G.T>2.5){g.globalAlpha=.35+.25*Math.sin(now/160);R(g,'#ffffff',158+tx+(i-6)*14.6,86+ty+(j-4)*11.6,4,3);g.globalAlpha=1}
  const x=160+tx+m.x*88,y=86+ty+m.y*47;disc(g,x,y+2,20,q[1],.72);disc(g,x,y,19,q[0],.72);disc(g,x-5,y-4,7,q[2],.5);[[160,14],[296,88],[160,160],[24,88]].forEach(([a,b],d)=>{const on=[m.dy<0,m.dx>0,m.dy>0,m.dx<0][d];g.globalAlpha=on?1:.7;arrowKey(g,d,a,b+(d===0?8:d===2?-8:0),on);g.globalAlpha=1});meter(g,8,160,110,m.got/m.tot/.96);return}
 if(G.t==='pound'){const u=m.hits/G.n,down=m.sw<.13?1:m.sw<.3?1-(m.sw-.13)/.17:0;shadow(150,160,100,12);stamp(g,hdTool('usu',210,104,p=>{p(curve(8,20,14,70,40,98,105,100,170,98,196,70,202,20,105,40,8,20),['#a8784c','#643e20','#d8ac7c'],14);p(ov(105,24,98,22),['#c49464','#7c522c','#ecc898'],6);p(ov(105,25,76,15),['#6c4628','#40260f','#94683e'],8,0)}),46,64);
  const w=66+u*4-(down>.6?-6:0),hh=down>.6?11:17;disc(g,151,86,w,q[1],hh/w);disc(g,151,84,w-1,q[0],hh/w);for(let i=0;i<Math.round((1-u)*26);i++)R(g,q[1],104+(i*37)%94,78+(i*11)%14,4,2);R(g,q[2],124,78,30,2);
  /* the helper folds the dough over between the swings */
  if(m.near>0){const hx=300-m.near*104;stamp(g,hdTool('hand1',110,46,p=>{p(rr(40,10,70,24,10),['#4a86c8','#23508a','#8fc4f4'],8);p(rr(34,12,14,22,5),['#ffffff','#b8c0cc','#ffffff'],4);p(many(ov(26,23,18,12),rr(4,14,24,6,3),rr(2,21,26,6,3),rr(6,28,22,6,3)),['#f0b88c','#b87c50','#ffdcbc'],6)}),hx-6,60);if(m.near>.45){R(g,'#e2452f',262,26,40,20);R(g,'#ffffff',264,28,36,16);R(g,'#e2452f',280,30,4,8);R(g,'#e2452f',280,40,4,3)}}
  stamp(g,hdTool('kine',150,96,p=>{p(tube([146,58,52,34],5),WOOD,6);p(rr(28,6,34,84,8),['#c89058','#80502a','#f0c48c'],12);p(rr(27,74,36,16,6),['#a8703c','#643c1c','#d8a06c'],6)}),106,-10+down*22-(m.sw>.3?6+Math.sin(now/200)*2:0));if(m.sw<.1&&G.slip<=0)for(let i=0;i<8;i++)R(g,'#ffffff',112+i*11,70-(i*7)%16,3,3);
  ticks(g,G.n,m.hits);return}
 if(G.t==='skewer'){const th=m.th>0?Math.sin(clamp(m.th/.34,0,1)*3.14)*70:0,col=G.look==='dango'?[['#fbf6ea','#cfc2a4','#ffffff'],['#f4b0c4','#b86c88','#ffdce8'],['#b4d88c','#6c9448','#e0f4c4']]:[['#e8c07a','#a8743a','#fff0c8'],['#dca45c','#94602c','#f8d49c'],['#e8c07a','#a8743a','#fff0c8']],hx=36+th*.5;
  g.globalAlpha=.22;R(g,'#8aff5a',178,88-60*(L2()+.09),66,120*(L2()+.09));g.globalAlpha=1;for(let i=0;i<20;i++)R(g,'#ffffff90',150+i*8,87,4,1);
  const piece=(x,y,i)=>{const c=col[i%3];if(G.look==='dango')stamp(g,hdTool('dg'+i%3,52,52,p=>p(ov(26,26,22,22),c,18)),x-26,y-26);else stamp(g,hdTool('eo'+i%2,60,48,p=>{p(curve(4,16,16,4,30,10,44,4,56,16,50,30,56,42,38,44,24,40,8,44,10,28,4,16),c,10);for(let k=0;k<4;k++)p(tube([14+k*10,12,12+k*10,38],.8),[c[1],c[1],c[1]],1,0)}),x-30,y-24)};
  shadow(120,140,110,8);stamp(g,hdTool('stick',210,12,p=>{p(rr(2,3,204,6,3),['#d8b070','#94682c','#f8dca4'],3);p(poly(196,3,209,6,196,9),['#d8b070','#94682c','#f8dca4'],1)}),hx-30,82);for(let i=0;i<m.hits;i++)piece(hx+118-i*40,88,i);mitt(g,hx-46,68,'y');if(!G.over){shadow(211,150,24,5);piece(211,88+mgY(),m.hits)}ticks(g,G.n,m.hits);return}
 /* stack: layers dropped on a plate or into a tall glass */
 const LY=G.skin,H=LY[0].h||17,glass=G.look==='glass',base=glass?150:142,lay=(i,x,y)=>{const[k,c]=LY[i%LY.length].v,w=glass?84:112;stamp(g,hdTool('ly'+k+c[0]+w,w+12,40,p=>{const W=w;if(k==='egg'){p(curve(8,26,10,15,W*.3,10,W*.55,13,W*.85,9,W,18,W+4,28,W*.6,33,W*.3,31,8,26),c,7);p(ov(W*.5+6,18,17,11),['#ffc62e','#d08a10','#fff08a'],10)}else if(k==='slab')p(rr(6,12,W,18,8),c,8);else if(k==='dome')p(curve(6,30,10,14,W*.3,5,W*.5+6,4,W*.7,5,W+2,14,W+6,30,W*.5+6,34,6,30),c,12);else if(k==='ice'){p(curve(6,30,8,16,W*.25,6,W*.5+6,8,W*.8,5,W+3,16,W+6,30,W*.5+6,33,6,30),c,10)}else{p(rr(8,18,W-4,12,6),[c[1],c[1],c[0]],5);for(let j=0;j<11;j++)p(k==='cube'?rr(9+(j*W*.17)%(W-14),10+(j*5)%11,12,11,3):ov(14+(j*W*.17)%(W-14),15+(j*5)%11,7,5.4),c,5)}}),x-w/2-6,y-30)};
 if(glass){R(g,'#2e1422',100,24,120,136);R(g,'#dff0f6',104,20,112,136)}else{shadow(160,150,90,10);stamp(g,hdTool('plate3',220,50,p=>{p(ov(110,24,104,21),['#fbf6ea','#b8b0a4','#ffffff'],6);p(ov(110,21,76,12),['#e8e4dc','#b4aca0','#fffef8'],6,0)}),50,126)}
 m.off.forEach((o,i)=>lay(i,160+o*(glass?26:44),base-i*H));if(glass){R(g,'#ffffff',108,26,5,122);R(g,'#ffffff90',116,26,3,90);R(g,'#8fb8cc',212,22,4,134);R(g,'#2e1422',96,156,128,7)}
 if(m.off.length<G.n&&!G.over){const i=m.off.length,to=base-i*H,x=160+(m.drop>=0?m.x0:mgX())*(glass?86:104),y=30+(m.drop>=0?m.drop*m.drop*(to-30):0),last=m.off.length?m.off[i-1]:0;if(m.drop<0){g.globalAlpha=.35;for(let j=0;j<Math.floor((to-46)/8);j++)R(g,'#ffffff',159+last*(glass?26:44),44+j*8,2,4);g.globalAlpha=1}lay(i,m.drop>=0?x+(160+m.x0*(glass?26:44)-x)*m.drop:x,y);if(m.drop<0)stamp(g,hdTool('tongs',60,34,p=>{p(tube([30,2,10,30],2.4),STEEL,3);p(tube([30,2,50,30],2.4),STEEL,3)}),x-30,-12)}ticks(g,G.n,m.off.length,164)}
/* ───────── wrapping and shaping, step by step ─────────
   wrap: lumpia, turon and gimbap. Lay the filling, fold the sides in, roll it up, seal the edge with water. Gimbap: lay the rice, egg and carrot, then roll it in the mat.
   sushi: press a ball of rice into shape with both hands in turn, then lay the salmon on it. Three pieces. */
const FILL={lumpia:[['Pork','#d98a78','#9c5040','#ffc8b8'],['Carrot','#f58a2c','#b85414','#ffc070']],turon:[['Banana','#fbe79a','#cfae50','#fffbe0'],['Brown sugar','#a8662c','#6c3c14','#dca060']],gimbap:[['Rice','#fbf8ee','#cfc6b0','#ffffff'],['Egg','#ffcf3a','#d09418','#fff0a0'],['Carrot','#f58a2c','#b85414','#ffc070']]};
const wrapSteps=()=>G.look==='gimbap'?['fill','roll']:['fill','side','roll','seal'],wStep=()=>G.m.steps[G.m.si];
const WSAY={fill:['Press E to drop the filling in the middle','Tap to drop the filling in the middle'],side:['Drag the way the arrow points, or press that arrow','Swipe the way the arrow points to fold it in'],roll:['Hold E to roll it tight. Let go before it tears!','Hold to roll it tight. Let go before it tears!'],seal:['Drag along the edge, or press the lit arrow','Swipe to brush on water'],
 press:['Press the rice together: press E, again and again','Tap to press the rice together'],top:['Press E when the salmon is over the rice','Tap when the salmon is over the rice']};
const mgSay=k=>{G.m.how=WSAY[k];$('gh').textContent=KT(how());$('ga').hidden=G.t==='wrap'&&/side|seal/.test(k);$('ga').textContent=(k==='roll'?'Hold to roll':k==='press'?'Press':'Drop')+(coarse()?'':' ('+KN('f')+')');$('gb').hidden=true};
function wrapStart(){const m=G.m;if(G.t==='wrap'){Object.assign(m,{steps:wrapSteps(),si:0,ph:Math.random()*6,drop:-1,x0:0,laid:[],qs:0,folds:0,wet:0,v:0,tn:0,good:0,all:0,an:0,wait:0,q:[]});m.fills=FILL[G.look]}else Object.assign(m,{ph:0,pc:0,mode:'press',pr:0,key:'e',gap:9,drop:-1,x0:0,qs:0,done:[],wait:0,sq:0})}
const wrapNext=()=>{const m=G.m;m.si++;m.an=0;m.wait=.22;if(m.si>=m.steps.length){const r=m.all?1-(1-m.good/m.all)*.7:1,par=(G.look==='gimbap'?6.2:8.2)/m.k;endGame(.42*m.qs/m.fills.length+.42*r+.26*clamp(1.6-G.T/par*.6,0,1.1)-m.bad*.07);return}m.q=wStep()==='side'?[1,3,0]:wStep()==='seal'?[1,3]:[];if(wStep()==='roll'){m.tn=0;G.hold=false}mgSay(wStep())};
function wrapStep(dt){const m=G.m,k=m.k,s=G.t==='wrap'?wStep():m.mode;m.wait-=dt;m.an+=dt;
 if(G.t==='wrap'){
  if(s==='fill'){m.ph+=dt*(1.7+m.laid.length*.25)*k*1.25;if(m.drop>=0){m.drop+=dt*4;if(m.drop>=1){m.drop=-1;const d=Math.abs(m.x0);if(d>.6){mgBad('Not on the wrapper! Try again');return}m.laid.push(m.x0);m.qs+=clamp(1.15-d*1.5,.25,1);mgOk(430+m.laid.length*110);sfx('ingredient_pop',.4);if(m.laid.length>=m.fills.length)wrapNext()}}}
  if(s==='roll'){m.tn=Math.max(0,m.tn+(G.hold&&G.slip<=0?1.05:-1.05)*k*dt);const ok=m.tn>.42&&m.tn<.82;m.all+=dt;if(ok)m.good+=dt;m.v+=dt*(ok?.56:.12)*(G.slip>0?0:1)*(.8+k*.25);if(m.tn>=1){m.tn=.25;m.v=Math.max(0,m.v-.12);mgBad('It tore a little! Ease off sooner')}if(Math.floor(m.v*6)>m.hits){m.hits++;beep([360+m.hits*50],.02)}if(m.v>=1){m.v=1;G.hold=false;wrapNext()}}
  if(G.T>30&&!G.over)endGame(.3);return}
 m.gap+=dt;m.sq=Math.max(0,m.sq-dt*6);
 if(s==='top'){m.ph+=dt*(1.8+m.pc*.25)*k*1.2;if(m.drop>=0){m.drop+=dt*4.4;if(m.drop>=1){m.drop=-1;const d=Math.abs(m.x0);if(d>.55){mgBad('Missed the rice! Try again');return}m.done.push(m.x0);m.qs+=clamp(1.15-d*1.6,.25,1);m.pc++;mgOk(480+m.pc*110);sfx('ingredient_pop',.4);if(m.pc>=G.n){endGame(.72*m.qs/G.n+.36*clamp(1.6-G.T/(G.n*2.9/k)*.6,0,1.1)-m.bad*.07);return}m.mode='press';m.pr=0;m.key='e';m.wait=.15;mgSay('press')}}}
 if(G.T>30&&!G.over)endGame(.3)}
const wrapX=()=>Math.sin(G.m.ph)*.95;
function wrapPress(k){const m=G.m;if(G.t!=='wrap'&&m.mode==='press')k=m.key;if(m.wait>0&&G.t!=='wrap')return;
 if(G.t==='wrap'){const s=wStep();if(s==='fill'&&m.drop<0){m.x0=wrapX();m.drop=0;beep([300],.02)}if(s==='roll')G.hold=true;return}
 if(m.mode==='top'){if(m.drop<0&&k!=='e'){m.x0=wrapX();m.drop=0;beep([300],.02)}return}
 if(k!==m.key){mgBad('The other hand! Take turns');return}if(m.gap<.13){mgBad('Not so fast! The rice breaks');m.pr=Math.max(0,m.pr-1);m.gap=0;return}
 m.gap=0;m.pr++;m.sq=1;m.sd=k==='e'?-1:1;m.key=k==='e'?'f':'e';mgOk(300+m.pr*60);if(m.pr>=4){m.mode='top';m.ph=-1.5;m.drop=-1;m.wait=.2;mgSay('top')}}
function wrapDir(d){const m=G.m;if(G.t!=='wrap'||!m.q.length||m.wait>0)return;if(d!==m.q[0]){mgBad();return}m.q.shift();m.fl=.22;m.an=0;if(wStep()==='side')m.folds++;else m.wet++;mgOk(420+(m.folds+m.wet)*70);if(!m.q.length)wrapNext()}
const grains=(g,x,y,w,h,n)=>{for(let i=0;i<n;i++)R(g,i%4?'#fffdf6':'#d8d0bc',x+(i*37)%w,y+(i*23)%h,5,2)};
function wrapDraw(g,q){const m=G.m,now=performance.now(),shadow=(x,y,a,b)=>{g.globalAlpha=.28;disc(g,x,y,a,'#1a0a14',b/a);g.globalAlpha=1};
 if(G.t==='sushi')return sushiDraw(g,shadow,now);
 const s=wStep()||'end',mat=G.look==='gimbap';
 if(s==='roll'){const t=G.t,l=G.look;G.t='roll';G.look=mat?'mat':'';try{mgDraw(g,FILL[l][0].slice(1))}finally{G.t=t;G.look=l}return}
 if(mat)stamp(g,hdTool('mat',236,140,p=>{for(let i=0;i<17;i++)p(rr(4,3+i*8,228,7.4,3),['#d8bc6c','#9a7c34','#f8e8ac'],3)}),42,16);else stamp(g,hdTool('board2',236,140,p=>{p(rr(2,2,232,134,12),WOOD,8);p(rr(9,9,218,120,8),['#ecc48c','#c4925a','#fbe4b8'],6,0)}),42,16);
 const W0=mat?['#2f4a3a','#16281e','#5c8068']:['#f6e6bc','#c4a466','#fffae4'];
 if(s==='seal'||s==='end'){/* rolled up: only the loose edge is left */const F=FILL[G.look][0].slice(1);shadow(160,96,100,8);stamp(g,hdTool('done'+G.look,208,60,p=>{p(rr(6,6,196,46,20),['#f6e4b4','#b8904c','#fffae0'],18);p(rr(10,6,188,15,7),['#fbeecb','#d0ac6c','#fffdf0'],5);for(const e of[8,200])p(ov(e,29,5,15),F,8)}),56,50);
  R(g,'#b8904c',66,71,188,1);const wet=m.wet/2;g.globalAlpha=.55;R(g,'#8fd0f0',68,62,184*wet,8);g.globalAlpha=1;for(let i=0;i<wet*14;i++)R(g,'#e4f8ff',72+(i*53)%Math.max(8,176*wet),63+(i*3)%5,4,2);
  const d=m.q[0],bx=d===3?230:d===1?90:160;stamp(g,hdTool('wbrush',60,78,p=>{p(tube([52,4,24,44],4),WOOD,5);p(poly(12,42,30,54,22,70,4,60),['#f0e2c0','#b09868','#fffaf0'],4);p(poly(3,60,21,71,17,77,2,68),['#8fd0f0','#4a90c0','#e4f8ff'],2)}),bx-8,-4+Math.sin(now/180)*2);stamp(g,hdTool('wbowl',70,46,p=>{p(ov(35,24,32,18),['#fffaf0','#b8c0d0','#ffffff'],6);p(ov(35,20,25,12),['#8fd0f0','#4a90c0','#e4f8ff'],6,0)}),236,116);
  if(d!=null)arrowKey(g,d,160,136,1);wrapTicks(g);return}
 /* the open wrapper, wider than the finished roll, with flaps that come in */
 const X0=mat?68:46,X1=mat?252:274,L1=m.folds>0,R1=m.folds>1,U1=m.folds>2,lx=L1?68:X0,rx=R1?252:X1,by=U1?122:146;
 R(g,'#00000033',lx+3,26,rx-lx,by-22);R(g,W0[1],lx-1,22,rx-lx+2,by-20);R(g,W0[0],lx+1,24,rx-lx-2,by-24);for(let i=0;i<60;i++)R(g,W0[i%3?2:1],lx+6+(i*47)%(rx-lx-16),28+(i*31)%(by-34),mat?3:6,1);
 const lay=(i,x,y,air)=>{const[n,...c]=m.fills[i],w=mat?168:150;if(n==='Rice'){const h=air?44:94,Y1=air?y:84;stamp(g,hdTool('frice'+h,180,h+10,p=>p(rr(3,5,172,h,9),c,7)),x-89,Y1-h/2-5);grains(g,x-80,Y1-h/2+5,154,h-12,air?60:150)}else if(n==='Brown sugar'){for(let k=0;k<60;k++)R(g,c[k%3],x-w/2+(k*29)%w,y-7+(k*7)%15,4,3)}else if(n==='Banana')stamp(g,hdTool('fban',168,34,p=>{p(tube([14,9,52,20,84,22,116,20,154,9],10),c,10);p(ov(9,8,4,5),['#7a5a24','#4a3412','#a8823a'],2);p(ov(159,8,4,5),['#7a5a24','#4a3412','#a8823a'],2)}),x-84,y-17);else if(n==='Egg'||n==='Carrot')stamp(g,hdTool('fs'+n+mat,w+12,26,p=>{for(let k=0;k<(mat?1:3);k++)p(rr(4+k*3,mat?5:2+k*7,w-6+k*2,mat?14:6,3),c,mat?6:2)}),x-w/2-6,y-13);else stamp(g,hdTool('fpork',168,36,p=>{p(rr(5,5,156,24,11),c,9);for(let k=0;k<14;k++)p(ov(14+k*10.5,10+(k*7)%13,4,2.6),k%3?[c[2],c[0],'#fff0e8']:['#8ac05a','#4a7a2c','#c8f090'],1,0)}),x-84,y-18)};
 const Y=i=>mat?[84,92,110][i]:[116,106][i];if(!U1)m.laid.forEach((o,i)=>lay(i,160+o*22,Y(i)));
 /* folded flaps lie on top */
 if(L1){stamp(g,hdTool('flapS'+W0[0],40,132,p=>p(curve(1,2,30,8,34,60,30,120,1,128,1,60,1,2),W0,5)),68,20)}if(R1){stamp(g,hdTool('flapT'+W0[0],40,132,p=>p(curve(38,2,9,8,5,60,9,120,38,128,38,60,38,2),W0,5)),213,20)}
 if(U1)stamp(g,hdTool('flapU'+W0[0],188,44,p=>p(curve(2,42,2,12,40,4,94,2,148,4,184,12,184,42,94,42,2,42),W0,6)),68,80);
 if(s==='fill'&&m.laid.length<m.fills.length&&!G.over){const i=m.laid.length,dr=m.drop>=0,x=160+(dr?m.x0:wrapX())*82,ty=Y(i),y=36+(dr?m.drop*m.drop*(ty-36):0);g.globalAlpha=.6;for(let j=0;j<8;j++)R(g,'#ffffff',159,54+j*8,2,4);g.globalAlpha=1;if(!dr)R(g,'#00000022',x-70,ty+6,140,4);lay(i,dr?x+(160+m.x0*22-x)*m.drop:x,y,1);if(!dr)for(const e of[-62,62])stamp(g,hdTool('tongs',60,34,p=>{p(tube([30,2,10,30],2.4),STEEL,3);p(tube([30,2,50,30],2.4),STEEL,3)}),x+e-30,-10)}
 if(s==='side'&&m.q.length){const P={1:[42,84],3:[278,84],0:[160,152]};m.q.forEach((d,j)=>{g.globalAlpha=j?.45:1;const b=j?0:Math.abs(Math.sin(now/140))*4;arrowKey(g,d,P[d][0]+(d===1?b:d===3?-b:0),P[d][1]-(d===0?b:0),!j);g.globalAlpha=1})}
 wrapTicks(g)}
/* which part of the work you are at */
function wrapTicks(g){const n=G.m.steps.length,i=Math.min(n,G.m.si);ticks(g,n,i,G.t==='wrap'&&wStep()==='roll'?172:166)}
function sushiDraw(g,shadow,now){const m=G.m;stamp(g,hdTool('sboard',312,60,p=>{p(rr(2,4,308,52,8),['#d8a868','#94682c','#f8dca4'],8);p(rr(8,8,296,36,5),['#ecc48c','#c4925a','#fbe4b8'],6,0)}),4,112);
 const RC=['#fbf8ee','#cbc2b0','#ffffff'],SC=['#f58a68','#c0543a','#ffc4a8'],rice=(x,y,u,z,sq)=>{const W=Math.round((30+u*18)*z),H=Math.round((30-u*11)*z*(1-sq*.14));stamp(g,hdTool('sr'+W+'_'+H,W*2+12,H*2+12,(p,gg)=>{p(rr(6,6,W*2,H*2,Math.min(W,H)*(1-u*.35)),RC,H*.9);for(let i=0;i<46*z;i++)R(gg,i%3?'#dcd4c4':'#ffffff',10+(i*29)%(W*2-10),10+(i*17)%(H*2-10),z>.7?5:3,2)}),x-W-6,y-H-6)},fish=(x,y,z,rot=0)=>stamp(g,hdTool('sal'+z,Math.ceil(124*z),Math.ceil(56*z),p=>{const a=(...v)=>curve(...v.map(n=>n*z));p(a(4,34,10,12,34,6,64,4,96,6,116,16,120,36,112,46,90,38,62,34,34,38,14,48,4,34),SC,11*z);for(let i=0;i<5;i++)p(tube([26+i*19,8,18+i*19,24,22+i*19,37].map(n=>n*z),1.5*z),['#ffe4d6','#f0a890','#ffffff'],1,0)}),x-62*z,y-28*z);
 /* finished pieces wait at the back of the board */
 for(let i=0;i<m.done.length;i++){const x=58+i*62;shadow(x,150,26,4);rice(x,139,1,.5,0);fish(x+m.done[i]*7,129,.5)}
 const top=m.mode==='top',u=clamp(m.pr/4,0,1),x=160+(m.sq>0&&!top?m.sd*-2*m.sq:0),y=84;shadow(160,110,60,7);rice(x,y,u,1,m.sq);
 if(!top&&!G.over){const E=m.sq>0&&m.sd<0?m.sq:0,F=m.sq>0&&m.sd>0?m.sq:0;mitt(g,46+E*30,62,'y');mitt(g,228-F*30,62,'y',1);const b=Math.round(Math.abs(Math.sin(now/130))*4);for(const[k,a]of[['e',30],['f',290]]){const on=m.key===k;if(on){g.globalAlpha=.4;disc(g,a,40-b,25,'#fff3a0');g.globalAlpha=1}keycap(g,k,a,40-b,on)}for(let i=0;i<4;i++){R(g,'#2e1422',128+i*17,24,14,8);R(g,i<m.pr?'#7ed04a':'#6a4a3c',130+i*17,26,10,4)}}
 if(top&&!G.over){const dr=m.drop>=0,X=160+(dr?m.x0:wrapX())*96,Y=26+(dr?m.drop*m.drop*36:0);g.globalAlpha=.6;for(let j=0;j<4;j++)R(g,'#ffffff',159,42+j*7,2,4);g.globalAlpha=1;fish(dr?X+(160+m.x0*24-X)*m.drop:X,Y,1)}
 if(G.slip>0)for(let i=0;i<6;i++)R(g,'#ffffff',118+i*16,70+(i*11)%30,6,3);ticks(g,G.n,m.pc,163)}
/* the farm by hand is in 10a */
/* E and F in turn. Returns true if it was the right one */
function farmTurn(k){const m=G.m;k=m.key;m.key=k==='e'?'f':'e';m.sd=k==='e'?-1:1;m.sw=1;return true}
/* ── pictures ── */
const FG=['#8ac85a','#5a9a3c','#b8e884'],LV=['#58a84a','#2c6a30','#a0dc78'],LV2=['#7cc04a','#40802c','#c0f088'],VINE=['#6a9a3c','#3c6424','#a8d06c'];
/* roots as they stand in the ground, leaves up. 80 by 140, the soil line at 62 */
/* the same drawing, bigger */const hdZ=(id,w,h,z,f)=>hdMade('tool'+id+'z'+z,Math.ceil(w*z),Math.ceil(h*z),g=>f((p,c,r=10,l=1)=>part(g,p,c,r*z,l,z)));
const rootUp=(z=1)=>{const d=TH.ing[G.item],n=d.n,c=d.c;return hdZ('rootup'+n,80,140,z,p=>{
 if(n==='carrot'){for(const a of[-22,-12,0,12,22])p(tube([40,62,40+a*.5,38,40+a,14+Math.abs(a)*.5],2.6),LV,2);for(const[a,b]of[[-24,18],[-15,12],[0,6],[15,12],[24,18],[-10,28],[10,28]])p(ov(40+a,b+6,6,8,a*.03),LV,4);p(curve(24,66,26,58,40,56,54,58,56,66,52,92,44,118,40,132,36,118,28,92,24,66),c,14);for(const[y,x]of[[74,30],[84,42],[96,34]])p(tube([x,y,x+9,y],.9),[c[1],c[1],c[0]],1,0)}
 else if(n==='radish'){for(const a of[-24,-10,8,24])p(curve(40,64,38+a*.4,40,30+a,24,34+a,8,44+a,12,46+a*.8,34,42,64),LV,6);p(curve(24,68,26,58,40,56,54,58,56,68,55,100,48,120,40,130,32,120,25,100,24,68),c,14);p(curve(25,66,28,58,40,56,52,58,55,66,40,70,25,66),['#d8ecb4','#a8c878','#f4ffdc'],5,0)}
 else if(n==='scallion'){for(const[a,b]of[[-12,0],[0,-8],[12,2]]){p(tube([40+a*.5,70,40+a*.8,40,40+a*1.7,10+b],4.6),LV2,4);p(tube([40+a*.5,66,40+a*.5,104],5),['#fbfdf2','#c4d0a8','#ffffff'],5);for(let i=0;i<4;i++)p(tube([40+a*.5,104,34+a*.5+i*4,114],.9),['#e8dcc0','#b0a080','#ffffff'],1,0)}}
 else{for(const a of[-18,-6,8,20])p(tube([40,66,40+a*.4,40,40+a,10+Math.abs(a)*.4],3.4),LV2,3);p(curve(40,56,34,64,16,76,14,94,24,110,40,113,56,110,66,94,64,76,46,64,40,56),c,17);for(const a of[-12,0,12])p(tube([40+a*.3,64,40+a,84,40+a*.6,108],.8),[c[1],c[1],c[0]],1,0);for(let i=0;i<6;i++)p(tube([32+i*3,112,30+i*4,122],.8),['#b89868','#8a6a40','#e0c898'],1,0)}})};
const hang=(n,ripe,c,z=1)=>hdZ('hang'+n+ripe,60,66,z,p=>{
 if(n==='tomato'){const k=ripe?c:['#a8cc6a','#6c943c','#dcf4a8'];p(tube([30,4,30,16],2),VINE,2);p(ov(30,36,ripe?21:16,ripe?19:15),k,ripe?19:14);p(poly(30,14,18,18,26,20,22,28,30,22,38,28,34,20,42,18),LEAF,3)}
 else if(n==='cucumber'){if(ripe){p(tube([30,4,30,10],2),VINE,2);p(tube([30,14,28,36,32,58],9),c,9);for(let i=0;i<5;i++)p(ov(26+(i%2)*7,20+i*8,1.4,1.4),[c[2],c[2],c[2]],1,0)}else{p(tube([30,4,30,16],2),VINE,2);p(tube([30,18,31,34],4),['#b4dc84','#7aa84c','#e0f8bc'],4);for(let i=0;i<5;i++)p(ov(31+Math.cos(i*1.257)*6,40+Math.sin(i*1.257)*5,4.4,3.8),['#ffd84f','#d09a1c','#fff6b0'],2)}}
 else{p(tube([30,4,30,14],2.4),VINE,2);if(ripe)p(curve(20,18,40,18,46,38,44,58,30,64,16,58,14,38,20,18),c,16);else p(curve(23,18,37,18,40,30,38,42,30,46,22,42,20,30,23,18),['#cfe0a8','#90a868','#f0fcd0'],10);p(poly(30,10,16,16,22,20,20,28,28,22,32,28,36,21,42,24,40,16),LEAF,4)}});
const bloomS=(open,k)=>hdTool('hbloom'+open+k,56,66,p=>{const C=[['#f08ab8','#b04c80','#ffd0e4'],['#fff6e8','#d0c0a8','#ffffff'],['#b48ae8','#7450ac','#e0ccff']][k%3];p(tube([28,64,28,26],2.2),LV2,2);p(ov(20,50,8,4,.5),LV2,3);p(ov(36,46,8,4,-.5),LV2,3);if(open){for(let i=0;i<6;i++){const a=i*1.047;p(ov(28+Math.cos(a)*11,22+Math.sin(a)*10,9,7.4,a),C,6)}p(ov(28,22,6,5.4),['#ffd23a','#c88a1a','#fff3a0'],5)}else{p(curve(20,32,20,20,28,10,36,20,36,32,28,38,20,32),C,7);p(curve(19,34,22,24,28,30,34,24,37,34,28,40,19,34),LV2,4)}});
const p2=(g,x0,y0,x1,y1,c)=>{const n=Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))/2)||1;for(let i=0;i<=n;i++)R(g,c,x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,3,3)};
const farmShine=(g,x,y,now)=>{for(let i=0;i<10;i++){const a=i*.628+now/500,r=44+Math.sin(now/120+i)*5;R(g,i%2?'#ffe23a':'#ffffff',x+Math.cos(a)*r,y+Math.sin(a)*r*.7,4,4)}};
/* which dish gets which job. The rest keep the jobs they had */
const LYR=(k,c)=>({v:[k,c]}),SW={halo:[LYR('bean',['#8a4438','#4f201c','#c07868']),LYR('cube',['#6cc05c','#34803c','#b8ec88']),LYR('ice',['#e4f6fc','#a4c8dc','#ffffff']),LYR('dome',['#9a68cc','#5c3488','#cca4f0']),LYR('slab',['#f4bc48','#b06a1a','#ffe698'])],
 mango:[LYR('slab',['#c88a48','#885020','#ecbc80']),LYR('dome',['#fff8e8','#d8c8a8','#ffffff']),LYR('cube',['#ffb52e','#c07410','#ffe48a']),LYR('dome',['#fff8e8','#d8c8a8','#ffffff'])],
 pats:[LYR('ice',['#e4f6fc','#a4c8dc','#ffffff']),LYR('ice',['#eef8fc','#b4d0e0','#ffffff']),LYR('bean',['#8a4438','#4f201c','#c07868']),LYR('cube',['#f4e4c8','#bca47c','#fffaf0'])],
 dora:[LYR('slab',['#c98540','#8a5220','#eeb870']),LYR('dome',['#7a3a33','#4f201c','#a55a4e']),LYR('slab',['#c98540','#8a5220','#eeb870'])],
 anmi:[LYR('cube',['#cfeef6','#8fc4d6','#ffffff']),LYR('bean',['#7a3a33','#4f201c','#a55a4e']),LYR('cube',['#ffb060','#c06c20','#ffdcb0']),LYR('dome',['#fbf6ea','#cfc2a4','#ffffff'])],
 bibim:[LYR('dome',['#f6f2e4','#c8c0a8','#ffffff']),LYR('bean',['#8a4430','#5a2618','#b86a48']),LYR('cube',['#7cc24a','#3f7d2c','#c8f08a']),LYR('egg',['#fffdf6','#d4cdbc','#ffffff'])]};
const MGPAN={caramel:['tilt','Swirl the caramel round the mold','mold'],'kwek-kwek':['turn','Keep the eggs rolling','orange'],takoyaki:['turn','Turn the octopus balls','tako'],pajeon:['tilt','Spread out the batter','pan'],okonomiyaki:['tilt','Spread out the batter','pan']};
const MGWRAP={'raw lumpia':['wrap','Wrap the lumpia','lumpia'],'raw turon':['wrap','Wrap the banana','turon'],'raw gyoza':['fold','Pleat the gyoza','gyoza'],'dango skewers':['skewer','Thread the dumplings','dango'],'fish cake skewers':['skewer','Thread the fish cakes','eomuk']};
const MGPOT={};
const MGEND={Gimbap:['wrap','Fill and roll the gimbap','gimbap'],'Salmon sushi':['sushi','Make the sushi','sushi'],'Strawberry daifuku':['fold','Wrap the strawberry','ball',['#fff4f4','#d8c0c8','#ffffff']],'Halo-halo':['stack','Build up the layers','glass','halo'],'Mango float':['stack','Layer the cream and mango','plate','mango'],Patbingsu:['stack','Pile up the shaved ice','plate','pats'],Dorayaki:['stack','Sandwich the sweet beans','plate','dora'],Anmitsu:['stack','Fill the bowl in layers','glass','anmi'],Bibimbap:['stack','Lay out the toppings','plate','bibim']};
const mgN=(t,L,lv)=>({roll:2,fold:L.notes+1+(lv>3?1:0),turn:6,tilt:1,pound:L.beat+3,skewer:3,sushi:3})[t]||1;
/* put the new jobs in front of, or in place of, the old ones */
function mgJobs(kind,list,d,L){if(S.tut)return list;const j0=list[0],mk=([t,title,look],l=3)=>({...j0,t,title,look,skin:'',n:mgN(t,L,l)}),nm=d&&TH.out[d]?.n;
 if(kind==='pan'&&MGPAN[nm]){const w=MGPAN[nm],a=mk(w,levelOf(d));if(w[0]==='turn'||nm==='caramel')return[a];return[a,{...j0,t:'flip',skin:'',n:1}]}
 if(kind==='pot'||kind==='pan'){const w=MGPOT[nm];if(w)return[mk(w),{...j0,n:1}]}
 return list}
function mgEnd(h,list,L){const r=TH.menu.find(q=>h===PLATE+q.k),w=r&&MGEND[r.n];if(!w||S.tut)return list;const[t,title,look,x]=w,a=t==='stack'?{t,title,look,skin:SW[x],n:SW[x].length,c:SW[x][0].v[1],item:h}:{t,title,look,n:mgN(t,L,r.lv),c:Array.isArray(x)?x:['#e9e2d0','#cfc6b0','#ffffff'],item:h};return t==='stack'&&r.n!=='Bibimbap'?[a]:[a,list[list.length-1]]}
const HOW={chop:'Swipe down along the dotted line, or press E',beat:'Rub left and right, or press E fast',stir:'Drag round in circles, or press the yellow arrow',flip:'Press E when the marker reaches the yellow stripe',pour:'Hold E to pour. Let go at the green line',notes:'Press E when it reaches the ring',grip:'Keep E held down until your teammate is done',bite:'Step 1 of 3: Hold E, and let go in the green',...Object.fromEntries(Object.entries(MGSAY).map(([k,v])=>[k,v[0]]))};
const HOWT={chop:'Swipe down along the dotted line',beat:'Rub left and right, quickly',stir:'Drag round in circles',flip:'Tap when the marker reaches the yellow stripe',pour:'Hold to pour. Let go at the green line',notes:'Tap when it reaches the ring',grip:'Keep holding until your teammate is done',bite:'Step 1 of 3: Hold, and let go in the green',...Object.fromEntries(Object.entries(MGSAY).map(([k,v])=>[k,v[1]]))};
const ACT={duo:'Now!',chop:'Cut',flip:'Flip',pour:'Hold to pour',beat:'Go!',notes:'Now!',stir:'',grip:'Hold',bite:'Cast',roll:'Press tight',turn:'Turn',pound:'Pound',skewer:'Push',stack:'Drop',wrap:'Drop',sushi:'Press'};
const VERBS={shave:'crank',whisk:'whisk',shape:'knead',marinate:'rub',bread:'rub'};
const coarse=()=>matchMedia('(pointer:coarse)').matches;
/* the level of the dish a part belongs to: this chef's own dish if it uses the part, or the easiest one that does */
const levelOf=x=>{const uses=r=>r.k.includes(x)||cooks(r).some(c=>c.d===x||c.c.includes(x)),m=TH.menu[pick];return(uses(m)?m:TH.menu.find(uses)||m).lv};
/* ───────── the last touch before serving, one that suits each dish ─────────
   [what to do, title, look, colours (main, dark, light)]. shake: E and F in turn. top: drop it on the ring. pour: over the dish, dip: into a small bowl, soup: into the bowl */
const G1=['#7cc04a','#3f7a2c','#d4f0a0'],SES=['#f3e2b4','#b8965a','#fffbe8'],HON=['#e8a02a','#a8641a','#ffdf80'],SOY=['#6a3418','#34160a','#b06a3a'],MILK=['#fff6e2','#d8c8a8','#ffffff'],SCAL=['top','Top it with green onion','ring',G1],SEED=['shake','Sprinkle on sesame seeds','fine',SES];
const FINISH={
 'Ensaladang mangga':[['top','Add sliced red onion','onion',['#b8488a','#7a2458','#f6c4e0']]],'Kwek-kwek':[['pour','Pour the spiced vinegar dip','dip',['#b06a2c','#6e3a14','#e8a860']]],Lumpia:[['pour','Pour the sweet chili dip','dip',['#e8502a','#a02818','#ff9a70']]],
 Ukoy:[['pour','Pour the vinegar dip','dip',['#b06a2c','#6e3a14','#e8a860']]],"Tokwa't baboy":[SCAL,['shake','Crack some black pepper','fine',['#4a3a34','#241814','#8a7668']]],
 Sinigang:[['top','Add the leafy greens','leaf',G1]],'Chicken inasal and rice':[['top','Add calamansi halves','citrus',['#e8d23a','#5a9a34','#fffbc0']]],'Adobo and rice':[['shake','Scatter crispy fried garlic','chunk',['#e0a040','#9a5c18','#ffd890']]],
 'Pancit bihon':[['top','Add calamansi halves','citrus',['#e8d23a','#5a9a34','#fffbc0']]],'Kare-kare':[['shake','Scatter crushed peanuts','chunk',['#dca860','#94602a','#ffe0a4']],['top','Add the leafy greens','leaf',G1]],
 'Halo-halo':[['pour','Pour the milk over the ice','over',MILK]],'Mango float':[['shake','Dust with graham crumbs','fine',['#c88a48','#885020','#ecbc80']]],'Ginataang bilo-bilo':[['pour','Pour in the coconut cream','soup',MILK]],
 Turon:[['pour','Drizzle on the caramel','over',HON]],'Leche flan':[['pour','Pour on the caramel','over',['#c8701a','#7a3a0c','#f8b050']]],
 'Oi-muchim':[SEED],'Eomuk skewers':[['pour','Ladle in the hot broth','soup',['#ecd698','#b89c50','#fff8d8']]],Pajeon:[SEED],Tteokbokki:[SCAL],Gimbap:[SEED],
 'Kimchi fried rice':[['shake','Crumble on roasted seaweed','flake',['#2f6a44','#143a26','#6aac78']]],'Kimchi jjigae':[SCAL],Jjajangmyeon:[['top','Add cucumber strips','strip',['#a8d870','#4a8a3a','#ecfcc4']]],'Bulgogi and rice':[SEED],Bibimbap:[['pour','Add the chili paste sauce','over',['#d83a20','#8a1c14','#ff8a60']],SEED],
 Patbingsu:[['shake','Dust with roasted soybean powder','fine',['#e4c078','#a88040','#fff0bc']]],Hwajeon:[['pour','Drizzle on the honey','over',HON]],Bungeoppang:[['shake','Dust with a little sugar','fine',['#ffffff','#d0d4e0','#ffffff']]],Hotteok:[['shake','Scatter chopped nuts and seeds','chunk',['#c08a50','#7a4a20','#f0c890']]],Yakgwa:[['pour','Pour on the honey and ginger syrup','over',HON]],
 Edamame:[['shake','Rub it with salt','fine',['#ffffff','#c8d0dc','#ffffff']]],'Miso soup':[SCAL],Gyoza:[['pour','Pour the soy and vinegar dip','dip',SOY]],Mandu:[['pour','Pour the soy and vinegar dip','dip',SOY]],Onigiri:[['shake','Sprinkle on sesame seeds','fine',['#f0dcae','#b89858','#ffffff']]],Suman:[['shake','Dust with a little sugar','fine',['#ffffff','#d0d4e0','#ffffff']]],'Agedashi tofu':[['top','Add grated radish','mound',['#fbfaf2','#c4ccc8','#ffffff']]],Takoyaki:[['pour','Drizzle on the mayo','over',['#fff2c4','#d4b878','#ffffff']],['shake','Scatter bonito flakes','flake',['#e8a884','#a8644a','#ffe0cc']]],
 Okonomiyaki:[['shake','Sprinkle on green seaweed','fine',['#3f8a3a','#1f5222','#8ac86a']]],'Salmon sushi':[['top','Add wasabi and pickled ginger','wasabi',['#9ccc5a','#5a8a34','#dcf4a4']]],Ramen:[SCAL],Oyakodon:[SCAL],'Katsu curry':[['top','Add red pickles','pickle',['#d8342e','#8a1820','#ff9080']]],
 Kakigori:[['pour','Pour the strawberry syrup over','over',['#e8344a','#a01428','#ff96a4']]],'Strawberry daifuku':[['shake','Dust with rice flour','fine',['#ffffff','#dcd8e4','#ffffff']]],Anmitsu:[['top','Add cherries','cherry',['#e0243a','#8a1028','#ff90a0']]],Dorayaki:[['shake','Dust with matcha','fine',['#8ab844','#54802a','#cce890']]],'Mitarashi dango':[SEED]};
function finishJobs(h,L){const r=TH.menu.find(q=>h===PLATE+q.k);return(FINISH[r.n]||[SCAL]).map(([t,title,look,c])=>t==='pour'?{t,title,skin:look,c,item:h}:t==='shake'?{t:'beat',title,skin:'shake',look,c,n:L.beat+(r.lv>2?3:2),item:h}:{t:'notes',title,skin:'top',look,c,n:L.notes-1+Math.max(0,r.lv-3),item:h})}
/* one piece of a topping */
const toppingArt=(k,c)=>hdTool('top'+k+c[0],44,36,p=>{const O=(x,y,a,b,w=c,q=9)=>p(ov(x,y,a,b),w,q),dk=['#fdfdf0',c[1],'#ffffff'];
 if(k==='ring'){for(const[x,y]of[[11,12],[28,9],[20,23],[35,24]]){O(x,y,8,6,c,3);O(x,y,3.6,2.4,['#eefad0','#a8cc74','#ffffff'],2)}}
 else if(k==='onion'){O(22,18,20,13,c,3);O(22,18,16,10,['#fff4fa','#e0b0cc','#ffffff'],3);O(22,18,11,7,c,3);O(22,18,8,4.6,['#fff4fa','#e0b0cc','#ffffff'],3)}
 else if(k==='leaf'){p(tube([20,34,22,18],2),['#cfe89a','#7aa850','#f0ffc8'],2);for(const[x,y,a]of[[13,15,-.6],[31,13,.6],[22,9,0]])p(ov(x,y,8,12,a),c,8)}
 else if(k==='citrus'){O(22,18,18,15,['#5a9a34','#2f6420','#a8dc6a'],4);O(22,17,14.5,11.5,['#fffbe0','#d8d08a','#ffffff'],2);for(let i=0;i<6;i++){const a=i*1.047;p(ov(22+Math.cos(a)*7.4,17+Math.sin(a)*5.8,3.6,3),['#f4dc4a','#c4a020','#fffbb0'],3,0)}}
 else if(k==='flan'){p(rr(4,10,36,22,5),c,7);p(rr(4,6,36,10,5),['#b8601a','#7a340c','#f0a850'],4)}
 else if(k==='mound'){p(curve(3,30,6,16,16,6,24,5,34,9,41,22,41,31,22,35,3,30),c,14);for(const x of[12,20,28])p(tube([x,28,x+5,14],1.1),['#dfe4dc','#b4bcb4','#ffffff'],1,0)}
 else if(k==='wasabi'){O(14,20,11,10,c,10);for(const[x,y]of[[28,24],[33,17],[26,14]])p(ov(x,y,10,6,-.4),['#f8b4b0','#c4706c','#ffe4e0'],5)}
 else if(k==='pickle'){for(const[x,y]of[[8,10],[24,6],[15,20],[30,20]])p(rr(x-5,y-3,13,11,3),c,5)}
 else if(k==='cherry'){p(tube([22,18,27,5,34,2],1.4),['#6a9a3a','#3f6420','#a8d870'],2);O(21,23,12,11,c,11)}
 else for(const a of[-9,-3,3,9])p(tube([6,18+a,38,14+a*.8],2.4),c,3)});
/* spots on the plate for toppings, in the order they fill */
const SPOTS=[[160,98],[136,106],[184,106],[150,116],[172,116],[160,108],[142,96],[178,96]],potato=(i,s)=>{const a=i*2.4,r=Math.sqrt((i*7%s+.5)/s);return[160+Math.cos(a)*r*46,108+Math.sin(a)*r*19]};
/* returns true if it drew the job */
function drawFinish(g,q,T,shadow){
 const u=G.t==='pour'?G.v:G.i/G.n,plateAt=(x,y)=>{shadow(x+76,y+106,90,10);stamp(g,hdDish(G.item),x,y)};
 if(G.t==='beat'){const s=G.key==='f'?-1:1,j=G.hit>0?1:0,look=G.look,W=look==='fine'?2:look==='chunk'?5:7,H=look==='fine'?2:look==='chunk'?4:3,N=look==='fine'?64:look==='chunk'?15:14,m=Math.round(u*N),SP=foodSpots(G.item,N,look==='fine'?5:look==='chunk'?11:12,look==='fine'?2:4);plateAt(84,50);
  const bit=(i,x,y)=>{if(look!=='fine')R(g,'#2e142290',x-1,y+1,W+2,H+1);R(g,q[i%5===0?1:i%3?0:2],x,y,W,H);if(look!=='fine')R(g,q[2],x,y,W-2,1)};
  for(let i=0;i<m;i++){const[x,y]=SP[i]||SP[0];bit(i,84+x-(W>>1),50+y-(H>>1))}
  for(let i=0;i<(j?20:5);i++)bit(i,150+s*14+(i*17)%28-14,46+(i*11+Math.floor(T*160))%46);
  if(look==='fine')stamp(g,hdTool('shaker'+q[0],48,62,p=>{p(rr(6,2,36,40,8),['#f4f8fc','#a8b4c8','#ffffff'],8);p(rr(9,14,30,16,3),q,5,0);p(rr(4,40,40,14,6),STEEL,5);for(const x of[14,24,34])p(ov(x,54,2,1.6),['#4a4452','#2a2430','#6a6474'],1,0)}),126+s*14,-8+j*7);
  else{const y=-18+j*7;stamp(g,hdTool('scoop'+q[0]+look,118,70,p=>{p(tube([54,46,112,8],5),WOOD,6);p(ov(34,52,30,15),WOOD,9);for(let i=0;i<13;i++){const x=16+(i*13)%38,z=40+(i*7)%13;p(look==='chunk'?ov(x,z,4,3.4):ov(x,z,6,2.6,i),q,3)}}),114+s*14,y)}
  return'keys'}
 if(G.t==='notes'){const j=G.hit>0,done=G.notes.filter(o=>o.r>0).length;plateAt(84,50);drawTopping(g,G.item,G.look,q,done/G.n,j?7:0);return true}
 /* pour */
 const dip=G.skin==='dip',soup=G.skin==='soup',n=Math.round(u*60);plateAt(dip?40:64,36);let bx=140,y=100;
 if(dip){bx=214;y=126;shadow(214,150,34,6);stamp(g,hdTool('dipbowl',72,46,p=>{p(curve(3,12,6,34,24,43,36,44,48,43,66,34,69,12,3,12),['#fbf6ea','#b4a894','#ffffff'],9);p(ov(36,13,33,11),['#fffdf6','#c8bca8','#ffffff'],3);p(ov(36,14,28,8),['#d8ccb8','#a89a84','#efe6d4'],9,0)}),178,108);if(u>.03){const w=12+u*16;disc(g,214,124-u*3,w,q[1],.3);disc(g,214,123-u*3,w-1,q[0],.29);R(g,q[2],204,120-u*3,12,1)}}
 else if(soup){const w=8+u*42;g.globalAlpha=.8;disc(g,140,97,w,q[0],.34);g.globalAlpha=1;for(let i=0;i<8;i++)R(g,q[2],140-w*.6+(i*w*.17),94+(i*5)%9,Math.max(2,w*.14),1)}
 else{const tall=/Kakigori/.test(TH.menu.find(r=>G.item===PLATE+r.k)?.n),P=i=>[Math.round((tall?120:100)+i*(tall?.1:.21)),Math.round((tall?84:95)+Math.sin(i*.105)*(tall?10:12))],m=Math.round(u*400);for(let i=0;i<m;i++){const[x,yy]=P(i);R(g,q[1],x-1,yy,6,5)}for(let i=0;i<m;i++){const[x,yy]=P(i);R(g,q[0],x,yy,4,3)}for(let i=0;i<m;i+=3){const[x,yy]=P(i);if(i%18<9)R(g,q[2],x,yy,2,1)}[bx,y]=P(m)}
 if(G.hold){R(g,q[1],bx-4,44,8,y-44);R(g,q[0],bx-3,44,6,y-44);R(g,q[2],bx-2,44,2,y-44)}
 stamp(g,hdTool('saucejug'+q[0],72,60,p=>{p(curve(50,14,70,8,70,34,50,36),['#f4f0e6','#b0a898','#ffffff'],4);p(curve(10,10,36,4,58,10,60,34,42,48,30,58,16,50,4,34,10,10),['#fbf6ea','#b4a894','#ffffff'],14);p(ov(34,13,22,6),q,5,0);p(poly(16,46,32,46,29,58,20,58),q,4,0)}),bx-24,-8);
 return'bar'}
