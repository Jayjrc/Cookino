/* ───────── NPC chefs, for either mode and either team. The host's game runs them, and everyone else sees them through the game state.
   In Stations they take the stations no player is at. In Normal each one cooks a dish that no teammate is making. ───────── */
let asMe=null,asBot=null; /* set while an NPC is thinking */
const NPC={walk:60,think:.35,job:[3.2,2.7,2.3],good:[.65,.75,.85]}; /* walking speed, pause before each move, seconds for each hands-on job and how well they do it, by difficulty */
const isNpc=id=>id[0]==='~',vs=()=>!ONE()&&(!!room||bots.length>0);
const newNpc=(id,k,t)=>({id,k,t,n:'NPC '+CHEF[k],role:0,pick:0,aim:null,x:120,y:120,d:0,m:0,w:-1,wait:.6,job:null,fresh:true,log:[]});
const npcP=b=>({v:1,n:b.n,k:b.k,tm:b.t,x:b.x,y:b.y,d:b.d,m:b.m,w:b.w,dp:STN()?b.role:b.pick,tb:b.tb??-1,nx:b.go??-1,hl:-1,tj:b.tj??-1,hd:b.hd??-1,dj:b.duo?[0,r2(b.duo.T),b.duo.h.join(''),b.duo.tr]:null});
const humans=t=>Object.keys(S.P).filter(i=>S.P[i].t===t&&!isNpc(i)).sort();
/* keep both teams full: hire an NPC for each empty spot, and let one go when a player takes the spot */
function staff(){
 if(S.tut)return;
 for(const t of ONE()?[0]:[0,1]){const want=S.np?Math.max(0,S.md-humans(t).length):0,crewed=bots.filter(b=>b.t===t);
  for(const b of crewed.slice(want)){delete S.P[b.id];bots=bots.filter(o=>o!==b)}
  for(let i=crewed.length;i<want;i++){const used=[look,...bots.map(b=>b.k),...peers().map(p=>int(p.p.k,0,11))],free=LOOK.map((_,k)=>k).filter(k=>!used.includes(k)),k=free.length?free[Math.floor(Math.random()*free.length)]:Math.floor(Math.random()*12);let n=0;while(bots.some(b=>b.id==='~'+n))n++;const b=newNpc('~'+n,k,t);bots.push(b);S.P[b.id]={t,h:'',a:0,q:[0,0,0]};place(b)}}}
const place=b=>{const i=humans(b.t).length+bots.filter(o=>o.t===b.t).indexOf(b);if(STN())posts2(b.t);Object.assign(b,{x:STN()?homeX(b.role):[136,184,88][i]||136,y:120,d:0,m:0,w:-1,wait:.8+Math.random()*.5,job:null,aim:null,fresh:true,log:[]})};
const homeX=r=>S.gm===3?[166,120,56][r]:(S.md<3?[208,104,104]:[208,120,40])[r];
const settle=()=>bots.forEach(place);
/* give each NPC on a team a station of its own, away from the players */
function posts2(t){const taken=peers().filter(q=>!isNpc(q.id)&&S.P[q.id]?.t===t).map(q=>int(q.p.dp,0,2));for(const b of bots)if(b.t===t){if(taken.includes(b.role)){const f=(S.md<3?[1,0]:[1,2,0]).find(s=>!taken.includes(s)&&!bots.some(o=>o!==b&&o.t===t&&o.role===s))??(S.md<3?[1,0]:[1,2,0]).find(s=>!taken.includes(s));if(f!=null&&f!==b.role){b.role=f;b.wait=.4;b.job=null;b.w=-1;b.aim=null}}taken.push(b.role)}}
/* run part of the guide as if this NPC were the player */
function as(b,f){const keep={meId,role,aim,pick,x:me.x,y:me.y};asMe=mine();asBot=b.id;meId=b.id;role=b.role;aim=b.aim;pick=b.pick;me.x=b.x;me.y=b.y;try{return f()}finally{b.aim=aim;b.pick=pick;meId=keep.meId;role=keep.role;aim=keep.aim;pick=keep.pick;me.x=keep.x;me.y=keep.y;asMe=asBot=null}}
/* what an NPC does next in Normal: finish its own dish, and now and then make a drink */
function solve(b){
 if(SPLIT()){const T=S.T[b.t],held=S.P[b.id].h,pals=peers().filter(q=>!q.me&&S.P[q.id]?.t===b.t),sos=pals.find(q=>q.p.hp&&!isNpc(q.id));
  if(!held){if(sos)pick=int(sos.p.dp,0,2);else if((b.fresh||!T.o.some(o=>o.r===pick))&&T.o.length){const busy=pals.map(q=>int(q.p.dp,0,2)),s=[...T.o].sort((a,c)=>a.t-c.t);pick=(s.find(o=>!busy.includes(o.r))||s[0]).r}b.fresh=false}
  const h=crew();if(!h||h.st<0){b.fresh=true;return null}
  /* walk over to the other half only after having nothing to do for a moment */
  if(!held&&h.side!=null&&h.side!==sideOf(me.x)&&pals.some(q=>sideOf(num(q.p.x,0,999))===h.side)){b.idle=(b.idle||0)+1;if(b.idle<6)return null}b.idle=0;return h}
 const T=S.T[b.t],held=S.P[b.id].h,mates=peers().filter(q=>!q.me&&S.P[q.id]?.t===b.t),bar=stations().find(o=>o.ty==='D'),drink=()=>({st:bar.st,key:'F',txt:'drink'});
 const dry=thirst(T)>Object.values(T.k).filter(s=>s.i===DRINK).length+mates.filter(q=>S.P[q.id].h===DRINK||at(q.p.w%MW,Math.floor(q.p.w/MW))==='D'&&q.p.w>=0).length;
 if(!held){
  const sos=mates.find(q=>q.p.hp&&!isNpc(q.id));if(sos){const keep=pick;pick=int(sos.p.dp,0,2);const g=coach();if(g&&g.st>=0)return g;pick=keep}
  if(dry&&b.fresh&&Math.random()<.3)return drink();
  if((b.fresh||!T.o.some(o=>o.r===pick))&&T.o.length){const busy=mates.map(q=>int(q.p.dp,0,2)),s=[...T.o].sort((a,c)=>a.t-c.t);pick=(s.find(o=>!busy.includes(o.r))||s[0]).r}
  b.fresh=false}
 const h=coach();if(h&&h.st>=0)return h;b.fresh=true;return!held&&dry?drink():null}
