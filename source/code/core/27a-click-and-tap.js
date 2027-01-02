
/* ───────── a click or a tap: the chef walks there and uses it. The same with a mouse and a finger, in every mode ─────────
   GO: the walk in hand. p: points to walk through, st or id: the place to use, f: what happens there. Keys always win: the walk stops when one is pressed */
let GO=null,goTap=0,goBeat=null;
const goStop=()=>{GO=null};
/* a small ring where you tapped */
const goRing=(x,y)=>{const r=el('i','tapr');r.style.left=x+'px';r.style.top=y+'px';document.body.append(r);setTimeout(()=>r.remove(),420)};
/* the shortest way over open floor. ok(x,y): can a chef stand here. hit(x,y): is this close enough, or null */
function goPath(ok,hit,sx,sy,W,H,c){const N=Math.ceil(W/c)+1,M=Math.ceil(H/c)+1,from=new Int32Array(N*M).fill(-2),id=(i,j)=>j*N+i,open=new Map(),can=(i,j)=>{const k=id(i,j);let v=open.get(k);if(v===undefined)open.set(k,v=ok(i*c,j*c));return v};
 let a=Math.round(sx/c),b=Math.round(sy/c);if(!can(a,b)){let d0=99,q=null;for(let j=-3;j<4;j++)for(let i=-3;i<4;i++)if(a+i>=0&&b+j>=0&&a+i<N&&b+j<M&&can(a+i,b+j)&&Math.hypot(i,j)<d0){d0=Math.hypot(i,j);q=[a+i,b+j]}if(!q)return null;[a,b]=q}
 const q=[id(a,b)];from[q[0]]=-1;let best=-1,bd=1e9;for(let n=0;n<q.length;n++){const k=q[n],i=k%N,j=(k-i)/N,h=hit(i*c,j*c);if(h<=0){best=k;break}if(h<bd){bd=h;best=k}
  for(const[x,y]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){const I=i+x,J=j+y;if(I<0||J<0||I>=N||J>=M)continue;const e=id(I,J);if(from[e]!==-2||!can(I,J)||x&&y&&(!can(I,j)||!can(i,J)))continue;from[e]=k;q.push(e)}}
 if(best<0)return null;const o=[];for(let k=best;k>=0;k=from[k])o.unshift([k%N*c,Math.floor(k/N)*c]);return o}
/* every frame: one exact step along the way, so the chef never steps past a point and back. True while he walks */
const goSpeed=()=>FEA()?(dash>0?240:118)*zWalk():ADV()?aSpeed():dash>0?190:78*rWalk()*(fHas(0)?1.2:1);
function goStep(dt){if(!GO)return false;const A=GO,now=performance.now();if(G||LD||evOn()||MOVK.some(k=>keys.has(k))||mode!=='play'||!'pcb'.includes(S?.ph||'-')||now-A.t>15000){goStop();return false}
 if(A.up===null&&now-A.t>380)A.pick=true;if(A.re&&now-A.rt>350){A.rt=now;const p=A.re();if(p)A.p=p.slice(p.length>1?1:0)}
 if(A.p.length){let r=goSpeed()*dt,x=me.x,y=me.y,dx=0,dy=0;while(r>0&&A.p.length){const[a,b]=A.p[0],l=Math.hypot(a-x,b-y);dx=a-x||dx;dy=b-y||dy;if(l>.01){dx=(a-x)/l;dy=(b-y)/l}if(l<=r){x=a;y=b;r-=l;A.p.shift()}else{x+=dx*r;y+=dy*r;r=0}}
  if(A.ok&&!A.ok(x,y)){if(now-A.still>500)goStop();return false}A.still=now;me.x=x;me.y=y;me.w=-1;if(Math.abs(dx)>Math.abs(dy)*1.05)me.d=dx<0?1:2;else if(Math.abs(dy)>Math.abs(dx)*1.05)me.d=dy<0?3:0;return true}
 if(A.f&&A.up===null&&!A.pick)return false;GO=null;if(A.f){me.m=0;A.f(A.pick)}return false}
