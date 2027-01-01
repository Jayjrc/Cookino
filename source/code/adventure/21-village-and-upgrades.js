/* ===== Farm: a living village round the kitchen. Everything here is drawn in the same fine dots as the garden ===== */
let fvX=9e9,fvK='',fvA=null,fvB=null,fvE=[];
function farmVillage(){const W=lo.width*2,H=lo.height*2,k=[TH.kit,TH.id,W,H,ox,oy].join();if(k===fvK)return;fvK=k;const C=TH.cu,B=C===2?oy*2+4:oy*2+25,[a,g]=mk(W,H),[b,g2]=mk(W,H),[t,tg]=mk(480,270),[t2,tg2]=mk(480,270);
 /* one half of the village is drawn, and the other half is its mirror, so the hills meet */
 for(let y=0;y<80;y++)R(tg,mixC('#6cc0ec','#d4f0fa',Math.floor(y/80*8)/8),0,y,480,1);SCA(-1,0,{lk:[]},tg,X=>X.land(C,98,{folk:0,nofence:1,jeju:C===1}));if(C===0)SCA(-1,0,{lk:[]},tg2,X=>X.fence(98,-8,488,['#d8b85a','#8e7024','#f8e8a0']));
 /* a very tall window shows more sky, not the field that lies under the village */for(let y=0;y<B;y++)R(g,'#6cc0ec',0,y,W,1);
 const y0=C===2?100:C?98:108;for(let i=0;i*480<W+480;i++)for(const[q,c]of[[g,t],[g2,t2]]){q.save();q.translate(L0F()+i*480,0);if(i%2){q.translate(480,0);q.scale(-1,1)}if(B>0)q.drawImage(c,0,Math.max(0,y0-B),480,Math.min(B,y0),0,Math.max(0,B-y0),480,Math.min(B,y0));q.restore()}
 const bare=C===1?mk(480,270):null;if(bare){for(let y=0;y<80;y++)R(bare[1],mixC('#6cc0ec','#d4f0fa',Math.floor(y/80*8)/8),0,y,480,1);SCA(-1,0,{lk:[]},bare[1],X=>X.land(C,98,{folk:0,nofence:1,jeju:1,bare:1}))}
 fvE=[];if(C===0){/* where the water starts on every line */for(let y=0;y<H;y++){let x=2*(ox+YX)+84;while(x<W&&waterAt(x-2*(ox+YX),y-2*oy)>0)x++;fvE[y]=x}}
 /* the village ends at the shore: beyond it there is open sea and sky, not houses */
 fvX=W+999;if(C<2&&B>30){let c=W;if(C===0)c=fvE[Math.min(H-1,B+2)];else for(let x=W-1;x>2*(ox+YX);x--)if(waterAt(x-2*(ox+YX),B-2*oy+4)>=0){c=x;break}
  if(c<W-4){if(bare){/* the last whole house stands well before the big tree. After it there are only trees */let q=0;for(let i=0;i*480<W+480;i++)for(const e of[13,109,139,213,313,353,420,457]){const x=L0F()+i*480+(i%2?480-e:e);if(x<c-100&&x>q)q=x}g.save();g.beginPath();g.rect(q,0,W-q,B);g.clip();g.clearRect(q,0,W-q,B);for(let y=0;y<B;y++)R(g,'#6cc0ec',q,y,W-q,1);for(let i=0;i*480<W+480;i++){g.save();g.translate(L0F()+i*480,0);if(i%2){g.translate(480,0);g.scale(-1,1)}g.drawImage(bare[0],0,Math.max(0,y0-B),480,Math.min(B,y0),0,Math.max(0,B-y0),480,Math.min(B,y0));g.restore()}g.restore()}
  fvX=C?c:c-50;const hz=Math.min(B-14,Math.max(24,B-(C?38:46))),x0=C?c-14:c-92,w=W-x0;for(const q of[g,g2])q.clearRect(x0,0,w,B);for(let y=0;y<hz;y++)R(g,mixC('#6cc0ec','#d4f0fa',Math.max(0,Math.min(8,Math.floor((y+y0-B)/80*8)))/8),x0,y,w,1);
   /* the colours of the water just below, paler towards the horizon */const wr0=fbx.getImageData(0,B+2,W,14).data,wr=new Array(W*4);for(let x=0;x<W;x++){/* the middle value of a small patch, so no foam line is drawn out upwards */const V=[];for(let y=0;y<14;y+=2)for(const e of[-3,0,3]){const i=(y*W+Math.min(W-1,Math.max(0,x+e)))*4;V.push([wr0[i]+wr0[i+1]+wr0[i+2],i])}V.sort((a,b)=>a[0]-b[0]);const i=V[V.length>>1][1];for(let q=0;q<3;q++)wr[x*4+q]=wr0[i+q]}const wq=0,far=[190,232,244];for(let y=hz;y<B;y++)for(let x=x0;x<W;x++){const q=Math.max(c+8,Math.min(W-1,Math.round(x-(B-y)*(C===0?1:.5)+((x*7+y*13)%9-4)*1.2)))*4,v=Math.min(1,Math.floor((y-hz+1)/(B-hz)*6+((x+y)&1)*.5)/6);R(g,`rgb(${[0,1,2].map(i=>Math.round(far[i]+(wr[q+i]-far[i])*v))})`,x,y,1,1)}
   if(C===1){/* the far mountain runs down to the sea, it does not stop */const D=g.getImageData(x0-3,0,1,B).data;let y1=0;while(y1<hz&&Math.hypot(D[y1*4]-127,D[y1*4+1]-168,D[y1*4+2]-184)>30)y1++;if(y1<hz-2)for(let x=x0;x<x0+150;x++){const u=(x-x0)/150,yy=y1+(hz-y1)*(1-Math.pow(1-u,1.5))+Math.sin(x*.4)*.6;for(let y=Math.round(yy);y<hz;y++)R(g,(x*5+y*11)%23<2?'#6c98a8':'#7fa8b8',x,y,1,1)}}
   if(C===0){g.drawImage(karst(2),c+150,hz-16);g.drawImage(karst(1),c+92,hz-24);g.drawImage(karst(2),c+196,hz-16)}else{
   /* far away on the horizon: the sunrise peak, or a volcano */for(let x=0;x<74;x++){const X1=c+44+x,q=x/73,h=1?Math.min(13,Math.sin(q*Math.PI)**.45*13)+(x%5===0?1:0):Math.max(0,17-Math.abs(q-.5)*46+Math.sin(x)*.6)+Math.sin(q*Math.PI)*3;for(let y=0;y<h;y++)R(g,1?(y>h-4?'#7cb488':y%3?'#8894a0':'#98a4ae'):(y>h-3?'#a4bcd0':'#88a4c0'),X1,hz-1-y,1,1)}
   }
   R(g,'#ffffffa0',x0,hz,w,1);if(FART){if(C)FART.coast8(g,C,c,B+2);else FART.point8(g,g2,c,B,hz)}}}
 fvA=a;fvB=b}
