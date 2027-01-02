/* ───────── playing ───────── */
/* how far a chef slides sideways to get round a corner. Further on the farm, where the paths are between beds */const slip=()=>GM===3&&me.x>160?[-3,3,-6,6,-9,9]:[-6,6];const keys=new Set(),stick={x:0,y:0};
/* the keys that are really down, by their place on the keyboard. So a key that is let go is always let go, also with Shift, Alt or another language */
const HELD=new Map,MOVK=['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'],keysBack=()=>{keys.clear();for(const k of HELD.values())if(MOVK.includes(k))keys.add(k)};
/* which way the keys point. Two opposite keys: the newest one counts, so a quick turn never stops the chef */
const keyWay=()=>{let x=0,y=0;for(const k of keys)if(k==='d'||k==='arrowright')x=1;else if(k==='a'||k==='arrowleft')x=-1;else if(k==='s'||k==='arrowdown')y=1;else if(k==='w'||k==='arrowup')y=-1;return[x,y]};
let dash=0,dashCd=0,note='',noteT=0,target=-1;
const tileAt=(x,y)=>at(Math.floor(x/16),Math.floor(y/16)),inDoor=()=>[[-5,-4],[5,-4],[-5,3],[5,3]].some(([a,b])=>tileAt(me.x+a,me.y+b)==='|');
const solid=(x,y)=>{if(GM===3&&x>160)return farmSolid(x,y);const c=tileAt(x,y);return c==='|'?!!S.P[meId]?.h&&!inDoor():c!=='.'};
/* the middle of the nearest open floor tile, for anyone standing where a counter has just moved */
const openNear=(x,y)=>{let b=null,d=1e9;for(let j=0;j<MH;j++)for(let i=0;i<MW;i++)if(at(i,j)==='.'&&sideOf(i*16+8)===sideOf(x)){const e=Math.hypot(i*16+8-x,j*16+8-y);if(e<d){d=e;b=[i*16+8,j*16+8]}}return b||[x,y]};
const free=(x,y)=>!solid(x-5,y-4)&&!solid(x+5,y-4)&&!solid(x-5,y+3)&&!solid(x+5,y+3);
function move(dt){
 useTick();const walked=goStep(dt);if(evOn()||dizzy>0&&REST()){me.m=0;return} if(LD){if(Math.hypot(stick.x,stick.y)<.3){me.m=0;me.w=LD.st;return}closeLarder()}
 if(G){me.m=0;me.w=G.st;return}
 if(!walked&&!free(me.x,me.y)&&!inDoor()){if(SPLIT()||GM===4)[me.x,me.y]=openNear(me.x,me.y);else{let b=null,d=1e9;for(let j=-26;j<27;j+=2)for(let i=-26;i<27;i+=2)if(i*i+j*j<d&&free(me.x+i,me.y+j)){d=i*i+j*j;b=[i,j]}if(b){me.x+=b[0];me.y+=b[1]}}}
 let[x,y]=keyWay();x+=stick.x;y+=stick.y;
 const l=Math.hypot(x,y);me.m=l>.2||walked?1:0;dashCd-=dt;dash-=dt;
 if(me.m){if(l>1){x/=l;y/=l}me.w=-1;
  if(Math.abs(x)>Math.abs(y)*1.05)me.d=x<0?1:2;else if(Math.abs(y)>Math.abs(x)*1.05)me.d=y<0?3:0;
  const hit=rNear(me.x,me.y);if(hit&&performance.now()>bumpT){bumpT=performance.now()+2500;flash('Excuse me, coming through!')}
  const v=(dash>0?190:78*rWalk()*(fHas(0)?1.2:1))*(hit?.35:1)*dt;let n=Math.ceil(v/2);for(let i=0;i<n;i++){const sx=x*v/n,sy=y*v/n;
   if(free(me.x+sx,me.y))me.x+=sx;else if(!y)for(const o of slip())if(free(me.x+sx,me.y+o)){me.y+=Math.sign(o)*v/n*.7;break}
   if(free(me.x,me.y+sy))me.y+=sy;else if(!x)for(const o of slip())if(free(me.x+o,me.y+sy)){me.x+=Math.sign(o)*v/n*.7;break}}}
 const[dx,dy]=[[0,1],[-1,0],[1,0],[0,-1]][me.d];target=-1;
 for(const o of[0,-5,5]){const cx=Math.floor((me.x+dx*(GM===3&&me.x>174?17:13)+(dy?o:0))/16),cy=Math.floor((me.y+dy*13+(dx?o:0))/16);if(cx>=0&&cy>=0&&cx<MW&&cy<MH&&!(GM===4?'.|~':'.|').includes(at(cx,cy))){target=cy*MW+cx;break}}
 if(me.m&&SPLIT()&&S.P[meId]?.h&&!inDoor()&&performance.now()>doorNote&&tileAt(me.x+dx*13,me.y+dy*13)==='|'){doorNote=performance.now()+4000;flash('The door needs empty hands. Pass or throw it over')}
 me.w=-1}
