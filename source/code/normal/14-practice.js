/* ───────── practice: a kitchen with no clock, where each step waits for the player ───────── */
/* ───────── practice for new players: the real kitchen and the real farm, one easy dish, and no clock (Jay, 16:37) ───────── */
let tut=null;
const PRACTICE=32,inK=f=>Object.keys(S.T[0].k).some(st=>f(S.T[0].k[st],at(st%MW,Math.floor(st/MW)),+st)),myH=()=>S.P.solo?.h||'';
function practice(){leave();foes=0;host=true;meId='solo';team=0;S=newState(1,0,7,[PRACTICE,PRACTICE,PRACTICE],[-1,-1,-1],3);S.pr=1;S.tw=1;S.P.solo={t:0,h:'',a:seq,q:[0,0,0]};bots=[];TH=THEMES[PRACTICE];CS=S.cs;GM=3;tut={i:0,walk:0,t:performance.now()};book=-1;clean(S);stock(S);S.ph='p';phase('c');me.x=5*16+8;me.y=7*16-4;const T=S.T[0];T.o=[{n:0,r:0,m:170,t:170,w:0,g:0,gt:0}];T.oi=1;T.ot=9999;pick=0;auto=true;shown=0}
const got=(...L)=>L.some(x=>myH().includes(x)||inK(s=>s.i.includes(x)))||S.T[0].d>0,plate27=()=>PLATE+TH.menu[0].k;
/* [title, what to do, the same on a phone, when it is done] */
const LESSON=[
 ['Walk around','Use W A S D or the arrow keys. Hold Shift to run faster.','Move the round stick on the left.',()=>tut.walk>70],
 ['Follow the glow','A table wants kimchi fried rice. The yellow glow shows your next step. Go to the fridge and press E, then take the kimchi with E.','A table wants kimchi fried rice. The yellow glow shows your next step. Go to the fridge, tap Grab, then tap the kimchi.',()=>got('K','k','2')],
 ['Chop it','Put the kimchi on a board with E, then press F to start. Press F each time the knife is over the line.','Put the kimchi on a board with Grab, then tap Cook to start. Tap when the knife is over the line.',()=>got('k','2')],
 ['Cook it','Take the kimchi with E and put it in a pan with E. Then press F to fry it.','Take the kimchi with Grab and put it in a pan. Then tap Cook to fry it.',()=>got('2')&&!inK((s,ty)=>ty==='N'&&s.i==='k')],
 ['Put it on a plate','It is ready! Take the rice with E and put it on a plate with E.','It is ready! Take the rice with Grab and put it on a plate.',()=>inK((s,ty)=>s.i[0]===PLATE&&s.i.includes('2'))||S.T[0].d>0],
 ['Get an egg from the farm','Fresh food is outside. Follow the glow to the chickens and press F.','Fresh food is outside. Follow the glow to the chickens and tap Cook.',()=>got('E','3')],
 ['Fry the egg','Put the egg in a pan with E, then press F.','Put the egg in a pan with Grab, then tap Cook.',()=>got('3')&&!inK((s,ty)=>ty==='N'&&s.i==='E')],
 ['Fill the plate','Bring the egg to the same plate with E. The green bar at the top shows what is done.','Bring the egg to the same plate with Grab. The green bar at the top shows what is done.',()=>myH()===plate27()||inK(s=>s.i===plate27())||S.T[0].d>0],
 ['Serve it','Take the plate with E and bring it to Serve. Press E there.','Take the plate with Grab and bring it to Serve. Tap Grab there.',()=>S.T[0].d>0],
 ['One more thing: a drink','Some tables want a drink too. Press F at Drinks to make it, then bring it to Serve with E.','Some tables want a drink too. Tap Cook at Drinks to make it, then bring it to Serve.',()=>!S.T[0].dk.length]];