function npcs(dt){if(S.gm===5)return aBots(dt);if(S.gm===6)return zBots(dt);
 if(STN())for(const t of[0,1])posts2(t);
 if(S.ph!=='p'||S.R?.ev){for(const b of bots)b.m=0;return}
 const mineT=S.P[meId]?.t;
 for(const b of[...bots]){
  if(!S.P[b.id])continue;b.m=0;
  /* an NPC working on the beat with a player */
  if(b.duo){const q=b.job&&peers().find(q=>!isNpc(q.id)&&S.P[q.id]?.t===b.t&&q.p.hd===b.tj),J=b.duo;if(!q){b.duo=null;b.hw=0;b.wait=.25}
   else{const both=at(b.tj%MW,Math.floor(b.tj/MW))==='O',n=J.h.length;J.T+=dt;b.w=b.tj;for(let i=0;i<n;i++)if((both||i%2===0)&&!J.h[i]&&J.T>=duoAt(i,both))J.h[i]=Math.random()<.88?6+Math.floor(Math.random()*4):'x';
    if(J.T>duoAt(n-1,both)+.8){const a=arr(q.p.dj,4),o=int(a[3],0,3)===J.tr?String(a[2]||''):'';let sum=0,hits=0;for(let i=0;i<n;i++){const m=+J.h[i]||0,u=+o[i]||0,v=both?m&&u?(m+u)/2:0:i%2?u:m;sum+=v/9;if(v)hits++}
     if(hits<n/2&&J.tr<1)b.duo={T:0,h:Array(n).fill(0),tr:J.tr+1};else{const{st,kd}=b.job;b.job=null;b.duo=null;b.tj=b.w=-1;b.wait=.5;act(S,b.id,st,kd,clamp(sum/n,0,1))}}}
   continue}
  b.wait-=dt;if(b.wait>0)continue;const clash=st=>b.t===mineT&&G?.st===st;
  if(b.job&&(b.tj??-1)>=0){const pal=!b.got&&peers().find(q=>!isNpc(q.id)&&S.P[q.id]?.t===b.t&&q.p.hd===b.tj);if(pal){b.duo={T:0,h:Array(duoN(at(b.tj%MW,Math.floor(b.tj/MW))==='O')).fill(0),tr:0};continue}if(peers().some(q=>q.id!==b.id&&S.P[q.id]?.t===b.t&&q.p.hd===b.tj)){if(!b.got){b.got=1;b.wait=1.6;b.w=b.tj;continue}}else if(!b.got&&(b.hw+=.25)<(humans(b.t).length?12:8)){b.wait=.25;b.w=b.tj;continue}if(!b.got)b.job.q*=.6;b.tj=-1}
  if(b.job){const{st,kd,q,key}=b.job;b.job=null;b.w=-1;b.wait=NPC.think*NSLOW(b.t,3,2)*(.7+Math.random()*.6);if(clash(st)&&kd!==0&&kd!==3)continue;if(kd===0&&ALLST.includes(at(st%MW,Math.floor(st/MW)))&&peers().some(q=>q.id!==b.id&&S.P[q.id]?.t===b.t&&q.p.w===st)){b.wait=.5;continue}const r=act(S,b.id,st,kd,q);if(r==='serve')b.fresh=true;
   /* going round in circles: put a stop to it, take a breath and start over */
   b.log.push(key+r);if(b.log.length>10)b.log.shift();if(b.log.filter(k=>k===key+r).length>3){b.log=[];b.fresh=true;b.aim=null;b.wait=1+Math.random()*2;const p=S.P[b.id];if(p.h){p.h='';p.q=[0,0,0]}}
   continue}
  /* holding a pot for a teammate, for as long as they cook */
  if((b.hd??-1)>=0){if(peers().some(q=>q.id!==b.id&&S.P[q.id]?.t===b.t&&q.p.tj===b.hd)){b.w=b.hd;b.wait=.2;continue}b.hd=-1;b.w=-1}
  if((SPLIT()||GM===4)&&!'.|'.includes(tileAt(b.x,b.y)))[b.x,b.y]=openNear(b.x,b.y);
  const plan=as(b,()=>{const e=duty();if(!e)return null;const path=trail(e.st,e.side);return path.length?{h:e,path,n:e.kd===10?1:0,kd:e.kd}:null})||as(b,()=>{let h;if(STN()){h=crew();if(!h||h.st<0)return null;/* with nothing of its own to do, lend a hand to another NPC's station */if(/^Help /.test(h.txt)&&!peers().some(q=>S.P[q.id]?.t===b.t&&q.p.hp&&int(q.p.dp,0,2)===h.hs)&&((b.idle=(b.idle||0)+1)<6||peers().some(q=>!isNpc(q.id)&&S.P[q.id]?.t===b.t&&int(q.p.dp,0,2)===h.hs)))return null;b.idle=0;if(h.r)pick=TH.menu.indexOf(h.r);b.tb=h.n??(/drink/i.test(h.txt)?-1:b.tb??-1)}else if(!(h=solve(b)))return null;
   const path=trail(h.st,h.side),ty=at(h.st%MW,Math.floor(h.st/MW)),kind=h.key==='F'?(crate(ty)?'gather':isBd(ty)?TH.cook[ty][S.T[b.t].k[h.st]?.i]?'wrap':'prep':ty==='D'?'drink':(NEWK()?'OSC':'O').includes(ty)?'pot':'pan'):ty==='V'&&S.P[b.id].h!==DRINK?'serve':'';return{h,path,n:kind?jobs(kind,h.st).length:0,kd:h.ing?15+slots().indexOf(h.ing):{prep:1,wrap:2,pot:2,pan:2,serve:3,drink:4,gather:11}[kind]||0}});
  if(!plan||!plan.path.length){b.go=-1;b.wait=.25;b.d=0;continue}
  const{h,path}=plan;b.go=h.st;const tx=path[Math.min(1,path.length-1)],dx=tx%MW*16+8-b.x,dy=Math.floor(tx/MW)*16+8-b.y,far=Math.hypot(dx,dy);
  if(path.length>1||far>2){b.m=1;const l=Math.min(1,dt*NPC.walk*rWalk()*(rNear(b.x,b.y)?.4:1)/(far||1));b.x+=dx*l;b.y+=dy*l;b.d=Math.abs(dx)>Math.abs(dy)?(dx<0?1:2):dy<0?3:0;continue}
  const sx=h.st%MW*16+8-b.x,sy=Math.floor(h.st/MW)*16+8-b.y;b.d=Math.abs(sx)>Math.abs(sy)?(sx<0?1:2):sy<0?3:0;
  if(plan.n&&clash(h.st)&&plan.kd!==3){b.wait=.3;continue}
  if(plan.kd===9){act(S,b.id,h.st,9);b.hd=h.st;b.w=h.st;b.wait=.2;continue}
  b.got=0;b.tj=-1;b.duo=null;if(plan.kd===1||plan.kd===2){const s=S.T[b.t].k[h.st];b.tj=s&&heavy(at(h.st%MW,Math.floor(h.st/MW)),s.i,b.t)&&peers().some(q=>q.id!==b.id&&S.P[q.id]?.t===b.t)?h.st:-1;b.hw=0;b.got=0}
  b.job={st:h.st,kd:plan.kd,key:h.key+h.txt,q:clamp(NPC.good[S.df]+(Math.random()-.5)*.25,0,1)};b.w=plan.n&&plan.kd!==3||h.ing?h.st:-1;b.wait=plan.n?plan.n*NPC.job[S.df]*NSLOW(b.t,1.7,1.35):h.ing?.7:.15}}