const L0F=()=>(2*ox%480)-480;
/* what moves: people on the village road, animals, boats and the light on the water */
function farmLife(wg,now){farmVillage();const W=lo.width*2,H=lo.height*2,C=TH.cu,B=C===2?oy*2+4:oy*2+25,L=2*ox,T0=2*oy,low=H-(T0+412),F=calm?0:Math.floor(now/100)%24,t=calm?0:now/1000;wg.save();wg.setTransform(1,0,0,1,0,0);wg.drawImage(fvA,0,0);
 SCA(-1,F,{lk:[]},wg,X=>{const g=wg;
  if(C===0){for(let i=0;i<80;i++){const y=B+6+rnd(i,3)*(H-B-10),e=fvE[Math.floor(y)]??W,x=e+10+rnd(i)*(W-e-10)+Math.sin(t*1.3+i)*5;if(x<W)R(g,i%3?'#ffffff80':'#d8f6ffb0',x,y,5+rnd(i,7)*12,1)}for(let y=B+24;y<H;y+=2){const e=fvE[y];if(e<W-6)R(g,'#ffffff90',e+5+Math.round(Math.sin(y*.05+t*1.4)*3),y,4,1)}
   const s=y=>fvE[clamp(Math.round(y),0,H-1)];FART?FART.bangka(X,s(T0+318)+78+Math.sin(t*.4)*5,T0+330+Math.sin(t*1.1)):0;X.crb(2*(ox+YX)+238,T0+350,.3)}
  if(B>30){const n=C===1?0/* no people behind the wall in Korea */:Math.ceil(W/190);for(let i=0;i<n;i++){const sp=20000+i*3100;if(30+i*190+150>fvX-40)continue;/* nobody walks on the sea */X.folkWalk(i%4,30+i*190,B-(C===0?14:3),120,(now/sp+i*.37)-X.T,1)}if(C===0)X.gull(L+120,16,.2);else if(C===1){X.gull(W-120,30,.2);X.gull(W-60,T0+300,.7)}}
  wg.drawImage(fvB,0,0);
  if(L>90&&low>16){const y=H-8;X.dog(L-86,y,0,C);X.kitty(L-34,y,1,C);X.flow(12,y-2,C+1)}
  if(low>16){const x=L+ (WX-8)*2+60;if(C===0){X.hen(x,H-9,0,.5);X.hen(x+40,H-7,1,.1)}else if(C===1)X.hen(x-20,H-7,0,.4);else X.magpie(x-16,H-8,0,.5)}});
 wg.restore()}
