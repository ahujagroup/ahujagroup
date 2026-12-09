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
 const interest=form.elements.interest, forkliftFields=document.querySelector('#forklift-fields');if(interest&&forkliftFields){if([...interest.options].some(o=>o.value===q.get('interest')))interest.value=q.get('interest');else if(/^HANGCHA/i.test(context.value))interest.value='HANGCHA';const update=()=>{const show=interest.value==='HANGCHA';forkliftFields.hidden=!show;forkliftFields.disabled=!show;};interest.addEventListener('change',update);form.addEventListener('reset',()=>setTimeout(update,0));update();if(form.elements.forklift&&[...form.elements.forklift.options].some(o=>o.value===q.get('forklift')))form.elements.forklift.value=q.get('forklift');}
 function adjust(){document.querySelector('#technical-label').firstChild.textContent=type.value==='service'?'Optional equipment model, fault details and urgency':type.value==='equipment'?'Optional model, capacity, pressure and quantity':'Optional pressure, flow, capacity or target date';}
 type.addEventListener('change',adjust);adjust();
 const emailButton=document.querySelector('#email-enquiry');emailButton?.addEventListener('click',()=>{if(!form.reportValidity())return;const fields=new FormData(form);const lines=[['Name','name'],['Company','company'],['Email or phone','contact'],['Site location','location'],['Reference','context'],['Requirement','description'],['Technical details','technical'],['Product interest','interest'],['Forklift type','forklift'],['Capacity (kg)','load'],['Lift height (mm)','lift'],['Fuel / battery','power'],['Quantity','quantity'],['Application','application']].map(([label,key])=>label+': '+String(fields.get(key)||''));const subject=type.options[type.selectedIndex].text+' – '+String(fields.get('company')||'');const uri='mailto:'+emailButton.dataset.recipient+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(lines.join('\r\n'));if(uri.length>1800){status.textContent='Your enquiry is too long for an email link. Please copy the requirements into your email or contact our team directly.';return;}status.textContent='An email draft will open in your email application. Review and send it to complete your enquiry.';location.href=uri;});
 form.addEventListener('submit',async e=>{e.preventDefault();if(!form.reportValidity())return;submit.disabled=true;status.textContent='Submitting your request…';try{const res=await fetch(form.action,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))});const result=await res.json();if(!res.ok||!result.reference)throw Error(result.message||'Unable to submit. Please retry or contact us directly.');status.textContent='Your '+type.options[type.selectedIndex].text.toLowerCase()+' has been recorded. Reference: '+result.reference;form.reset();adjust();window.dispatchEvent(new CustomEvent('ahuja:enquiry-recorded',{detail:{type:result.type}}));}catch(error){status.textContent=error.message||'Unable to submit. Your information is still here.';}finally{submit.disabled=false;}});
}

const dialog=document.querySelector('#image-dialog');
if(dialog&&typeof dialog.showModal==='function'){
 let trigger;
 document.querySelectorAll('.inspect-image').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();trigger=link;const img=dialog.querySelector('img');img.src=link.href;img.alt=link.dataset.caption||'';dialog.querySelector('figcaption').textContent=img.alt;dialog.showModal();dialog.querySelector('button').focus()}));
 dialog.querySelector('button').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>trigger?.focus());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
}
const search=document.querySelector('#site-search');
if(search){const input=search.elements.q,results=[...document.querySelectorAll('[data-search]')];const render=()=>{const words=input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);let n=0;for(const el of results){el.hidden=!words.every(w=>el.dataset.search.includes(w));if(!el.hidden)n++}document.querySelector('#search-count').textContent=n+' matching results';};input.value=new URLSearchParams(location.search).get('q')||'';render();input.addEventListener('input',render);search.addEventListener('submit',e=>{e.preventDefault();const url=new URL(location.href);if(input.value.trim())url.searchParams.set('q',input.value.trim());else url.searchParams.delete('q');history.replaceState({},'',url);render()})}
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a)return;const h=a.getAttribute('href');const kind=h.startsWith('tel:')?'call':h.startsWith('mailto:')?'email':h.includes('wa.me/')?'whatsapp':null;if(kind)window.dispatchEvent(new CustomEvent('ahuja:contact-click',{detail:{type:kind}}));});
const navGroup=document.querySelector('.nav-solutions');
if(navGroup){const toggle=navGroup.querySelector('.solutions-toggle'),panel=navGroup.querySelector('.nav-popover'),desktop=matchMedia('(min-width:51.01rem) and (hover:hover)');let timer=0;const setOpen=(open)=>{clearTimeout(timer);navGroup.dataset.open=String(open);toggle.setAttribute('aria-expanded',String(open));};
 navGroup.addEventListener('pointerenter',e=>{if(desktop.matches&&e.pointerType!=='touch'){delete navGroup.dataset.dismissed;setOpen(true);}});
 navGroup.addEventListener('pointerleave',()=>{if(desktop.matches){timer=setTimeout(()=>{if(!navGroup.matches(':focus-within'))setOpen(false);},120);delete navGroup.dataset.dismissed;}});
 toggle.addEventListener('click',e=>{if(desktop.matches&&e.detail>0){delete navGroup.dataset.dismissed;setOpen(true);}else{delete navGroup.dataset.dismissed;setOpen(navGroup.dataset.open!=='true');}});
 navGroup.addEventListener('focusout',e=>{if(!navGroup.contains(e.relatedTarget)&&!navGroup.matches(':hover'))setOpen(false);});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&(navGroup.dataset.open==='true'||navGroup.matches(':hover'))){navGroup.dataset.dismissed='true';setOpen(false);toggle.focus();}});
 document.addEventListener('click',e=>{if(!navGroup.contains(e.target))setOpen(false);});desktop.addEventListener('change',()=>{delete navGroup.dataset.dismissed;setOpen(false);});}

