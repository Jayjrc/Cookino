/* ───────── the guide: works out the next useful thing for this player and says it in plain words ───────── */
let hint=null;const spots={};
/* every station a chef can stand next to */
const stations=()=>spots[TH.no+'.'+GM+(NEWK()?'n':'')+(S?.md>1?2:1)+(GM===4?rKey():'')+DUO()+(SPLIT()?'s'+S.mv:'')]??=Array.from({length:MW*MH},(_,st)=>({st,x:st%MW,y:Math.floor(st/MW)})).map(o=>({...o,ty:at(o.x,o.y),sd:[[1,0],[-1,0],[0,1],[0,-1]].reduce((m,[a,b])=>at(o.x+a,o.y+b)==='.'?m|1<<(o.x+a>WALL?0:1):m,0)})).filter(o=>o.ty!=='.'&&o.ty!=='|'&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>o.x+a>=0&&o.x+a<MW&&o.y+b>=0&&o.y+b<MH&&at(o.x+a,o.y+b)==='.'));
const plain=k=>nameOf(k).replace(/^(chopped|shaved|whisked|shaped|marinated|breaded|minced|diced) /,''),list=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
const dishNow=()=>TH.menu[pick]||TH.menu[0];
/* ───────── teamwork in Normal ───────── */
let helpR=-1,helpT=0; /* helpR: the teammate's dish this chef is lending a hand with. helpT: until when this chef is calling for help */
const mates=t=>peers().filter(q=>!q.me&&S.P[q.id]?.t===t),short=q=>nick(q.p.n).replace(/^NPC /,'');
/* the job a teammate on this same dish is walking to. Only one of the two gives way, and nobody waits for a chef who stands still */
const claims=new Map();
function claimOf(q){
 const c=int(q.p.nx,-1,MW*MH-1),d=int(q.p.hl,-1,2);if(c<0||q.id>=meId||!SPLIT()&&(d>=0?d:int(q.p.dp,0,2))!==pick||S.P[q.id].h||q.p.w>=0||STN())return -1;
 const x=Math.round(num(q.p.x,0,999)/6)+'.'+Math.round(num(q.p.y,0,999)/6),o=claims.get(q.id),now=performance.now();if(!o||o.x!==x){claims.set(q.id,{x,at:now});return c}return now-o.at<4000?c:-1}
/* ───────── one thing at a time: a single instruction at the top, a checklist in pictures, a glow on the thing to use, and the key beside the chef ───────── */
/* how long to wait for a teammate before the guide says to do their part yourself */
const PATIENT=9;let waitTxt='',waitT=0;
/* nothing left to do for this dish in this half: point to another table with work for this half, or say who we are waiting for */
let probing=false;
const waitingFor=(j,who)=>{const v=S.P[meId].t,cook=sideOf(me.x)===1,r=TH.menu[pick],k=S.T[v].k[j.st],t=at(j.st%MW,Math.floor(j.st/MW)),pic=crate(t)||(k?TH.cook[t]?.[k.i]||k.i:''),food=pic&&pic!==BURNT?plain(pic[0]===PLATE?pic.slice(1,2):pic[0]):'food';
 if(probing)return{st:-1,key:'',txt:''};if(S.tut)return null;
 const by=crewMap(v).by,L=[...S.T[v].o].filter(o=>o.r!==pick&&tableOf(o)).sort((a,b)=>(by.get(a.n).length>0)-(by.get(b.n).length>0)||a.t-b.t);
 for(const o of L){const keep=[pick,aim];pick=o.r;probing=true;let g;try{g=crew()}finally{[pick,aim]=keep;probing=false}if(g&&g.st>=0&&g.r===TH.menu[o.r]&&!farSide(g))return{st:-1,key:'',press:o.r,pic:PLATE+TH.menu[o.r].k,txt:(cook?'While you wait, press ':'Your part is done! Press ')+tableOf(o)+' for table '+tableOf(o)}}
 if(waitTxt!==j.txt){waitTxt=j.txt;waitT=S.t}if(waitT-S.t>PATIENT)return null;
 return{st:-1,key:'',pic:cook?pic:PLATE+r.k,txt:TALK()?cook?'Ask your team for the '+food:'Your part is done! Tell your team it is there':'Waiting for '+who+' to '+(cook?/^(Chop|Shave|Whisk|Shape|Marinate|Bread)/.test(j.txt)?j.txt.replace(/^./,c=>c.toLowerCase()):'send over the '+food:'cook the '+r.n[0].toLowerCase()+r.n.slice(1))}};
