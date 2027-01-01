/* ===== Normal mode: one big table card at the top, the other tables as small circles =====
   Jay, Dec 28: 1, 2 or 3 opens a table. The card shows its own step, never the step of another table.
   Looking at a table is not the same as working on it: a face shows only where a chef holds the food or uses the station. */
const TCOL=['#d8432f','#3b74d4','#3f9a45'],nMode=()=>!!S&&mode==='play'&&S.gm===3,nPlay=()=>nMode()&&S.ph==='p'&&!!S.P[meId];
let pinBy='auto',autoAt=0,lastH=null,workO=-1,heldK='';
/* tables that have their food and only wait for a drink get a circle too */
const nTables=T=>[...T.o.map(o=>({o,n:o.n,i:tableOf(o)-1,r:TH.menu[o.r]})),...T.dk.map(o=>({o,n:o.n,i:tableOf(o)-1,dk:1}))].filter(e=>e.i>=0).sort((a,b)=>a.i-b.i);
const fromDish=(r,x)=>!!x&&[...x].every(c=>r.k.includes(c)||r.k.includes(c.toLowerCase())||cooks(r).some(q=>q.d===c||q.c.includes(c)||q.c.includes(c.toLowerCase())));
/* the order a piece of food belongs to: the open table first, then the one with the least time */
function foodOrder(T,k){if(!k||k===BURNT||k===DRINK)return-1;const L=[...T.o].filter(o=>fromDish(TH.menu[o.r],k[0]===PLATE?k.slice(1):k)).sort((a,b)=>(b.n===pinN)-(a.n===pinN)||a.t-b.t);return L.length?L[0].n:-1}
/* which table this chef is really busy with. It is sent to the others as tb */
function workTick(T){const p=S.P[meId],w=me.w,has=n=>n>=0&&(T.o.some(o=>o.n===n)||T.dk.some(o=>o.n===n));if(hint&&hint.st>=0)lastH={st:hint.st,n:hint.n??(hint.r?-1:pinN),dr:/drink/i.test(hint.txt)};
 if(p.h===heldK&&has(workO)&&(p.h||w>=0&&w===heldK.w))return;
 if(p.h){if(p.h!==heldK){heldK=p.h;const n=p.h===DRINK?(T.dk[0]||T.o.find(o=>o.w===1))?.n??-1:has(aim?.r&&lastH?.n)&&fromDish(TH.menu[T.o.find(o=>o.n===lastH.n)?.r]||TH.menu[0],p.h[0]===PLATE?p.h.slice(1):p.h)?lastH.n:foodOrder(T,p.h);workO=n}return}
 heldK='';if(w>=0||G){const st=w>=0?w:target,k=T.k[st]?.i||crate(at(st%MW,Math.floor(st/MW)));workO=lastH&&lastH.st===st&&has(lastH.n)?lastH.n:k&&k!==BURNT?foodOrder(T,k):-1}else if(!has(workO))workO=-1}
/* faces stay for three seconds after a chef stops, so they do not flicker */
const seenW=new Map();
function workers(v){const now=performance.now(),by=new Map();if(TALK())return by;for(const q of peers()){if(S.P[q.id]?.t!==v)continue;const busy=!!S.P[q.id].h||int(q.p.w,-1,999)>=0||q.me&&!!G,n=q.me?workO:int(q.p.tb??-1,-1,9999);if(busy&&n>=0&&S.P[q.id].h!==BURNT)seenW.set(q.id,{n,at:now});const s=seenW.get(q.id);if(s&&now-s.at<3000)by.set(s.n,[...(by.get(s.n)||[]),q])}return by}
/* there is always one open table. Nobody pressed a number: it is the one that needs a chef most, and it moves on when that table needs nothing from you */
function openTick(T,v){const L=nTables(T),cur=L.find(e=>e.n===pinN),now=performance.now(),to=(e,by)=>{pinN=e.n;pinBy=by;autoAt=now;if(NRM()&&e.r&&pick!==e.o.r&&!G){pick=e.o.r;recKey=pickKey=''}};
 if(!L.length){pinN=-1;pinBy='auto';return null}
 if(!cur){const by=workers(v),b=[...L].sort((a,b)=>(by.get(a.n)?.length>0)-(by.get(b.n)?.length>0)||(a.dk||0)-(b.dk||0)||a.o.t-b.o.t)[0];to(b,'auto');return b}
 if(pinBy==='auto'&&!G){const h=hint&&hint.st>=0?hint:null,dr=h&&/drink/i.test(h.txt)&&h.n==null,n=dr?T.dk[0]?.n:h?.n;if(!h||n==null||n===pinN||!L.some(e=>e.n===n))autoAt=now;else if(now-autoAt>500){const e=L.find(e=>e.n===n);to(e,'auto');return e}}
 return cur}
