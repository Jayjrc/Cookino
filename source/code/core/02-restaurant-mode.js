/* ===== Restaurant: one team runs a small restaurant for three days =====
   Everything to change is here. A day has a morning (shop, move one counter), guests, a rush, and an evening with two cards.
   S.R holds it all: h hearts, c coins, u things bought, k cards picked, o the two cards on offer, v who chose what, b bought today, sw counters that traded places, m moved today,
   sur the surprise of each day, g the first order number of the special group, gd 0 not yet, 1 waiting for a free room, 2 here, 3 done, cr how many of the critic's dishes were served, e 1 made it, 2 closed, tc all coins earned, L what the last evening brought */
const DAYS=3,DAYLEN=[105,120,135],SHOPT=60,VOTET=40,RASK=[170,125,84],RGAP=[31,26,19],RCROWD=[1,1,.82,.68],RCOIN=12,
UPS=[['Cozy lights',30,'Guests wait longer'],['Fast knife',25,'Chopping takes fewer cuts'],['Fast shoes',25,'Everyone walks faster'],['Kitchen timer',20,'Cooked food never burns'],['Flowers',45,'Win one heart back']],
CARDS=[['Fancy menu','Dishes pay half more','Guests wait a little less'],['Big tables','Every dish pays 4 more coins','Two tables often come together'],['Music night','Guests wait longer','Guests come faster'],['Good neighbors','Win one heart back','The rush starts earlier'],['Cooking class','Cooking jobs are shorter','Food burns faster'],['Drinks bar','Drinks pay three times as much','Every table wants a drink']],
SURP=[0,['Birthday party','Three tables come at the same time, and they pay double.'],['Rainy day','Guests wait a little less, but every dish pays 3 more coins.'],['Tour bus','Everyone wants the same dish, and they come fast.'],['Market day','Everything in the shop is half price today.'],['The food critic','The critic and two friends come today. Serve all three dishes in time!']];
const REST=()=>!!S&&S.gm===4&&!!S.R,rHas=i=>!!S?.R&&S.R.u.includes(i),rCard=i=>!!S?.R&&S.R.k.includes(i),rSur=()=>S.R.sur[S.cs],rWalk=()=>REST()&&rHas(2)?1.25:1;
const rNew=seed=>{const p=[1,2,3,4].sort((a,b)=>rng(seed+a*911)-rng(seed+b*911));return{h:3,c:30,u:[],k:[],o:[0,1],v:{},b:0,sw:[],m:0,sur:[p[0],p[1],5],g:-9,gd:0,cr:0,e:0,tc:0,L:0,bt:0,tr:0,tw:0,ev:null,evd:0,jar:0,pt:null,pn:9,pg:0,pe:0}};
const rMix=pk=>{const c=pk[0]>=0?pk[0]:Math.floor(Math.random()*3);return nextMix([c,c,c])};
/* the kitchen of this country, with the counters that traded places */
let rmK='',rmM=null;const rKey=()=>S?.R?S.R.sw.join('.')+'/'+TH.cu+rApart():'';
function rMap(){if(!S?.R)return TH.map;const k=rKey();if(k!==rmK){rmK=k;const w=rApart()?'~':'.';rmM=RMAPS[TH.cu].map(r=>[...r].map(c=>c==='w'?w:c));for(const[a,b]of S.R.sw){const y=Math.floor(a/MW),v=Math.floor(b/MW),t=rmM[y][a%MW];rmM[y][a%MW]=rmM[v][b%MW];rmM[v][b%MW]=t}}return rmM}
const canMove=st=>!rBelt(st)&&stations().some(o=>o.st===st&&o.ty!=='V'&&o.ty!=='~');
/* the easier jobs: a fast knife and a cooking class */
let rlK='',rlV=null;const rLv=D=>{const k=D.n+rHas(1)+rCard(4);if(k!==rlK){rlK=k;const c=rCard(4)?1:0;rlV={...D,cuts:Math.max(1,D.cuts-(rHas(1)?D.cuts>3?2:1:0)),turns:Math.max(1,D.turns-c),sides:Math.max(1,D.sides-c),beat:Math.max(2,D.beat-c*2),notes:Math.max(2,D.notes-c)}}return rlV};
const rCost=i=>Math.round(UPS[i][1]*(S.R.sur[S.cs]===4?.5:1));
/* what a dish or drink brings in, in coins */
function rCoins(S,n,r,sum,late=0){const X=S.R;let v=sum/RCOIN+(late&&r<9&&THEMES[S.th].cu===2?5:0);if(r===9)return Math.max(1,Math.round(v*(X.k.includes(5)?3:1)));if(X.k.includes(0))v*=1.5;if(X.k.includes(1))v+=4;if(X.sur[S.cs]===2)v+=3;if(X.sur[S.cs]===1&&X.gd>1&&n>=X.g&&n<X.g+3)v*=2;return Math.round(v)}
const rLate=(b,f)=>f<b*.17;function rPaid(S,n,r,sum,g){const X=S.R,late=r<9&&rLate(g[0],g[2]),c=rCoins(S,n,r,sum,late);if(late&&THEMES[S.th].cu===2){X.tr=(X.tr||0)+1;X.tw=r}X.c+=c;X.tc+=c;if(r<9&&X.sur[S.cs]===5&&X.gd===2&&n>=X.g&&n<X.g+3)X.cr++}
/* buttons in the morning and in the evening. 26 buy, 27 swap two counters, 28 pick a card, 29 ready */
function rAct(S,id,st,kd,q){const X=S.R;if(!X||!S.P[id])return'';const am=(S.ph==='c'||S.ph==='b');
 if(kd===26&&am&&!X.b&&UPS[st]&&!X.u.includes(st)&&X.c>=rCost(st)&&(st!==4||X.h<3)){X.c-=rCost(st);X.b=1;if(st===4)X.h++;else X.u.push(st);return'buy'}
 if(kd===27&&am&&!X.m){const b=Math.round(q*1000);if(b!==st&&canMove(st)&&canMove(b)){X.sw.push([st,b]);X.m=1;return'swap'}return'no'}
 if(kd===28&&S.ph==='v'&&st<2){X.v[id]=st;return'vote'}
 if(kd===29&&am){X.v[id]=1;return'ready'}
 if(X.ev&&S.ph==='p'&&evPlay()){if(kd===30&&evHow()!=='flow'){X.ev[2]+=Math.round(clamp(q,0,1)*20);return'ev'}if(kd===31&&evHow()==='flow'&&st<evN()){evCatch(X.ev,st);return'ev'}}return''}
function rDayDone(S){const X=S.R;clean(S);X.v={};if(S.cs===DAYS-1){X.e=1;S.ph='e';return}
 const left=CARDS.map((_,i)=>i).filter(i=>!X.k.includes(i)&&(i!==3||X.h<3)).sort((a,b)=>rng(S.sd+a*733+S.cs*51)-rng(S.sd+b*733+S.cs*51));X.o=[left[0],left[1]];S.ph='v';S.cd=VOTET}
/* the clock of this mode */
function rTick(S,dt,host){
 const D=DIFF[S.df],X=S.R,H=humans(0);
 if(S.ph==='c'||S.ph==='b'){S.cd-=dt;if(!host)return;if(S.cd>3.4&&H.length&&H.every(i=>X.v[i]!=null))S.cd=3.4;if(S.cd<=0){X.v={};S.ph='p'}return}
 if(S.ph==='v'){S.cd-=dt;if(!host)return;if(S.cd>1.3&&H.length&&H.every(i=>X.v[i]!=null))S.cd=1.3;if(S.cd<=0){
   const n=[0,0];for(const i in X.v)n[X.v[i]]++;const w=n[0]===n[1]?(rng(S.sd+S.cs*17)<.5?0:1):n[0]>n[1]?0:1,k=X.o[w];X.k.push(k);if(k===3)X.h=Math.min(3,X.h+1);X.L=k+1;
   X.v={};X.b=0;X.m=0;X.g=-9;X.gd=0;X.evd=0;X.pt=null;X.pn=9;if(X.jar){X.c+=X.jar;X.tc+=X.jar}X.jl=X.jar;X.jar=0;S.cs++;CS=S.cs;S.th=S.mx[S.cs];TH=THEMES[S.th];S.t=DAYLEN[S.cs];S.ph='b';S.cd=SHOPT}return}
 if(S.ph!=='p')return;
 if(X.ev){evTick(S,dt,host);return}
 const T=S.T[0],len=DAYLEN[S.cs],n=clamp(Object.keys(S.P).filter(i=>S.P[i].t===0).length,1,3),day=S.cs,sur=X.sur[day];S.t=Math.max(0,S.t-dt);
 const prog=1-S.t/len,rush=prog>(X.k.includes(3)?.45:.6);T.dc=Math.max(0,T.dc-dt);
 for(const st in T.k){const s=T.k[st],ty=at(st%MW,Math.floor(st/MW));if(isHot(ty)&&s.g>=1&&TH.cook[ty][s.i])s.g=X.u.includes(3)?1:Math.min(2,s.g+dt/(D.burn*(X.k.includes(4)?.6:1)))}
 rBeltStep(S,T,dt,host);petTick(S,T,dt,host);
 for(const o of T.o){o.t-=dt;if(o.gt>0)o.gt=Math.max(0,o.gt-dt)}
 if(!host)return;
 T.o=T.o.filter(o=>{if(o.t>0)return true;T.m++;T.c=0;T.cb=0;X.h--;return false});
 if(X.h<=0){X.h=0;X.e=2;clean(S);S.ph='e';return}
 if(!X.evd&&prog>=.25&&X.gd!==1&&X.gd!==2){X.ev=[EVK[TH.cu][S.cs],0,0,0];for(const b of bots){b.evq=0;b.evb=-1;b.job=null;b.tj=b.hd=-1}return}
 const group=sur===1||sur===5,wait=(X.u.includes(0)?1.25:1)*(X.k.includes(0)?.88:1)*(X.k.includes(2)?1.2:1)*(sur===2?.88:1);
 const make=(r,g,k)=>{const n1=T.oi++,m=Math.min(300,Math.round(RASK[S.df]*RCROWD[n]**.6*(.9+TH.menu[r].lv*.06)*wait*k));T.o.push({n:n1,r,m,w:X.k.includes(5)||rng(S.sd+n1*7919+day*131)<.4?1:0,t:m,g,gt:0})};
 T.ot-=dt;
 /* a birthday party, or the critic: wait until the room is empty, then three tables together */
 if(group&&!X.gd&&prog>=(sur===5?.58:.4))X.gd=1;
 if(X.gd===1){if(!T.o.length&&(T.ot=Math.min(T.ot,2))<=0){X.g=T.oi;X.gd=2;const a=Math.floor(rng(S.sd+7)*3);for(let i=0;i<3;i++)make((a+i)%3,0,n===1?2:n===2?1.55:1.35);T.ot=6}return}
 if(X.gd===2&&!T.o.some(o=>o.n>=X.g&&o.n<X.g+3)){X.gd=3;T.ot=3}
 if(X.gd===2)return;
 if(S.t<=0){if(!T.o.length)rDayDone(S);return}
 const max=n===1&&!rush&&day<2?2:!day&&!rush?2:3,roll=k=>rng(S.sd+T.oi*104729+day*37+k*6151),pair2=X.k.includes(1)&&T.o.length<=max-2&&roll(5)<.45;
 if(!T.o.length&&T.ot>4)T.ot=4;
 if(T.o.length<max&&T.ot<=0){const bus=Math.floor(rng(S.sd+day*61+3)*3),r=sur===3&&roll(2)<.85?bus:Math.floor(roll(0)*3);if(pair2){const g=T.oi+1;make(r,g,1.25);make((r+1)%3,g,1.25)}else make(r,0,1);
  T.ot=Math.max(4,RGAP[S.df]*RCROWD[n]*(1-.08*day)*(rush?.66-.05*day:1)*(X.k.includes(2)?.82:1)*(sur===3?.85:1))}}
