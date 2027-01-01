const $=i=>document.getElementById(i),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),num=(v,a,b,d=a)=>typeof v==='number'&&isFinite(v)?clamp(v,a,b):d;

/* ───────── rules ───────── */
const MW=17,MH=9,TS=16;
let TH=THEMES[0]; /* the cuisine being played or drawn right now */
for(const t of THEMES){t.keys=Object.keys(t.ing);const so=k=>[...k].sort().join('');for(const m of t.menu)m.k=so(m.k);for(const q of['O','N','B'])t.cook[q]=Object.fromEntries(Object.entries(t.cook[q]).map(([k,v])=>[so(k),v]));
 const old={...t.cook},neu=Object.fromEntries([...'ONBSWYHKJMC'].map(q=>[q,{}]));for(const q of['O','N','B'])for(const[k,v]of Object.entries(old[q]))neu[STATION[t.out[v].n]||q][k]=v;for(const q of'SWYHKJMCIT')old[q]={};neu.I={};neu.T={};Object.defineProperty(t,'cook',{get:()=>NEWK()?neu:old})}
let bots=[]; /* the NPC chefs in this match */
let GM=0; /* the game mode being played or drawn right now */
/* ===== The stations of the Normal mode =====
   HOTS cook on their own until somebody takes the food out, BDS work like a board: put food down, do the job, pick it up.
   The archived modes keep the pot, the pan and the board: NEWK is only true in the Normal (farm) mode */
const HOTS='ONSYHKJC',BDS='BWMIT',ALLST=HOTS+BDS,isHot=t=>!!t&&HOTS.includes(t),isBd=t=>!!t&&BDS.includes(t),NEWK=()=>GM===3&&!(S&&(S.tut||S.gm===5));
/* where a raw food is prepared */
const prepSt=(f,n)=>!NEWK()?'B':f==='shave'?'I':/mochi/.test(n||'')?'T':f==='chop'||!f?'B':'M',pT=k=>{const f=TH.ing[k?.toUpperCase?.()];return prepSt(f?.cut,f?.n)};
const outOf=i=>{for(const q of ALLST){const d=TH.cook[q]?.[i];if(d)return d}};
const STN1={O:'cooking pot',N:'frying pan',B:'chopping board',S:'steamer',W:'wrapping table',Y:'fryer',H:'charcoal grill',K:'mold pan',J:'griddle',M:'mixing bowl',C:'chiller',I:'ice shaver',T:'mochi tub'},onIn=t=>'BWJH'.includes(t)?' on the ':' in the ';
/* the kitchen half of the farm map, built from what this round's three dishes need.
   Always 3 boards and 2 pans. Alone: one of each other station. With friends: two of each, three pots when all three dishes use them, and one of each machine */
function kitchenRows(md){
 const use={},two=md>1;for(const r of TH.menu){const u=new Set(cooks(r).map(c=>c.ty));const low=x=>{if(/[a-z]/.test(x))u.add(pT(x))};for(const c of cooks(r))[...c.c].forEach(low);[...r.k].forEach(low);for(const t of u)use[t]=(use[t]||0)+1}
 const M=['#RRGG....#','#........#','#........#','D........#','#..BBB...#','#..PPP...#','V.........','V.........','#VV##X####'].map(r=>[...r]),free=(x,y)=>M[y][x]==='#'||y===0&&M[y][x]==='.',put=(t,L)=>{const f=L.filter(([x,y])=>free(x,y));if(!f.length)return false;M[f[0][1]][f[0][0]]=t;return true};
 const top=[[5,0],[6,0],[7,0],[8,0]],right=(two?[1,2]:[1,2,3,4]).map(y=>[9,y]),leftA=[[0,1],[0,2]],leftB=[[0,4],[0,5]],low=[[7,8],[8,8],[6,8],[4,8],[3,8]];
 for(const t of['I','T'])if(use[t])put(t,[...leftA,...right,...low]);
 if(use.W)for(let i=0;i<(two?2:1);i++)put('W',[...leftB,...low]);
 if(use.M)for(let i=0;i<(two?2:1);i++)put('M',[...low]);
 if(use.C)put('C',[...leftA,...leftB,...right,...low]);
 const G1=[['N',2]];for(const t of'OSYHKJ')if(use[t])G1.push([t,!two?1:t==='O'&&use[t]===3?3:2]);
 /* pairs go on the stove wall first, and stay side by side */
 const rest=G1.slice(1).reduce((m,q)=>m+q[1],0),order=rest+2<=4||rest>4?G1:[...G1.slice(1),G1[0]];
 for(const[t,n]of order){const zones=[top,right,leftA,leftB,[[3,8],[4,8]],low],z=zones.find(L=>L.filter(([x,y])=>free(x,y)).length>=n);for(let i=0;i<n;i++)put(t,z||[...top,...right,...leftA,...leftB,...low])}
 for(const[x,y]of top)if(M[y][x]==='.')M[y][x]='#';
 if(two)for(const y of[3,4,5])if(M[y][9]==='#')M[y][9]='=';
 return M.map(r=>r.join(''))}