/* does the job of the guide belong to the open table */
const ownHint=(h,e)=>!!h&&h.st>=0&&!h.kd&&(S.P[meId]?.h===BURNT||(e.dk?/drink|^Make /i.test(h.txt)&&!h.r:h.n!=null?h.n===e.n:h.r?h.r===e.r:NRM()&&!/drink/i.test(h.txt)&&!h.txt.startsWith('Make '+nameOf(DRINK))));
let glowNo=false;
function cardOf(e,T,v){const L=nTables(T).filter(q=>!q.dk&&q.o.r===e.o.r&&q.n<=e.n);
 if(e.dk){const have=Object.values(T.k).some(s=>s.i===DRINK)||Object.values(S.P).some(p=>p.t===v&&p.h===DRINK),h=hint;return{ch:[[DRINK,'Make',have],[DRINK,'Bring',false]],txt:have?'Bring the drink to the server':'Make '+nameOf(DRINK),pic:bigIcon(DRINK),own:ownHint(h,e)}}
 const ch=checks(e.r,T,v,Math.max(1,L.length)),s=ch.find(q=>!q[2]),h=hint,own=ownHint(h,e);let txt,pic;
 if(own){txt=farSide(h)&&!h.kd?'Go to the '+(h.side?'cooking':'prep')+' side':h.txt.replace(/^Help .+?: (.)/,(m,c)=>c.toUpperCase()).replace(/^Bring over/,'Pick up');pic=S.P[meId]?.h===BURNT?'-':hintPic(h)}
 if(!txt){txt=/^[A-Z]/.test(s[1])?s[1]:s[3]+' the '+s[1];pic=bigIcon(s[0]==='V'?PLATE+e.r.k:s[0])}
 return{ch,txt,pic:pic||bigIcon(PLATE+e.r.k),own}}
