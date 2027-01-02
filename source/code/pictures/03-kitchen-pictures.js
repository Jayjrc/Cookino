/* ───────── pixels ───────── */
const PAL={o:'#4a2412',r:'#e2452f',R:'#ab2a24',g:'#6fb53a',G:'#3f7d2c',L:'#b5e06a',w:'#fff8e4',W:'#e6d3ae',k:'#c98a55',K:'#8d5430',n:'#f58a2c',N:'#cc5f18',p:'#6fa8d8',P:'#3f6ea8',y:'#f3c04b',Y:'#c98325',x:'#3b3034',X:'#5d4c50'};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const R=(g,c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
const cache={};
/* sprite for one thing: capital = raw, small = chopped, digit = cooked */
function spr(k){const id=TH.id+k;if(!cache[id]){const cap=k.toUpperCase(),d=TH.out[k]||TH.ing[cap],s=k===BURNT?'burnt':!d?'mound':TH.out[k]||k===cap?d.s:{chop:'chopped',shave:'mound',shape:'ball',bread:'loaf'}[d.cut]||d.s,a=SPRITES[s]||SPRITES.mound,cs=d?.c||['#bbb','#777','#eee'],[c,g]=mk(10,a.length);
 a.forEach((r,y)=>[...r].forEach((q,x)=>{const col=q>='1'&&q<='3'?cs[q-1]:PAL[q];if(col)R(g,col,x,y,1,1)}));cache[id]=c}return cache[id]}
function plateBase(g,x,y){R(g,PAL.o,x+1,y+4,12,5);R(g,PAL.o,x,y+5,14,3);R(g,'#fffaf0',x+1,y+5,12,2);R(g,'#fffaf0',x+2,y+4,10,1);R(g,'#c9d3dd',x+2,y+7,10,1);R(g,'#dfe7ee',x+4,y+5,6,2)}
function bowl(g,x,y,[a,b]){R(g,PAL.o,x+1,y+1,12,3);R(g,PAL.o,x+1,y+4,12,3);R(g,PAL.o,x+3,y+7,8,2);R(g,a,x+2,y+4,10,2);R(g,b,x+4,y+7,6,1)}
function glass(g,x,y){R(g,PAL.o,x+3,y,8,9);R(g,PAL.o,x+4,y+9,6,2);R(g,'#d5eef7',x+4,y+1,6,7);R(g,'#a8cbd8',x+5,y+9,4,1)}
/* a finished drink in its own cup */
function drinkBase(g,x,y){const D=TH.drink,[a,b,c]=D.c,O=PAL.o;x=Math.round(x);y=Math.round(y);
 if(D.cup==='bowl'){R(g,O,x+1,y+1,12,3);R(g,O,x+1,y+4,12,4);R(g,O,x+4,y+8,6,2);R(g,a,x+2,y+2,10,2);R(g,c,x+3,y+2,5,1);R(g,'#5a4a56',x+2,y+4,10,3);R(g,'#7c6a78',x+2,y+4,4,1)}
 else if(D.cup==='mug'){R(g,O,x+2,y+1,9,9);R(g,O,x+10,y+3,4,5);R(g,'#f4ead8',x+3,y+2,7,7);R(g,'#d8c4a4',x+8,y+3,2,6);R(g,'#f4ead8',x+11,y+4,2,3);R(g,'#8f5638',x+11,y+5,1,1);R(g,a,x+3,y+2,7,2);R(g,c,x+4,y+2,3,1)}
 else{R(g,O,x+3,y-1,8,12);R(g,'#e4f4fa',x+4,y,6,2);R(g,a,x+4,y+2,6,7);R(g,b,x+4,y+8,6,2);R(g,c,x+4,y+2,1,6)}
 for(const[q,m,n,w,h]of D.art)if(D.cup!=='mug')R(g,q,x+m,y+n+(D.cup==='bowl'?1:0),w,h)}
/* an order: a covered dish, because any of the three will do */
function dome(g,x,y){const O=PAL.o;for(const[a,b,w,h]of[[5,0,3,3],[3,2,7,2],[2,3,9,2],[1,5,11,4],[0,8,13,3]])R(g,O,x+a,y+b,w,h);R(g,'#ffd84f',x+6,y+1,1,1);R(g,'#cfd8e2',x+4,y+3,5,1);R(g,'#cfd8e2',x+3,y+4,7,1);R(g,'#cfd8e2',x+2,y+5,9,3);R(g,'#ffffff',x+4,y+4,2,1);R(g,'#ffffff',x+3,y+5,2,2);R(g,'#9aa8b8',x+9,y+5,2,3);R(g,'#fffaf0',x+1,y+9,11,1)}
/* any carried or placed thing, 14 wide, 11 tall */
function thingBase(g,i,x,y){
 if(!i)return;x=Math.round(x);y=Math.round(y);if(i===DRINK)return drinkArt(g,x,y);
 if(i[0]!==PLATE){[...i].slice(0,3).forEach((c,n,a)=>{const s=spr(c);g.drawImage(s,x+(a.length===1?2:n*3),y+10-s.height-(n%2)*2)});return}
 const k=i.slice(1),r=TH.menu.find(r=>r.k===k);
 if(r){/bowl$/.test(r.base)?bowl(g,x,y+2,{redbowl:['#b3342b','#7d1f1c'],darkbowl:['#4b4450','#2b2632']}[r.base]||['#fffaf0','#c9d3dd']):r.base==='glass'?glass(g,x,y):plate(g,x,y+2);const o=r.base==='glass'?0:/bowl$/.test(r.base)?2:1;for(const[c,a,b,w,h]of r.art)R(g,c,x+a,y+b+o,w,h);return}
 plate(g,x,y+2);[...k].forEach((c,n)=>{const s=spr(c);g.drawImage(s,x+(k.length===1?2:n*4),y+8-s.height-(n%2))})}
function potIcon(g,x,y,fill){R(g,PAL.o,x+1,y+1,12,9);R(g,PAL.o,x-1,y+3,16,2);R(g,'#7f8a99',x+2,y+4,10,5);R(g,'#a9b5c2',x+2,y+4,3,4);R(g,fill||'#2f2a35',x+2,y+2,10,2)}
function panIcon(g,x,y){R(g,PAL.o,x+1,y+2,11,7);R(g,PAL.o,x,y+3,13,5);R(g,'#565064',x+2,y+3,9,5);R(g,'#6d667c',x+3,y+4,7,3);R(g,PAL.K,x+12,y+4,4,2)}
const icons={};
function icon(k){if(k===DRINK||k[0]===PLATE&&TH.menu.some(r=>r.k===k.slice(1)))return bigIcon(k);const id=TH.id+k;if(!icons[id]){const[c,g]=mk(16,14);k==='pot'?potIcon(g,1,3):k==='pan'?panIcon(g,0,2):thing(g,k,1,2);icons[id]=c.toDataURL()}return icons[id]}

/* chefs */
/* Twelve chefs, each made from an ingredient. s skin [main, shade], h hair [main, dark, light], f what the hair is shaped like */
const LOOK=[
 {n:'Ramona',of:'ramen noodles',s:['#b9764a','#955a36'],h:['#ffc83d','#d08f1e','#ffe48a'],f:'noodle'},
 {n:'Hallie',of:'braided bread',s:['#fbd9b8','#e6b48e'],h:['#c9803a','#8f5320','#eab06a'],f:'braid'},
 {n:'Merri',of:'meringue',s:['#f7c9a4','#dfa27c'],h:['#f58ab8','#c95a8c','#ffc4dc'],f:'swirl'},
 {n:'Bramble',of:'blackberries',s:['#7f4f34','#623a25'],h:['#5b3a92','#3c2468','#9470cf'],f:'berry'},
 {n:'Basil',of:'basil leaves',s:['#e8b48a','#c98f66'],h:['#4f9e3c','#2f6e2a','#8fd06a'],f:'leaf'},
 {n:'Clove',of:'garlic',s:['#8d5a3a','#6e432a'],h:['#f4ead6','#c9b48e','#ffffff'],f:'garlic'},
 {n:'Nori',of:'seaweed and rice',s:['#fbdcc0','#e3b592'],h:['#23453a','#142a24','#4a7a66'],f:'riceball'},
 {n:'Gochu',of:'red chili',s:['#efc096','#d09a6e'],h:['#dc3a28','#9c2018','#ff8a6a'],f:'chili'},
 {n:'Yuzu',of:'citrus',s:['#c98d5e','#a56e44'],h:['#f7c52e','#d09214','#fff08a'],f:'citrus'},
 {n:'Ube',of:'purple yam',s:['#a9683f','#874e2c'],h:['#a878d8','#7448a4','#d6b4f4'],f:'buns'},
 {n:'Enoki',of:'mushrooms',s:['#fbe0c8','#e6ba98'],h:['#c98a55','#8d5430','#f3e2c4'],f:'cap'},
 {n:'Ginger',of:'ginger root',s:['#f3c9a0','#d6a078'],h:['#e08a3a','#a85a1c','#ffc07a'],f:'root'}];
const CHEF=LOOK.map(l=>l.n);
const TEAM=['#f2b632','#4c78cf'],TEAMD=['#c47e14','#2f4f98'];
const INS=[4,2,1,1,0,0,0,0,1,1,2,4];
/* an outlined, shaded blob: the building block for buns, leaves and hats */
const blob=(g,O,x,y,w,h,[m,k,l])=>{R(g,O,x+1,y,w-2,h);R(g,O,x,y+1,w,h-2);R(g,m,x+1,y+1,w-2,h-2);if(h>4)R(g,k,x+1,y+h-2,w-2,1);if(w>4&&h>4){R(g,k,x+w-2,y+2,1,h-3);R(g,l,x+2,y+1,Math.max(1,w-6),1);R(g,l,x+1,y+2,1,1)}};
function chefBase(g,x,y,d,step,lk,tm,h,work){ /* x,y = feet; d 0 down 1 left 2 right 3 up. A big round head on a small body */
 const l=typeof lk==='object'?lk:LOOK[lk]||LOOK[0],[sk,ss]=l.s,H=l.h,[hm,hd,hl]=H,f=l.f,O='#3a1f1a',c=TEAM[tm]||'#7a9c5a',cd=TEAMD[tm]||'#567a48';x=Math.round(x)-8;y=Math.round(y)-24;
 const s=step?step%4:0,b=step&&step%2?1:0,B=(a,q,w,e,k)=>blob(g,O,x+a,y+q,w,e,k),P=(k,a,q,w,e)=>R(g,k,x+a,y+q,w,e),side=d===1||d===2,fl=a=>d===2?16-a:a;
 g.fillStyle='#1a0c0844';g.fillRect(x+2,y+22,12,3);g.fillRect(x+4,y+21,8,5);
 if(h&&d===3)thing(g,h,x+1,y+8);
 for(const[a,q]of[[4,1],[9,3]]){const up=s===q?2:0;P(O,a,y*0+19,4,5-up);P('#5a4a6e',a+1,19,2,3-up);P('#7a3a24',a+1,22-up,2,1)}
 y-=b;
 /* long hair falls behind the shoulders */
 if(f==='noodle')for(const a of side?[d===1?10:2]:[0,12]){P(O,a,8,4,12);P(hm,a+1,8,2,11);P(hd,a+(a<6?2:1),11,1,7);P(hl,a+1,9,1,2)}
 /* body */
 const sl=l.top?l.top[0]:'#fff6e4';
 P(O,3,13,10,8);P(sl,4,13,8,7);P(l.top?l.top[1]:'#dccbb0',11,14,1,6);
 if(l.top){P(l.top[1],4,19,8,1);if(d===0)P(sk,7,13,2,1);if(l.apron)d===3?P(l.apron,4,17,8,1):P(l.apron,5,16,6,4)}else if(d!==3){P(c,5,15,6,5);P(cd,5,19,6,1);P(cd,10,16,1,3);P(c,5,13,1,2);P(c,10,13,1,2)}else{P(c,4,17,8,1);P(c,7,18,2,2);P(cd,7,19,2,1)}
 if(!h){const sw=s===1?1:s===3?-1:0;P(O,1,14+sw,3,5);P(sl,2,14+sw,1,2);P(sk,2,16+sw,1,2);P(O,12,14-sw,3,5);P(sl,13,14-sw,1,2);P(sk,13,16-sw,1,2)}
 /* head */
 for(let r=0;r<12;r++)P(O,1+INS[r],2+r,14-2*INS[r],1);for(let r=1;r<11;r++)P(sk,2+INS[r],2+r,12-2*INS[r],1);P(ss,4,12,8,1);P(ss,3,11,2,1);P(ss,11,11,2,1);
 if(d===0){for(const a of[4,10]){P(O,a,8,2,3);P('#fff',a,8,1,1)}P('#f0907a',3,11,2,1);P('#f0907a',11,11,2,1);P('#8a3a2a',7,11,2,1)}
 else if(side){P(O,d===1?3:11,8,2,3);P('#fff',d===1?3:12,8,1,1);P('#f0907a',d===1?4:11,11,1,1)}
 /* hair every chef has */
 if(f!=='cap'){for(let r=0;r<5;r++)P(O,1+INS[r],1+r,14-2*INS[r],1);for(let r=1;r<6;r++)P(hm,2+INS[r],1+r,12-2*INS[r],1);P(hl,4,3,5,1);P(hl,3,4,2,1)}
 if(d===3){P(hm,2,6,12,5);P(hd,2,10,12,1);P(hd,5,7,1,3);P(hd,10,7,1,3);if(f==='cap')P(hm,2,5,12,3)}
 else if(d===0){P(hm,2,6,12,1);P(hm,2,7,1,3);P(hm,13,7,1,3);P(hm,3,7,2,1);P(hm,7,7,2,1);P(hm,11,7,2,1);P(hd,2,9,1,1);P(hd,13,9,1,1)}
 else{const a=d===1?8:2;P(hm,2,6,12,1);P(hm,a,7,6,4);P(hd,a,10,6,1);P(hm,d===1?3:11,7,2,1)}
 /* the ingredient */
 if(f==='noodle'){for(const[a,q]of[[3,-7],[4,-6],[5,-5],[12,-7],[11,-6],[10,-5]])P(O,a-1,q,3,2);for(const[a,q]of[[3,-7],[4,-6],[5,-5],[12,-7],[11,-6],[10,-5]])P('#e2452f',a,q,1,1);B(4,-4,8,7,H);P(hd,6,-1,4,1);P(hd,6,-2,1,1);P(hd,8,0,1,1)}
 else if(f==='braid'){if(!side)P(hl,7,2,1,4);for(const a of side?[d===1?10:1]:[-1,12]){for(let i=0;i<3;i++)B(a,8+i*3,5,5,H);P('#e2452f',a+1,17,3,1)}}
 else if(f==='swirl'){B(1,-1,14,6,H);B(3,-4,10,5,H);B(5,-7,6,5,H);P(O,6,-10,4,4);P('#e2452f',7,-9,2,2);P('#ffb0a0',7,-9,1,1)}
 else if(f==='berry'){for(const[a,q]of d===3?[[0,6],[5,7],[10,6],[-2,2],[13,2]]:[[-2,3],[13,3],[-2,7],[13,7]])B(a-(a>9?0:0),q,5,5,H);for(const[a,q]of[[0,-1],[4,-3],[8,-3],[12,-1],[2,1],[6,0],[10,1]])B(a-1,q,6,6,H);P(O,8,-6,6,3);P('#6fb53a',9,-5,4,1)}
 else if(f==='leaf'){for(const[a,q,w]of[[-1,1,7],[10,1,7],[1,-3,7],[8,-3,7]]){B(a,q,w,6,H);P(hl,a+2,q+2,w-4,1)}P(O,6,-6,5,5);P(hl,7,-5,3,3);P(hd,8,-4,1,3)}
 else if(f==='garlic'){B(2,-1,12,6,H);B(5,-4,6,5,H);P(O,6,-8,4,5);P(hm,7,-7,2,4);for(const a of[5,8,11])P(hd,a,0,1,5);P('#e8b8d0',4,1,1,2)}
 else if(f==='riceball'){for(let i=0;i<8;i++){const w=4+Math.min(i,6)*2;P(O,8-w/2-1,-8+i,w+2,2)}for(let i=0;i<7;i++){const w=4+Math.min(i,6)*2;P('#fffdf4',8-w/2,-7+i,w,1)}P('#d8d0ba',2,-1,12,1);P(O,5,-3,6,4);P(hd,6,-2,4,3);if(d!==3){P(hm,2,7,1,5);P(hm,13,7,1,5);P(O,1,7,1,5);P(O,14,7,1,5)}}
 else if(f==='chili'){B(2,-2,12,6,H);B(6,-6,8,6,H);B(10,-9,6,5,H);P(O,1,-3,5,3);P('#4f9e3c',2,-2,3,1);P(O,2,-6,3,4);P('#4f9e3c',3,-5,1,3);P(hm,1,6,2,3);P(hm,13,6,2,3)}
 else if(f==='citrus'){B(0,-1,16,8,H);for(const[a,q]of[[4,2],[8,1],[11,3],[6,4]])P(hd,a,q,1,1);P(O,7,-4,3,4);P('#7a4a26',8,-3,1,3);P(O,9,-5,6,4);P('#6fb53a',10,-4,4,2);P('#b5e06a',10,-4,2,1)}
 else if(f==='buns'){B(-2,-3,8,8,H);B(10,-3,8,8,H);for(const a of[0,12]){P(hd,a+1,0,3,1);P(hd,a+2,-1,1,1)}P('#fff',7,2,2,1)}
 else if(f==='cap'){for(let r=0;r<9;r++){const w=[8,12,16,18,20,20,20,20,18][r];P(O,8-w/2,-5+r,w,1)}for(let r=1;r<8;r++){const w=[0,8,12,16,18,18,18,18][r];P(r>5?hd:hm,8-w/2,-5+r,w,1)}for(const[a,q,w]of[[1,-1,3],[7,-3,3],[12,0,3],[5,1,2]])P(hl,a,q,w,2);P(hl,3,4,10,1)}
 else if(f==='pony'){if(d===3)B(6,6,5,9,H);else if(side)B(d===1?12:0,3,5,9,H);else B(12,1,5,8,H)}
 else if(f==='long'){for(const a of side?[d===1?10:2]:[0,12]){P(O,a,7,4,9);P(hm,a+1,7,2,8);P(hd,a+2,10,1,5)}}
 else if(f==='ballcap'){const T=l.hat;for(let r=0;r<6;r++)P(O,1+INS[r],r,14-2*INS[r],1);for(let r=1;r<6;r++)P(T[0],2+INS[r],r,12-2*INS[r],1);P(T[2],4,2,4,1);if(d===0){P(O,3,6,10,2);P(T[1],4,6,8,1)}else if(side){P(O,d===1?-1:10,5,7,3);P(T[1],d===1?0:11,6,5,1)}}
 else if(f==='root'){B(0,-1,6,6,H);B(10,-2,7,7,H);B(4,-4,8,7,H);B(7,-7,5,5,H);P(hd,6,-1,3,1);P(hd,12,1,3,1);P(hd,2,2,2,1)}
 if(work){const w=calm||work===1?0:work===2?3:Math.floor(performance.now()/90)%2*3,kx=d===1?-3:d===2?15:12,ky=(d===3?7:14)-w;P(O,kx-1,ky-1,4,8);P('#e6eef4',kx,ky,2,4);P('#8d5430',kx,ky+4,2,2)}
 if(h==='~'){for(const m of[0,1]){const Q=(k,a,q,w,e)=>P(k,m?16-a-w:a,q,w,e);Q(O,-2,9,4,6);Q(O,-1,13,4,4);Q(sk,-1,10,2,2);Q(sl,-1,12,2,3);Q(sl,0,14,3,2)}P(sk,4,8,2,3);P(sk,10,8,2,3);for(const a of[4,10]){P(O,a,8,2,1);P(O,a-1,9,1,1);P(O,a+2,9,1,1)}P('#8a3a2a',6,11,4,1);P('#e87060',7,12,2,1);return}
 if(h&&d!==3){const hx=d===1?-4:d===2?6:1;thing(g,h,x+hx,y+11);P(O,hx,18,3,3);P(sk,hx+1,19,1,1);P(O,hx+11,18,3,3);P(sk,hx+12,19,1,1)}}

const face=lk=>{const[c,g]=mk(24,36);chef(g,12,34,0,0,lk,-1,'',false);return c.toDataURL()};


/* a kitchen: building drawn once, then live things on top. Origin is the top-left floor tile, with OX/OY room for walls. */
const FONT='"Fredoka","Trebuchet MS",sans-serif';
const OX=8,OY=52,KW=MW*TS+16,KH=MH*TS+OY+8;
const shells={},calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function shell(tm){
 const id=TH.kit+tm+(GM===3?'f':GM===4?'r':'');if(shells[id])return shells[id];
 const[c,g]=mk(KW,KH),X=OX,Y=OY;
 const E=TH.frame||[PAL.o,'#8a4f26','#a9682f'];R(g,E[0],0,8,KW,KH-8);R(g,E[1],1,9,KW-2,KH-10);R(g,E[2],2,KH-7,KW-4,3);
 const F=TH.floor,A=TH.wall;
 for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const px=X+x*16,py=Y+y*16,o=(x+y)%2;
  if(F[3]==='plank'){R(g,y%2?F[0]:F[1],px,py,16,16);R(g,F[2],px,py+7,16,1);R(g,F[2],px,py+15,16,1);R(g,F[2],px+(y%2?4:12),py,1,7);R(g,F[2],px+(y%2?11:3),py+8,1,7)}
  else if(F[3]==='court'){R(g,(x*5+y*3)%4?F[0]:F[1],px,py,16,16)}
  else if(F[3]==='deck'){for(let b=0;b<2;b++){const k=(y*2+b)*5+3;R(g,(y*2+b)%3===1?F[1]:F[0],px,py+b*8,16,8);R(g,F[2],px,py+b*8+7,16,1);R(g,'#ffffff14',px,py+b*8,16,1);if((x+k)%6===0){R(g,F[2],px+3,py+b*8,1,8);R(g,F[2],px+1,py+b*8+2,1,1);R(g,F[2],px+5,py+b*8+2,1,1)}if((x*3+k)%7===0)R(g,'#00000018',px+4,py+b*8+4,9,1)}}
  else if(F[3]==='mat'){const m=(x>>1)+y;R(g,m%2?F[0]:F[1],px,py,16,16);for(let i=2;i<16;i+=3)R(g,'#00000010',m%2?px:px+i,m%2?py+i:py,m%2?16:1,m%2?1:16);R(g,F[2],px,py+15,16,1);if(x%2===0)R(g,F[2],px,py,1,16)}
  else{R(g,o?F[0]:F[1],px,py,16,16);R(g,F[2],px,py+15,16,1);R(g,F[2],px+15,py,1,16);if((x*7+y*3)%5===0)R(g,'#ffffff33',px+3,py+4,5,1)}}
 if(GM!==4||TH.cu===2)TH.floorArt?.(R,g,X,Y,MW*16,MH*16,GM===3);
 /* back wall */
 R(g,A[0],X,Y-32,MW*16,28);R(g,A[1],X,Y-14,MW*16,4);R(g,A[2],X,Y-10,MW*16,5);TH.decor(R,g,X,Y,MW*16);
 if(!TH.plainWall)for(const wx of[20,226]){R(g,PAL.o,X+wx,Y-30,26,18);R(g,'#fffaf0',X+wx+1,Y-29,24,16);R(g,'#9fdcf2',X+wx+3,Y-27,20,12);R(g,'#d9f3fb',X+wx+5,Y-26,5,3);R(g,TH.land[1],X+wx+3,Y-18,20,3);R(g,'#fffaf0',X+wx+12,Y-27,2,12);R(g,TEAM[tm],X+wx+1,Y-29,24,4);for(let i=0;i<6;i++)R(g,TEAMD[tm],X+wx+2+i*4,Y-26,2,2)}
 if(GM===4)rRoom(g,X,Y);
 /* roof */
 if(TH.roof){TH.roof(R,g,KW,TEAM[tm],TEAMD[tm]);return shells[id]=c}
 for(let r=0;r<4;r++)for(let i=-1;i<KW/8+1;i++){const x=i*8+(r%2)*4;R(g,TEAMD[tm],x,r*5,8,6);R(g,r===3?TEAMD[tm]:TEAM[tm],x+1,r*5,6,4);R(g,'#ffffff55',x+1,r*5,6,1)}
 R(g,PAL.o,0,20,KW,1);R(g,'#4a241244',X,Y-32,MW*16,4);
 return shells[id]=c}
