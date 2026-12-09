const menuButton = document.querySelector('.nav-toggle');
const menu = document.querySelector('#main-navigation');

if (menuButton && menu) {
  const setMenu = (open) => {
    menuButton.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
  };

  menuButton.addEventListener('click', () => {
    setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
  });

  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menuButton.focus();
    }
  });

  const desktop = window.matchMedia('(width > 51rem)');
  desktop.addEventListener('change', () => setMenu(false));
}


const filters = document.querySelector('.project-filters');
if (filters) {
 const cards=[...document.querySelectorAll('[data-project-category]')];
 const system=filters.elements.system, industry=filters.elements.industry;
 function read(){const q=new URLSearchParams(location.search);system.value=q.get('system')||'';industry.value=q.get('industry')||'';render(false);}
 function render(update=true){let count=0;for(const card of cards){card.hidden=!!((system.value&&card.dataset.projectCategory!==system.value)||(industry.value&&card.dataset.industry!==industry.value));if(!card.hidden)count++}filters.querySelector('[role=status]').textContent=count+' of '+cards.length+' projects shown';if(update){const url=new URL(location.href);for(const input of [system,industry]){if(input.value)url.searchParams.set(input.name,input.value);else url.searchParams.delete(input.name)}history.pushState({},'',url)}}
 filters.hidden=false;read();filters.addEventListener('change',()=>render());filters.addEventListener('reset',()=>{system.value='';industry.value='';render()});filters.addEventListener('submit',e=>e.preventDefault());window.addEventListener('popstate',read);
}
const form=document.querySelector('#request-form');
if(form){
 const q=new URLSearchParams(location.search), type=form.elements.type, context=form.elements.context, status=document.querySelector('#form-status'), submit=form.querySelector('button[type=submit]');
 if(['project','equipment','service'].includes(q.get('type')))type.value=q.get('type');
 context.value=(q.get('context')||'').slice(0,200);
 function adjust(){document.querySelector('#technical-label').firstChild.textContent=type.value==='service'?'Optional equipment model, fault details and urgency':type.value==='equipment'?'Optional model, capacity, pressure and quantity':'Optional pressure, flow, capacity or target date';}
 type.addEventListener('change',adjust);adjust();
 form.addEventListener('submit',async e=>{e.preventDefault();if(!form.reportValidity())return;submit.disabled=true;status.textContent='Submitting your request…';try{const res=await fetch(form.action,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))});const result=await res.json();if(!res.ok||!result.reference)throw Error(result.message||'Unable to submit. Please retry or contact us directly.');status.textContent='Your '+type.options[type.selectedIndex].text.toLowerCase()+' has been recorded. Reference: '+result.reference;form.reset();adjust();window.dispatchEvent(new CustomEvent('ahuja:enquiry-recorded',{detail:{type:result.type}}));}catch(error){status.textContent=error.message||'Unable to submit. Your information is still here.';}finally{submit.disabled=false;}});
}
