import {stackerSVG} from './stacker.mjs';
const wrapper=document.querySelector('.stacker-travel'),model=document.querySelector('#travelling-product');
if(wrapper&&model){
 const stage=wrapper.querySelector('.stacker-stage'),phase=document.querySelector('#stacker-phase'),bar=stage.querySelector('.stacker-progress span'),stops=[...wrapper.querySelectorAll('.stacker-stop')],reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let frame=0,last=-1,shown=-1;
 const clamp=v=>Math.min(1,Math.max(0,v)),smooth=v=>v*v*(3-2*v);
 function render(){frame=0;const view=window.innerHeight;const points=stops.map(el=>el.getBoundingClientRect().top);const target=innerWidth<=760?view*.68:view*.46;let p=points[1]>target?clamp((target-points[0])/Math.max(1,points[1]-points[0]))*.5:.5+clamp((target-points[1])/Math.max(1,points[2]-points[1]))*.5;if(points[0]>target)p=0;const index=p<.25?0:p<.76?1:2;
 if(index!==shown){shown=index;phase.textContent=['01 / Equipment overview','02 / Lifting demonstration','03 / Application selection'][index]}
 if(reduced.matches){p=index===0?0:index===1?.6:1}
 if(Math.abs(p-last)<.006)return;last=p;const a=smooth(clamp(p*2)),d=smooth(clamp((p-.5)*2));const angle=.69+.36*a-.45*d,lift=.08+.83*a-.45*d;model.innerHTML=stackerSVG(angle,lift);model.style.setProperty('--draw-progress',String(220*(1-clamp((p-.12)*3.2))));bar.style.width=Math.round(p*100)+'%';stage.style.setProperty('--stage-zoom',String(1+.055*a-.07*d));}
 function update(){if(!frame)frame=requestAnimationFrame(render)}
 addEventListener('scroll',update,{passive:true});addEventListener('resize',update,{passive:true});reduced.addEventListener('change',()=>{last=-1;update()});update();
}
