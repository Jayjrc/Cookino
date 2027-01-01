/* ───────── the bento station on the screen ───────── */
let jSeen=null,jFade=0,jHorn='';
const jOx=(Z=S.Z)=>{const m=JMV[jT(Z).T];if(Z.jp===2)return 0;if(Z.jp===1){const u=clamp(Z.jt/m[0],0,1);return-690*u*u}if(Z.jp===3){const u=1-clamp(Z.jt/m[1],0,1);return 1060*u*u}return-9999};
/* the train goes behind everything on the platform: back half, passengers, front half, wheels */
function jTrain(X,g,now){const Z=S.Z,P=jT(Z),D=P.D,ox=Math.round(jOx(Z)*2)/2,L=zJP[D];if(jSeen&&jSeen!==D&&zJP[jSeen]&&Z.jp===0){if(!jFade)jFade=now;const u=(now-jFade)/900;if(u<1){g.globalAlpha=1-u;g.drawImage(zJP[jSeen].base,0,0,640,360);g.globalAlpha=1}else{jSeen=D;jFade=0}}else{jSeen=D;jFade=0}
 const hk=Z.ji+'.'+Z.jp;if(hk!==jHorn&&Z.p===1){if(Z.jp===1||Z.jp===3)beep(P.T===3?[660,880]:P.T===1?[392,494]:[523,659],.12);jHorn=hk}
 if(ox<-900||!L?.a)return;g.drawImage(L.a,ox-388,0,1050,166);const ready=Z.jp===2,asks=new Set(Z.jo.map(o=>o[0]));
 JWN.forEach((x,i)=>{const happy=zPops.some(p=>p.k<4&&Math.abs(p.x-x)<8&&now-p.a<1700),c=FART.guest(2,(i*2+1+Z.ji*3)%5,x,122,happy||Z.jf>=jGoal(Z)&&Z.jl||ready&&asks.has(i)&&!calm&&Math.floor(now/800+i*1.3)%4===0?'~':'',0,D);g.drawImage(c.c,c.x+ox,c.y,56,60)});
 {const c=FART.guest(2,4,150,148,ready&&!P.lesson&&Z.jt<9&&P.stop<900?'~':'',0,D);g.drawImage(c.c,c.x+ox,c.y,56,60);FART.capP(X,150+ox,123)}
 g.drawImage(L.b,ox-388,0,1050,166);
 if(Z.jp!==2)for(const x of[30,110,210,300,390,460,550,600,-76,-146,-236,-326])for(let k=0;k<4;k++){const a=ox/6+k*1.571;R(g,k?'#c8bcd8':'#f0c040',x+ox+Math.cos(a)*4-.8,152+Math.sin(a)*4-.8,1.8,1.8)}
 if(P.T===1)FART.steam(g,609+ox,48,Z.jp===2?5:10,26,.6,'#f4ecf4',now/(Z.jp===2?2600:900)%1)}
