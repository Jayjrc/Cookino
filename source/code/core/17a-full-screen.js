
/* ───────── full screen ─────────
   The whole page goes full screen, so the frame around the game can turn and fit it. A phone is also turned sideways where that is allowed.
   An iPhone cannot do this from a button: there it works from the Home Screen, and the button tells how */
{let D=document,W=window;try{if(parent!==window&&parent.document){D=parent.document;W=parent}}catch{}
const el0=D.documentElement,can=!!(el0.requestFullscreen||el0.webkitRequestFullscreen),is=()=>!!(D.fullscreenElement||D.webkitFullscreenElement),
 app=()=>W.navigator.standalone===true||!is()&&W.matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches;
const show=()=>{const on=is();$('fs1').textContent=on?'Leave full screen':'Full screen';$('fs2').lastChild.textContent=on?'On':'Off';$('fs2').setAttribute('aria-pressed',on);$('fs1').hidden=$('fs2').hidden=app()||!can&&!coarse()};
const flip=async()=>{if(!can){$('fsh').hidden=false;$('fshx').focus({preventScroll:true});return}
 try{if(is())await(D.exitFullscreen||D.webkitExitFullscreen).call(D);else{await(el0.requestFullscreen?el0.requestFullscreen({navigationUI:'hide'}):el0.webkitRequestFullscreen());if(coarse())W.screen.orientation?.lock?.('landscape').catch(()=>{})}}catch{}show()};
$('fs1').onclick=$('fs2').onclick=flip;$('fshx').onclick=()=>{$('fsh').hidden=true};
for(const t of['fullscreenchange','webkitfullscreenchange'])D.addEventListener(t,show);show()}