function lesson(dt,now){
 if(!tut||!S?.pr)return;const b=$('coachbox'),T=S.T[0];if(me.m)tut.walk+=dt*78;const L=LESSON[tut.i];
 if(L&&now-tut.t>800&&L[3]()){tut.i++;tut.t=now;sfx('correct',.5);if(tut.i===LESSON.length-1)T.dk=[{n:0,t:170,m:170}]}
 const k=tut.i+''+coarse();if(b.dataset.k!==k||b.hidden){b.dataset.k=k;b.hidden=false;const N=LESSON[tut.i],quit=el('button','plain',N?(after1?'Skip to the game':'Skip practice'):'Back to the start');quit.onclick=()=>after1?afterPractice():(doneTeaching(),leave());
  if(N)b.replaceChildren(el('small','','Practice, step '+(tut.i+1)+' of '+LESSON.length),el('b','',N[0]),el('p','',KT(N[coarse()?2:1])),quit);else{const go=el('button','',after1?'Start the game':'Play with an NPC');go.onclick=()=>{if(after1)return afterPractice();doneTeaching();leave();tw1=true;solo(2)};if(after1)quit.hidden=true;b.replaceChildren(el('small','','Practice done'),el('b','','You can cook!'),el('p','',KT('In a team, everybody has a station and the glow shows your next job. Press Q to switch stations, and 1, 2 or 3 to open a table. If you get lost, just follow the glow.')),go,quit)}}}
/* what a teammate is doing, in a few words */
const DOING={chop:'chopping',shave:'shaving',whisk:'whisking',shape:'shaping',marinate:'marinating',bread:'breading'};
function doing(q){
 const T=S.T[S.P[q.id].t],K=T.k,h=S.P[q.id].h,w=int(q.p.w,-1,MW*MH-1),ty=st=>at(st%MW,Math.floor(st/MW)),food=st=>K[st]&&TH.cook[ty(st)]?.[K[st].i];
 if(int(q.p.hd,-1,999)>=0)return'holding it steady';if(int(q.p.tj,-1,999)>=0&&needsHand(S.P[q.id].t)?.id===q.id)return'NEEDS A HAND!';if(w>=0&&T.f?.[0]===w)return'putting out the fire';
 if(w>=0){const t=ty(w),i=K[w]?.i,gw=S.gm===3&&wild(crate(t));if(gw)return{fish:'fishing',crop:'picking '+gw[1],tree:'shaking a tree',egg:'collecting eggs',milk:'milking the cow'}[gw[0]];if(t==='R')return'looking in the fridge';if(t==='G')return'looking in the pantry';if(t==='D')return'making a drink';if(t==='V')return'finishing a plate';if(isBd(t)&&i&&!food(w))return(DOING[TH.ing[i]?.cut]||'preparing')+' '+(TH.ing[i]?plain(i):'food');if(food(w))return'cooking '+plain(food(w));return'cooking'}
 if(h===BURNT)return'clearing burnt food';if(h===DRINK)return'serving a drink';
 if(h&&h[0]===PLATE){const r=TH.menu.find(r=>r.k===h.slice(1));return r?'serving '+r.n:'carrying a plate'}if(h)return'has '+list([...h].map(plain));
 const n=int(q.p.nx,-1,MW*MH-1);if(n<0)return S.df>1&&!isNpc(q.id)?'':STN()?'waiting for food':'free to help';const t=ty(n),k=crate(t);
 return k?'getting '+nameOf(k):t==='D'?'going to make a drink':isHot(t)?(K[n]?.g>=1?'taking ':'going to cook ')+(food(n)?plain(food(n)):'food'):isBd(t)?food(n)?'going to prepare food':t==='B'?'going to chop':'going to the '+STN1[t]:t==='P'?'picking up a plate':'picking up food'}