/* a salmon as a picture: 0 golden, 1 raw, 2 burnt */
const JSC=[],jSal=z=>JSC[z]??=(()=>{const[c,g]=mk(76,28);g.setTransform(2,0,0,2,0,0);g.imageSmoothingEnabled=false;FART.env(g,8,X=>FART.sal9(X,0,0,z));return c})();
const jSmall=(X,g,k,x,y,c)=>{const[w,h]=FART.BX[k];X.g9=g;FART.piece9(X,k,Math.round(x-w*c/2),Math.round(y-h*c/2),c)};
function jDraw(X,g,A,now,who){const Z=S.Z,t=calm?0:now/1000;
 A(200,()=>{FART.steam(g,56,302,7,24,.45,'#fff6e8',t*.3%1);FART.steam(g,350,298,6,18,.35,'#fff6e8',(t*.35+.6)%1)});
 if(Z.tm<JLAST)Z.kg.forEach((e,i)=>{if(i<2&&e.length)A(336,()=>zCook(X,g,e,i,JLX[i],310,38,14,jSal,t,320))});
 if(Z.tm>=JLAST&&Z.jf>=0)A(257.2,()=>{/* one party bento, as long as the table */X.pl('pbx',164,36,82,218,p=>{p(rr(1,3,162,32,4),['#a8281c','#50100c','#e87860'],3);p(rr(1,1,162,31,4),['#c8382a','#6a140e','#ff8c74'],3);p(rr(5,5,154,23,2),['#2c1c24','#140a10','#4a3440'],1,0)});const L=[['rice',0],['sal',3.2],['egg',6.4],['shr',8.6],['roll',10.8],['rice',14],['broc',17.2],['bean',18.4],['sal',10.8,1],['lot',6.4,1],['roll',3.2,1],['pic',17.2,1],['egg',18.4,1]],n=Math.round(L.length*clamp(Z.jf/jGoal(Z),0,1));X.g9=g;for(const[k,x,r]of L.slice(0,n))FART.piece9(X,k,Math.round(88+x*7.3),224+(r?9:0),7);if(Z.jl){glow9(g,164,234,60)}});
 else Z.jb.forEach((b,i)=>A(257.2,()=>{const x=JBX[i];if(b[0]===1){const F=jOrder(Z,b[1]),P=[[3,0],[0,2],[3,2]],L=[],f=F?jFoods(F):b.slice(3).filter(v=>v>0);for(const d of b.slice(3)){const k=FART.FCODE[d],j=f.indexOf(d);if(!d)L.push(['rice',0,0]);else L.push([k,...P[Math.max(0,j)]])}FART.box9(X,x-22,224,6,[]);X.g9=g;for(const[k,a,c]of L)FART.piece9(X,k,x-22+a*6,224+c*6,6)}else if(b[0]===2){FART.wrap9(X,x-1,237,JWR[i])}else{g.globalAlpha=.35;for(const[a,c,w,h]of[[-24,0,48,1],[-24,28,48,1],[-24,0,1,28],[23,0,1,28]])R(g,'#6a3c1c',x+a,222+c,w,h);g.globalAlpha=1}}));
 if(!jEasy(Z))A(Z.jy,()=>{const x=Math.round(Z.jx),y=Math.round(Z.jy);FART.cartP(X,x,y);Z.jw.slice(0,3).forEach((b,i)=>FART.wrap9(X,x+[-18,10,-4][i],y+[-16,-16,-26][i],JWR[int(b[1],0,2)]))});
 /* what the air of the season carries */
 const D=jT(Z).D;if(!calm)A(900,()=>{for(let i=0;i<(D===4?60:D===3?18:22);i++){const u=(now/(D===4?11000:9000)+rnd9(i))%1,x=(rnd9(i+3)*640+u*(D===4?26:60)+Math.sin(u*9+i)*6)%640;R(g,D===4?'#ffffff':D===1?['#f0a83c','#e2643a'][i%2]:D===3?['#fff0a0','#ff9ccc'][i%2]:i%2?'#ffc4dc':'#ffe4ee',x,u*360,D===4&&i%3?1.4:2,D===4&&i%3?1.4:1.6)}})}
/* which cloth goes with bento 1, 2 and 3: red, blue, green */
const JWR=[1,0,2];
const glow9=(g,x,y,r)=>{g.globalAlpha=.25;disc(g,x,y,r,'#ffe880',.4);g.globalAlpha=1};
function jSigns(X,g,now,who){const Z=S.Z,P=jT(Z);if(Z.p!==1||Z.tm>=JLAST)return;
 /* one card right under each window: the colour of its number, one picture for each food, and the time left */
 for(const o of Z.jo){const x=JWN[o[0]],F=jFoods(o),i=int(o[9],0,2),w=F.length*18+8,L=Math.round(x-w/2),u=o[2]/o[3],go=Z.jp===2&&!P.lesson;R(g,'#43230f',L-1,120,w+2,go?29:24);R(g,JCOL[i],L,121,w,go?27:22);R(g,u<.3&&go&&Math.floor(now/250)%2?'#ffd0c0':Z.jp===2?'#fff8e8':'#ece6f0',L+2,123,w-4,go?23:18);F.forEach((d,k)=>FART.ico9(X,FART.FCODE[d],L+13+k*18,132));if(go){R(g,'#c8b494',L+4,142,w-8,3);R(g,u>.5?'#5cb044':u>.28?'#f0a02a':'#e2452f',L+4,142,Math.round((w-8)*u),3)}}
 /* flip it, or take it off */
 Z.kg.forEach((e,i)=>{if(i<2&&e.length&&e[0]<3&&e[1]>=KGR[0])zSign(g,X,JLX[i],301,e[1]>KGR[1]+2,'icT',now)});
 if(Z.jp===2&&!P.lesson&&P.stop<900&&Z.jt<13)zSign(g,X,500,128,Z.jt<8,'icK',now)}
