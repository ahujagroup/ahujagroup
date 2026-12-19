import {icon as i} from './icons.js';
import {roadmaps, fullRoute, placeUrl} from './maps.js';

const root='/assets/field-7d42a9/';
// The capability for a shared field visit stays in the browser fragment.
// It is never passed to the account API or written to storage by the login page.
const sharedHash=()=>/^#visit=[a-zA-Z0-9_-]{43}$/.test(location.hash)?location.hash:'';
let sharedVisit=sharedHash();
const installed=new URLSearchParams(location.search).get('app')==='1'&&
  (window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true);
let installedVisit=false;
try{installedVisit=installed&&localStorage.getItem('visit-planner-installed-context')==='private'&&!!localStorage.getItem('visit-planner-access');}catch{}
const hasSharedVisit=()=>!!sharedVisit||installedVisit;
if('serviceWorker' in navigator&&window.isSecureContext)navigator.serviceWorker.register(root+'sw.js',{scope:root,updateViaCache:'none'}).catch(()=>{});
const $ = (s,root=document)=>root.querySelector(s);
const app=$('#app'), sheet=$('#sheet'), notice=$('#notice');
const e=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const brand=`<div class="brand"><img src="/assets/field-7d42a9/ui/mark.svg" width="40" height="44" alt="">Visit Planner</div>`;
const today=()=>new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);
const dateText=(t,short=false)=>new Date(t.date+'T12:00:00').toLocaleDateString('en-GB',{day:'numeric',month:short?'short':'long',year:'numeric',weekday:short?'short':'long'});
const clock=t=>t?((+t.slice(0,2)%12)||12)+t.slice(2)+(t.slice(0,2)>=12?' PM':' AM'):'';
const visits=t=>t.stops.slice(1,-1);
const count=t=>visits(t).filter(s=>s.done).length;
const status=t=>t.completed?'Completed':count(t)?'In progress':'Planned';
const owner=id=>state.users.find(u=>u.id===id);
const byId=id=>state.trips.find(t=>t.id===id);
const userTrips=id=>state.trips.filter(t=>t.ownerId===id);
const plural=(n,name)=>n+' '+name+(n===1?'':'s');
const button=(act,content,cls='soft',attr='')=>`<button type="button" class="${cls}" data-act="${act}" ${attr}>${content}</button>`;
const ib=(act,icon,label,attr='')=>button(act,i(icon),'icon-btn',`aria-label="${e(label)}" title="${e(label)}" ${attr}`);
const external=(url,content,cls,label='')=>`<a class="${cls}" target="_blank" rel="noopener noreferrer" href="${e(url)}" ${label?'aria-label="'+e(label)+'" title="'+e(label)+'"':''}>${content}</a>`;
const eye=()=>ib('eye','eye','Show password');
const avatar=(u,size='')=>`<span class="avatar ${size}">${e(u.name.split(/\s+/).slice(0,2).map(a=>a[0]).join('').toUpperCase())}</span>`;
const back=(url,text)=>`<a class="back" href="#${url}">${i('prev',18)} ${e(text)}</a>`;
const errorBox='<p class="error" role="alert"></p>';
let state, filter='All', search='', usersQuery='', timer, busy=false, draft, editingUser, confirmAction, revision=0;
let route='trips', id;
function toast(message){
  notice.textContent=message;
  notice.classList.add('visible');
  clearTimeout(timer);timer=setTimeout(()=>notice.classList.remove('visible'),3200);
}
function modal(title,content,wide=false){
  sheet.className=wide?'wide':'';
  sheet.innerHTML=`<div class="sheet-head"><h2 id="sheet-title">${e(title)}</h2>${ib('close','x','Close')}</div>${content}`;
  if(!sheet.open){
    if(typeof sheet.showModal==='function')sheet.showModal();
    else{
      sheet.classList.add('legacy-dialog');
      sheet.setAttribute('open','');
      app.setAttribute('aria-hidden','true');
      document.body.classList.add('modal-open');
    }
  }
  sheet.scrollTop=0;
}
function close(){
  if(sheet.open && typeof sheet.close==='function')sheet.close();
  sheet.removeAttribute('open');
  app.removeAttribute('aria-hidden');
  document.body.classList.remove('modal-open');
  sheet.innerHTML='';
  draft=null;editingUser=null;confirmAction=null;
}
function confirmDialog(title,copy,label,callback,destructive=true){
  confirmAction=callback;
  modal(title,`<div class="sheet-content"><p>${e(copy)}</p>${errorBox}</div>
    <div class="sheet-foot">${button('close','Cancel')}${button('confirm',label,destructive?'danger':'primary')}</div>`);
}
function showError(message){
  const el=$('.error',sheet.open?sheet:app);
  if(el){el.textContent=message;el.scrollIntoView({block:'nearest'});}
  else toast(message);
}
async function api(path,method='GET',data){
  let res,body;
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),15000);
  try{
    res=await fetch(root+'account/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({path,method,data}),cache:'no-store',signal:controller.signal});
    body=await res.json();
  }catch{throw Error('Connection interrupted. Please try again.');}
  finally{clearTimeout(timeout);}
  if(!res.ok)throw Object.assign(Error(body.error||'Please try again.'),{status:res.status});
  return body;
}
function signedOut(message=''){
  revision++;state=null;close();filter='All';search=usersQuery='';
  history.replaceState(null,'',location.pathname+location.search+sharedVisit);
  loginView(); if(message)showError(message);
}
async function transact(fn){
  if(busy)return;
  busy=true;revision++;
  const form=sheet.open?sheet:app;
  const submit=$('button[type=submit]',form);
  if(submit){submit.disabled=true;submit.classList.add('loading');}
  const error=$('.error',form);if(error)error.textContent='';
  try{await fn();}
  catch(err){
    if(err.status===401 && state)signedOut(err.message);
    else showError(err.message);
  }
  finally{busy=false;if(submit){submit.disabled=false;submit.classList.remove('loading');}}
}