const rStars=()=>{const X=S.R;return X.e===1?1+(X.cr>=3?1:0)+(S.T[0].m<=1?1:0):0},flop=()=>REST()&&S.R.e===2;
/* what the kitchen shouts at the top: [words, colour, key] */
let rsK='',rsT=0;function rSay(now){const X=S.R,T=S.T[0],sn=rSoon();if(sn)return['The rafts drift apart in '+sn+'!','#ffb09a'];const m=rApart()?['The rafts drifted apart! Throw food with R','#8ae0d0']:X.gd===2?rSur()===5?['The food critic is here! Serve all three dishes','#ffb0dc']:['Birthday party! Three tables, double coins','#ffe26a']:X.gd===1?[rSur()===5?'The food critic is on the way…':'A birthday party is on the way…','#ffe9a8']:S.t<=0?['Last guests! Then we close','#c8f0a0']:1-S.t/DAYLEN[S.cs]>(X.k.includes(3)?.45:.6)?['Rush time! The guests come faster','#ff9a5a']:X.h===1?['Careful! Only one heart left','#ff9a80']:null,k=S.cs+(m?m[0]:'')+(rApart()?Math.floor(rTau()/DRIFT):'');if(k!==rsK){rsK=k;rsT=now;if(m)chime('order')}return m&&now-rsT<5500?m:null}
const CRITIC={s:['#f0d0b0','#c89a74'],h:['#e8e8f0','#a0a0b4','#ffffff'],f:'long',top:['#3a2a5a','#1c1430']},rFolk=(s,k)=>mode==='play'&&REST()&&k===0&&rSur()===5&&S.R.gd===2&&s.st!=='idle'&&s.n===S.R.g?CRITIC:null;

/* ───────── pictures ───────── */
const rPic=id=>hdTool('rs'+id,64,52,(p,g)=>{const RED=['#e2452f','#96241a','#ff9a80'],GO=['#ffc93a','#c8881a','#fff2a0'],HT=['#f04a5a','#a01c30','#ff9aa4'],WH=['#fffaf0','#c8b8a0','#ffffff'],GR=['#5cb044','#2c6c2c','#a8e070'];
 const heart=(x,y,s=1)=>p(many(ov(x-6*s,y-4*s,7*s,7*s),ov(x+6*s,y-4*s,7*s,7*s),poly(x-12.5*s,y-1*s,x+12.5*s,y-1*s,x,y+13*s)),HT,6);
 if(id==='h1')heart(32,24,1.7);else if(id==='h0')p(many(ov(22,17,12,12),ov(42,17,12,12),poly(11,22,53,22,32,46)),['#b09a8c','#8a7468','#c8b6aa'],3);
 else if(id==='c'){p(ov(32,26,20,20),GO,8);p(ov(32,26,13,13),['#f0b428','#b87a14','#ffe27a'],3);p(rr(29,18,6,16,2),['#fff2a0','#e0a020','#ffffff'],2,0)}
 else if(id==='u0'){p(tube([4,8,20,16,44,16,60,8],1.2),['#5a4a6a','#3a2c48','#8a7a9a'],1);for(const[x,y]of[[14,24],[32,28],[50,24]]){p(rr(x-3,y-11,6,5,1),['#5a4a6a','#3a2c48','#8a7a9a'],2);p(ov(x,y+3,8,10),['#ffc04a','#d07a1a','#fff6b8'],6)}}
 else if(id==='u1'){p(poly(4,28,38,10,44,26,14,42),['#e4ecf4','#98a8b8','#ffffff'],7);p(rr(39,12,22,12,4),['#7a4428','#40200e','#b07850'],5)}
 else if(id==='u2'){p(curve(6,40,8,18,20,14,27,24,42,30,58,33,60,42,34,44,6,40),RED,9);p(rr(5,40,56,6,3),WH,3);for(const x of[26,33,40])p(tube([x,25+(x-26)*.4,x+4,31+(x-26)*.2],1.2),WH,1,0);for(const y of[20,28,36])p(rr(-1,y,6,2,1),GO,1,0)}
 else if(id==='u3'){p(ov(32,30,19,19),RED,10);p(ov(32,30,13,13),WH,3);p(rr(28,4,8,8,2),['#8a94a4','#4a5464','#d8e0ea'],3);p(tube([32,30,32,21],1.4),['#3a2a24','#3a2a24','#3a2a24'],1,0);p(tube([32,30,39,33],1.4),['#3a2a24','#3a2a24','#3a2a24'],1,0)}
 else if(id==='u4'){p(tube([24,34,20,16],1.3),GR,1);p(tube([32,34,32,14],1.3),GR,1);p(tube([40,34,46,18],1.3),GR,1);for(const[x,y,c]of[[19,14,['#ff8ab0','#c84a78','#ffd0e0']],[33,10,GO],[46,16,['#b48ae8','#7850b0','#e0ccff']]]){p(many(ov(x-4,y,4,4),ov(x+4,y,4,4),ov(x,y-4,4,4),ov(x,y+4,4,4)),c,3);p(ov(x,y,2.6,2.6),['#fff2a0','#e0a020','#ffffff'],1,0)}p(poly(18,30,46,30,41,50,23,50),['#6fa8e0','#3a68a8','#b8dcff'],8)}
 else if(id==='k0'){p(ov(32,42,27,6),['#dfe7ee','#8a9aae','#ffffff'],4);p(curve(9,39,10,14,32,10,54,14,55,39,32,43,9,39),['#cfd8e2','#7f8ea2','#ffffff'],14);p(ov(32,9,4.4,4.4),GO,4)}
 else if(id==='k1'){for(const x of[8,46])p(rr(x,22,10,24,3),['#b0703a','#6e3c18','#dca468'],4);p(ov(32,26,24,10),WH,6);p(rr(29,33,6,14,2),['#b0703a','#6e3c18','#dca468'],3);for(const x of[20,32,44])p(ov(x,24,5,2.6),['#f58a2c','#b85414','#ffc070'],2)}
 else if(id==='k2'){const N=['#7a4ab8','#46246e','#b890f0'];p(tube([22,40,22,10],1.8),N,2);p(tube([46,36,46,6],1.8),N,2);p(poly(21,8,47,4,47,12,21,16),N,3);p(ov(17,41,7,5,-.3),N,4);p(ov(41,37,7,5,-.3),N,4)}
 else if(id==='k3'){p(poly(4,26,32,4,60,26,54,26,54,48,10,48,10,26),['#f6d8a0','#c89a5a','#fff2d0'],8);p(poly(2,28,32,3,62,28,57,31,32,11,7,31),RED,4);heart(32,30,.85)}
 else if(id==='k4'){p(many(ov(19,18,11,10),ov(45,18,11,10),ov(32,13,12,11),rr(17,20,30,22,2)),WH,8);p(rr(16,37,32,9,2),['#f0e4d0','#b8a488','#ffffff'],3)}
 else if(id==='k5'){p(tube([40,16,50,2],1.6),RED,1);p(poly(14,12,46,12,41,48,19,48),['#ffb84a','#d8741c','#ffe6a0'],9);p(rr(13,9,34,6,2),WH,3);p(ov(46,14,8,8),['#ffe04a','#d8a01a','#fff8b0'],4)}
 else if(id==='star'||id==='star0'){const a=[];for(let i=0;i<10;i++){const q=-Math.PI/2+i*Math.PI/5,r=i%2?10:23;a.push(32+Math.cos(q)*r,28+Math.sin(q)*r)}p(poly(...a),id==='star'?GO:['#b09a8c','#8a7468','#c8b6aa'],7)}
 else if(id==='mv'){p(rr(12,18,40,26,4),['#b0703a','#6e3c18','#dca468'],7);p(rr(12,18,40,9,3),['#ecc48c','#c4925a','#fbe4b8'],4);p(poly(9,3,9,15,1,9),GO,2);p(poly(55,3,55,15,63,9),GO,2);p(rr(10,7,44,4,1),GO,2)}});
const rUrl={},rImg=(id,c)=>{const e=new Image;e.src=rUrl[id]??=rPic(id).toDataURL();e.alt='';e.className=c||'';return e};

/* ───────── the panel ───────── */
let rpK='',rbK='',mvOn=false,mvA=-1,mvD='';
const moving=()=>mvOn&&REST()&&(S.ph==='c'||S.ph==='b')&&!S.R.m&&S.cd>2.9;
function mvPick(){if(target<0)return;if(!canMove(target)){flash('That one stays here');beep([160],.05);return}
 if(mvA<0){mvA=target;sfx('ui_tap',.5);flash('Now walk to another one and press E');return}
 if(mvA===target){mvA=-1;flash('Let go. Pick another one');return}
 const r=send(mvA,27,target/1000);mvA=-1;mvOn=false;if(r==='swap'){sfx('whoosh');flash('They traded places!')}}