/* the recipe as numbered steps. done looks at the whole kitchen, hands included */
function recipe(r,T,t){
 const out=[],C=cooks(r),held=T?Object.values(S.P).filter(p=>p.t===t).map(p=>p.h):[],K=T?T.k:{},items=[...Object.keys(K).map(st=>K[st].i),...held].filter(i=>i&&i!==BURNT&&i!==DRINK&&(i[0]!==PLATE||sub(i.slice(1),r.k)));
 const cooked=(d,g)=>items.some(i=>i.includes(d))||Object.keys(K).some(st=>{const ty=at(st%MW,Math.floor(st/MW));return TH.cook[ty]?.[K[st].i]===d&&K[st].g>=g})||C.some(c=>c.c.includes(d)&&cooked(c.d,0));
 const prep=(x,d)=>out.push([VERB[TH.ing[x.toUpperCase()].cut][0]+' the '+plain(x),(d&&cooked(d,0))||items.some(i=>i.includes(x)),0]);
 for(const{ty,c,d}of C){for(const x of[...c].reverse())if(!digit(x)&&x!==x.toUpperCase())prep(x,d);out.push(['Put the '+list([...c].map(plain))+(ty==='B'?' together on a chopping board':(onIn(ty)+STN1[ty]).replace(' the ',' a ')),cooked(d,0),1]);out.push([TH.out[d].say,cooked(d,1),1])}
 for(const x of r.k)if(!digit(x)&&x!==x.toUpperCase())prep(x);
 if(r.k.length>1)out.push(['Put the '+list([...r.k].map(plain))+' on the plating table',items.some(i=>i===PLATE+r.k),2]);out.push(['Give it to the server',false,2]);return out}