let doorNote=0;
function flash(t){note=KT(t);noteT=performance.now()+1600}
function send(st,kd=0,q=0){if(asBot)return act(S,asBot,st,kd,q);const r=act(S,meId,st,kd,q);seq++;pend.push([seq,st,kd,q]);if(host){S.P[meId].a=seq;pend=[]}publish(true);return r}
/* a teammate close by who is waiting for a second chef */
const pleaNear=()=>{const p=S.P[meId];return p&&mates(p.t).find(q=>{const t=int(q.p.tj,-1,MW*MH-1);return t>=0&&!mates(p.t).some(o=>o.p.hd===t)&&Math.hypot(t%MW*16+8-me.x,Math.floor(t/MW)*16+8-me.y)<30})};
const joinIn=()=>{const q=pleaNear();if(!q)return false;target=q.p.tj;openGame('grip',target);return true};
/* what the one key does at this place when your hands are empty: the job here, or '' */
function jobAt(){const p=S.P[meId],s=S.T[p.t].k[target],ty=at(target%MW,Math.floor(target/MW));return S.gm===3&&wild(crate(ty))?'gather':S.T[p.t].f?.[0]===target?'fire':ty==='D'?'drink':canChop(S,p.t,target)?'prep':isBd(ty)&&s&&TH.cook[ty][s.i]?'wrap':isHot(ty)&&s&&TH.cook[ty][s.i]&&s.g<1?((NEWK()?'OSC':'O').includes(ty)?'pot':'pan'):''}
/* E, F, Space, a click or a tap: all the same. It does what fits. Food that waits to be cut or cooked: a press starts the work, holding the key takes the food away again */
let useH=null;
function use(){
 if(FEA())return zKey('e');if(ADV())return aKey('e');if(evOn())return evPress('e');if(moving()||LD)return grab();
 if(mode!=='play'||S.ph!=='p'||!S.P[meId]||G||target<0)return grab();
 const j=S.P[meId].h?'':jobAt();if(!j)return grab();if(/prep|wrap|pot|pan/.test(j)&&!pleaNear()){useH={st:target,t:performance.now()};return}chop()}
function useUp(){const u=useH;useH=null;if(u&&S&&target===u.st&&!G)chop()}
function useTick(){if(!useH)return;if(G||!S||S.ph!=='p'||target!==useH.st){useH=null;return}if(performance.now()-useH.t>380){useH=null;grab()}}
function grab(){
 if(FEA())return zKey('e');if(ADV())return aKey('e'); if(evOn())return evPress('e');if(moving()&&S.P[meId])return mvPick();if(LD)return closeLarder();
 if(mode!=='play'||S.ph!=='p'||!S.P[meId]||G||joinIn()||target<0)return;
 {const q=mates(S.P[meId].t).find(q=>q.p.w===target&&ALLST.includes(at(target%MW,Math.floor(target/MW))));if(q){flash(short(q)+' is working here');return}}
 if(trashE())return;const h=S.P[meId].h,ty=at(target%MW,Math.floor(target/MW)),T=S.T[S.P[meId].t];
 if(ty==='D'&&!h)return chop();
 if(S.gm===3&&wild(crate(ty))&&!h)return chop();
 if(ty==='R'||ty==='G'){if(!h)return openLarder(target);if(send(target)==='put')sfx('ingredient_pop');else{flash('Put that down first, then open the '+HOMES[ty][1]);beep([160],.05)}return}
 if(ty==='V'&&T.o.length&&TH.menu.some(r=>h===PLATE+r.k))return openGame('serve',target);
 const r=send(target);if(r==='serve'){sfx('dish_complete');sfx('coin_reward',.4);return}
 if(r==='empty')flash('The pantry is out of '+nameOf(crate(ty))+'. '+deliveryTxt(T));
 if(r==='nodrink')flash('No table is waiting for a drink right now');
 if(r==='unwanted')flash(S.gm?'No table asked for '+TH.menu.find(r=>h===PLATE+r.k)?.n+'. Keep it for later':'No table is waiting. Hold on to it');if(r==='handsfull')flash('It’s cooked! Free your hands first');
 /^(no|nodrink|unwanted|handsfull|empty|gather)$/.test(r)?beep([160],.05):r&&sfx('ingredient_pop')}
function chop(){
 if(FEA())return zKey('f');if(ADV())return aKey('f'); if(evOn())return evPress('f'); if(!LD&&!G&&target>=0&&mode==='play'&&S.gm===3&&'RG'.includes(at(target%MW,Math.floor(target/MW))))return grab();
 if(LD||mode!=='play'||S.ph!=='p'||G||!S.P[meId]||joinIn()||target<0)return;
 const p=S.P[meId],s=S.T[p.t].k[target],ty=at(target%MW,Math.floor(target/MW)),t=jobAt();
 if(!t)return;if(p.h){flash('Free your hands first');return}openGame(t,target)}

/* ───────── hands-on jobs. Easy dishes take short ones, hard dishes take longer ones and more of them ─────────
   chop: F over the line. beat: E and F in turn. stir: arrows in a circle. flip: F at the right moment.
   pour: hold F, then let go. notes: press the letter, E or F, as it reaches the ring. */