function rUI(){
 const box=$('rp'),bar=$('rbar'),on=REST()&&mode==='play';document.body.classList.toggle('resto',on);if(!on){box.hidden=true;twBar(bar);$('mvbar').hidden=true;rpK=rbK='';return}
 const X=S.R;bar.hidden=false;{const k=X.h+'.'+X.c;if(k!==rbK){const was=rbK.split('.');if(rbK&&+was[0]>X.h){bar.classList.remove('hurt');void bar.offsetWidth;bar.classList.add('hurt');sfx('oops')}rbK=k;const c=el('span','cc');c.append(rImg('c'),el('b','',X.c));bar.replaceChildren(...[0,1,2].map(i=>rImg(i<X.h?'h1':'h0')),c);bar.title=X.h+' of 3 hearts, '+X.c+' coins'}}
 const am=S.ph==='c'||S.ph==='b',pm=S.ph==='v',dk=S.cs+S.ph;if(mvD!==dk){mvD=dk;mvOn=false;mvA=-1}
 const mv=moving();if(!mv){mvOn=false;mvA=-1}$('mvbar').hidden=!mv;if(mv)$('mvt').textContent=mvA<0?'Walk to a counter and press '+KN('e')+' to pick it':'Walk to another one and press '+KN('e')+' to trade places';
 const show=(am&&S.cd>3.2&&!mv)||pm;box.hidden=!show;if(!show){rpK='';return}
 $('rpt')&&($('rpt').textContent=Math.max(0,Math.ceil(S.cd-(am?3:0)))+'s');
 const H=humans(0),nm=new Map(peers().map(p=>[p.id,p.p])),k=JSON.stringify([S.ph,S.cs,TH.no,X,H,meId]);if(k===rpK)return;rpK=k;
 const back=()=>$('world').focus({preventScroll:true}),me1=X.v[meId],head=el('div','rhd'),ti=el('small','');ti.id='rpt';ti.textContent=Math.max(0,Math.ceil(S.cd-(am?3:0)))+'s';
 if(am){
  head.append(el('h1','','Day '+(S.cs+1)+' of '+DAYS+': '+['appetizers','main courses','desserts'][S.cs]),ti);
  const s=SURP[rSur()],sb=el('p','rsur');sb.append(el('b','',s[0]+'. '),(X.jl?'Your kimchi is ready and earned '+X.jl+' coins! ':'')+s[1]+(rSur()===3?' Get ready for '+TH.menu[Math.floor(rng(S.sd+S.cs*61+3)*3)].n+'!':''));
  const menu=el('div','rmenu');menu.append(...TH.menu.map(r=>{const e=el('div','');e.append(img(PLATE+r.k),el('span','',r.n));return e}));
  const shop=el('div','rshop');UPS.forEach(([n,c,t],i)=>{const b=el('button','plain'),own=X.u.includes(i),cost=rCost(i),full=i===4&&X.h>2,p=el('u','');b.append(rImg('u'+i),el('b','',n),el('span','',t));if(own)p.append('You have it');else if(full)p.append('Hearts are full');else p.append(rImg('c'),String(cost));b.append(p);b.disabled=own||full||X.b||X.c<cost;if(own)b.classList.add('own');b.onclick=()=>{if(send(i,26)==='buy'){sfx('coin_reward');flash(n+': '+t)}back()};shop.append(b)});
  const row=el('div','rrow'),mb=el('button','plain'),go=el('button','go');mb.append(rImg('mv'),X.m?'Counter moved':'Move one counter');mb.disabled=!!X.m;mb.onclick=()=>{mvOn=true;mvA=-1;sfx('ui_tap',.4);back()};
  const rd=H.filter(i=>X.v[i]!=null).length;go.textContent=me1!=null?'Waiting for the others ('+rd+' of '+H.length+')':H.length>1?'I’m ready ('+rd+' of '+H.length+')':'Open the doors';go.disabled=me1!=null;go.onclick=()=>{send(0,29);sfx('dish_complete',.6);back()};row.append(mb,go);
  const lab=el('p','rlab');lab.append(X.b?'Bought! You can buy one more thing tomorrow.':'Buy one thing for the restaurant. You have ',...(X.b?[]:[rImg('c'),el('b','',X.c),' coins.']));
  const kt=RINFO[TH.cu],ki=el('p','rkit');ki.append(el('b','',kt[0]+'. '),kt[1]);const rule=S.cs?[ki]:[el('p','rrule','Guests ask for a dish by name. If one leaves upset, you lose a heart. Lose all three and the restaurant closes.'),ki];
  box.replaceChildren(head,...rule,sb,menu,lab,shop,row)}
 else{
  head.append(el('h1','','Day '+(S.cs+1)+' is done!'),ti);
  const cs=el('div','rcards');X.o.forEach((c,i)=>{const[n,good,bad]=CARDS[c],b=el('button','rcard c'+i),f=el('div','rfaces');b.append(el('b','',n),rImg('k'+c),el('span','ok','＋ '+good),el('span','bad','− '+bad),f);for(const id of H)if(X.v[id]===i){const q=nm.get(id),w=el('span','');w.append(face1(int(q?.k,0,11)),q?nick(q.n):'');f.append(w)}b.setAttribute('aria-pressed',me1===i);b.onclick=()=>{send(i,28);sfx('ui_tap',.5);back()};cs.append(b)});
  box.replaceChildren(head,el('p','rlab',S.T[0].d+' dishes served so far, '+X.c+' coins saved, '+X.h+(X.h===1?' heart':' hearts')+' left.'),el('p','rsur',H.length>1?'Pick a card together. The card with the most votes wins, and it stays for the rest of the game.':'Pick one card. It stays for the rest of the game.'),cs)}}
/* the score sheet at the end */
function rBoard(){const X=S.R,T=S.T[0],n=rStars(),t=el('div','rend'),st=el('div','rst'),goal=(ok,s)=>{const e=el('div','rg'+(ok?' ok':''));e.append(rImg(ok?'star':'star0'),el('span','',s));return e};
 for(let i=0;i<3;i++)st.append(rImg(i<n?'star':'star0'));const tb=el('table','board'),row=(a,b)=>{const r=el('tr','way');r.append(el('th','',a),el('td','',b));tb.append(r)};
 row('Days finished',(X.e===1?DAYS:S.cs)+' of '+DAYS);row('Dishes served',T.d);row('Guests who left upset',T.m);row('Coins earned',X.tc);if(X.k.length)row('Cards',X.k.map(i=>CARDS[i][0]).join(', '));if(X.u.length)row('Bought',X.u.map(i=>UPS[i][0]).join(', '));
 t.append(st,goal(X.e===1,'Stay open for three days'),goal(X.cr>=3,'Serve the food critic all three dishes'),goal(X.e===1&&T.m<=1,'No more than one upset guest'),tb);return t}
/* the menus: one country and one team */
function rMenus(){const h=game1>3,l=S?.gm>3;document.body.classList.toggle('ra',game1>4);document.body.classList.toggle('rh',h);document.body.classList.toggle('rl',l);
 for(const[id,on]of[['menu10',h],['menu20',l]]){const n=$(id).parentNode.firstChild,w=on?'Country':'Appetizer';if(n.nodeValue!==w)n.nodeValue=w}
 {const a=game1>4;$('npl').textContent=a?'How many chefs?':'Team size';$('np0').textContent=a?'Just me':'Just me'}$('np2').textContent=game1>4?'Me + 1 NPC':h?'2 chefs':'2v2';$('np3').textContent=game1>4?'Me + 2 NPCs':h?'3 chefs':'3v3';$('np0').title=h?'':'';{const n=game1===3;$('twr').hidden=!n;$('tw0').setAttribute('aria-pressed',!tw1);$('tw1').setAttribute('aria-pressed',tw1);if(n&&tw1){$('npl').textContent='How many chefs?';$('np2').textContent='Me + 1 NPC';$('np3').textContent='Me + 2 NPCs'}document.body.classList.toggle('rl',!!S&&(S.gm>3||S.gm===3&&S.tw===1));if(S&&mode==='lobby'){$('tw2').hidden=S.gm!==3;$('tw2').textContent=S.tw?'Together: one team, reach the goal':'Versus: two teams'}}}

/* ───────── Restaurant: every country has its own kitchen ─────────
   w is a plank between the two rafts, ~ is water or the way in for the crowd. BELT is the row of the moving belt */
const RMAPS=[
 ['#OO#NN##~#a#b#c##','#.......w.......d','#.......w.......#','#......#~B..B...e','#..PPP.#~k..B...#','#......#~B..B...f','V.......w.......#','V.......w.......g','#VV##DDX~##h#i#j#'],
 ['#OO#NN#~~~#a#b#c#','#...............d','#...............#','#.....#...B.....e','#.PPP.#...k.BBB.#','#.....#...B.....f','V...............#','V...............g','#VVX#DD~~~#h#i#j#'],
 ['#OO#NN###a#b#c#d#','#...............#','#...............e','#...............#','#.#############.f','#...............#','V..PPP..BBBBB...g','V...............#','#VV#XDD#h#i#j#k##']];
const RINFO=[['River rafts','The two rafts drift apart now and then. Throw food across with R!'],['Market alley','The alley fills with people. They slow you down, so find a gap!'],['Belt kitchen','Food on the belt rides to the left. A finished dish on the belt serves itself!']];
const rCu=()=>GM===4&&S?.R?TH.cu:-1,rTau=()=>DAYLEN[S.cs]-S.t,rOne=()=>Object.keys(S.P).filter(i=>S.P[i].t===0).length<2;
/* the rafts: a round of 40 seconds. They drift apart for the last 14, or 9 for somebody who cooks alone */
const DRIFT=40,rApart=()=>{if(rCu()!==0||S.ph!=='p'||S.t<=0)return 0;const u=rTau()%DRIFT,len=rOne()?9:14;return u>=DRIFT-len?1:0},rSoon=()=>{if(rCu()!==0||S.ph!=='p'||S.t<=0)return 0;const u=DRIFT-(rOne()?9:14)-rTau()%DRIFT;return u>0&&u<4?Math.ceil(u):0};
const BELT=4*MW+2,BELTN=13,BSTEP=.75,rBelt=st=>rCu()===2&&st>=BELT&&st<BELT+BELTN;
/* the belt: one step to the left at a time. A finished dish at the end is served by itself, without the finishing touch */
function rBeltStep(S,T,dt,host){const X=S.R;if(TH.cu!==2)return;X.bt=(X.bt||0)+dt;if(X.bt<BSTEP)return;X.bt=0;if(!host)return;
 const end=T.k[BELT];if(end&&TH.menu.some((r,i)=>end.i===PLATE+r.k&&T.o.some(o=>o.r===i))){S.P['~belt']={t:0,h:end.i,a:0,q:end.q||[0,0,0]};delete T.k[BELT];act(S,'~belt',6*MW,3,.6);delete S.P['~belt']}
 const used=new Set(peers().filter(q=>S.P[q.id]).map(q=>q.p.w));
 for(let i=1;i<BELTN;i++){const a=BELT+i,b=a-1;if(T.k[a]&&!T.k[b]&&!used.has(a)){T.k[b]=T.k[a];delete T.k[a]}}}