function hintPic(h){const p=S.P[meId],T=S.T[p.t];let k=h.pic??h.ing;if(k==null){if(h.st<0)return'';const ty=at(h.st%MW,Math.floor(h.st/MW)),s=T.k[h.st];if(h.kd)return'';k=p.h||(ty==='D'?DRINK:crate(ty)||(s?TH.cook[ty]?.[s.i]||s.i:''))}
 if(!k||k===BURNT)return'';if(k===DRINK)return bigIcon(k);if(k[0]===PLATE)return TH.menu.some(r=>r.k===k.slice(1))?bigIcon(k):k[1]?bigIcon(k[1]):'';return bigIcon(k[0])}
/* every step of a dish as a picture, and whether it is done */
function checks(r,T,t,nth=1){const C=cooks(r),K=T.k,held=Object.values(S.P).filter(p=>p.t===t).map(p=>p.h),items=[...Object.values(K).map(s=>s.i),...held].filter(i=>i&&i!==BURNT&&i!==DRINK&&(i[0]!==PLATE||sub(i.slice(1),r.k))),
  many2=(d,g)=>items.filter(i=>i.includes(d)).length+Object.keys(K).filter(st=>{const ty=at(st%MW,Math.floor(st/MW));return TH.cook[ty]?.[K[st].i]===d&&K[st].g>=g}).length+C.filter(c=>c.c.includes(d)).reduce((m,c)=>m+many2(c.d,0),0),cooked=(d,g)=>many2(d,g)>=nth,out=[],
  part=(x,d)=>{const w=TH.ing[x.toUpperCase()]?.cut;out.push([x,plain(x),(d?many2(d,0):0)+items.filter(i=>i.includes(x)&&!(d&&outOf(i)===d)).length>=nth,x===x.toUpperCase()?'Get':VERB[w||'chop'][0]])};
 for(const{ty,c,d}of C){for(const x of c)if(!digit(x))part(x,d);out.push([d,TH.out[d].say,cooked(d,1),ty==='B'||ty==='W'?/skewers/.test(TH.out[d].n)?'Skewer':'Wrap':{O:'Boil',N:'Fry',S:'Steam',Y:'Fry',H:'Grill',K:'Bake',J:'Griddle',M:'Mix',C:'Chill'}[ty]])}for(const x of r.k)if(!digit(x))part(x);if(r.k.length>1)out.push([PLATE+r.k,'Put it all on the plating table',items.filter(i=>i===PLATE+r.k).length>=nth,'Plate']);out.push(['V','Serve it',false,'Serve']);return out}