const digit=c=>c>='0'&&c<'?';
/* two stations are enough for one or two chefs. SEAT: which station does a kind of job (0 prep, 1 cook, 2 serve) */
const NRM=()=>!!S&&(S.gm===1||S.gm===4||S.gm===3&&S.md<2);
const DUO=()=>GM===2&&!!S&&S.md<3,SPLIT=()=>GM===1&&!!S&&S.md>1,TWO=()=>DUO()||SPLIT(),SEAT=c=>FST()?c===3?0:c===2&&S.md>2?2:1:TWO()&&c===2?1:c;
/* the split kitchen: which half somebody is in, 0 prep on the right, 1 cooking on the left. The wall is column 10 */
/* Voice chat mode, for split kitchens: nothing on screen says what teammates are doing, and everyone trades sides once in a stage */
const TALK=()=>!!S&&!!S.tk&&SPLIT(),blind=()=>false;
const WALL=10,sideOf=x=>x>WALL*16+8?0:1;
function splitAt(x,y){const m=SPLITS[TH.cu];if(S.mv)for(const[a,b,w,h,dx,dy]of m.move){const u=x-dx,v=y-dy;if(u>=a&&u<a+w&&v>=b&&v<b+h)return m.map[v][u];if(x>=a&&x<a+w&&y>=b&&y<b+h)return'.'}return m.map[y][x]}
/* Farm: the kitchen with its fridge (R) and pantry (G) on the left, and outside its door a farm on the right. ~ is water, ^ and " and ' are scenery, = is a Pass counter in the wall.
   The farm changes with the menu: a to g are its spots, [column, row, width, height] for each kind of food. Leave a way round everything, and a free column between the beds, the pen and the water */
const FARM_MAP=['#RRGGOONN#.......','#........#.......','#........=.......','D........=.......','D..BBB...=.......','#..PPP...=.......','V................','V................','#VV##X####....~~~'],
 /* the places depend on how many crops there are, and on whether there is a cow, so that nothing ever touches */
 farmSpots=(c,cow)=>({crop:[[11,3,2,1],[15,3,2,1],[11,6,2,1],[15,6,2,1],[12,7,1,1]],tree:[[12,0],[11,6],[15,6]],fish:[[14,8]],egg:[[14,0,3,2]],milk:[[15,6,2,1]]});
/* the stations of the Normal mode: none in 1v1, Farm and Kitchen in 2v2, and Farm, Cook and Serve in 3v3 */
const FST=()=>GM===3&&!!S&&S.md>1,STN=()=>!!S&&(S.gm===2||S.gm===3&&S.md>1),FPOST2=[['Farm','Fish, farm and collect eggs'],['Kitchen','Fridge, cooking and serving']],FPOST3=[['Farm','Fish, farm and collect eggs'],['Cook','Fridge, chop and cook'],['Serve','Plates, drinks and serving']];
const crates=()=>GM===3?TH.fresh??=slots().filter(wild):slots();
function farmMap(){const md9=S&&S.md>1?2:1;if(NEWK()){const k9='nmap'+md9;if(TH[k9])return TH[k9];const f=farmMap0();return TH[k9]=kitchenRows(md9).map((q,y)=>q+f[y].slice(10))}return farmMap0()}
function farmMap0(){if(TH.farmMap)return S&&S.md>1?TH.farmMap:TH.farmMap1;const m=FARM_MAP.map(r=>[...r]),n={},kinds=crates().map(k=>wild(k)[0]),FARMSPOT=farmSpots(kinds.filter(k=>k==='crop').length,kinds.includes('milk'));const tr=crates().filter(k=>wild(k)[0]==='tree'),side=tr.length>1?tr.find(k=>TH.ing[k].n==='banana')||tr.find(k=>TH.ing[k].n==='coconut milk'):0;TH.side=!!side;crates().forEach((k,i)=>{const w=wild(k)[0],[x,y,a=1,b=1]=k===side?[11,0]:FARMSPOT[w][n[w]=n[w]||0];if(k!==side)n[w]++;for(let q=0;q<b;q++)for(let r=0;r<a;r++)m[y+q][x+r]=String.fromCharCode(97+i)});
 TH.bare=[];if(!n.tree)m[0][12]='^';/* whatever is still empty gets something that belongs there */TH.fill={};let fi=(TH.no||0)%4;for(const[x,y]of[[15,3],[11,6],[15,6],[11,3]])if(m[y][x]==='.'){m[y][x]=m[y][x+1]='"';TH.fill[x+','+y]=FILLS[TH.kit][fi++%4]}else if(m[y][x+1]==='.')m[y][x+1]='"';if(!n.egg)for(const y of[0,1])for(const x of[14,15,16])m[y][x]="'";if(!side)m[0][11]='"';m[8][12]=m[0][10]=m[8][10]=m[8][11]='"';
 TH.farmMap=m.map(r=>r.join(''));TH.farmMap1=TH.farmMap.map(r=>r.replace(/=/g,'#'));return S&&S.md>1?TH.farmMap:TH.farmMap1}
/* how far one spot reaches: [first tile, width, height] */
function spotBox(st){let x=st%MW,y=Math.floor(st/MW),w=1,h=1;const m=farmMap(),c=m[y][x];if(c==='#'||c==='.'||c==='=')return[st,1,1];while(m[y][x-1]===c)x--;while(m[y-1]?.[x]===c&&!'V'.includes(c))y--;while(m[y][x+w]===c)w++;while(m[y+h]?.[x]===c)h++;return[y*MW+x,w,h]}
/* walking on the farm. The four places are a little narrower than their beds, so a chef brushes past the leaves and never snags, so there is a path on the left, in the middle and on the right */
const PLOT=[[183,205],[240,262]],farmSolid=(x,y)=>{if(x>276.9)return true;const c=Math.min(MW-1,Math.floor(x/16)),r=Math.floor(y/16);if((y>52&&y<65||y>92&&y<105)&&PLOT.some(([a,b])=>x>a&&x<b))return true;return r===3||r===6?c<10&&at(c,r)!=='.':at(c,r)!=='.'};
const at=(x,y)=>{if(x<0||y<0||x>=MW||y>=MH)return'#';const c=SPLIT()?splitAt(x,y):(GM===2?DUO()?DUO_MAP:STATION_MAP:GM===3?farmMap():GM===4?rMap():TH.map)[y][x];return(c>='a'&&c<='k'?crates()[c.charCodeAt(0)-97]:NEWK()||!ALLST.includes(c)||tools().includes(c))?c:'#'};
/* a stage shows only the cooking pots, frying pans and boards its three dishes need */
const tools=()=>NEWK()?ALLST:TH.tools??=(Object.keys(TH.cook.O).length?'O':'')+(Object.keys(TH.cook.N).length?'N':'')+(Object.keys(TH.cook.B).length||TH.menu.some(r=>steps(r).some(q=>/^[a-z]$/.test(q)))?'B':'');
const slots=()=>TH.slots??=[...new Set(TH.menu.flatMap(steps).filter(k=>k.length===1).map(k=>k.toUpperCase()))]; /* what is in this stage's crates, easy dish first */
const crate=ch=>ch>='a'&&ch<='k'?crates()[ch.charCodeAt(0)-97]||'':'';
const CUISINE=['Filipino','Korean','Japanese'],COURSE=['Appetizer','Main course','Dessert'],PLATE='@',BURNT='!',DRINK='$';
/* ===== Balance: change the numbers here =====
   secs: the timer for each course. burn: seconds before cooked food burns. order: how long a table waits. gap: seconds between new orders. miss: points lost when a table gives up, ask and lose: the same as order and miss, for the Orders mode. Harder dishes get longer.
   Hands-on jobs: cuts to chop, sides to fry, turns of the spoon and par seconds for each, beat: E and F presses and beatPar seconds for each, notes: letters to press, spd speed, win size of the target */