/* how far to the right an item is still drawn while it rides */
const rRide=(st,K)=>{let s=st;while(s>=BELT&&K[s])s--;return s<BELT?0:16*(1-clamp((S.R.bt||0)/BSTEP,0,1))};
/* the crowd in the alley. Everyone works it out from the clock, so all players see the same people */
const rCrowd=()=>{if(rCu()!==1||S.ph!=='p'||S.t<=0)return[];const t=rTau(),n=3+S.cs+(1-S.t/DAYLEN[S.cs]>.6?2:0),out=[];for(let i=0;i<n;i++){const T=11+i*1.7,k=Math.floor((t+i*3.1)/T),u=((t+i*3.1)%T)/6.4;if(u>1)continue;const dir=(i+k)%2,q=rng(S.sd+i*97+k*31);out.push({x:120+(i%3)*16+(q-.5)*6,y:(dir?1-u:u)*160-8,d:dir?3:0,m:1,k:FOLK[Math.floor(q*FOLK.length)],f:1,h:'',w:false,id:'',vy:dir?-1:1})}return out};
const rNear=(x,y)=>rCrowd().find(c=>Math.hypot(c.x-x,c.y-y)<11);let bumpT=0;
/* ── drawing: the parts that never move are painted once with the room ── */
function rRoom(g,X,Y){const cu=TH.cu,W=MW*16,H=MH*16;
 if(cu===0){for(let y=0;y<H;y+=8){const k=(y/8)%4;R(g,['#d2ac58','#caa250','#d8b462','#c69c4a'][k],X,Y+y,W,8);R(g,'#e8cc84',X,Y+y+1,W,1);R(g,'#8e6a28',X,Y+y+7,W,1);for(let x=(k*37)%50;x<W;x+=50){R(g,'#a07c34',X+x,Y+y,2,7);R(g,'#e8cc84',X+x+2,Y+y+1,1,5)}}
  R(g,'#2f7f78',X+128,Y-32,16,KH-Y+32);for(let y=-32;y<KH-Y;y+=3)R(g,y%2?'#3a9088':'#48a298',X+129+(y*7+90)%9,Y+y,5,1);for(const x of[126,143]){R(g,PAL.o,X+x,Y-32,3,34);R(g,'#c89c48',X+x+1,Y-32,1,34)}}
 else if(cu===1){for(let y=0;y<H;y+=8)for(let x=112;x<160;x+=12){const o=(y/8)%2*6,a=Math.max(112,x-o),b=Math.min(160,x-o+12);R(g,(x*3+y)%5<2?'#7a7280':'#6e6674',X+a,Y+y,b-a,8);R(g,'#565060',X+a,Y+y+7,b-a,1);R(g,'#565060',X+b-1,Y+y,1,8);R(g,'#8c8494',X+a,Y+y,b-a-1,1)}
  /* the way in, a lit arch in the wall, and the way out at the front */
  R(g,PAL.o,X+110,Y-31,52,32);R(g,'#2c2440',X+112,Y-29,48,30);for(let i=0;i<4;i++){R(g,['#4a3c5a','#5c4a62','#745c6a','#8c7070'][i],X+116+i*5,Y-25+i*4,40-i*10,26-i*4)}for(const x of[118,134,150]){R(g,'#ffe08a',X+x,Y-27,4,3);R(g,'#fff6c8',X+x+1,Y-26,2,1)}for(let i=0;i<8;i++)R(g,['#e2452f','#4a78c8','#ffd23a','#5fb04a'][i%4],X+112+i*6,Y-29,5,3);
  R(g,'#6e6674',X+112,Y+H-16,48,KH-Y-H+16);for(let y=H-16;y<KH-Y;y+=8)R(g,'#565060',X+112,Y+y+7,48,1)}
 else{/* the rail along the wall for the little train */R(g,PAL.o,X,Y-9,W,5);R(g,'#c8d0dc',X,Y-8,W,2);R(g,'#6a7488',X,Y-6,W,1);for(let x=4;x<W;x+=12)R(g,'#8a6a42',X+x,Y-8,3,3)}}
/* what moves: the planks between the rafts */
let gapK=0;function rGap(g,X,Y,now){const want=rApart()?1:0;gapK+=(want-gapK)*.08;if(Math.abs(want-gapK)<.01)gapK=want;const w=Math.round(8*(1-gapK)),soon=rSoon();
 for(let y=0;y<9;y++)for(let i=0;i<2;i++){const a=(y*5+i*7+Math.floor((calm?0:now)/260))%12;R(g,'#8ad0c4',X+130+a,Y+y*16+4+i*8,4,1)}
 for(const y of[1,2,6,7]){if(w>0)for(let b=0;b<2;b++){R(g,b?'#caa250':'#d8b462',X+128,Y+y*16+b*8,w,7);R(g,b?'#caa250':'#d8b462',X+144-w,Y+y*16+b*8,w,7);R(g,'#8e6a28',X+128,Y+y*16+b*8+7,w,1);R(g,'#8e6a28',X+144-w,Y+y*16+b*8+7,w,1)}}
 for(const x of[126,143]){R(g,PAL.o,X+x,Y,3,144);R(g,'#e8cc84',X+x+1,Y,1,144)}
 if(soon&&Math.floor(now/200)%2)for(const y of[1,6])R(g,'#ff6a4a',X+128,Y+y*16,16,2),R(g,'#ff6a4a',X+128,Y+y*16+30,16,2)}
/* the top of the belt over its counter */
function rBeltArt(g,x,y,now,first,last){const a=calm?0:Math.floor((S.R.bt||0)/BSTEP*8);R(g,'#3a3646',x,y-5,16,14);R(g,'#565264',x,y-4,16,12);R(g,'#9aa4b4',x,y-6,16,1);R(g,'#9aa4b4',x,y+9,16,1);for(let i=-1;i<3;i++){const X=x+i*8-a+7;for(let k=0;k<5;k++){const q=X+Math.abs(k-2);if(q>=x&&q<x+15)R(g,'#ffcf4a',q,y-1+k,2,1)}}if(first||last){R(g,PAL.o,first?x:x+14,y-6,2,16);R(g,'#c8d0dc',first?x:x+15,y-5,1,14)}}
/* the little train brings urgent orders along the wall */
let trSeen=-1,trT=-9e9;function rTrain(g,X,Y,now){const n=S.R.tr||0;if(n!==trSeen){if(trSeen>=0&&n>trSeen){trT=now;sfx('whoosh',.6);flash('Express order! 5 extra coins')}trSeen=n}
 const u=(now-trT)/1500,x=X+(u<1?236*(1-u)+4:236),y=Y-19;R(g,PAL.o,x,y+2,32,11);R(g,PAL.o,x-3,y+6,4,7);R(g,'#f6f9ff',x+1,y+3,30,6);R(g,'#f6f9ff',x-2,y+7,4,3);R(g,'#ffffff',x+3,y+3,26,2);R(g,'#3a8ad8',x-2,y+9,33,2);R(g,'#2a3850',x,y+5,4,2);for(let i=0;i<4;i++)R(g,'#8ad0f0',x+7+i*6,y+5,4,2);for(const q of[3,12,20,27])R(g,'#3a3442',x+q,y+12,3,1);if(u<1)thing(g,PLATE+TH.menu[S.R.tw||0].k,x+9,y-8)}
/* the live things of each kitchen, painted under the counters and the chefs */
const rLive=(g,now)=>{const c=rCu();if(c===0)rGap(g,OX,OY,now);else if(c===2)rTrain(g,OX,OY,now)};
/* ───────── Restaurant: the big moment of the day. The whole team stops cooking and plays one short game together ─────────
   kinds: 1 bayanihan (carry the hut on the beat), 2 boodle fight (fill the long table), 3 kimjang (rub the kimchi, fill the jars), 4 tteok and 6 mochi (pound on the beat), 5 flowing noodles (catch them).
   S.R.ev is [kind, seconds so far, team score, which noodles are caught]. The guests wait and nothing burns meanwhile. First EVIN seconds to read, then EVLEN to play, then the result */
const EVIN=4,EVLEN=15,EVOUT=3.2,EVK=[[1,2,1],[3,4,3],[5,6,5]],EVMAX=30;
const EVT=[0,['Bayanihan!','Neighbors carry a whole house together. Press F when the ring closes on the yellow circle!','beat'],['Boodle fight!','Fill the long banana leaf table for everyone. Press E and F in turn, as fast as you can!','mash'],['Kimjang day!','Rub the chili paste into the cabbage and fill the jars. Press E and F in turn, as fast as you can!','mash'],['Pound the tteok!','Swing the big hammer together. Press F when the ring closes on the yellow circle!','beat'],['Flowing noodles!','Press F when noodles float past your ring. If you miss, a teammate can still catch them!','flow'],['Pound the mochi!','Swing the big hammer together. Press F when the ring closes on the yellow circle!','beat']];
const evOn=()=>REST()&&S.ph==='p'&&!!S.R.ev,evHow=()=>EVT[S.R.ev[0]][2],evPlay=()=>{const t=S.R.ev[1]-EVIN;return t>=0&&t<=EVLEN};
const evStep=()=>[1.15,1,.88][S.cs]-S.df*.06,evBeats=()=>Math.floor((EVLEN-1.2)/evStep()),evBeatAt=i=>1.2+i*evStep(),evWin=()=>[.24,.2,.16][S.df];
/* the noodles: when each one starts, how long it floats, and where the rings are */
const EVNN=[14,17,20],evFlow=()=>[2.9,2.5,2.2][S.cs]-S.df*.15,evN=()=>EVNN[S.cs],evNood=i=>.3+i*(EVLEN-3.4)/evN()+rng(S.sd+i*53+S.cs)*.35,evGold=i=>rng(S.sd+i*71+S.cs*5)<.2,evZone=(j,n)=>n<2?.62:.34+j*(.44/(n-1));
const evTeam=()=>peers().filter(p=>S.P[p.id]?.t===0).sort((a,b)=>a.id<b.id?-1:1).slice(0,3);
const evGoal=n=>{const h=evHow();return h==='mash'?Math.round([44,58,74][S.df]*(n<2?1:n*.85)):h==='beat'?Math.max(1,Math.round(evBeats()*n*.85)):Math.round(evN()*.85)};
const evFrac=()=>{const e=S.R.ev;return clamp(e[2]/evGoal(Math.max(1,evTeam().length)),0,1)};
/* the host runs the clock, the NPCs and the prize */
function evTick(S,dt,host){const X=S.R,e=X.ev;e[1]+=dt;if(!host)return;const t=e[1]-EVIN,h=evHow();
 if(t>0&&t<EVLEN)for(const b of bots){if(h==='mash'){b.evq=(b.evq||0)+dt*[3,3.8,4.8][S.df];while(b.evq>=1){b.evq--;e[2]++}}
  else if(h==='beat'){const i=Math.floor((t-1.2)/evStep());if(i>=0&&i<evBeats()&&b.evb!==i+S.cs*100){b.evb=i+S.cs*100;if(Math.random()<.82)e[2]++}}
  else{const L=evTeam(),j=L.findIndex(p=>p.id===b.id);for(let i=0;i<evN();i++){const a=evNood(i)+evZone(j,L.length)*evFlow();if(t>=a&&t<a+.2&&!(e[3]>>i&1)&&b.evb!==i+S.cs*100){b.evb=i+S.cs*100;if(Math.random()<.6)evCatch(e,i)}}}}
 if(e[1]>EVIN+EVLEN+EVOUT){const f=evFrac(),c=Math.round(EVMAX*f)+(f>=1?10:0);X.c+=c;X.tc+=c;if(e[0]===3)X.jar=Math.round(6*f)*3;X.ev=null;X.evd=1}}