let topKey='';
function topBar(T,v,goal,ord){
 const e=$('tip');e.classList.toggle('busy',!!G);const here=document.hasFocus()||coarse(),on=S.ph==='p'&&S.P[meId],h=on&&here&&!G&&glowOn()?hint:null,far=h&&farSide(h),tb=ord?tableOf(ord):0;let txt,pic='',tag='';
 if(!here)txt='Click the game to use your keyboard';else if(!on){const keep=noteT;noteT=0;txt=tip()[1];noteT=keep}else if(G)return;else if(h){txt=far&&!h.kd?'Go to '+(h.side?'the cooking side':'the prep side'):h.txt.replace(/^Bring over/,'Pick up');pic=hintPic(h)}else if(ord){txt=goal.n+', table '+tb+(GM===3&&!glowOn()?'. Press H to see what to do':'');pic=bigIcon(PLATE+goal.k)}else txt='Get ready for the next order';
 {const m=h&&/^Help (.+?): (.)(.*)$/.exec(txt),hs=h&&h.st>=0?h.hs>=0?h.hs:helpSeat():-1;if(m)txt=m[2].toUpperCase()+m[3];if(hs>=0&&hs!==role&&STN()){const q=atSeat(hs)[0];tag='Helping '+(q?short(q):'out')+seatName(hs)}}const rank=o=>o===(pinned()||(NRM()?ord:null))?0:1,rows=on&&here&&allT&&!S.tut&&(GM!==3||S.df<2||stepOn())?[...T.o].filter(o=>tableOf(o)).sort((a,b)=>rank(a)-rank(b)||tableOf(a)-tableOf(b)).map((o,i,A)=>[o,checks(TH.menu[o.r],T,v,A.slice(0,i+1).filter(q=>q.r===o.r).length)]):[],L=on&&goal&&ord&&guideOn()&&(S.tut||GM!==3||S.df<2||stepOn())?checks(goal,T,v):[],cur=L.findIndex(q=>!q[2]),k=JSON.stringify([txt,tag,pic.length,h?.pic,goal?.n,tb,L.map(q=>q[2]?1:0),cur,TH.no,allT,rows.map(([o,l])=>[o.n,o.r,tableOf(o),l.map(q=>q[2]?1:0).join('')])]);if(k===topKey)return;topKey=k;
 const now=el('div','now');if(pic){const p=new Image;p.src=pic;p.alt='';now.append(p)}now.append(el('b','',txt));e.className=(h?'lead':'')+(L.length?' has':'')+(rows.length?' all':L.length&&!S.tut?' one':'');e.replaceChildren(...(tag?[el('span','htag',tag)]:[]),now);
 if(L.length){const c=el('div','ck');c.append(el('span','nm'+(h?'':' dn'),goal.n+(tb?', table '+tb:'')));if(!h&&cur>=0)c.append(el('span','nm sn','Step '+(cur+1)+' of '+L.length));L.forEach(([x,t,d,w],i)=>{const s=el('i',(d?'ok':'')+(i===cur?' cur':''));s.title=t;{const p=new Image;p.src=bigIcon(x==='V'?PLATE+goal.k:x);p.alt=t;s.append(p,el('u','',w))}c.append(s)});e.append(c)}
 if(rows.length){const b=el('div','tabs');for(const[o,l]of rows){const r=TH.menu[o.r],w=l.findIndex(q=>!q[2]),d=el('div','tr'+(o===ord?' me':''));d.onclick=()=>pickTable(tableOf(o)-1);d.title='Press '+tableOf(o)+' to keep this table at the top';d.append(el('b','tn',tableOf(o)),el('span','dn2',r.n));const st=el('span','sts');l.forEach(([x,t,f,vb],i)=>{const s=el('i',(f?'ok':'')+(i===w?' cur':'')),p=new Image;p.src=bigIcon(x==='V'?PLATE+r.k:x);p.alt=t+(f?', done':'');s.title=t;s.append(p);if(i===w)s.append(el('u','',vb));st.append(s)});d.append(st);b.append(d)}e.append(b)}
 if(on&&here&&!S.pr&&(L.length||rows.length)){const b=el('button','tkey',allT?'T: show table '+tableOf((pinned()||ord||rows[0]?.[0]))+' big':'T: all tables');b.onclick=e=>{e.stopPropagation();showAll()};e.append(b)}
 tipSpot()}