/* the swinging door between the two halves */
const doorArt=(g,x,y,open)=>{const O=PAL.o;R(g,O,x,y-8,3,24);R(g,O,x+13,y-8,3,24);R(g,'#c98a55',x+1,y-7,1,22);R(g,'#c98a55',x+14,y-7,1,22);if(open){R(g,O,x+2,y-5,4,16);R(g,'#5fb8b0',x+3,y-4,2,14);R(g,O,x+10,y-5,4,16);R(g,'#5fb8b0',x+11,y-4,2,14)}else{R(g,O,x+2,y-3,12,13);R(g,'#5fb8b0',x+3,y-2,10,11);R(g,'#8fdcd4',x+3,y-2,10,1);R(g,O,x+7,y-3,1,13);R(g,'#fff3cf',x+4,y+1,2,3);R(g,'#fff3cf',x+10,y+1,2,3)}};
const flames=(g,x,y,k,now)=>{for(let i=0;i<7;i++){const h=(6+(i*5+Math.floor(now/90))%7)*k,X=x+1+i*2;R(g,'#e2452f',X,y-h,3,h+2);R(g,'#ff9a2e',X,y-h*.7,2,h*.7+1);if(i%2)R(g,'#ffe26a',X,y-h*.4,2,h*.4+1)}};
function stationBase(g,ch,x,y,st,s){
 y-=6;
 const D=TH.wood,cr=crate(ch);
 R(g,PAL.o,x,y,16,22);R(g,D[0],x,y,16,15);R(g,D[1],x,y+1,16,12);R(g,D[2],x,y+1,16,1);
 {const alt=D[5]&&(st%MW)%2;R(g,D[alt?5:3],x,y+16,16,6);R(g,D[alt?6:4],x+1,y+17,14,4)}R(g,PAL.o,x+7,y+18,2,1);
 if(cr&&GM===3&&wild(cr))spotArt(g,cr,x,y);
 else if(cr){R(g,PAL.o,x+1,y,14,14);R(g,'#8a4f26',x+2,y+1,12,12);R(g,'#5f3417',x+3,y+2,10,8);g.drawImage(spr(cr),x+3,y+1);R(g,'#b9783f',x+2,y+10,12,3);R(g,PAL.o,x+2,y+9,12,1);if(GM===3&&pnNow)stockTag(g,pnNow[slots().indexOf(cr)]||0,x,y)}
 else if(ch==='B'){R(g,PAL.o,x+1,y+2,14,10);R(g,'#f3d59a',x+2,y+3,12,8);R(g,'#dfb56e',x+2,y+10,12,1);if(!s){R(g,'#e6eef4',x+4,y+5,6,2);R(g,PAL.K,x+10,y+5,3,2)}}
 else if(ch==='O'||ch==='N'){R(g,'#3f3a48',x,y,16,15);R(g,'#5b5466',x+1,y+1,14,12);R(g,'#2b2632',x+3,y+4,10,7);const out=s&&TH.cook[ch][s.i],hot=!!out,col=s&&(liquid(TH.out[out])||TH.ing[s.i[0].toUpperCase()]?.c)?.[0];if(hot)R(g,'#ff7a2e',x+4,y+9,8,2);R(g,'#3f3a48',x,y+16,16,6);R(g,hot?'#ff9a3c':'#221d29',x+4,y+17,8,3);
  if(BARE);else if(ch==='O')potIcon(g,x+1,y-1,s?(s.g>=2?'#1f181c':col):null);else{panIcon(g,x+1,y+1);if(s)g.drawImage(spr(s.g>=2?BURNT:s.g>=1?out:s.i[0]),x+2,y)}}
 else if(ch==='P'){R(g,'#fffaf0',x,y+1,16,12);for(let i=0;i<4;i++)R(g,'#7fb2e6',x+i*4,y+1,2,12);R(g,'#7fb2e6',x,y+6,16,2);plate(g,x+1,y+2)}
 else if(ch==='='){R(g,'#f6e7c0',x,y+1,16,12);R(g,'#e8b93c',x,y+1,2,12);R(g,'#e8b93c',x+14,y+1,2,12);if(!s)for(const a of[4,9]){R(g,'#c98a2a',x+a,y+6,3,1);R(g,'#c98a2a',x+a+(a<8?0:2),y+5,1,3);R(g,'#c98a2a',x+a+(a<8?-1:3),y+6,1,1)}}
 else if(ch==='D'){const first=at(st%MW-1,Math.floor(st/MW))!=='D'&&at(st%MW,Math.floor(st/MW)-1)!=='D';R(g,'#3f8f8a',x,y+16,16,6);R(g,'#5fb8b0',x,y+17,16,2);R(g,'#dff0ee',x,y+1,16,12);R(g,'#b4d6d2',x,y+11,16,2);if(BARE);else if(first){R(g,PAL.o,x+3,y-5,10,15);R(g,'#e4f4fa',x+4,y-4,8,3);R(g,TH.drink.c[0],x+4,y-1,8,9);R(g,TH.drink.c[2],x+5,y,2,7);R(g,PAL.o,x+12,y-2,3,2);R(g,PAL.o,x+13,y,2,6)}else drinkArt(g,x+1,y-1)}
 else if(ch==='V'){R(g,'#fffaf0',x+1,y,15,16);for(let i=0;i<4;i++)R(g,i%2?PAL.r:'#fffaf0',x+1,y+i*4,15,4);R(g,PAL.o,x+4,y+4,9,7);R(g,PAL.y,x+5,y+5,7,4);R(g,'#fff0b0',x+6,y+5,2,2);R(g,PAL.o,x+8,y+2,2,2)}
 else if(ch==='X'){R(g,PAL.o,x+2,y+1,12,13);R(g,'#7d8a63',x+3,y+2,10,11);R(g,'#2b2632',x+4,y+3,8,4);R(g,'#5f6c49',x+3,y+9,10,1)}
 if(s&&(ch==='#'||ch==='='||ch==='B'||ch==='P'))thing(g,s.i,x+1,y+1)}