const evCatch=(e,i)=>{if(e[3]>>i&1)return;e[3]|=1<<i;e[2]+=evGold(i)?2:1};
/* a press. The timing is judged on each player's own computer */
let evK='',evKey='e',evBuf=0,evSent=0,evHit=0,evMiss=0,evDone=-1,evFx=[];
function evPress(k){if(!evOn()||!S.P[meId]||!evPlay())return;const h=evHow(),t=S.R.ev[1]-EVIN;
 if(h==='mash'){if(coarse()||k==='any')k=evKey;if(k!==evKey){beep([150],.03);return}evKey=evKey==='e'?'f':'e';evBuf++;evHit=.12;beep([evKey==='e'?330:415],.03);if(evBuf>=6)evFlush();return}
 if(h==='beat'){const i=Math.round((t-1.2)/evStep());if(i<0||i>=evBeats()||i===evDone)return;evDone=i;const d=Math.abs(t-evBeatAt(i));if(d<=evWin()){send(0,30,.05);evHit=.3;beep([523,659],.05);evFx.push([d<evWin()*.4?'Perfect!':'Good!',performance.now()])}else{evMiss=.3;beep([150]);evFx.push(['Too '+(t<evBeatAt(i)?'early':'late'),performance.now()])}return}
 const L=evTeam(),z=evZone(Math.max(0,L.findIndex(p=>p.me)),L.length),e=S.R.ev;let b=-1,m=9;for(let i=0;i<evN();i++)if(!(e[3]>>i&1)){const d=Math.abs((t-evNood(i))/evFlow()-z);if(d<m){m=d;b=i}}
 if(b>=0&&m<[.085,.07,.055][S.df]){send(b,31);evHit=.25;beep(evGold(b)?[784,988]:[587,740],.05);evFx.push([evGold(b)?'Golden noodles!':'Got it!',performance.now()])}else{evMiss=.25;beep([150])}}
function evFlush(){if(evBuf){const n=Math.min(20,evBuf);evBuf-=n;send(0,30,n/20)}evSent=performance.now()}

/* ───────── small visitors that run through each kitchen ─────────
   Philippines: a chicken to catch. Korea: a delivery scooter that races down the alley. Japan: a cat that steals food from the counters unless you chase it off.
   S.R.pt is [state, x, y, target x, target y, seconds left, target counter]: state 1 walks, 2 sits and is about to eat, 3 runs away */
function petTick(S,T,dt,host){const X=S.R,cu=TH.cu;if(cu===1)return;let p=X.pt;if(!p){X.pn-=dt;if(!host||X.pn>0||S.t<8)return;
  if(cu===0){X.pt=[1,248,30+rng(S.sd+S.t)*80,200,80,12,-1];X.pn=20;return}
  const L=Object.keys(T.k).map(Number).filter(st=>at(st%MW,Math.floor(st/MW))==='#');if(!L.length){X.pn=3;return}const st=L[Math.floor(Math.random()*L.length)];X.pt=[1,262,100,st%MW*16+8,Math.floor(st/MW)*16+8,20,st];X.pn=21;return}
 const go=v=>{const dx=p[3]-p[1],dy=p[4]-p[2],l=Math.hypot(dx,dy);if(l<2)return true;const m=Math.min(1,v*dt/l);p[1]+=dx*m;p[2]+=dy*m;return false};
 const near=host&&peers().find(q=>S.P[q.id]?.t===0&&Math.hypot(num(q.p.x,0,999)-p[1],num(q.p.y,0,999)-p[2])<(cu?21:13)&&!isNpc(q.id));p[5]-=dt;
 if(cu===0){if(near){X.c+=5;X.tc+=5;X.pg++;X.pt=null;X.pn=22;return}if(go(46+S.df*8)&&host){p[3]=164+Math.random()*84;p[4]=24+Math.random()*100}if(p[5]<=0&&host){X.pt=null;X.pn=16}return}
 if(p[0]===3){if(go(110)&&host){X.pt=null;X.pn=20}return}
 if(near){p[0]=3;p[3]=262;p[4]=100;X.c+=3;X.tc+=3;X.pg++;return}
 if(p[0]===1){if(rBelt(p[6])&&!T.k[p[6]]&&host){for(let q=p[6];q>=BELT;q--)if(T.k[q]){p[6]=q;break}p[3]=p[6]%MW*16+8}if(go(48+S.df*8)){p[0]=2;p[5]=[2.6,2,1.4][S.df]}}
 else if(p[5]<=0&&host){let s=p[6];if(rBelt(s))while(s>BELT&&!T.k[s])s--;if(T.k[s]){delete T.k[s];X.pe++}p[0]=3;p[3]=262;p[4]=100}}
/* the scooter: worked out from the clock, so everyone sees the same one */
const SCOOT=15,scooter=()=>{if(rCu()!==1||S.ph!=='p'||S.t<=0||S.R.ev)return null;const u=rTau()%SCOOT-(SCOOT-2.6);return u<0?null:u<1.3?{warn:1,y:-8}:{y:(u-1.3)/1.3*176-16}};
let dizzy=0,petK='';
const O3='#2e1422';
function hen3(g,x,y,f,now){x=Math.round(x);y=Math.round(y);const b=calm?0:Math.floor(now/90)%2,Q=(c,a,d,w,h)=>R(g,c,f?x-a-w:x+a,y+d,w,h);R(g,'#00000030',x-6,y+4,12,2);Q(O3,-7,-6,13,9);Q('#c8501e',-6,-5,11,7);Q('#e8843a',-5,-5,6,3);Q('#2a4a3a',-8,-9-b,4,7);Q('#3f7a5a',-7,-8-b,2,5);Q(O3,2,-12,7,8);Q('#e8943a',3,-11,5,6);Q('#e2342a',3,-14,4,3);Q('#ffc93a',8,-9,3,2);Q('#e2342a',7,-7,2,2);Q(O3,5,-10,1,2);Q('#ffc93a',-2,3,1,3-b);Q('#ffc93a',2,3,1,2+b)}
function cat3(g,x,y,f,st,now){x=Math.round(x);y=Math.round(y);const b=calm||st===2?0:Math.floor(now/100)%2,Q=(c,a,d,w,h)=>R(g,c,f?x-a-w:x+a,y+d,w,h);R(g,'#00000030',x-7,y+4,14,2);Q(O3,-9,-6,15,9);Q('#f0a040',-8,-5,13,6);for(const a of[-6,-3,0])Q('#c8701e',a,-5,1,4);Q('#fff6e4',-4,-1,8,2);Q(O3,-11,-12,3,8);Q('#f0a040',-10,-11,1,6);Q(O3,1,-13,10,9);Q('#f0a040',2,-12,8,7);Q(O3,1,-15,3,3);Q(O3,8,-15,3,3);Q('#f0a040',2,-14,1,2);Q('#f0a040',9,-14,1,2);Q('#fff6e4',5,-8,4,3);Q(O3,4,-10,1,2);Q(O3,8,-10,1,2);Q('#e87080',6,-8,1,1);for(const a of[-7,-3,1,4])Q(O3,a,3,2,2-((a&1)===b?1:0))}
function scoot3(g,x,y,now){x=Math.round(x);y=Math.round(y);R(g,'#00000040',x-8,y+4,16,3);R(g,O3,x-3,y-2,6,9);R(g,'#5a5464',x-2,y+3,4,3);R(g,O3,x-7,y-12,14,12);R(g,'#e2342a',x-6,y-11,12,10);R(g,'#ff8a78',x-6,y-11,12,2);R(g,'#ffe08a',x-2,y-5,4,3);R(g,O3,x-9,y-14,18,3);R(g,'#c8d0dc',x-8,y-13,16,1);R(g,O3,x-6,y-28,12,15);R(g,'#3a6ac8',x-5,y-18,10,6);R(g,'#f3c9a0',x-4,y-22,8,4);R(g,'#ffd23a',x-5,y-27,10,5);R(g,'#5a3a2a',x-3,y-21,1,1);R(g,'#5a3a2a',x+2,y-21,1,1);R(g,O3,x-7,y-34,14,8);R(g,'#c8ccd8',x-6,y-33,12,6);R(g,'#ffffff',x-6,y-33,12,2);if(!calm)for(let i=0;i<3;i++)R(g,'#ffffff80',x-5+i*4,y-38-((now/40+i*7)%14),2,5)}
function petDraw(g,now){if(!REST()||S.ph!=='p'||S.R.ev)return;const X=S.R,s=scooter(),me2=S.P[meId];
 if(s){if(s.warn){if(calm||Math.floor(now/140)%2){R(g,O3,OX+130,OY+4,12,16);R(g,'#ff5a3a',OX+131,OY+5,10,14);R(g,'#ffffff',OX+135,OY+7,2,6);R(g,'#ffffff',OX+135,OY+15,2,2)}if(petK!=='s'){petK='s';beep([880,880,1175],.07);flash('Beep beep! A scooter is coming down the alley!')}}
  else{scoot3(g,OX+136,OY+s.y,now);if(petK==='s'){petK='';sfx('whoosh',.8)}if(me2&&dizzy<=0&&!G&&Math.hypot(me.x-136,me.y-s.y)<13){dizzy=1.4;me.x+=me.x<136?-14:14;if(!free(me.x,me.y))me.x=me.x<136?120:152;sfx('oops',.6);flash('Ouch! Watch out for the scooter')}}}
 if(dizzy>0)for(let i=0;i<3;i++){const a=now/180+i*2.1,x=OX+me.x+Math.cos(a)*11,y=OY+me.y-32+Math.sin(a)*4;R(g,O3,x-2,y-2,5,5);R(g,'#ffd23a',x-1,y-1,3,3)}
 const p=X.pt;if(p){const x=OX+p[1],y=OY+p[2],f=p[3]<p[1];if(rCu()===0)hen3(g,x,y-(calm?0:Math.abs(Math.sin(now/110))*3),f,now);else if(rCu()===2){cat3(g,x,y-(p[0]===2?8:0),f,p[0],now);if(p[0]===2&&Math.floor(now/160)%2){R(g,O3,x-3,y-38,7,12);R(g,'#ff5a3a',x-2,y-37,5,10);R(g,'#ffffff',x,y-36,1,5);R(g,'#ffffff',x,y-30,1,1)}}}
 const k=X.pg+'.'+X.pe+'.'+(p?1:0);if(k!==petK&&petK!=='s'){const[a,b,c]=petK.split('.');if(petK&&+a<X.pg){sfx('coin_reward',.5);flash(rCu()===0?'Caught the chicken! 5 coins':'Shoo! You chased the cat off. 3 coins')}else if(petK&&+b<X.pe){sfx('oops',.5);flash('Oh no, the cat ate it!')}else if(p&&c==='0')flash(rCu()===0?'A chicken got in! Run and catch it':'A cat smells food! Run to it before it eats');petK=k}}

