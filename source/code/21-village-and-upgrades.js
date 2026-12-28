/* ===== Farm: a living village round the kitchen. Everything here is drawn in the same fine dots as the garden ===== */
let fvK='',fvA=null,fvB=null,fvE=[];
function farmVillage(){const W=lo.width*2,H=lo.height*2,k=[TH.kit,TH.id,W,H,ox,oy].join();if(k===fvK)return;fvK=k;const C=TH.cu,B=C===2?oy*2+4:oy*2+25,[a,g]=mk(W,H),[b,g2]=mk(W,H),[t,tg]=mk(480,270),[t2,tg2]=mk(480,270);
 /* one half of the village is drawn, and the other half is its mirror, so the hills meet */
 for(let y=0;y<80;y++)R(tg,mixC('#6cc0ec','#d4f0fa',Math.floor(y/80*8)/8),0,y,480,1);SCA(-1,0,{lk:[]},tg,X=>X.land(C,98,{folk:0,nofence:1}));if(C===0)SCA(-1,0,{lk:[]},tg2,X=>X.fence(98,-8,488,['#d8b85a','#8e7024','#f8e8a0']));
 const y0=C===2?100:C?98:108;for(let i=0;i*480<W+480;i++)for(const[q,c]of[[g,t],[g2,t2]]){q.save();q.translate(L0F()+i*480,0);if(i%2){q.translate(480,0);q.scale(-1,1)}if(B>0)q.drawImage(c,0,Math.max(0,y0-B),480,Math.min(B,y0),0,Math.max(0,B-y0),480,Math.min(B,y0));q.restore()}
 fvE=[];if(C===0){/* the sea, with its waves, and clean sand where the old palm and parasol stood */const I=fbx.getImageData(0,0,W,H),D=I.data,O=g.getImageData(0,0,W,H),P=O.data,G0=new Set([...yardStyle().g].map(c=>parseInt(c.slice(1),16))),E=new Array(H).fill(-1);
  for(let y=0;y<H;y++)for(let x=W-1;x>W*.5;x--){const i=(y*W+x)*4;if((D[i]<<16|D[i+1]<<8|D[i+2])===0x8fe0ea){E[y]=x;break}}
  for(let y=0;y<H;y++)if(E[y]<0||y&&y<H*.8&&Math.abs(E[y]-E[y-1])>14&&E[y-1]>0)E[y]=E[y-1]??-1;for(let y=H-1;y>=0;y--)if(E[y]<0)E[y]=E[y+1]??W;
  const c1=hexC('#5cc8e4'),c2=hexC('#1c7cc0'),gx=2*(ox+YX)+186,sd=[[240,220,168],[228,204,148],[248,234,192]];
  for(let y=Math.max(0,B);y<H;y++){for(let x=E[y]+1;x<W;x++){const i=(y*W+x)*4,u=Math.min(1,(x-E[y])/150),v=Math.floor(u*9+((x+y)&1)*.5)/9;for(let q=0;q<3;q++)P[i+q]=c1[q]+(c2[q]-c1[q])*v;P[i+3]=255}
   for(let x=gx;x<E[y]-2;x++){const i=(y*W+x)*4,h=D[i]<<16|D[i+1]<<8|D[i+2],r=D[i],gg0=D[i+1],b0=D[i+2],sand=r>205&&gg0>165&&gg0<242&&b0>105&&b0<212;if(sand||G0.has(h)||h===0xffffff&&(y>H*.74||x>E[y]-20)||h===0x8fe0ea||h===0x4fb4dc||h===0xd8bc84)continue;const s=sd[spk(x>>1,y)%7===0?1:spk(x>>2,y)%9===0?2:0];P[i]=s[0];P[i+1]=s[1];P[i+2]=s[2];P[i+3]=255}}
  g.putImageData(O,0,0);fvE=E;SCA(-1,0,{lk:[]},g,X=>{const x=y=>fvE[clamp(y,0,H-1)];X.palm(x(oy*2+250)-34,oy*2+252);X.palm(x(oy*2+340)-52,oy*2+346);X.flow(x(oy*2+290)-40,oy*2+294,1);X.flow(x(oy*2+200)-38,oy*2+186,3)})}
 fvA=a;fvB=b}
const L0F=()=>(2*ox%480)-480;
/* what moves: people on the village road, animals, boats and the light on the water */
function farmLife(wg,now){farmVillage();const W=lo.width*2,H=lo.height*2,C=TH.cu,B=C===2?oy*2+4:oy*2+25,L=2*ox,T0=2*oy,low=H-(T0+412),F=calm?0:Math.floor(now/100)%24,t=calm?0:now/1000;wg.save();wg.setTransform(1,0,0,1,0,0);wg.drawImage(fvA,0,0);
 SCA(-1,F,{lk:[]},wg,X=>{const g=wg;
  if(C===0){for(let i=0;i<80;i++){const y=B+6+rnd(i,3)*(H-B-10),e=fvE[Math.floor(y)]??W,x=e+10+rnd(i)*(W-e-10)+Math.sin(t*1.3+i)*5;if(x<W)R(g,i%3?'#ffffff80':'#d8f6ffb0',x,y,5+rnd(i,7)*12,1)}for(let y=B;y<H;y+=1){const e=fvE[y];if(e<W&&y%2===0)R(g,'#ffffffb0',e+Math.round(Math.sin(y*.12+t*2)*3)+2,y,3,1)}
   const s=y=>fvE[clamp(Math.round(y),0,H-1)];X.boat(s(T0+352)+58+Math.sin(t*.4)*5,T0+352,0);X.crb(s(T0+392)-90,T0+200,.3)}
  if(B>30){const n=Math.ceil(W/190);for(let i=0;i<n;i++){const sp=20000+i*3100;X.folkWalk(i%4,30+i*190,B-(C===0?14:3),120,(now/sp+i*.37)-X.T,1)}if(C===0)X.gull(L+120,16,.2);else if(C===1){X.gull(W-120,30,.2);X.gull(W-60,T0+300,.7)}}
  wg.drawImage(fvB,0,0);
  if(L>90&&low>16){const y=H-8;X.dog(L-86,y,0,C===1?['#fbf2e0','#c4b094','#ffffff']:['#f0c488','#b07c44','#ffe4b8']);if(C===1)X.magpie(L-34,y,1,.3);else if(C===2)X.kitty(L-34,y,1);else X.hen(L-34,y,1,.2);X.flow(12,y-2,C+1)}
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
