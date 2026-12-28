/* ───────── the bento station on the screen ───────── */
let jSeen=null,jFade=0,jHorn='';
const jOx=(Z=S.Z)=>{const m=JMV[jT(Z).T];if(Z.jp===2)return 0;if(Z.jp===1){const u=clamp(Z.jt/m[0],0,1);return-690*u*u}if(Z.jp===3){const u=1-clamp(Z.jt/m[1],0,1);return 1060*u*u}return-9999};
/* the train goes behind everything on the platform: back half, passengers, front half, wheels */
function jTrain(X,g,now){const Z=S.Z,P=jT(Z),D=P.D,ox=Math.round(jOx(Z)*2)/2,L=zJP[D];if(jSeen&&jSeen!==D&&zJP[jSeen]&&Z.jp===0){if(!jFade)jFade=now;const u=(now-jFade)/900;if(u<1){g.globalAlpha=1-u;g.drawImage(zJP[jSeen].base,0,0,640,360);g.globalAlpha=1}else{jSeen=D;jFade=0}}else{jSeen=D;jFade=0}
 const hk=Z.ji+'.'+Z.jp;if(hk!==jHorn&&Z.p===1){if(Z.jp===1||Z.jp===3)beep(P.T===3?[660,880]:P.T===1?[392,494]:[523,659],.12);jHorn=hk}
 if(ox<-900||!L?.a)return;g.drawImage(L.a,ox-388,0,1050,166);const ready=Z.jp===2,asks=new Set(Z.jo.map(o=>o[0]));
 JWN.forEach((x,i)=>{const happy=zPops.some(p=>p.k<4&&Math.abs(p.x-x)<8&&now-p.a<1700),c=FART.guest(2,(i*2+1+Z.ji*3)%5,x,122,happy||Z.jf>=jGoal(Z)&&Z.jl||ready&&asks.has(i)&&!calm&&Math.floor(now/800+i*1.3)%4===0?'~':'',0,D);g.drawImage(c.c,c.x+ox,c.y,56,60)});
 {const c=FART.guest(2,4,150,148,ready&&Z.jt<9&&P.stop<900?'~':'',0,D);g.drawImage(c.c,c.x+ox,c.y,56,60);FART.capP(X,150+ox,123)}
 g.drawImage(L.b,ox-388,0,1050,166);
 if(Z.jp!==2)for(const x of[30,110,210,300,390,460,550,600,-76,-146,-236,-326])for(let k=0;k<4;k++){const a=ox/6+k*1.571;R(g,k?'#c8bcd8':'#f0c040',x+ox+Math.cos(a)*4-.8,152+Math.sin(a)*4-.8,1.8,1.8)}
 if(P.T===1)FART.steam(g,609+ox,48,Z.jp===2?5:10,26,.6,'#f4ecf4',now/(Z.jp===2?2600:900)%1)}