const themeButton=document.querySelector('#theme-toggle');
function refreshTheme(){const dark=document.documentElement.dataset.theme==='dark';if(themeButton){themeButton.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');themeButton.setAttribute('aria-pressed',String(dark));themeButton.firstElementChild.textContent=dark?'☀':'☾';themeButton.querySelector('.theme-label').textContent=dark?'Light':'Dark'}document.querySelector('meta[name=theme-color]')?.setAttribute('content',dark?'#111216':'#f5f5f7')}
refreshTheme();themeButton?.addEventListener('click',()=>{const theme=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=theme;try{localStorage.setItem('ahuja-theme',theme)}catch{}refreshTheme()});
const cookieBanner=document.querySelector('#cookie-banner'),cookieSettings=document.querySelector('#cookie-settings');
if(cookieBanner){let choice;try{choice=localStorage.getItem('ahuja-cookie-consent-v1')}catch{}cookieBanner.hidden=!(!['all','essential'].includes(choice));cookieBanner.querySelectorAll('[data-cookie]').forEach(btn=>btn.addEventListener('click',()=>{try{localStorage.setItem('ahuja-cookie-consent-v1',btn.dataset.cookie)}catch{}cookieBanner.hidden=true;cookieSettings?.focus({preventScroll:true})}));cookieSettings?.addEventListener('click',()=>{cookieBanner.hidden=false;cookieBanner.querySelector('button').focus()});}
const logoGroups=[...document.querySelectorAll('.partner-mark,.customer-logo-slot')];
function syncLogo(group){const dark=document.documentElement.dataset.theme==='dark';const images=[...group.querySelectorAll('img')];if(!images.length)return;const selected=images.find(img=>dark?img.classList.contains('logo-night'):img.classList.contains('logo-day'))||images[0];const ready=selected.complete&&selected.naturalWidth>0;const failed=selected.dataset.failed==='yes';group.classList.toggle('logo-ready',ready);group.classList.toggle('logo-failed',failed);for(const img of images)img.classList.toggle('is-loaded',img.complete&&img.naturalWidth>0);const fallback=group.querySelector('.customer-name-text');if(fallback)fallback.hidden=!failed;}
for(const group of logoGroups){for(const img of group.querySelectorAll('img')){img.addEventListener('load',()=>{delete img.dataset.failed;syncLogo(group)});img.addEventListener('error',()=>{img.dataset.failed='yes';syncLogo(group)});if(img.complete&&!img.naturalWidth&&img.getAttribute('src'))img.dataset.failed='yes';}syncLogo(group);}
themeButton?.addEventListener('click',()=>logoGroups.forEach(syncLogo));
const customerSearch=document.querySelector('#customer-search');if(customerSearch){const groups=[...document.querySelectorAll('[data-customer-group]')],status=document.querySelector('#customer-status');customerSearch.addEventListener('input',()=>{const q=customerSearch.value.toLowerCase().trim();let found=false;for(const g of groups){let visible=false;for(const li of g.querySelectorAll('[data-customer-name]')){li.hidden=!li.dataset.customerName.includes(q);if(!li.hidden)visible=true;}g.hidden=!visible;found=found||visible;}if(status)status.textContent=found?'':'No matching customers';});}