const ZONE=['#5fae3a','#f07a2a','#4a8ae0']; /* prep, cook, serve */

/* ───────── Farm to table: the pantry, a station of its own in the kitchen ─────────
   R is the fridge and G is the pantry cupboard. Walk up, open it, and choose the food on the shelves with the mouse, or with W A S D and E.
   COLD: what lives in the fridge, by its name in themes.js. Every other pantry food is in the cupboard. FRESHSPOT: where the garden spots go. */
const COLD=new Set(['kimbap set','shrimp paste','wrapper','pork','tofu','chicken','oxtail','ice','cream','fish cake','kimchi','leftover rice','beef','rice dough','dough','honey dough','roast pork','pork cutlet','pork bones','sweet bean paste','miso','mochi','bean and rice cake','batter']);
const homeOf=k=>COLD.has(TH.ing[k]?.n)?'R':'G',HOMES={R:['Fridge','fridge'],G:['Pantry','pantry']};
/* the tile test for the place an ingredient comes from */
const fromAt=(ty,k)=>GM===3&&!wild(k)?ty===homeOf(k):crate(ty)===k;
const homeKeys=h=>slots().filter(k=>!wild(k)&&homeOf(k)===h);
/* food that nothing on tonight's menu uses, so there is something to choose between. More of it on harder levels */
const extras=h=>(TH['x'+h]??=(()=>{const has=new Set(Object.values(TH.ing).map(i=>i.n)),seen=new Set(),o=[];for(const t of THEMES)if(t.cu===TH.cu&&t!==TH)for(const k in t.ing){const n=t.ing[k].n;if(has.has(n)||seen.has(n)||GATHER[n]||(COLD.has(n)?'R':'G')!==h)continue;seen.add(n);o.push({n,k,t})}return o.sort((a,b)=>rng(TH.no*31+a.n.length*7+a.n.charCodeAt(1))-rng(TH.no*31+b.n.length*7+b.n.charCodeAt(1)))})()).slice(0,[1,2,3][S?.df??0]);
const extraPic=x=>{const T0=TH;TH=x.t;try{return hdFood(x.k,.56).toDataURL()}finally{TH=T0}},foodPic={},shelfPic=k=>foodPic[TH.id+k]??=hdFood(k,.56).toDataURL();
/* the open fridge and the open cupboard, 320 by 212 */
const larderPic=h=>hdTool('larder'+h,320,212,(p,g)=>{
 if(h==='R'){const M=['#a8dcd4','#5c9c98','#e4fff8'];p(rr(2,2,316,208,12),M,7);p(rr(14,12,292,190,6),['#e4f2f8','#a8c4d4','#ffffff'],5);R(g,'#f4fbff',20,18,280,178);for(let y=18;y<196;y+=2)for(let x=20+(y/2%2);x<300;x+=2)if((x*7+y*3)%97<(y%60)/3)R(g,'#d8eaf4',x,y,1,1);
  for(const y of[70,130,190]){R(g,'#7fa8bc',18,y,284,1);R(g,'#c4e4f2',18,y+1,284,4);R(g,'#ffffff',18,y+1,284,1);R(g,'#8fb8cc',18,y+5,284,2)}R(g,'#fff6c8',130,14,60,4);R(g,'#ffffff',136,14,48,2)}
 else{p(rr(2,2,316,208,8),WOOD,7);p(rr(14,12,292,190,4),['#8a5230','#4e2a16','#b07848'],5);R(g,'#6b3c20',20,18,280,178);for(let x=20;x<300;x+=28){R(g,'#5a3018',x,18,2,178);R(g,'#7a4828',x+2,18,1,178)}
  for(const y of[70,130,190]){R(g,'#2e1422',18,y-1,284,1);R(g,'#e0a868',18,y,284,5);R(g,'#f6cc94',18,y,284,1);R(g,'#9a6236',18,y+5,284,3)}}});
