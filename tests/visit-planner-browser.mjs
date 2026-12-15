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
 if(path==='/api/field-sync'||path==='/api/field-sync/'){if(req.method==='GET'){if(!stored)return reply(res,404,{});if(req.headers['if-none-match']===stored.etag)return reply(res,304);return reply(res,200,stored)}if(req.method==='PUT'){let input='';for await(const c of req)input+=c;const x=JSON.parse(input);if(failNext){failNext=false;return reply(res,503,{})}if((stored?.etag??null)!==x.etag)return reply(res,409,{});stored={etag:'"'+(++version)+'"',value:x.value};if(loseResponse){loseResponse=false;return reply(res,503,{})}return reply(res,200,{etag:stored.etag})}}
 try{const p=path===prefix?prefix+'index.html':path;const file=resolve('src','.'+p);if(!file.startsWith(resolve('src')+'/'))throw Error();const ext=extname(file);res.setHeader('Content-Type',({'.html':'text/html','.js':'application/javascript','.webmanifest':'application/manifest+json','.webp':'image/webp'})[ext]||'application/octet-stream');res.end(await readFile(file))}catch{res.statusCode=404;res.end('Not found')}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const base='http://127.0.0.1:'+server.address().port+prefix;
const secret=randomBytes(32).toString('base64url');
const link=base+'#visit='+secret;
const fixture={traveler:'QA Visitor',date:'2026-12-16',origin:'Hotel',departure:'09:00',hotelAddress:'Indore Hotel',stops:[{name:'Alpha',address:'Indore A',phone:'9876543210',duration:'30',travelEstimate:'10'},{name:'Beta',address:'Indore B',duration:'20',travelEstimate:'15'},{name:'Gamma',address:'Indore C',duration:'30',travelEstimate:'25'}]};
let browser;
try{browser=await playwright.launch({executablePath:await chromium.executablePath(),args:chromium.args.filter(a=>a!=='--single-process'),headless:true});const errors=[];const contexts=[];
 const connect=async(seed,scheme,width)=>{const c=await browser.newContext({viewport:{width,height:844},colorScheme:scheme,serviceWorkers:'block'});contexts.push(c);await c.addInitScript(({seed,fixture})=>{if(seed&&!localStorage.getItem('tufit-field-7d42a9'))localStorage.setItem('tufit-field-7d42a9',JSON.stringify({plan:fixture,total:0}));sessionStorage.setItem('visit-planner-download-dismissed-v2','1')},{seed,fixture});const p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.dismiss());await p.goto(link);await p.waitForFunction(()=>!document.body.classList.contains('loading')&&document.querySelector('#stop-0')?.textContent.includes('Alpha'),null,{timeout:15000});return p};
 const a=await connect(true,'dark',390),b=await connect(false,'light',360);
 assert.match(await a.locator('#stop-0').textContent(),/Alpha/);assert.match(await b.locator('#stop-0').textContent(),/Alpha/);
 assert.equal(await a.evaluate(()=>localStorage.getItem('tufit-field-7d42a9')),null);
 const click=async locator=>locator.evaluate(el=>el.click());const editNotes=async(p,value)=>{await p.bringToFront();await click(p.locator('#stop-0 .brief-edit'));await p.locator('#f-actions').evaluate((el,value)=>{el.value=value;el.dispatchEvent(new Event('input',{bubbles:true}))},value);await click(p.locator('#form button[type=submit]'))};
 const saved=p=>p.waitForFunction(()=>/Saved to cloud|Cloud connected/.test(document.querySelector('#syncStatus').textContent));
 const refresh=async p=>{await p.bringToFront();await p.evaluate(()=>refreshCloud())};
 await editNotes(a,'Send quotation');await saved(a);await refresh(b);await b.waitForFunction(()=>document.querySelector('#stop-0').textContent.includes('Send quotation'));
 await a.bringToFront();await click(a.locator('#stop-1').getByRole('button',{name:'Move stop up'}));await saved(a);assert.match(await a.locator('#stop-0').textContent(),/Beta/);assert.match(await a.locator('#stop-0').textContent(),/9:15 AM/);await refresh(b);assert.match(await b.locator('#stop-0').textContent(),/Beta/);
 failNext=true;await editNotes(a,'Retry action');await a.waitForFunction(()=>document.querySelector('#syncStatus').textContent.includes('Not yet saved'));await click(a.locator('#syncRetry'));await saved(a);await refresh(b);assert.match(await b.locator('#stop-0').textContent(),/Retry action/);
 loseResponse=true;await editNotes(a,'Acknowledgment recovery');await a.waitForFunction(()=>document.querySelector('#syncStatus').textContent.includes('Not yet saved'));await click(a.locator('#syncRetry'));await saved(a);await refresh(b);assert.match(await b.locator('#stop-0').textContent(),/Acknowledgment recovery/);
 await a.bringToFront();await click(a.locator('#stop-0').getByRole('button',{name:/More options/}));assert.equal(await a.locator('#visitMenu').isVisible(),true);await click(a.locator('#closeVisitMenu'));await click(a.locator('#installShortcut'));assert.equal(await a.locator('#installDialog').isVisible(),true);await click(a.locator('#installLater'));
 for(const p of [a,b])assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'No horizontal overflow');
 assert.deepEqual(errors,[]);for(const c of contexts)await c.close();console.log('Visit Planner browser QA passed: encrypted mock cloud, two mobile contexts, migration, notes, reorder/ETA, retry, lost acknowledgment, menus, install dialog, overflow and page errors.');
}finally{await browser?.close();await new Promise(r=>server.close(r))}