let pinN=-1;
/* the table this chef put at the top with 1, 2 or 3 */
const pinned=()=>{const p=S?.P[meId];if(!p||S.ph!=='p'||S.tut&&S.gm!==3)return null;const o=S.T[p.t].o.find(o=>o.n===pinN);return o&&(STN()||o.r===pick)?o:null},pinFirst=L=>{const o=asBot?null:pinned();return o&&L.includes(o)?[o,...L.filter(q=>q!==o)]:L};
const showAll=()=>{const p=S?.P[meId];if(allT&&p&&S.ph==='p'&&STN()&&!pinned()){const o=myOrder()||S.T[p.t].o.find(o=>tableOf(o));if(o)pinN=o.n}allT=!allT;topKey='';save();$('world').focus({preventScroll:true})};
/* the target glows, and a ring spreads from it so that it is easy to find. If it is in the other half, the door glows instead */
function glowSpot(now){trashGlow(now);if(!glowOn()||glowNo&&nPlay()||hint&&trashOpen()&&at(hint.st%MW,Math.floor(hint.st/MW))==='X'||!hint||hint.st<0||G)return;let st=hint.st;if(farSide(hint)){st=-1;for(let y=0;y<MH;y++)if(at(WALL,y)==='|')st=y*MW+WALL;if(st<0)return}
 const fr=S.gm===3&&'RG'.includes(at(st%MW,Math.floor(st/MW))),[s1,w1,h1]=S.gm===3&&(fr||crate(at(st%MW,Math.floor(st/MW))))?spotBox(st):[st,1,1],bd=S.gm===3&&!fr&&wild(crate(at(st%MW,Math.floor(st/MW))))?.[0]==='crop'?bedAt(s1%MW,Math.floor(s1/MW)):[0,0],X=(ox+OX+s1%MW*16+bd[0]+(bd[0]?1.5:0))*hi,Y=(oy+OY+Math.floor(s1/MW)*16-(fr?20:bd[0]?1:3)+bd[1])*hi,w=w1*16*hi,h=(fr?36:h1*16+2)*hi,b=calm?.6:.5+.5*Math.sin(now/210);cx.save();cx.lineJoin='round';
 for(const[p,a]of[[5,.16],[3.4,.24],[2,.4]]){cx.globalAlpha=a*(.6+b*.4);cx.strokeStyle='#ffe23a';cx.lineWidth=p*2*hi;cx.strokeRect(X,Y,w,h)}cx.globalAlpha=1;cx.strokeStyle='#43230f';cx.lineWidth=3.2*hi;cx.strokeRect(X,Y,w,h);cx.strokeStyle=b>.5?'#ffffff':'#ffe23a';cx.lineWidth=1.7*hi;cx.strokeRect(X,Y,w,h);
 if(!calm){const u=now/1300%1;cx.globalAlpha=(1-u)*.8;cx.strokeStyle='#fff3a0';cx.lineWidth=1.6*hi;const r=u*17*hi;cx.strokeRect(X-r,Y-r,w+r*2,h+r*2)}cx.restore()}
/* the key to press, right beside the chef */
function keyBubble(now,d){if(S.ph!=='p'||!S.P[meId]||G||!document.hasFocus()&&!coarse())return;let[k,t]=tip();const noted=now<noteT;if(!k&&!noted)return;
 const f=16*d,good=k&&hint&&hint.st===target&&!farSide(hint);if(good&&/^(Pass|Bring)/.test(hint.txt))t='Pass it';cx.save();cx.textBaseline='middle';cx.textAlign='left';cx.font=`700 ${f}px ${FONT}`;const cap=k?coarse()?k==='F'?'Cook':'Grab':KN(k):'',cw=cap?Math.max(f*1.5,cx.measureText(cap).width+f*.8):0,tw=cx.measureText(t).width,w=cw+tw+f*(cap?1.5:1.1),h=f*2;
 let x=(ox+OX+me.x+11)*hi,y=(oy+OY+me.y-6)*hi;if(x+w>(ox+KW)*hi)x=(ox+OX+me.x-11)*hi-w;x=clamp(x,4*d,cv.width-w-4*d);
 cx.fillStyle='#43230f';cx.beginPath();cx.roundRect(x-3*d,y-h/2-3*d,w+6*d,h+6*d,8*d);cx.fill();cx.fillStyle=good?'#ffe27a':noted?'#ffd9c8':'#fffaf0';cx.beginPath();cx.roundRect(x,y-h/2,w,h,6*d);cx.fill();
 if(cap){cx.fillStyle='#43230f';cx.beginPath();cx.roundRect(x+f*.35,y-f*.78,cw,f*1.56,4*d);cx.fill();cx.fillStyle='#ffffff';cx.textAlign='center';cx.fillText(cap,x+f*.35+cw/2,y+f*.05);cx.textAlign='left'}cx.fillStyle='#3a1c0b';cx.fillText(t,x+cw+f*(cap?.85:.55),y+f*.05);cx.restore()}