/* the open door. LD: which one is open, and the counter it stands on */
let LD=null,ldKey='',ldMsg='';
function openLarder(st){if(LD||G)return;const h=at(st%MW,Math.floor(st/MW));LD={h,st};ldKey='';ldMsg='';me.w=st;me.m=0;keys.clear();sfx('ui_tap',.5);larderUI();publish(true)}
const shelfBtns=()=>[...$('larder').querySelectorAll('.lit')];
function shelfMark(){if(!LD)return;const B=shelfBtns();if(LD.i==null&&(S.pr||!S.df)&&S.gm===3&&glowOn()&&hint?.ing){const n=capital(nameOf(hint.ing))+',',q=B.findIndex(b=>(b.getAttribute('aria-label')||'').startsWith(n));if(q>=0)LD.i=q}LD.i=clamp(LD.i||0,0,Math.max(0,B.length-1));B.forEach((b,i)=>b.classList.toggle('at',i===LD.i))}
function shelfKey(k){const B=shelfBtns(),a=B[LD.i||0],d=DIRS.indexOf(k)>=0?DIRS.indexOf(k):WS.indexOf(k);if(k==='e'||k==='f'||k==='enter'||k===' '){a?.click();return}if(d<0||!a)return;const r=a.getBoundingClientRect(),X=r.left+r.width/2,Y=r.top+r.height/2;let best=-1,m=1e9;B.forEach((b,i)=>{if(b===a)return;const q=b.getBoundingClientRect(),x=q.left+q.width/2-X,y=q.top+q.height/2-Y,go=[-y,x,y,-x][d],off=Math.abs(d%2?y:x);if(go<r.height*.4||d%2&&off>r.height*.4)return;const s=go+off*2;if(s<m){m=s;best=i}});if(best>=0){LD.i=best;beep([420],.012);shelfMark()}}
function closeLarder(){if(!LD)return;LD=null;me.w=-1;$('larder').hidden=true;keysBack();publish(true);$('world').focus({preventScroll:true})}
/* the shelves, as pictures to click. list: [key, name, picture, how many, note] */
function shelves(h,list,pickIt,less){
 const box=el('div','lsc'),c=larderPic(h),bg0=new Image;bg0.src=shelfBg[h]??=c.toDataURL();bg0.alt='';bg0.className='lbg';box.append(bg0);const per=list.length>9?4:3;
 list.forEach((o,i)=>{const b=el('button','lit'+(o.n===0?' out':'')+(o.glow?' glow':'')),q=el('span','lps'),row=Math.floor(i/per),m=Math.min(per,list.length-row*per),w=280/per,x=20+(280-m*w)/2+(i%per)*w;
  b.style.left=x/3.2+'%';b.style.top=(row*60+14)/2.12+'%';b.style.width=w/3.2+'%';b.style.height=62/2.12+'%';for(let k=0;k<Math.max(1,Math.min(3,o.n));k++){const p=new Image;p.src=o.pic;p.alt='';q.append(p)}
  const t=el('span','ltg');t.append(el('b','',o.name),el('em','',o.note));b.append(q,t);b.setAttribute('aria-label',o.name+', '+o.note);b.onclick=()=>pickIt(o,b);box.append(b);
  if(less&&o.n>0){const d=el('button','plain lless','−');d.style.left=(x+w-22)/3.2+'%';d.style.top=(row*60+14)/2.12+'%';d.setAttribute('aria-label','One less '+o.name);d.onclick=()=>less(o);box.append(d)}});return box}
