/* Not used in the game now. The first Feast places for Japan (the sushi river) and the Philippines (one long table), kept in case we want them later */
const fitJ=g=>{const k=2,SH=-54;nightSky(g);pave(g,k,70);
 const Q=[[100,126,540,126],[540,126,566,152],[566,152,566,302],[566,302,540,328],[540,328,100,328],[100,328,74,302],[74,302,74,152],[74,152,100,126]];
 for(let y=100;y<358;y++)for(let x=40;x<600;x++){let d=99;for(const s of Q)d=Math.min(d,dseg(x,y,s));if(d<21)R(g,d<16?mixC('#58acc0','#1c5480',clamp(Math.round((16-d)/16*5+B(x&255,y)*.9)/5,0,1)):d<17.2?'#2c3450':d<20?((x*3+y*5)%23<2?'#6c6a7c':'#a8a6b6'):'#54525f',x,y,1,1)}
 /* a warm timber kitchen floor inside the river: flat, all of it can be walked on */
 for(let y=132;y<318;y++)for(let x=80;x<560;x++){let d=99;for(const s of Q)d=Math.min(d,dseg(x,y,s));if(d<23)continue;const r=Math.floor((y-172)/9),e=d<25.4;R(g,e?'#5c3a30':(y-172)%9===0?'#7a5040':((x+r*37)%74===0?'#7a5040':rn(((x+r*31)>>3)*3+r*17)<.16?'#c09070':r%2?'#a87458':'#b07c5e'),x,y,1,1)}
 env(g,F,X=>{const M=X.M,S=[],A=(y,f)=>S.push([y,f]);
  g.save();g.translate(0,SH);[48,184,320,456,592].forEach((x,i)=>M.inn(x,126,i%2));g.restore();
  for(const x of[116,376,524])M.maple(x,80,['#ff9cc0','#b84c7c','#ffdcec']);
  for(const[x,y,i,f]of[[226,134,0,0],[474,120,1,1],[232,320,1,0],[392,336,0,1],[530,316,0,0],[76,178,1,0],[562,280,0,1]])koi5(X,x,y,i,f);
  for(const[x,y,f]of[[112,134,1],[350,118,0],[522,136,1],[78,288,0],[564,178,1],[122,320,0],[268,335,1],[508,336,0],[418,320,1]])lily5(X,x,y,f);
  for(let i=0;i<30;i++)R(g,'#c8eef4b0',(100+rn(i)*440)|0,(i%2?126:328)+(rn(i+5)-.5)*22,8+rn(i+2)*10,1);
  const ctr=(id,x,y,w)=>X.pl(id,w,20,x,y,(p,q)=>{p(rr(1,8,w-2,12,2),['#8a5434','#4c2814','#b88058'],2);p(rr(1,0,w-2,12,3),['#ecc890','#a87c48','#fff0cc'],2);X.TX.wood(q,2,2,w-4,8,5)});
 
  const cv=(x,y)=>X.pl('fV',18,82,x,y,(p,q)=>{p(rr(1,8,16,73,3),['#8a5434','#4c2814','#b88058'],2);p(rr(1,0,16,72,3),['#ecc890','#a87c48','#fff0cc'],2);X.TX.wood(q,2,2,14,68,5,1)});A(180,X=>{cv(30,198);cv(592,198)});
 
 
 
  /* the big tuna */
  A(274,X=>{g.save();g.translate(31,55);(X=>{tsh(g,106,213,164,12);X.pl('tnS',162,56,108,163,(p,q)=>{p(rr(3,36,156,19,3),['#8a5434','#4c2814','#b88058'],3);X.TX.wood(q,4,38,154,16,3);p(rr(1,20,160,20,4),['#ecc890','#a87c48','#fff0cc'],3);X.TX.wood(q,3,22,156,16,3);p(rr(137,22,20,15,2),['#fff8ec','#b8a890','#ffffff'],1);p(curve(139,30,141,25,150,24,156,29,152,34,143,35,139,30),['#ff8a5c','#d05024','#ffd0ac'],2);for(const v of[144,148,152])p(tube([v,26,v-2,33],.8),['#ffe0c8','#ffe0c8','#ffffff'],0,0);p(poly(112,18,132,3,127,19,132,34),['#5a6c94','#28344f','#94a8d0'],2);p(curve(5,19,16,10,40,5,76,7,104,13,117,18,104,25,76,31,40,32,16,28,5,19),['#5a6c94','#28344f','#94a8d0'],6);p(curve(7,21,20,25,48,26,82,25,104,22,82,29,48,31,20,28,7,21),['#dce4f0','#94a0b8','#ffffff'],2);p(poly(48,6,60,-1,64,7),['#f0c040','#a87818','#fff0a0'],1);p(curve(68,7,86,9,86,28,68,31,64,19,68,7),['#d83848','#8a1828','#ff8c94'],3);disc(q,16,18,2.6,'#1c2438');disc(q,16,18,1.2,'#ffffff')})})(X);g.restore()});
 A(275,X=>{g.save();g.translate(31,55);(X=>X.pl('lk2',56,10,148,175,p=>{p(poly(12,2,50,3,55,7,12,7),['#e4ecf8','#8c98b0','#ffffff'],2);p(rr(0,2,14,5,2),DK3,1)}))(X);g.restore()});
 
  A(274,X=>{g.save();g.translate(92,-10);(X=>{tsh(g,246,278,164,12);X.pl('fR4',162,44,247,240,(p,q)=>{p(rr(3,22,156,21,3),['#8a5434','#4c2814','#b88058'],3);X.TX.wood(q,4,24,154,18,4);p(rr(1,4,160,22,4),['#ecc890','#a87c48','#fff0cc'],3);X.TX.wood(q,3,6,156,18,3);for(let i=0;i<3;i++){p(rr(89+i*23.5,7,21,16,1),['#d8c070','#94782c','#f8ecb0'],1);for(let k=0;k<6;k++)R2(q,'#b09440',91+i*23.5+k*3.2,8,1,14)}p(ov(23,14,19,8.6),['#c8935a','#7c4e2a','#f0c890'],3);p(ov(23,12.4,15.6,5.6),['#fffaf4','#d8ccc0','#ffffff'],3);
    p(rr(44,6,42,18,3),['#b8dcec','#5c8ca8','#f0fcff'],2);[['#ff8a5c','#d05024','#ffd0ac'],['#d83848','#8a1828','#ff8c94'],['#ffb08c','#e0643c','#fff0e4'],['#6cc04a','#2f7428','#c4f090']].forEach((c,i)=>{p(rr(47+(i%2)*19,8+(i>>1)*7,17,5.4,2),c,1)})})})(X);g.restore()});
  A(196,X=>{g.save();g.translate(-152,-15);(X=>sink5(X,322,211))(X);g.restore()});
  /* rolling board: seaweed, bamboo mat, roll */
  A(196,X=>{g.save();g.translate(-158,-22);(X=>{tsh(g,394,213,66,12);X.pl('rl5',64,44,396,175,(p,q)=>{p(rr(3,22,58,21,3),['#8a5434','#4c2814','#b88058'],3);X.TX.wood(q,4,24,56,18,4);p(rr(1,4,62,22,4),['#ecc890','#a87c48','#fff0cc'],3);p(rr(5,7,30,16,1),['#d8c070','#94782c','#f8ecb0'],2);for(let i=0;i<9;i++)R2(q,'#94782c',7+i*3,8,1,14);p(rr(8,10,24,9,4),['#2c4438','#0e1c16','#5a7c68'],3);for(const v of[41,51]){p(rr(v-4,13,9,8,2),['#2c4438','#0e1c16','#5a7c68'],2);p(ov(v+.5,12.6,4.4,3.4),['#fffaf4','#d0c8bc','#ffffff'],1);R2(q,'#5cb03c',v-.5,11.4,2.4,2.4)}})})(X);g.restore()});
  /* stove: edamame and miso soup */
  A(196,X=>{g.save();g.translate(-132,-22);(X=>{tsh(g,470,213,62,12);X.pl('sv5',60,54,472,165,(p,q)=>{p(rr(2,24,56,29,3),['#6a6476','#2c2836','#aaa4b8'],4);p(rr(1,20,58,8,2),['#8a8494','#4a4456','#c4bed0'],2);for(const v of[16,43])for(let i=0;i<4;i++)R2(q,i%2?'#ffd050':'#ff8a2c',v-8+i*4,34,3,3);p(rr(5,42,50,7,2),['#4a4456','#221c2c','#7a7488'],1);for(const[v,c]of[[16,['#74bc48','#34702c','#c8f090']],[43,['#c8873c','#7c4a1c','#ecc078']]]){p(rr(v-12,8,24,15,4),['#4b4450','#1c1822','#8a8494'],3);p(ov(v,9,12,5),['#7a7488','#3a3446','#b8b2c4'],1);p(ov(v,9,9,3.4),c,2);for(let i=0;i<7;i++)R2(q,v<20?c[i%2?1:2]:['#fffaf4','#2f5c40','#6cc04a'][i%3],v-7+rn(i)*13,7+rn(i+4)*4,2.4,1.6)}});})(X);g.restore()});
  /* drink stand: yuzu soda and matcha */
  A(104,X=>stall(g,X,42,104,'#e2543c',['Takoyaki','Gyoza','Mitarashi dango'],X.FK[2],T0,1));A(105,X=>stall(g,X,598,104,'#4ab0a0',['Dorayaki','Taiyaki','Strawberry daifuku'],X.FK[4],T0,2));
  A(146,X=>planter(X,19,148,['#7aa4f0','#3c5cb0','#c8dcff'],8));A(320,X=>planter(X,24,318,['#f08cb0','#a84c70','#ffd0e0'],7));A(356,X=>M.slamp(20,357));A(357,X=>X.kitty(48,357,0));A(318,X=>planter(X,621,318,['#ffb060','#b86820','#ffe0b0'],6));A(356,X=>X.dog(608,356,0));A(357,X=>{for(const[x,i]of[[92,0],[548,1]])bush5(X,x,358,i)});
  
  /* guests sit right by the water, each on a cushion with a small lacquer tray */
  [156,216,282,344,410,470].forEach((x,i)=>{A(94,X=>{X.shad(x,95,12,.24);X.pl('zb7'+i%3,30,11,x-15,87,p=>p(rr(1,1,28,9,4),[['#c84a5c','#74202c','#f08c98'],['#4a78c0','#203c74','#98bcf0'],['#8a5cb0','#4a2c68','#c8a4e8']][i%3],3));});A(96,X=>X.pl('ty7'+i%2,26,13,x+13,86,p=>{p(rr(3,7,3,5,0),['#5a1c18','#2c0c0a','#8c3c34'],0);p(rr(19,7,3,5,0),['#5a1c18','#2c0c0a','#8c3c34'],0);p(rr(1,3,24,5,2),['#a8302c','#5c1412','#e86c60'],1);if(i%2)p(ov(13,3.6,7,2.6),['#fff8ec','#b8a890','#ffffff'],1);else p(rr(9,0,6,5,2),['#6a8a5c','#3c5434','#a0c090'],1)}))});
  /* every spot has its own ground */
  const mat=(id,x,y,w,h,C,wave)=>A(97,X=>X.pl('mj7'+id,w,h,x-w/2,y-h/2,(p,q)=>{p(rr(1,1,w-2,h-2,3),C[0],2);p(rr(5,5,w-10,h-10,2),C[1],0,0);at5(q,()=>{if(wave)for(let j=0;j<4;j++)for(let i=-1;i<w/12;i++){const X0=i*12+(j%2)*6,Y0=6+j*7;for(let a=0;a<3.2;a+=.12)for(const r of[6,3.4])R2(q,C[2][0],X0+6-Math.cos(a)*r,Y0+6-Math.sin(a)*r,1,1)}else for(let i=0;i<w/8;i++)for(let j=0;j<h/8;j++)if((i+j)%2)p(poly(4+i*8,j*8,8+i*8,4+j*8,4+i*8,8+j*8,i*8,4+j*8),C[2],0,0)})}));
  const IV=['#f0e4cc','#b8a480','#fffaf0'],BU=['#3c6cb0','#1c3c70','#88b0e8'],RR=['#b8403c','#6c1c1c','#e88478'],GN=['#5c9468','#2c5838','#a0d0a8'],YY=['#e0b050','#94701c','#fce098'],PP=['#a878c0','#604078','#d8b0f0'];
  mat('a',220,273,174,30,[BU,IV,BU],1);mat('b',420,273,174,30,[RR,IV,RR]);mat('c',170,197,84,24,[GN,IV,GN]);mat('d',270,197,84,24,[YY,IV,YY]);mat('e',370,197,84,24,[RR,IV,['#d87060','#8a2c24','#f0a898']]);mat('f',470,197,84,24,[PP,IV,PP]);
  /* the drink stand, long now */
  A(196,X=>{tsh(g,440,188,60,12);X.pl('dk7',60,52,440,145,(p,q)=>{p(rr(3,29,54,22,3),['#8a5434','#4c2814','#b88058'],3);X.TX.wood(q,4,31,52,19,4);p(rr(1,13,58,20,4),['#ecc890','#a87c48','#fff0cc'],3);X.TX.wood(q,3,15,54,16,3);for(const v of[6,16]){p(rr(v,8,8,14,1.6),['#fff0a0','#d0b040','#ffffff'],2);R2(q,'#ffffff',v+1.4,10,2,4);p(ov(v+6,8,3,3),['#f8c840','#b08018','#fff0a0'],1)}p(ov(34,22,8,5.6),['#4b4450','#1c1822','#8a8494'],2);p(ov(34,20.6,5.6,3.2),['#8cc04a','#4a7c2c','#d0f090'],1);p(rr(45,11,8,13,1.6),['#e8c888','#a07c40','#fff0c0'],1);for(let i=0;i<4;i++)R2(q,'#8a6430',46+i*2,17,1,7);for(let i=0;i<5;i++)p(rr(4+i*10.6,34,9.4,10,0),i%2?['#7a4ca4','#40205c','#b48cdc']:['#fff4e4','#c4b098','#ffffff'],1)})});
  OUT(X,S,[[196],[274,275]])});};

