/* ───────── the Stations mode: 0 prep, 1 cook, 2 serve. Any chef can do any job, but the guide gives each one the work of their own station,
   plus any station nobody is standing at. Food goes from station to station over the Pass counters ───────── */
const POSTS=[['Prep','Chop and shape'],['Cook','Pots and pans'],['Serve','Plates and drinks']];
const POSTS2=[['Prep','Chop, shape and make drinks'],['Cook and serve','Pots, pans, plates']],PO=()=>FST()?S.md<3?FPOST2:FPOST3:TWO()?POSTS2:POSTS;
let role=0,jobN=-1,aim=null; /* aim: why this chef picked up what they hold */
const staffed=()=>{const p=S.P[meId],a=[[],[],[]];if(p)for(const q of peers())if(!q.me&&S.P[q.id]?.t===p.t)a[SPLIT()?sideOf(num(q.p.x,0,999)):int(q.p.dp,0,2)].push(nick(q.p.n));return a};
/* ───────── lending a hand at a teammate's station ─────────
   Nobody is locked to their station. aim.hs says whose station a chef is helping, and it stays until the food in their hands is done with.
   Someone who calls for help (H) comes first. Otherwise a chef does their own station's jobs, and helps where jobs are waiting when there is nothing left to do.
   A helper never gets the job a teammate is already walking to. */
let LOAD=[0,0,0],loadT=0,loadKey='';
const seatName=i=>S.gm===3?[' on the farm',S.md>2?' with the cooking':' in the kitchen',' with the serving'][i]:' at '+PO()[i][0];
const helpSeat=()=>STN()&&aim?.hs>=0&&aim.hs!==role?aim.hs:-1;
const atSeat=i=>mates(S.P[meId].t).filter(q=>int(q.p.dp,0,2)===i);
/* how many jobs are waiting at each station, as if this chef's hands were empty */
function countLoads(now){if(now-loadT<400)return;loadT=now;const p=S.P[meId];if(!p||S.ph!=='p'){LOAD=[0,0,0];return}const keep=[p.h,aim,pick];p.h='';try{crew()}finally{[p.h,aim,pick]=keep}}
function helpPlan(lists,seat,men,drink,cup,who,pickJob){
 const team=peers().filter(q=>!q.me&&S.P[q.id]?.t===S.P[meId].t),dp=q=>int(q.p.dp,0,2),going=f=>new Set(team.filter(q=>f(q)&&!S.P[q.id].h).map(q=>int(q.p.nx,-1,MW*MH-1)).filter(n=>n>=0&&!'RG'.includes(at(n%MW,Math.floor(n/MW))))),mineToo=s=>SEAT(s)===seat||!men[SEAT(s)].length,ORD=FST()?[2,1,0,3]:[2,1,0],dr=DUO()?0:2;
 if(!asBot){const L=[0,0,0];for(const J of lists)J.forEach((a,s)=>{if(s<3||FST())L[SEAT(s)]+=new Set(a.map(j=>j.st)).size});if(drink)L[SEAT(dr)]++;LOAD=L}
 if(!asBot&&S.gm===3&&pinBy==='key'&&pinned()&&lists[0]){const no=new Set(team.filter(q=>!S.P[q.id].h).flatMap(q=>[int(q.p.w,-1,999),int(q.p.nx,-1,999)]).filter(n=>n>=0&&!'RG'.includes(at(n%MW,Math.floor(n/MW)))));for(const s of ORD){const j=lists[0][s].find(j=>!no.has(j.st));if(j){const o=pickJob(j);aim.hs=SEAT(s);return{...o,hs:SEAT(s)}}}}
 const find=(ok,no)=>{for(const J of lists)for(const s of ORD)if(ok(s)){const j=J[s].find(j=>!no.has(j.st));if(j)return[j,s]}},lend=([j,s])=>{const o=pickJob(j);aim.hs=SEAT(s);return{...o,hs:SEAT(s),txt:'Help '+who(s)+': '+j.txt[0].toLowerCase()+j.txt.slice(1)}},all1=going(()=>true),drinkJob=no=>drink&&!no.has(drink.st)?drink:null;
 for(const q of team)if(q.p.hp&&dp(q)!==seat){const f=find(s=>SEAT(s)===dp(q),all1);if(f)return lend(f);if(SEAT(dr)===dp(q)&&drinkJob(all1)){aim={hs:dp(q)};return{...drink,hs:dp(q),txt:'Help '+who(dr)+': '+drink.txt[0].toLowerCase()+drink.txt.slice(1)}}}
 const same=going(q=>dp(q)===seat&&q.id<meId),a=find(mineToo,same);if(a)return pickJob(a[0]);if(mineToo(dr)&&drinkJob(same)){aim=null;return drink}
 const b=find(s=>!mineToo(s),all1);if(b)return lend(b);if(drinkJob(all1)){aim={hs:SEAT(dr)};return{...drink,hs:SEAT(dr),txt:'Help '+who(dr)+': '+drink.txt[0].toLowerCase()+drink.txt.slice(1)}}
 return null}