const nFace=(q,cls='')=>{const s=el('span','nf '+cls);s.style.backgroundImage='url('+faces[int(q.p.k,0,11)]+')';s.style.setProperty('--z',STN()?ZONE[int(q.p.dp,0,2)]:'#f2b632');return s};
const ringC=q=>q<.25?'#e8321e':q<.5?'#f29a22':'#58b030';
let tcKey='';
function tableCards(T,v){const box=$('tc'),on=nPlay();document.body.classList.toggle('nc',nMode());document.body.classList.toggle('ncp',on);const away=on&&!document.hasFocus()&&!coarse();document.body.classList.toggle('ncf',away);
 if(!on){if(!box.hidden){box.hidden=true;tcKey=''}workO=-1;heldK='';glowNo=false;if(!nMode())$('bot').classList.remove('open');return}
 workTick(T);const e=openTick(T,v),L=nTables(T),by=workers(v),now=performance.now();
 const k0=sc/(devicePixelRatio||1),u=clamp(Math.min(innerHeight/810,(innerWidth-KPX-262)/752),.62,1.6);box.style.setProperty('--u',u.toFixed(3));box.style.left=Math.max(8,KPX)+'px';
 const c=e?cardOf(e,T,v):null;glowNo=!!(e&&pinBy==='key'&&hint&&hint.st>=0&&!hint.kd&&!c.own&&!S.P[meId].h);
 const k=JSON.stringify([TH.no,e?.n,c&&[c.txt,c.pic.length,c.ch.map(q=>q[2]?1:0)],L.map(q=>[q.n,q.i,q.dk,q.o.w,q.o.t/q.o.m<.25,(by.get(q.n)||[]).map(w=>[w.id,int(w.p.k,0,11),int(w.p.dp,0,2),!!w.p.hp])]),NRM()]);
 if(k!==tcKey){tcKey=k;box.hidden=false;const alone=peers().filter(q=>S.P[q.id]?.t===v).length<2;
  if(!L.length)box.replaceChildren(Object.assign(el('div','tcb tc0'),{textContent:'Get ready for the next order'}));
  else box.replaceChildren(...L.map(q=>{const w=by.get(q.n)||[],hot=q.o.t/q.o.m<.25,big=q===e||q.n===e.n&&!!q.dk===!!e.dk,b=el('button',(big?'tcb':'tcs')+(hot?' hot':'')),ring=el('span','tcr'),disc=el('span','tcd'),p=new Image,no=el('span','tcn',q.i+1);
   p.src=bigIcon(q.dk?DRINK:PLATE+q.r.k);p.alt=q.dk?TH.drink.n:q.r.n;disc.append(p);ring.append(disc);if(!q.dk&&q.o.w===1){const d=new Image;d.src=bigIcon(DRINK);d.alt='and a drink';d.className='tdr';ring.append(d)}no.style.background=TCOL[q.i];b.dataset.n=q.n;b.append(ring,no);b.title='Table '+(q.i+1)+': '+(q.dk?'a drink':q.r.n);b.onclick=()=>{pickTable(q.i);$('world').focus({preventScroll:true})};
   if(!big){if(w.length)b.append(Object.assign(el('span','tcf'),{}));if(w.length)w.slice(0,3).forEach(x=>b.lastChild.append(nFace(x,x.p.hp?'shk':'')));else if(!alone)b.append(el('span','tcq','?'));return b}
   const t=el('span','tct'),h=el('span','tch'+(c.txt.length>38?' s3':c.txt.length>18?' s2':'')),i=new Image,bar=el('span','tcp'),ft=el('span','tcx'),done=c.ch.filter(s=>s[2]).length;i.alt='';if(c.pic==='-')i.hidden=true;else i.src=c.pic;h.append(i,el('b','',KT(c.txt)));
   c.ch.forEach((_,n)=>bar.append(el('i',n<done?'ok':n===done?'cur':'')));ft.append(el('span','tcz','Step '+(done+1)+' of '+c.ch.length),el('span','tcl'),el('span','tcw'));const W=ft.lastChild;
   if(w.length){w.slice(0,3).forEach(x=>W.append(nFace(x,x.p.hp?'shk':'')));if(!alone)W.append(el('b','',w.map(x=>x.me?'You':short(x)).join(' + ')))}else if(!alone)W.append(el('span','tc?'.replace('?','o')),el('b','no','Nobody yet'));t.append(h,bar,ft);b.append(t);return b}))}
 for(const b of box.querySelectorAll('[data-n]')){const q=L.find(q=>q.n===+b.dataset.n);if(!q)continue;const f=clamp(q.o.t/q.o.m,0,1),r=b.querySelector('.tcr');r.style.background='conic-gradient('+ringC(f)+' '+Math.round(f*360)+'deg,#e2cfa8 0)';const l=b.querySelector('.tcl');if(l){const m=S.pr?'':secs(q.o.t)+' left'+(q.o.gt>0?', party '+Math.ceil(q.o.gt)+'s':'');if(l.textContent!==m)l.textContent=m;l.className='tcl'+(f<.25?' hot':'')}}}
/* the bar at the bottom: your station is yellow, and the Q key sits on the one you would go to next */
let nbKey='';
function stationBar(v){const box=$('nbar'),on=nPlay()&&STN();if(!on){if(!box.hidden){box.hidden=true;nbKey=''}}
 else{const M=mates(v),nx=(role+1)%PO().length,idle=LOAD[role]===0&&LOAD.some((n,i)=>i!==role&&n>0)&&!S.P[meId].h&&!G,k=JSON.stringify([role,S.md,look,idle,KN('Q'),coarse(),performance.now()<helpT,M.map(q=>[int(q.p.dp,0,2),int(q.p.k,0,11),!!q.p.hp])]);
  if(k!==nbKey){nbKey=k;box.hidden=false;box.replaceChildren(...PO().map(([n],i)=>{const b=el('button','nst'+(i===role?' on':'')+(i===nx?' nx':'')),f=el('span','nfs');if(i===nx&&!coarse())b.append(el('kbd',idle?'hop':'',KN('Q')));b.append(el('span','',n));if(i===role)f.append(nFace({p:{k:look,dp:i}},performance.now()<helpT?'shk':''));for(const q of M.filter(q=>int(q.p.dp,0,2)===i).slice(0,2)){f.append(nFace(q,q.p.hp?'shk':''));if(q.p.hp)b.classList.add('sos')}b.append(f);b.title=i===role?'Your station':'Go to '+n;b.onclick=()=>{if(i!==role)choose(i);$('world').focus({preventScroll:true})};return b}))}}
 const hb=$('nhelp'),show=nPlay()&&mates(v).length>0;if(hb.hidden===show)hb.hidden=!show;const t=performance.now()<helpT?'Stop asking for help (H)':'Ask for help (H)';if(hb.textContent!==t)hb.textContent=KT(t)}
