/* ───────── menus ───────── */
function ui(){document.body.classList.toggle('adv',mode==='play'&&(S?.gm===5||S?.gm===6));document.body.classList.toggle('fea',mode==='play'&&S?.gm===6);$('adv').hidden=!(mode==='play'&&(S?.gm===5||S?.gm===6));if(S?.gm!==6)$('game').style.left='';zSt=zBarK=zOvK=zChK='';zZ=-1;if(!$('aci').src)$('aci').src=rPic('c').toDataURL();aSt=aBarK=aGoK=aOvK='';aZ=-1;
 $('menu').hidden=mode==='play';$('hud').hidden=mode!=='play';$('hud').classList.toggle('gm3',GM===3);document.body.classList.toggle('prac',mode==='play'&&!!S?.pr);{const q=$('tip').offsetParent;if(q)$('tip').style.setProperty('--kx',Math.round(KPX-q.getBoundingClientRect().left)+'px')}if(mode!=='play'){book=-1;$('sos').hidden=true;$('sos').dataset.k='';$('coachbox').hidden=true;tut=null}$('home').hidden=mode!=='home';$('lobby').hidden=mode!=='lobby';$('end').hidden=mode!=='end';key='';tkey='';lobKey='';
 $('rival').hidden=$('hb').hidden=!vs();$('menu').classList.toggle('fin',mode==='end');if(mode!=='end'){endAt=0;$('menu').classList.remove('wait')}else if(!endAt){endAt=performance.now();cue=0}
 if(mode==='play'){if(S.ph==='c')shown=-1;until=0;$('rlab').textContent=(S.P[meId]?.t===1?'Sunflower':'Blueberry')+' kitchen, live';$('world').focus({preventScroll:true})}
 if(mode==='end'){results();$('end').classList.toggle('duo',vs());$('again').disabled=!host;$('again').textContent=host?(room?'Back to lobby':'Play again'):'Waiting for the host'}
 menus()}
let lobKey='',openKey='';
/* the lobby says who just came in or left, with a sound, and how many people are here */
let lobbyIn=null,news='',newsT=0;
function whoCame(ps){
 const now=new Map(ps.map(p=>[p.id,nick(p.p.n)]));if(lobbyIn){for(const[i,n]of now)if(!lobbyIn.has(i)){news=n+' joined!';newsT=performance.now()+5000;chime('order');lobKey=''}for(const[i,n]of lobbyIn)if(!now.has(i)){news=n+' left';newsT=performance.now()+4000;sfx('ui_back',.5);lobKey=''}}lobbyIn=now;
 const max=ONE()?S.md:S.md*2,on=performance.now()<newsT,names=[...now].map(([i,n])=>i===meId?n+' (you)':n),t=(on?news+'  ':'')+(ps.length===1?'Only you here so far. Send the invite to your friends':ps.length+' of '+max+' players here: '+names.join(', '));
 const e=$('here'),u=ps.filter(p=>!S.P[p.id]).map(p=>nick(p.p.n)),w=host?u.length?'. Waiting for '+list(u)+' to pick a team':ps.length>=max?'. Everyone is here, press Start cooking!':ps.length>1?'. Press Start cooking when you are all ready':'':'. The host starts the game';if(e.textContent!==t+w){e.textContent=t+w;e.className=on?'new':''}else if(e.className!==(on?'new':''))e.className=on?'new':''}

