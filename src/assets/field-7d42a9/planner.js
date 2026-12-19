'use strict';
const $=id=>document.getElementById(id), make=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e};
const privateVisit=location.hash.startsWith('#visit=');const appLaunch=new URLSearchParams(location.search).get('app')==='1';const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;let installedPrivate=false;try{installedPrivate=appLaunch&&standalone&&localStorage.getItem('visit-planner-installed-context')==='private'}catch{}let visitSecret=privateVisit?location.hash.slice(7):'';if(installedPrivate&&!visitSecret){try{visitSecret=localStorage.getItem('visit-planner-access')||''}catch{}}const cloudMode=!!visitSecret;const key=cloudMode?'tufit-field-7d42a9':'visit-planner-personal-v1', base=()=>({title:'Visit Planner',traveler:'',date:'',origin:'',departure:'',hotelPhone:'',hotelAddress:'',hotelWebsite:'',routeNote:'',stops:[]});
const str=v=>typeof v==='string'?v:'';
const fields=[['name','Company / stop'],['time','Appointment time','time'],['date','Appointment date','date'],['duration','Meeting duration (min)','number'],['travelEstimate','Drive allowance (min)','number'],['logo','Company logo URL','url'],['contact','Contact person'],['phone','Call number','tel'],['phone2','Alternate call number','tel'],['whatsapp','WhatsApp number (with country code)','tel'],['email','Email','email'],['email2','Alternate email','email'],['address','Address'],['map','Google Maps location / share URL','url'],['website','Website URL','url'],['lat','Latitude','number'],['lng','Longitude','number'],['notes','Agenda','textarea'],['visitNotes','Visit notes','textarea'],['actions','Action to be taken','textarea'],['actionOwner','Action owner'],['actionDue','Action due date','date'],['remarks','Remarks','textarea'],['requirements','Customer requirements','textarea'],['followup','Follow-up date','date'],['hotelKm','Distance from hotel (km)','number'],['hotelMinutes','Drive from hotel (min)','number'],['roadKm','Distance from previous stop (km)','number'],['roadMinutes','Drive from previous stop (min)','number'],['airportKm','Distance from airport (km)','number'],['airportMinutes','Drive from airport (min)','number'],['source','Reference','textarea']];
const tripFields=[['traveler','Visitor'],['date','Visit date','date'],['origin','Starting location'],['departure','Hotel departure time','time'],['hotelAddress','Hotel address'],['hotelPhone','Hotel phone','tel'],['hotelWebsite','Hotel website','url'],['routeNote','Planning note','textarea'],['lunchAfter','Break after stop','number'],['lunchMinutes','Break duration (min)','number'],['returnMinutes','Return drive (min)','number'],['estimateSpeed','Estimated speed (km/h)','number']];
const states=['Scheduled','On the way','Arrived','In progress','Completed','Cancelled','Skipped'];
const closed=s=>['Completed','Cancelled','Skipped'].includes(s.status);
const active=s=>['On the way','Arrived','In progress'].includes(s.status);
function normalize(p){if(!p||typeof p!=='object'||!Array.isArray(p.stops))throw Error('Invalid plan');const out=base();for(const [k] of tripFields)out[k]=str(p[k]);out.stops=p.stops.map(s=>{const x={};for(const [k] of fields)x[k]=str(s?.[k]);x.roadFrom=str(s?.roadFrom);x.hotelFrom=str(s?.hotelFrom);x.airportFrom=str(s?.airportFrom);x.airportRouteSource=str(s?.airportRouteSource);x.autoTime=s?.autoTime===true;x.arrivedAt=str(s?.arrivedAt);x.completedAt=str(s?.completedAt);x.status=states.includes(s?.status)?s.status:'Scheduled';return x});return out}
let plan=base(),editing=-1,tripMode=false,notesMode=false,distanceMode=false,watch=null,last=null,total=0,photo='';
function save(){
 if(!cloudMode){syncStatus('Session only');return}
 if(!cloudReady)return;
 cloudDirty=true;
 if(cloudConflict)return; // Preserve the conflict notice until the user resolves it.
 if(!navigator.onLine){
  syncStatus('Offline · unsaved changes. Keep this page open.');
  $('syncRetry').hidden=false;
  return;
 }
 syncStatus('Saving to cloud…');
 void flushCloud();
}
function read(){try{const v=JSON.parse(localStorage.getItem(key)||'null');if(v){plan=normalize(v.plan);total=Number(v.total)||0;photo=typeof v.photo==='string'?v.photo:''}}catch(e){}if(location.hash.startsWith('#plan=')){try{const incoming=normalize(JSON.parse(decodeURIComponent(location.hash.slice(6))));if(!plan.stops.length||JSON.stringify(incoming)===JSON.stringify(plan)||confirm('Load the shared itinerary and replace the plan on this device?')){plan=incoming;total=0;photo='';save()}history.replaceState(null,'',location.pathname)}catch(e){$('feedback').textContent='Could not read shared plan.'}}}
function safeUrl(v){try{const u=new URL(v);return u.protocol==='https:'||u.protocol==='http:'?u.href:null}catch(e){return null}}
function coords(s){if(!s||!s.lat?.trim()||!s.lng?.trim())return null;const a=Number(s.lat),b=Number(s.lng);return Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a)<=90&&Math.abs(b)<=180?[a,b]:null}
function dest(s){return routeEndpoint(s)?.text||s?.address||s?.name||''}
const q=encodeURIComponent;
function mapLink(s){return safeUrl(s.map)||'https://www.google.com/maps/search/?api=1&query='+q(dest(s))}
function dir(s){const target=routeEndpoint(s);if(!target)return null;return 'https://www.google.com/maps/dir/?api=1&destination='+q(target.text)+(target.placeId?'&destination_place_id='+q(target.placeId):'')+'&travelmode=driving&dir_action=navigate'}
function link(label,url){const a=make('a',label,'btn');a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a}
function button(label,fn,cls){const b=make('button',label,cls);b.type='button';b.addEventListener('click',fn);return b}
function phoneNumber(v){const n=v.trim().replace(/[() .-]/g,'');return /^\+?\d{7,15}$/.test(n)?n:''}
function whatsappNumber(v){const n=phoneNumber(v);if(!n)return '';if(n.startsWith('+'))return n.slice(1);if(n.length===10)return '91'+n;if(n.startsWith('0')&&n.length===11)return '91'+n.slice(1);return n.length>=11&&!n.startsWith('0')?n:''}
function validEmail(v){return /^[^\s@,;?&#]+@[^\s@,;?&#]+\.[^\s@,;?&#]+$/.test(v.trim())}
function direct(label,href){const a=make('a',label,'btn');a.href=href;return a}
function distance(a,b){const r=Math.PI/180,dlat=(b[0]-a[0])*r,dlng=(b[1]-a[1])*r,h=Math.sin(dlat/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin(dlng/2)**2;return 6371*2*Math.asin(Math.sqrt(Math.min(1,h)))}
const roadMatrix=new Map();
let routeMessage='',routeBusy=false,routeCalculated=false;
function airportStop(){return {name:'Indore Airport',address:'Devi Ahilyabai Holkar International Airport, Indore, Madhya Pradesh 452005',map:'https://www.google.com/maps/search/?api=1&query=Devi+Ahilyabai+Holkar+International+Airport+Indore&query_place_id=ChIJh6bRRS3_YjkRLRx0itemDz0',lat:'',lng:''}}
function hotelStop(p=plan){return {name:p.origin,address:p.hotelAddress||p.origin,map:'',lat:'',lng:''}}
function remainingStops(){return plan.stops.filter(s=>!closed(s))}
function routeStart(){const done=plan.stops.filter(s=>s.status==='Completed');return done.length?done[done.length-1]:hotelStop()}
function waypoint(s){if(!s)return null;try{const u=new URL(s.map),id=u.searchParams.get('query_place_id');if(id&&/^[A-Za-z0-9_-]{8,250}$/.test(id))return {placeId:id};const raw=u.searchParams.get('query')||u.searchParams.get('q')||'';const m=raw.match(/^(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)$/)||u.pathname.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/);if(m&&Math.abs(+m[1])<=90&&Math.abs(+m[2])<=180)return {latitude:+m[1],longitude:+m[2]}}catch{}const c=coords(s);if(c)return {latitude:c[0],longitude:c[1]};return s.address?.trim()?{address:s.address.trim()}:null}
function pointKey(s){return JSON.stringify(waypoint(s)||{name:s?.name||''})}
function legKey(a,b){return pointKey(a)+'→'+pointKey(b)}
function previousStop(s,p=plan){const seq=p.stops.filter(x=>!['Cancelled','Skipped'].includes(x.status)),i=seq.indexOf(s);return i>0?seq[i-1]:hotelStop(p)}
function metricNumber(v){if(v===null||v===undefined||String(v).trim()==='')return null;const n=Number(v);return Number.isFinite(n)&&n>=0?n:null}
function planningSpeed(p=plan){const n=Number(p.estimateSpeed);return Number.isFinite(n)&&n>=5&&n<=120?n:30}
function legMetrics(a,b,p=plan,matrix=roadMatrix){const key=pointKey(a),live=matrix.get(legKey(a,b));const hotel=b.hotelFrom===key,road=b.roadFrom===key,airport=b.airportFrom===key;const manualKm=(airport?metricNumber(b.airportKm):null)??(road?metricNumber(b.roadKm):null)??(hotel?metricNumber(b.hotelKm):null),manualMin=(airport?metricNumber(b.airportMinutes):null)??(road?metricNumber(b.roadMinutes):null)??(hotel?metricNumber(b.hotelMinutes):null);const meters=manualKm!==null?manualKm*1000:live?.meters??null;const inferred=manualMin===null&&manualKm!==null;const seconds=manualMin!==null?manualMin*60:inferred?Math.ceil(manualKm/planningSpeed(p)*60)*60:live?.seconds??null;if(meters===null&&seconds===null)return null;return {meters,seconds,estimated:inferred,source:inferred?'Estimated':airport&&b.airportRouteSource?b.airportRouteSource:manualKm!==null||manualMin!==null?'Entered'+(live&&manualKm===null?' / Maps':''):'Google Maps'}}
function durationText(seconds){const n=Math.max(0,Math.round(seconds/60));return n>=60?Math.floor(n/60)+' hr '+n%60+' min':n+' min'}
function legText(m){return [Number.isFinite(m?.meters)?(m.meters/1000).toFixed(1)+' km':'',Number.isFinite(m?.seconds)?durationText(m.seconds):''].filter(Boolean).join(' · ')||'Not entered'}
// Routing links must contain two explicit endpoints; a search pin is not a driving route.
function routeEndpoint(s){if(!s)return null;const known=waypoint(s);let url=null,search='',placeId=known?.placeId;try{url=new URL(s.map);if(/(^|\.)google\.[a-z.]+$/i.test(url.hostname)&&url.pathname.includes('/maps')){search=url.searchParams.get('query')||url.searchParams.get('q')||url.searchParams.get('destination')||'';const pathName=url.pathname.match(/\/place\/([^/]+)/);if(!search&&pathName)search=decodeURIComponent(pathName[1]).replace(/\+/g,' ');placeId=placeId||url.searchParams.get('destination_place_id')||undefined}else url=null}catch{}
 const c=coords(s);if(c)return {text:c.join(','),confirmed:true};
 if(url){const data=url.href.match(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/);if(data&&Math.abs(+data[1])<=90&&Math.abs(+data[2])<=180)return {text:data[1]+','+data[2],confirmed:true}}
 if(placeId&&/^[A-Za-z0-9_-]{8,250}$/.test(placeId))return {text:s.address?.trim()||search||s.name,placeId,confirmed:true};const pin=search.match(/^(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)$/);if(pin&&Math.abs(+pin[1])<=90&&Math.abs(+pin[2])<=180)return {text:pin[1]+','+pin[2],confirmed:true};if(known?.latitude!=null&&known?.longitude!=null&&!search)return {text:known.latitude+','+known.longitude,confirmed:false};
 if(s.address?.trim())return {text:s.address.trim(),confirmed:true};
 if(search&&!/^https?:/i.test(search))return {text:search.trim(),confirmed:false};
 const name=s.name?.trim();if(!name||/unidentified|unknown|to be confirmed|unresolved/i.test(name) )return null;
 const hotel=typeof plan!=='undefined'?plan.hotelAddress||plan.origin||'':'';const city=/\bIndore\b/i.test(hotel)?'Indore':'';
 return {text:name+(city&&!name.toLowerCase().includes(city.toLowerCase())?', '+city:''),confirmed:false};
}
function navigationControl(s,label='Directions ↗'){const href=dir(s);if(href)return link(label,href);const idx=plan.stops.indexOf(s);return button('Set location',()=>idx>=0?edit(idx):edit(-1,true))}
function legLink(a,b){const start=routeEndpoint(a),end=routeEndpoint(b);if(!start||!end)return null;let u='https://www.google.com/maps/dir/?api=1&travelmode=driving&origin='+q(start.text)+'&destination='+q(end.text);if(start.placeId)u+='&origin_place_id='+q(start.placeId);if(end.placeId)u+='&destination_place_id='+q(end.placeId);return u}
function minutes(v){if(!/^\d{2}:\d{2}$/.test(v||''))return null;const [h,m]=v.split(':').map(Number);return h<24&&m<60?h*60+m:null}
function clockText(n){n=Math.max(0,Math.round(n));const h=Math.floor(n/60)%24,m=n%60,day=Math.floor(n/1440);return String(h%12||12)+':'+String(m).padStart(2,'0')+' '+(h<12?'AM':'PM')+(day?' (+'+day+' day'+(day===1?'':'s')+')':'')}
function allowance(s){const n=metricNumber(s.travelEstimate);return n===null?20:Math.round(n)}
function meetingMinutes(s){const n=metricNumber(s.duration);return n===null?30:Math.round(n)}
function dateOffset(date,p=plan){if(!date||!p.date)return 0;const ms=Date.parse(date+'T00:00:00+05:30'),base=Date.parse(p.date+'T00:00:00+05:30');return Number.isFinite(ms)&&Number.isFinite(base)?Math.max(0,Math.round((ms-base)/60000)):0}
function schedule(p=plan,matrix=roadMatrix){const rows=new Map();let t=minutes(p.departure)??540,prev=hotelStop(p),uncertain=false,visit=0;for(const s of p.stops){if(['Skipped','Cancelled'].includes(s.status))continue;const day=dateOffset(s.date,p);if(day>Math.floor(t/1440)*1440)t=day+(minutes(p.departure)??540);const breakBefore=visit>0&&visit===Number(p.lunchAfter)?Math.round(positive(p.lunchMinutes,30)):0;t+=breakBefore;visit++;const metric=legMetrics(prev,s,p,matrix),travel=Number.isFinite(metric?.seconds)?Math.ceil(metric.seconds/60):allowance(s),estimated=!!metric?.estimated||!Number.isFinite(metric?.seconds);uncertain=uncertain||estimated;const earliest=t+travel,fixed=minutes(s.time),locked=fixed===null?null:day+fixed,arrival=locked===null||s.autoTime?earliest:Math.max(earliest,locked),actualArrival=actualMinute(s.arrivedAt,p),actualEnd=actualMinute(s.completedAt,p);const start=actualArrival??arrival,end=actualEnd!==null&&actualEnd>=start?actualEnd:start+meetingMinutes(s);rows.set(s,{arrival:start,end,travel,estimated,uncertain,late:locked!==null&&start>locked,locked,shifted:locked!==null&&s.autoTime&&start!==locked,breakBefore,metric,from:prev,meeting:end-start,actual:actualArrival!==null&&actualEnd!==null});t=Math.max(t,start,end);prev=s}return rows}
function routeSummary(p=plan,matrix=roadMatrix,remaining=false){const all=schedule(p,matrix),rows=[...all].filter(([s])=>!remaining||!closed(s)),last=[...all].at(-1);let meters=0,known=0,drive=0,meeting=0,breaks=0,estimated=0;for(const [,a] of rows){if(Number.isFinite(a.metric?.meters)){meters+=a.metric.meters;known++}drive+=a.travel;meeting+=a.meeting;breaks+=a.breakBefore;if(a.estimated)estimated++}const ret=last&&metricNumber(p.returnMinutes)!==null?Math.round(Number(p.returnMinutes)):null;const includeReturn=ret!==null&&(!remaining||rows.length>0);if(includeReturn)drive+=ret;return {meters,known,legs:rows.length,drive,meeting,breaks,estimated,finish:last?last[1].end+(ret??0):null,returnMinutes:ret,includeReturn,rows:all}}
function distanceTotalLabel(summary){return summary.known?(summary.meters/1000).toFixed(1)+' km'+(summary.known<summary.legs?' · '+summary.known+'/'+summary.legs+' legs':''):'—'}
function dateForMinute(n,p=plan){const base=Date.parse(p.date+'T00:00:00+05:30');return Number.isFinite(base)&&Number.isFinite(n)?new Date(base+n*60000+19800000).toISOString().slice(0,10):p.date||''}
function positive(v,fallback=0){return v!==''&&v!=null&&Number.isFinite(+v)&&+v>=0?+v:fallback}
function actualMinute(v,p=plan){if(!v||!p.date)return null;const ms=Date.parse(v),base=Date.parse(p.date+'T00:00:00+05:30');return Number.isFinite(ms)&&Number.isFinite(base)&&ms>=base&&ms<base+366*86400000?Math.floor((ms-base)/60000):null}
function scheduleLabel(s,rows=schedule()){const a=rows.get(s);return a?((a.actual?'Actual ':a.uncertain?'Estimated ':'')+clockText(a.arrival)+' – '+clockText(a.end)):s.status}
const companySites=[[/\bind\s*tools\b|indtools|indo sales/i,'indtools'],[/masu/i,'masu'],[/\bmec\b/i,'mec'],[/gulmohar/i,'gulmohar'],[/jindal saw/i,'jindal-saw'],[/mpidc/i,'mpidc']];
function companyBadge(s){const badge=make('span',undefined,'company-badge');const initials=s.name.trim().split(/\s+/).slice(0,2).map(w=>w[0]||'').join('').toUpperCase()||'•';badge.textContent=initials;const known=companySites.find(([re])=>re.test(s.name));const sources=[safeUrl(s.logo),known?'/assets/field-7d42a9/company-logos/'+known[1]+'.webp':null].filter(Boolean);function next(){const src=sources.shift();if(!src)return;const img=make('img');img.alt=s.name+' logo';img.referrerPolicy='no-referrer';img.onload=()=>{if(img.naturalWidth>16){badge.textContent='';badge.append(img)}else next()};img.onerror=next;img.src=src}next();return badge}
function tile(el,icon,label,kind){el.classList.add('app-tile',kind||'neutral');el.setAttribute('aria-label',label);el.replaceChildren(make('span',icon,'app-icon'),make('span',label,'app-label'));return el}
function distancePanel(s,previous){const box=make('div',undefined,'distance-panel');const i=plan.stops.indexOf(s);for(const [label,origin] of [['From hotel',hotelStop()],['From previous destination',previous],['From airport',airportStop()]]){const row=make('div',undefined,'distance-row'),m=legMetrics(origin,s);row.append(make('span',label+' · '+(origin.name||'Starting location'),'muted'),make('strong',Number.isFinite(m?.meters)?(m.meters/1000).toFixed(1)+' km':'— km'));if(Number.isFinite(m?.seconds))row.append(make('small',durationText(m.seconds)+(m.estimated||origin.name==='Indore Airport'&&s.airportRouteSource==='Google Maps'?' estimated':''),'muted'));if(origin.name==='Indore Airport'&&s.airportRouteSource&&m)row.append(make('small',s.airportRouteSource,'muted'));const buttons=make('div',undefined,'row'),href=legLink(origin,s),from=routeEndpoint(origin),to=routeEndpoint(s);if(href){buttons.append(link('Check distance ↗',href));if(!from.confirmed||!to.confirmed)row.append(make('small','Verify map pin','muted'))}else{row.append(make('small','Location required','muted'));const missing=!to?s:origin,idx=plan.stops.indexOf(missing);buttons.append(button('Set location',()=>idx>=0?edit(idx):edit(-1,true)));if(safeUrl(missing?.map))buttons.append(link('View pin ↗',mapLink(missing)))}row.append(buttons);box.append(row)}return box}
// The full itinerary includes completed visits, independently of next-stop navigation.
function roadmapUrl(points){
 const base='https://www.google.com/maps/dir/';
 if(points.length<2)return null;
 const first=points[0],last=points[points.length-1],via=points.slice(1,-1);
 const params=new URLSearchParams({api:'1',travelmode:'driving',origin:first.text,destination:last.text});
 if(first.placeId)params.set('origin_place_id',first.placeId);
 if(last.placeId)params.set('destination_place_id',last.placeId);
 if(via.length){
  params.set('waypoints',via.map(p=>p.text.replaceAll('|',' ')).join('|'));
  if(via.every(p=>p.placeId))params.set('waypoint_place_ids',via.map(p=>p.placeId).join('|'));
 }
 // Above nine waypoints use the full path format and offer shorter mobile links.
 const href=via.length>9?base+points.map(p=>q(p.text)).join('/')+'/':base+'?'+params;
 return href.length<=2048?href:null;
}
function displayRoadmap(){
 let box=$('roadmapLinks');
 if(!box){box=make('div',undefined,'row');box.id='roadmapLinks';$('routeLine').before(box)}
 box.replaceChildren();
 const stops=plan.stops.filter(s=>!['Cancelled','Skipped'].includes(s.status));
 if(!stops.length)return;
 const start=hotelStop(),back=metricNumber(plan.returnMinutes)!==null;
 if(start.address.trim()||start.name.trim()){
  stops.unshift(start);
  if(back)stops.push(start);
 }else if(back||stops.length===1){
  box.append(button('Set starting location',()=>edit(-1,true)));
  return;
 }
 const points=stops.map(routeEndpoint),missing=points.findIndex(p=>!p?.text);
 if(missing!==-1){
  const i=plan.stops.indexOf(stops[missing]);
  box.append(button('Set location',()=>edit(i,i===-1)),make('span',stops[missing].name||'Stop '+(i+1),'muted'));
  return;
 }
 const full=roadmapUrl(points);
 if(full){
  const action=link('Show roadmap',full);
  action.classList.add('primary');
  action.title='Open the full driving route in Google Maps';
  box.append(action);
 }
 if(full&&points.length<=5)return;
 // Mobile browsers accept three intermediate stops. Each section resumes at the last pin.
 const sections=make('details'),row=make('div',undefined,'row');
 sections.append(make('summary',full?'Open in sections':'Show roadmap in sections','btn'),
  make('p',full?'Use these sections if Google Maps leaves out stops on your phone.':'This route is too long for one Google Maps link. Open each part in order.','muted'),row);
 for(let from=0,part=1;from<points.length-1;part++){
  let to=Math.min(from+4,points.length-1),href;
  while(to>from&&!(href=roadmapUrl(points.slice(from,to+1))))to--;
  if(!href){
   box.append(make('p','Shorten the addresses between '+stops[from].name+' and '+stops[from+1].name+' or use coordinates.','muted'));
   return;
  }
  const action=link('Part '+part,href);
  action.title=stops[from].name+' → '+stops[to].name;
  row.append(action);
  from=to;
 }
 box.append(sections);
}
function routeDisplay(){displayRoadmap();const rem=remainingStops(),line=$('routeLine');line.replaceChildren();const start=routeStart();if(start.name){const h=make('div',undefined,'route-leg');h.append(make('h3',(plan.departure&&!plan.stops.some(s=>s.status==='Completed')?plan.departure+' · ':'')+start.name));if(start.address)h.append(make('p',start.address,'muted'));const a=make('div',undefined,'row');a.append(link('⌖ Location',mapLink(start)));if(start.name===plan.origin&&phoneNumber(plan.hotelPhone))a.append(direct('☎ Hotel','tel:'+phoneNumber(plan.hotelPhone)));h.append(a);line.append(h)}
const routeRows=schedule(),summary=routeSummary(plan,roadMatrix,true);let prev=start;rem.forEach((s,i)=>{const leg=make('div',undefined,'route-leg'),row=make('div',undefined,'route-stop');row.append(make('span',(i+1)+'. '+s.name),navigationControl(s));leg.append(row);const m=routeRows.get(s)?.metric;if(m){leg.append(make('p',legText(m)+' · '+m.source,'route-metrics'))}else leg.append(make('p',waypoint(s)&&waypoint(prev)?'Check distance':'Verify location','muted'));const timings=routeRows.get(s);if(timings){if(timings.breakBefore)leg.append(make('p','Break · '+timings.breakBefore+' min','break-chip'));leg.append(make('p',scheduleLabel(s,routeRows)+' · '+timings.travel+' min drive'+(timings.estimated?' (estimated)':''),'route-metrics'));if(timings.shifted||timings.late)leg.append(make('p','Original appointment: '+clockText(timings.locked)+' · '+(timings.late?'later arrival':'earlier arrival'),'muted'))}leg.append(distancePanel(s,routeRows.get(s)?.from||prev));line.append(leg);prev=s});
if(!rem.length)line.append(make('p','No remaining visits.','muted'));const returnHome=summary.returnMinutes!==null&&plan.origin;if(returnHome){const lastVisit=[...plan.stops].reverse().find(s=>!['Skipped','Cancelled'].includes(s.status));const r=make('div',undefined,'route-leg'),timing=routeRows.get(lastVisit);r.append(make('h3','Return to '+plan.origin),make('p',(timing?'Estimated arrival '+clockText(timing.end+positive(plan.returnMinutes))+' · ':'')+positive(plan.returnMinutes)+' min drive','muted'),navigationControl(hotelStop()));line.append(r)}
$('routeStatus').textContent=routeMessage||'';
$('routeTotals').textContent='Remaining route: '+distanceTotalLabel(summary)+' · Drive '+durationText(summary.drive*60)+(summary.estimated?' (partly estimated)':'')+(summary.includeReturn?' · Return time included':'')+' · Meetings '+durationText(summary.meeting*60)+' · Breaks '+durationText(summary.breaks*60)+(summary.finish!==null?' · Finish '+clockText(summary.finish):'');
$('optimize').disabled=routeBusy||!rem.length;$('optimize').textContent=routeBusy?'Calculating…':'↻ Optimize';
const links=$('routeLinks');links.replaceChildren();if(rem.length)links.append(navigationControl(rem[0],'→ Navigate next stop'));
const mapped=rem.filter(s=>waypoint(s));for(let i=0;i<mapped.length;i+=4){const group=mapped.slice(i,i+4),first=i?mapped[i-1]:start,finish=group[group.length-1],waypoints=group.slice(0,-1),end=waypoint(finish);let u='https://www.google.com/maps/dir/?api=1&travelmode=driving&destination='+q(dest(finish));if(end?.placeId)u+='&destination_place_id='+q(end.placeId);if(waypoint(first))u+='&origin='+q(dest(first));if(waypoint(first)?.placeId)u+='&origin_place_id='+q(waypoint(first).placeId);if(waypoints.length){u+='&waypoints='+q(waypoints.map(dest).join('|'));if(waypoints.every(s=>waypoint(s)?.placeId))u+='&waypoint_place_ids='+q(waypoints.map(s=>waypoint(s).placeId).join('|'))}links.append(link('⌖ Route '+(i/4+1),u))}
}
async function optimizeRoute(){if(routeBusy)return;const rem=remainingStops(),start=routeStart(),mapped=rem.filter(s=>waypoint(s)),unmapped=rem.filter(s=>!waypoint(s)),nodes=[hotelStop(),...(!waypoint(hotelStop())||pointKey(start)!==pointKey(hotelStop())?[start]:[]),...mapped].filter((s,i,a)=>waypoint(s)&&a.findIndex(x=>pointKey(x)===pointKey(s))===i);if(!waypoint(start)||!waypoint(hotelStop())||!mapped.length){routeMessage='Verify locations first.';routeDisplay();return}if(nodes.length>13){routeMessage='A maximum of 12 destinations can be optimized at a time.';routeDisplay();return}const fragment=visitSecret;if(!fragment){routeMessage='Open the private itinerary to optimize.';routeDisplay();return}
routeBusy=true;routeMessage='Optimizing…';routeDisplay();
try{const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('field-route-v1:'+fragment)),token=Array.from(new Uint8Array(bytes),x=>x.toString(16).padStart(2,'0')).join('');const departure=plan.date&&plan.departure?plan.date+'T'+plan.departure+':00+05:30':'';const response=await fetch('/api/field-route/',{method:'POST',headers:{'Content-Type':'application/json','X-Field-Route-Token':token},body:JSON.stringify({points:nodes.map(waypoint),departure:plan.stops.some(s=>s.status==='Completed')?'':departure})});const data=await response.json();if(!response.ok)throw Error(data.message||'Google Maps calculation unavailable.');
roadMatrix.clear();for(const l of data.legs||[]){if(nodes[l.from]&&nodes[l.to]&&l.from!==l.to)roadMatrix.set(legKey(nodes[l.from],nodes[l.to]),{meters:l.meters,seconds:l.seconds})}
if(!roadMatrix.size)throw Error('No routes found. Verify map pins.');
const fixed=rem.some(s=>(s.time&&!s.autoTime)||active(s)||s.date&&s.date!==plan.date);if(!fixed){const left=[...mapped],order=[];let current=start;while(left.length){let best=-1;for(let i=0;i<left.length;i++){const m=roadMatrix.get(legKey(current,left[i]));if(!m)continue;const b=best<0?null:roadMatrix.get(legKey(current,left[best]));const fastest=$('routeMode').value==='fastest';if(!b||(fastest?m.seconds<b.seconds||(m.seconds===b.seconds&&m.meters<b.meters):m.meters<b.meters||(m.meters===b.meters&&m.seconds<b.seconds)))best=i}if(best<0)break;current=left.splice(best,1)[0];order.push(current)}const next=[...order,...left,...unmapped];let j=0;plan.stops=plan.stops.map(s=>closed(s)?s:next[j++]);save();routeCalculated=left.length===0;routeMessage=routeCalculated?($('routeMode').value==='fastest'?'Fastest next-stop sequence':'Nearest road-distance sequence')+' · Google Maps':'Partial road-distance sequence · confirm unresolved pins';if(unmapped.length)routeMessage+=' · '+unmapped.length+' locations excluded'}else{routeMessage='Google Maps road distances · appointment sequence preserved';save()}
}catch(e){routeMessage=e.message||'Google Maps route calculation unavailable.'}finally{routeBusy=false;render();finishDeferredWrite()}}
function render(){const rows=schedule(),done=plan.stops.filter(s=>s.status==='Completed').length,remaining=plan.stops.filter(s=>!closed(s));$('title').textContent='Visit Planner';$('traveler').textContent=plan.traveler||'';$('date').textContent=plan.date?new Date(plan.date+'T12:00:00+05:30').toLocaleDateString('en-IN',{timeZone:'Asia/Kolkata',weekday:'long',day:'numeric',month:'long',year:'numeric'}):'FIELD VISIT';$('origin').textContent=plan.origin?'Start: '+plan.origin:'';$('depart').textContent='Departure: '+clockText(minutes(plan.departure)??540)+' IST'+(!plan.departure?' (planned)':'');$('count').textContent=done+'/'+plan.stops.length;$('remaining').textContent=remaining.length;$('km').textContent=total.toFixed(1)+' km';$('progress').style.width=(plan.stops.length?done/plan.stops.length*100:0)+'%';$('avatar').replaceChildren();if(photo.startsWith('data:image/')){const im=make('img');im.src=photo;im.alt='Visitor portrait';im.className='avatar';$('avatar').append(im)}else $('avatar').textContent='◎';
const cards=$('cards');cards.replaceChildren();if(!plan.stops.length){const empty=make('div',undefined,'glass');empty.append(make('h3','Plan your visits'),make('p','Set your departure location and add appointments.','muted'),button('Edit trip',()=>edit(-1,true),'primary'),button('Add appointment',()=>edit(-1)));cards.append(empty)}
plan.stops.forEach((s,i)=>{const c=make('article',undefined,'glass card');c.id='stop-'+i;c.dataset.revealKey=JSON.stringify([s.name,s.address,s.map]);c.append(make('span',String(i+1),'number'));const head=make('div',undefined,'row between');head.append(make('span',s.status,'chip '+(s.status==='Completed'?'done':'')),make('span',(s.date?s.date+' · ':'') +scheduleLabel(s,rows)+' · '+(rows.get(s)?.meeting??meetingMinutes(s))+' min','muted'));const company=make('div',undefined,'company-heading');company.append(companyBadge(s),make('h3',s.name||'Unnamed stop'));c.append(head,company);const timings=rows.get(s);if(timings?.shifted||timings?.late)c.append(make('p','Original appointment: '+clockText(timings.locked)+' · '+(timings.late?'later arrival':'earlier arrival'),'muted'));if(s.address)c.append(make('p',s.address,'muted'));if(s.contact||s.phone)c.append(make('p','☎ '+[s.contact,s.phone].filter(Boolean).join(' · '),'muted'));if(s.email||s.email2)c.append(make('p',[s.email,s.email2].filter(Boolean).join(' · '),'muted'));if(s.phone2)c.append(make('p','Alternate: '+s.phone2,'muted'));if(s.whatsapp)c.append(make('p','WhatsApp: '+s.whatsapp,'muted'));const brief=meetingBrief(s,i);if(brief.querySelector('.brief-row'))c.append(brief);if(!['Cancelled','Skipped'].includes(s.status))c.append(distancePanel(s,previousStop(s)));const geo=coords(s);if(last&&geo)c.append(make('p',distance(last,geo).toFixed(1)+' km straight-line from current GPS position','muted'));const actions=make('div',undefined,'row app-grid essential-actions');actions.setAttribute('aria-label','Quick actions');actions.append(tile(navigationControl(s,'Directions'),'⌖',dir(s)?'Directions':'Set location','map-tile'));const phones=visitPhones(s),wa=whatsappNumber(s.whatsapp||s.phone);if(phones.length)actions.append(tile(direct('Call','tel:'+phones[0]),'☎','Call','call-tile'));if(wa)actions.append(tile(link('WhatsApp',visitWhatsApp(s,'arrival')),'◉','WhatsApp','whatsapp-tile'));c.append(actions);const menuButton=button('⋯',()=>showVisitMenu(s,i),'more-button');menuButton.setAttribute('aria-label','More options for '+s.name);menuButton.setAttribute('aria-haspopup','dialog');head.append(menuButton);cards.append(c)});
routeDisplay();dashboard()}
function movable(s){return !!s&&!closed(s)&&!active(s)}
function moveTarget(i,delta){if(!movable(plan.stops[i]))return -1;const j=i+delta;return movable(plan.stops[j])?j:-1}
function move(i,delta){if(routeBusy)return;const j=moveTarget(i,delta);if(j<0)return;[plan.stops[i],plan.stops[j]]=[plan.stops[j],plan.stops[i]];for(let k=Math.min(i,j);k<plan.stops.length;k++){const s=plan.stops[k];if(movable(s))s.autoTime=true}routeCalculated=false;routeMessage='';save();render();const card=$('stop-'+j);if(card)card.scrollIntoView({block:'nearest',behavior:'smooth'});}
const distanceKeys=['hotelKm','hotelMinutes','roadKm','roadMinutes','airportKm','airportMinutes'];
function edit(i,trip=false,notesOnly=false,distancesOnly=false){editing=i;tripMode=trip;notesMode=notesOnly;distanceMode=distancesOnly;$('editTitle').textContent=trip?'Edit visit plan':notesOnly?'Meeting notes':distancesOnly?'Edit distances':i===-1?'Add appointment':'Edit';const obj=trip?plan:plan.stops[i]||{},box=$('fields');box.replaceChildren();if(distancesOnly)box.append(make('p',obj.name+' · Previous destination: '+(previousStop(obj).name||'Hotel'),'muted'));const ordered=trip?tripFields:notesOnly?fields.filter(([k])=>briefKeys.includes(k)):distancesOnly?fields.filter(([k])=>distanceKeys.includes(k)):[...fields.filter(([k])=>distanceKeys.includes(k)),...fields.filter(([k])=>!distanceKeys.includes(k))];for(const [k,label,type] of ordered){const wrap=make('div',undefined,'field'),l=make('label',label),el=make(type==='textarea'?'textarea':'input');el.id='f-'+k;l.htmlFor=el.id;el.name=k;if(type&&type!=='textarea')el.type=type;if(k==='lat'||k==='lng'||k==='roadKm'||k==='hotelKm'||k==='airportKm')el.step='any';if(type==='number'&&!['lat','lng'].includes(k))el.min='0';if(k==='name')el.required=true;if(k==='estimateSpeed'){el.min='5';el.max='120';el.placeholder='30'}el.value=(!trip&&((['roadKm','roadMinutes'].includes(k)&&obj.roadFrom!==pointKey(previousStop(obj)))||(['hotelKm','hotelMinutes'].includes(k)&&obj.hotelFrom!==pointKey(hotelStop()))||(['airportKm','airportMinutes'].includes(k)&&obj.airportFrom!==pointKey(airportStop()))))?'':obj[k]||'';if(k==='duration'&&!el.value)el.placeholder='30';if(k==='travelEstimate'&&!el.value)el.placeholder='20';wrap.append(l,el);box.append(wrap)}if(!trip&&!notesOnly&&!distancesOnly){const wrap=make('div',undefined,'field'),l=make('label','Status'),sel=make('select');sel.id='f-status';l.htmlFor=sel.id;sel.name='status';states.forEach(s=>{const o=make('option',s);o.value=s;sel.append(o)});sel.value=obj.status||'Scheduled';wrap.append(l,sel);box.append(wrap)}if(!notesOnly){const preview=make('div',undefined,'edit-preview');preview.id='editPreview';preview.setAttribute('aria-live','polite');box.append(preview)}$('editor').showModal();editorPreview()}
// Apply exactly the same edits to the preview and to the saved plan.
function applyEditorValues(p,val,index,mode,matrix){
 const draft=normalize(p),old=draft.stops[index];let clearRoads=false;
 if(mode==='notes'&&old){Object.assign(old,val);return {plan:draft,clearRoads}}
 if(mode==='trip'){clearRoads=['hotelAddress','origin','departure','date'].some(k=>val[k]!==draft[k]);Object.assign(draft,val);return {plan:normalize(draft),clearRoads}}
 const v={...val};
 if(mode==='distance'&&old){
  const before={...old};Object.assign(old,v);old.hotelFrom=pointKey(hotelStop(draft));old.roadFrom=pointKey(previousStop(old,draft));old.airportFrom=pointKey(airportStop());if(v.airportKm!==before.airportKm||v.airportMinutes!==before.airportMinutes)old.airportRouteSource='';syncFirstLeg(old,before,v);
 }else if(index===-1){const prior=[...draft.stops].reverse().find(s=>!['Cancelled','Skipped'].includes(s.status))||hotelStop(draft);v.roadFrom=pointKey(prior);v.hotelFrom=pointKey(hotelStop(draft));v.airportFrom=pointKey(airportStop());syncFirstLeg(v,{},v);draft.stops.push(v)}
 else if(old){
  v.autoTime=v.time===old.time&&v.date===old.date?old.autoTime:false;v.arrivedAt=old.arrivedAt;v.completedAt=old.completedAt;
  if(v.status==='Arrived'&&old.status!=='Arrived')v.arrivedAt=new Date().toISOString();if(v.status==='Completed'&&old.status!=='Completed')v.completedAt=new Date().toISOString();if(v.status==='Scheduled'){v.arrivedAt='';v.completedAt=''}
  v.roadFrom=pointKey(previousStop(old,draft));v.hotelFrom=pointKey(hotelStop(draft));v.airportFrom=pointKey(airportStop());v.airportRouteSource=v.airportKm!==old.airportKm||v.airportMinutes!==old.airportMinutes?'':old.airportRouteSource;
  if(v.map!==old.map||v.address!==old.address||v.lat!==old.lat||v.lng!==old.lng){if(v.lat===old.lat&&v.lng===old.lng){v.lat='';v.lng=''}for(const k of distanceKeys)if(v[k]===old[k])v[k]='';if(!v.airportKm&&!v.airportMinutes)v.airportRouteSource='';clearRoads=true}
  syncFirstLeg(v,old,v);draft.stops[index]=v;
 }
 return {plan:normalize(draft),clearRoads};
}
function syncFirstLeg(s,old,val){if(s.hotelFrom!==s.roadFrom)return;for(const [h,r] of [['hotelKm','roadKm'],['hotelMinutes','roadMinutes']]){const beforeH=old.hotelFrom===s.hotelFrom?String(old[h]||''):'',beforeR=old.roadFrom===s.roadFrom?String(old[r]||''):'';const hChanged=String(val[h]??'')!==beforeH,rChanged=String(val[r]??'')!==beforeR;const chosen=hChanged&&!rChanged?val[h]:rChanged?val[r]:val[h]||val[r];s[h]=s[r]=chosen??''}}
function editorMode(){return tripMode?'trip':notesMode?'notes':distanceMode?'distance':'stop'}
function editorPreview(){const el=$('editPreview');if(!el||notesMode)return;try{const data=Object.fromEntries(new FormData($('form')));const result=applyEditorValues(plan,data,editing,editorMode(),roadMatrix),draft=result.plan,matrix=result.clearRoads?new Map():roadMatrix,summary=routeSummary(draft,matrix),rows=summary.rows;el.replaceChildren();el.append(make('strong','Preview'));const focus=tripMode?null:draft.stops[editing===-1?draft.stops.length-1:editing];if(focus){const a=rows.get(focus);if(a){el.append(make('p',focus.name+' · '+scheduleLabel(focus,rows)+' · '+a.travel+' min drive'+(a.estimated?' (estimated)':'')+' · '+a.meeting+' min meeting'));const hotel=legMetrics(hotelStop(draft),focus,draft,matrix);if(Number.isFinite(hotel?.meters))el.append(make('p','From hotel: '+(hotel.meters/1000).toFixed(1)+' km'));const next=[...rows].find(([v])=>draft.stops.indexOf(v)>draft.stops.indexOf(focus));if(next)el.append(make('p','Next: '+next[0].name+' · '+scheduleLabel(next[0],rows)))}else el.append(make('p','Excluded from route'))}el.append(make('p','Route: '+distanceTotalLabel(summary)+' · Drive '+durationText(summary.drive*60)+' · Meetings '+durationText(summary.meeting*60)+' · Breaks '+durationText(summary.breaks*60)+(summary.finish===null?'':' · Finish '+clockText(summary.finish))));}catch{el.textContent='Preview unavailable'}}
$('form').addEventListener('input',editorPreview);$('form').addEventListener('change',editorPreview);
$('form').addEventListener('submit',e=>{e.preventDefault();const val=Object.fromEntries(new FormData(e.target));const result=applyEditorValues(plan,val,editing,editorMode(),roadMatrix);plan=result.plan;if(result.clearRoads)roadMatrix.clear();routeCalculated=false;routeMessage='';$('editor').close();save();render()});
$('optimize').onclick=optimizeRoute;$('cancel').onclick=()=>$('editor').close();$('add').onclick=$('addNav').onclick=()=>edit(-1);$('editTrip').onclick=()=>edit(-1,true);$('homeNav').onclick=()=>window.scrollTo({top:0,behavior:'smooth'});$('routeNav').onclick=()=>$('route').scrollIntoView({behavior:'smooth'});$('nextNav').onclick=()=>{const i=plan.stops.findIndex(s=>!closed(s));if(i>=0)$('stop-'+i).scrollIntoView({behavior:'smooth'})};

function setStatus(s,status){s.status=status;if(status==='Arrived'&&!s.arrivedAt)s.arrivedAt=new Date().toISOString();if(status==='Completed')s.completedAt=new Date().toISOString();if(status==='Scheduled'){s.arrivedAt='';s.completedAt=''}save();render();if(navigator.vibrate)navigator.vibrate(15)}
function nextStop(){return remainingStops()[0]}
function updateCountdown(){const el=$('countdown');if(!el)return;const s=nextStop();if(!s||!plan.date){el.textContent='';return}const a=schedule().get(s);if(!a)return;const base=Date.parse(plan.date+'T00:00:00+05:30');if(!Number.isFinite(base)){el.textContent='';return}const min=Math.ceil((base+a.arrival*60000-Date.now())/60000);el.textContent=min>0?'In '+durationText(min*60):min===0?'Due now':durationText(-min*60)+' past planned arrival'}
function downloadText(name,content,type){const url=URL.createObjectURL(new Blob([content],{type}));const a=make('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),3000)}
function csvCell(v){let s=String(v??'');if(/^[\s]*[=+@-]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'}
function reportRows(){const times=schedule();return [['Visitor','Date','Stop','Company','Status','Arrival','Departure','Meeting minutes','Previous location','Previous leg km','Hotel distance km','Drive minutes','Drive time type','Break minutes','Contact','Discussion points','Visit notes','Action to be taken','Action owner','Action due date','Remarks','Requirements','Follow-up','Airport distance km','Airport drive minutes','Airport route source'],...plan.stops.map((s,i)=>{const a=times.get(s),hotel=legMetrics(hotelStop(),s),airport=legMetrics(airportStop(),s);return [plan.traveler,a?dateForMinute(a.arrival):s.date||plan.date,i+1,s.name,s.status,a?clockText(a.arrival):'',a?clockText(a.end):'',a?a.meeting:'',a?.from?.name||'',Number.isFinite(a?.metric?.meters)?(a.metric.meters/1000).toFixed(1):'',a&&Number.isFinite(hotel?.meters)?(hotel.meters/1000).toFixed(1):'',a?.travel??'',a?(a.estimated?'Estimated':'Recorded / Maps'):'',a?.breakBefore??'',s.contact,s.notes,s.visitNotes,s.actions,s.actionOwner,s.actionDue,s.remarks,s.requirements,s.followup,Number.isFinite(airport?.meters)?(airport.meters/1000).toFixed(1):'',Number.isFinite(airport?.seconds)?Math.ceil(airport.seconds/60):'',airport?.source||'']})]}
function reportCsv(){downloadText('Visit-report-'+(plan.date||'today')+'.csv','\ufeff'+reportRows().map(row=>row.map(csvCell).join(',')).join('\r\n'),'text/csv;charset=utf-8')}
function calendarFile(s){const a=schedule().get(s),base=Date.parse(plan.date+'T00:00:00+05:30');if(!a||!Number.isFinite(base)){alert('Set a visit date before exporting the appointment.');return}const stamp=n=>new Date(n).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}Z$/,'Z');const esc=v=>String(v||'').replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/;/g,'\\;').replace(/,/g,'\\,');const uid=globalThis.crypto?.randomUUID?.()||String(Date.now());downloadText('visit.ics',['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Visit Planner//EN','BEGIN:VEVENT','UID:'+uid+'@visit-planner','DTSTAMP:'+stamp(Date.now()),'DTSTART:'+stamp(base+a.arrival*60000),'DTEND:'+stamp(base+a.end*60000),'SUMMARY:'+esc('Meeting: '+s.name),'LOCATION:'+esc(s.address),'DESCRIPTION:'+esc(s.notes),'BEGIN:VALARM','TRIGGER:-PT15M','ACTION:DISPLAY','DESCRIPTION:Upcoming visit','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n'),'text/calendar;charset=utf-8')}
function meetingBrief(s,i){const box=make('section',undefined,'meeting-brief');const heading=make('div',undefined,'row between');heading.append(make('strong','Meeting notes'));box.append(heading);const groups=[['What to discuss',s.notes],['Notes',s.visitNotes],['Action to be taken',s.actions],['Action owner',s.actionOwner],['Due date',s.actionDue],['Outcome',s.remarks],['Customer requirements',s.requirements],['Follow-up',s.followup]];for(const [label,val] of groups){if(val){const row=make('div',undefined,'brief-row');row.append(make('span',label,'brief-label'),make('p',val));box.append(row)}}return box}
const briefKeys=['notes','visitNotes','actions','actionOwner','actionDue','remarks','requirements','followup'];
function visitPhones(s){return [...new Set([s.phone,s.phone2].map(phoneNumber).filter(Boolean))]}
function visitWhatsApp(s,kind){const wa=whatsappNumber(s.whatsapp||s.phone);if(!wa)return null;const sender=plan.traveler||'Ahuja Corporation Pvt. Ltd.';const messages={arrival:'Hi Sir, this is '+sender+' from Ahuja Corporation Pvt. Ltd. I hope you are available. I am on my way to '+s.name+' for our scheduled meeting. Thank you.',late:'Hi Sir, this is '+sender+'. I am running late for our meeting at '+s.name+'. Apologies for the inconvenience.',thanks:'Hi Sir, thank you for your valuable time during our meeting at '+s.name+'. We look forward to further discussion. Regards, '+sender};return 'https://wa.me/'+wa+'?text='+q(messages[kind])}
function showVisitMenu(s,i){const menu=$('visitMenu'),items=$('visitMenuItems');$('visitMenuTitle').textContent=s.name;items.replaceChildren();const section=label=>{items.append(make('div',label,'menu-section-label'));const group=make('div',undefined,'menu-other');items.append(group);return group};const add=(group,label,fn,disabled=false,cls)=>{const b=button(label,()=>{menu.close();fn()},cls);b.disabled=disabled;group.append(b);return b};const external=(group,label,href,directLink=false)=>{const a=directLink?direct(label,href):link(label,href);a.addEventListener('click',()=>menu.close());group.append(a)};
 const edits=section('Edit');add(edits,'Edit appointment',()=>edit(i));add(edits,'Edit distances',()=>edit(i,false,false,true));add(edits,'Edit meeting notes',()=>edit(i,false,true));const up=add(edits,'Move up',()=>move(i,-1),routeBusy||moveTarget(i,-1)<0);up.setAttribute('aria-label','Move stop up');const down=add(edits,'Move down',()=>move(i,1),routeBusy||moveTarget(i,1)<0);down.setAttribute('aria-label','Move stop down');
 const visit=section('Visit status');if(!closed(s)){add(visit,'On the way',()=>setStatus(s,'On the way'));add(visit,'Arrived',()=>setStatus(s,'Arrived'));add(visit,'In progress',()=>setStatus(s,'In progress'));add(visit,'Complete',()=>setStatus(s,'Completed'));add(visit,'Skip visit',()=>{if(confirm('Skip this visit?'))setStatus(s,'Skipped')});add(visit,'Cancel visit',()=>{if(confirm('Cancel this visit?'))setStatus(s,'Cancelled')})}else add(visit,'Reopen',()=>setStatus(s,'Scheduled'));
 const contact=section('Contact & tools');const phones=visitPhones(s);if(phones.length>1)external(contact,'Alternate call','tel:'+phones[1],true);for(const [j,email] of [...new Set([s.email,s.email2].map(v=>v.trim()).filter(validEmail))].entries())external(contact,j?'Alternate email':'Email','mailto:'+email,true);if(safeUrl(s.website))external(contact,'Website',safeUrl(s.website));if(visitWhatsApp(s,'late')){external(contact,'Running late',visitWhatsApp(s,'late'));external(contact,'Thank you',visitWhatsApp(s,'thanks'))}external(contact,'View location',mapLink(s));add(contact,'Calendar',()=>calendarFile(s));const danger=section('Manage');add(danger,'Remove appointment',()=>{if(confirm('Remove this appointment?')){plan.stops.splice(i,1);save();render()}},false,'menu-danger');menu.showModal()}
$('closeVisitMenu').onclick=()=>$('visitMenu').close();$('editPlanHero').onclick=()=>edit(-1,true);
function dashboard(){const next=nextStop(),n=$('nextCard'),r=$('reportSummary');n.replaceChildren();if(next){const a=schedule().get(next);n.append(make('div','NEXT MEETING','eyebrow'),make('h2',next.name),make('p',scheduleLabel(next),'next-time'),make('p','','countdown'));n.lastChild.id='countdown';const links=make('div',undefined,'row');links.append(button('View appointment',()=>{const i=plan.stops.indexOf(next);$('stop-'+i)?.scrollIntoView({behavior:'smooth'})}),navigationControl(next));n.append(links)}else n.append(make('h2',plan.stops.length?'All visits reviewed':'Plan your next visit'));updateCountdown();const done=plan.stops.filter(s=>s.status==='Completed').length;const pct=plan.stops.length?Math.round(done/plan.stops.length*100):0;$('ring').style.setProperty('--pct',pct+'%');$('ring').textContent=pct+'%';r.replaceChildren();const activeCount=plan.stops.filter(s=>!closed(s)).length,followups=plan.stops.filter(s=>s.followup).length;const all=routeSummary(),left=routeSummary(plan,roadMatrix,true);const metrics=[['Completed',done+' / '+plan.stops.length],['Remaining',String(activeCount)],['Planned road distance',distanceTotalLabel(all)],['Remaining road distance',distanceTotalLabel(left)],['Planned driving time',durationText(all.drive*60)+(all.estimated?' est.':'')],['Meeting time',durationText(all.meeting*60)],['Break time',durationText(all.breaks*60)],['Planned finish',all.finish===null?'—':clockText(all.finish)],['GPS distance (estimate)',total.toFixed(1)+' km'],['Follow-ups',String(followups)]];for(const [label,value] of metrics){const tile=make('div',undefined,'report-stat');tile.append(make('span',label,'muted'),make('strong',value));r.append(tile)}const list=$('followups');list.replaceChildren();for(const s of plan.stops.filter(s=>s.followup||s.actions).sort((a,b)=>(a.actionDue||a.followup||'9999').localeCompare(b.actionDue||b.followup||'9999'))){const item=make('div',undefined,'brief-row');item.append(make('strong',s.name),make('p',[s.actionDue||s.followup,s.actionOwner,s.actions||s.remarks||s.requirements||'Follow-up'].filter(Boolean).join(' · '),'muted'));list.append(item)}if(!list.children.length)list.append(make('p','No follow-ups recorded.','muted'));$('reportCsv').disabled=!plan.stops.length;}
$('reportCsv').onclick=reportCsv;$('reportPrint').onclick=()=>window.print();$('reportNav').onclick=()=>$('reports').scrollIntoView({behavior:'smooth'});$('meetingsNav').onclick=()=>$('appointments').scrollIntoView({behavior:'smooth'});

const istClock=new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',second:'2-digit'});
let countdownMinute=-1;
function tick(){
 if(document.hidden)return;
 const now=Date.now(),minute=Math.floor(now/60000);
 $('clock').textContent=istClock.format(now)+' IST';
 if(minute!==countdownMinute){countdownMinute=minute;updateCountdown()}
}
let clockTimer;
function showClock(){
 clearInterval(clockTimer);
 if(document.hidden)return;
 tick();
 clockTimer=setInterval(tick,1000);
}
showClock();
document.addEventListener('visibilitychange',showClock);

// Only changed distances need a save. Flush the last movement even if GPS goes quiet.
let gpsTimer;
function queueDistance(){
 if(!cloudMode||gpsTimer)return;
 const delay=Math.max(0,10000-(Date.now()-gpsSavedAt));
 gpsTimer=setTimeout(()=>{
  gpsTimer=null;
  if(gpsPending()&&!cloudDirty&&!cloudSaving){
   gpsSavedAt=Date.now();
   save();
  }
 },delay);
}
function stopGPS(){clearTimeout(gpsTimer);gpsTimer=null;if(watch!==null){navigator.geolocation.clearWatch(watch);if(gpsPending())save()}watch=null;last=null;$('gps').textContent='Enable GPS';$('gpsBadge').textContent='OFF';$('gpsInfo').textContent='GPS off';$('locMap').hidden=true;render()}
$('gps').onclick=()=>{if(watch!==null){stopGPS();return}if(!navigator.geolocation){$('gpsInfo').textContent='GPS unavailable';return}if(!confirm('Enable GPS? Only total distance is shared.'))return;$('gps').textContent='Stop GPS';$('gpsBadge').textContent='WAITING';watch=navigator.geolocation.watchPosition(p=>{const c=p.coords,pos=[c.latitude,c.longitude];if(c.accuracy<=75){if(last){const d=distance(last,pos);if(d>=.025&&d<5){total+=d;queueDistance()}}last=pos;render()}$('gpsBadge').textContent='LIVE';$('gpsInfo').textContent=pos.map(v=>v.toFixed(5)).join(', ')+' · accuracy '+Math.round(c.accuracy)+' m · '+new Date(p.timestamp).toLocaleTimeString('en-IN',{timeZone:'Asia/Kolkata'});$('locMap').href='https://www.google.com/maps/search/?api=1&query='+q(pos.join(','));$('locMap').hidden=false},e=>{stopGPS();$('gpsInfo').textContent='Location unavailable: '+e.message},{enableHighAccuracy:true,timeout:20000,maximumAge:3000})};
$('resetKm').onclick=()=>{if(confirm('Reset GPS distance to zero?')){total=0;last=null;save();render()}};
async function openVisit(){if(!visitSecret)return;try{const decode=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/').padEnd(Math.ceil(s.length/4)*4,'=')),c=>c.charCodeAt(0));const raw=decode('EXgZaytfeRe22S6WzOZnX2kWYZ_h6hw58rs4VSDD5GApuBSIJN9nzBTO5D8VzCkH7ApqmMH5xUXGfbrzjuoFeTHcYKq8CuzdHV8lbEXAPrUZFlFwohDUPMHSakF9gx3GZWBkpYqGKfDw1KeychiLbBvkic7PeX6TLMmXQmz8TwjfKLsBbb32vPq-RuHvde0EohvqXQQATOdxCQf_4MdkgwUse1T-oDE_OVreN_YD9s9hG6Ne5NGR0dF3GZs05y4ANAo5XMvEkiBx4Wi8l9rNBzkZzgf7nzJtoYI7tLr9EWUihUP-XykOfNjEUJWdJWLaxiPWjWRwV7H_MeeLzDRghomAFvvH8L5F9K-MeOtVPqK3opCDb2AatNNnHGW-bLgcxISWlrgYZKcT5ZT6_jRMmgfBvYqZuYWMq7e9TVJLbKHzF-4orjrqdsEed35qhodXH1XtxnN3N7oQnDaSFnV6ty8awtj9WkpdY3GxDLgGv0AD3xao7wgfl3SM3vTMQjeuCAKoWlwt9r7EHhmuWffTUCzRZw91GCknzQyX8vXnx2iAjBYTjJEZRDEiBnR22EWc8R_0RvxwDSf8ZYwW1a8j3vydkMOZCiaHVQFTarMYL9excbpCPiSJ7Kwd9wkFa-SNxF_onB6q4DjghFO8MxxH_yUPR7xR1yqkfulP12sFuK5ZHP020FTZbWuIk3QNKq92eJnhByRDb9arkueO7kwDAf1Hw6nPq7p900aBxumVgzQZrKPx2QVG4wr7ko1EofC1u_NBfM4ALJLWeVfGdLdBII0TkHerLIbushlamlRdY9TRMAv_7UMn4O42WgpqYNw0a9GBGAPNh89Hw5oXFTZnjmgzppTpuzjnKAlfjJlojrBzny0btAy1ZnsNgYpxioRsMPTjwq32_it--80EFi6k8KNJjp7P408h00CwBuqOE74BsBChpge_CdjEH4WDEBPnLnrJBaCOZNOP8MSnt-Rkr47Ut0PCGG83WgzeV1YHXzOmgNoGUVg9rdx-3_rp7K7yXeJQ0DgOVyqIJbDrlWg9MWq4SRSetHBNwU0bOhl78He4TTow4wEoNiWKZnfKIH6sqAWGGWWQ5g2JlE34mYWxY-CyN0WwczHfmtJGbcpvvOPbr8NQIyQjVD_44IglGQpEsEtMLrBfvACANXT5hAukQeEjxDHaXn792kW_B6NZBFPyi9cW79Th239YBrz-a818hes56uu9hsYq7bShpNp0VdpKo6lOG_1HBESZeBBeak2ROT3gyoJwxy4iKOIljmP_icAu8JWCey04oBoHDHarNFnwFjNIUghbFnrAJB5_0r9Lej0_PjUarIc6Lb20EMuua2zLomCXlpJtOT55l3VUb0Vm_yOoZchzzSwn5Ihdnujwp8eDB9ciGD5cvsbwGONAhj3IU1D7WpOyeWPhHqdLK-qdDKlMQJ1hSINcOocT0p20dkjHfyUCQEPmUk8c0AzdpODWbVZyKVNL1klXoO6mphi5hcGBpt1OQIGNh-BwaHhIDqJxV0jeUkuCXnFHmF80HW5tRHGfNzXPcz5c720K4c0JPL1IZW18W6DDZ9UvfCZIFxtoI8rNs6BlWL3P1PhbkLxMk5oq6QGgm3Ke17FaL5kZ4SB-02-CacWIQ6T_OJCW_0jwksmTnX9KpySMfx-Dcrxc6av5mu4AdKffi5l8CX4XjmsKmXzncsEblWiH_vAnc0RNfsLPbua5B0pZ9T-PGX_tV3dyVlxxCUSiRTw6--je87DhjSdwOHe3PL7sUGFtCT9xY5l9Xet_GqRca3e5Bov8ln4XFNhM7KvsjWYpNMV0-ENKhEisT_DP6M9Dba-AJsiKEj5RLRDX7i-Y4_FUWNYfbhiGo6YWgCF2s0dP9CwkuZQEB6Gr3LNyOEE46R3z0Rhzfb8Poup0252xC8QB9LS76uwBfSolvZt3SnLvuJvMVrqpUlhdvSbf2nG1evGpZIreNF4lNX_Nc42e8bEUXMLk9kqDlsFbbyZcYB60pehjA-dM5kKxWQ08NoGgNeJnN27D2sxsWQQDq3miHsEEQrHSUE7cSfX0b_lnrgZC5ipkOtbK0bS4ZMPG1xlmgWiZRmKNFPitRonx5Pc_hDdLlT4wvf4oR9VtvpP2wcZUhPrwQx-l-DfH-FSRQF8Z0s-A22Kq0ONT_m4Sxqb5rtdA6dAX_p_qukMCSshWKIVeHxqSirazOCcSWBYnWltCLjRcDRynMBQdDkfSSTjxZO1nmYbmuCzL-yewHo6OHLIj9PFudMHkPqem2HnaZr1oKZvENhpvZUzvnQt-j5TwTacNkUahGCauvDaDv8DSKpq5_FW1CxGhiInZMSHlUUxbp7OIVMtuYDQV_Vdx2h1wslwR0FKfjkVS2yhzR6__e0l-yS0ZhBOs7uAEKFIwpy2zS2bVOsoBkaNkuusR0Fx5Bq97Hzud_artGD7wRbukp62I_7anWYUjbZxXl0Uff0uUCY5aObMDg3RXjX1nvTPPjxaU4JARFyArvYVued2hALZa-7M3MYRODgjTtz6Q-CgHRk4TZutWV4iInAMYIpNDF2WvPgKvjXEP28AKs_HMMFAkpRM1xyrxscYUVyzsxGbh4DvUgAjEfBxCEk3N2V8uiMybwmTTFadjz92PJTSiRf83foXlPspptUPtnq5jfXMXEekvyohP_AGAG0JI4lCto_JT5ZZrYMxN9_an8C0QY46h49VihMp4tluWLiY5BnLs8pHdvT1CP5S-70iqeqqtMONQm-37zH39ahACZe0c90vn00sbmtHJBAajOOia612k7VN2GA7FDKbdlX3mUc8-ih85SX__AwFZUcd_k8XRpt2o8mw6XwIc-PKQE2em6VHV9gpA0SjYE3IamZ8WVr7KcBvROzm_WDMhFaMp8kWJRqdU-788lxUklC9HhNRK9fxVisa5MzFi6wWhSAZ4V6JDSN0ZS5iRwlK_wpqeuWHCwzrsZhv8akhGrG9M1Vxhel-vG_VjjLkeygdmbiGKpJbtRv36kEENphlEQTBWfSSHehfqsoULJ0k2fxsr0o70Jf4VaZfcRzFNs5pW-ax9VoKZQw3Lij7SEu4yyTBWSSpWFQyll7h99K9MugMCbYPjKlFLNJPPG56_3K05zppPzpEy6jrP2HTwFpC94_u6KtzIKV_8FzGe3QiTJ11WQBtOxPK2E2Vvpg1_Fb-AF8Xb2H5GnL-HRUnXNU0YLw');const k=await crypto.subtle.importKey('raw',decode(visitSecret),{name:'AES-GCM'},false,['decrypt']);const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:raw.slice(0,12)},k,raw.slice(12));const json=await new Response(new Blob([plain]).stream().pipeThrough(new DecompressionStream('gzip'))).text();return normalize(JSON.parse(json))}catch(e){throw Error('Unable to unlock itinerary. Open the original private link.')}}
let installEvent=null,installedThisSession=false,manualInstructions=false;
const installDialog=$('installDialog'),installAction=$('installAction'),installInfo=$('installInfo'),installShortcut=$('installShortcut');
function rememberInstall(){try{localStorage.setItem('visit-planner-installed-context',cloudMode?'private':'personal');if(cloudMode)localStorage.setItem('visit-planner-access',visitSecret)}catch{}}
function installDismissed(){try{return sessionStorage.getItem('visit-planner-download-dismissed-v2')==='1'}catch{return false}}
function dismissInstall(){try{sessionStorage.setItem('visit-planner-download-dismissed-v2','1')}catch{}if(installDialog.open)installDialog.close()}
function installCopy(){manualInstructions=false;installInfo.textContent='Add Visit Planner to your home screen.';installAction.textContent='Download app'}
function showInstall(){if(standalone||installedThisSession||installDialog.open||$('editor').open||$('visitMenu').open)return;installCopy();installDialog.showModal()}
function showManualInstructions(){manualInstructions=true;const ua=navigator.userAgent||'',apple=/iPhone|iPad|iPod/i.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);installInfo.textContent=apple?'In Safari, tap Share, then Add to Home Screen, then Add. If this page is inside another app, open it in Safari first.':'Open this link in Chrome or Edge. Tap the browser’s ⋮ menu, choose Install app or Add to Home screen, then confirm. If you are inside another app, open the link in your browser first.';installAction.textContent='Got it'}
installShortcut.hidden=standalone;
installShortcut.onclick=showInstall;
$('installLater').onclick=dismissInstall;
installDialog.addEventListener('cancel',dismissInstall);
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installEvent=event;installShortcut.hidden=standalone;if(installDialog.open&&!manualInstructions)installCopy()});
installAction.onclick=async()=>{if(manualInstructions){dismissInstall();return}if(!installEvent){rememberInstall();showManualInstructions();return}const prompt=installEvent;installEvent=null;try{rememberInstall();await prompt.prompt();const result=await prompt.userChoice;if(result.outcome==='accepted'){installedThisSession=true;installShortcut.hidden=true;if(installDialog.open)installDialog.close()}else dismissInstall()}catch{showManualInstructions()}};
window.addEventListener('appinstalled',()=>{installedThisSession=true;rememberInstall();installShortcut.hidden=true;if(installDialog.open)installDialog.close()});
function offerDownload(){if(standalone||installedThisSession||installDismissed())return;if(document.body.classList.contains('loading')||$('editor').open||$('visitMenu').open){setTimeout(offerDownload,1000);return}showInstall()}
setTimeout(offerDownload,900);
if('serviceWorker' in navigator&&window.isSecureContext)navigator.serviceWorker.register('/assets/field-7d42a9/sw.js',{scope:'/assets/field-7d42a9/',updateViaCache:'none'}).catch(()=>{});
let cloudInitializing=false,cloudReady=false,cloudDirty=false,cloudSaving=false,cloudReading=false,cloudConflict=false,cloudETag=null,cloudKey=null,cloudToken='',gpsSavedAt=0,pendingWrite=null,cloudGpsBaseline=0,cloudInitialPending=false,cloudBase=null;
// There is no repeating cloud timer. Only unconfirmed writes get a bounded retry.
let lastRead=0,accessDenied=false,retryTimer=null,retries=0,deferredWrite=false;
function syncSucceeded(){
 clearTimeout(retryTimer);
 retryTimer=null;
 retries=0;
 accessDenied=false;
}
function retryWrite(error){
 if(error.permanent)accessDenied=true;
 if(accessDenied||retries>=3||!navigator.onLine)return false;
 retryTimer=setTimeout(()=>{
  retryTimer=null;
  if(cloudDirty&&!document.hidden&&navigator.onLine)void flushCloud();
 },5000*2**retries++);
 return true;
}
function updateRefresh(){
 const btn=$('syncRefresh');
 btn.hidden=!cloudMode||!cloudReady||cloudInitialPending||cloudConflict;
 btn.disabled=cloudReading||cloudSaving||cloudInitializing;
 btn.textContent=cloudReading?'Checking…':'Refresh';
}

const b64decode=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/').padEnd(Math.ceil(s.length/4)*4,'=')),c=>c.charCodeAt(0));
function b64encode(bytes){let s='';for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function syncStatus(message){$('syncStatus').textContent=message}
function cloudLock(locked){for(const id of ['route','appointments','cards','live','nextCard','reports'])$(id).inert=locked;for(const id of ['addNav','editPlanHero'])$(id).disabled=locked;}
function cleanupLegacy(){try{localStorage.removeItem('tufit-field-7d42a9');localStorage.removeItem('tufit-field-7d42a9-visit')}catch{}}
function snapshot(){return {plan,total,roads:[...roadMatrix.entries()].slice(0,169)}}
function loadSnapshot(value,preserveGPS=false){plan=normalize(value.plan);total=Number.isFinite(value.total)&&value.total>=0?value.total:0;cloudGpsBaseline=total;photo='';if(!preserveGPS)last=null;roadMatrix.clear();for(const row of (Array.isArray(value.roads)?value.roads.slice(0,169):[])){if(Array.isArray(row)&&typeof row[0]==='string'&&row[0].length<1000&&Number.isFinite(row[1]?.meters)&&row[1].meters>=0&&Number.isFinite(row[1]?.seconds)&&row[1].seconds>=0)roadMatrix.set(row[0],{meters:row[1].meters,seconds:row[1].seconds})}}
// Three-way merge uses the last acknowledged cloud version, never a blind overwrite.
function canonicalCloud(v){if(v===undefined)return undefined;if(v===null||typeof v!=='object')return v;if(Array.isArray(v))return v.map(canonicalCloud);return Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonicalCloud(v[k])]))}
const cloudEqual=(a,b)=>JSON.stringify(canonicalCloud(a))===JSON.stringify(canonicalCloud(b));
function comparableSnapshot(v){return {plan:normalize(v.plan),total:Number.isFinite(v.total)&&v.total>=0?v.total:0,roads:(Array.isArray(v.roads)?v.roads:[]).slice().sort((a,b)=>String(a[0]).localeCompare(String(b[0])))}}
function mergeCloudSnapshots(base,local,remote){if(!base)return null;try{
 const b=comparableSnapshot(base),l=comparableSnapshot(local),r=comparableSnapshot(remote);
 const choose=(a,x,y)=>{if(cloudEqual(x,y))return x;if(cloudEqual(a,x))return y;if(cloudEqual(a,y))return x;throw Error('Overlapping change')};
 const record=(a,x,y,skip=[])=>{const out={};for(const k of new Set([...Object.keys(a),...Object.keys(x),...Object.keys(y)])){if(skip.includes(k))continue;const v=choose(a[k],x[k],y[k]);if(v!==undefined)out[k]=v}return out};
 const identity=v=>JSON.stringify([v.name,v.address,v.map]);
 const mergeStops=(a,x,y)=>{if(cloudEqual(a,x))return y;if(cloudEqual(a,y)||cloudEqual(x,y))return x;
  const keys=arr=>arr.map(identity),ak=keys(a),xk=keys(x),yk=keys(y);
  if([ak,xk,yk].some(k=>new Set(k).size!==k.length)||!cloudEqual([...ak].sort(),[...xk].sort())||!cloudEqual([...ak].sort(),[...yk].sort()))throw Error('Visit added, removed or location changed concurrently');
  const order=choose(ak,xk,yk),am=new Map(a.map(v=>[identity(v),v])),xm=new Map(x.map(v=>[identity(v),v])),ym=new Map(y.map(v=>[identity(v),v]));
  return order.map(k=>{const old=am.get(k),mine=xm.get(k),theirs=ym.get(k);
   const out=record(old,mine,theirs);
   // A distance must never be attached to a different origin than the one entered.
   for(const group of [['roadFrom','roadKm','roadMinutes'],['hotelFrom','hotelKm','hotelMinutes'],['airportFrom','airportKm','airportMinutes','airportRouteSource']]){const pick=o=>group.map(v=>o[v]);if(mine[group[0]]!==theirs[group[0]]&&!cloudEqual(pick(old),pick(mine))&&!cloudEqual(pick(old),pick(theirs)))throw Error('Distance origin changed concurrently')}
   return out})
 };
 const plan=record(b.plan,l.plan,r.plan,['stops']);plan.stops=mergeStops(b.plan.stops,l.plan.stops,r.plan.stops);
 // Road estimates are a derived cache; do not let unrelated cache refreshes discard edits.
 const bm=Object.fromEntries(b.roads),lm=Object.fromEntries(l.roads),rm=Object.fromEntries(r.roads);let roads;try{roads=Object.entries(record(bm,lm,rm))}catch{roads=r.roads}
 return {plan:normalize(plan),total:choose(b.total,l.total,r.total),roads};
 }catch{return null}}