/* ───────── drawing the big moment ───────── */
const evWho=(g,k,x,y,z=2,h='',d=0)=>{const[c,q]=mk(32,44);chef(q,16,42,d,0,k,-1,h,false);g.drawImage(c,0,0,32,44,Math.round(x-16*z),Math.round(y-42*z),32*z,44*z)},evPl=(g,id,w,h,x,y,f)=>stamp(g,hdTool('ev'+id,w,h,f),x,y),BAM3=['#d8b85a','#8e7024','#f8e8a0'];
const evText=(g,s,x,y,z=12,c='#fff6d8',al='center')=>{g.font=`bold ${z}px Fredoka,"Trebuchet MS",sans-serif`;g.textAlign=al;g.textBaseline='alphabetic';g.fillStyle=O3;for(const[a,b]of[[-1,0],[1,0],[0,-1],[0,1],[1,1]])g.fillText(s,x+a,y+b);g.fillStyle=c;g.fillText(s,x,y)};
const evFood=(g,nm,x,y,z)=>{const keep=TH;TH=THEMES.find(t=>t.menu.some(r=>r.n===nm))||keep;let d;try{DZ=z;d=hdDish(PLATE+(TH.menu.find(r=>r.n===nm)||TH.menu[0]).k)}finally{DZ=1;TH=keep}stamp(g,d,x-d.width/2,y-d.height/2)};
const evIng=(g,nm,x,y,z)=>{const keep=TH;TH=THEMES.find(t=>Object.values(t.ing).some(o=>o.n===nm));try{if(TH)midStamp(g,hdFood(Object.keys(TH.ing).find(k=>TH.ing[k].n===nm),z),x,y)}finally{TH=keep}};
const evJar=(g,x,y,z,k)=>evPl(g,'jar'+z+k,Math.ceil(44*z),Math.ceil(52*z),x,y,p=>{p(ov(22*z,30*z,19*z,20*z),['#7a4a30','#42241a','#b88060'],11*z);p(rr(10*z,8*z,24*z,8*z,3),['#7a4a30','#42241a','#b88060'],4);p(ov(22*z,8*z,14*z,5*z),k?['#e2452f','#96241a','#ff9a80']:['#4a2c20','#2a1610','#6a4636'],4)});
function evScene(g,now){const X=S.R,e=X.ev,[kind,t0,sc,caught]=e,t=t0-EVIN,L=evTeam(),n=Math.max(1,L.length),f=evFrac(),h=evHow(),run=t>=0&&t<EVLEN,look1=L.length?L.map(p=>int(p.p.k,0,11)):[look],over=t>=EVLEN,cheer=over&&f>=.4?'~':'',mi=Math.max(0,L.findIndex(p=>p.me));
 g.imageSmoothingEnabled=false;
 const beatU=h==='beat'?clamp((t-1.2)/evStep(),-1,evBeats()):0,ib=Math.ceil(beatU-.001),near=ib<evBeats()?(evBeatAt(Math.max(0,ib))-t)/evStep():1,just=run&&beatU>=0?1-(beatU-Math.floor(beatU)):0;
 if(kind===1){R(g,'#a8dcf0',0,0,320,80);evPl(g,'hl',330,50,-4,46,p=>p(poly(0,48,0,24,70,6,150,22,240,4,328,24,328,48),['#8cc860','#4e8a38','#c0ec94'],8));R(g,'#a8cc6a',0,92,320,84);const sx=f*150;for(let i=0;i<34;i++)R(g,'#8ab850',((i*53-sx*2)%330+330)%330,98+(i*29)%70,5,2);for(let i=0;i<3;i++){const x=((i*140-sx*1.4)%420+420)%420-50;evPl(g,'plm',40,64,x,34,p=>{p(tube([20,60,18,40,22,22],3),['#a87a4a','#6a4626','#d8ac74'],3);for(const a of[-2.6,-2,-1.2,-.5,.1])p(ov(21+Math.cos(a)*11,18+Math.sin(a)*8,11,4,a),['#4a9a3c','#26602a','#94d468'],3)})}
  const up=(run?Math.max(0,just-.5)*8:over&&cheer?3:0),x=62+f*34;evPl(g,'hut',156,56,x+10,44-up,p=>{p(rr(4,2,148,50,3),['#e0c078','#a07c34','#f8e4ac'],8);p(rr(62,14,30,38,2),['#5a3a22','#341e10','#7a5434'],4);for(const q of[18,108])p(rr(q,14,28,18,2),['#7a4a2c','#4a2814','#a87048'],4)});evPl(g,'roof',184,44,x-4,8-up,p=>{p(poly(2,40,20,4,164,4,182,40),['#b8904a','#74541e','#e4c47c'],8);for(let k=0;k<3;k++)p(tube([14-k*3,14+k*9,170+k*3,14+k*9],.7),['#8a6428','#8a6428','#8a6428'],1,0)});evPl(g,'pol',220,10,x-22,94-up,p=>p(rr(2,2,216,6,3),BAM3,3));
  look1.forEach((k,i)=>evWho(g,k,x+88+(i-(n-1)/2)*56,146-up*.4,2,'~'));evPl(g,'flag',26,60,292,72,p=>{p(rr(3,2,4,56,1),['#b0703a','#6e3c18','#dca468'],2);p(poly(7,4,25,12,7,20),['#e2452f','#96241a','#ff9a80'],3)})}
 else if(kind===2){R(g,'#5ab4d8',0,0,320,56);for(let i=0;i<14;i++){const c=['#e2452f','#ffd23a','#2ea49c','#e87aa0'][i%4];R(g,O3,i*24,40,24,1);for(let k=0;k<8;k++)R(g,c,i*24+4+k,41+k,16-k*2,1)}for(let y=56;y<176;y+=20)for(let x=0;x<320;x+=20)R(g,(x+y)/20&1?'#e8cc90':'#f0d8a4',x,y,20,20);[0,1,2,3].forEach(i=>evWho(g,FOLK[i*2],40+i*80,98,2));evPl(g,'leaf',316,56,2,86,p=>{p(rr(2,8,312,46,8),['#b0703a','#6e3c18','#dca468'],7);p(poly(8,30,30,10,150,14,290,8,310,28,292,46,150,42,26,48),['#5cb044','#2c6c2c','#a8e070'],8)});R(g,'#a8e070',20,114,280,1);
  const F=['Lumpia','Adobo and rice','Pancit bihon','Chicken inasal and rice','Ukoy','Turon','Lumpia','Pancit bihon'],m=Math.round(f*F.length);for(let i=0;i<m;i++)evFood(g,F[i],36+i*35.5,108+(i%2)*8,.3);look1.forEach((k,i)=>evWho(g,k,160+(i-(n-1)/2)*70,176,2,cheer||(run&&Math.floor(now/110+i)%2?'~':''),cheer?0:3))}
 else if(kind===3){R(g,'#c8dcec',0,0,320,60);evPl(g,'wl',330,44,-4,26,p=>{p(rr(0,12,328,30,3),['#d8c4a0','#a08a64','#f4e4c4'],8);p(rr(-4,2,336,13,4),['#5a5464','#32303e','#8a8494'],5)});R(g,'#c4a878',0,68,320,108);for(let i=0;i<36;i++)R(g,'#b09464',(i*61)%320,72+(i*31)%100,6,1);for(let i=0;i<32;i++)R(g,'#ffffff',(i*47+now/90)%320,(i*23+now/50)%160,2,2);
  const m=f*6;for(let i=0;i<6;i++)evJar(g,i<3?4+i*32:216+i%3*32,46-(i%3===1?4:0),.85,m>=i+.99?1:0);look1.forEach((k,i)=>evWho(g,k,160+(i-(n-1)/2)*64,106-(run&&Math.floor(now/120+i)%2?2:0),2,cheer||(run?'~':'')));
  evPl(g,'bas',190,66,65,100,p=>{p(ov(95,34,91,28),['#d8342a','#8a1a16','#ff8a78'],11);p(ov(95,28,78,19),['#a82420','#6a1210','#d85048'],5,0)});for(let i=0;i<9;i++){const w=evHit>0?Math.sin(now/30+i)*2:0;evIng(g,f*9>i?'kimchi':'cabbage',98+(i%5)*31+(i>4?15:0)+w,118+(i>4?14:0),.27)}}
 else if(kind===4||kind===6){const j=kind===6;R(g,j?'#f4c8d8':'#c8dcec',0,0,320,70);if(j)for(const x of[30,120,220,300])evPl(g,'cb',96,60,x-48,-14,p=>p(many(ov(24,32,20,16),ov(48,22,24,18),ov(72,34,20,16)),['#ffb8d4','#d87aa4','#ffe4f0'],9));else evPl(g,'wl',330,44,-4,30,p=>{p(rr(0,12,328,30,3),['#d8c4a0','#a08a64','#f4e4c4'],8);p(rr(-4,2,336,13,4),['#5a5464','#32303e','#8a8494'],5)});R(g,j?'#c8b088':'#c4a878',0,70,320,106);for(let i=0;i<30;i++)R(g,j?'#ffc0d8':'#b09464',(i*59)%320,76+(i*31)%96,4,2);
  const down=run?clamp(1-Math.abs(near<.5?near:1-near)*4,0,1):over?0:0;look1.forEach((k,i)=>{const s=i%2?1:-1,x=160+s*(64+(i>1?46:0));evWho(g,k,x,142,2,'~')});
  evPl(g,'usu',112,76,104,96,p=>{p(rr(22,30,68,42,8),['#b0703a','#6e3c18','#dca468'],10);p(ov(56,28,50,19),['#c88a52','#8a5230','#ecbc84'],7);p(ov(56,26,40,13),['#8a5230','#5a321c','#b0703a'],4,0)});evPl(g,'mc'+(down>.6?1:0),80,40,120,104-(down>.6?0:4),p=>down>.6?p(ov(40,22,34,9),['#fffaf0','#d0c4b0','#ffffff'],6):p(ov(40,20,27,14),['#fffaf0','#d0c4b0','#ffffff'],8));
  for(const s of n>1?[-1,1]:[-1]){const q=(s<0)===(Math.max(0,ib)%2===0)?down:0,y=30+q*56;evPl(g,'ham'+s,86,40,s<0?112-40+q*8:122+q*-8,y,p=>{p(rr(s<0?2:32,22,52,7,3),['#b0703a','#6e3c18','#dca468'],3);p(rr(s<0?50:6,3,30,34,6),['#c88a52','#8a5230','#ecbc84'],7)})}
  for(let i=0;i<Math.round(f*8);i++)evPl(g,'mo',22,16,6+i*39-(i>3?0:0),156,p=>p(ov(11,8,9,6),j&&i%3===1?['#ffc0d8','#d88aa8','#fff0f6']:j&&i%3===2?['#a8d878','#6a9a44','#dcf4b8']:['#fffaf0','#d0c4b0','#ffffff'],4))}
 else{R(g,'#a8dcc8',0,0,320,176);evPl(g,'bg',330,90,-4,-6,p=>p(many(...[0,1,2,3,4,5,6].map(i=>ov(20+i*48,30+(i%2)*8,36,34))),['#5aa870','#2c6a48','#98dca8'],10));for(let i=0;i<12;i++)evPl(g,'bs',10,96,8+i*28,-4,p=>{p(rr(2,0,5,94,2),['#7ab850','#3e7a2c','#c0ec94'],2);for(const y of[24,52,78])p(rr(1,y,7,2,1),['#3e7a2c','#3e7a2c','#c0ec94'],1,0)});R(g,'#b8a878',0,92,320,84);for(let i=0;i<30;i++)R(g,'#a4946a',(i*59)%320,96+(i*31)%78,7,1);
  for(const[x,h2]of[[60,60],[262,30]])evPl(g,'lg'+x,24,h2+6,x-12,170-h2-22,p=>p(poly(8,2,14,2,22,h2+4,16,h2+4,11,16,6,h2+4,0,h2+4),BAM3,3));evPl(g,'cht',324,72,-2,62,p=>{p(poly(0,4,322,52,322,68,0,22),['#8cc850','#46802c','#d0f49c'],5);p(poly(0,6,322,54,322,60,0,12),['#8ad4f0','#4a9cc8','#e4faff'],2,0)});
  for(let i=0;i<26;i++){const u=((i*.137+now/2600)%1);R(g,'#ffffff',u*318,66+u*48+(i%3)*2,5,1)}const Y=u=>72+u*48;
  if(t>0)for(let i=0;i<evN();i++){const u=(t-evNood(i))/evFlow();if(u<0||u>1.05||caught>>i&1)continue;evPl(g,'nd'+(evGold(i)?1:0),44,20,u*320-22,Y(u)-12,p=>{p(many(ov(12,10,10,7),ov(22,9,11,7),ov(32,11,8,6)),evGold(i)?['#ffd23a','#c8881a','#fff6b0']:['#fffaf0','#d8ccb4','#ffffff'],4);for(let k=0;k<3;k++)p(tube([6,7+k*3,14,5+k*3,22,9+k*3,30,6+k*3,37,9+k*3],.6),evGold(i)?['#a86c10','#a86c10','#a86c10']:['#c8b898','#c8b898','#c8b898'],1,0)})}
  look1.forEach((k,i)=>{const z=evZone(i,n),x=z*320,y=Y(z),mine=i===mi,hot=mine&&evHit>0;for(let a=0;a<40;a++){const q=a/40*6.283;R(g,hot?'#ffffff':mine?'#ffd23a':'#ffffff90',x+Math.cos(q)*24,y+Math.sin(q)*15,3,3)}evWho(g,k,x,172,2,cheer||(hot?'~':''),cheer?0:3)});for(let i=0;i<Math.min(8,Math.round(f*8));i++)evPl(g,'bw',26,18,4+i*39.5,2,p=>{p(poly(2,6,24,6,19,16,7,16),['#e2452f','#96241a','#ff9a80'],4);p(ov(13,6,10,4),['#fffaf0','#d8ccb4','#ffffff'],2)})}
 /* the ring that closes on the beat */
 if(h==='beat'&&run&&ib<evBeats()){const u=clamp(near,0,1),x=160,y=kind===1?154:46,r=13+u*(kind===1?22:34);const rg=(r,c,w)=>{for(let a=0;a<72;a++){const q=a/72*6.283;R(g,c,x+Math.cos(q)*r-w/2,y+Math.sin(q)*r-w/2,w,w)}};if(kind!==1){}disc(g,x,y,14,O3);disc(g,x,y,12,evHit>0?'#ffffff':'#ffd23a');evText(g,coarse()?'•':KN('f'),x,y+6,16,O3);rg(r,evMiss>0?'#ff5a3a':'#ffffff',3)}
 if(h==='mash'&&run)for(const[k,x]of[['e',24],['f',296]]){const on=evKey===k,b=on&&!calm?Math.round(Math.abs(Math.sin(now/90))*5):0;keycap(g,k,x,150-b,on)}
 /* the team bar */
 {const W=180,x=70,y=kind===5?158:6,w=Math.round(W*f);if(kind!==5){R(g,O3,x-3,y,W+6,14);R(g,'#fff3cf',x-1,y+2,W+2,10);R(g,'#5a3a30',x,y+3,W,8);R(g,f>=1?'#ffd23a':'#6db23c',x,y+3,w,8);R(g,'#ffffff66',x,y+4,w,2);for(const q of[1/3,2/3])R(g,O3,x+W*q,y+3,2,8)}}
 evFx=evFx.filter(a=>now-a[1]<700);for(const[s,a]of evFx.slice(-1))evText(g,s,160,(kind===5?60:kind===1?84:88)-(now-a)/60,17,/Too/.test(s)?'#ff9a80':'#ffe26a');
 if(t<0&&t>-3){const s=String(Math.ceil(-t));evText(g,s,160,104,46,'#ffe26a')}
 if(over){const c=Math.round(EVMAX*f)+(f>=1?10:0),st=f>=.95?3:f>=.6?2:f>=.25?1:0;[[118,16],[160,20],[202,16]].forEach(([x,r],i)=>jStar(g,x,52,r,i<st?1:0));evText(g,'+'+c+' coins',160,92,22,'#ffe26a')}}