const fitP=g=>{sky(g);g.save();g.translate(0,-58);beach(g);g.restore();for(let y=280;y<H;y++)for(let x=0;x<W;x++)R(g,rn(x*.37+y*1.7)<.07?'#d8b880':'#f0d8a4',x,y,1,1);
 for(const[x,y]of[[10,118],[58,128],[12,250],[62,300],[64,346],[582,170],[630,246],[584,290],[578,340],[238,90],[470,90],[380,92]])tuft5(g,x,y,['#a8d060','#5c8a30']);
 for(let i=0;i<46;i++){const x=rn(i+40)*W,y=88+rn(i+61)*268;if(x>56&&x<584&&y>98)continue;R(g,i%3?'#c8a068':'#fff4d8',x,y,3,1.6)}
 env(g,F,X=>{const FO={
    lum:(x,y)=>X.pl('zl',34,18,x-17,y-9,p=>{for(const[a,b]of[[2,9],[8,11],[14,9],[5,4],[11,4]])p(rr(a,b,16,5.4,2.6),['#e0983c','#94541a','#ffd080'],2)}),
    fish:(x,y)=>X.pl('zf',52,24,x-26,y-12,(p,q)=>{p(poly(39,12,51,3,48,12,51,21),['#a8703c','#5c3418','#dca468'],2);p(curve(2,12,10,4,24,2,38,8,42,12,38,16,24,22,10,20,2,12),['#b87a44','#643a1c','#ecb478'],5);for(const a of[16,22,28])p(tube([a,6,a-3,17],1),['#5c3418','#5c3418','#7a4824'],0,0);R2(q,'#fff6e0',7,9,2.4,2.4);R2(q,'#2a160c',8,10,1.2,1.2)}),
    shr:(x,y)=>X.pl('zs',34,18,x-17,y-9,(p,q)=>{for(const a of[8,17,26]){p(tube([a-4,13,a-5,8,a-1,4,a+4,6],2.8),['#ff8a4c','#c84a1c','#ffd0a0'],2);p(poly(a-6,12,a-2,12,a-6,17),['#e2502c','#94281a','#ff9a78'],0)}}),
    egg:(x,y)=>X.pl('ze',30,14,x-15,y-7,p=>{for(const a of[7,16,25]){p(ov(a,7,5.4,4.6),['#ffffff','#d0c4b8','#ffffff'],1);p(ov(a,7,2.8,2.4),['#f8a02c','#c0681a','#ffd870'],1)}}),
    man:(x,y)=>X.pl('zm',34,16,x-17,y-8,(p,q)=>{for(const a of[9,25]){p(curve(a-8,8,a-5,2,a+4,1,a+8,6,a+5,13,a-4,15,a-8,8),['#ffb83c','#c06c14','#ffe48c'],2);for(let v=0;v<3;v++){R2(q,'#e08c1c',a-4+v*3.4,3,1,9);R2(q,'#e08c1c',a-6,4+v*3.4,12,1)}}}),
    tom:(x,y)=>X.pl('zt',36,16,x-18,y-8,p=>{for(const[a,b]of[[6,9],[14,6],[22,10],[30,7]]){p(ov(a,b,5,4.4),['#e2432c','#94201a','#ff9a80'],1);p(ov(a,b,2.6,2.2),['#ff9a70','#d8502c','#ffd0b0'],0)}}),
    ina:(x,y)=>X.pl('zi',38,24,x-19,y-12,p=>{for(const a of[0,14]){p(tube([a+16,14,a+22,20],1.4),['#fff6e0','#c8b498','#ffffff'],1);p(curve(a+1,8,a+5,2,a+12,2,a+18,8,a+18,14,a+12,16,a+5,14,a+1,8),['#d8782c','#863c10','#ffbc6c'],4);p(tube([a+6,5,a+13,12],.8),['#6a2c0c','#6a2c0c','#8a4418'],0,0)}}),
    egp:(x,y)=>X.pl('zg',40,16,x-20,y-8,p=>{for(const b of[4.5,11])p(curve(3,b,9,b-3.6,22,b-3,36,b-2,38,b,34,b+3,20,b+3.4,8,b+3,3,b),['#6a3c88','#34184c','#ac7ccc'],2)}),
    lime:(x,y)=>X.pl('zc',22,11,x-11,y-5,p=>{for(const a of[5,11,17]){p(ov(a,5.4,3.8,3.8),['#6cb040','#34702c','#c0ec80'],1);p(ov(a,5.4,2.2,2.2),['#ffc84c','#d8902c','#fff0a0'],0)}}),
    dip:(x,y)=>X.pl('zd',17,13,x-8,y-6,p=>{p(ov(8.5,7,8,5.4),['#a8623c','#5c3018','#dc9c70'],2);p(ov(8.5,5.6,5.8,3.2),['#5a2a1c','#34140c','#8a4a34'],1)})};FO.tom=(x,y)=>X.pl('zT',40,20,x-20,y-10,(p,q)=>{for(const[a,b,e]of[[6,12,0],[14,8,1],[23,12,0],[32,8,0],[34,14,1],[14,15,0],[23,5,0],[25,16,1]]){if(e){p(ov(a,b,4.6,3.6),['#ffffff','#b8b0b0','#ffffff'],1);R2(q,'#f89828',a-2,b-1.5,4.5,3);R2(q,'#ffd878',a-1.5,b-1.5,2,1)}else p(poly(a-5,b-1,a,b-5,a+5,b-2,a+4,b+3,a-2,b+4),['#e84428','#98200c','#ff9c80'],1)}});FO.egp=(x,y)=>X.pl('zE',42,17,x-21,y-8,p=>{for(const b of[4.4,12]){p(curve(2,b,8,b-3.6,20,b-3.6,31,b-2,33,b,31,b+2,20,b+3.6,8,b+3.4,2,b),['#b8a468','#5c4c24','#e8dca4'],2);p(poly(32,b-1.4,40,b-1,40,b+1,32,b+1.4),['#6a7c38','#34401a','#a8bc68'],0)}});FO.lec=(x,y)=>X.pl('zL',38,20,x-19,y-10,p=>{for(const[a,b]of[[1,6],[13,3],[25,7]]){p(rr(a,b,12,12,2),['#f0c8a0','#b07850','#fff0d8'],2);p(rr(a,b-1,12,4.6,1.6),['#c8782c','#6c3008','#ffb45c'],1)}});const M=X.M,S=[],A=(y,f)=>S.push([y,f]);
  g.save();g.translate(0,-58);for(const x of[20,250,500])M.palm(x,140);[[78,150],[176,144],[372,146]].forEach(([x,y])=>{X.shad(x,y,38,.2);M.kubo(x,y)});M.palm(124,150);M.palm(440,150);X.flag(-6,112,320,112,10,0);X.flag(320,112,646,112,10,3);g.restore();
  const x0=78,x1=562,yT=98,yB=292,D=50,sx=x=>x0+(x-56)*(x1-x0)/528;
   const leafH=(x,y,i)=>X.pl('lfb'+i%2,112,50,x,y,(p,q)=>{p(curve(1,25,10,9,34,3,70,3,98,9,111,24,98,41,72,47,34,47,10,41,1,25),i%2?['#54a84c','#286a30','#a0dc80']:['#4a9a46','#22602c','#90d074'],4);R2(q,'#c4ec9c',5,24.4,102,1.4);at5(q,()=>{for(let j=0;j<16;j++)for(let v=0;v<20;v+=2){R2(q,'#2c743480',14+j*6+v*.35,22-v,1,2);R2(q,'#2c743480',14+j*6+v*.35,27+v,1,2)}})});
   const leafV=(x,y,i)=>X.pl('lfv'+i%2,48,100,x,y,(p,q)=>{p(curve(24,1,40,10,46,32,46,66,40,88,24,99,8,88,2,66,2,32,8,10,24,1),i%2?['#54a84c','#286a30','#a0dc80']:['#4a9a46','#22602c','#90d074'],4);R2(q,'#c4ec9c',23.4,5,1.4,90);at5(q,()=>{for(let j=0;j<14;j++)for(let v=0;v<20;v+=2){R2(q,'#2c743480',21-v,12+j*6+v*.35,2,1);R2(q,'#2c743480',26+v,12+j*6+v*.35,2,1)}})});
   const mound=(id,x,y,w,h)=>X.pl(id,w,h,x,y,(p,q)=>{const o=[];if(w>h)for(let i=0;i*7<w-16;i++)o.push(ov(9+i*7,h/2+(rn(i+w)-.5)*3,8,6.6+rn(i+3)*2.6));else for(let i=0;i*7<h-16;i++)o.push(ov(w/2+(rn(i+h)-.5)*3,9+i*7,7.4+rn(i+3)*2.6,7));p(many(...o),['#fffaf0','#d8ccb8','#ffffff'],5);at5(q,()=>{for(let i=0;i<w*h/22;i++)R2(q,i%3?'#e0d2ba':'#ffffff',4+rn(i)*(w-8),4+rn(i+9)*(h-8),2,1)})});


  A(yB+8,X=>{tsh(g,x0-6,yB+D+4,x1-x0+12,22);X.pl('gsT',x1-x0,D+16,x0,yB,()=>{});for(const vx of[x1-53,x0+1])X.pl('gsJ',52,12,vx,yB-5,p=>p(rr(0,-4,52,16,0),['#e0b868','#94703a','#fce0a0'],0,0));});
  /* extra layers, all outside the table or against its inside wall */
  A(80,X=>bangka(X,264,84));A(160,X=>{bush5(X,20,164,0);bush5(X,620,164,1)});A(300,X=>X.pl('wsh',40,40,8,262,p=>{p(rr(4,20,32,19,2),['#d8b84a','#8e7024','#fff0a0'],2);p(ov(20,17,18,8),['#b8603a','#6c2c18','#ec9c70'],3);p(ov(20,15,14.6,5),['#8cd4e8','#4a98b8','#e0fbff'],2);for(const[a,b]of[[14,14],[23,16],[28,13]])p(ov(a,b,2.8,2.2),['#8cc84a','#4a7c2c','#d4f090'],1)}));A(346,X=>cocos(X,27,350));
  A(312,X=>icecart(X,g,613,314));A(352,X=>{bush5(X,618,354,1);bush5(X,606,334,0)});
  /* cooking yard: one station for each way of cooking, all along the back */
  A(238,X=>{g.save();g.translate(32,32);(X=>fire6(X,g,184,206))(X);g.restore()});
  A(156,X=>{g.save();g.translate(-80,-52);(X=>{const x=276;X.shad(x,208,30,.26);X.pl('kaw',64,54,x-32,158,(p,q)=>{for(const a of[8,18,30,42])p(rr(a,44,14,6,2),DK3,1);p(curve(4,16,8,38,20,46,44,46,56,38,60,16,32,20,4,16),['#5a5668','#2a2634','#9a96a8'],5);p(ov(32,16,30,10),['#7a7688','#3a3644','#bab6c8'],2);p(ov(32,15,25,7.6),['#fffaf0','#d8ccb8','#ffffff'],4);for(let i=0;i<24;i++)R2(q,'#e0d2ba',12+rn(i)*38,11+rn(i+5)*8,2,1)});for(const a of[-16,-2,12])firePl(X,x+a,212,1);})(X);g.restore()});
  /* frying pan for the lumpia */
  A(156,X=>{g.save();g.translate(-61,-52);(X=>{const x=348;X.shad(x,208,26,.26);X.pl('wk5',58,40,x-29,170,(p,q)=>{for(const a of[10,22,34])p(rr(a,32,14,6,2),DK3,1);p(curve(3,14,10,27,20,33,38,33,48,27,55,14,29,17,3,14),['#5a5668','#2a2634','#9a96a8'],4);p(ov(29,14,27,8),['#7a7688','#3a3644','#bab6c8'],2);p(ov(29,13.4,22,5.8),['#f0b83c','#a87418','#ffe890'],3);});for(const a of[-14,0,14])firePl(X,x+a,212,1)})(X);g.restore()});
  /* charcoal grill */
  A(155,X=>{g.save();g.translate(-46,-53);(X=>{X.shad(440,209,46,.24);X.pl('gl5',96,46,392,165,(p,q)=>{for(const a of[7,83])p(rr(a,20,6,25,1),DK3,1);p(rr(1,14,94,18,4),['#6a6476','#2c2836','#aaa4b8'],3);p(rr(5,10,86,14,4),['#ff7a2c','#b02c10','#ffd860'],3);for(let i=0;i<17;i++)R2(q,'#2c2832',6+i*5,9,1.2,16)});})(X);g.restore()});
  /* halo-halo table: ice, toppings, glasses */
  A(159,X=>{g.save();g.translate(-1,-122);(X=>{tsh(g,452,276,54,12);X.pl('hh5',52,56,453,226,(p,q)=>{p(rr(2,36,48,19,3),['#c8a050','#80601c','#f0d490'],3);for(let i=0;i<6;i++)R2(q,'#80601c',7+i*8,38,1,16);p(rr(0,22,52,17,3),['#e0b868','#94703a','#fce0a0'],3);p(poly(4,14,14,9,24,14,24,27,14,32,4,27),['#d8f0fc','#7cb0d0','#ffffff'],3);for(const[a,c]of[[30,['#7c3ca8','#3c1860','#b880e0']],[40,['#48b04c','#1f6428','#a0e890']]]){p(rr(a-4,12,9,16,1.6),['#e8f4fc','#98b8cc','#ffffff'],2);p(rr(a-3,19,7,8,1),c,1)}for(const[a,c]of[[31,'#e2432c'],[38,'#f8c030'],[45,'#fffaf0']]){p(ov(a,34,3.4,2.4),['#b8643c','#6c3018','#f0a078'],0);R2(q,c,a-1.5,32.6,3.4,2)}})})(X);g.restore()});
  /* the prep table in the middle: every route crosses here */
  A(240,X=>{g.save();g.translate(52,-32);(X=>{tsh(g,238,268,172,12);X.pl('pr5',170,46,240,226,(p,q)=>{p(rr(4,26,162,19,3),['#8a5434','#4c2814','#b88058'],3);X.TX.wood(q,5,28,160,16,3);p(rr(1.5,4,167,25,5),['#ecc890','#a87c48','#fff0cc'],4);X.TX.wood(q,3,6,164,20,4);
    for(let i=0;i<3;i++)p(ov(15,18-i*2,10,5),['#fff6e0','#d0b890','#ffffff'],1);p(ov(34,16,7,5),['#b8643c','#6c3018','#f0a078'],2);for(let i=0;i<8;i++)R2(q,['#e8a070','#6cb04a','#f0a030'][i%3],29+rn(i)*9,13+rn(i+4)*4,2,2);for(const v of[10,17])p(rr(42,v-2,15,6,2.6),['#e8cc94','#a88448','#fff0c8'],1);
    for(let i=0;i<3;i++){p(rr(101+i*22.5,8,20,17,4),i%2?['#54a84c','#286a30','#a0dc80']:['#4a9a46','#22602c','#90d074'],2);R2(q,'#c4ec9c',102+i*22.5,16,18,1)}
    for(const[a,b]of[[66,11],[74,15],[66,20]])p(poly(a-5,b-1,a,b-4,a+5,b-1,a+3,b+4,a-3,b+4),['#e84428','#98200c','#ff9c80'],2);for(const[a,b]of[[82,12],[82,20]]){p(ov(a,b,4.4,3.6),['#ffffff','#b8b0b0','#ffffff'],1);R2(q,'#f89828',a-2,b-1.5,4,3)}for(const[a,b]of[[92,12],[92,20]])p(ov(a,b,6,4.4),['#ffc83c','#c07c14','#fff0a0'],2)})})(X);g.restore()});

  A(70,X=>M.jeep(566,90));

  X.hen;A(112,X=>{X.hen(146,108,0,.2);X.hen(300,112,1,.6);0});
  /* the wood under the leaves in front */
  A(299,X=>{tsh(g,x0-6,yB+D+4,x1-x0+12,22);X.pl('gsT6',x1-x0,D+16,x0,yB,p=>0||(p(rr(1,D-4,x1-x0-2,18,3),['#c8a050','#80601c','#f0d490'],3),p(rr(1,1,x1-x0-2,D+1,4),['#e0b868','#94703a','#fce0a0'],3)));for(let i=0;i<59;i++)R2(g,'#80601c',x0+5+i*8.1,yB+D+2,1,11);for(const vx of[x1-53,x0+1])X.pl('gsJ6',52,16,vx,yB-7,p=>p(rr(0,-4,52,20,0),['#e0b868','#94703a','#fce0a0'],0,0))});
  /* the two arms of the table, open towards the sea */
  A(126,X=>{for(const vx of[x1-54,x0]){tsh(g,vx-4,290,60,10);X.pl('gsR2',54,176,vx,124,p=>p(rr(1,1,52,186,7),['#e0b868','#94703a','#fce0a0'],3));}
  });
  /* every spot has its own ground */
  const mat=(id,x,y,w,h,C)=>A(98,X=>X.pl('mt6'+id,w,h,x-w/2,y-h/2,(p,q)=>{p(rr(1,1,w-2,h-2,3),C[0],2);p(rr(5,5,w-10,h-10,2),C[1],0,0);at5(q,()=>{for(let i=0;i<w/8;i++)for(let j=0;j<h/8;j++)if((i+j)%2)p(poly(4+i*8,j*8,8+i*8,4+j*8,4+i*8,8+j*8,i*8,4+j*8),C[2],0,0)});for(let i=2;i<h-2;i+=3){R2(q,C[0][0],0,i,2,1);R2(q,C[0][0],w-2,i,2,1)}}));
  const Y9=['#e8c878','#a8843c','#fff0b8'],RR=['#c8503c','#7c281c','#ec8c74'],TT9=['#4a9a94','#1f5c5c','#94d4cc'],PP=['#b07ac0','#684078','#dcb0e8'],SA=['#f0dcb0','#b89c68','#fff4d8'];
  mat('a',196,158,84,24,[TT9,SA,TT9]);mat('b',287,159,68,22,[RR,SA,RR]);mat('c',394,158,108,24,[Y9,SA,['#d8a040','#8c6420','#f8d890']]);mat('d',377,240,188,30,[RR,SA,['#d88a50','#94501c','#f8c090']]);mat('e',478,158,54,24,[PP,SA,PP]);
  /* the roasting place: a ring of stones and warm ash */
  A(99,X=>{X.pl('ash6',104,40,164,218,(p,q)=>{p(ov(52,20,51,19),['#c8a070','#a07c50','#e4c498'],0,0);p(ov(52,20,42,14),['#9a8478','#6c5a50','#bca698'],0,0);for(let i=0;i<40;i++)R2(q,i%2?'#7c685c':'#c8b4a4',14+rn(i)*76,9+rn(i+4)*22,2,1);for(let i=0;i<20;i++){const a=i*.314;p(ov(52+Math.cos(a)*46,20+Math.sin(a)*16,5.4,3.8),i%3?['#a49ca4','#645c68','#d8d2d8']:['#8c8490','#504858','#bcb4c4'],2)}})});
  const sack=(id,x,y,c,f)=>A(y,X=>{X.shad(x,y,11,.24);X.pl('sk6'+id,24,28,x-12,y-26,(p,q)=>{p(c2=>{c2.moveTo(4,8);c2.bezierCurveTo(-2,18,1,27,5,27);c2.lineTo(19,27);c2.bezierCurveTo(23,27,26,18,20,8);c2.closePath()},c,5);p(ov(12,8,9,4),[mixC(c[0],c[1],.4),c[1],c[0]],2);p(ov(12,7,7,3),f,2);for(let i=0;i<5;i++)R2(q,f[i%2?1:2],7+rn(i+x)*9,5+rn(i+y)*3,2,1);R2(q,c[1],5,18,14,1)})}),
  bask=(id,x,y,L)=>A(y,X=>{X.shad(x,y,14,.24);X.pl('bk6'+id,30,26,x-15,y-24,(p,q)=>{for(const[a,b,c,w]of L)p(ov(a,b,w||5,(w||5)*.86),c,2);p(poly(1,11,29,11,25,24,5,24),['#c8935a','#7c4e2a','#f0c890'],3);for(let i=0;i<6;i++)for(let j=0;j<3;j++)if((i+j)%2)R2(q,'#8c5c30',4+i*4,13+j*4,3,2);p(rr(0,9,30,4,2),['#d8a868','#8c5c30','#fcd8a0'],1)})});
  const WH6=['#fffaf0','#cdc2b0','#ffffff'],LN=['#e8d4a8','#a08452','#fff4d4'];
  sack('r1',150,154,LN,WH6);
  A(154,X=>{X.shad(242,154,11,.24);X.pl('gj6',26,30,229,126,(p,q)=>{p(rr(3,1,20,2.4,1),DK3,1);p(rr(3,1,2,28,1),DK3,1);p(rr(21,1,2,28,1),DK3,1);for(const a of[8,13,18])for(let j=0;j<4;j++){p(ov(a,6+j*4.6,2.7,2.5),j%2?['#f0dcf0','#a888b0','#ffffff']:['#fff4dc','#b89c74','#ffffff'],1)}})});
  A(155,X=>{X.shad(331,157,11,.24);for(const[dx,dy,z]of[[0,-6,0],[9,0,1]])X.pl('oj6'+z,16,24,320+dx,134+dy,p=>{p(rr(5,1,6,6,1),['#6a3c24','#34180c','#a06c44'],1);p(c=>{c.moveTo(5,6);c.bezierCurveTo(-2,12,1,23,5,23);c.lineTo(11,23);c.bezierCurveTo(15,23,18,12,11,6);c.closePath()},z?['#c86a3c','#74301a','#f0a47c']:['#a04c34','#581f14','#d88868'],4)})});
  const FSH=['#9ab4c8','#4c6478','#e0f0fc'];0;
  A(212,X=>wood5(X,192,212));
  /* the halo-halo stand has a parasol and a box of ice */
  A(150,X=>{X.pl('ps6',64,46,445,78,(p,q)=>{p(rr(30.6,14,3,61,1),DK3,1);p(c=>{c.moveTo(2,29);c.bezierCurveTo(7,9,22,3,32,3);c.bezierCurveTo(42,3,57,9,62,29);for(let k=5;k>=0;k--)c.quadraticCurveTo(7+k*10,24,2+k*10,29);c.closePath()},['#fff4e0','#c8b498','#ffffff'],8);at5(q,()=>{for(const[a,b,c]of[[12,22,'#e86a9c'],[32,42,'#7c4cb0'],[52,62,'#e86a9c']])for(let v=2;v<33;v++){const u=Math.min(1,v/29);R2(q,c,32+(a-32)*u,v,(b-a)*u+.6,1)}});p(ov(32,3,3,2.4),['#f0c040','#a87818','#fff0a0'],1)})});

  /* flowers on the ends of the table, coconuts in the corners */
  A(127,X=>{bush5(X,105,126,0);bush5(X,535,126,1)});
  FO6=FO;for(const k in FO)FO[k](-200,-200);for(const i of[0,1]){leafH(-300,-300,i);leafV(-300,-300,i)}OUT(X,S,[[238],[240],[243]])});};

