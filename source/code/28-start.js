setInterval(menus,200);
const boot=d=>{ui();requestAnimationFrame(frame);
 let ok=0;setTimeout(()=>{if(!ok)say('Online rooms don’t work in this browser. You can still cook alone or with NPCs.')},8000);
 const got=async r=>{if(!r)return;ok=1;root=r;say('');{const c=location.hash.slice(1).toUpperCase();if(CODE.test(c)){$('join').value=c;say('You’re invited! Type your name, then press Join.');$('join').scrollIntoView({block:'center'})}}root.onPeers(()=>{},()=>{root=null;leave('The online connection ended. Reload to try again.')});
  if(typeof d?.code==='string'&&CODE.test(d.code)&&mode==='home'){await enter(d.code,d.host,d.md);team=d.team;teamT=Date.now()}};
 Promise.resolve(window.claude?.use?.('room')).then(got).catch(()=>{})};
window.claude?.hot?.snapshot?.(()=>({code,host,team,md:S?.md||2}));
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
