/* ───────── session ───────── */
const saved=(()=>{try{return JSON.parse(localStorage.getItem('cookino')||'{}')||{}}catch{return{}}})();
/* ───────── hotkeys the player can change. The game itself always works with the normal keys (NORMAL); KEYS holds the player's own key for each ───────── */
const NORMAL=[['w','Walk up'],['a','Walk left'],['s','Walk down'],['d','Walk right'],['e','Grab, cook, serve'],['shift','Dash'],['r','Throw'],['q','Switch or stop'],['h','Ask for help'],['c','Recipes'],['t','All tables / big'],['1','Table 1'],['2','Table 2'],['3','Table 3']];
const CODES={Semicolon:';',Quote:"'",Comma:',',Period:'.',Slash:'/',BracketLeft:'[',BracketRight:']',Minus:'-',Equal:'=',Backquote:'`',Backslash:'\\'},okKey=k=>k===' '||k==='shift'||/^[a-z0-9]$/.test(k)||Object.values(CODES).includes(k);
const KEYS=Object.fromEntries(NORMAL.map(([k])=>[k,k]));let ownKeys=false;
/* E, F and Space are one and the same key */Object.defineProperty(KEYS,'f',{get:()=>KEYS.e});
const keysNew=()=>{ownKeys=NORMAL.some(([k])=>KEYS[k]!==k)};
{const m=saved.ks;if(m&&typeof m==='object'){const t=NORMAL.map(([k])=>typeof m[k]==='string'&&okKey(m[k])?m[k]:k);if(new Set(t).size===t.length)NORMAL.forEach(([k],i)=>{KEYS[k]=t[i]})}keysNew()}
const label1=k=>k===' '?'Space':k==='shift'?'Shift':k.toUpperCase(),KN=k=>label1(KEYS[k.toLowerCase()]??k);
/* a sentence that names keys, with the player's own keys in it */
const KT=t=>!ownKeys||typeof t!=='string'||t.length<2?t:t.replace(/(^|[^\w'’])(W A S D|WASD|[ERCTQH]|Shift)(?![\w'’])/g,(m,a,k)=>a+(/^W/.test(k)?['w','a','s','d'].map(KN).join(' '):KN(k))).replace(/(ress )([123])\b/g,(m,a,k)=>a+KN(k));
/* from the key on the keyboard to the game's normal key. A normal key that was moved away does nothing */
const realKey=e=>{const k=e.key.toLowerCase(),c=e.code||'';return CODES[c]||(/^Digit\d$/.test(c)?c[5]:/^[a-z]$/.test(k)||!/^Key[A-Z]$/.test(c)?k:c.slice(3).toLowerCase())};
/* walk with the mouse: a choice in Settings, off at first. A finger always walks by tapping */let mouseW=saved.mw===1;const tapWalks=e=>mouseW||e.pointerType==='touch'||e.pointerType==='pen'||coarse();
const keyOf=e=>{const k=realKey(e);for(const c in KEYS)if(KEYS[c]===k)return c;if(k==='f'||k===' '||k==='k')return'e';return k in KEYS?'':k};