function menus(){
 conduct();
 if(mode==='end'&&S&&room){$('again').disabled=!host;$('again').textContent=host?'Back to lobby':'Waiting for the host'}
 if(mode==='home'&&root){const o=root.peers().filter(p=>!p.sameTab&&CODE.test(p.presence?.rm||'')).slice(0,4),k=o.map(p=>p.presence.rm+p.presence.n+p.presence.md).join();if(k!==openKey){openKey=k;$('open').replaceChildren(...o.map(p=>{const b=document.createElement('button');b.className='plain g';b.textContent=`Join ${nick(p.presence.n)}’s ${[1,2,3].includes(p.presence.md)?p.presence.md+'v'+p.presence.md:'game'}`;b.onclick=()=>withPractice(()=>enter(p.presence.rm));return b}))}}
 if(mode!=='lobby'||!S){lobbyIn=null;return}
 const ps=peers();whoCame(ps);const k=JSON.stringify([code,S.tw,S.tk,S.np,S.md,S.df,S.gm,S.pk,host,S.P,ps.map(p=>[p.id,p.p.n,p.p.k])]);if(k===lobKey)return;lobKey=k;
 $('code').textContent=code;$('code').classList.toggle('long',code.length>6);$('code').style.cssText=code.length>7?'font-size:18px;letter-spacing:1px':code.length>4?'font-size:25px;letter-spacing:1px':'';let n=[0,0];
 for(const t of[0,1]){const m=ps.filter(p=>S.P[p.id]?.t===t);n[t]=m.length;$('s'+t).replaceChildren(...Array.from({length:S.md},(_,i)=>{const e=document.createElement('div');e.className='slot';if(m[i]){const q=new Image;q.src=faces[int(m[i].p.k,0,11)];q.alt='';e.append(q,nick(m[i].p.n)+(m[i].me?' (you)':''))}else{e.textContent=S.np?'Waiting… or NPC':'Waiting…';e.classList.add('open')}return e}));const on=S.P[meId]?.t===t;$('t'+t).disabled=on||m.length>=S.md;$('t'+t).textContent=on?'You’re in':m.length>=S.md?'Full':'Join'}
 $('hostopts').hidden=$('gm2').hidden=!host;gmBtns();S.pk.forEach((p,c)=>$('menu2'+c).value=p);$('diff2').value=S.df;$('start').hidden=!host;$('npcgo').hidden=!host;$('talkgo').hidden=!host||S.gm!==1||S.md<2;$('talkgo').textContent='Voice chat mode: '+(S.tk?'on':'off');$('npcgo').textContent='NPCs fill spots: '+(S.np?'on':'off');$('size').textContent=ONE()?'Chefs: up to '+S.md:'Teams: '+S.md+'v'+S.md;rMenus();$('start').disabled=!n[0]&&!n[1];$('start').textContent=S.np||n[0]&&n[1]?'Start cooking':'Start a test round';
 const need=S.md*2-n[0]-n[1];$('lmsg').textContent=TWG()?'One team, up to '+S.md+' chefs, no rivals. '+(S.np?'NPCs fill the empty spots. ':'')+'Three courses, each with a goal. Miss it and you try that course again. '+(host?n[0]?'Ready when you are!':'Press Join to start.':'The host starts.'):S.gm===6?'One team, up to 3 chefs, no rivals. '+(S.np?'NPCs fill the empty spots. ':'')+'Cook and serve for 7 minutes. '+(host?n[0]?'Ready when you are!':'Press Join to start.':'The host starts.'):S.gm===5?'One team, up to 3 chefs, no rivals. '+(S.np?'NPCs fill the empty spots. ':'')+'Three days, about 9 minutes. '+(host?n[0]?'Ready when you are!':'Press Join to start.':'The host starts.'):S.gm===4?'One team for everyone, '+DIFF[S.df].n.toLowerCase()+'. Keep your restaurant open for three days. '+(S.np&&n[0]<S.md?'NPCs help in the open spots. ':'')+(host?n[0]?'Ready when you are!':'Press Join to start.':'The host starts.'):!host?S.pk.map((p,c)=>COURSE[c]+': '+(p<0?'surprise':CUISINE[p])).join('. ')+'. '+MODES[S.gm][0]+', '+DIFF[S.df].n.toLowerCase()+'. '+MODES[S.gm][1]+(S.tk&&S.gm===1&&S.md>1?' Voice chat mode is on: nothing shows what teammates are doing, and everyone trades sides once in a stage.':'')+' The host starts the round.':!n[0]&&!n[1]?'Pick a team to start.':S.np&&need>0?'NPCs will take the open spots. A friend who joins later takes an NPC’s place.':!n[0]||!n[1]?'The other team is empty. You can still start a test round, and friends can join mid-round.':need?`${need} open spot${need>1?'s':''}. You can start short-handed; friends can join mid-round.`:'Both kitchens are full. Ready!'}