const DIFF=[
 {n:'Easy',  secs:[190,230,210],burn:45,order:170,gap:28,miss:5, ask:170,ask3:170,lose:10,cuts:2,sides:2,turns:2,par:3.2,beat:3,beatPar:.55,notes:3,spd:.4, win:.2},
 {n:'Medium',secs:[165,205,185],burn:28,order:140,gap:24,miss:10,ask:130,ask3:88,lose:20,cuts:3,sides:2,turns:2,par:2.7,beat:4,beatPar:.44,notes:4,spd:.55,win:.16},
 {n:'Hard',  secs:[140,175,160],burn:11,order:95, gap:14,miss:15,ask:62,ask3:72,lose:35,cuts:5,sides:3,turns:4,par:1.8,beat:8,beatPar:.27,notes:5,spd:1.1,win:.075}];
/* The two ways to play. [name, short note, what to tell the players] */
const MODES=[['Free choice','You pick what to cook. Tables take any of the three dishes.','Cook any of the three dishes. Every table is happy with any of them.'],
 ['Normal','Each table asks for a dish. Too slow, and they leave and you lose points.','Each table asks for a certain dish by name. The faster you serve it, the more you earn. Too slow, and they leave and you lose points.'],
 ['Stations','Pick prep, cook or serve, and pass food along. Teamwork earns extra.','Pick a station: prep, cook or serve. Pass food over the counters and finish each dish together. More chefs on a dish means a bigger teamwork bonus.'],
 ['Normal','The regular game. Grow and cook fresh food, earn coins and buy upgrades between courses.','The fridge and the pantry are always full: walk up, press E, and pick the food you need. Fresh food is on the farm outside the door. Walk up and press E. Each one has its own quick game: pull up carrots, pick ripe tomatoes, go fishing, or milk the cow.'],
 ['Restaurant','New! One team, no rivals. Keep your restaurant open for three days.','You all cook on the same team. Keep your restaurant open for three days.'],
 ['Adventure','Three days, one team. Gather, get ready, then cook for the big day.','Three days, one team, up to 3 chefs. Day 1 you gather food, Day 2 you get everything ready, Day 3 you cook for the big day.'],
 ['Feast','One long meal, one team. Cook and serve at the same time.','One team, up to 3 chefs, 7 minutes. Guests sit all around you and keep eating: cook what the bubbles show and serve it right away.']];
/* the modes players can choose. Free choice, mode 0, is archived: add 0 here to bring it back */
/* ───────── B4: Together. One team, one kitchen, three courses, a goal for each. Miss it and you try that course again ─────────
   TGOAL: points for one star, by level and by the number of chefs. 1.3 times that is two stars, 1.65 times three */
const TGOAL=[[[150,600,800],[200,800,1000],[250,950,1200]],[[550,1100,1300],[650,1400,1550],[700,1450,1800]],[[400,1000,1300],[400,750,1400],[550,1300,1650]]];
const TWG=(X=S)=>!!X&&X.gm===3&&X.tw===1,tGoal=(X=S,c=X.cs)=>{const g=TGOAL[X.df][c][clamp(X.md,1,3)-1];return X.df===0&&c===X.cs&&X.rc?Math.max(50,Math.round(g*Math.max(.3,1-.3*X.rc)/10)*10):g},HTW=X=>TWG(X)&&X.df>0&&!X.tut,LOSEX=X=>X.gm===3&&!TWG(X)&&X.df>0?2:1,tHearts=X=>clamp(3-(X.T[0].m-(X.hb||0)),0,3),tStar=(X,c)=>{if(HTW(X)&&!tHearts(X))return 0;const g=X.T[0].g[c],q=tGoal(X,c);return g<q?0:g<q*1.3?1:g<q*1.65?2:3};
/* the stars at the end: the middle of the three courses. A course that had to be tried again costs the third star */
const tStars=(X=S)=>{const n=Math.round((X.sr[0]+X.sr[1]+X.sr[2])/3);return clamp(X.rt?Math.min(2,n):n,1,3)};
/* the clock of a course ran out. true: the course starts again */
let twK='';
function twBar(bar){const on=mode==='play'&&!!S&&HTW(S)&&(S.ph==='p'||S.ph==='c'),h=on?tHearts(S):-1;bar.hidden=!on;bar.classList.toggle('tw',on);if(!on){twK='';return}const k='h'+h;if(k===twK&&bar.childElementCount===3)return;if(twK&&k<twK){bar.classList.remove('hurt');void bar.offsetWidth;bar.classList.add('hurt')}twK=k;bar.replaceChildren(...[0,1,2].map(i=>{const m=aImg('ht'+(i<h?1:0),()=>rPic(i<h?'h1':'h0'));return m}));bar.setAttribute('aria-label',h+' of 3 hearts left')}
function tCourse(X){const n=tStar(X,X.cs),T=X.T[0],out=HTW(X)&&!tHearts(X);X.hb=T.m;if(n){X.sr[X.cs]=n;X.tf=0;X.rc=0;return false}X.rt=Math.min(9,X.rt+1);X.rc=Math.min(9,(X.rc||0)+1);X.tf=out?2:1;T.s=Math.max(0,T.s-T.g[X.cs]);T.g[X.cs]=0;T.c=0;T.cb=0;if(X.b0)T.b=[...X.b0];return true}
const starRow=n=>'★★★'.slice(0,n)+'☆☆☆'.slice(0,3-n);
const OPENMODES=[3,5,6];
/* ===== Teams, pace and surprises =====
   CROWD: how long a table waits with 1, 2 or 3 chefs, compared with playing alone. RAMP: how much faster orders come by the end of a stage.
   PARTY: how often two tables order together, and TOGETHER: how many seconds apart both dishes may be served for the bonus.
   EVN: surprises in each stage. RUSH: how long a rush lasts. FIREOUT: when an ignored fire burns out, and FIRECOST what it costs */