/* which chefs are cooking for which table. Two chefs on one dish split up if two tables want it */
const HUES=['#8fdcff','#ffb0dc','#b8f09a'];
function crewMap(t){
 const T=S.T[t],m=new Map(T.o.map(o=>[o.n,[]])),ps=peers().filter(q=>S.P[q.id]?.t===t).sort((a,b)=>a.id<b.id?-1:1);let c=0;for(const q of ps)q.hue=q.me?'#ffd84f':HUES[c++%3];
 if(NRM())for(let r=0;r<3;r++){const on=ps.filter(q=>int(q.p.dp,0,2)===r),os=T.o.filter(o=>o.r===r);if(os.length)on.forEach((q,i)=>m.get(os[i%os.length].n).push(q))}
 return{by:m,all:ps}}
/* things that cannot wait: a fire, or a teammate who needs a second pair of hands */
const needsHand=t=>{const L=peers().filter(q=>S.P[q.id]?.t===t);return L.find(q=>!q.me&&int(q.p.tj,-1,MW*MH-1)>=0&&!L.some(o=>o!==q&&o.p.hd===q.p.tj))};
function duty(){
 const p=S.P[meId];if(!p||S.ph!=='p')return null;const T=S.T[p.t],L=peers().filter(q=>!q.me&&S.P[q.id]?.t===p.t),q=needsHand(p.t);
 const o=T.f?{st:T.f[0],key:'F',txt:'Fire! Put it out',kd:10}:q?{st:q.p.tj,key:'F',txt:'Two-chef job! Help '+short(q),kd:9}:null;
 if(!o||L.some(m=>o.kd===10?m.p.w===o.st||T.f[1]<3&&m.p.nx===o.st&&m.id<meId:m.p.w===o.st&&m.id!==q.id))return null;
 if(p.h)return null;return{...o,side:SPLIT()?o.st%MW>WALL?0:o.st%MW<WALL?1:undefined:undefined}}
let showT=0,idleT=0,idleK='',idleAt=0;const idleTick=()=>{const p=S?.P[meId],n=performance.now(),d=Math.min(.5,(n-idleAt)/1000);idleAt=n;const k=(p?.h||'')+(p?.a||0)+(G?'g':'')+S?.cs+S?.ph;if(k!==idleK||G){idleK=k;idleT=0}else idleT+=d};setInterval(()=>{if(mode==='play'&&S)idleTick()},200);
const guideOn=()=>S.pr?!tut||tut.i>0&&tut.i<LESSON.length:true,glowOn=()=>S?.pr?true:guide||performance.now()<showT,stepOn=()=>glowOn(),farSide=h=>!!h&&h.side!=null&&SPLIT()&&h.side!==sideOf(me.x);
/* the guide for Normal: your own dish first. If that is covered, it finds something useful on a teammate's dish */
function guideNow(){
 const p=S.P[meId];if(p&&S.ph==='p'&&S.gm===3&&S.md===1&&!asBot){const T=S.T[p.t],ns=ty=>{let b=null,d=1e9;for(const o of stations())if(o.ty===ty){const e=Math.abs(o.x*16+8-me.x)+Math.abs(o.y*16+8-me.y);if(e<d){d=e;b=o}}return b};if(p.h===DRINK&&thirst(T)>0){const o=ns('V');helpR=-1;return{st:o.st,key:'E',txt:'Give the drink to the server'}}if(!p.h&&(T.dk.length&&(S.pr||!S.df)||!T.o.length&&thirst(T)>0)){const c=stations().find(o=>T.k[o.st]?.i===DRINK),o=c||ns('D');if(o){helpR=-1;return{st:o.st,key:c?'E':'F',txt:c?'Pick up the drink':'Make '+nameOf(DRINK)}}}}if(S.gm!==1||!p||S.ph!=='p'){helpR=-1;return coach()}
 helpR=-1;return SPLIT()?crew():coach()}