const jSmall=(X,g,k,x,y,c)=>{const[w,h]=FART.BX[k];X.g9=g;FART.piece9(X,k,Math.round(x-w*c/2),Math.round(y-h*c/2),c)};
function jDraw(X,g,A,now,who){const Z=S.Z,t=calm?0:now/1000;
 A(200,()=>{FART.steam(g,56,302,7,24,.45,'#fff6e8',t*.3%1);FART.steam(g,156,300,6,18,.4,'#fff6e8',(t*.35+.3)%1);FART.steam(g,350,298,6,18,.35,'#fff6e8',(t*.35+.6)%1)});
 if(Z.tm>=JLAST&&Z.jf>=0)A(257.2,()=>{/* one party bento, as long as the table */X.pl('pbx',164,36,82,218,p=>{p(rr(1,3,162,32,4),['#a8281c','#50100c','#e87860'],3);p(rr(1,1,162,31,4),['#c8382a','#6a140e','#ff8c74'],3);p(rr(5,5,154,23,2),['#2c1c24','#140a10','#4a3440'],1,0)});const L=[['rice',0],['sal',3.2],['egg',6.4],['shr',8.6],['roll',10.8],['rice',14],['broc',17.2],['bean',18.4],['sal',10.8,1],['lot',6.4,1],['roll',3.2,1],['pic',17.2,1],['egg',18.4,1]],n=Math.round(L.length*clamp(Z.jf/jGoal(Z),0,1));X.g9=g;for(const[k,x,r]of L.slice(0,n))FART.piece9(X,k,Math.round(88+x*7.3),224+(r?9:0),7);if(Z.jl){glow9(g,164,234,60)}});
 else Z.jb.forEach((b,i)=>A(257.2,()=>{const x=JBX[i];if(b[0]===1){const F=jOrder(Z,b[1]),P=[[3,0],[0,2],[3,2]],L=[],f=F?jFoods(F):b.slice(3).filter(v=>v>0);for(const d of b.slice(3)){const k=FART.FCODE[d],j=f.indexOf(d);if(!d)L.push(['rice',0,0]);else L.push([k,...P[Math.max(0,j)]])}FART.box9(X,x-22,224,6,[]);X.g9=g;for(const[k,a,c]of L)FART.piece9(X,k,x-22+a*6,224+c*6,6)}else if(b[0]===2){FART.wrap9(X,x-1,237,(b[3]||0)%3)}else{g.globalAlpha=.35;for(const[a,c,w,h]of[[-24,0,48,1],[-24,28,48,1],[-24,0,1,28],[23,0,1,28]])R(g,'#6a3c1c',x+a,222+c,w,h);g.globalAlpha=1}}));
 A(Z.jy,()=>{const x=Math.round(Z.jx),y=Math.round(Z.jy);FART.cartP(X,x,y);Z.jw.slice(0,3).forEach((b,i)=>FART.wrap9(X,x+[-18,10,-4][i],y+[-16,-16,-26][i],(b[1]||0)%3))});
 /* what the air of the season carries */
 const D=jT(Z).D;if(!calm)A(900,()=>{for(let i=0;i<(D===4?60:D===3?18:22);i++){const u=(now/(D===4?11000:9000)+rnd9(i))%1,x=(rnd9(i+3)*640+u*(D===4?26:60)+Math.sin(u*9+i)*6)%640;R(g,D===4?'#ffffff':D===1?['#f0a83c','#e2643a'][i%2]:D===3?['#fff0a0','#ff9ccc'][i%2]:i%2?'#ffc4dc':'#ffe4ee',x,u*360,D===4&&i%3?1.4:2,D===4&&i%3?1.4:1.6)}})}
const glow9=(g,x,y,r)=>{g.globalAlpha=.25;disc(g,x,y,r,'#ffe880',.4);g.globalAlpha=1};
function jSigns(X,g,now,who){const Z=S.Z,P=jT(Z);if(Z.p!==1||Z.tm>=JLAST)return;
 /* one card right under each window, one picture for each food */
 for(const o of Z.jo){if(!o[7])continue;const x=JWN[o[0]],F=jFoods(o),k=F.map(d=>FART.FCODE[d]);if(Z.jp===2)FART.card9(g,X,x,122,k,o[2]/o[3]);else{g.globalAlpha=.9;const w=F.length*17+4,L=Math.round(x-w/2);R(g,'#5c5468',L-1,121,w+2,22);R(g,'#ece8f4',L,122,w,20);k.forEach((f,i)=>FART.ico9(X,f,L+10.5+i*17,132));g.globalAlpha=1}}
 if(Z.jp===2&&P.stop<900&&Z.jt<13)zSign(g,X,500,128,Z.jt<8,'icK',now)}