async function encryptSnapshot(serialized=JSON.stringify(snapshot())){const iv=crypto.getRandomValues(new Uint8Array(12));const data=await crypto.subtle.encrypt({name:'AES-GCM',iv},cloudKey,new TextEncoder().encode(serialized));return {iv:b64encode(iv),data:b64encode(new Uint8Array(data))}}
async function decryptSnapshot(v){const data=await crypto.subtle.decrypt({name:'AES-GCM',iv:b64decode(v.iv)},cloudKey,b64decode(v.data));return JSON.parse(new TextDecoder().decode(data))}
async function cloudRequest(method,body,tag){const headers={'X-Field-Route-Token':cloudToken};if(tag)headers['If-None-Match']=tag;if(body)headers['Content-Type']='application/json';return fetch('/api/field-sync/',{method,headers,body:body?JSON.stringify(body):undefined,cache:'no-store',signal:typeof AbortSignal.timeout==='function'?AbortSignal.timeout(22000):undefined})}
async function fetchCloud(tag){lastRead=Date.now();const r=await cloudRequest('GET',null,tag);if(r.status===304)return {unchanged:true};if(r.status===404)return {missing:true};if(!r.ok){const error=await r.json().catch(()=>({}));if(r.status===403)throw Object.assign(Error('Cloud access denied · reopen the original private link.'),{permanent:true});if(r.status===503)throw Error('Cloud storage is not connected (503). Retry.');throw Error('Cloud read unavailable ('+r.status+(error.upstream?' / '+error.upstream:'')+'). Retry.')}const data=await r.json();if(!data.etag||!data.value)throw Error('Cloud returned an incomplete plan. Retry.');return {etag:data.etag,snapshot:await decryptSnapshot(data.value)}}
async function flushCloud(){if(!cloudReady||cloudSaving||cloudConflict)return;
 clearTimeout(retryTimer);
 retryTimer=null;
 deferredWrite=false;
 cloudSaving=true;
 updateRefresh();
 let rebases=0;try{while(cloudDirty||pendingWrite){
 if(!pendingWrite){cloudDirty=false;const serialized=JSON.stringify(snapshot());pendingWrite={etag:cloudETag,value:await encryptSnapshot(serialized),serialized}}
 const attempt=pendingWrite;const response=await cloudRequest('POST',{etag:attempt.etag,value:attempt.value});let tag,ack=JSON.parse(attempt.serialized);
 if(response.status===409){
  const remote=await fetchCloud(null);
  if(!remote.missing&&cloudEqual(comparableSnapshot(remote.snapshot),comparableSnapshot(ack))){tag=remote.etag;ack=remote.snapshot}
  else{
   if(editingPlan()){cloudDirty=true;deferredWrite=true;syncStatus('Waiting for edit to finish…');return}
   const merged=remote.missing?null:mergeCloudSnapshots(cloudBase,snapshot(),remote.snapshot);
   if(merged){if(++rebases>3){cloudDirty=true;throw Error('Cloud busy')};cloudETag=remote.etag;cloudBase=comparableSnapshot(remote.snapshot);loadSnapshot(merged,watch!==null);cloudGpsBaseline=cloudBase.total;pendingWrite=null;cloudDirty=true;render();syncStatus('Saving to cloud…');continue}
   cloudDirty=true;cloudConflict=true;syncStatus('Sync conflict · edits retained');$('syncRetry').hidden=false;return
  }
 }else{if(!response.ok){const detail=await response.json().catch(()=>({}));throw Object.assign(Error('HTTP '+response.status+(detail.upstream?' / '+detail.upstream:'')),{permanent:response.status===403||response.status===400})}const data=await response.json();tag=data.etag}
 if(typeof tag!=='string'||!tag)throw Error('Missing save confirmation');
 cloudETag=tag;cloudBase=comparableSnapshot(ack);cloudGpsBaseline=cloudBase.total;pendingWrite=null;syncSucceeded();
 if(cloudEqual(comparableSnapshot(snapshot()),cloudBase))cloudDirty=false;else cloudDirty=true;
 cleanupLegacy();if(!cloudDirty){if(cloudInitialPending){cloudInitialPending=false;cloudLock(false);render()}syncStatus('Saved to cloud · '+new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',second:'2-digit'}));$('syncRetry').hidden=true}
 }}catch(e){
  cloudDirty=true;
  const retrying=retryWrite(e);
  const reason=String(e?.message||'Connection interrupted').replace(/[^a-zA-Z0-9 /:._-]/g,'').slice(0,70);
  syncStatus('Not yet saved ('+reason+'). '+(retrying?'Retrying. ':'Tap Retry. ')+'Keep this page open.');
  $('syncRetry').hidden=false;
 }finally{
  cloudSaving=false;
  updateRefresh();
 }
}
function editingPlan(){return $('editor').open||$('visitMenu').open||routeBusy}
function gpsPending(){return watch!==null&&total!==cloudGpsBaseline}
function finishDeferredWrite(){
 if(deferredWrite&&!editingPlan()&&navigator.onLine&&cloudDirty)void flushCloud();
}
async function refreshCloud(){
 if(!cloudReady||cloudDirty||cloudSaving||cloudReading||cloudConflict||document.hidden||editingPlan())return;
 if(gpsPending()){
  queueDistance();
  return;
 }
 const tag=cloudETag;
 cloudReading=true;
 updateRefresh();
 try{
  const r=await fetchCloud(tag);
  // A save can finish while this read is in flight. Don't roll the editor back.
  if(tag!==cloudETag||cloudDirty||cloudSaving||editingPlan()||gpsPending())return;
  if(r.missing)throw Error('Cloud plan missing');
  if(r.unchanged){
   syncStatus('Cloud connected · up to date');
  }else{
   loadSnapshot(r.snapshot,watch!==null);
   cloudETag=r.etag;
   cloudBase=comparableSnapshot(r.snapshot);
   cleanupLegacy();
   syncStatus('Updated from cloud · '+new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'}));
   render();
  }
  syncSucceeded();
  $('syncRetry').hidden=true;
 }catch(e){
  if(tag!==cloudETag||cloudSaving||cloudDirty)return;
  accessDenied=!!e.permanent;
  syncStatus(e.permanent?e.message:'Refresh failed. Tap Retry.');
  $('syncRetry').hidden=false;
 }finally{cloudReading=false;updateRefresh()}
}
async function initializeCloud(){if(cloudInitializing)return;cloudInitializing=true;cloudLock(true);syncStatus('Connecting…');$('syncRetry').hidden=true;try{let secret;try{secret=b64decode(visitSecret)}catch{}if(secret?.length!==32)throw Object.assign(Error('Invalid link'),{permanent:true});cloudKey=await crypto.subtle.importKey('raw',secret,{name:'AES-GCM'},false,['encrypt','decrypt']);const h=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('field-route-v1:'+visitSecret));cloudToken=Array.from(new Uint8Array(h),x=>x.toString(16).padStart(2,'0')).join('');const remote=await fetchCloud(null);syncSucceeded();let legacy=null;try{const v=JSON.parse(localStorage.getItem(key)||'null');if(v?.plan?.stops)legacy={plan:normalize(v.plan),total:Number(v.total)||0,roads:[]}}catch{}if(remote.missing){const seed=legacy?.plan?.stops?.length?legacy:{plan:await openVisit(),total:0,roads:[]};loadSnapshot(seed);cloudETag=null;cloudBase=null;cloudReady=true;cloudInitialPending=true;cloudDirty=true;await flushCloud();if(cloudDirty){render();cloudLock(true);return}}else{loadSnapshot(remote.snapshot);cloudETag=remote.etag;cloudBase=comparableSnapshot(remote.snapshot);cloudReady=true;if(legacy&&JSON.stringify(legacy.plan)!==JSON.stringify(plan)&&confirm('This device has an older saved plan that differs from the cloud. Replace the shared cloud plan with this device’s previous version? Cancel keeps the cloud version.')){loadSnapshot(legacy);cloudInitialPending=true;cloudDirty=true;await flushCloud();if(cloudDirty){render();cloudLock(true);return}}else cleanupLegacy()}cloudLock(false);syncStatus('Cloud connected');render()}catch(e){cloudReady=false;accessDenied=!!e.permanent;syncStatus(e.message||'Cloud unavailable');$('syncRetry').hidden=false;if(!plan.stops.length){try{let old=null;try{old=JSON.parse(localStorage.getItem(key)||'null')}catch{}const fallback=old?.plan?.stops?.length?old.plan:await openVisit();if(fallback){plan=normalize(fallback);render();cloudLock(true)}}catch{}}}finally{cloudInitializing=false;updateRefresh();document.body.classList.remove('loading')}}
$('syncRetry').onclick=async()=>{if(cloudSaving||cloudReading||cloudInitializing)return;syncSucceeded();if(!cloudReady){cloudConflict=false;cloudDirty=false;pendingWrite=null;await initializeCloud();return}if(cloudConflict){if(!confirm('Another device saved a newer plan. OK loads the shared version and discards this device’s unsaved changes. Cancel keeps your unsaved changes here.'))return;try{const r=await fetchCloud(null);if(r.missing)throw Error('Missing plan');loadSnapshot(r.snapshot);cloudETag=r.etag;cloudBase=comparableSnapshot(r.snapshot);cloudConflict=false;cloudDirty=false;pendingWrite=null;cloudInitialPending=false;syncSucceeded();cleanupLegacy();$('syncRetry').hidden=true;syncStatus('Cloud connected');cloudLock(false);updateRefresh();render()}catch{syncStatus('Could not load cloud plan. Retry.')}return}if(cloudDirty||pendingWrite)await flushCloud();else await refreshCloud()};
// Returning to the app and manual refresh are the only clean reads after opening.
function resumeSync(){
 if(document.hidden||!navigator.onLine||cloudInitializing||cloudSaving||cloudConflict||accessDenied)return;
 if(cloudDirty||pendingWrite){
  if(!editingPlan())void flushCloud();
  else deferredWrite=true;
  return;
 }
 if(Date.now()-lastRead<1000)return; // focus and visibilitychange often arrive together
 if(!cloudReady)void initializeCloud();
 else void refreshCloud();
}
if(cloudMode){
 $('syncRefresh').onclick=()=>void refreshCloud();
 for(const id of ['editor','visitMenu'])$(id).addEventListener('close',finishDeferredWrite);
 window.addEventListener('online',resumeSync);
 window.addEventListener('focus',resumeSync);
 document.addEventListener('visibilitychange',resumeSync);
 window.addEventListener('beforeunload',e=>{
  if(cloudDirty||cloudSaving||pendingWrite||gpsPending()){e.preventDefault();e.returnValue=''}
 });
}
// Reveal new sections once, including after a cloud update.
// Never hide content in advance; cloud/GPS re-renders must not replay animations.
function setupPlannerReveal(){
 if(typeof IntersectionObserver!=='function'||typeof MutationObserver!=='function')return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),seen=new Set(),pending=new Map(),active=new Set();
 const selector='#nextCard,#live,#route,#appointments,#cards > .card,#reports';
 const keyFor=el=>el.matches('.card')?'visit:'+(el.dataset.revealKey||el.id):el.id;
 let frame=0;
 const stopAnimation=el=>{el.classList.remove('planner-reveal-enter');el.style.removeProperty('--reveal-delay');active.delete(el)};
 const observer=new IntersectionObserver(entries=>{
  for(const e of entries){if(!e.isIntersecting)continue;const el=e.target,key=pending.get(el);observer.unobserve(el);pending.delete(el);if(!key||!el.isConnected||seen.has(key))continue;seen.add(key);if(reduced.matches||el.matches(':focus-within')||document.hidden)continue;
   el.style.setProperty('--reveal-delay',Math.min(Math.max(0,Number(el.id.replace('stop-',''))||0)%3,2)*35+'ms');el.classList.add('planner-reveal-enter');active.add(el);
   const clean=()=>{stopAnimation(el);el.removeEventListener('animationend',clean);el.removeEventListener('animationcancel',clean)};el.addEventListener('animationend',clean);el.addEventListener('animationcancel',clean);
  }
 },{threshold:.035,rootMargin:'0px 0px -4% 0px'});
 function scan(){
  frame=0;for(const el of pending.keys())if(!el.isConnected){observer.unobserve(el);pending.delete(el)}for(const el of active)if(!el.isConnected)stopAnimation(el);
  if(document.body.classList.contains('loading')||reduced.matches||document.hidden)return;
  for(const el of document.querySelectorAll(selector)){const key=keyFor(el);if(seen.has(key)||pending.has(el))continue;if(el.getBoundingClientRect().top<=innerHeight*.96){seen.add(key);continue}pending.set(el,key);observer.observe(el)}
 }
 const queue=()=>{if(!frame)frame=requestAnimationFrame(scan)};
 const mutations=new MutationObserver(records=>{if(records.some(r=>(r.type==='attributes'&&r.target===document.body)||[...r.addedNodes,...r.removedNodes].some(n=>n.nodeType===1)))queue()});
 mutations.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
 const clear=()=>{observer.disconnect();pending.clear();for(const el of active)stopAnimation(el);if(frame)cancelAnimationFrame(frame);frame=0};
 reduced.addEventListener?.('change',e=>{if(e.matches)clear();else queue()});
 document.addEventListener('focusin',e=>{const el=e.target.closest?.(selector);if(el){seen.add(keyFor(el));observer.unobserve(el);pending.delete(el);stopAnimation(el)}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)clear();else queue()});window.addEventListener('pagehide',clear);window.addEventListener('pageshow',queue);queue();
}
setupPlannerReveal();
if(cloudMode){void initializeCloud()}else{syncStatus('Session only');render();document.body.classList.remove('loading')}
