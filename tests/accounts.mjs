import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { chromium } from 'playwright-core';
import account from '../api/field-account.js';

// Exercise the production shell with only synthetic requests and records.
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
const root='/assets/field-7d42a9/';
const base='https://www.ahujagroup.site';
const fakeKey=randomBytes(32).toString('base64url');
const fragment='#visit='+fakeKey;
const me={name:'Planner QA',username:'Planner',id:'a',active:true,admin:true};
const trip={ownerId:'a',id:'test',title:'Road test',date:'2026-12-16',notes:'',stops:['A','B','C','D','E'].map(name=>({name,address:name,time:'',done:false}))};
const fixture={me,users:[me],trips:[trip]};
const failures=[];
try {
 const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,serviceWorkers:'block'});
 const p=await context.newPage();
 p.on('pageerror',err=>failures.push(err.name));
 let authed=false;
 await p.route('**/*',async r=>{
   const req=r.request(),u=new URL(req.url());
   if(u.origin!==base)return r.abort();
   assert.ok(!req.url().includes(fakeKey)&&!req.postData()?.includes(fakeKey));
   if(u.pathname===root+'account/'){
     const {path}=req.postDataJSON();
     if(path==='login')authed=true;
     if(path==='logout'){authed=false;return r.fulfill({json:{ok:true}});}
     return authed?r.fulfill({json:fixture}):r.fulfill({status:401,json:{error:'Please sign in.'}});
   }
   if(u.pathname==='/api/field-sync/')return r.fulfill({status:503,json:{}});
   if(!u.pathname.startsWith(root)&&!u.pathname.startsWith('/assets/')&&!u.pathname.startsWith('/pwa-'))return r.abort();
   const path=u.pathname.endsWith('/')?u.pathname+'index.html':u.pathname;
   await r.fulfill({path:'dist'+path,headers:{'content-security-policy':"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self'; connect-src 'self'; form-action 'self'"}});
 });
 p.setDefaultTimeout(6000);
 await p.goto(base+root);
 await p.waitForSelector('#login button[type=submit]:enabled');
 assert.equal(await p.locator('.shared-link').isVisible(),false);
 await p.goto(base+root+fragment);
 await p.waitForSelector('.shared-link:visible');
 const screen=async view=>{
   for(const width of [320,390,768,1200]){
     await p.setViewportSize({width,height:width===1200?780:844});
     if([390,1200].includes(width)&&process.env.QA_SHOTS)await p.screenshot({path:process.env.QA_SHOTS+'/'+view+'-'+width+'.png',fullPage:true,animations:"disabled"});
     assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),view+' overflow '+width);
   }
   await p.setViewportSize({width:390,height:844});
 };
 await screen('login');
 await p.locator('#login-user').fill('Planner');
 await p.locator('#login-password').fill('ExamplePassword');
 await p.locator('.login-submit').tap();
 await p.locator('.trip-card').waitFor();
 await screen('trips');
 await p.locator('.trip-actions a').first().tap();
 await p.locator('.itinerary').waitFor();
 await screen('detail');
 const map=new URL(await p.locator('.map-actions a').getAttribute('href'));
 assert.equal(map.searchParams.get('waypoints'),'B|C|D');
 await p.locator('nav a[href="#users"]').tap();
 await p.locator('[data-act=new-user]').tap();
 await p.locator('#account-form').waitFor();
 await p.locator('#sheet [data-act=close]').first().tap();
 await p.locator('nav a[href="#trips"]').tap();
 await p.locator('.shared-link').tap();
 await p.locator('#accountHome').waitFor({state:'attached'});
 assert.equal(p.url(),base+root+'shared/'+fragment);
 await p.evaluate(()=>document.getElementById('accountHome').click());
 await p.locator('.trip-card').waitFor();
 assert.equal(p.url(),base+root+fragment);
 assert.deepEqual(failures,[]);
} finally {await browser.close();}

// Check cookie handling, the upstream allowlist and cross-origin protection.
const originalFetch=global.fetch;
let calls=0;
try{
 global.fetch=async (url,init)=>{
   calls++;
   assert.equal(url,'https://visit-planner-indore.chalkygrackle9.chatgpt.site/api/login');
   assert.ok(!JSON.stringify(init).includes(fakeKey));
   return Response.json(fixture,{headers:{'set-cookie':'__Host-visit='+'c'.repeat(64)+'; Secure; HttpOnly; Path=/'}});
 };
 const req={method:'POST',headers:{host:new URL(base).host,origin:base,'content-type':'application/json',cookie:'other='+fakeKey},body:{path:'login',method:'POST',data:{username:'Planner',password:'ExampleOnly'}}};
 const res={headers:{},setHeader(k,v){this.headers[k]=v},status(v){this.code=v;return this},json(v){return v}};
 await account(req,res);assert.equal(res.code,200);assert.match(res.headers['Set-Cookie'],/^__Host-fieldAccount=c{64}; Path=\/; Secure; HttpOnly;/);
 req.body.path='../';await account(req,res);assert.equal(res.code,400);
 req.headers.origin='https://other.example';await account(req,res);assert.equal(res.code,403);
 assert.equal(calls,1);
}finally{global.fetch=originalFetch}
console.log('Production shell, sign-in, roles, Maps, private navigation and account API checks passed.');
