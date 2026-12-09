// Local decorative cursor follower. No pointer data is collected or transmitted.
const glow=document.getElementById('cursor-glow');
if(glow){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let frame=0,x=0,y=0,tx=0,ty=0,visible=false;
 const position=()=>{glow.style.transform='translate3d('+Math.round(x)+'px,'+Math.round(y)+'px,0)';glow.style.setProperty('--cursor-tilt',Math.max(-12,Math.min(12,(tx-x)*.2))+'deg');const img=glow.querySelector('img');if(img){img.style.left=tx>innerWidth-86?'-80px':'14px';img.style.top=ty>innerHeight-84?'-78px':'12px';}};
 const draw=()=>{frame=0;x+=(tx-x)*.23;y+=(ty-y)*.23;position();if(Math.abs(tx-x)+Math.abs(ty-y)>.6)frame=requestAnimationFrame(draw);};
 const hide=()=>{visible=false;glow.classList.remove('cursor-active','cursor-link');cancelAnimationFrame(frame);frame=0;};
 const move=e=>{if(reduced.matches||e.pointerType==='touch'||e.target.closest?.('dialog[open], .cookie-banner:not([hidden]),input,textarea,select')){hide();return;}tx=e.clientX;ty=e.clientY;if(!visible){x=tx;y=ty;visible=true;position();glow.classList.add('cursor-active');}glow.classList.toggle('cursor-link',Boolean(e.target.closest?.('a,button,summary')));if(!frame)frame=requestAnimationFrame(draw);};
 document.addEventListener('pointermove',move,{passive:true});document.documentElement.addEventListener('pointerleave',hide);window.addEventListener('blur',hide);document.addEventListener('visibilitychange',()=>{if(document.hidden)hide();});reduced.addEventListener('change',hide);
}