const CROWD=[1,1,.8,.66],RAMP=[0,.2,.5],PARTY=[.15,.25,.4],TOGETHER=[60,45,28],EVN=[0,1,3],RUSH=18,WARN=4,FIREOUT=24,FIRECOST=20;
/* jobs for two chefs: the last cooking step of the hardest dish, but never with carrot or mochi. After one, the team gets a rest of LULL seconds before the next */
const LULL=[100,75,50],pair=(ty,i)=>{if(ty!=='O'&&ty!=='N'||!i)return false;const c=cooks(TH.menu[2]).at(-1);return!!c&&c.ty===ty&&TH.cook[ty]?.[i]===c.d&&![...i].some(x=>/carrot|mochi|bean and rice/.test(nameOf(x)))&&!TH.menu.slice(0,2).some(r=>cooks(r).some(q=>q.d===c.d))},heavy=(ty,i,t=S?.P[meId]?.t??0)=>!!S&&S.md>1&&!(S.T[t]?.dc>0)&&pair(ty,i);
/* the beat two chefs follow. both: press at the same moment. Otherwise they take turns, and the chef who started goes first.
   Each player's own presses are judged on their own computer, so a slow connection does not spoil the timing */
/* what the liquid in a pot looks like. Edamame boils in clear water: only the pods are green */
const WATER=['#cfe2ea','#94b4c4','#f8ffff'];
const duoJob=st=>{const ty=at(st%MW,Math.floor(st/MW)),both=ty==='O',i=S.T[S.P[meId].t].k[st]?.i||'~';return{t:'duo',both,ty,title:both?'Lift the big pot together':ty==='N'?'Toss it back and forth':'Saw it in two, taking turns',n:duoN(both),item:i,c:liquid(TH.out[TH.cook[ty]?.[i]])}};
const duoAt=(i,both=G.both)=>2.2+i*(both?1.7-.4*lv(S).spd:1.05-.35*lv(S).spd),duoN=both=>both?3+(S.df>1?1:0):6+S.df*2,duoMine=i=>G.both||i%2===(G.kind==='grip'?1:0),duoWin=()=>.09+G.L.win*.8;
function duoReset(){G.T=0;G.own=Array(G.n).fill(0);G.pal='';G.seenT=-1;G.end=0;G.bot=null}
const palName=()=>{const q=mates(S.P[meId].t).find(q=>G.kind==='grip'?q.p.tj===G.st:q.p.hd===G.st);return q?short(q):'your teammate'};
const how=()=>{const t=how0();return !t||coarse()||/or press E|click/i.test(t)?t:t.replace(/(^|[.!:] )Press E\b/,'$1Click or press E').replace(/([,:] )press E\b/,'$1click or press E').replace(/Hold E\b/,'Hold the mouse or E')};
const how0=()=>G.m?.how?G.m.how[coarse()?1:0]:G.t!=='duo'?(coarse()?HOWT:HOW)[G.t]:(G.tr?'Out of time! Go again. ':'')+(G.both?(coarse()?'Tap':'Press E')+' at the same moment as '+palName():'Take turns with '+palName()+'. '+(coarse()?'Tap':'Press E')+' on the yellow ones');
/* a hit is a digit from 1 to 9 for how close it was, and x is a miss */
function duoPress(){let b=-1,e=9;for(let i=0;i<G.n;i++)if(duoMine(i)&&!G.own[i]){const d=Math.abs(duoAt(i)-G.T);if(d<e){e=d;b=i}}if(b<0||e>.5)return;const w=duoWin();if(e<=w){G.own[b]=Math.max(1,Math.round(close(e/w)*9));G.hit=.18;beep([G.both?440:560],.05)}else{G.own[b]='x';G.slip=.25;beep([140])}publish(true)}
function duoStep(L,dt){
 const helper=G.kind==='grip',q=L.find(q=>helper?q.p.tj===G.st:q.p.hd===G.st);if(!q)return;const a=arr(q.p.dj,4),ok=a.length===4;
 if(isNpc(q.id)&&!helper){/* an NPC keeps the beat on its own */const h=G.bot??=Array(G.n).fill(0);for(let i=0;i<G.n;i++)if(!h[i]&&(G.both||!duoMine(i))&&G.T>=duoAt(i)){h[i]=Math.random()<.86?6+Math.floor(Math.random()*4):'x';if(h[i]!=='x')beep([330],.03)}G.pal=h.join('')}
 else if(ok){const T=num(a[1],0,99),h=String(a[2]).slice(0,12),tr=int(a[3],0,3);
  if(helper){if(tr!==G.tr){duoReset();G.tr=tr}if(T!==G.seenT){G.seenT=T;if(Math.abs(T-G.T)>.25)G.T=T}}
  if(tr===G.tr){for(let i=0;i<h.length;i++)if(h[i]>'0'&&h[i]<='9'&&!(G.pal[i]>'0'))beep([330],.03);G.pal=h}}
 else if(helper)G.T=0;
 for(let i=0;i<G.n;i++)if(duoMine(i)&&!G.own[i]&&G.T-duoAt(i)>duoWin()){G.own[i]='x';G.slip=.25}
 if(helper){const w=how();if($('gh').textContent!==w)$('gh').textContent=w}
 if(helper||G.T<duoAt(G.n-1)+.8)return;
 let sum=0,hits=0;for(let i=0;i<G.n;i++){const m=+G.own[i]||0,o=+G.pal[i]||0,v=G.both?m&&o?(m+o)/2:0:duoMine(i)?m:o;sum+=v/9;if(v)hits++}
 if(hits<G.n/2&&G.tr<1){const t=G.tr+1;duoReset();G.tr=t;sfx('ui_back',.4);publish(true);return}
 if(hits===G.n)flash('In perfect time!');endGame(sum/G.n+.08)}