function askHelp(){if(FEA())return zKey('h');if(ADV())return aKey('h');if(mode==='play'&&GM===3&&S.ph==='p'){showT=performance.now()+7000;topKey='';if(!mates(S.P[meId]?.t).length)return}
 if(mode!=='play'||!NRM()&&!STN()||S.ph!=='p'||!S.P[meId]||!mates(S.P[meId].t).length)return;
 const now=performance.now();if(now<helpT){helpT=0;flash('You stopped asking for help')}else{helpT=now+(STN()?25000:15000);flash(STN()?'Asking your team to help you'+seatName(role):'Asking your team for help with '+dishNow().n);chime('order')}publish(true)}
const calls=new Map();
function hearCalls(L){for(const q of L){const on=!!q.p.hp;if(on&&!calls.get(q.id)){const i=int(q.p.dp,0,2);note=short(q)+' needs help'+(STN()?seatName(i):' with '+TH.menu[i].n)+'!';noteT=performance.now()+4000;chime('waiting')}calls.set(q.id,on)}}
function coach(){
 const p=S.P[meId];if(!p||S.ph!=='p')return null;
 const T=S.T[p.t],K=T.k,h=p.h,r=dishNow(),C=cooks(r),parts=steps(r).filter(k=>k.length===1),all=stations(),isPlate=i=>i&&i[0]===PLATE;
 const others=[],busy=new Set(),taken=new Set();for(const q of peers())if(!q.me&&S.P[q.id]?.t===p.t){others.push(S.P[q.id].h);busy.add(q.p.w);const c=claimOf(q);if(c>=0){const k=crate(at(c%MW,Math.floor(c/MW)));if(k)others.push(k);else if(!'RG'.includes(at(c%MW,Math.floor(c/MW))))taken.add(c)}}
 const near=f=>{let b=null,d=1e9;for(const o of all)if(!(taken.has(o.st)&&!h)&&!(T.f&&T.f[0]===o.st)&&f(o,K[o.st])){const e=Math.abs(o.x*16+8-me.x)+Math.abs(o.y*16+8-me.y);if(e<d){d=e;b=o}}return b};
 const go=(o,key,txt)=>o&&{st:o.st,key,txt},shelf=(o,s)=>(o.ty==='#'||isBd(o.ty))&&s,down=t=>go(near((o,s)=>o.ty==='#'&&!s)||near((o,s)=>o.ty==='B'&&!s),'E',t)||go(near(o=>o.ty==='X'),'E','No room left. Throw it in the trash');
 const holds=(o,s,c)=>s&&o.ty===c.ty&&s.i===c.c,takes=(o,s,c,x)=>o.ty===c.ty&&(!s||!TH.cook[o.ty][s.i])&&sub(add(s?s.i:'',x),c.c),pot=c=>STN1[c.ty],half=(o,s)=>isBd(o.ty)&&s&&C.some(c=>c.ty===o.ty&&sub(s.i,c.c));
 const whole=i=>isPlate(i)&&TH.menu.find(q=>q.k===i.slice(1)),used=x=>r.k.includes(x)||C.some(c=>c.c.includes(x)),verb=x=>VERB[TH.ing[x]?.cut||'chop'][0];
 if(h===BURNT)return go(near(o=>o.ty==='X'),'E','Throw the burnt food in the trash');
 if(h===DRINK)return thirst(T)>0?go(near(o=>o.ty==='V'),'E','Give the drink to the server'):down('No table wants a drink now. Put it on a counter');
 const table=k=>go(near((o,s)=>o.ty==='P'&&s&&sub(add(s.i.slice(1),k),r.k)),'E','Put the '+(k.length>1?'plate':plain(k))+' on the plating table')||go(near((o,s)=>o.ty==='P'&&!s),'E','Put the '+(k.length>1?'plate':plain(k))+' on the plating table');
 if(isPlate(h)){
  if(whole(h)&&!orderFor(T,h))return down('No table is asking for this now. Keep it on a counter');
  if(whole(h))return go(near(o=>o.ty==='V'),'E','Give it to the server'+(tableFor(T,h)?' for table '+tableFor(T,h):''));
  return(sub(h.slice(1),r.k)&&table(h.slice(1)))||down('Put the plate on a counter for later')}
 const into=x=>{for(const c of C)if(sub(x,c.c)){const o=near((o,s)=>s&&takes(o,s,c,x))||!C.some(q=>q.ty===c.ty&&c.c.includes(q.d)&&!x.includes(q.d))&&near((o,s)=>!s&&takes(o,s,c,x));if(o)return[o,c]}};
 if(h){
  const low=h.toLowerCase(),q=into(h);if(q)return go(q[0],'E','Put the '+list([...h].map(plain))+(onIn(q[1].ty)+pot(q[1])));
  if(h.length>1)return down('Put it on a counter for later');
  if(!used(h)&&h!==low){if(used(low))return go(near((o,s)=>o.ty===pT(h)&&!s),'E','Put the '+nameOf(h)+onIn(pT(h))+STN1[pT(h)])||down('Put the '+nameOf(h)+' down until the '+STN1[pT(h)]+' is free');
   return go(near(o=>fromAt(o.ty,h)),'E',r.n+' doesn’t use '+nameOf(h)+'. Put it back')}
  return(r.k.includes(h)&&table(h))||down('Put the '+plain(h)+' on a counter for later')}
 let o;
 if(o=near((o,s)=>(shelf(o,s)||o.ty==='P'&&s)&&!rBelt(o.st)&&whole(s.i)&&orderFor(T,s.i)))return go(o,'E','Pick up the finished '+whole(K[o.st].i).n);
 if(thirst(T)>0&&(o=near((o,s)=>shelf(o,s)&&s.i===DRINK)))return go(o,'E','Pick up the drink. A table wants it');
 if(o=near((o,s)=>s&&s.g>=2))return go(o,'E','Oh no, it burnt! Clear out the '+STN1[o.ty]);
 for(const c of C)if(o=near((o,s)=>holds(o,s,c)&&s.g>=1&&s.g<2))return go(o,'E','It’s ready! Take the '+plain(c.d));
 for(const c of C)if(o=near((o,s)=>holds(o,s,c)&&s.g<1&&!busy.has(o.st)))return go(o,'F',TH.out[c.d].say);
 if(o=near((o,s)=>s&&(lowUse(s.i)&&TH.ing[s.i]?.cut)&&o.ty===pT(s.i)&&!busy.has(o.st)&&!used(s.i)&&used(s.i.toLowerCase())))return go(o,'F',verb(K[o.st].i)+' the '+nameOf(K[o.st].i));
 if(o=near((o,s)=>shelf(o,s)&&isPlate(s.i)&&!whole(s.i)&&sub(s.i.slice(1),r.k)&&table(s.i.slice(1))))return go(o,'E','Pick up your unfinished '+r.n);
 if(o=near((o,s)=>shelf(o,s)&&single(s.i)&&r.k.includes(s.i)&&table(s.i)))return go(o,'E','Pick up the '+plain(K[o.st].i));
 if(o=near((o,s)=>(o.ty==='#'||isBd(o.ty))&&s&&single(s.i)&&!used(s.i)&&s.i!==s.i.toLowerCase()&&used(s.i.toLowerCase())&&o.ty!==pT(s.i)&&near((q,z)=>q.ty===pT(s.i)&&!z)))return go(o,'E','Pick up the '+plain(K[o.st].i));
 if(o=near((o,s)=>shelf(o,s)&&!half(o,s)&&!isPlate(s.i)&&s.i!==DRINK&&s.i!==BURNT&&into(s.i)))return go(o,'E','Pick up the '+list([...K[o.st].i].map(plain)));
 /* how many of a part there are already: on its own, on this dish's plate, in a pot or pan, or cooked into something */
 const loose=[...Object.keys(K).filter(st=>!isHot(at(st%MW,Math.floor(st/MW)))&&!half({ty:at(st%MW,Math.floor(st/MW))},K[st])).map(st=>K[st].i),...others].filter(Boolean);
 const long=(a,b)=>b.length-a.length,plates=loose.filter(i=>isPlate(i)&&sub(i.slice(1),r.k)).sort(long),part=c=>all.filter(o=>o.ty===c.ty&&K[o.st]&&!TH.cook[o.ty][K[o.st].i]&&sub(K[o.st].i,c.c)).map(o=>K[o.st].i).sort(long);
 const direct=(x,n)=>loose.filter(i=>i===x).length+plates.slice(0,n).filter(i=>i.includes(x)).length+C.reduce((m,c)=>m+part(c).slice(0,n).filter(i=>i.includes(x)).length,0)+all.filter(o=>{const s=K[o.st];return s&&ALLST.includes(o.ty)&&TH.cook[o.ty][s.i]===x}).length;
 const have=(x,n=1)=>direct(x,n)+(x!==x.toUpperCase()?direct(x.toUpperCase(),n):0)+C.filter(c=>c.c.includes(x)).reduce((m,c)=>m+have(c.d,n),0);
 for(const c of C)if(o=near((o,s)=>o.ty===c.ty&&s&&!TH.cook[o.ty][s.i]&&near((q,z)=>q!==o&&q.ty===c.ty&&z&&!TH.cook[q.ty][z.i]&&sub(add(z.i,s.i),c.c))))return go(o,'E','Take this out and put it with the rest');
 if(o=near((o,s)=>(o.ty==='P'||shelf(o,s))&&s&&isPlate(s.i)&&!whole(s.i)&&near((q,z)=>q!==o&&q.ty==='P'&&z&&sub(add(z.i.slice(1),s.i.slice(1)),r.k))))return go(o,'E','Put your two plates together');
 /* something from another dish may be in the way */
 for(const c of C)if(have(c.d)<1&&!near((o,s)=>o.ty===c.ty&&(!s||!TH.cook[o.ty][s.i]&&sub(s.i,c.c)))){o=near((o,s)=>o.ty===c.ty&&s&&!busy.has(o.st)&&!(lowUse(s.i)&&TH.ing[s.i]?.cut)&&!C.some(k=>k.ty===o.ty&&sub(s.i,k.c)));if(o){const s=K[o.st];return TH.cook[o.ty][s.i]&&s.g<1?go(o,'F','Finish this first: '+TH.out[TH.cook[o.ty][s.i]].say.toLowerCase()):go(o,'E','Clear a '+pot(c)+' for your dish')}}
 if(r.k.length>1&&!near((o,s)=>o.ty==='P'&&(!s||sub(s.i.slice(1),r.k)))&&(o=near((o,s)=>o.ty==='P'&&s)))return go(o,'E','Move this plate to make room');
 const parts1=[...r.k].filter(digit).concat([...r.k].filter(x=>!digit(x)));
 const need=(x,n)=>{if(have(x,n)>=n)return null;if(digit(x)){for(const y of[...C.find(c=>c.d===x).c].reverse()){const g=need(y,n);if(g)return g}return null}const u=x.toUpperCase();if(S.gm===3){if(wild(u))return go(near(o=>crate(o.ty)===u),'F',gVerb(u));if(!(S.T[p.t].pn[slots().indexOf(u)]>0)){short1??={st:-1,key:'',txt:'Out of '+nameOf(u)+'. '+deliveryTxt(S.T[p.t])};return null}const f=go(near(o=>o.ty===homeOf(u)),'E','Get '+nameOf(u)+' from the '+HOMES[homeOf(u)][1]);if(f)f.ing=u;return f}return go(near(o=>crate(o.ty)===u),'E','Take '+nameOf(u))};let short1=null;
 const most=NRM()&&mates(p.t).length?Math.max(1,T.o.filter(o=>TH.menu[o.r]===r).length):2;for(let n=1;n<=most;n++)for(const x of parts1){const g=need(x,n);if(g)return g}
 return short1||{st:-1,key:'',txt:'All covered! Help a teammate or make a drink'}}