/* the strip under the star bar: which trains come, and a mark under the one that is next or here */
function jStrip(X,g){FART.stripP(X);const Z=S.Z,i=[4,1,3,2].indexOf(jT(Z).T);for(let k=0;k<3;k++)R(g,'#43230f',245+[10,46,78,120][i]+9+(i===2?5:0)-2+k,65-k*1,5-k*2,1.4)}
/* the names of the places. The cart and the boxes only when they are in use */
const jNames=()=>{const X=S.Z,e=jEasy(X),p=X.tm>=JLAST;return[...(p?[]:[['Rice',56,327],['Salmon',100,327],['Grill',156,335],['Egg pan',255,327],['Shrimp fryer',349,327],['Vegetables',459,327]]),...(e||p?[]:[['Empty boxes',566,327],['Cart',clamp(X.jx,30,610),X.jy+8]]),['Packing table',224,281],...(p?[]:[['Save food here',478,281]])]};
let jW=null;
/* the card at the top left: which bento, what to do now, which foods are in, and the three steps. Then the one place that glows */
function jPaint(X,g,K,{txt,pic,box,F},now){if(X.p!==1)return;const last=X.tm>=JLAST,W=jW,ME=!!S.P[meId],rr0=(x,y,w,h,q,f,o,l=1.2)=>{g.beginPath();g.roundRect(x*K,y*K,w*K,h*K,q*K);if(o){g.lineWidth=l*K;g.strokeStyle=o;g.stroke()}if(f){g.fillStyle=f;g.fill()}},num=(i,x,y,q,on=1)=>{g.beginPath();g.arc(x*K,y*K,(q+1.1)*K,0,7);g.fillStyle='#43230f';g.fill();g.beginPath();g.arc(x*K,y*K,q*K,0,7);g.fillStyle=on?JCOL[i]:'#a89c8c';g.fill();F(q*1.45);g.fillStyle='#ffffff';g.fillText(i+1,x*K,(y+.5)*K)},tick=(x,y)=>{g.beginPath();g.arc(x*K,y*K,4*K,0,7);g.fillStyle='#3a9444';g.fill();g.strokeStyle='#ffffff';g.lineWidth=1.3*K;g.beginPath();g.moveTo((x-2)*K,y*K);g.lineTo((x-.5)*K,(y+1.7)*K);g.lineTo((x+2.2)*K,(y-1.6)*K);g.stroke()};
 /* the three steps on the platform */
 const st=W?.st||0;if(ME&&!last)[['Hand over',181],['Fill and pack',237],['Cook',287]].forEach(([t,y],k)=>{const n=3-k,on=n===st;F(8.6);const w=g.measureText(t).width/K+22,near=zName.some(q=>Math.abs(q.x-320)<w/2+9&&q.fy>y-6&&q.fy-44<y+7);g.globalAlpha=near?.18:on?1:.5;rr0(320-w/2,y-7.5,w,15,7.5,on?'#43230f':'#5c4030');g.beginPath();g.arc((320-w/2+8)*K,y*K,5.6*K,0,7);g.fillStyle=on?'#ffd23a':'#d8c8b0';g.fill();g.fillStyle='#43230f';F(8);g.fillText(n,(320-w/2+8)*K,(y+.4)*K);F(8.6);g.fillStyle='#fff6e0';g.fillText(t,(320+6.5)*K,(y+.4)*K);g.globalAlpha=1});
 /* only one place glows, with a dotted line to where the food goes */
 if(ME&&W&&W.R&&!G&&guide){const u=calm?.8:.6+.35*Math.sin(now/210),[a,b,c,d]=W.R;if(W.L){const[[x1,y1],[x2,y2]]=W.L,l=Math.hypot(x2-x1,y2-y1),n=Math.floor(l/7);for(let i=0;i<=n;i++){const v=(i+(calm?0:now/500%1))/(n+1);g.beginPath();g.arc((x1+(x2-x1)*v)*K,(y1+(y2-y1)*v)*K,1.5*K,0,7);g.fillStyle='#fff4b0';g.globalAlpha=.9;g.fill()}}g.globalAlpha=u;rr0(a+1,b+1,c-a-2,d-b-2,5,null,'#ffe23a',2.6);g.globalAlpha=u*.2;rr0(a+1,b+1,c-a-2,d-b-2,5,'#ffe26a');g.globalAlpha=1}
 /* the numbers: on the windows and on the boxes */
 for(const o of X.jo){const i=int(o[9],0,2),w=jFoods(o).length*18+8;num(i,JWN[o[0]]-w/2+1,121,6.6)}
 if(!last)X.jb.forEach((b,i)=>{const o=jOrder(X,b[1]);num(i,JBX[i]-21,222,6.6,!!o&&!(o[8]&&b[0]!==2));if(b[0]===1&&o&&!o[8]&&!jMiss(b,X).length){box(JBX[i],268,40,13,'#c4f0a0',0);F(7.4);g.fillStyle='#24501c';g.fillText('Pack it!',JBX[i]*K,261.8*K)}});
 for(const q of zName){const p=S.P[q.id];if(p&&p.h[0]==='@')num(jSlot(p.h),q.x+13,q.fy-50,5)}
 for(const[i,e]of X.sp.entries())if(e.length&&e[3]>1)txt('×'+e[3],ZSP[2][i][0]+18,ZSP[2][i][1]+9,8);
 if(last&&!X.jl){const t='Everyone: pack the party bento! '+Math.max(0,X.jf)+' of '+jGoal(X);F(10);const w=g.measureText(t).width/K+20;box(320,196,w,16,'#ffd84f',0);g.fillStyle='#43230f';g.fillText(t,320*K,188.4*K)}
 /* the card */
 if(!W||!ME)return;const o=last?null:jSl(X,jPin),col=o?JCOL[jPin]:'#8a7a68',b=X.jb[jPin],told=now<aToldT?aTold:'';rr0(8,8,222,58,6,'#fff0c4','#43230f',2.6);rr0(8,8,222,58,6,null,col,.9);g.textAlign='left';let s=11.4;F(s);while(g.measureText(W.tx).width/K>(o?186:206)&&s>7){s-=.4;F(s)}g.fillStyle='#43230f';g.fillText(W.tx,(o?28:16)*K,18.5*K);
 let x=16;if(o){const FD=[0,...jFoods(o)],M=jMiss(b,X);FD.forEach(d=>{const on=d===W.d&&!W.wait;if(on)rr0(x-1.5,27.5,21,17,3,'#ffffff','#f0a02a',1.6);const c=zPicD(d,.5);pic(c,x+9,36,Math.min(17,13*c.width/c.height));if(!M.includes(d))tick(x+17,30.5);x+=23});const n=M.length,line=told||(jT(X).lesson?'No hurry: this train waits for you':n?'Bento '+(jPin+1)+' needs '+n+' more food'+(n>1?'s':''):o[8]&&b[0]!==2?'Bento '+(jPin+1)+' is packed':b[0]===2?'Bento '+(jPin+1)+' is ready':'Bento '+(jPin+1)+' has all its food');F(6.6);let z=6.6;while(g.measureText(line).width/K>224-x-6&&z>4.8){z-=.2;F(z)}g.fillStyle='#6a4a30';g.fillText(line,(x+2)*K,36.5*K)}else if(told){F(7);g.fillStyle='#6a4a30';g.fillText(told,16*K,36*K)}
 F(7);let px=14;[['1','Cook'],['2','Fill and pack'],['3','Hand over']].forEach(([n,t],k)=>{const w=g.measureText(n+' '+t).width/K+10,on=W.st===k+1;rr0(px,49,w,12.6,6,on?'#ffb52e':'#fffaf0','#43230f',1);g.fillStyle='#43230f';g.fillText(n+' '+t,(px+5)*K,55.6*K);px+=w+4});g.textAlign='center';
 if(!last)for(let i=0;i<3;i++)num(i,px+7+i*14,55.4,i===jPin&&o?5.6:4.4,!!jSl(X,i));jTap=px;if(o)num(jPin,16,17.5,8.4)}
let jTap=0;
/* a tap on a number, a window or a box opens that bento too */
$('acv').addEventListener('pointerdown',e=>{if(mode!=='play'||!S||!FEA()||zC()!==2||S.Z.p!==1||G)return;const q=$('acv').getBoundingClientRect(),x=(e.clientX-q.left)/q.width*640,y=(e.clientY-q.top)/q.height*360;let i=y>47&&y<64&&x>jTap&&x<jTap+42?Math.floor((x-jTap)/14):-1;if(i<0&&y>72&&y<150){const o=S.Z.jo.find(o=>Math.abs(JWN[o[0]]-x)<30);if(o)i=o[9]}if(i<0&&y>212&&y<274)i=JBX.findIndex(b=>Math.abs(b-x)<27);if(i>=0&&i<3){jOpenB(i);if(y<150)e.taken=1}});