for(const i of['1','2']){const a=(v,t)=>{const o=document.createElement('option');o.value=v;o.textContent=t;return o};
 for(let c=0;c<3;c++)$('menu'+i+c).append(a(-1,'Surprise'),...CUISINE.map((n,j)=>a(j,n)));$('diff'+i).append(...DIFF.map((d,j)=>a(j,d.n)))}
$('diff1').value=mode1;$('diff1').onchange=()=>{mode1=+$('diff1').value;save()};$('diff2').onchange=()=>{if(host&&S)S.df=+$('diff2').value};
for(let c=0;c<3;c++){$('menu1'+c).value=pick1[c];$('menu1'+c).onchange=()=>{pick1[c]=+$('menu1'+c).value;save()};$('menu2'+c).onchange=()=>{if(host&&S)S.pk=S.pk.map((p,j)=>j===c?+$('menu2'+c).value:p)}}
for(const i of[1,2])$('gm'+i).append(...OPENMODES.map(j=>{const m=MODES[j],b=document.createElement('button'),s=document.createElement('small');b.className='plain';s.textContent=j===6?'Cook and serve at once':j===5?'Three days, one team':'Grow, cook, serve';b.append(m[0],s);b.onclick=()=>{if(i===1){game1=j;save()}else if(host&&S){S.gm=j;S.A=j===5?aNew():null;S.Z=j===6?zNew():null;if(j>4)S.md=3;game1=j;save()}gmBtns()};if(i===1)setTimeout(()=>{try{const q=new Image;q.alt='';q.src=aTrim(j===6?FART.food('Pork belly',.75):j===5?aCard(6):stationIcon('Farm')).toDataURL();b.prepend(q)}catch{}},60);return b}));
function gmBtns(){for(const i of[1,2])[...$('gm'+i).children].forEach((b,j)=>b.setAttribute('aria-pressed',OPENMODES[j]===(i===1?game1:S?.gm)));rMenus()}gmBtns();
const faces=LOOK.map((_,i)=>face(i));
faces.forEach((f,i)=>{const b=document.createElement('button');b.className='plain';b.id='look'+i;b.setAttribute('aria-pressed',i===look);const q=new Image;q.src=f;q.alt='';b.append(q,CHEF[i]);b.title=CHEF[i]+', made from '+LOOK[i].of;b.setAttribute('aria-label',b.title);b.onclick=()=>{look=i;save();setTimeout(menuBits);[...$('looks').children].forEach((e,j)=>e.setAttribute('aria-pressed',j===i));whois()};$('looks').append(b)});
const whois=()=>$('who').textContent=CHEF[look]+' is made from '+LOOK[look].of+'.';whois();
$('name').onchange=save;
const make=n=>{if(teach)return withPractice(()=>make(n));const c=tidy($('own').value);if($('own').value.trim()&&!CODE.test(c)){say('Your room code needs 3 to 10 letters or numbers.',1);return}enter(c||newCode(),true,n)};$('mk').onclick=()=>make(2);
const tryJoin=()=>{const c=readCode($('join').value);$('join').value=c;CODE.test(c)?withPractice(()=>enter(c)):say('Room codes have 3 to 10 letters or numbers.',1)};
$('go').onclick=tryJoin;$('join').onkeydown=e=>{if(e.key==='Enter')tryJoin()};
$('leave').onclick=()=>leave();$('quit').onclick=()=>leave();$('world').addEventListener('pointerdown',e=>clickWorld(e));$('exit').onclick=()=>leave();
/* copy that works in every browser, and a code box that takes a number, a link or a whole message */
const copyText=async t=>{try{await navigator.clipboard.writeText(t);return true}catch{}const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;left:0;top:0;opacity:0;user-select:text;-webkit-user-select:text';document.body.append(a);a.focus();a.select();a.setSelectionRange(0,999);let ok=false;try{ok=document.execCommand('copy')}catch{}a.remove();return ok},
 copyBtn=(b,t,was)=>async()=>{b.textContent=await copyText(t())?'Copied!':t();setTimeout(()=>b.textContent=was,1800)},
 readCode=v=>{v=String(v).trim();const h=v.match(/#([a-z0-9]{3,10})(?![a-z0-9])/i);if(h)return h[1].toUpperCase();const five=v.match(/(?:^|\D)(\d{5})(?!\d)/);if(five)return five[1];const w=v.toUpperCase().replace(/HTTPS?:\/\/\S+/g,' ').match(/[A-Z0-9]+/g)||[],one=w.join('');const n=v.match(/(?:number|code|room)\W+(?:is\W+)?([a-z0-9]{3,10})(?![a-z0-9])/i);if(n)return n[1].toUpperCase();return one.length<=10?one:w.filter(q=>q.length>2&&q.length<11).pop()||''};
$('copy').onclick=copyBtn($('copy'),()=>code,'Copy number');$('code').onclick=()=>$('copy').click();$('code').title='Click to copy';
$('copyl').onclick=copyBtn($('copyl'),()=>location.origin+location.pathname+'#'+code,'Copy invite link');
$('join').addEventListener('paste',e=>{const t=e.clipboardData?.getData('text');if(!t)return;e.preventDefault();$('join').value=readCode(t)||t.trim().slice(0,10)});$('join').addEventListener('input',()=>{const v=$('join').value;if(/[#/]/.test(v)&&/#[a-z0-9]{3,}/i.test(v))$('join').value=readCode(v)});
for(const t of[0,1])$('t'+t).onclick=()=>{team=t;teamT=Date.now();publish(true)};
$('size').onclick=()=>{if(!host||!S)return;const l=Math.max(...[0,1].map(t=>Object.values(S.P).filter(p=>p.t===t).length));do S.md=S.md%3+1;while(S.md<l)};
$('start').onclick=start;
const restart=()=>{if(!host||!S||!room)return;for(const i in S.P)if(isNpc(i))delete S.P[i];start();if(S.gm>4){S.cd=1.5;publish(true)}};let rstT=0;
document.addEventListener('click',e=>{const b=e.target.closest?.('.rst');if(!b)return;if(b.classList.contains('now')||performance.now()<rstT){rstT=0;restart();$('world').focus({preventScroll:true});rstShow();return}rstT=performance.now()+3500;rstShow()});
const rstShow=()=>{const on=!!(room&&host&&S&&(mode==='play'||mode==='end')),sure=performance.now()<rstT;for(const b of document.querySelectorAll('.rst')){if(b.hidden===on)b.hidden=!on;const t=!sure||b.classList.contains('now')?'Restart':'Sure? Press again';if(b.textContent!==t)b.textContent=t}};setInterval(rstShow,250);
$('talkgo').onclick=()=>{if(host&&S)S.tk=S.tk?0:1};
$('learn').onclick=practice;
$('npcgo').onclick=()=>{if(host&&S)S.np=S.np?0:1};
$('again').onclick=()=>{if(!host)return;if(!room)return solo();const n=newState(S.md,S.df,1,S.mx,S.pk,S.gm);n.e=S.e;n.q=S.q;n.P=S.P;n.mm=menuTune=takeTrack(3);n.np=S.np;n.tk=S.tk;n.tw=S.tw;for(const b of bots)delete n.P[b.id];bots=[];S=n;phase('e');publish(true)};
menuTune=takeTrack(3);
const mute=()=>$('mute').textContent=sound?'Effects on':'Effects off';mute();$('mute').onclick=()=>{sound=!sound;if(sound&&!volF)volF=80;if(!sound)hiss('');mute();vols();save()};
/* the volume panel: open it from the start screen or during a match */
function vols(){$('vm').value=volM;$('vf').value=volF;$('vmo').textContent=volM;$('vfo').textContent=volF;levels()}vols();
const volume=on=>{$('vol').hidden=!on;waitKey=keyMsg='';if(on){keys.clear();release();setBits();keyRows()}$('vol').className=mode==='play'?'play':'';for(const i of['vol1','vol2'])$(i).setAttribute('aria-expanded',on);if(on){$('vol').scrollTop=0;$('vdone').focus({preventScroll:true})}else if(mode==='play')$('world').focus({preventScroll:true})};
$('vol1').onclick=$('vol2').onclick=()=>volume($('vol').hidden);$('vdone').onclick=()=>volume(false);
addEventListener('pointerdown',e=>{if(!$('vol').hidden&&!e.target.closest('#vol,#vol1,#vol2'))volume(false)});
$('vm').oninput=()=>{volM=+$('vm').value;if(volM&&!musOn){musOn=true;musBtn();song()}vols();save()};
$('vf').oninput=()=>{volF=+$('vf').value;if(volF&&!sound){sound=true;mute()}vols();save()};$('vf').onchange=()=>sfx('correct');

function musBtn(){for(const i of['mus1','mus2'])$(i).textContent=!musOn?'Music off':musBad?'Music: try again':ac&&ac.state==='running'?'Music on':'Start music'}musBtn();
for(const i of['mus1','mus2'])$(i).onclick=()=>{const t=$(i).textContent;if(/^(Start|Music: try)/.test(t)){musOn=true;musBad=false}else if(!(performance.now()-woke<600))musOn=!musOn;if(musOn&&!volM){volM=80;vols()}musBtn();save();song()};

const guiBtn=()=>{const p=mode==='play'&&!!S,on=guide||p&&!!S.pr;$('gui').disabled=p&&!!S.pr;$('gui').textContent=on?'Glow on':'Glow off';$('gui').title='On: the next thing to use glows, and the top bar says what to do. Off: only the steps of your dish.';$('gui').setAttribute('aria-pressed',on)};guiBtn();$('gui').onclick=()=>{guide=!guide;guiBtn();save();$('world').focus({preventScroll:true})};
$('evc').onpointerdown=e=>{e.preventDefault();evPress('e')};
$('mvx').onclick=()=>{mvOn=false;mvA=-1;$('world').focus({preventScroll:true})};
$('aset').onclick=()=>$('vol2').click();$('aexit').onclick=()=>leave();$('recb').onclick=()=>{turnPage();$('world').focus({preventScroll:true})};

/* ───────── the start menu, one small screen at a time ─────────
   0: play alone or online. 1: set up a match against NPCs. 2: join a friend or make a room. 3: name and chef */
let scrN=0,scrBack=0,sizeN=saved.z===undefined?2:int(saved.z,0,3),teach=saved.l===undefined?saved.r===undefined:!saved.l,after1=null;
function scr(n){if(n===3&&scrN!==3)scrBack=scrN;scrN=n;for(const i of[0,1,2,3])$('sc'+i).hidden=i!==n;$('menu').scrollTop=0;$('msg').hidden=n===1||n===3;menuBits()}
function menuBits(){for(const id of['mychef','mychef2']){const b=$(id);b.replaceChildren(face1(look),el('span','',''),el('u','','Change'));b.children[1].append(el('b','',$('name').value.trim()||CHEF[look]),el('small','','Your chef: '+CHEF[look]))}
 if(sizeN===1)sizeN=2;for(const n of[0,2,3])$('np'+n).setAttribute('aria-pressed',n===sizeN);for(const i of[1,2]){const b=$('teach'+i);b.setAttribute('aria-pressed',teach);b.lastChild.textContent=teach?'On':'Off'}
 rMenus();$('gmd').textContent=MODES[game1]?.[1]||'';$('go1').textContent=teach&&game1<5?'Start with practice':'Start cooking';$('cus').textContent=game1>3?'Country: '+(pick1[0]<0?'surprise me':CUISINE[pick1[0]]):'Cuisines: '+(pick1.every(p=>p<0)?'surprise me':pick1.map(p=>p<0?'surprise':CUISINE[p]).join(', '))}
/* practice first, then straight on to what the player chose */
const withPractice=f=>{if(!teach||game1>4)return f();after1=f;practice()};
const doneTeaching=()=>{teach=false;save();menuBits()};
function afterPractice(){const f=after1;after1=null;doneTeaching();leave();if(f)f();else scr(1)}
for(const[id,n]of[['pAlone',1],['pOnline',2],['mychef',3],['mychef2',3]])$(id).onclick=()=>{sfx('ui_tap',.4);scr(n)};
for(const b of document.querySelectorAll('.back'))b.onclick=()=>{sfx('ui_back',.4);scr(scrN===3?scrBack:0)};
$('chefok').onclick=()=>{save();scr(scrBack)};
for(const n of[0,1])$('tw'+n).onclick=()=>{tw1=!!n;save();menuBits()};$('tw2').onclick=()=>{if(host&&S&&S.gm===3){S.tw=S.tw?0:1;tw1=!!S.tw;save();lobKey='';publish(true)}};
for(const n of[0,2,3])$('np'+n).onclick=()=>{sizeN=n;save();menuBits()};
for(const i of[1,2])$('teach'+i).onclick=()=>{teach=!teach;save();menuBits()};
$('go1').onclick=()=>{save();withPractice(()=>solo(sizeN))};
$('name').addEventListener('input',menuBits);$('gm1').addEventListener('click',()=>setTimeout(menuBits));for(const c of[0,1,2])$('menu1'+c).addEventListener('change',()=>setTimeout(menuBits));
scr(0);setTimeout(()=>{if($('join').value)scr(2)});

/* go by the key's place on the board, so Caps Lock and other alphabets still work; accented Latin layouts keep their letters */
const bind={e:use,shift:rush,q:toggle,h:askHelp,r:toss,c:turnPage,escape:()=>{book=-1},1:()=>pickTable(0),2:()=>pickTable(1),3:()=>pickTable(2)};
/* ───────── the settings box: sound, help on the screen and hotkeys ───────── */
let waitKey='',keyMsg='';
const stat=[];for(const box of document.querySelectorAll('#show,.keys')){const w=document.createTreeWalker(box,4);while(w.nextNode())stat.push([w.currentNode,w.currentNode.nodeValue])}
function relabel(){for(const[n,t]of stat){const k=n.parentNode?.tagName==='KBD';n.nodeValue=k?(t==='WASD'?['w','a','s','d'].map(KN).join(ownKeys?' ':''):/^Arrows$/.test(t)?t:KN(t)):KT(t)}$('recb').textContent='Recipes ('+KN('c')+')';topKey=pickKey=recKey=callKey='';lobKey='';if($('coachbox').dataset.k)$('coachbox').dataset.k='-';keyRows()}
function keyRows(){$('klist').replaceChildren(...NORMAL.filter(([k])=>k!=='t').map(([k,t])=>{const d=el('div','kr'),b=el('button','plain',waitKey===k?'Press a key…':'');if(waitKey!==k)b.textContent=label1(KEYS[k]);b.setAttribute('aria-label',t+': '+label1(KEYS[k])+'. Change');if(waitKey===k)b.className='plain wait';b.dataset.k=k;b.onclick=()=>{waitKey=waitKey===k?'':k;keyMsg='';keyRows();$('klist').querySelector('[data-k="'+k+'"]').focus({preventScroll:true})};const s=el('span');s.textContent=t;d.append(s,b);return d}));$('kmsg').textContent=keyMsg||'Click a key, then press the new one. The arrow keys always walk too.';$('kreset').disabled=!ownKeys}
function setKey(k,n){const other=NORMAL.find(([c])=>c!==k&&KEYS[c]===n);if(other){KEYS[other[0]]=KEYS[k];keyMsg=label1(n)+' was used for “'+other[1]+'”, so that is now '+label1(KEYS[k])+'.'}else keyMsg='Saved.';KEYS[k]=n;keysNew();waitKey='';setAt=performance.now();save();relabel();$('klist').querySelector('[data-k="'+k+'"]').focus({preventScroll:true})}
const setBits=()=>{const p=mode==='play'&&!!S;$('sglow').lastChild.textContent=guide||p&&S.pr?'On':'Off';$('sglow').setAttribute('aria-pressed',guide||p&&!!S.pr);$('sglow').disabled=p&&!!S.pr;$('stabs').lastChild.textContent=allT?'On':'Off';$('stabs').setAttribute('aria-pressed',allT);$('smouse').lastChild.textContent=mouseW?'On':'Off';$('smouse').setAttribute('aria-pressed',mouseW)};
$('sglow').onclick=()=>{$('gui').click();setBits()};$('smouse').onclick=()=>{mouseW=!mouseW;goStop();save();setBits()};$('stabs').onclick=()=>{allT=!allT;topKey='';save();setBits()};
$('kreset').onclick=()=>{for(const[k]of NORMAL)KEYS[k]=k;keysNew();waitKey='';keyMsg='All keys are back to normal.';save();relabel()};
/* while the box is open the keyboard belongs to it, not to the kitchen */
addEventListener('keydown',e=>{if($('vol').hidden)return;if(waitKey){e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;const k=realKey(e);if(k==='escape'){waitKey='';keyMsg='';keyRows();return}if(e.ctrlKey||e.metaKey||e.altKey||!okKey(k)){keyMsg='That key can’t be used. Try a letter, a number, Space or Shift.';keyRows();$('klist').querySelector('.wait')?.focus({preventScroll:true});return}setKey(waitKey,k);return}if(e.key==='Escape'){e.preventDefault();volume(false)}else if(mode!=='play'&&e.target.tagName==='INPUT'&&e.target.type!=='range')return;e.stopImmediatePropagation()},true);
/* the key that was just chosen must not also click the button that has the focus */
addEventListener('keyup',e=>{if(!$('vol').hidden&&e.key===' '&&e.target.closest?.('#klist')&&performance.now()-setAt<900)e.preventDefault()},true);let setAt=0;
relabel();
addEventListener('keydown',e=>{if(mode!=='play'||e.ctrlKey||e.metaKey||(e.target.type==='range'&&/^(Arrow|Home|End|Page|Tab)/.test(e.key)))return;wake();const k=keyOf(e);HELD.set(e.code||e.key,k);if(LD&&(k==='q'||k==='escape')){e.preventDefault();closeLarder();return}if(LD&&k==='tab')return;if(LD){e.preventDefault();if(!e.repeat||k!=='e'&&k!=='f'&&k!=='enter'&&k!==' ')shelfKey(k);return}if(G&&!(e.target.tagName==='BUTTON'&&(k===' '||k==='enter'))){if(k!=='tab')e.preventDefault();if(G.t==='farm')keys.add(k);if(!e.repeat)gameKey(k);return}if(/^(arrow|[wasdefkqrch123 ]$|shift)/.test(k))e.preventDefault();if(!e.repeat&&ADV()&&aBeat()){const d={arrowup:'^',w:'^',arrowdown:'v',s:'v',arrowleft:'<',a:'<',arrowright:'>',d:'>'}[k];if(d)aCombo(d)}if(!e.repeat){if(k==='t'){if(!ADV()&&!FEA()&&!nMode())showAll()}else bind[k]?.()}keys.add(k)});
addEventListener('pointerdown',skip);addEventListener('keydown',e=>{if(!e.repeat)skip()});
addEventListener('keyup',e=>{const c=e.code||e.key,k=HELD.get(c)??keyOf(e);HELD.delete(c);keys.delete(k);keys.delete(keyOf(e));
 /* a Mac says nothing about keys that are let go while Command is down */if(/^(Meta|OS)/.test(c)||e.key==='Meta')letGo();if(k==='e'){release();useUp()}});
/* let go of everything: another window, another tab, the menu of the right mouse button */
const letGo=()=>{HELD.clear();keys.clear();useH=null;goStop();goBeat=null;stick.x=stick.y=0;release()};
addEventListener('blur',letGo);document.addEventListener('visibilitychange',()=>{if(document.hidden)letGo()});addEventListener('contextmenu',e=>{if(mode==='play'&&!e.target.closest?.('input,textarea'))e.preventDefault()});
{const s=$('stick'),n=$('nub');let id=null;const set=(x,y)=>{stick.x=x;stick.y=y;n.style.transform=`translate(${x*38}px,${y*38}px)`};
 s.onpointerdown=e=>{id=e.pointerId;s.setPointerCapture(id);s.onpointermove(e)};s.onpointermove=e=>{if(e.pointerId!==id)return;const r=s.getBoundingClientRect();let x=(e.clientX-r.left-r.width/2)/46,y=(e.clientY-r.top-r.height/2)/46;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}l<.25?set(0,0):set(x,y)};s.onpointerup=s.onpointercancel=()=>{id=null;set(0,0)};
 $('bg').onpointerdown=use;$('bg').onpointerup=useUp;$('bd').onpointerdown=rush;$('bt').onpointerdown=toss}

