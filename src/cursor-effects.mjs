// Local visual effect only: no pointer data is stored, transmitted or logged.
const glow=document.getElementById('cursor-glow');
if(glow){
 const media=matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
 let frame=0,x=0,y=0,tx=0,ty=0,visible=false;
 const draw=()=>{frame=0;x+=(tx-x)*.19;y+=(ty-y)*.19;glow.style.transform='translate3d('+Math.round(x)+'px,'+Math.round(y)+'px,0)';if(Math.abs(tx-x)+Math.abs(ty-y)>.8)frame=requestAnimationFrame(draw);};
 const hide=()=>{visible=false;glow.classList.remove('cursor-active');cancelAnimationFrame(frame);frame=0;};
 const move=e=>{if(!media.matches||e.pointerType!=='mouse'||e.target.closest?.('dialog, .cookie-banner')){hide();return;}tx=e.clientX;ty=e.clientY;if(!visible){x=tx;y=ty;visible=true;glow.style.transform='translate3d('+x+'px,'+y+'px,0)';glow.classList.add('cursor-active');}if(!frame)frame=requestAnimationFrame(draw);};
 document.addEventListener('pointermove',move,{passive:true});document.documentElement.addEventListener('pointerleave',hide);window.addEventListener('blur',hide);document.addEventListener('visibilitychange',()=>{if(document.hidden)hide();});media.addEventListener('change',hide);
}