/* the strip under the star bar: which trains come, and a mark under the one that is next or here */
function jStrip(X,g){FART.stripP(X);const Z=S.Z,i=[4,1,3,2].indexOf(jT(Z).T);for(let k=0;k<3;k++)R(g,'#43230f',245+[10,46,78,120][i]+9+(i===2?5:0)-2+k,65-k*1,5-k*2,1.4)}
const jGlow=o=>o.box>=0?o.box>2?[JBX[0]-26,221,JBX[2]+26,253]:o.party?[82,216,246,256]:[JBX[o.box]-25,221,JBX[o.box]+25,254]:o.win>=0?[JWN[o.win]-25,82,JWN[o.win]+25,120]:o.cart?[S.Z.jx-36,S.Z.jy-34,S.Z.jx+36,S.Z.jy+2]:o.id<34?[...zS()[(o.id-10)>>2].r.slice(0,1),297,zS()[(o.id-10)>>2].r[2],340]:null;
/* what still has to go into each box */
function jPaint(X,g,K,{txt,pic,box,F},now){if(X.p!==1)return;if(X.tm>=JLAST){const n=jGoal(X),t='Everyone: pack the party bento! '+Math.max(0,X.jf)+' of '+n;if(!X.jl){F(10);const W=g.measureText(t).width/K+20;box(320,196,W,16,'#ffd84f',0);g.fillStyle='#43230f';g.fillText(t,320*K,188.4*K)}return}
 X.jb.forEach((b,i)=>{const M=jMiss(b,X),x=JBX[i];if(b[0]!==1||!b[1])return;if(!M.length){box(x,270,40,13,'#c4f0a0',0);F(7.4);g.fillStyle='#24501c';g.fillText('Pack it!',x*K,263.8*K);return}const W=M.length*13+5;box(x,270,W,14,'#fff6e0',0);M.forEach((d,j)=>pic(zPicD(d,.5),x-(M.length-1)*6.5+j*13,263,d===5||d===6?9:11.5))});
 for(const[i,e]of X.sp.entries())if(e.length&&e[3]>1)txt('×'+e[3],ZSP[2][i][0]+18,ZSP[2][i][1]+9,8)}
function jTip(X,h,H,st){const P=jT(X),go=X.jp===2;if(X.tm>=JLAST)return X.jl?'What a feast!':'Pack the party bento together with F';
 if(H.k==='c')return X.jw.length?go?'Push it along the train, hand out with E':'Wait for the train. Let go with E':'Load wrapped bentos with E';if(H.k==='e')return'Put the empty boxes on the packing table';
 if(H.k==='w')return go?X.jo.some(o=>jKey(jFoods(o))===jKey(jWrap(h)))?'Bring it to the window that glows':'Nobody here wants it. Put it on the cart':'Put it on the cart until the train is here';
 if(st)return'Next: '+zS().find(s=>s.k===st[0]).w.toLowerCase()+'. Follow the glow';if(zRdy(h))return jWants(H.d,X)?'Put it in a box that needs it':'Not needed yet. Leave it on a mat';
 if(go&&P.stop<900&&X.jt<10&&X.jo.length)return'The train is leaving! Hurry';
 if(X.jb.some(b=>b[0]===2)&&go)return'A bento is ready. Take it to a window';if(X.jb.some(b=>b[0]===1&&b[1]&&!jMiss(b,X).length))return'A box has everything. Pack it with F';
 if(X.jb.every(b=>!b[0]))return'Take empty boxes to the packing table';const w=X.sp.find(e=>e.length&&jWants(e[1],X));if(w)return zN(w[1])+' waits on a mat. A box needs it';
 let b=-1,v=-9;for(let d=0;d<9;d++)if(jNeed(d,X)>0&&jUrge(d,X)>v){v=jUrge(d,X);b=d}if(b>=0)return(go?'':'Pack ahead! ')+zN(b)+': go to the '+zS().find(q=>q.k===zD(b).st[0][0]).w.toLowerCase();return go?'Everything is being made. Help your team':X.jp===0?'The next train is coming':'Here it comes!'}