/* slide the counters of the split kitchen, with whatever stands on them */
function slide(S){const mv=SPLITS[TH.cu].move,to=S.mv?0:1;for(const T of S.T){const K=Object.create(null);for(const k in T.k){let x=k%MW,y=Math.floor(k/MW);for(const[a,b,w,h,dx,dy]of mv){const u=S.mv?x-dx:x,v=S.mv?y-dy:y;if(u>=a&&u<a+w&&v>=b&&v<b+h){x+=to?dx:-dx;y+=to?dy:-dy;break}}K[y*MW+x]=T.k[k]}T.k=K}S.mv=to}
function light(T,st){if(!T.f){T.f=[st,0];delete T.k[st]}}
/* the surprises: 1 a fire on the stove, 2 a rush of customers, 3 moving counters, 4 everyone trades sides (Voice chat mode, once in every stage) */
function swapSide(b){const[x,y]=openNear(sideOf(b.x)?13*16+8:5*16+8,b.y);b.x=x;b.y=y;b.w=-1}
function surprises(S,D,prog,dt){
 if(S.ev){S.ev[1]-=dt;if(S.ev[1]<=0){if(S.ev[0]===3&&SPLIT())slide(S);if(S.ev[0]===4)for(const b of bots){b.job=null;b.tj=b.hd=b.go=-1;b.aim=null;b.fresh=true;swapSide(b)}S.ev=null}}
 const tk=S.tk&&SPLIT(),n=Math.max(EVN[S.df],tk?1:0);if(!S.gm||S.en>=n||S.ev||S.t<14||prog<(S.en+1)/(n+1))return;
 const kinds=SPLIT()?[1,2,3]:[1,2],k=tk&&!S.en?4:kinds[(Math.floor(rng(S.sd+S.cs*71+5)*kinds.length)+S.en)%kinds.length];S.en++;S.ev=[k,k===2?RUSH:k===4?6:WARN];
 if(k===1){const o=[];for(let i=0;i<MW*MH;i++)if(isHot(at(i%MW,Math.floor(i/MW))))o.push(i);if(o.length)for(const T of S.T)light(T,o[Math.floor(rng(S.sd+S.cs*13+S.en)*o.length)])}}

/* ===== Farm to table =====
   GATHER: fresh food, by its name in themes.js: [how you get it, what to call it]. fish, crop, tree, egg, milk. Everything else comes from the pantry. */
const GATHER={salmon:['fish','salmon'],shrimp:['fish','shrimp'],octopus:['fish','octopus'],squid:['fish','squid'],
 carrot:['crop','carrots'],garlic:['crop','garlic'],radish:['crop','radishes'],cucumber:['crop','cucumbers'],cabbage:['crop','cabbage'],scallion:['crop','scallions'],tomato:['crop','tomatoes'],'sweet potato':['crop','sweet potatoes'],ube:['crop','ube'],eggplant:['crop','eggplants'],lettuce:['crop','lettuce'],onion:['crop','onions'],edamame:['crop','edamame'],rice:['crop','rice'],'edible flowers':['crop','flowers'],strawberry:['crop','strawberries'],
 banana:['tree','bananas'],'green mango':['tree','green mangoes'],mango:['tree','mangoes'],'coconut milk':['tree','coconuts'],orange:['tree','oranges'],nuts:['tree','nuts'],
 egg:['egg','eggs'],'quail eggs':['egg','quail eggs'],milk:['milk','milk']};
const wild=k=>{const n=k&&TH.ing[k]?.n;/* one kind of fish a round: the other one waits in the fridge */if(n==='salmon'&&NEWK()&&Object.values(TH.ing).some(f=>f.n==='octopus'))return null;return!!k&&GATHER[n]||null};
const gVerb=k=>{const[w,n]=wild(k)||[];return w==='fish'?'Fish for '+n:w==='crop'?(n==='rice'?'Harvest the rice':'Pick '+n):w==='tree'?'Shake the tree for '+n:w==='egg'?'Collect '+n:w==='milk'?'Milk the cow':'Take '+nameOf(k)};
const gSign=k=>{const[w,n]=wild(k);return{fish:'Fish for ',crop:'',tree:'',egg:'',milk:'Cow: '}[w]+n};
const usesOf=k=>TH.menu.filter(r=>steps(r).some(x=>x.toUpperCase()===k));
const deliveryTxt=T=>'A delivery comes in '+Math.max(1,Math.ceil(T.rs))+'s';
/* the fridge and the pantry never run out: three of everything on show, all match long */
const stock=S=>S.T.forEach(T=>{T.pn=slots().map(k=>wild(k)?0:3)}),topUp=stock;
const lv=S=>S.gm===4&&S.R?rLv(DIFF[S.df]):DIFF[S.df],BREAK=16,OPEN=S=>S.gm===3?S.df===0||S.df===1&&S.md===1?2:3:S.gm&&S.md===1?2:3;
/* ===== Points =====
   POINTS: what a dish is worth by its level, the same in every stage. Cooking it perfectly adds half as much again.
   FAST: most points for quick service. In the Orders mode it is up to half the dish's points instead. STREAK: extra for each dish served in a row without a table giving up, up to five.
   A drink is worth 10, plus 10 for each of its one or two jobs: always less than the easiest dish. */