/* ───────── the order list, for every player: who is waiting, for what, and who leaves first ───────── */
let ordKey='';const hdUrl={},bigIcon=k=>hdUrl[TH.id+k+(GM===3?'f':'')]??=(k===DRINK?hdDrink():k[0]===PLATE?hdDish(k):hdFood(k)).toDataURL();
const tableOf=o=>seats.findIndex(s=>s.n===o.n&&s.st!=='idle')+1,secs=t=>{const s=Math.max(0,Math.ceil(t));return s<60?s+'s':Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
function orderList(T,v){
 const box=$('orders'),on=S.ph==='p',L=on?[...T.o].sort((a,b)=>a.t-b.t):[],crew=on&&NRM()&&!TALK()&&mates(v).length?crewMap(v).by:null,mineN=myOrder()?.n,
  k=TH.no+'|'+L.map(o=>[o.n,tableOf(o),o.w,o.g,o.n===mineN].join()).join('|')+S.ph+'/'+(on?T.dk.map(o=>o.n+'.'+tableOf(o)).join():'');
 if(k!==ordKey){ordKey=k;const h=document.createElement('b');h.className='oh';h.textContent=L.length||on&&T.dk.length?'Tables waiting':on?'No tables waiting':'Get ready';
  box.replaceChildren(h,...L.map((o,i)=>{const r=TH.menu[o.r],b=el('button','od'+(i?'':' hot')+(o.n===mineN?' mine':'')),pic=new Image,top=el('span','ot');pic.src=bigIcon(PLATE+r.k);pic.alt='';top.append(el('i','',tableOf(o)?'Table '+tableOf(o):'New table'),el('em','',i?'':'Most urgent'));
   const tx=el('span','on');tx.append(el('b','',S.gm?r.n:'Any dish'),el('span','om'));if(o.w===1){const d=el('span','ow');const p=new Image;p.src=icon(DRINK);p.alt='';d.append(p,'wants a drink');tx.append(d)}
   const bar=el('span','ob');bar.append(el('i'));b.append(top,pic,tx,bar,el('span','ok'));b.dataset.n=o.n;b.onclick=()=>{if(S.gm===3&&tableOf(o))pickTable(tableOf(o)-1);else if(NRM())choose(o.r);$('world').focus({preventScroll:true})};return b}),...(on?T.dk:[]).map(o=>{const b=el('div','od dkr'),pic=new Image,top=el('span','ot'),tx=el('span','on'),bar=el('span','ob');pic.src=bigIcon(DRINK);pic.alt='';top.append(el('i','',tableOf(o)?'Table '+tableOf(o):'Table'),el('em','','Has the food'));tx.append(el('b','',TH.drink.n),el('span','om','Still wants a drink'));bar.append(el('i'));b.append(top,pic,tx,bar);b.dataset.k=o.n;return b}))}
 for(const b of box.querySelectorAll('.dkr')){const o=T.dk.find(o=>o.n===+b.dataset.k);if(o)b.querySelector('.ob i').style.width=clamp(o.t/o.m*100,0,100)+'%'}
 for(const b of box.querySelectorAll('.od:not(.dkr)')){const o=T.o.find(o=>o.n===+b.dataset.n);if(!o)continue;const q=o.t/o.m,m=(o.gt>0?'Party bonus: '+Math.ceil(o.gt)+'s left':(q<.25?'Leaving in ':'Leaves in ')+secs(o.t)),e=b.querySelector('.om');if(e.textContent!==m)e.textContent=m;b.classList.toggle('late',q<.25);b.classList.toggle('slow',q>=.25&&q<.5);b.querySelector('.ob i').style.width=clamp(q*100,0,100)+'%';
  const who=crew?.get(o.n)||[],w=b.querySelector('.ok');if(mateRows(w,o,v))continue;const t=(o.g?'Party! ':'')+(crew?who.length?who.map(q=>q.me?'You':short(q)+(doing(q)?': '+doing(q):'')).join(', '):'Nobody on it yet':'');if(w.textContent!==t)w.textContent=t}}
/* who is working on a table, with a face, a name and what they do right now */
const onTable=(o,v)=>S.gm===3&&STN()?peers().filter(q=>S.P[q.id]?.t===v&&int(q.p.tb??-1,-1,9999)===o.n):null;
function mateRows(w,o,v){const L=onTable(o,v);if(!L)return false;const pin=pinned()?.n===o.n,i=tableOf(o),many=mates(v).length>0,R=L.map(q=>[int(q.p.k,0,11),q.me?'You':short(q),q.me?'':doing(q)]);crewMap(v);
 const k=JSON.stringify([R,pin,i,many,L.map(q=>q.hue)]);if(w.dataset.k===k)return true;w.dataset.k=k;w.classList.add('mts');const e=w.parentNode.querySelector('.ot em');if(i&&many){e.className='hp1'+(pin?' on':'');e.textContent=pin?'You help here':'Press '+i+' to help'};
 w.replaceChildren(...R.map(([f,n,t],j)=>{const r=el('span','mt'),c=el('b','',n);c.style.background=L[j].me?'#ffd84f':L[j].hue||'#8fdcff';r.append(face1(f),c,el('u','',t));return r}),...(R.length||!many?[]:[el('span','mt no','Nobody is on this table')]));return true}
/* 1, 2 and 3 pick the order at that table */
function pickTable(i){if(FEA()){if(zC()===2&&S.Z.p===1&&!G)jOpenB(i);return}if(ADV())return aKey(String(i+1));if(S?.gm===3&&(S.ph==='c'||S.ph==='b'))return fPick(i);if(STN()&&S.ph!=='p')return;if(S.gm===3&&S.ph==='p'&&S.P[meId]){const e=nTables(S.T[S.P[meId].t]).find(e=>e.i===i);if(!e){flash('Nobody is waiting at table '+(i+1));return}pinN=e.n;pinBy='key';tcKey='';sfx('ui_tap',.3);if(NRM()&&e.r&&pick!==e.o.r&&!G){pick=e.o.r;recKey=pickKey='';publish(true)}return}if(S.ph!=='p'||!S.P[meId]||!NRM()&&!STN()||S.tut)return choose(i);const o=S.T[S.P[meId].t].o.find(o=>tableOf(o)===i+1);if(o){topKey='';if(STN()){pinN=allT&&pinN===o.n?-1:o.n;if(allT)flash(pinN<0?'No table picked now':'Table '+(i+1)+' picked. Press T to see it big');return}pinN=o.n;if(o.r!==pick)choose(o.r)}else flash('Nobody is waiting at table '+(i+1))}

/* ───────── the recipe book. C opens it, turns the page and closes it after the last dish ───────── */
let book=-1,bookKey='',bookFirst=0;
function turnPage(){if(ADV()||FEA())return;if(mode!=='play'||!S||G)return;if(book<0){bookFirst=NRM()?pick:0;book=0}else if(++book>2)book=-1;bookKey='';sfx('ui_tap',.4)}
function drawBook(){
 const b=$('book'),i=book<0?-1:(bookFirst+book)%3,k=TH.no+'.'+i;b.hidden=i<0||mode!=='play';if(k===bookKey||i<0)return;bookKey=k;const r=TH.menu[i],C=cooks(r),rows=[],raw=[];
 const pics=(ks,...more)=>{const s=el('span','bp');for(const q of ks){const p=new Image;p.src=bigIcon(q);p.alt='';s.append(p)}s.append(...more);return s},row=(s,ks,t)=>{const l=el('li'),e=el('em','',s?s>1?'Serve':'Cook':'Prep'),w=el('span','bt');e.style.background=ZONE[s];w.append(e,t);l.append(pics(ks),w);rows.push(l)};
 const need=x=>{if(!digit(x)&&!raw.includes(x.toUpperCase()))raw.push(x.toUpperCase())},prep=x=>{if(!digit(x)&&x!==x.toUpperCase())row(0,[x.toUpperCase()],VERB[TH.ing[x.toUpperCase()].cut][0]+' the '+plain(x))};
 for(const{ty,c,d}of C){[...c].forEach(need);[...c].forEach(prep);row(1,[...c],STN1[ty][0].toUpperCase()+STN1[ty].slice(1)+': '+list([...c].map(plain))+'. '+TH.out[d].say)}
 [...r.k].forEach(need);[...r.k].forEach(prep);if(r.k.length>1)row(1,[...r.k],'Plating table: '+list([...r.k].map(plain)));row(2,[PLATE+r.k],'Take it to Serve');
 const head=el('div','bh'),p=new Image,t=el('div');p.src=bigIcon(PLATE+r.k);p.alt='';t.append(el('b','',r.n),el('span','','Recipe '+(i+1)+' of 3, '+worth(r)+' points'));head.append(p,t);
 const n=el('div','bn');for(const x of raw){const s=el('span'),p=new Image;p.src=bigIcon(x);p.alt='';s.append(p,el('span','',plain(x)));n.append(s)}
 const ol=el('ol');ol.append(...rows);const f=el('button','plain bf',book<2?'Next recipe (C)':'Close (C)');f.onclick=()=>{turnPage();$('world').focus({preventScroll:true})};b.replaceChildren(head,el('b','bl','You need'),n,el('b','bl','How to make it'),ol,f)}

/* ───────── calling for a second chef: an alarm, a banner and a two-person sign over the pot or pan ───────── */
let sosAt=0;
function sosBar(v,now){
 const q=S.ph==='p'&&S.P[meId]?needsHand(v):null,b=$('sos'),mineWait=G&&G.need&&G.fr,t=q?at(q.p.tj%MW,Math.floor(q.p.tj/MW)):'',k=q&&!(G&&G.kind==='grip')?short(q)+'|'+(STN1[t]||'board'):'';
 if(b.dataset.k!==k){b.dataset.k=k;b.hidden=!k;if(k){const[n,w]=k.split('|'),c=document.createElement('canvas');c.width=60;c.height=40;twoIcon(c.getContext('2d'),30,20,2);const x=el('div');x.append(el('b','',n+' needs you!'),el('span','','Two-player job. Run to the '+w+' and press F'));b.replaceChildren(c,x)}}
 if((k||mineWait)&&now-sosAt>(k?950:2400)){sosAt=now;if(k)chime('sos');else chime('waiting')}if(!k&&!mineWait)sosAt=0}
function twoSigns(now,d){const T=S.T[S.P[meId]?.t??0],L=peers().filter(q=>S.P[q.id]&&S.T[S.P[q.id].t]===T);for(const st in T.k){const ty=at(st%MW,Math.floor(st/MW)),s=T.k[st],call=L.find(q=>int(q.p.tj,-1,999)===+st),help=call&&L.some(q=>int(q.p.hd,-1,999)===+st);if(help||!call&&!(s.g<1&&heavy(ty,s.i)))continue;
  const z=(call?1.15:.62)*hi,b=call?Math.abs(Math.sin(now/170))*7*hi:0,x=(ox+OX+st%MW*16+8)*hi,y=(oy+OY+Math.floor(st/MW)*16+(call?21:14))*hi-b*(call?-1:1);cx.save();if(call){cx.globalAlpha=.35+.3*Math.abs(Math.sin(now/170));cx.fillStyle='#ffe23a';cx.beginPath();cx.arc(x,(oy+OY+Math.floor(st/MW)*16+6)*hi,20*hi,0,7);cx.fill();cx.globalAlpha=1}cx.imageSmoothingEnabled=false;const c=hdTool('two',60,40,(p,g)=>twoIcon(g,30,20,2));cx.drawImage(c,x-15*z*1.0,y-10*z,30*z,20*z);cx.restore()}}