const goTo=(p,c,f,re)=>{if(!p)return;const now=performance.now();GO={p:p.slice(p.length>1?1:0),c,f,re,rt:now,t:now,up:null,pick:false,still:now,ok:FEA()?zTied:null}};
addEventListener('pointerup',()=>{if(GO)GO.up=performance.now()});addEventListener('pointercancel',()=>{if(GO)GO.up=performance.now()});
/* two quick taps: run */
const goDash=()=>{const n=performance.now(),d=n-goTap<320;goTap=n;if(d)rush()};
/* ── the kitchen and the farm of Normal ── */
function clickWorld(e){if(mode!=='play'||!S||!S.P[meId]||G||FEA()||ADV()||e.button>0)return;if(LD)return closeLarder();if(!tapWalks(e)||evOn()||!'pcb'.includes(S.ph))return;
 const k=(devicePixelRatio||1)/sc,X=e.clientX*k-ox-OX,Y=e.clientY*k-oy-OY;if(X<-8||Y<-40||X>MW*16+8||Y>MH*16+12)return;goRing(e.clientX,e.clientY);
 const p=S.P[meId],mate=p.h&&single(p.h)&&S.ph==='p'&&peers().find(q=>!q.me&&S.P[q.id]?.t===p.t&&!S.P[q.id].h&&Math.hypot(num(q.p.x,0,999)-X,num(q.p.y,0,999)-9-Y)<13);
 if(mate){const x=num(mate.p.x,0,999)-me.x,y=num(mate.p.y,0,999)-me.y;goStop();me.d=Math.abs(x)>Math.abs(y)?x<0?1:2:y<0?3:0;toss();return}
 goDash();const tx=Math.floor(X/16),open=c=>'.|~'.includes(c);let ty=Math.floor(Y/16);if(ty<0)ty=0;let c=tx>=0&&tx<MW&&ty<MH?at(tx,ty):'~';
 /* the picture of a counter stands a little higher than its place on the floor */
 if(open(c)&&ty+1<MH&&Y-ty*16>9&&!open(at(tx,ty+1)??'~')&&Math.abs(tx*16+8-me.x)+Math.abs(ty*16+8-me.y)>20){ty++;c=at(tx,ty)}
 const ok=(x,y)=>free(x,y);if(open(c)||c===undefined){const p1=goPath(ok,(x,y)=>Math.hypot(x-X,y-Y)-3,me.x,me.y,MW*16,MH*16,4);return goTo(p1,4)}
 const st=ty*MW+tx,see=(x,y)=>{for(let d=0;d<4;d++){const[dx,dy]=[[0,1],[-1,0],[1,0],[0,-1]][d];if(Math.floor((x+dx*(GM===3&&x>174?17:13))/16)===tx&&Math.floor((y+dy*13)/16)===ty)return d}return-1};
 const p2=goPath(ok,(x,y)=>see(x,y)>=0?0:8+Math.hypot(x-tx*16-8,y-ty*16-8),me.x,me.y,MW*16,MH*16,4);
 goTo(p2,4,pick=>{const d=see(me.x,me.y);if(d<0)return;me.d=d;target=st;me.w=-1;const q=S.P[meId];if(!q)return;if(moving())return mvPick();if(S.ph!=='p')return;if(at(tx,ty)==='X'&&isDone(q.h)){if(send(st)==='bin')sfx('ingredient_pop');return}!pick&&!q.h&&jobAt()?chop():grab()})}