/* ===== Farm upgrades: before every stage each team picks one of three ===== */
const FWAIT=20,FUP=[['Fast shoes','Everyone runs faster'],['Sharp knives','Shorter cutting jobs'],['Hot stove','Shorter cooking jobs'],['Drummer','Guests wait longer'],['Safe pans','Food never burns'],['Good tips','Every dish pays 15 more'],['Green fingers','Shorter farm jobs']],FCOST=[40,45,60,45,70,50,45],fShop=S=>S.ph==='b'&&S.cs>0,fList=(S,t)=>FUP.map((_,i)=>i).filter(i=>i!==S.U[t][0]);
const fPic=i=>[()=>aCard(2),()=>aCard(3),()=>aCard(7),()=>aCard(8),()=>stationIcon('Kitchen'),()=>rPic('c'),()=>stationIcon('Farm')].map(f=>()=>aTrim(f()))[i]();
const fOffer=(S,t)=>{const p=FUP.map((_,i)=>i).sort((a,b)=>rng(S.sd+a*83+5)-rng(S.sd+b*83+5)).filter(i=>!S.U[t].includes(i)),k=S.cs*2%p.length;return[...p.slice(k),...p.slice(0,k)].slice(0,3)};
const fHas=i=>!!S&&S.gm===3&&!!S.P[meId]&&S.U[S.P[meId].t].includes(i);
function fVote(S,id,st){const p=S.P[id];if(!p||S.ph!=='c'&&S.ph!=='b')return'';if(fShop(S)){if(st===9){S.uv[id]=9;return'ok'}const i=fList(S,p.t)[st];if(i===undefined||S.U[p.t].includes(i)||S.co[p.t]<FCOST[i])return'no';S.co[p.t]-=FCOST[i];S.U[p.t].push(i);return'ok'}S.uv[id]=int(st,0,2);return'ok'}
/* when every person has picked, there is no need to wait */
function fReady(S){if(S.gm!==3||S.tut)return;const h=Object.keys(S.P).filter(i=>i[0]!=='~');if(h.length&&h.every(i=>S.uv[i]!==undefined))S.cd=Math.min(S.cd,3.8)}
function fSettle(S){if(S.cs>0){for(const t of[0,1])if(Object.values(S.P).some(p=>p.t===t)&&!humans(t).length){const i=fList(S,t).find(i=>!S.U[t].includes(i)&&S.co[t]>=FCOST[i]);if(i!==undefined){S.co[t]-=FCOST[i];S.U[t].push(i)}}S.uv={};return}for(const t of[0,1]){if(!Object.values(S.P).some(p=>p.t===t))continue;const n=[0,0,0],o=fOffer(S,t);for(const i in S.uv)if(S.P[i]?.t===t)n[S.uv[i]]++;const m=Math.max(...n),k=m?n.indexOf(m):Math.floor(Math.random()*3);if(S.U[t].length<3)S.U[t].push(o[k])}S.uv={}}
const fShort=(l,k)=>l.map(j=>({...j,n:Math.max(1,Math.ceil((j.n||1)*k))})),fJobs=(kind,l)=>fHas(1)&&/prep|wrap/.test(kind)||fHas(2)&&/pot|pan/.test(kind)||fHas(6)&&kind==='gather'?fShort(l,.6):l,fDiff=D=>D;
const fPick=i=>{if(!S.P[meId])return;sfx('ui_tap',.4);send(0+i,26);$('fup').dataset.k=''};
function fCards(sp){const b=$('fup'),on=sp&&S.gm===3&&!S.tut&&!!S.P[meId];b.hidden=!on;$('splash').classList.toggle('fup',on);if(!on){b.dataset.k='';return}const t=S.P[meId].t,shop=fShop(S),o=shop?fList(S,t):fOffer(S,t),k=[S.cs,S.ph,JSON.stringify(S.uv),S.U[t].join(),S.co[t]].join('|');if(b.dataset.k===k)return;b.dataset.k=k;const r=el('div','fr');
 if(shop){const c=(n,cl)=>{const e=el('span','fc'+(cl||''));e.append(aImg('fup5',()=>fPic(5)),String(n));return e};
  o.forEach((u,i)=>{const e=el('button','plain'),had=S.U[t].includes(u);e.append(aImg('fup'+u,()=>fPic(u)),el('b','',FUP[u][0]),el('small','',FUP[u][1]),had?el('span','fc','Bought'):c(FCOST[u]));e.setAttribute('aria-pressed',had);e.disabled=!had&&S.co[t]<FCOST[u];e.onclick=()=>{if(!had)fPick(i)};r.append(e)});
  const top=el('p','fcoin','Your coins: ');top.append(c(S.co[t],' big'));const go=el('button','fgo',S.uv[meId]===9?'Waiting for the others':'Ready, start cooking');go.disabled=S.uv[meId]===9;go.onclick=()=>fPick(9);b.replaceChildren(top,r);if(S.U[t].length){const h=el('div','');h.id='fhas';h.textContent='You have: '+S.U[t].map(u=>FUP[u][0]).join(', ');b.append(h)}b.append(go);return}
 o.forEach((u,i)=>{const e=el('button','plain'),f=el('i','');e.append(aImg('fup'+u,()=>fPic(u)),el('b','',FUP[u][0]),el('small','',FUP[u][1]),f);for(const id in S.uv)if(S.uv[id]===i&&S.P[id]?.t===t&&(room||id===meId))f.append(face1(int(peers().find(q=>q.id===id)?.p.k,0,11)));e.setAttribute('aria-pressed',S.uv[meId]===i);e.onclick=()=>fPick(i);r.append(e)});
 b.replaceChildren(el('p','','Pick one free upgrade'+(mates(t).filter(q=>!isNpc(q.id)).length?'. The most votes wins':'')+' (keys 1, 2, 3). Buy more with your coins later'),r);if(S.U[t].length){const h=el('div','');h.id='fhas';h.textContent='You have: '+S.U[t].map(u=>FUP[u][0]).join(', ');b.append(h)}}