let look=int(saved.k,0,11),sound=saved.s!==0,musOn=saved.m!==0,mode1=int(saved.d,0,2),tw1=saved.w===undefined?saved.r===undefined:saved.w===1,pick1=[0,1,2].map(i=>int(arr(saved.c,3)[i]??-1,-1,2)),S=null,mode='home',room=null,root=null,code='',host=false,meId='solo';
/* the dish this chef is making: 0 to 2, easiest first. mates see it, but it never changes the kitchen */
let pick=0,auto=true,chosen=false,game1=OPENMODES.includes(saved.o)?saved.o:OPENMODES[0];
let team=-1,teamT=0,joinT=0,seq=0,pend=[],lastQ=-1,lastG=0,lastSeenHost=0,sendT=0;
const me={x:136,y:122,d:0,m:0,w:-1},pos=new Map(),gone=new Map();
$('name').value=typeof saved.n==='string'?saved.n.slice(0,12):'';
let guide=saved.gl!==0,allT=saved.at!==0;
/* music takes turns: each cuisine, and the menu, moves on to its next track of three every time it comes up. The first one ever is random */
const after=n=>n%3+1,turnOf=[0,1,2,3].map(i=>int(arr(saved.t,4)[i]??1+Math.floor(Math.random()*3),1,3)); /* what plays next: Filipino, Korean, Japanese, menu */
const takeTrack=i=>{const n=turnOf[i];turnOf[i]=after(n);save();return n};
let menuTune=1;
const save=()=>{try{localStorage.setItem('cookino',JSON.stringify({n:$('name').value,k:look,s:sound?1:0,m:musOn?1:0,g:guide?1:0,d:mode1,o:game1,c:pick1,r:turn%600,v:used,t:turnOf,z:sizeN,gl:guide?1:0,at:allT?1:0,mw:mouseW?1:0,ks:ownKeys?KEYS:0,w:tw1?1:0,l:teach?0:1,a:[volM,volF]}))}catch{}};
const nick=v=>(typeof v==='string'?v.replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e]/g,'').trim().slice(0,12):'')||'Chef';
const mine=()=>({v:1,n:nick($('name').value||CHEF[look]),k:look,tm:team,tt:teamT,j:joinT,x:r2(me.x),y:r2(me.y),d:me.d,m:me.m,w:me.w,dp:(STN()?role:pick),tb:S?.gm===3&&S.ph==='p'?workO:-1,nx:hint?.st??-1,hl:helpR,hp:performance.now()<helpT?1:0,tj:G&&G.need&&!G.over?G.st:-1,hd:G&&(G.t==='grip'&&G.hold||G.t==='duo'&&G.kind==='grip')?G.st:-1,dj:G&&G.t==='duo'?[G.kind==='grip'?1:0,r2(G.T),G.own.join(''),G.tr]:null,ac:pend.slice(-8)});
function peers(){
 const own=asMe||mine(),L=!room?[{id:'solo',me:true,p:own}]:room.peers().filter(p=>p.kind==='viewer').map(p=>({id:p.peer,me:p.sameTab,p:p.sameTab?own:p.presence||{}})).filter(p=>(p.me||p.p.v===1)&&!isNpc(p.id));
 L.push(...bots.map(b=>({id:b.id,me:false,p:npcP(b)})));if(asBot)for(const p of L)p.me=p.id===asBot;return L}
let born=0; /* when this player opened the room, or 0 for someone who joined */
function publish(force){
 if(!room)return;const now=performance.now();if(!force&&now-sendT<(S&&S.ph!=='l'?70:250))return;sendT=now;
 const p=mine();if(host&&S){S.q++;p.g=pack(S)}else p.g=null;p.hs=host&&born?born:null;room.presence(p).catch(()=>{});
 root.presence({v:1,rm:host&&S&&S.ph==='l'?code:null,n:p.n,md:S?ONE()?0:S.md:2}).catch(()=>{})}