/* TEAMUP: in the Stations mode, extra for a dish that two or three chefs worked on, as a share of its points */
const TEAMUP=[0,0,.2,.4];
const POINTS=[50,70,95,125,160],FAST=20,STREAK=4,WAYS=['Dishes','Good cooking','Quick service','Streaks','Drinks','Tables lost','Teamwork'];
const tier=r=>r.lv===5||r.n==='Ramen'?2:r.lv>2?1:0,worth=r=>[100,150,220][tier(r)],drinkWorth=()=>10+10*TH.drink.act.length;

const add=(a,b)=>[...a+b].sort().join('');
const sub=(a,b)=>{for(const c of a){if(!b.includes(c))return false;b=b.replace(c,'')}return true};
const single=h=>h.length===1&&h!==PLATE&&h!==BURNT&&h!==DRINK,fitsPlate=k=>TH.menu.some(r=>sub(k,r.k));
const combos=ty=>Object.keys(TH.cook[ty]);
const fitsCook=(ty,k)=>combos(ty).some(c=>sub(k,c));
/* how each thing is prepared at a board: what you do, and what it is called afterwards */
const VERB={chop:['Chop','chopped'],shave:['Shave','shaved'],whisk:['Whisk','whisked'],shape:['Shape','shaped'],marinate:['Marinate','marinated'],bread:['Bread','breaded']};
const nameOf=k=>k===BURNT?'burnt food':k===DRINK?TH.drink.n.replace(/^[A-Z]/,c=>c.toLowerCase()):TH.ing[k]?.n||TH.out[k]?.n||(TH.ing[k.toUpperCase()]?CUTAS[TH.kit+TH.course]?.[TH.ing[k.toUpperCase()].n]?CUTN[cutKind(TH.ing[k.toUpperCase()].n)](TH.ing[k.toUpperCase()].n):VERB[TH.ing[k.toUpperCase()].cut||'chop'][1]+' '+TH.ing[k.toUpperCase()].n:'food');
/* the cooking a dish needs, in order. Something cooked can be cooked again, like caramel for a flan */
const madeBy=d=>{for(const ty of ALLST)for(const c in TH.cook[ty])if(TH.cook[ty][c]===d)return{ty,c,d}};
const cooks=r=>{const o=[],go=k=>{for(const x of k)if(digit(x)){const m=madeBy(x);if(!m)continue;go(m.c);if(!o.some(q=>q.d===x))o.push(m)}};go(r.k);return o};
/* everything a dish takes: each ingredient, then the pot or pan it goes in */
const steps=r=>[...cooks(r).flatMap(m=>[...m.c].filter(x=>!digit(x)).concat(isBd(m.ty)?[]:m.ty==='O'?'pot':'pan')),...[...r.k].filter(x=>!digit(x))];
const rng=n=>{let t=Math.imul(n^0x6d2b79f5,1597334677);t^=t>>>15;t=Math.imul(t,2246822519);t^=t>>>13;return(t>>>0)/4294967296};
/* s points, d dishes, m tables lost, c streak, o open orders, k what is on each station, b where the points came from, z the last few things served,
   g points in each stage, best the top dish: its points, which of the three, and the stage */
const thirst=T=>T.o.filter(o=>o.w===1).length+(T.dk?.length||0);
const newTeam=()=>({dk:[],s:0,d:0,m:0,c:0,oi:0,ot:0,o:[],k:Object.create(null),b:[0,0,0,0,0,0,0],z:[],g:[0,0,0],best:[0,0,0],cb:0,f:null,fl:null,dc:25,pn:[],rs:0}); /* cb: the team combo. f: a station on fire and for how long. fl: the last throw */
/* np: whether NPCs fill the empty spots. mu, tu, mm: which kitchen track, which timer, presenting and ending track, and which menu track everyone hears. The host picks.
   mx: the stage each course uses, an index into THEMES. pk: the host's cuisine for each course, -1 for a surprise */
const newState=(md,df,seed,mx=[0,32,64],pk=[-1,-1,-1],gm=0)=>({tw:0,sr:[0,0,0],rt:0,tf:0,U:[[],[]],uv:{},co:[0,0],A:gm===5?aNew():null,Z:gm===6?zNew():null,R:gm===4?rNew(seed):null,np:0,tk:0,mv:0,ev:null,en:0,mu:1,tu:1,mm:1,gm,mx,th:mx[0],pk,df,cs:0,e:1,q:0,ph:'l',t:DIFF[df].secs[0],cd:10,md,sd:seed,T:[newTeam(),newTeam()],P:Object.create(null)});

/* a part that is the whole dish by itself is plated as you pick it up */
const dressed=k=>k.length===1&&TH.menu.some(r=>r.k===k)?PLATE+k:k;
/* One button press. Pure on S, so guests can predict it and the host can confirm it. Returns a result word.
   Everything a chef makes carries its own cooking marks, q: [the marks added up, how many, which chefs helped], so a dish is only judged on the work that went into it. */