const stepList=(L,cur)=>{const o=document.createElement('ol'),from=Math.max(0,cur-1);o.style.counterReset='n '+from;L.forEach(([t,d,s],i)=>{if(i<from)return;const e=document.createElement('li');e.textContent=t;e.className=d?'done':i===cur?'cur':'';if(s!=null&&(GM===2||SPLIT()||FST())){const g=document.createElement('em');g.textContent=FST()?PO()[SEAT(s)][0]:TWO()?['Prep','Cook'][SEAT(s)]:POSTS[s][0];g.style.background=ZONE[SEAT(s)];e.prepend(g)}o.append(e)});return o};
const SIGN={S:'Steamer',W:'Wrap',Y:'Fryer',H:'Charcoal grill',K:'Mold pan',J:'Griddle',M:'Mix',C:'Chiller',I:'Ice shaver',T:'Mochi tub',O:'Cooking pot',N:'Frying pan',B:'Chop',P:'Plating table',V:'Serve',X:'Trash',D:'Drinks','=':'Pass',R:'Fridge',G:'Pantry'};
/* a name sign on every station: one for each crate and one for each group of the same thing */
/* the shortest walk from the chef to a station, as floor tiles */
function trail(st,side){const held=!!S.P[meId]?.h;
 const id=(x,y)=>y*MW+x,s0=id(Math.floor(me.x/16),Math.floor(me.y/16)),from=new Map([[s0,-1]]),q=[s0],gx=st%MW,gy=Math.floor(st/MW);
 while(q.length){const c=q.shift(),x=c%MW,y=Math.floor(c/MW);if(Math.abs(x-gx)+Math.abs(y-gy)===1&&at(x,y)!=='|'&&(side==null||(x>WALL?0:1)===side)){const o=[];let n=c;while(n>=0){o.unshift(n);n=from.get(n)}return o}
  for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const n=id(x+a,y+b);if(x+a>=0&&x+a<MW&&y+b>=0&&y+b<MH&&(at(x+a,y+b)==='.'||at(x+a,y+b)==='|'&&!held)&&!from.has(n)){from.set(n,c);q.push(n)}}}return[]}
/* ───────── small paper labels on the kitchen stations in Normal: only the ones this course needs (Jay, 15:32) ───────── */
const TAGN={O:'Pots',N:'Pan',Y:'Fryer',S:'Steamer',W:'Wrap',H:'Grill',K:'Mold',J:'Griddle',M:'Mix',C:'Chiller',I:'Ice',T:'Mochi',B:'Chop',P:'Plates',D:'Drinks',V:'Serve',X:'Trash',R:'Fridge',G:'Pantry'};
const tagUse=()=>TH.tagUse??=(()=>{const u=new Set(['D','V','X']);for(const r of TH.menu){for(const c of cooks(r))u.add(c.ty);if(r.k.length>1)u.add('P');for(const x of[...r.k,...cooks(r).flatMap(c=>[...c.c])])if(/[a-z]/.test(x))u.add(pT(x.toUpperCase()))}for(const k of slots())if(!wild(k))u.add(homeOf(k));return u})();
/* where each name goes: always on the counter itself. Things on the side counters move apart to leave a free strip for it.
   art: how the things on the side counters are drawn, [size, move down] */