/* ── Feast and Adventure: places are boxes on the floor ── */
const goSize=()=>FEA()?[640,360]:aBig()?[960,540]:[480,270];
function goSpot(x,y,spots,path,isOpen,dist,use1){const L=spots().filter(o=>!o.alert||o.on);let b=null,v=1e9;for(const o of L){const r=o.r,d=Math.hypot(Math.max(r[0]-x,0,x-r[2]),Math.max(r[1]-34-y,0,y-r[3])),at2=o.at&&Math.hypot(o.at[0]-x,o.at[1]-12-y)<20?0:d;if(Math.min(d,at2)>7)continue;const q=Math.min(d,at2)*3+(o.on?0:60)-(o.first||0)*24+(o.low?18:0)+Math.abs((r[0]+r[2])/2-x)*.4+Math.abs((r[1]+r[3])/2-y)*.1;if(q<v){v=q;b=o}}
 if(!b)return goTo(goPath(isOpen,(a,c)=>Math.hypot(a-x,c-y)-4,me.x,me.y,...goSize(),8),8);
 const find=()=>spots().find(o=>o.id===b.id),go=()=>{const o=find();if(!o||dist(o.r)>19){aSay2();return}use1(o)},near=()=>{const o=find();return o&&path({x:me.x,y:me.y},o.r)};/* a new way only when the place itself moved */let was=b.r.join();const moved=()=>{const o=find();if(!o||o.r.join()===was)return null;was=o.r.join();return near()};const p=near();if(!p){if(dist(b.r)<=17)goTo([[me.x,me.y]],8,go);else goTo(goPath(isOpen,(a,c)=>Math.hypot(a-x,c-y)-4,me.x,me.y,...goSize(),8),8);return}goTo(p,8,go,moved)}
const aSay2=()=>{};
const goUse=o=>{if(o.dg>=0){aDigKey(o.dg,'e');return}me.w=o.id;o.go();if(!G)me.w=-1};
$('acv').addEventListener('pointerdown',e=>{if(mode!=='play'||!S||!S.P[meId]||S.ph!=='p'||G||e.button>0||e.taken||!tapWalks(e))return;const q=$('acv').getBoundingClientRect(),u=(e.clientX-q.left)/q.width,v=(e.clientY-q.top)/q.height;if(u<0||v<0||u>1||v>1)return;
 const mate=(r)=>{const h=aHand();if(!h)return;const x=u*(FEA()?640:480)+(ADV()&&aBig()?aCam[0]:0),y=v*(FEA()?360:270)+(ADV()&&aBig()?aCam[1]:0);return peers().find(q=>!q.me&&S.P[q.id]&&!S.P[q.id].h&&Math.hypot(num(q.p.x,0,960)-x,num(q.p.y,0,540)-16-y)<r)};
 if(FEA()){if(S.Z.p!==1)return;goRing(e.clientX,e.clientY);if(mate(15)&&!'lc'.includes(aHand()[0])){goStop();return zKey('r')}goDash();return goSpot(u*640,v*360,zSpots,zPath,zOpenAt,zDist,goUse)}
 if(!ADV()||S.A.p!==1)return;if(aBeat()){goBeat={id:e.pointerId,x:e.clientX,y:e.clientY,m:0};return}if(/cart|party/.test(aK0()))return;
 goRing(e.clientX,e.clientY);if(mate(15)&&!/^[lz]/.test(aHand())){goStop();return aKey('r')}goDash();goSpot(u*480+(aBig()?aCam[0]:0),v*270+(aBig()?aCam[1]:0),aSpots,aPath,aOpenAt,aDist,goUse)});