/* the clock runs in a worker so a host who switches tabs doesn't freeze everyone */
try{const w=new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),50)'],{type:'text/javascript'})));w.onmessage=step;w.onerror=()=>setInterval(step,50)}catch{setInterval(step,50)}
/* ───── one look for every window: a carved wooden frame, warm lamp light on the paper, buttons with a bright top edge ───── */
const SKIN=(()=>{const n=36,[c,g]=mk(n*2,n*2);const rn=i=>{const x=Math.sin(i*127.1)*43758.5;return x-Math.floor(x)};for(let y=0;y<n;y++)for(let x=0;x<n;x++){const e=Math.min(x,y,n-1-x,n-1-y);if(e>5)continue;const v=Math.min(y,n-1-y)<=Math.min(x,n-1-x),t=v?x:y,s=v?(y<n/2?0:1):(x<n/2?0:1);let k=['#2a120a','#ffd9a0','#c98a52','#b87640','#8a4e26','#2a120a'][s?[0,4,3,3,2,5][e]:e];if(e>1&&e<5){const q=rn(Math.floor(t/5)*7+e*31+s*3);if(q>.7)k=e===4?'#6e3c1c':'#a46634';else if(q<.16)k='#e0a86c'}R(g,k,x*2,y*2,2,2)}for(const[a,b]of[[3,3],[n-5,3],[3,n-5],[n-5,n-5]]){R(g,'#5a3018',a*2,b*2,4,4);R(g,'#ffd84f',a*2,b*2,3,3);R(g,'#fff6c8',a*2,b*2,1,1)}
 const[d,h]=mk(8,8);for(let y=0;y<8;y++)for(let x=0;x<8;x++)if((x+y*3)%8===0)R(h,'#a8642c14',x,y,1,1);
 const st=document.createElement('style');st.textContent=`:root{--paper:#fdefcd;--paper2:#f6dba2;--gold:#ffb938}
.panel{border-image:url(${c.toDataURL()}) 12 / 11px / 7px round;box-shadow:0 14px 0 2px #1a0c0840,inset 0 0 0 2px #7a4422,inset 0 5px 0 #ffffffb0,inset 0 -8px 0 #d8a45c50,inset 7px 0 0 #ffffff50,inset -7px 0 0 #d8a45c38;background:url(${d.toDataURL()}),linear-gradient(158deg,#fffaea 0 26%,#fef3d6 26% 52%,#fbeac2 52% 78%,#f6dfae 78%);border-radius:0}
button{border-radius:7px;background:#ffb938;box-shadow:inset 0 4px #ffe59a,inset 0 -5px #d8841c,0 3px 0 #3a1c0b38;transition:transform .08s}
button:hover:not(:disabled){transform:translateY(-2px)}button:active{transform:translateY(2px)}button.plain{background:#f8dfaa;box-shadow:inset 0 4px #fffbe4,inset 0 -5px #d2a058,0 3px 0 #3a1c0b38}
button.plain[aria-pressed=true],#home .teach[aria-pressed=true],button.on{background:#9ad860;box-shadow:inset 0 4px #d8ffa8,inset 0 -5px #5a9a34,0 3px 0 #3a1c0b38}
#go1,#start,#again,.fgo{background:#ff8a62;box-shadow:inset 0 5px #ffc6a4,inset 0 -6px #cc4c30,0 4px 0 #3a1c0b38}
#game{border-radius:0}#gcv{border-radius:0;box-shadow:0 0 0 3px #2a120a,0 0 0 6px #c98a52,0 0 0 8px #2a120a}
#tip,#orders .od,#pick button{border-radius:7px}#orders .od{box-shadow:inset 0 3px #ffffff,0 4px 0 #1a0c0840}#orders .oh{border-radius:7px;box-shadow:inset 0 3px #a86a40}
#smenu div,.fcard,#fup button{box-shadow:inset 0 4px #ffffffc0,inset 0 -5px #d2a05860;border-radius:7px}#res table{border-radius:7px;overflow:hidden;border-collapse:separate;border-spacing:0}
#menu.fin #res table{line-height:1.05}#menu.fin #res th,#menu.fin #res td{padding-top:2px;padding-bottom:2px}#menu.fin #card{max-height:66vh}
.looks button{background:#fbe8bc}.looks button[aria-pressed=true]{background:#ffd84f;box-shadow:inset 0 0 0 3px #fff6c8,0 0 0 3px #ff8a62}`;document.head.append(st)})();
/* kxFix */setInterval(()=>{if(GM!==3||mode!=='play')return;const q=$('tip').offsetParent;if(!q)return;const v=Math.round(KPX-q.getBoundingClientRect().left)+'px';if($('tip').style.getPropertyValue('--kx')!==v)$('tip').style.setProperty('--kx',v)},250);
/* ───────── B3: the home screen. A small place in each country where everybody is busy ───────── */