const shelfBg={},capital=t=>t.replace(/^./,c=>c.toUpperCase());
function larderUI(){
 const b=$('larder');if(!LD){b.hidden=true;return}const p=S?.P[meId];if(mode!=='play'||!p||S.ph!=='p'||p.h)return closeLarder();
 const h=LD.h,T=S.T[p.t],want=hint?.ing&&homeOf(hint.ing)===h?hint.ing:'',ks=homeKeys(h),k=JSON.stringify([TH.no,h,ks.map(q=>T.pn[slots().indexOf(q)]||0),want,ldMsg,ks.some(q=>!(T.pn[slots().indexOf(q)]>0))?Math.ceil(T.rs):0]);if(k===ldKey)return;ldKey=k;b.hidden=false;
 const list=ks.map(q=>{const n=T.pn[slots().indexOf(q)]||0;return{q,n,name:capital(nameOf(q)),pic:shelfPic(q),glow:glowOn()&&q===want,note:''}}).concat(extras(h).map(x=>({x,n:3,name:capital(x.n),pic:x.pic??=extraPic(x),note:''})));
 list.sort((a,b)=>rng(TH.no*13+a.name.length*5+a.name.charCodeAt(2))-rng(TH.no*13+b.name.length*5+b.name.charCodeAt(2)));
 const top=el('div','lh');top.append(el('b','',HOMES[h][0]),el('span',ldMsg?'bad':'',ldMsg||(want?(coarse()?'Tap':'Pick')+' the '+nameOf(want)+' for your '+dishNow().n:(coarse()?'Tap':'Pick')+' the food your dish needs')));
 const x=el('button','plain',coarse()?'Close':'Close ('+KN('q')+')');x.onclick=closeLarder;
 b.replaceChildren(top,shelves(h,list,(o,e)=>{if(o.x){ldMsg='No dish tonight uses '+o.x.n+'. Pick something else';beep([160],.05);return}const r=send(LD.st,15+slots().indexOf(o.q));if(r==='take'){sfx('ingredient_pop');closeLarder()}else{ldMsg=r==='empty'?'Out of '+nameOf(o.q)+'. '+deliveryTxt(T):'Your hands are full';beep([160],.05)}}),...(coarse()?[]:[el('p','lkeys','W A S D or arrows to move, E to take it')]),x);shelfMark()}
/* clicking the fridge, the cupboard or anything else in the kitchen with the mouse */
function shelfClick0(e){if(mode!=='play'||S?.gm!==3||S.ph!=='p'||G||!S.P[meId])return;if(LD)return closeLarder();const k=(devicePixelRatio||1)/sc,x=Math.floor((e.clientX*k-ox-OX)/16),y=Math.floor((e.clientY*k-oy-OY)/16),up=y<0&&y>-3?0:y,ty=at(x,up);if(up<0||!'RG'.includes(ty))return;
 if(Math.hypot(x*16+8-me.x,up*16+8-me.y)>44){flash('Walk up to the '+HOMES[ty][1]+' first');return}if(S.P[meId].h){flash('Put that down first');return}openLarder(up*MW+x)}