const mix=(a,b)=>[r2((a?.[0]||0)+(b?.[0]||0)),(a?.[1]||0)+(b?.[1]||0),(a?.[2]||0)|(b?.[2]||0)],mark=q=>q&&q[1]?q[0]/q[1]:.5;
function act(S,id,st,kd=0,q=0){if(S.gm===5)return aAct(S,id,st,kd,q);if(S.gm===6)return zAct(S,id,st,kd,q);if(kd===26&&S.gm===3&&S.ph!=='p')return fVote(S,id,st);if(kd>25&&S.gm!==3)return rAct(S,id,st,kd,q); /* kd: 0 pick up or put down, 1 prepared, 2 cooked, 3 finished and served, 4 drink made; q is how well, 0 to 1 */
 const p=S.P[id];if(!p||S.ph!=='p'||S.R?.ev)return'';
 const T=S.T[p.t],K=T.k,ty=at(st%MW,Math.floor(st/MW)),s=K[st],h=p.h,bit=1<<Math.max(0,Object.keys(S.P).filter(i=>S.P[i].t===p.t).sort().indexOf(id)),hold=(i,m)=>{p.h=i;p.q=mix(m,[0,0,bit])},drop=()=>{p.h='';p.q=[0,0,0]},set=(i,m)=>{K[st]={i,g:0,q:m||[0,0,0]}};
 const did=(i,v=1)=>{(p.st??=[0,0,0,0,0,0,0])[i]+=v},well=()=>{did(5,q);did(6)},credit=(m,sum,dish)=>{const ids=Object.keys(S.P).filter(i=>S.P[i].t===p.t).sort().filter((_,i)=>m&(1<<i));for(const i of ids){const s=S.P[i].st??=[0,0,0,0,0,0,0];s[0]+=sum/ids.length;if(dish)s[1]++}};
 if(kd===1){if(h||!canChop(S,p.t,st))return'no';s.i=s.i.toLowerCase();s.g=0;s.q=mix(s.q,[q,1,bit]);did(2);well();return'chop'}
 if(kd===2&&isBd(ty)){if(h||!s||!TH.cook[ty][s.i])return'no';s.i=TH.cook[ty][s.i];s.g=0;s.q=mix(s.q,[q,1,bit]);did(2);well();return'chop'}
 if(kd===2){if(T.f&&T.f[0]===st)return'fire';if(!isHot(ty)||!s||!TH.cook[ty][s.i]||s.g>=1)return'no';if(heavy(ty,s.i,p.t))T.dc=LULL[S.df];s.g=1;s.q=mix(s.q,[q,1,bit]);did(3);well();return'chop'}
 if(kd===4){if(ty!=='D'||h)return'no';hold(DRINK,[q,1]);did(4);well();return'drink'}
 if(kd>=15){const i=kd-15,k=slots()[i];if(S.gm!==3||!k||wild(k)||h||ty!==homeOf(k))return'no';hold(k);return'take'}
 if(S.gm===3&&(ty==='R'||ty==='G')){const i=slots().indexOf(h);if(h.length!==1||i<0||wild(h)||homeOf(h)!==ty)return'no';T.pn[i]=(T.pn[i]||0)+1;drop();return'put'}
 if(kd===11){const cr=crate(ty);if(S.gm!==3||!cr||!wild(cr)||h)return'no';hold(cr,[q,1]);did(2);well();return'take'}
 if(kd===3&&ty!=='V')return'no';
 if(kd===10){if(!T.f||T.f[0]!==st)return'no';T.f=null;did(2);return'out'}
 if(kd===9){if(!s||!ALLST.includes(ty))return'no';s.q=mix(s.q,[0,0,bit]);return'hold'}
 if(kd>=5){ /* throw what you hold, 5 down, 6 left, 7 right, 8 up. An empty-handed teammate in the way catches it. If not, it lands on the first free counter, or in a pot it fits */
  if(!h||!single(h))return'no';const[dx,dy]=[[0,1],[-1,0],[1,0],[0,-1]][kd-5],ps=peers().filter(q=>q.id!==id&&S.P[q.id]?.t===p.t&&!S.P[q.id].h);let to=st,kind=0,land=-1;
  for(let i=1;i<10;i++){const x=st%MW+dx*i,y=Math.floor(st/MW)+dy*i;if(x<0||y<0||x>=MW||y>=MH)break;to=y*MW+x;const c=ps.find(q=>Math.abs(num(q.p.x,0,999,-99)/16-.5-x)<=1&&Math.abs(num(q.p.y,0,999,-99)/16-.5-y)<=1);
   if(c){const m=1<<Math.max(0,Object.keys(S.P).filter(i=>S.P[i].t===p.t).sort().indexOf(c.id));S.P[c.id].h=h;S.P[c.id].q=mix(p.q,[0,0,m]);kind=1;break}
   const u=at(x,y),k=K[to];if(i>1&&land<0&&!(T.f&&T.f[0]===to)&&(('#='.includes(u)||isBd(u))&&!k||isHot(u)&&!(k&&TH.cook[u][k.i])&&fitsCook(u,add(k?k.i:'',h))))land=to}
  if(!kind&&land>=0){to=land;const k=K[to];K[to]={i:add(k?k.i:'',h),g:0,q:mix(k?.q,p.q)};kind=2}
  T.fl=[(T.fl?.[0]||0)+1,st,to,h,kind];drop();return'throw'}
 if(T.f&&T.f[0]===st)return'fire';
 const cr=crate(ty);
 if(cr){const w=S.gm===3&&wild(cr),i=slots().indexOf(cr);if(!h){if(w)return'gather';if(S.gm===3){if(!(T.pn[i]>0))return'empty';T.pn[i]--}hold(cr);return'take'}if(h===cr){if(S.gm===3&&!w)T.pn[i]=(T.pn[i]||0)+1;drop();return'put'}return'no'}
 if(ty==='D'){if(h!==DRINK)return'no';drop();return'bin'}
 if(ty==='P'){
  if(!h){if(!s)return'no';hold(s.i,s.q);delete K[st];return'take'}
  const k=h[0]===PLATE?h.slice(1):single(h)?h:'';if(!k)return'no';
  const n=add(s?s.i.slice(1):'',k),m=mix(s?.q,p.q);if(!fitsPlate(n))return'no';
  if(TH.menu.some(r=>r.k===n)){hold(PLATE+n,m);delete K[st];return'plate'}
  set(PLATE+n,m);drop();return'plate'}
 if(ty==='X'){if(!h)return'no';drop();return'bin'}
 if(ty==='V'){
  if(h===DRINK){const late=T.dk[0],o=late||T.o.find(o=>o.w===1);if(!o)return'nodrink';const b=drinkWorth(),c=Math.round(b*.5*mark(p.q));if(late)T.dk.shift();else{o.w=2;o.t=Math.min(o.m,o.t+20)}credit(p.q[2],give(S,T,o.n,9,[b,c,0,0,0]),0);drop();return'serve'}
  const i=TH.menu.findIndex(r=>h===PLATE+r.k);if(i<0)return'no';
  const j=T.o.findIndex(o=>!S.gm||o.r===i);if(j<0)return'unwanted';if(kd!==3)return'finish';
  const o=T.o.splice(j,1)[0];if(S.gm===3&&o.w===1)T.dk.push({n:o.n,t:50,m:50});const b=worth(TH.menu[i]),hands=[1,2,4].filter(v=>p.q[2]&v).length;let w=STN()||S.gm&&S.md>1?Math.round(b*TEAMUP[hands]):0,fl=0;
  /* the team combo grows with every dish that two or more chefs made: 10% more each time, up to 40% */
  if(S.gm&&S.md>1&&hands>1){T.cb=Math.min(5,T.cb+1);w+=Math.round(b*.1*(T.cb-1))}
  if(o.g){const m=T.o.find(x=>x.g===o.g);if(m)m.gt=TOGETHER[S.df];else if(o.gt>0){w+=b;fl=1}}
  if(S.gm===3&&S.U[p.t].includes(5))w+=15;const sum=give(S,T,o.n,i,[b,Math.round(b*.5*mark(mix(p.q,[q,1]))),Math.round((S.gm?b*.5:FAST)*o.t/o.m)+(S.ev?.[0]===2?Math.round(b*.25):0),T.c*STREAK,w],fl);if(S.gm===3)S.co[p.t]+=Math.max(5,Math.round(sum/(10+5*S.md)));well();credit(p.q[2],sum,1);if(sum>T.best[0])T.best=[sum,i,S.th];T.c=Math.min(T.c+1,5);T.d++;drop();return'serve'}
 if(isHot(ty)){
  const done=s&&TH.cook[ty][s.i];
  if(s&&s.g>=2){if(h)return'no';hold(BURNT);delete K[st];return'take'}
  if(s&&s.g>=1){if(h)return'handsfull';hold(dressed(done),s.q);delete K[st];return'take'}
  if(!h){if(s){hold(s.i,s.q);delete K[st];return'take'}return'no'}
  if(h[0]!==PLATE&&h!==BURNT&&h!==DRINK&&!done){const n=add(s?s.i:'',h);if(fitsCook(ty,n)){set(n,mix(s?.q,p.q));drop();return'cook'}}
  return'no'}
 if(ty==='#'||ty==='='||isBd(ty)){
  if(h&&!s){set(h,p.q);drop();return'put'}
  if(!h&&s){hold(single(s.i)?dressed(s.i):s.i,s.q);delete K[st];return'take'}
  /* join foods on a board: wrapper and fillings, or dumplings and skewers */
  if(h&&s&&isBd(ty)&&h[0]!==PLATE&&s.i[0]!==PLATE&&h!==DRINK&&h!==BURNT){const n=add(s.i,h);if(fitsCook(ty,n)){set(n,mix(s.q,p.q));drop();return'put'}}
  if(h&&s){const n=h[0]===PLATE&&single(s.i)?add(h.slice(1),s.i):s.i[0]===PLATE&&single(h)?add(s.i.slice(1),h):'';
   if(n&&fitsPlate(n)){const m=mix(s.q,p.q);if(h[0]===PLATE){hold(PLATE+n,m);delete K[st]}else{set(PLATE+n,m);drop()}return'plate'}}
  return'no'}
 return''}