const tagAll=()=>{const M=farmMap(),key=M.join('');if(TH.tagK===key)return TH.tagL;const L=[],art={},use=tagUse();for(let y=0;y<MH;y++)for(let x=0;x<=9;x++){const c=at(x,y);if(!TAGN[c]||!use.has(c)||at(x-1,y)===c&&x>0||at(x,y-1)===c&&y>0)continue;let w=1,h=1;while(at(x+w,y)===c&&x+w<=9)w++;while(at(x,y+h)===c&&h<2)h++;
 if(c==='V'&&x>0)continue;const X=(x+w/2)*16,side=(x===0||x===9)&&y>0&&y<8,free=q=>'#='.includes(at(x,q)),set=(q,z,d)=>{art[q*MW+x]=[z,d]};let Y;
 if(c==='R'||c==='G')Y=11.3;else if(y===0)Y=12.6;else if(y===8)Y=140.5;else if(!side)Y=y===4?72.6:92.5;
 else if(c==='V'&&at(x,y-1)==='#')Y=y*16-10.5;
 else if(h>1){set(y,.78,-1.75);set(y+1,.78,1.75);Y=y*16+10}
 else if(at(x,y+1)==='#')Y=y*16+14.8;else{set(y,.7,-2.4);Y=y*16+7.7}
 const D=TH.wood;L.push({t:TAGN[c],x:X,y:Y,ink:mixC(D[0],'#1a1020',.62),lite:mixC(D[2],'#ffffff',.25),wood:mixC(D[2],'#fff3d6',.35),edge:mixC(D[0],'#1a1020',.3)})}L.art=art;TH.tagK=key;return TH.tagL=L};
const tagOn=()=>GM===3&&mode==='play'&&!!S&&S.ph!=='e'&&!SPLIT();
let NOB=0;const NOBC=document.createElement('canvas');NOBC.width=NOBC.height=1;
function tagArt(g,ch,x,y,st,s){const q=g===kx&&tagOn()?tagAll().art[st]:0;if(!q)return stationArt(g,ch,x,y,st,s);putFine(g,counterArt('#',st%MW,Math.floor(st/MW),0),x,y-6);g.save();g.translate(x+8,y+2+q[1]);g.scale(q[0],q[0]);g.translate(-x-8,-y-2);g.imageSmoothingEnabled=true;NOB=ch==='V'?0:1;try{stationArt(g,ch,x,y,st,s)}finally{NOB=0;g.restore()}}
/* the names are drawn sharp, on top of the picture, and step aside when a chef stands there */
function nameTags(list,d){if(!tagOn())return;const z=3.9*hi;cx.save();cx.font=`700 ${z}px "Fredoka","Trebuchet MS",sans-serif`;cx.textAlign='center';cx.textBaseline='middle';
 for(const q of tagAll()){const w=cx.measureText(q.t).width/hi+3.2,cov=list.some(c=>Math.abs(c.x-q.x)<w/2+7&&q.y>c.y-31&&q.y<c.y+3||Math.abs(c.x-q.x)<w/2+13&&q.y>c.y-44&&q.y<=c.y-29);q.a=clamp((q.a??1)+(cov?-.14:.14),0,1);if(q.a<=0)continue;cx.globalAlpha=q.a;const X=(ox+OX+q.x)*hi,Y=(oy+OY+q.y)*hi,b=(e,h2,y2,r2,c)=>{cx.fillStyle=c;cx.beginPath();cx.roundRect(X-(w/2+e)*hi,Y+y2*hi,(w+e*2)*hi,h2*hi,r2*hi);cx.fill()};
 {b(-.4,5.2,-2.6,1,q.edge);b(-.8,4.4,-2.2,.7,q.wood);cx.fillStyle=q.ink;cx.fillText(q.t,X,Y+z*.02)}}cx.restore()}
