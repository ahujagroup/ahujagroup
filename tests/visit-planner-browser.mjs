import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname} from 'node:path';
import {randomBytes} from 'node:crypto';
import chromium from '@sparticuz/chromium';
import {chromium as playwright} from 'playwright-core';
const prefix='/assets/field-7d42a9/';
let version=0,stored=null,failNext=false,loseResponse=false;
const reply=(res,status,body)=>{res.statusCode=status;res.setHeader('Content-Type','application/json');res.setHeader('Cache-Control','no-store');res.end(body?JSON.stringify(body):'')};
const server=createServer(async(req,res)=>{const path=new URL(req.url,'http://localhost').pathname;
 if(path==='/api/field-sync'||path==='/api/field-sync/'){if(req.method==='GET'){if(!stored)return reply(res,404,{});if(req.headers['if-none-match']===stored.etag)return reply(res,304);return reply(res,200,stored)}if(['POST','PUT'].includes(req.method)){let input='';for await(const c of req)input+=c;const x=JSON.parse(input);if(failNext){failNext=false;return reply(res,503,{})}if((stored?.etag??null)!==x.etag)return reply(res,409,{});stored={etag:'"'+(++version)+'"',value:x.value};if(loseResponse){loseResponse=false;return reply(res,503,{})}return reply(res,200,{etag:stored.etag})}}
 try{const p=path===prefix?prefix+'index.html':path;const file=resolve('src','.'+p);if(!file.startsWith(resolve('src')+'/'))throw Error();const ext=extname(file);res.setHeader('Content-Type',({'.html':'text/html','.js':'application/javascript','.webmanifest':'application/manifest+json','.webp':'image/webp'})[ext]||'application/octet-stream');res.end(await readFile(file))}catch{res.statusCode=404;res.end('Not found')}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const base='http://127.0.0.1:'+server.address().port+prefix;
const secret=randomBytes(32).toString('base64url');
const link=base+'#visit='+secret;
const fixture={traveler:'QA Visitor',date:'2026-12-16',origin:'Hotel',departure:'09:00',hotelAddress:'Indore Hotel',stops:[{name:'Alpha',address:'Indore A',phone:'9876543210',duration:'30',travelEstimate:'10'},{name:'Beta',address:'Indore B',duration:'20',travelEstimate:'15'},{name:'Gamma',address:'Indore C',duration:'30',travelEstimate:'25'}]};
let browser;
const errors=[];
async function connect(seed,scheme,width){
 browser=await playwright.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:true});
 const ctx=await browser.newContext({viewport:{width,height:844},colorScheme:scheme,serviceWorkers:'block',isMobile:true,hasTouch:true});
 await ctx.addInitScript(({seed,fixture})=>{if(seed&&!localStorage.getItem('tufit-field-7d42a9'))localStorage.setItem('tufit-field-7d42a9',JSON.stringify({plan:fixture,total:0}));sessionStorage.setItem('visit-planner-download-dismissed-v2','1')},{seed,fixture});
 const p=await ctx.newPage();p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.dismiss());await p.goto(link);await p.waitForFunction(()=>!document.body.classList.contains('loading')&&document.querySelector('#stop-0')?.textContent.length>0,null,{timeout:15000});return p;
}
const click=async locator=>locator.evaluate(el=>el.click());
const menuAction=async(p,index,name)=>{await click(p.locator('#stop-'+index+' .more-button'));await p.locator('#visitMenu').waitFor({state:'visible'});await click(p.locator('#visitMenuItems').getByRole('button',{name,exact:true}));};
const editNotes=async(p,value)=>{await menuAction(p,0,'Edit meeting notes');await p.locator('#f-actions').evaluate((el,value)=>{el.value=value;el.dispatchEvent(new Event('input',{bubbles:true}))},value);await click(p.locator('#form button[type=submit]'))};
const saved=p=>p.waitForFunction(()=>/Saved to cloud|Cloud connected/.test(document.querySelector('#syncStatus').textContent));
try{
 const a=await connect(true,'dark',390);
 assert.match(await a.locator('#stop-0').textContent(),/Alpha/);
 assert.equal(await a.locator('#stop-0 .essential-actions .app-tile').count(),3);
 assert.equal(await a.locator('#stop-0 .more-button').count(),1);
 assert.equal(await a.locator('#stop-0').getByRole('button',{name:'Edit km',exact:true}).count(),0);
 assert.equal(await a.locator('#stop-0').getByRole('button',{name:'Move stop up',exact:true}).count(),0);
 console.log('Compact menu QA: primary actions only; edit, distance and move actions accessible in menu.');

 const directions=await a.evaluate(()=>{const inputs=[{name:'Address',address:'Indore A'},{name:'Pin',map:'https://www.google.com/maps/search/?api=1&query=22.68%2C75.87'},{name:'Place',address:'Indore B',map:'https://www.google.com/maps/search/?api=1&query=Place&query_place_id=ChIJ123456789'},{name:'GPS',lat:'22.69',lng:'75.88'}];return {urls:inputs.map(s=>dir(s)),card:document.querySelector('#stop-0 a[aria-label="Directions"]')?.href,route:document.querySelector('#routeLine .route-stop a')?.href,next:document.querySelector('#routeLinks a')?.href,planned:[...document.querySelectorAll('#stop-0 .distance-row a')].map(a=>a.href)}});
 for(const href of [...directions.urls,directions.card,directions.route,directions.next]){const u=new URL(href);assert.equal(u.searchParams.has('origin'),false);assert.equal(u.searchParams.has('origin_place_id'),false);assert.equal(u.searchParams.get('dir_action'),'navigate');assert.equal(u.searchParams.get('travelmode'),'driving')}
 assert.equal(new URL(directions.urls[1]).searchParams.get('destination'),'22.68,75.87');assert.equal(new URL(directions.urls[2]).searchParams.get('destination_place_id'),'ChIJ123456789');assert.equal(new URL(directions.urls[3]).searchParams.get('destination'),'22.69,75.88');assert.equal(new URL(directions.card).searchParams.get('destination'),'Indore A');assert.equal(directions.planned.length,3);assert.ok(directions.planned.slice(0,2).every(href=>new URL(href).searchParams.get('origin')==='Indore Hotel'));assert.equal(new URL(directions.planned[2]).searchParams.get('origin_place_id'),'ChIJh6bRRS3_YjkRLRx0itemDz0');
 console.log('Directions QA: current-location navigation, exact place IDs/pins and separate planned-leg checks verified.');
 const legChecks=await a.evaluate(()=>{
  const hotel={name:'Hotel',address:'Indore Hotel'},address={name:'Address',address:'Indore A'},place={name:'Place',address:'Indore B',map:'https://www.google.com/maps/search/?api=1&query=Place&query_place_id=ChIJ123456789'},pin={name:'Pin',map:'https://www.google.com/maps/search/?api=1&query=22.6869849%2C75.8713688'},full={name:'Full pin',map:'https://www.google.com/maps/place/Full+pin/@22.6,75.8,17z/data=!3d22.7!4d75.9'},search={name:'Search',map:'https://www.google.com/maps/search/?api=1&query=Search+Indore'},named={name:'Named workshop'},unknown={name:'Unidentified meeting location',map:'https://maps.app.goo.gl/example'};
  const stopData=[hotel,address,place,pin,full,search,named];
  return {pairs:stopData.slice(1).map((s,i)=>({hotel:legLink(hotel,s),previous:legLink(stopData[i],s)})),placeOrigin:legLink(place,pin),full:routeEndpoint(full),named:routeEndpoint(named),unknown:[legLink(hotel,unknown),legLink(unknown,address),dir(unknown)],rendered:[...document.querySelectorAll('#cards .distance-row a')].map(e=>e.href)}
 });
 for(const href of [...legChecks.pairs.flatMap(v=>[v.hotel,v.previous]),...legChecks.rendered]){const u=new URL(href);assert.equal(u.pathname,'/maps/dir/');assert.ok(u.searchParams.get('origin'));assert.ok(u.searchParams.get('destination'));assert.equal(u.searchParams.get('travelmode'),'driving')}
 assert.equal(new URL(legChecks.pairs[2].previous).searchParams.get('destination'),'22.6869849,75.8713688');assert.equal(new URL(legChecks.placeOrigin).searchParams.get('origin_place_id'),'ChIJ123456789');assert.equal(legChecks.full.text,'22.7,75.9');assert.equal(legChecks.named.confirmed,false);assert.deepEqual(legChecks.unknown,[null,null,null]);
 console.log('Distance links QA: explicit hotel and previous origins, address, place ID, coordinate-only and full place pins, named searches, unresolved pin safeguards.');


 assert.equal(await a.evaluate(()=>localStorage.getItem('tufit-field-7d42a9')),null);
 await editNotes(a,'Send quotation');await saved(a);
 await menuAction(a,1,'Move stop up');await saved(a);
 assert.match(await a.locator('#stop-0').textContent(),/Beta/);assert.match(await a.locator('#stop-0').textContent(),/9:15 AM/);
 failNext=true;await editNotes(a,'Retry action');await a.waitForFunction(()=>document.querySelector('#syncStatus').textContent.includes('Not yet saved'));await click(a.locator('#syncRetry'));await saved(a);
 loseResponse=true;await editNotes(a,'Acknowledgment recovery');await a.waitForFunction(()=>document.querySelector('#syncStatus').textContent.includes('Not yet saved'));await click(a.locator('#syncRetry'));await saved(a);
 // Simulate a second device updating a different appointment while a km editor is open.
 await menuAction(a,0,'Edit distances');
 const newer=await a.evaluate(async()=>{const remote=structuredClone(snapshot());remote.plan.stops[1].visitNotes='Second device note';return encryptSnapshot(JSON.stringify(remote))});
 stored={etag:'"'+(++version)+'"',value:newer};
 await a.locator('#f-roadKm').evaluate(el=>{el.value='7.8';el.dispatchEvent(new Event('input',{bubbles:true}))});
 await click(a.locator('#form button[type=submit]'));
 await a.waitForFunction(()=>document.querySelector('#syncStatus').textContent.includes('Saved to cloud')&&document.querySelector('#stop-0').textContent.includes('7.8 km')&&document.querySelector('#stop-1').textContent.includes('Second device note'),null,{timeout:15000});
 assert.equal(await a.evaluate(()=>cloudConflict),false,'Independent edits must merge automatically');
 console.log('Cloud conflict regression: manual distance and independent remote note merged.');
 // Exercise the actual edit fields and verify the next appointment, route, report and persistence.
 const input=async(p,id,value)=>p.locator(id).evaluate((el,value)=>{el.value=value;el.dispatchEvent(new Event('input',{bubbles:true}));},value);
 await menuAction(a,1,'Edit distances');
 await input(a,'#f-roadKm','4');await input(a,'#f-roadMinutes','8');await input(a,'#f-airportKm','12.3');await input(a,'#f-airportMinutes','31');
 assert.match(await a.locator('#editPreview').textContent(),/9:44 AM/);assert.match(await a.locator('#editPreview').textContent(),/11\.8 km/);
 await click(a.locator('#form button[type=submit]'));await saved(a);
 assert.match(await a.locator('#stop-1').textContent(),/9:44 AM/);assert.match(await a.locator('#stop-2').textContent(),/10:39 AM/);
 assert.match(await a.locator('#routeTotals').textContent(),/11\.8 km/);
 assert.match(await a.locator('#reportSummary').textContent(),/11\.8 km/);
 await menuAction(a,1,'Edit appointment');
 await input(a,'#f-duration','45');
 assert.match(await a.locator('#editPreview').textContent(),/10:54 AM/);
 await click(a.locator('#form button[type=submit]'));await saved(a);
 assert.match(await a.locator('#stop-2').textContent(),/10:54 AM/);
 await click(a.locator('#editPlanHero'));await input(a,'#f-departure','09:15');await input(a,'#f-lunchAfter','1');await input(a,'#f-lunchMinutes','20');await input(a,'#f-returnMinutes','25');await input(a,'#f-estimateSpeed','60');
 assert.match(await a.locator('#editPreview').textContent(),/12:16 PM/);
 await click(a.locator('#form button[type=submit]'));await saved(a);
 assert.match(await a.locator('#routeTotals').textContent(),/Finish 12:16 PM/);
 const report=await a.evaluate(()=>reportRows());assert.equal(report[2][9],'4.0');assert.equal(report[2][11],8);assert.equal(report[2][7],45);assert.equal(report[2][23],'12.3');assert.equal(report[2][24],31);assert.match(await a.locator('#stop-1 .distance-row').nth(2).textContent(),/12\.3 km/);
 console.log('Linked calculation browser QA: live preview, distance, downstream ETA, meeting duration, departure, break, speed, return and CSV recalculated.');
 
 await click(a.locator('#stop-0').getByRole('button',{name:/More options/}));assert.equal(await a.locator('#visitMenu').isVisible(),true);assert.equal(await a.locator('#visitMenuItems').getByRole('button',{name:'Move stop up',exact:true}).isDisabled(),true);assert.equal(await a.locator('#visitMenuItems').getByRole('button',{name:'Remove appointment',exact:true}).isVisible(),true);assert.equal(await a.locator('#visitMenuItems').getByRole('button',{name:'Calendar',exact:true}).isVisible(),true);await click(a.locator('#closeVisitMenu'));await click(a.locator('#stop-0 .more-button'));assert.equal(await a.locator('#visitMenuItems').getByRole('button',{name:'Calendar',exact:true}).count(),1);await click(a.locator('#closeVisitMenu'));await click(a.locator('#installShortcut'));assert.equal(await a.locator('#installDialog').isVisible(),true);await click(a.locator('#installLater'));
 assert.ok(await a.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'No horizontal overflow (dark)');
 await browser.close();browser=null;
 const b=await connect(false,'light',360);
 assert.match(await b.locator('#stop-0').textContent(),/Beta/);assert.match(await b.locator('#stop-0').textContent(),/Acknowledgment recovery/);assert.match(await b.locator('#stop-1').textContent(),/Send quotation/);assert.match(await b.locator('#stop-1').textContent(),/Second device note/);assert.match(await b.locator('#stop-0').textContent(),/7\.8 km/);assert.match(await b.locator('#stop-1').textContent(),/4\.0 km/);assert.match(await b.locator('#stop-1 .distance-row').nth(2).textContent(),/12\.3 km/);assert.match(await b.locator('#routeTotals').textContent(),/Finish 12:16 PM/);
 assert.ok(await b.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'No horizontal overflow (light)');
 for(const width of [320,360,390,430,600,768]){
  await b.setViewportSize({width,height:844});
  const layout=await b.evaluate(()=>{const visible=e=>e.getClientRects().length>0&&getComputedStyle(e).visibility!=='hidden';const size=e=>e.getBoundingClientRect();return {overflow:document.documentElement.scrollWidth>innerWidth+1,touch:[...document.querySelectorAll('.distance-row button,.more-button,.brief-edit,.toolbar button')].filter(visible).every(e=>size(e).height>=43),logos:[...document.querySelectorAll('.company-badge')].filter(visible).every(e=>size(e).height>=43&&size(e).height<=53),nav:[...document.querySelectorAll('.toolbar button')].filter(visible).every(e=>size(e).width>=40),font:parseFloat(getComputedStyle(document.querySelector('.app-label')).fontSize)}});
  assert.equal(layout.overflow,false,'Horizontal overflow at '+width);assert.ok(layout.touch,'Touch targets too small at '+width);assert.ok(layout.logos,'Company logo sizing at '+width);assert.ok(layout.nav,'Navigation sizing at '+width);assert.ok(layout.font>=11,'Action label sizing at '+width);
 }
 console.log('Visit Planner responsive sizes: 320, 360, 390, 430, 600 and 768px checked.');
 await b.reload();await b.waitForFunction(()=>document.querySelector('#stop-0')?.textContent.includes('Acknowledgment recovery'));
 assert.deepEqual(errors,[]);
 console.log('Visit Planner browser QA passed: encrypted simulated cloud, independent mobile sessions, migration, notes, reorder/ETA, retry, lost acknowledgment, menus, install dialog, overflow and page errors.');
}finally{await browser?.close();await new Promise(r=>server.close(r))}