/* add the points for a dish or drink, and remember the last few so every screen can show them */
const give=(S,T,n,r,g,fl)=>{if(S.gm===4&&S.R)rPaid(S,n,r,g.reduce((a,b)=>a+b,0),g);let sum=0;g.forEach((v,i)=>{sum+=v;T.b[r===9?4:i===4?6:i]+=v});T.s+=sum;T.g[S.cs]+=sum;T.z.push(fl?[n,r,...g,fl]:[n,r,...g]);if(T.z.length>6)T.z.shift();return sum};
const lowUse=k=>(TH.lows??=new Set(TH.menu.flatMap(r=>[...r.k,...cooks(r).flatMap(m=>[...m.c])]).filter(x=>x!==x.toUpperCase()))).has(k.toLowerCase());
const canChop=(S,t,st)=>st>=0&&S.T[t].k[st]?.i?.length===1&&lowUse(S.T[t].k[st].i)&&isBd(at(st%MW,Math.floor(st/MW)))&&S.T[t].k[st]&&!!TH.ing[S.T[t].k[st].i]?.cut&&pT(S.T[t].k[st].i)===at(st%MW,Math.floor(st/MW));

const clean=S=>{for(const T of S.T){T.k=Object.create(null);T.o=[];T.dk=[];T.ot=0;T.z=[];T.f=null;T.fl=null}S.mv=0;S.ev=null;S.en=0;for(const i in S.P){S.P[i].h='';S.P[i].q=[0,0]}};