// The server delivers the sign-in form even on a slow connection.
const initialForm=$('#login',app);
if(initialForm){
  $('#load-issue',initialForm)?.remove();
  $('.login-submit',initialForm).disabled=false;
  $('.shared-link',initialForm).hidden=!hasSharedVisit();
}
const loginMarkup=app.innerHTML;
function loginView(){
  document.title='Sign in · Visit Planner';
  app.innerHTML=loginMarkup;
}
function shell(content,tab){
  const links=[['trips','bag','My trips'],...(state.me.admin?[['users','users','Users']]:[]),['profile','user','Profile']];
  return `<header class="top"><div class="wrap"><a href="#trips" class="home">${brand}</a>
    <nav>${links.map(([url,ico,label])=>`<a href="#${url}" ${tab===url?'aria-current="page"':''}>${i(ico,21)} ${label}</a>`).join('')}</nav>
    <a href="#profile" class="who" aria-label="Open profile">${avatar(state.me)}<span>${e(state.me.name)}</span></a></div></header>
    <main class="wrap page">${content}</main>`;
}
function searchBox(name,value,placeholder){
  return `<div class="control search">${i('search')}<input aria-label="${placeholder}" type="search" id="${name}" value="${e(value)}" placeholder="${placeholder}"></div>`;
}
function progress(t){
  const total=visits(t).length,n=count(t);
  return `<div class="progress"><div class="between"><b>${total?n+' of '+plural(total,'visit')+' completed':'Direct route'}</b><span>${total?Math.round(n/total*100)+'%':status(t)}</span></div>
    <progress value="${total?n:+t.completed}" max="${total||1}" aria-label="Trip progress"></progress></div>`;
}
function badge(t){return `<span class="badge ${t.completed?'green':count(t)?'peach':''}">${status(t)}</span>`;}
function mapButton(t,cls='primary'){
  const parts=roadmaps(t.stops),link=parts.length===1?parts[0].url:fullRoute(t.stops);
  const text=i('map',21)+' Show roadmap';
  return link?external(link,text,cls):button('segments',text,cls,`data-id="${t.id}"`);
}
function empty(title,subtitle,action=''){
  return `<div class="empty panel">${i('route',42)}<h2>${e(title)}</h2><p class="muted">${e(subtitle)}</p>${action}</div>`;
}
function tripCard(t,hero){
  return `<article class="panel trip-card ${hero?'featured':''}">
    <a class="trip-cover" href="#trip/${t.id}">
      <div class="between">${badge(t)}<span class="date">${i('calendar',17)} ${dateText(t,true)}</span></div>
      <h2>${e(t.title)}</h2>
      <div class="endpoints">${i('route',18)}<span>${e(t.stops[0].name)} <span aria-hidden="true">→</span> ${e(t.stops[t.stops.length-1].name)}</span></div>
    </a>
    <div class="trip-actions">${progress(t)}<div class="buttons"><a href="#trip/${t.id}" class="${hero?'primary':'soft'}">View trip</a>${mapButton(t,hero?'soft':'text-btn')}</div></div>
  </article>`;
}
function tripList(){
  const own=userTrips(route==='user'?id:state.me.id);
  const filtered=own.filter(t=>(filter==='All'||status(t)===filter)&&
    [t.title,t.date,...t.stops.flatMap(s=>[s.name,s.address])].some(v=>v.toLowerCase().includes(search.trim().toLowerCase())));
  const order=t=>t.completed?3:count(t)>0?0:t.date>=today()?1:2;
  filtered.sort((a,b)=>order(a)-order(b)||(order(a)>1?-1:1)*a.date.localeCompare(b.date));
  if(!own.length)return empty('No trips yet','Create a trip to plan a route and track your visits.',newTripButton());
  if(!filtered.length)return empty('No matching trips','Try a different title, location or status.',button('reset','Clear filters'));
  return `<div class="trip-grid">${filtered.map((t,j)=>tripCard(t,j===0)).join('')}</div>`;
}
function newTripButton(){
  return button('new-trip',i('plus')+' New trip','primary');
}
function tripPage(user){
  const selected=user||state.me;
  return `${user?back('users','Users')+profileCard(user):''}
  <div class="page-title"><div>${user?'':`<p class="hello">Hello, ${e(state.me.name)}</p>`}
    <h1>${user?e(user.name)+'’s trips':'My trips'}</h1></div>${newTripButton()}</div>
    ${!user&&hasSharedVisit()?button('shared',i('route',19)+' Open shared visit','outline shared-link'):''}
    ${userTrips(selected.id).length?`<div class="toolbar"><div class="filters">${['All','Planned','In progress','Completed'].map(v=>button('filter',v,'chip',`aria-pressed="${filter===v}"`)).join('')}</div>
      ${searchBox('find-trips',search,'Search trips or places')}</div>`:''}
    <div id="results">${tripList()}</div>`;
}
function detail(t){
  const first=t.stops[0],last=t.stops[t.stops.length-1],u=owner(t.ownerId),other=u.id!==state.me.id;
  const parts=roadmaps(t.stops);
  return `<div class="between above">${back(other?'user/'+u.id:'trips',other?u.name+'’s trips':'My trips')}
    <div class="tools">${ib('copy-trip','copy','Duplicate trip')}${button('edit-trip',i('edit',18)+' Edit trip','text-btn')}</div></div>
    <div class="detail">
    <section class="panel summary">
      <div class="scenic"><div>${badge(t)}<h1>${e(t.title)}</h1><div class="date">${i('calendar',17)} ${dateText(t)}</div></div></div>
      <div class="summary-info">
        ${other?`<p class="row">${i('user')} ${e(u.name)}</p>`:''}
        <div class="times">
          <div>${i('clock')}<span>${t.id==='indore'?'Hotel departure':'Departure'}</span><strong>${clock(first.time)||'Flexible'}</strong></div>
          <div>${i('flag')}<span>${t.id==='indore'?'Airport deadline':'Arrival by'}</span><strong>${clock(last.time)||'Flexible'}</strong></div>
        </div>
        ${t.notes?`<p class="notes">${e(t.notes)}</p>`:''}
        ${progress(t)}
        <div class="map-actions">${mapButton(t)}
        ${parts.length>1&&fullRoute(t.stops)?button('segments',i('route',18)+' Open in '+parts.length+' sections','text-btn',`data-id="${t.id}"`):''}</div>
      </div>
    </section>
    <section class="panel itinerary">
      <div class="between"><h2>Visit sequence</h2><span class="muted">${plural(visits(t).length,'visit')}</span></div>
      <ol>${t.stops.map((s,j)=>{
        const mid=j>0&&j<t.stops.length-1,link=placeUrl(s);
        return `<li class="${mid&&s.done?'done':''}">
          <div class="node"><span>${mid?j:i(j?'flag':'pin',18)}</span></div>
          <div class="stop-info"><div class="row">${mid?'':`<span class="kind">${j?'End':'Start'}</span>`}
            ${s.time?`<time>${!mid&&j?'By ':''}${clock(s.time)}</time>`:''}</div>
            <h3>${e(s.name)}</h3>
            ${s.address&&s.address!==s.name?`<p>${e(s.address)}</p>`:''}
            ${s.notes?`<p class="notes">${e(s.notes)}</p>`:''}
            ${mid&&s.done?'<span class="completed">Completed</span>':''}
          </div>
          <div class="stop-tools">
            ${link?external(link,i('pin',20),'place icon-btn','Open '+s.name+' in Google Maps'):''}
            ${mid?button('toggle',`<span>${s.done?i('check',17):''}</span>`,'tick',`aria-pressed="${s.done}" aria-label="${s.done?'Reopen':'Complete'} ${e(s.name)}" data-index="${j}"`):''}
          </div>
        </li>`;
      }).join('')}</ol>
      <div class="finish">${button('complete',i(t.completed?'route':'check')+(t.completed?' Reopen trip':' Complete trip'),'soft')}
        ${ib('delete-trip','trash','Delete trip')}</div>
    </section></div>`;
}
function segments(t){
  const parts=roadmaps(t.stops);
  modal('Google Maps directions',`<div class="sheet-content"><p>${parts.length?'Google Maps may limit stops on mobile. Open these sections in order.':'These locations are too long for Google Maps. Edit the trip and use shorter addresses or coordinates.'}</p>
    ${parts.map(({url,from,to},j)=>external(url,`<span><strong>Section ${j+1}</strong><br>${e(t.stops[from].name)} → ${e(t.stops[to].name)}</span>${i('external')}`,'map-link')).join('')}
  </div>`);
}
function profileCard(u){
  return `<section class="panel profile-card"><div class="identity">${avatar(u,'large')}<div><h2>${e(u.name)}</h2><p class="muted">@${e(u.username)} · ${u.admin?'Administrator':u.active?'Active':'Inactive'}</p></div></div>
    ${u.email?`<div class="row">${i('mail')} ${e(u.email)}</div>`:''}${u.phone?`<div class="row">${i('phone')} ${e(u.phone)}</div>`:''}
    ${state.me.admin?`<div class="buttons">${button('edit-user',i('edit',18)+(u.admin?' Edit profile':' Edit user'),'soft',`data-id="${u.id}"`)}${u.admin?'':ib('delete-user','trash','Delete user',`data-id="${u.id}"`)}</div>`:''}
  </section>`;
}
function usersList(){
  return state.users.filter(u=>[u.name,u.username,u.email,u.phone].some(v=>v.toLowerCase().includes(usersQuery.trim().toLowerCase()))).map(u=>{
    const trips=userTrips(u.id);
    return `<a href="#${u.admin?'profile':'user/'+u.id}" class="account panel">${avatar(u)}
      <div class="account-info"><h3>${e(u.name)}</h3><p>@${e(u.username)} · ${u.admin?'Admin':u.active?'Active':'Inactive'}</p></div>
      <span class="tally">${plural(trips.length,'trip')}<br>${trips.filter(t=>t.completed).length} completed</span>${i('next')}</a>`;
  }).join('')||empty('No matching users','Try another name or username.');
}
function userPage(){
  return `<div class="page-title"><h1>Users</h1>${button('new-user',i('plus')+' New user','primary')}</div>${searchBox('find-users',usersQuery,'Search users')}<div class="accounts" id="results">${usersList()}</div>`;
}
function profile(){
  return `<div class="profile"><h1>My profile</h1>${profileCard(state.me)}
    ${!state.me.admin?'<p class="muted">Contact your admin to update your details or password.</p>':''}
    ${button('logout',i('logout')+' Sign out','outline')}</div>`;
}
function render(navigate=false){
  if(!state)return;
  const parts=location.hash.slice(1).split('/');
  route=parts[0]||'trips';id=parts[1];
  if(navigate){close();filter='All';search=usersQuery='';window.scrollTo(0,0);}
  let content,tab=route;
  if(route==='trip'&&byId(id)){
    content=detail(byId(id));tab=byId(id).ownerId===state.me.id?'trips':'users';
  }else if(route==='users'&&state.me.admin)content=userPage();
  else if(route==='user'&&state.me.admin&&owner(id)){content=tripPage(owner(id));tab='users';}
  else if(route==='profile')content=profile();
  else{route=tab='trips';content=tripPage();}
  app.innerHTML=shell(content,tab);
  document.title=$('h1',app).textContent+' · Visit Planner';
  if(navigate)$('.page').classList.add('enter');
}
function go(hash){
  close();
  if(location.hash==='#'+hash)render(true);else location.hash=hash;
}
window.addEventListener('hashchange',()=>{
  if(sharedHash())sharedVisit=sharedHash();
  if(state)render(true);
  else if($('.shared-link'))$('.shared-link').hidden=!hasSharedVisit();
});

