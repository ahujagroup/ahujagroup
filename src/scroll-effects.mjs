// Progressive enhancement: no content is hidden in the HTML or by default CSS.
export function counterValue(target,progress){const p=Math.max(0,Math.min(1,progress));return Math.min(target,Math.round(target*(1-Math.pow(1-p,3))));}
export function counterText(target,suffix,progress){return String(counterValue(target,progress))+suffix;}
if(typeof document!=='undefined'&&typeof IntersectionObserver==='function'&&typeof matchMedia==='function'){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const counters=new Map(),frames=new Map();
 const finish=(el)=>{const c=counters.get(el);if(!c)return;cancelAnimationFrame(frames.get(el)||0);frames.delete(el);el.textContent=c.final;};
 for(const el of document.querySelectorAll('main [data-count-to]')){const target=Number(el.dataset.countTo);if(Number.isSafeInteger(target)&&target>=0)counters.set(el,{target,suffix:el.dataset.countSuffix||'',final:el.textContent});}
 const countObserver=new IntersectionObserver(entries=>{
  for(const e of entries){if(!e.isIntersecting)continue;const el=e.target;countObserver.unobserve(el);const c=counters.get(el);if(!c||reduced.matches){finish(el);continue;}const begin=performance.now();const duration=1400;el.textContent=counterText(c.target,c.suffix,0);
   const tick=now=>{if(reduced.matches||now-begin>=duration){finish(el);return;}el.textContent=counterText(c.target,c.suffix,(now-begin)/duration);frames.set(el,requestAnimationFrame(tick));};frames.set(el,requestAnimationFrame(tick));
  }
 },{threshold:.15});
 const selector=[
 '.section-head > div','.highlight-item','.proof-item','.brand-index > a','.capability-index > a','.project-card','.solution-card','.industry-grid > a','.delivery-grid > li','.delivery-grid > article','.award-item','.customer-group','.association-showcase > li','.resource-grid > a','.info-card','.vertical-grid > a','.leadership-grid > article','.detail-grid > figure','.detail-grid > .detail-copy','.detail-grid > .detail-image','.story-grid > *','.flagship > figure','.flagship > div','.stacker-stop:not(.stacker-intro) > h2','.stacker-stop:not(.stacker-intro) > p','.stacker-stop:not(.stacker-intro) > .stacker-points','.stacker-stop:not(.stacker-intro) > .hero-actions','.highlight-action','.contact-inner > div','.page-hero .section-intro'
 ].join(',');
 const targets=[...document.querySelectorAll('main '+selector.split(',').join(',main '))];const targetSet=new Set(targets);
 const active=new Set(),observed=new Set();
 const revealObserver=new IntersectionObserver(entries=>{
  for(const e of entries){if(!e.isIntersecting)continue;const el=e.target;revealObserver.unobserve(el);observed.delete(el);if(reduced.matches||el.matches(':focus-within'))continue;
   const siblings=[...el.parentElement.children].filter(s=>targetSet.has(s));const idx=Math.max(0,siblings.indexOf(el));el.classList.add('scroll-reveal-enter','scroll-delay-'+Math.min(idx%4,3));active.add(el);
   const cleanup=()=>{el.classList.remove('scroll-reveal-enter','scroll-delay-0','scroll-delay-1','scroll-delay-2','scroll-delay-3');active.delete(el);el.removeEventListener('animationend',cleanup);el.removeEventListener('animationcancel',cleanup);};el.addEventListener('animationend',cleanup);el.addEventListener('animationcancel',cleanup);
  }
 },{threshold:.035,rootMargin:'0px 0px -4% 0px'});
 // The initial viewport and any element focused by keyboard remain immediately visible.
 if(!reduced.matches){for(const el of targets){if(el.getBoundingClientRect().top>innerHeight*.96){observed.add(el);revealObserver.observe(el);}}for(const el of counters.keys())countObserver.observe(el);}
 const clear=()=>{revealObserver.disconnect();countObserver.disconnect();observed.clear();for(const el of active)el.classList.remove('scroll-reveal-enter','scroll-delay-0','scroll-delay-1','scroll-delay-2','scroll-delay-3');active.clear();for(const el of counters.keys())finish(el);};
 reduced.addEventListener?.('change',e=>{if(e.matches)clear();});
 addEventListener('pagehide',clear);addEventListener('pageshow',e=>{if(e.persisted)clear();});
}