let evGuest=0;
function evDraw(now,dt){const box=$('evp'),on=evOn();evHit-=dt;evMiss-=dt;dizzy-=dt;if(!on){if(!box.hidden){box.hidden=true;evBuf=0;$('world').focus({preventScroll:true})}return}
 const e=S.R.ev,k=S.cs+'.'+e[0];if(evK!==k||box.hidden){evK=k;evKey='e';evBuf=0;evDone=-1;evFx=[];closeGame();closeLarder();keys.clear();box.hidden=false;const T=EVT[e[0]];$('evt').textContent=T[0];$('evh').textContent=KT(coarse()?T[1].replace('Press E and F in turn','Tap the picture').replace('Press F','Tap the picture'):T[1]);chime('order');beep([523,659,784],.12)}
 if(performance.now()-evSent>220)evFlush();const t=e[1]-EVIN;$('evs').textContent=t<0?'Get ready!':t<EVLEN?Math.ceil(EVLEN-t)+'s':e[0]===3?'Tomorrow the jars earn '+Math.round(6*evFrac())*3+' more coins!':'Well done, everyone!';evScene($('evc').getContext('2d'),now)}

/* ph: l lobby, c countdown, p playing, b break between courses, e end */
function tick(S,dt,host,work){
 const D=S.gm===3?fDiff(DIFF[S.df]):DIFF[S.df];CS=S.cs;if(S.gm===5)return aTick(S,dt,host);if(S.gm===6)return zTick(S,dt,host,work);if(S.gm===4&&S.R&&!S.tut)return rTick(S,dt,host);
 if(S.pr){for(const T of S.T)for(const st in T.k){const s=T.k[st];if(s.g>1)s.g=Math.min(s.g,1.2)}return}
 if(S.tut){for(const T of S.T)for(const st in T.k){const s=T.k[st];if(s.g>1)s.g=Math.min(s.g,1.2)}return}
 if(S.ph==='c'){S.cd-=dt;if(host)fReady(S);if(S.cd<=0&&host){if(S.gm===3){topUp(S);fSettle(S);if(S.tw)S.b0=[...S.T[0].b]}S.ph='p'}return}
 if(S.ph==='b'){S.cd-=dt;if(host)fReady(S);if(S.cd<=0&&host){if(S.gm===3){topUp(S);fSettle(S);if(S.tw)S.b0=[...S.T[0].b]}S.ph='p'}return}
 if(S.ph!=='p')return;
 S.t=Math.max(0,S.t-dt);if(host&&HTW(S)&&!tHearts(S))S.t=0;if(S.t<=0){if(host){clean(S);S.cd=S.gm===3?FWAIT:BREAK;if(TWG(S)&&tCourse(S)){S.t=D.secs[S.cs];S.ph='b';stock(S)}else if(S.cs<2){S.cs++;CS=S.cs;S.th=S.mx[S.cs];TH=THEMES[S.th];S.t=D.secs[S.cs];S.ph='b';if(S.gm===3)stock(S)}else S.ph='e'}return}
 const prog=1-S.t/D.secs[S.cs],rushed=S.ev?.[0]===2;if(host)surprises(S,D,prog,dt);
 if(S.gm===3)S.T.forEach((T,i)=>{T.u3=S.U[i].includes(3);T.u4=S.U[i].includes(4)});
 for(const T of S.T){
  T.dc=Math.max(0,T.dc-dt);
  for(const st in T.k){const s=T.k[st],ty=at(st%MW,Math.floor(st/MW));if(isHot(ty)&&s.g>=1&&TH.cook[ty][s.i]&&!(S.gm===3&&T.u4)&&ty!=='C')s.g=Math.min(2,s.g+dt/D.burn)}
  if(T.f){T.f[1]+=dt;if(host&&T.f[1]>=FIREOUT){T.f=null;const l=Math.min(T.s,FIRECOST);T.s-=l;T.b[5]-=l;T.g[S.cs]-=l}}
  for(const o of T.o){o.t-=dt;if(o.gt>0)o.gt=Math.max(0,o.gt-dt)}if(T.dk.length){for(const o of T.dk)o.t-=dt;T.dk=T.dk.filter(o=>o.t>0)}
  if(host){
   T.o=T.o.filter(o=>{if(o.t>0)return true;{const l=Math.min(T.s,S.gm?D.lose*LOSEX(S):D.miss);T.s-=l;T.b[5]-=l;T.g[S.cs]-=l}T.m++;T.c=0;T.cb=0;return false});
   const slow=S.gm?1-RAMP[S.df]*prog:1,least=S.gm===3?[1,S.md>1?3:2,S.md>1?3:2][S.df]:S.gm&&S.md===1?1:S.gm&&(rushed||S.md>2&&S.df&&prog>.4)?3:2;T.ot-=dt;
   /* when a party is next, keep the seats free until two tables can come together */
   const calm1=S.gm===3&&S.df===0&&!T.d&&T.o.length>0,party=S.gm&&S.md>1&&T.oi>1&&rng(S.sd+T.oi*104729+S.cs*37+5*6151)<PARTY[S.df];
   if(!calm1&&T.o.length+T.dk.length<=OPEN(S)-(party?2:1)&&(T.ot<=0||T.o.length<least)){/* two tables in three would also like a drink */
    const make=(r,g,k)=>{const n=T.oi++,m=S.gm===3?Math.round(D.ask3*(S.md===1?[1.2,1.25,1.5][S.df]:1)*(T.u3?1.3:1)*k):S.gm?Math.round(D.ask*CROWD[S.md]*(.6+.4*slow)*(.9+TH.menu[r].lv*.06)*(S.tk&&S.gm===1&&S.md>1?1.25:1)*(T.u3?1.3:1)*(NEWK()?1.2:1)*k):D.order;T.o.push({n,r,m,w:rng(S.sd+n*7919+S.cs*131)<.67?1:0,t:m,g,gt:0})},n=T.oi,roll=k=>rng(S.sd+n*104729+S.cs*37+k*6151),r=Math.floor(roll(0)*3);
    /* a party: two tables together, with two different dishes */
    if(party){make(r,n+1,1.25);make((r+1+Math.floor(roll(6)*2))%3,n+1,1.25)}else make(r,0,1);
    T.ot=rushed?3:Math.max(3,(D.gap-S.md*1.5)*slow*CROWD[S.md])}}}}