let netT=performance.now();
function step(){
 const now=performance.now(),dt=Math.min(1,(now-netT)/1000);netT=now;if(!S&&!room)return;
 const ps=peers(),by=new Map(ps.map(p=>[p.id,p]));
 if(room){const m=ps.find(p=>p.me);if(m)meId=m.id;
  /* follow the newest host */
  let best=null;for(const p of ps)if(!p.me&&p.p.g){const e=int(p.p.g.e,1,1e6),hs=num(p.p.hs,0,1e15);if(!best||e>best.e||(e===best.e&&(hs<best.hs||(hs===best.hs&&p.id<best.id))))best={e,hs,id:p.id,g:p.p.g}}
  if(best){
   if(host&&(best.e>S.e||(best.e===S.e&&(best.hs<born||(best.hs===born&&best.id<meId))))){if(born&&Date.now()-born<60000){leave('Someone is already using the code '+code+'. Pick a different one.');return}host=false}
   if(!host){lastSeenHost=now;const q=best.id+best.g.q;if(q!==lastG){lastG=q;const n=unpack(best.g);if(n){const was=S;S=n;bots=n.B;TH=THEMES[S.th];CS=S.cs;GM=S.gm;const a=S.P[meId]?.a||0;pend=pend.filter(x=>x[0]>a);if(!was||was.ph!==S.ph)phase(was?.ph);for(const x of pend)act(S,meId,x[1],x[2],x[3])}}}}
  else if(!host&&now-lastSeenHost>(S?4500:25000)){
   if(!S){leave('Could not find that kitchen. Check the code, and ask the host to keep their page open.');return}
   const next=ps.filter(p=>S.P[p.id]&&!isNpc(p.id)).sort((a,b)=>a.id<b.id?-1:1)[0]||ps.find(p=>!isNpc(p.id));
   if(next&&next.me){host=true;S.e++;}}
 }else host=true;
 if(!S)return;TH=THEMES[G?.th??S.th];CS=S.cs;GM=S.gm;
 /* someone who joins during a match goes to the team with fewer players */
 if(room&&team<0&&'cpbv'.includes(S.ph)&&!S.P[meId]){const n=[humans(0).length,humans(1).length],t=!ONE()&&n[1]<n[0]?1:0;if(n[t]<S.md){team=t;teamT=Date.now()}}
 if(host){
  if(S.ph==='l'){const want=ps.filter(p=>p.p.tm===0||p.p.tm===1).sort((a,b)=>num(a.p.tt,0,1e15)-num(b.p.tt,0,1e15)),P=Object.create(null),n=[0,0];for(const p of want){const t=ONE()?0:p.p.tm;if(n[t]<S.md){n[t]++;P[p.id]={t,h:'',a:maxAct(p)}}}S.P=P}
  else{
   for(const id in S.P){if(by.has(id))gone.delete(id);else{if(!gone.has(id))gone.set(id,now);if(now-gone.get(id)>3000){delete S.P[id];gone.delete(id)}}}
   if(room&&S.ph!=='e')for(const p of ps){const t=ONE()&&p.p.tm===1?0:p.p.tm;if((t===0||t===1)&&!S.P[p.id]&&!isNpc(p.id)&&humans(t).length<S.md)S.P[p.id]={t,h:'',a:maxAct(p)}}
   if(S.ph!=='e')staff();
   for(const p of ps){const q=S.P[p.id];if(!q||p.me)continue;for(const a of arr(p.p.ac,8)){const n=int(arr(a,2)[0],0,1e9);if(n>q.a){act(S,p.id,int(arr(a,2)[1],0,MW*MH-1),int(arr(a,4)[2]??0,0,31),num(arr(a,4)[3],0,1));q.a=n}}}}}
 const ph=S.ph;tick(S,dt,host,id=>id===meId?me.w:int(by.get(id)?.p.w,-1,MW*MH-1));if(S.ph!==ph)phase(ph);
 if(host&&bots.length)npcs(dt);
 publish()}
const maxAct=p=>p.me?seq:arr(p.p.ac,8).reduce((m,a)=>Math.max(m,int(arr(a,2)[0],0,1e9)),0);

function phase(was){
 closeGame();closeLarder();helpT=0;loadT=0;aim=null;
 /* a new kitchen: the host picks its track, and everyone else moves their own turn along to match */
 if(S.ph==='c'||S.ph==='b'){const cu=THEMES[S.th].cu;if(host)S.mu=takeTrack(cu);else{turnOf[cu]=after(S.mu);save()}if(host&&S.ph==='c')S.tu=1+Math.floor(Math.random()*3)}
 if(S.ph==='l'&&!host){menuTune=S.mm;turnOf[3]=after(S.mm);save()}
 if(S.ph==='c'||S.ph==='b'||(S.ph==='p'&&was!=='c'&&was!=='b')){pend=host?[]:pend;const mates=humans(S.P[meId]?.t),i=Math.max(0,mates.indexOf(meId));me.x=STN()?homeX(role):S.gm===3?136:[136,184,88][i]||136;if(STN()&&S.ph==='c'){GM=S.gm;role=i%PO().length;me.x=homeX(role)}if(host)settle();me.y=122;me.d=0;me.w=-1;pos.clear();seen=null}
 if(S.ph==='p'&&was==='c')beep([660,880],.09);
 if(S.ph==='c'){callKey='';pick=0;auto=true;chosen=false;pend=[]}if(S.ph==='b'){auto=true;chosen=false;me.w=-1;sfx('whoosh')}
 if(S.ph==='p'&&was==='b')beep([660,880],.09);
 mode=S.ph==='l'?'lobby':S.ph==='e'?'end':'play';ui();guiBtn()}