$('nmenu').onclick=()=>{const o=$('bot').classList.toggle('open');$('nmenu').setAttribute('aria-expanded',o);$('world').focus({preventScroll:true})};
$('nhelp').onclick=()=>{askHelp();$('bot').classList.remove('open');$('world').focus({preventScroll:true})};
addEventListener('pointerdown',e=>{if(!e.target.closest?.('#bot,#vol'))$('bot').classList.remove('open')});for(const i of['recb','vol2'])$(i).addEventListener('click',()=>$('bot').classList.remove('open'));
/* the dish and the number at each table */
function tableSigns(now){cx.save();cx.imageSmoothingEnabled=true;cx.imageSmoothingQuality='high';cx.textAlign='center';cx.textBaseline='middle';const rr=(x,y,w,h,r,c)=>{cx.fillStyle=c;cx.beginPath();cx.roundRect(x*hi,y*hi,w*hi,h*hi,r*hi);cx.fill()};
 seats.forEach((s,i)=>{const[sx,sy]=seatAt(i);{const y=sy+5.4;rr(sx-6.4,y,12.8,11.8,2.6,'#43230f');rr(sx-5.3,y+1.1,10.6,9.6,1.7,TCOL[i]);cx.font=`700 ${8*hi}px "Fredoka","Trebuchet MS",sans-serif`;cx.fillStyle='#fff';cx.fillText(i+1,sx*hi,(y+6.3)*hi)}
  const dk=s.dw&&s.st==='eat';if(!dk&&(s.st!=='wait'||now-s.at<900))return;const q=dk?clamp(s.dt||0,0,1):s.t,late=q<.25,own=s.n===pinN,beat=!calm&&late&&Math.floor(now/160)%2,w=28,h=20.6,x=Math.max(2,sx-w/2),y=sy-(own?43.5:42)+(beat?.6:0);
  rr(x-1,y-1,w+2,h+2,4.8,'#43230f');rr(x,y,w,h,4,late?(beat?'#ff9c84':'#ffd0c2'):own?'#ffe27a':'#fffaf0');if(dk)cx.drawImage(hdDrink(),(x+6.6)*hi,(y+.6)*hi,15*hi,19*hi);else{cx.drawImage(hdDish(PLATE+TH.menu[s.ask].k),(x+2)*hi,(y+.6)*hi,24*hi,24*120/152*hi);if(s.w===1)cx.drawImage(hdDrink(),(x+w-7.4)*hi,(y+h-10)*hi,7.4*hi,9.4*hi)}});cx.restore()}
/* ───────── the trash can. A finished dish needs E held for half a second, so nobody loses one by accident ───────── */
const trashOpen=()=>mode==='play'&&!!S&&S.P[meId]?.h===BURNT;let tHold=null;
const isDone=h=>!!h&&h[0]===PLATE&&TH.menu.some(r=>h===PLATE+r.k);
function trashE(){const p=S.P[meId];if(at(target%MW,Math.floor(target/MW))!=='X'||!isDone(p?.h))return false;tHold??={st:target,t:performance.now(),h:p.h};return true}
function trashTick(now){if(!tHold)return;if(S?.ph!=='p'||target!==tHold.st||S.P[meId]?.h!==tHold.h){tHold=null;return}if(now-tHold.t>500){tHold=null;if(send(target)==='bin')sfx('ingredient_pop')}}
for(const e of['keyup','pointerup','pointercancel','blur'])addEventListener(e,()=>{tHold=null});
function trashGlow(now){if(!trashOpen()||S.ph!=='p'||GM>4)return;for(let st=0;st<MW*MH;st++)if(at(st%MW,Math.floor(st/MW))==='X'){const x=(ox+OX+st%MW*16)*hi,y=(oy+OY+Math.floor(st/MW)*16-3)*hi,w=16*hi,h=18*hi,b=calm?.6:.5+.5*Math.sin(now/170);cx.save();cx.lineJoin='round';for(const[p,a]of[[5,.2],[3.2,.3],[1.8,.5]]){cx.globalAlpha=a*(.5+b*.5);cx.strokeStyle='#ff2a14';cx.lineWidth=p*2*hi;cx.strokeRect(x,y,w,h)}cx.globalAlpha=1;cx.strokeStyle='#5a0c04';cx.lineWidth=3*hi;cx.strokeRect(x,y,w,h);cx.strokeStyle=b>.5?'#ffb0a0':'#ff3a20';cx.lineWidth=1.6*hi;cx.strokeRect(x,y,w,h);cx.restore()}}
