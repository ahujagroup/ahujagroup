import {createStackerRenderer} from './stacker.mjs';
const wrapper=document.querySelector('.stacker-travel'),model=document.querySelector('#travelling-product');
if(wrapper&&model){
 const stops=[...wrapper.querySelectorAll('.stacker-stop')],reduced=matchMedia('(prefers-reduced-motion: reduce)'),draw=createStackerRenderer(model);
 const clamp=v=>Math.min(1,Math.max(0,v)),ease=v=>v*v*v*(v*(v*6-15)+10);
 let frame=0,lastTime=0,position=0,target=0,lastDraw=NaN,landmarks=[],trigger=0,measureNeeded=true,initialized=false;
 function measure(){
  const y=window.scrollY;
  landmarks=stops.map(el=>el.getBoundingClientRect().top+y);
  trigger=window.innerHeight*(innerWidth<=760?.68:.46);
  measureNeeded=false;
 }
 function progress(){
  const y=window.scrollY+trigger;
  if(y<=landmarks[0])return 0;
  if(y<landmarks[1])return .5*clamp((y-landmarks[0])/Math.max(1,landmarks[1]-landmarks[0]));
  return .5+.5*clamp((y-landmarks[1])/Math.max(1,landmarks[2]-landmarks[1]));
 }
 function render(now){
  frame=0;
  if(measureNeeded)measure();
  target=reduced.matches?0:progress();
  if(!initialized||reduced.matches){position=target;initialized=true}
  else{
   const dt=lastTime?Math.min(64,Math.max(1,now-lastTime)):16.67;
   // Frame-rate independent damping, including touch momentum and direction changes.
   position+=(target-position)*(1-Math.exp(-dt/85));
   if(Math.abs(target-position)<.0005)position=target;
  }
  lastTime=now;
  if(position!==lastDraw){
   const up=ease(clamp(position*2)),down=ease(clamp((position-.5)*2));
   draw(.69+.36*up-.45*down,.08+.83*up-.45*down);
   model.style.setProperty('--stage-zoom',String(reduced.matches?1:1+.055*up-.07*down));
   lastDraw=position;
  }
  if(position!==target)frame=requestAnimationFrame(render);
  else lastTime=0;
 }
 function update(){if(!frame)frame=requestAnimationFrame(render)}
 function invalidate(){measureNeeded=true;update()}
 addEventListener('scroll',update,{passive:true});
 addEventListener('resize',invalidate,{passive:true});
 addEventListener('pageshow',invalidate,{passive:true});
 reduced.addEventListener('change',invalidate);
 if('ResizeObserver' in window){const observer=new ResizeObserver(invalidate);observer.observe(wrapper);for(const stop of stops)observer.observe(stop)}
 if(document.fonts?.ready)document.fonts.ready.then(invalidate);
 update();
}