/* the big moments of Adventure: drag to push or pull, tap to hit */
addEventListener('pointermove',e=>{const b=goBeat;if(!b||e.pointerId!==b.id)return;if(!e.buttons){goBeat=null;stick.x=stick.y=0;return}let x=(e.clientX-b.x)/42,y=(e.clientY-b.y)/42;const l=Math.hypot(x,y);if(l<.3){stick.x=stick.y=0;return}b.m=1;if(l>1){x/=l;y/=l}stick.x=x;stick.y=y});
for(const t of['pointerup','pointercancel'])addEventListener(t,e=>{const b=goBeat;if(!b||e.pointerId!==b.id)return;goBeat=null;stick.x=stick.y=0;if(!b.m&&t==='pointerup'&&mode==='play'&&S&&ADV()&&aBeat())aCombo('f')});
/* ───────── mini games by hand: swipe to cut, rub to beat and squeeze, slide the spoon, hold to pour. 320 by 176 ───────── */
function pointerPlay(){let P=null,ang=null;const XY=e=>{const r=gc.getBoundingClientRect();return[(e.clientX-r.left)/r.width*320,(e.clientY-r.top)/r.height*176]},spinA=(x,y)=>Math.atan2(y-88,x-160),
 cutX=x=>{const c=bigCut(G.item);return(x-(160-c.width/2)-G.i*2.5)/c.width},
 kind=()=>{const t=G.t,m=G.m,D=m?.D;if(t==='cook')return D.touch?'own':D.p;if(t==='farm')return'farm';if(t==='beat')return'alt';if(t==='fold'||t==='wrap'&&/side|seal/.test(wStep()))return'arr';if(t==='wrap')return wStep()==='roll'?'hold':'press';if(/^(pour|roll|bite|grip)$/.test(t))return'hold';return t};
 gc.style.touchAction='none';
 gc.onpointerdown=e=>{if(!G||G.over||e.button>0)return;try{gc.setPointerCapture(e.pointerId)}catch{}const[x,y]=XY(e),k=kind();P={x,y,ax:x,ay:y,d:0,k,mv:0,n:0};ang=spinA(x,y);
  if(k==='own')return mgTouch(e,'down');if(k==='farm')return farmHand(x,y,'down');if(k==='keep'){G.m.want=clamp((x-66)/188,0,1);return}if(k==='sweep'){G.m.px=G.m.D.any?clamp(x,100,220):x;G.m.x=G.m.px;return press('f')}
  if(k==='tilt'||k==='turn')return mgTouch(e,'down');if(/^(alt|arr|ask|stir|chop)$/.test(k)){if(k==='chop')G.mx=cutX(x);return}press('f')};
 gc.onpointermove=e=>{if(!G||G.over)return;const[x,y]=XY(e),k=kind();if(k==='farm')return farmHand(x,y,P?'move':'hover');if(k==='sweep'){G.m.px=G.m.D.any?clamp(x,100,220):x;return}if(k==='chop')G.mx=clamp(cutX(x),-.1,1.1);if(!P)return;if(k!==P.k){P.k=k;P.x=P.ax=x;P.y=P.ay=y;P.d=0}P.mv=Math.max(P.mv,Math.hypot(x-P.x,y-P.y));
  if(k==='own'||k==='tilt')return k==='own'?mgTouch(e,'move'):(G.m.dx=clamp((x-160)/70,-1,1),G.m.dy=clamp((y-88)/50,-1,1),0);if(k==='keep'){G.m.want=clamp((x-66)/188,0,1);return}
  if(k==='chop'){if(!P.cut&&y-P.ay>24){P.cut=1;G.x=G.mx;press('f')}if(y<P.ay||P.cut&&y<P.top-16){P.ay=y;P.cut=0}P.top=Math.max(y,P.cut?P.top||0:0);return}
  if(k==='alt'||k==='ask'){const s=Math.sign(x-P.ax);if(P.d&&s===P.d)P.ax=x;else if(Math.abs(x-P.ax)>=(P.d?20:14)){P.d=s;P.ax=x;P.n++;k==='ask'?G.m.ask==='e'&&press('e'):press('f')}return}
  if(k==='arr'){const a=x-P.ax,b=y-P.ay;if(Math.hypot(a,b)<22)return;const d=Math.abs(a)>Math.abs(b)?a>0?1:3:b>0?2:0;P.ax=x;P.ay=y;if(P.wait===d)return;const q=G.m.q,w=q?.[G.t==='fold'?G.m.hits:0];if(w!==undefined&&d!==w&&P.n)return;P.n++;P.wait=w===d&&q?.[G.t==='fold'?G.m.hits+1:1]!==d?d:-1;mgDir(d);return}
  if(k==='stir'){const a=spinA(x,y);let d=a-ang;if(d>Math.PI)d-=Math.PI*2;if(d<-Math.PI)d+=Math.PI*2;ang=a;if(d>0)spin(Math.min(d,.5))}};
 const up=e=>{const Q=P;P=null;if(!G)return;const[x,y]=XY(e);if(Q&&!G.over){if(Q.k==='own')mgTouch(e,'up');else if(Q.k==='farm')farmHand(x,y,'up');else if(Q.k==='tilt')G.m.dx=G.m.dy=0;else if(Q.mv<8){if(Q.k==='chop'){G.x=G.mx;press('f')}else if(Q.k==='alt'||Q.k==='ask')press('f')}}release()};gc.onpointerup=gc.onpointercancel=up;gc.onpointerleave=e=>{if(!P&&G){if(G.m)G.m.px=null;G.mx=null}}}