function start(){if(!host||!S)return;mixDf=S.gm===3?S.df:-1;const P=S.P,e=S.e,q=S.q,n=newState(S.md,S.df,Math.floor(Math.random()*1e9),(S.gm>3?rMix:nextMix)(S.pk),S.pk,S.gm);n.tw=S.tw;if(S.gm===4)n.t=DAYLEN[0];n.P=P;for(const i in P){P[i].h='';P[i].q=[0,0];P[i].st=[0,0,0,0,0,0,0]}n.e=e;n.q=q;n.ph='c';n.np=S.np;n.tk=S.tk;S=n;if(n.gm===4)S.cd=SHOPT;if(n.gm===3)S.cd=FWAIT+4;if(n.gm===5||n.gm===6){S.cd=.3;TH=THEMES[S.th]}bots=[];staff();if(n.gm===3){TH=THEMES[n.th];stock(n)}phase('l');publish(true)}
/* a surprise round uses all three cultures, one for each stage. Each stage draws three of its five dishes, never the same three twice running */
const PERM=[[1,2,0],[2,0,1],[0,1,2],[1,0,2],[2,1,0],[0,2,1]];let turn=int(saved.r,0,999),used=Array.from({length:9},(_,i)=>int(arr(saved.v,9)[i]??-1,-1,7));
let mixDf=-1;const setsFor=(i,df)=>df<0?[0,1,2,3,4,5,6,7]:i===7?[[0],[2,4],[6,7]][df]:[[0,1],[2,3,4,5],[6,7]][df],nextMix=pk=>{const o=PERM[turn++%6],m=pk.map((p,c)=>{const i=(p>=0?p:o[c])*3+c,A=setsFor(i,mixDf);let v=A[Math.floor(Math.random()*A.length)];if(v===used[i]&&A.length>1)v=A[(A.indexOf(v)+1)%A.length];used[i]=v;return i*8+v});save();return m};
/* a match on this computer. foes: 0 to play alone, or 1 to 3 for a match with NPCs of that size */
let foes=0;
function solo(n=foes){foes=n;mixDf=game1===3?mode1:-1;room=null;code='';host=true;meId='solo';team=0;S=newState(n||1,mode1,Math.floor(Math.random()*1e9),(game1>3?rMix:nextMix)(pick1),pick1,game1);S.tw=game1===3&&tw1?1:0;S.np=n>1?1:0;S.P.solo={t:0,h:'',a:seq,q:[0,0]};bots=[];staff();S.ph='c';S.cd=game1===3?FWAIT+4:11;if(S.gm===5||S.gm===6){S.cd=.3;TH=THEMES[S.th]}if(S.gm===4){S.cd=SHOPT;S.t=DAYLEN[0]}if(S.gm===3){TH=THEMES[S.th];stock(S)}phase('l')}
async function enter(c,make,md){
 if(!root){say('Online rooms are not available here. You can still cook alone or with NPCs.',1);return}
 save();say(make?'Opening the kitchen door…':'Looking for that kitchen. This can take up to 20 seconds…');
 try{room=await root.join('ck-'+c.toLowerCase())}catch(e){room=null;say('Could not reach that room. Try again in a moment.',1);return}
 code=c;joinT=Date.now();born=make?joinT:0;pend=[];lastG=0;team=make?0:-1;teamT=Date.now();lastSeenHost=performance.now();
 host=!!make;S=make?newState(game1>4||game1===3&&tw1?3:md,mode1,1,undefined,[...pick1],game1):null;if(S){S.tw=game1===3&&tw1?1:0;S.mm=menuTune;S.np=1;S.tk=1}bots=[];if(make){mode='lobby';ui()}publish(true)}
function leave(m){if(mode==='play'||mode==='end')menuTune=takeTrack(3);else if(S)menuTune=S.mm;closeGame();bots=[];const r=room;room=null;if(r)r.leave().catch(()=>{});if(root)root.presence({rm:null}).catch(()=>{});S=null;host=false;team=-1;pend=[];code='';meId='solo';mode='home';ui();say(m||'',!!m)}
const say=(t,bad)=>{$('msg').textContent=t;$('msg').className='note'+(bad?' err':'')};
const CODE=/^[A-Z0-9]{3,10}$/,tidy=v=>String(v).toUpperCase().replace(/[^A-Z0-9]/g,'');
const newCode=()=>String(Math.floor(10000+Math.random()*90000));