function signs(){}
function signsOld(put){
 const T0=S.T[S.P[meId]?.t||0],rs=GM===2||FST()?T0.o.map(o=>TH.menu[o.r]):[dishNow()],Cs=rs.flatMap(cooks),hot=new Set(['V','R','G',...Cs.map(c=>c.ty)]);if(rs.some(r=>r.k.length>1))hot.add('P');for(const k of[...rs.map(r=>r.k),...Cs.map(c=>c.c)])for(const x of k)if(/[a-z]/.test(x))hot.add(pT(x));if(thirst(T0)>0)hot.add('D');if(S.P[meId]?.h===BURNT)hot.add('X');if(S.P[meId]?.h)hot.add('=');const show=(o,c)=>S.ph!=='p'||(c?mine.has(c):hot.has(o.ty))||target>=0&&(target===o.st||at(target%MW,Math.floor(target/MW))===o.ty)||hint?.st===o.st;
 const mine=new Set((GM===2||FST()?S.T[S.P[meId]?.t||0].o.map(o=>TH.menu[o.r]).flatMap(steps):steps(dishNow())).filter(k=>k.length===1).map(k=>k.toUpperCase()));let last=null;
 for(const o of stations()){const cr=crate(o.ty);if(`~^"'`.includes(o.ty)||o.ty==='='&&SPLIT()&&(o.y>1||o.x!==WALL))continue;if(!cr&&!SIGN[o.ty]||o.ty==='V'&&o.x===0||!show(o,cr))continue;if((!cr||GM===3)&&(at(o.x-1,o.y)===o.ty||at(o.x,o.y+1)===o.ty))continue;
  let w=1;if(!cr||GM===3)while(at(o.x+w,o.y)===o.ty)w++;const t=cr?(GM===3&&wild(cr)?gSign(cr):nameOf(cr)):SIGN[o.ty],edge=o.x===0&&!(GM===3&&o.y===0)||o.x===MW-1||at(o.x,o.y-1)===o.ty,under=o.y>0&&o.y<MH-1&&!edge&&at(o.x,o.y+1)!=='.',quiet=false,lit=glowOn()&&hint&&hint.st>=0&&(cr?hint.st===o.st:at(hint.st%MW,Math.floor(hint.st/MW))===o.ty&&Math.abs(hint.st%MW-o.x)<=w&&Math.abs(Math.floor(hint.st/MW)-o.y)<3);
  /* names along the back wall sit at two heights when they would touch */
  let y=o.ty==='D'&&SPLIT()?o.y*16:edge?o.y*16+18:o.y===0?-13:under?o.y*16-10:o.y*16+14;if('RG'.includes(o.ty))y=-26;if(GM===3&&cr&&wild(cr)?.[0]==='milk')y=o.y*16+25;if(GM===3&&cr&&(o.y===3||o.y===6))y+=bedAt(o.x,o.y)[1];const low=SIDE&&STN();if(low){if(o.y===0&&!edge)y=20;else if(o.y===MH-1&&!edge)y=o.y*16-9}const x=OX+o.x*16+8*w+(GM===3&&cr&&(o.y===3||o.y===6)?bedAt(o.x,o.y)[0]+(w<2?6:-1):GM===3&&o.y===8&&cr?7:0),half=t.length*1.55+4;/* the bubble beside the chef already says it */if(GM===3&&cr&&wild(cr)&&target>=0&&at(target%MW,Math.floor(target/MW))===o.ty&&!G)continue;if(o.y===0){if(last&&x-half<last.x+last.half&&!last.up){y+=low?10:-11;last={x,half,up:1}}else last={x,half,up:0}}
  if(NEWK()&&(o.x===0||o.x===9)&&o.y>0&&o.y<8&&!cr){const two=at(o.x,o.y-1)===o.ty?8:0;put(t[0].toUpperCase()+t.slice(1),o.x?OX+142-half:OX+18+half,o.x?OY+Math.max(46,o.y*16+3-two):OY+o.y*16+(o.y===1?14:o.y===2?9:3)-two,lit);continue}
  put(t[0].toUpperCase()+t.slice(1),x,OY+y,lit,cr&&!lit&&!quiet&&!mine.has(cr))}}
/* keep the guide box up on the roof, off the crate names, whenever there is room above the kitchen */
function tipSpot(){const k=sc/(devicePixelRatio||1);$('tip').style.top=Math.max(SIDE?6:68,(oy+22)*k-$('tip').offsetHeight)+'px'}
/* keep the team lines on the dish list up to date without rebuilding the buttons, so a click never gets lost */
function teamList(L,T,v){
 hearCalls(L);const hue=new Map(crewMap(v).all.map(q=>[q.id,q.hue])),set=(e,k,f)=>{if(e&&e.dataset.k!==k){e.dataset.k=k;f(e)}};
 [...$('pick').children].slice(0,3).forEach((b,i)=>{const on=L.filter(q=>int(q.p.dp,0,2)===i),want=T.o.some(o=>o.r===i),mineIt=i===pick,rows=S.ph!=='p'?[]:[...(helpR===i?[['You: helping','#8a4a12']]:[]),...on.map(q=>[short(q)+(doing(q)?': '+doing(q):''),hue.get(q.id),q.p.hp])];
  if(!rows.length&&want&&!mineIt&&S.ph==='p')rows.push(['Nobody on it yet!','',2]);
  set(b.querySelector('.who'),JSON.stringify(rows),e=>e.replaceChildren(...rows.map(([t,c,f])=>{const x=document.createElement('span'),dot=document.createElement('i');dot.className='dot';dot.style.background=c||'#e0483a';x.append(...(c?[dot]:[]),(f===1?'HELP! ':'')+t);if(f)x.className='sos';return x})));
  const R=want||on.length||mineIt?recipe(TH.menu[i],S.ph==='p'?T:null,v).map(q=>q[1]?1:0):[],some=R.some(Boolean);set(b.querySelector('.steps'),some?R.join(''):'',e=>{e.title=some?R.filter(Boolean).length+' of '+R.length+' steps done':'';e.replaceChildren(...(some?R:[]).map(q=>{const c=document.createElement('span');c.className=q?'on':'';return c}))})});
 const now=performance.now();set($('helpb'),now<helpT?'1':'0',e=>{e.textContent=now<helpT?'Asking for help…':coarse()?'Ask for help':'Ask for help (H)';e.setAttribute('aria-pressed',now<helpT)})}