/* on Medium the NPCs are helpers: slower than you, so the team needs you. A team of only NPCs is a little quicker */
const NSLOW=(t,a,b)=>S.gm===3&&S.df&&!S.tut?humans(t).length?a:b:1;
const leadSet=()=>{const L=new Set();if(!asBot||S.gm!==3||S.df!==1||S.tut)return L;const t=S.P[meId]?.t;for(const q of peers())if(!isNpc(q.id)&&S.P[q.id]?.t===t){const n=int(q.p.tb,-1,9999);if(n>=0)L.add(n)}return L};
function crew(){
 const p=S.P[meId];if(!p||S.ph!=='p')return null;const LEAD=leadSet();
 const T=S.T[p.t],K=T.k,h=p.h,all=stations(),isPlate=i=>i&&i[0]===PLATE,men=staffed(),split=SPLIT(),seat=split?sideOf(me.x):role,cover=s=>SEAT(s)===seat||STN()&&!!h&&aim?.hs===SEAT(s)||!(split&&h)&&!men[SEAT(s)].length;
 const others=[],busy=new Set(),taken=new Set();for(const q of peers())if(!q.me&&S.P[q.id]?.t===p.t){others.push(S.P[q.id].h);busy.add(q.p.w);if(split){const c=claimOf(q);if(c>=0){const k=crate(at(c%MW,Math.floor(c/MW)));if(k)others.push(k);else if(!'RG'.includes(at(c%MW,Math.floor(c/MW))))taken.add(c)}}}
 const near=f=>{let b=null,d=1e9;for(const o of all)if(!(h?split&&!(o.sd>>seat&1):taken.has(o.st))&&!(T.f&&T.f[0]===o.st)&&f(o,K[o.st])){const e=Math.abs(o.x*16+8-me.x)+Math.abs(o.y*16+8-me.y);if(e<d){d=e;b=o}}return b};
 const top=o=>o.ty==='#'||o.ty==='=',shelf=(o,s)=>(top(o)||isBd(o.ty))&&s,whole=i=>isPlate(i)&&TH.menu.find(q=>q.k===i.slice(1)),own=split&&!asBot?T.o.filter(o=>o.r===pick):[],orders=pinFirst(own.length?own.sort((a,b)=>a.t-b.t):split?[...T.o].sort((a,b)=>(b.r===pick)-(a.r===pick)||a.t-b.t):T.o),dishes=[...(h&&!asBot&&S.gm===3&&pinBy==='key'&&pinned()?[TH.menu[pinned().r]]:[]),...(h&&aim&&aim.r&&TH.menu.includes(aim.r)?[aim.r]:[]),...orders.map(o=>TH.menu[o.r]),...TH.menu];
 const say=(o,key,txt,r,n)=>o&&{st:o.st,key,txt,r,n};
 /* where a part goes next, for one dish: 0 it still needs a board, 1 a pot or pan, 2 the plating table */
 const next=(x,r)=>{const C=cooks(r),used=r.k.includes(x)||C.some(c=>c.c.includes(x));if(x.length===1&&!used)return x!==x.toLowerCase()&&(r.k.includes(x.toLowerCase())||C.some(c=>c.c.includes(x.toLowerCase())))?0:-1;const w=C.find(c=>sub(x,c.c));return w?isBd(w.ty)?0:1:x.length===1&&r.k.includes(x)?2:-1};
 const into=(x,r)=>{for(const c of cooks(r))if(sub(x,c.c)){const ok=(o,s)=>o.ty===c.ty&&(!s||!TH.cook[o.ty][s.i])&&sub(add(s?s.i:'',x),c.c),o=near((o,s)=>s&&ok(o,s))||near((o,s)=>!s&&ok(o,s));if(o)return[o,c]}};
 const table=(k,r)=>near((o,s)=>o.ty==='P'&&s&&sub(add(s.i.slice(1),k),r.k))||near((o,s)=>o.ty==='P'&&!s);
 const put=(txt,r,n)=>say(near((o,s)=>o.ty==='='&&!s),'E',txt,r,n)||split&&say(near((o,s)=>o.ty==='#'&&!s&&o.sd===3),'E',txt,r,n)||say(near((o,s)=>o.ty==='#'&&!s)||near((o,s)=>o.ty==='B'&&!s),'E',split&&/^Pass/.test(txt)&&!all.some(q=>q.sd===3&&top(q)&&!K[q.st])?'The pass is full. Put this down here':txt,r,n)||say(near(o=>o.ty==='X'),'E','No room left. Throw it in the trash',r,n);
 const who=s=>men[SEAT(s)].length?men[SEAT(s)].join(' and '):split?SEAT(s)?'the cooking side':'the prep side':FST()?['the farm',S.md>2?'the cook':'the kitchen','the server'][SEAT(s)]:PO()[SEAT(s)][0].toLowerCase();
 if(h===BURNT)return say(near(o=>o.ty==='X'),'E','Throw the burnt food in the trash');
 if(h===DRINK)return thirst(T)>0?say(near(o=>o.ty==='V'),'E','Give the drink to the server')||put('Pass the drink to '+who(2)):put('No table wants a drink now. Put it on a counter');
 if(h){
  const what=isPlate(h)?'plate':list([...h].map(plain)),idx=(f)=>{const i=dishes.findIndex(f);return i<0?null:[dishes[i],orders.find(o=>TH.menu[o.r]===dishes[i])?.n]};
  if(whole(h)){const o=orderFor(T,h);if(!o)return put('No table is asking for this now. Keep it on a counter');return cover(2)?say(near(o=>o.ty==='V'),'E','Give it to the server'+(tableFor(T,h)?' for table '+tableFor(T,h):''),whole(h),o.n):put('Pass the finished dish to '+who(2),whole(h),o.n)}
  if(isPlate(h)){const m=idx(r=>sub(h.slice(1),r.k)),o=m&&!aim?.move&&cover(2)&&table(h.slice(1),m[0]);return o?say(o,'E','Put the plate on the plating table',...m):put('Put the plate on the pass',...(m||[]))}
  const first=aim?.r&&TH.menu.includes(aim.r)?next(h,aim.r):-1;
  for(const s of[...(first>=0?[first]:[]),2,1,0]){const m=idx(r=>next(h,r)===s);if(!m)continue;const[r,n]=m;
   if(!cover(s))return put('Pass the '+what+' to '+who(s),r,n);
   if(s===2){const o=table(h,r);if(o)return say(o,'E','Put the '+what+' on the plating table',r,n)}
   if(s===1){const q=into(h,r);if(q)return say(q[0],'E','Put the '+what+onIn(q[1].ty)+STN1[q[1].ty],r,n)}
   if(s===0){const q=into(h,r);if(q&&isBd(q[1].ty))return say(q[0],'E','Put the '+what+onIn(q[1].ty)+STN1[q[1].ty],r,n)}
   if(s===0){const o=h.length===1&&near((o,s)=>o.ty===pT(h)&&!s);if(o)return say(o,'E','Put the '+nameOf(h)+onIn(pT(h))+STN1[pT(h)],r,n)}}
  return put('Put the '+what+' on the pass for later')}
 /* empty hands: every useful job, by station, for each order in turn */
 const count=new Map(),lists=[],ORD=FST()?[2,1,0,3]:[2,1,0];let short2='';
 for(const o of orders){
  const r=TH.menu[o.r],n=(count.get(o.r)||0)+1,C=cooks(r),J=[[],[],[],[]],job=(s,...a)=>{if(asBot&&a[1]==='F'&&s<2&&LEAD.has(o.n)&&o.t>o.m*.3)return;const j=say(...a,r,o.n);if(!j)return;/* food that the other half cannot reach is brought over by this half */if(split&&a[0]&&a[1]==='E'&&!(a[0].sd>>SEAT(s)&1)){if(!all.some(q=>q.sd===3&&top(q)&&!K[q.st]))return;s=a[0].sd&1?0:1;if(/^Pick up/.test(j.txt))j.txt=j.txt.replace('Pick up','Bring over')}J[s].push(j)};count.set(o.r,n);
  const holds=(q,s,c)=>s&&q.ty===c.ty&&s.i===c.c,at1=c=>isBd(c?.ty)?0:1,half=(q,s)=>isBd(q.ty)&&s&&C.some(c=>c.ty===q.ty&&sub(s.i,c.c)),wants=x=>r.k.includes(x)||C.some(c=>c.c.includes(x)),verb=x=>VERB[TH.ing[x]?.cut||'chop'][0];
  job(2,near((q,s)=>(shelf(q,s)||q.ty==='P'&&s)&&s.i===PLATE+r.k),'E','Pick up the finished '+r.n);
  job(2,near((q,s)=>shelf(q,s)&&isPlate(s.i)&&!whole(s.i)&&sub(s.i.slice(1),r.k)&&table(s.i.slice(1),r)),'E','Pick up the unfinished '+r.n);
  job(2,near((q,s)=>(q.ty==='P'||shelf(q,s))&&s&&isPlate(s.i)&&!whole(s.i)&&near((u,z)=>u!==q&&u.ty==='P'&&z&&sub(add(z.i.slice(1),s.i.slice(1)),r.k))),'E','Put the two plates together');
  /* plate a part if this dish still needs it */
  const loose=[...Object.keys(K).filter(st=>!isHot(at(st%MW,Math.floor(st/MW)))&&!half({ty:at(st%MW,Math.floor(st/MW))},K[st])).map(st=>K[st].i),...others].filter(Boolean),long=(a,b)=>b.length-a.length,plates=loose.filter(i=>isPlate(i)&&sub(i.slice(1),r.k)).sort(long);
  const best=plates.slice(0,n),done=best.filter(i=>i.slice(1)===r.k).length;
  let q=near((q,s)=>shelf(q,s)&&single(s.i)&&r.k.includes(s.i)&&best.filter(i=>i.includes(s.i)).length<n&&table(s.i,r));job(2,q,'E',q&&'Pick up the '+plain(K[q.st].i));
  if(done<n&&r.k.length>1&&!near((q,s)=>q.ty==='P'&&(!s||sub(s.i.slice(1),r.k))))job(2,near((q,s)=>q.ty==='P'&&s&&!orders.some(o=>o.n<=orders[0].n&&sub(s.i.slice(1),TH.menu[o.r].k)))||near((q,s)=>q.ty==='P'&&s),'E','Move this plate to make room');
  q=near((q,s)=>s&&s.g>=2);job(1,q,'E',q&&'Oh no, it burnt! Clear out the '+STN1[q.ty]);
  for(const c of C)job(1,near((q,s)=>holds(q,s,c)&&s.g>=1&&s.g<2),'E','It’s ready! Take the '+plain(c.d));
  for(const c of C)job(at1(c),near((q,s)=>holds(q,s,c)&&s.g<1&&!busy.has(q.st)),'F',TH.out[c.d].say);
  for(const c of C)job(at1(c),near((q,s)=>q.ty===c.ty&&s&&!TH.cook[q.ty][s.i]&&near((u,z)=>u!==q&&u.ty===c.ty&&z&&!TH.cook[u.ty][z.i]&&sub(add(z.i,s.i),c.c))),'E','Take this out and put it with the rest');
  const part=c=>all.filter(q=>q.ty===c.ty&&K[q.st]&&!TH.cook[q.ty][K[q.st].i]&&sub(K[q.st].i,c.c)).map(q=>K[q.st].i).sort(long);
  const direct=x=>loose.filter(i=>i===x).length+best.filter(i=>i.includes(x)).length+C.reduce((m,c)=>m+part(c).slice(0,n).filter(i=>i.includes(x)).length,0)+all.filter(q=>{const s=K[q.st];return s&&ALLST.includes(q.ty)&&TH.cook[q.ty][s.i]===x}).length;
  const have=x=>direct(x)+(x!==x.toUpperCase()?direct(x.toUpperCase()):0)+C.filter(c=>c.c.includes(x)).reduce((m,c)=>m+have(c.d),0);
  /* how many are already prepared, leaving out the raw ones */
  const ready=x=>direct(x)+C.filter(c=>c.c.includes(x)).reduce((m,c)=>m+have(c.d),0);
  /* cook a part only while this dish still needs what it makes */
  q=near((q,s)=>shelf(q,s)&&!half(q,s)&&!isPlate(s.i)&&s.i!==DRINK&&s.i!==BURNT&&C.some(c=>sub(s.i,c.c)&&have(c.d)<n)&&into(s.i,r));job(q?at1(C.find(c=>sub(K[q.st].i,c.c))):1,q,'E',q&&'Pick up the '+list([...K[q.st].i].map(plain)));
  for(const c of C)if(have(c.d)<n&&!near((q,s)=>q.ty===c.ty&&(!s||!TH.cook[q.ty][s.i]&&sub(s.i,c.c)))){q=near((q,s)=>q.ty===c.ty&&s&&!busy.has(q.st)&&!(lowUse(s.i)&&TH.ing[s.i]?.cut)&&!C.some(k=>k.ty===q.ty&&sub(s.i,k.c))&&(!TH.cook[q.ty][s.i]||s.g<1));if(q){const s=K[q.st];TH.cook[q.ty][s.i]?job(at1(c),q,'F','Finish this first: '+TH.out[TH.cook[q.ty][s.i]].say.toLowerCase()):job(at1(c),q,'E','Clear this for the next dish')}}
  q=near((q,s)=>s&&(lowUse(s.i)&&TH.ing[s.i]?.cut)&&q.ty===pT(s.i)&&!busy.has(q.st)&&!wants(s.i)&&wants(s.i.toLowerCase()));job(0,q,'F',q&&verb(K[q.st].i)+' the '+nameOf(K[q.st].i));
  q=near((q,s)=>s&&(top(q)||isBd(q.ty)&&!half(q,s)&&single(s.i)&&q.ty!==pT(s.i))&&next(s.i,r)===0&&ready(s.i.toLowerCase())<n&&near((u,z)=>u.ty===pT(s.i)&&!z));job(0,q,'E',q&&'Pick up the '+plain(K[q.st].i));
  const need=x=>{if(have(x)>=n)return null;if(digit(x)){for(const y of[...C.find(c=>c.d===x).c].reverse()){const g=need(y);if(g)return g}return null}return x.toUpperCase()};
  if(FST()){const all1=x=>{if(have(x)>=n)return[];if(digit(x))return[...C.find(c=>c.d===x).c].flatMap(all1);return[x.toUpperCase()]},L1=[...new Set([...r.k].flatMap(all1))],w1=L1.filter(wild),d1=L1.filter(k=>!wild(k)),h1=d1.find(k=>T.pn[slots().indexOf(k)]>0);for(const k of w1)job(3,near(q=>crate(q.ty)===k),'F',gVerb(k));if(h1){const full=TH.ing[h1].cut&&!wants(h1)&&!near((q,s)=>q.ty===pT(h1)&&!s)&&near((q,s)=>q.ty===pT(h1)&&s&&!(lowUse(s.i)&&TH.ing[s.i]?.cut)&&!half(q,s));if(full)job(0,full,'E','Clear a board: move the '+(isPlate(K[full.st].i)?'plate':plain(K[full.st].i)));else{job(0,near(q=>q.ty===homeOf(h1)),'E','Get '+nameOf(h1)+' from the '+HOMES[homeOf(h1)][1]);const e=J[0][J[0].length-1];if(e&&/^Get /.test(e.txt))e.ing=h1}}else if(d1.length&&!short2)short2='Out of '+nameOf(d1[0])+'. '+deliveryTxt(T);lists.push(J);continue}
  let u=null;for(const x of[...r.k].filter(digit).concat([...r.k].filter(x=>!digit(x))))if(u=need(x))break;
  if(u){const full=TH.ing[u].cut&&!wants(u)&&!near((q,s)=>q.ty==='B'&&!s)&&near((q,s)=>q.ty==='B'&&!(lowUse(s.i)&&TH.ing[s.i]?.cut)&&!half(q,s));if(full)job(0,full,'E','Clear a board: pass the '+(isPlate(K[full.st].i)?'plate':plain(K[full.st].i)));else job(0,near(q=>crate(q.ty)===u),'E','Take '+nameOf(u))}
  lists.push(J)}
 /* which half to stand in for a job, when the station can be reached from both */
 const sd=(st,s)=>{if(!split)return;const o=all.find(o=>o.st===st);return o&&!(o.sd>>SEAT(s)&1)?1-SEAT(s):SEAT(s)};
 const pickJob=j=>{aim={r:j.r,move:/^Move|^Clear/.test(j.txt)};return j};
 const thirsty=thirst(T),made=[...all.map(o=>K[o.st]?.i),...others].filter(i=>i===DRINK).length,cup=near((o,s)=>shelf(o,s)&&s.i===DRINK),drink=thirsty&&cup?say(cup,'E','Pick up the drink. A table wants it'):thirsty>made?say(near(o=>o.ty==='D'),'F','Make '+nameOf(DRINK)):null;
 if(STN()){const g=helpPlan(lists,seat,men,drink,cup,who,pickJob);if(g)return g;return{st:-1,key:'',txt:short2||(lists.some(J=>J.some(a=>a.length))?'Your team has it covered. Get ready for the next order':'All caught up! Get ready for the next order')}}
 for(const J of lists)for(const s of ORD)if(cover(s)&&J[s].length)return{...pickJob(J[s][0]),side:sd(J[s][0].st,s)};
 if(drink&&cover(DUO()||split&&!cup?0:2))return{...drink,side:sd(drink.st,cup?2:0)};
 if(split&&!asBot){if(drink&&!cup)return{...drink,side:seat,txt:drink.txt+' while you wait'};for(const J of lists)for(const s of ORD)if(J[s].length){const w=waitingFor(J[s][0],who(s));if(w)return w;return{...pickJob(J[s][0]),side:sd(J[s][0].st,s)}}}
 for(const J of lists)for(const s of ORD)if(J[s].length)return{...pickJob(J[s][0]),side:sd(J[s][0].st,s),hs:SEAT(s),txt:'Help '+who(s)+': '+J[s][0].txt[0].toLowerCase()+J[s][0].txt.slice(1)};
 return drink||{st:-1,key:'',txt:short2||'All caught up! Get ready for the next order'}}