function field(label,name,value='',attr=''){
  return `<label class="input-label">${label}<input name="${name}" value="${e(value)}" ${attr}></label>`;
}
function password(label,name,required=false){
  return `<div><label for="pw-${name}">${label}</label><div class="control"><input type="password" id="pw-${name}" name="${name}" autocomplete="${name==='password'?'new-password':'current-password'}" maxlength="256" ${name==='password'?'minlength="8" placeholder="At least 8 characters"':''} ${required?'required':''}>${eye()}</div></div>`;
}
function formFoot(text){
  return `<div class="sheet-foot">${errorBox}${button('close','Cancel')}<button type="submit" class="primary">${text}</button></div>`;
}
function accountForm(u){
  editingUser=u;
  modal(u?u.admin?'Edit profile':'Edit user':'New user',`<form id="account-form" autocomplete="off">
    <div class="sheet-content stack">
      ${field('Full name','name',u?.name,'required maxlength="120"')}
      ${field('Username','username',u?.username,`required maxlength="64" spellcheck="false" autocapitalize="none" ${u?.admin?'readonly':''}`)}
      ${field('Email <small>(optional)</small>','email',u?.email,'type="email" maxlength="254"')}
      ${field('Phone <small>(optional)</small>','phone',u?.phone,'type="tel" maxlength="40"')}
      ${!u?.admin?`<label class="check"><input type="checkbox" name="active" ${u?.active===false?'':'checked'}>Active account</label>`:password('Current password <small>(to change password)</small>','currentPassword')}
      ${password(u?'New password <small>(leave blank to keep)</small>':'Password','password',!u)}
    </div>${formFoot(u?'Save changes':'Create user')}</form>`);
}
async function saveAccount(form){
  const data=Object.fromEntries(new FormData(form));
  const u=editingUser;
  data.active=u?.admin||!!data.active;
  if(!data.password)delete data.password;
  state=await api(u?'users/'+u.id:'users',u?'PUT':'POST',data);
  const saved=state.users.find(a=>a.username===data.username.trim());
  go(saved.admin?'profile':'user/'+saved.id);
  toast(u?'Changes saved':'User created');
}
const blankStop=()=>({name:'',address:'',time:'',notes:'',done:false});
function stopRow(s,j,n){
  const mid=j>0&&j<n-1,label=mid?'Visit '+j:j?'Destination':'Starting point';
  return `<section class="stop-row" data-index="${j}"><div class="between"><h3>${label}</h3>
    ${mid?`<div class="tools">${ib('move-up','up','Move visit '+j+' up',j===1?'disabled':'')}
      ${ib('move-down','down','Move visit '+j+' down',j===n-2?'disabled':'')}${ib('remove','trash','Remove visit '+j)}</div>`:''}
    </div><div class="columns">
    ${field('Place','place',s.name,'required maxlength="160" placeholder="Place or business name"')}
    ${field(mid?'Time':j?'Arrive by':'Depart at','time',s.time,'type="time"')}</div>
    ${field('Location <small>(optional)</small>','address',s.address===s.name?'':s.address,'maxlength="250" placeholder="Street address or coordinates"')}
    <details ${s.notes?'open':''}><summary>Notes &amp; place link</summary>
    ${field('Notes','stopNotes',s.notes,'maxlength="1000"')}
    ${field('Google Maps place link','link',s.link,'type="url" maxlength="2048" placeholder="https://maps.app.goo.gl/…"')}</details>
  </section>`;
}
function stopEditor(){
  return draft.stops.map((s,j,all)=>(j===all.length-1?button('add-stop',i('plus')+' Add visit','add-stop'):'')+stopRow(s,j,all.length)).join('');
}
function readStops(){
  draft.stops=[...sheet.querySelectorAll('.stop-row')].map((row,j)=>{
    const get=key=>$('[name='+key+']',row).value;
    return {name:get('place'),address:get('address'),time:get('time'),notes:get('stopNotes'),link:get('link'),done:draft.stops[j].done};
  });
}
function stopAction(act,el){
  readStops();
  let j=Number(el.closest('.stop-row')?.dataset.index);
  const stops=draft.stops;
  if(act==='add-stop'){
    j=stops.length-1;stops.splice(j,0,blankStop());
  }else if(act==='remove'){
    stops.splice(j,1);
  }else{
    const k=j+(act==='move-up'?-1:1);
    [stops[k],stops[j]]=[stops[j],stops[k]];j=k;
  }
  $('#editor').innerHTML=stopEditor();
  const row=$('.stop-row[data-index="'+j+'"]');
  if(act==='add-stop')$('input',row).focus({preventScroll:true});
  row.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
function tripForm(t,duplicate=false){
  draft=t?JSON.parse(JSON.stringify(t)):{ownerId:route==='user'?id:state.me.id,title:'',date:today(),notes:'',stops:[blankStop(),blankStop()],completed:false};
  if(duplicate){
    delete draft.id;delete draft.version;draft.date=today();draft.completed=false;
    draft.stops.forEach(s=>s.done=false);
  }
  modal(duplicate?'Duplicate trip':t?'Edit trip':'New trip',`<form id="trip-form">
    <div class="sheet-content stack">
      ${field('Trip title','title',draft.title,'required maxlength="160" placeholder="e.g. Indore visits"')}
      <div class="pair">${field('Visit date','date',draft.date,'type="date" required min="0001-01-01" max="9999-12-31"')}
      ${state.me.admin?`<label class="input-label">Assigned to<select name="ownerId">${state.users.map(u=>`<option value="${u.id}" ${draft.ownerId===u.id?'selected':''}>${e(u.name)} (@${e(u.username)})${u.active?'':' · Inactive'}</option>`).join('')}</select></label>`:''}</div>
      <div id="editor">${stopEditor()}</div>
      <label class="input-label">Trip notes <small>(optional)</small><textarea rows="2" name="notes" maxlength="4000">${e(draft.notes)}</textarea></label>
    </div>${formFoot(t&&!duplicate?'Save changes':'Save trip')}</form>`,true);
}
async function saveTrip(form){
  readStops();
  const data=new FormData(form);
  draft.title=data.get('title');draft.date=data.get('date');draft.notes=data.get('notes');
  draft.ownerId=data.get('ownerId')||state.me.id;
  if(visits(draft).length)draft.completed=visits(draft).every(s=>s.done);
  const update=!!draft.id,oldIds=new Set(state.trips.map(t=>t.id));
  state=await api(update?'trips/'+draft.id:'trips',update?'PUT':'POST',draft);
  const target=draft.id||state.trips.slice().reverse().find(t=>!oldIds.has(t.id)&&t.title===draft.title.trim()&&t.ownerId===draft.ownerId)?.id;
  go(target?'trip/'+target:'trips');
  toast('Trip saved');
}
async function updateProgress(index){
  const t=byId(id),next=JSON.parse(JSON.stringify(t));
  if(index!=null){
    next.stops[index].done=!next.stops[index].done;
    next.completed=visits(next).every(s=>s.done);
  }else{
    next.completed=!next.completed;
    visits(next).forEach(s=>s.done=next.completed);
  }
  const lastState=state;
  close();
  state={...state,trips:state.trips.map(tr=>tr.id===t.id?next:tr)};
  render();
  if(index!=null) $('.tick[data-index="'+index+'"]')?.focus({preventScroll:true});
  try{
    state=await api('trips/'+t.id,'PUT',next);
    if(next.completed)toast('Trip completed');
  }catch(err){
    state=lastState;render();
    if(err.status===409)await refresh();
    throw err;
  }
}
function clickAction(el){
  const a=el.dataset.act;
  if(a==='shared'&&hasSharedVisit()){
    location.assign(root+'shared/'+(installedVisit?'?app=1':'')+sharedVisit);return;
  }
  if(a==='eye'){
    const input=$('input',el.parentElement);
    const show=input.type==='password';
    input.type=show?'text':'password';el.innerHTML=i(show?'hide':'eye');
    el.title=show?'Hide password':'Show password';el.setAttribute('aria-label',el.title);return;
  }
  if(busy)return;
  if(a==='close')return close();
  if(a==='confirm')return transact(confirmAction);
  if(a==='help')return modal('Forgot password?',`<div class="sheet-content"><p>Ask your admin to reset your password. Give them your username so they can find your account.</p></div><div class="sheet-foot">${button('close','Got it','primary')}</div>`);
  if(a==='retry')return refresh();
  if(!state)return;
  const t=byId(id);
  switch(a){
    case 'filter':case 'reset':
      filter=a==='reset'?'All':el.textContent;
      if(a==='reset')search='';
      render();break;
    case 'segments':segments(byId(el.dataset.id));break;
    case 'new-user':accountForm();break;
    case 'edit-user':accountForm(owner(el.dataset.id));break;
    case 'delete-user':{
      const u=owner(el.dataset.id);
      if(userTrips(u.id).length)return toast('Reassign or delete this user’s trips first.');
      return confirmDialog('Delete user?','This will permanently delete the account for '+u.name+'.','Delete user',async()=>{
        state=await api('users/'+u.id,'DELETE');go('users');toast('User deleted');
      });
    }
    case 'new-trip':tripForm();break;
    case 'copy-trip':tripForm(t,true);break;
    case 'edit-trip':tripForm(t);break;
    case 'add-stop':case 'move-up':case 'move-down':case 'remove':stopAction(a,el);break;
    case 'delete-trip':confirmDialog('Delete trip?','This will permanently remove '+t.title+' and its visit history.','Delete trip',async()=>{
      state=await api('trips/'+t.id+'?version='+t.version,'DELETE');go(t.ownerId===state.me.id?'trips':'user/'+t.ownerId);toast('Trip deleted');
    });break;
    case 'toggle':transact(()=>updateProgress(+el.dataset.index));break;
    case 'complete':
      if(visits(t).length)confirmDialog(t.completed?'Reopen trip?':'Complete trip?',t.completed?'All visits will return to pending.':'All remaining visits will be marked complete.',t.completed?'Reopen':'Complete',()=>updateProgress(),false);
      else transact(()=>updateProgress());break;
    case 'logout':transact(async()=>{await api('logout','POST',{});signedOut();});break;
  }
}
document.addEventListener('click',ev=>{
  const el=ev.target.closest('[data-act]');if(el)clickAction(el);
});
document.addEventListener('submit',ev=>{
  ev.preventDefault();
  const f=ev.target;
  transact(async()=>{
    if(f.id==='login'){
      const data=Object.fromEntries(new FormData(f));data.remember=!!data.remember;
      state=await api('login','POST',data);render(true);
    }else if(f.id==='trip-form')await saveTrip(f);
    else if(f.id==='account-form')await saveAccount(f);
  });
});
document.addEventListener('input',({target})=>{
  if(target.id==='find-trips'){search=target.value;$('#results').innerHTML=tripList();}
  if(target.id==='find-users'){usersQuery=target.value;$('#results').innerHTML=usersList();}
});
sheet.addEventListener('cancel',ev=>{ev.preventDefault();if(!busy)close();});
sheet.addEventListener('invalid',ev=>{const d=ev.target.closest('details');if(d)d.open=true;},true);
document.addEventListener('touchstart',()=>{},{passive:true});
async function refresh(){
  if(busy||sheet.hasAttribute('open'))return;
  const captured=++revision;
  try{
    const next=await api('state');
    if(captured!==revision||sheet.hasAttribute('open'))return;
    if(!state||JSON.stringify(state)!==JSON.stringify(next)){state=next; render();}
  }catch(err){
    if(captured!==revision)return;
    if(err.status===401){if(state)signedOut('Please sign in again.');else if(!$('#login'))loginView();}
    else if(!state)showError(err.message);
    else toast(err.message);
  }
}
window.addEventListener('pageshow',ev=>{if(ev.persisted)refresh();});
document.addEventListener('visibilitychange',()=>{if(!document.hidden && state)refresh();});
setInterval(()=>{if(!document.hidden&&state&&!document.activeElement?.matches('input,textarea,select'))refresh();},60000);
refresh();