function hud(){
 const now=performance.now();if(now-hudT<80)return;hudT=now;const v=S.P[meId]?.t??0,T=S.T[v];
 rUI();const t=S.ph==='b'||S.ph==='v'?Math.max(0,Math.ceil(S.cd)):Math.ceil(S.t);$('clock').textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0');$('clock').style.color=t<=20?'#b3301d':'';
 document.querySelector('.keys').style.visibility=S.cs>0||T.d>0?'hidden':'';$('h0').textContent=TWG()?(S.ph==='b'?S.T[0].s:S.T[0].g[S.cs]+' / '+tGoal()):S.T[0].s;$('h0').classList.toggle('tg',TWG());$('h1').textContent=S.T[1].s;const cs=S.cs;$('course').textContent=S.pr?'Practice':REST()&&(T.cb<2||S.ph!=='p')?'Day '+(cs+1)+' of '+DAYS:S.ph==='b'?'Break':T.cb>1?'Team combo x'+T.cb:COURSE[cs];$('course').className=T.cb>1&&S.ph==='p'?'combo':'';
 if(S.ph==='p'&&cs!==shown){shown=cs;pinN=-1;pinBy='auto';until=now+1900;if(cs)beep([523,784],.12)}
 const sp=(S.ph==='c'||S.ph==='b')&&S.cd>2.9&&!REST();$('splash').hidden=!sp;fCards(sp);larderUI();stationSign(now);
 if(sp){const k=S.ph+cs+TH.no+S.mx.join('')+S.T[0].s+'.'+S.T[1].s+S.rt;if($('sname').dataset.t!==k){$('sname').dataset.t=k;const b=S.ph==='b';
  $('sname').textContent=b?TWG()?S.tf?(S.tf===2?'No hearts left! Try the ':'So close! Try the ')+COURSE[cs].toLowerCase()+' again':COURSE[cs-1]+' is done '+starRow(S.sr[cs-1]):COURSE[cs-1]+' is done':'Tonight’s menu';$('splace').textContent=TWG()?(b?S.tf?S.df?'You keep your upgrades and get three new tables. ':'No problem! The goal is a bit lower now. ':'Next is a '+TH.n+' kitchen. ':'One team, three courses. ')+'Goal: '+tGoal()+' points in this course.'+(HTW(S)?' You have 3 hearts. Each table that leaves takes one.':''):b?(vs()?`Sunflower ${S.T[0].s}, Blueberry ${S.T[1].s}`:S.T[0].s+' points so far')+'. Next is a '+TH.n+' kitchen with three new dishes.':'Three stages, three kitchens. '+MODES[S.gm][0]+', '+DIFF[S.df].n.toLowerCase()+'.';
  const row=(k,n,pts)=>{const e=document.createElement('div'),a=document.createElement('span'),v=document.createElement('b');e.className='d3';a.textContent=n;v.textContent=pts;e.append(img(k),a,v);return e};
  $('smenu').replaceChildren(...[0,1,2].map(c=>{const e=document.createElement('div'),t=document.createElement('b');
   if(b){const r=TH.menu[c],w=document.createElement('p');t.textContent=r.n;w.textContent=TIER[c]+', '+worth(r)+' points';e.append(t,img(PLATE+r.k),w);return e}
   const keep=TH;TH=THEMES[S.mx[c]];t.textContent=COURSE[c]+', '+TH.n;e.append(t,...TH.menu.map(r=>row(PLATE+r.k,r.n,worth(r))),row(DRINK,TH.drink.n,drinkWorth()));TH=keep;return e}));$('show').hidden=b;$('smode').textContent=TALK()?'Voice chat mode: nothing shows what your teammates are doing, so talk! Tell them which table is next and what you need. Once in every stage, everyone trades sides. The door only opens for empty hands, so pass food over the counter, or throw it with R.':S.gm===1&&S.md>1?'The kitchen is in two halves: ingredients and boards on the right, stoves and serving on the left. The door only opens for empty hands, so pass food over the counter, or throw it with R.':STN()&&S.md<3?'Two stations: one chef preps and makes drinks, the other cooks and serves. Pass food over the middle counter. Two chefs on a dish means a teamwork bonus.':MODES[S.gm][2];$('swap').textContent=STN()?'station':'dish';$('teamtip').hidden=!S.gm||!mates(v).length;$('hardtip').hidden=!S.df}}
 $('big').textContent=S.ph==='c'||S.ph==='b'?(sp||S.cd>3.2?'':Math.max(1,Math.ceil(S.cd))):now<until?REST()?'Open!':COURSE[cs]:'';
 const goal=S.ph==='p'&&S.P[meId]?TH.menu[pick]:null,ck=goal&&STN()?S.cs+'.post'+role:'';
 tableCards(T,v);stationBar(v);
 $('call').hidden=true;if(!nPlay()||document.body.classList.contains('ncf')){const o=pinned();topBar(T,v,o?TH.menu[o.r]:goal,o||(goal?myOrder():null))}
 /* the three dishes to switch between, and the drink on its own below them */
 const talk=TALK()&&S.ph==='p',dark=blind(),pals=mates(v),dry=dark?0:thirst(T),ask=TH.menu.map((_,i)=>S.gm&&!dark?T.o.filter(o=>o.r===i).map(o=>seats.findIndex(s=>s.st==='wait'&&s.n===o.n)+1).filter(Boolean).sort():[]),pk=[dark,talk,TH.no,STN()?role:pick,dry,JSON.stringify(ask),pals.map(q=>int(q.p.dp,0,2)+nick(q.p.n)+(q.p.hp?1:0)),STN()?(countLoads(performance.now()),LOAD.join('.')+(performance.now()<helpT)+S.ph):''].join();
 if(pk!==pickKey){pickKey=pk;const e=STN()?[...posts(pals),Object.assign(el('div','qk'),{innerHTML:'<kbd>'+(KEYS.q===' '?'Space':label1(KEYS.q).replace(/[<&]/g,''))+'</kbd>switch'})]:TH.menu.map((r,i)=>{const b=document.createElement('button'),n=document.createElement('i'),s=document.createElement('span'),m=document.createElement('em'),w=pals.filter(q=>int(q.p.dp,0,2)===i).map(q=>nick(q.p.n));n.textContent=i+1;s.textContent=r.n;if(ask[i].length){const u=document.createElement('u');u.className='ask';u.textContent='Table '+list(ask[i]);s.append(u)}if(w.length&&!NRM()){const u=document.createElement('u');u.textContent=w.join(', ');s.append(u)}if(NRM()&&pals.length){const u=document.createElement('u'),g=document.createElement('u');u.className='who';g.className='steps';m.textContent=S.gm===4?Math.round(worth(r)/RCOIN):worth(r);b.append(n,img(PLATE+r.k),s,m,u,g)}else{m.textContent=S.gm===4?Math.round(worth(r)/RCOIN):worth(r);b.append(n,img(PLATE+r.k),s,m)}b.title=TIER[i]+' dish, '+(S.gm===4?Math.round(worth(r)/RCOIN)+' coins':worth(r)+' points');b.setAttribute('aria-label',r.n+', '+b.title);b.setAttribute('aria-pressed',i===pick);b.onclick=()=>{choose(i);$('world').focus({preventScroll:true})};return b});
  const d=document.createElement('div'),s=document.createElement('span');d.id='thirst';s.textContent=dry?dry+(dry>1?' tables want':' table wants')+' a drink, +'+(S.gm===4?rCoins(S,-1,9,drinkWorth()):drinkWorth()):dark?'Ask who wants a drink':'No drinks wanted yet';d.title=TH.drink.n+' at the Drinks counter';const c=document.createElement('b');c.textContent=dry;d.append(img(DRINK),s,c);const hb=document.createElement('button');hb.id='helpb';hb.onclick=()=>{askHelp();$('world').focus({preventScroll:true})};$('pick').replaceChildren(...e,d,...(NRM()&&pals.length?[hb]:[]))}
 if(STN()&&pals.length)hearCalls(pals);if(!nMode())orderList(T,v);drawBook();$('side').className=NRM()?'norm':'post';
 if(NRM()&&pals.length){if(talk){hearCalls(pals);const b=$('helpb');if(b&&!b.textContent)b.textContent='Ask for help (H)'}else teamList(pals,T,v)}
 const rr=TH.menu[helpR>=0?helpR:pick]||dishNow(),L=recipe(rr,S.ph==='p'&&S.df<2?T:null,v),cur=S.ph==='p'&&S.df<2?L.findIndex(q=>!q[1]):-1,secret=false,rk=secret?'secret'+TH.no:TH.no+rr.n+JSON.stringify(L);
 if(rk!==recKey&&secret){recKey=rk;const n=document.createElement('b'),m=document.createElement('p'),t=document.createElement('div');t.className='rh';n.textContent='Recipes';t.append(n);m.textContent='Only the prep side can see them. Call out what the tables want, and ask how to cook it.';$('recipe').replaceChildren(t,m)}else if(rk!==recKey){recKey=rk;const n=document.createElement('b');n.textContent=rr.n;{const t=document.createElement('div');t.className='rh';t.append(img(PLATE+rr.k),n);$('recipe').replaceChildren(t,stepList(L,cur))}}}