/* wire format: short arrays, and never trusted on the way in */
const r2=v=>Math.round(v*100)/100;
const pack=S=>({rc:S.rc||0,hb:S.hb||0,tw:S.tw,sr:S.sr,rt:S.rt,tf:S.tf,U:S.U,co:S.co,uv:S.uv,A:S.A&&aOut(S.A),Z:S.Z&&zOut(S.Z),R:S.R&&{...S.R},np:S.np,tk:S.tk,mv:S.mv,ev:S.ev&&[S.ev[0],r2(S.ev[1])],en:S.en,B:bots.map(b=>[b.id,b.k,b.t,b.role,b.pick,Math.round(b.x),Math.round(b.y),b.d,b.m,b.w,b.go??-1,b.tj??-1,b.hd??-1,b.duo?[r2(b.duo.T),b.duo.h.join(''),b.duo.tr]:0,b.tb??-1]),mu:S.mu,tu:S.tu,mm:S.mm,gm:S.gm,mx:S.mx,pk:S.pk,e:S.e,q:S.q,ph:S.ph,t:r2(S.t),cd:r2(S.cd),md:S.md,df:S.df,cs:S.cs,sd:S.sd,T:S.T.map(T=>[T.s,T.d,T.m,T.c,T.oi,r2(T.ot),T.o.map(o=>o.g?[o.n,o.w,r2(o.t),o.r,o.m,o.g,r2(o.gt||0)]:[o.n,o.w,r2(o.t),o.r,o.m]),Object.keys(T.k).map(k=>[+k,T.k[k].i,r2(T.k[k].g),...(T.k[k].q||[0,0,0])]),T.b,T.z,T.g,T.best,T.cb,T.f&&[T.f[0],r2(T.f[1])],T.fl,r2(T.dc),T.pn,r2(T.rs),T.dk.map(o=>[o.n,r2(o.t)])]),P:Object.keys(S.P).map(k=>[k,S.P[k].t,S.P[k].h,S.P[k].a,...(S.P[k].q||[0,0,0]),(S.P[k].st||[]).map(r2)])});
const item=v=>typeof v==='string'&&/^([A-Za-z0-9:;<=>!$]|@[A-Za-z0-9:;<=>]{0,4}|[A-Za-z0-9:;<=>]{2,4})$/.test(v)?v:'';
const int=(v,a,b)=>Math.round(num(v,a,b)),arr=(v,n)=>Array.isArray(v)?v.slice(0,n):[];
function unpack(g){
 if(!g||typeof g!=='object')return null;
 const S=newState(g.md===3?3:g.md===1?1:2,int(g.df,0,2),int(g.sd,0,1e9),[0,1,2].map(i=>int(arr(g.mx,3)[i],0,THEMES.length-1)),[0,1,2].map(i=>int(arr(g.pk,3)[i]??-1,-1,2)),int(g.gm,0,6));if(S.A)S.A=aIn(g.A);if(S.Z)S.Z=zIn(g.Z);S.co=[0,1].map(i=>int(arr(g.co,2)[i]??0,0,9999));S.U=[0,1].map(i=>arr(arr(g.U,2)[i],7).map(v=>int(v,0,FUP.length-1)));if(g.uv&&typeof g.uv==='object')for(const i of Object.keys(g.uv).slice(0,6))S.uv[i.slice(0,64)]=int(g.uv[i],0,9);
 if(S.R&&g.R&&typeof g.R==='object'){const x=g.R,X=S.R,ls=(a,n,m)=>arr(a,n).map(v=>int(v,0,m));X.h=int(x.h,0,3);X.c=int(x.c,0,99999);X.tc=int(x.tc,0,99999);X.u=ls(x.u,5,UPS.length-1);X.k=ls(x.k,3,CARDS.length-1);X.o=[0,1].map(i=>int(arr(x.o,2)[i],0,CARDS.length-1));X.sur=[0,1,2].map(i=>int(arr(x.sur,3)[i],1,5));X.b=x.b?1:0;X.m=x.m?1:0;X.g=int(x.g,-9,9999);X.gd=int(x.gd,0,3);X.cr=int(x.cr,0,9);X.e=int(x.e,0,2);X.L=int(x.L,0,CARDS.length);X.bt=num(x.bt,0,9);X.evd=x.evd?1:0;X.jar=int(x.jar,0,99);X.jl=int(x.jl,0,99);X.pn=num(x.pn,-9,99);X.pg=int(x.pg,0,999);X.pe=int(x.pe,0,999);if(Array.isArray(x.ev))X.ev=[int(x.ev[0],1,6),num(x.ev[1],0,60),int(x.ev[2],0,9999),int(x.ev[3],0,2097151)];if(Array.isArray(x.pt))X.pt=[int(x.pt[0],1,3),num(x.pt[1],0,300),num(x.pt[2],0,200),num(x.pt[3],0,300),num(x.pt[4],0,200),num(x.pt[5],-9,60),int(x.pt[6],-1,MW*MH-1)];X.tr=int(x.tr,0,999);X.tw=int(x.tw,0,2);X.sw=arr(x.sw,3).map(p=>[int(arr(p,2)[0],0,MW*MH-1),int(arr(p,2)[1],0,MW*MH-1)]);if(x.v&&typeof x.v==='object')for(const i of Object.keys(x.v).slice(0,6))X.v[i.slice(0,64)]=x.v[i]===1?1:0}
 S.tw=g.tw===1?1:0;S.rt=int(g.rt,0,9);S.tf=int(g.tf,0,2);S.hb=int(g.hb,0,9999);S.rc=int(g.rc,0,9);S.sr=[0,1,2].map(i=>int(arr(g.sr,3)[i]??0,0,3));S.np=g.np===1?1:0;S.tk=g.tk===1?1:0;S.B=arr(g.B,6).filter(b=>Array.isArray(b)&&/^~\d$/.test(b[0])).map(b=>Object.assign(newNpc(b[0],int(b[1],0,11),b[2]===1?1:0),{role:int(b[3],0,2),pick:int(b[4],0,2),x:num(b[5],0,960,120),y:num(b[6],0,540,120),d:int(b[7],0,3),m:b[8]?1:0,w:int(b[9],-1,MW*MH-1),go:int(b[10],-1,MW*MH-1),tj:int(b[11],-1,MW*MH-1),hd:int(b[12],-1,MW*MH-1),duo:Array.isArray(b[13])?{T:num(b[13][0],0,99),h:[...String(b[13][1]).slice(0,12)],tr:int(b[13][2],0,3)}:null,tb:int(b[14]??-1,-1,9999)}));S.mv=g.mv===1?1:0;S.en=int(g.en,0,9);S.ev=Array.isArray(g.ev)?[int(g.ev[0],1,4),num(g.ev[1],0,60)]:null;S.mu=int(g.mu,1,3);S.tu=int(g.tu,1,3);S.mm=int(g.mm,1,3);S.e=int(g.e,1,1e6);S.q=int(g.q,0,1e12);S.cs=int(g.cs,0,2);S.th=S.mx[S.cs];S.ph='lcpbev'.includes(g.ph)&&g.ph?String(g.ph)[0]:'l';S.t=num(g.t,0,600);S.cd=num(g.cd,-5,99);
 S.T=[0,1].map(i=>{const a=arr(arr(g.T,2)[i],19),T=newTeam();T.dk=arr(a[18],3).map(o=>({n:int(arr(o,2)[0],0,9999),t:num(arr(o,2)[1],0,99),m:50}));T.dc=num(a[15],0,200);T.pn=arr(a[16],11).map(v=>int(v,0,99));T.rs=num(a[17],0,99);T.cb=int(a[12],0,5);if(Array.isArray(a[13]))T.f=[int(a[13][0],0,MW*MH-1),num(a[13][1],0,99)];if(Array.isArray(a[14])&&item(a[14][3]))T.fl=[int(a[14][0],0,1e6),int(a[14][1],0,MW*MH-1),int(a[14][2],0,MW*MH-1),item(a[14][3]),int(a[14][4],0,2)];T.s=int(a[0],0,99999);T.d=int(a[1],0,999);T.m=int(a[2],0,999);T.c=int(a[3],0,5);T.oi=int(a[4],0,9999);T.ot=num(a[5],-5,60);T.b=newTeam().b.map((_,j)=>int(arr(a[8],7)[j]??0,-99999,99999));T.g=[0,1,2].map(j=>int(arr(a[10],3)[j]??0,-99999,99999));{const v=arr(a[11],3);T.best=[int(v[0],0,9999),int(v[1],0,2),int(v[2],0,THEMES.length-1)]}T.z=arr(a[9],6).map(z=>[0,1,2,3,4,5,6,7].slice(0,Math.max(7,Math.min(8,arr(z,8).length))).map(j=>int(arr(z,8)[j],0,j===1?9:9999)));
  T.o=arr(a[6],4).map(o=>({n:int(arr(o,3)[0],0,9999),w:int(arr(o,3)[1],0,2),r:int(arr(o,5)[3],0,2),m:num(arr(o,5)[4],1,300,100),t:num(arr(o,3)[2],0,300),g:int(arr(o,7)[5]??0,0,9999),gt:num(arr(o,7)[6],0,99)}));
  for(const k of arr(a[7],MW*MH)){const v=arr(k,6),st=int(v[0],0,MW*MH-1),i=item(v[1]);if(i)T.k[st]={i,g:num(v[2],0,2),q:[num(v[3],0,99),int(v[4],0,99),int(v[5],0,7)]}}return T});
 for(const p of arr(g.P,6)){const a=arr(p,8);if(typeof a[0]==='string')S.P[a[0].slice(0,64)]={t:a[1]===1?1:0,h:item(a[2]),a:int(a[3],0,1e9),q:[num(a[4],0,99),int(a[5],0,99),int(a[6],0,7)],st:[0,1,2,3,4,5,6].map(j=>num(arr(a[7],7)[j],0,99999))}}
 return S}

