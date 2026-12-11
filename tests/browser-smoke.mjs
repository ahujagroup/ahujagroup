import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {resolve,extname,join} from 'node:path';
import chromium from '@sparticuz/chromium';
import {chromium as playwright} from 'playwright-core';
const root=resolve('dist');
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'application/javascript','.mjs':'application/javascript','.webp':'image/webp','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2','.webmanifest':'application/manifest+json'};
let simulateOffline=false;
let interruptedRequests=[];
const server=createServer(async(req,res)=>{if(simulateOffline){interruptedRequests.push(new URL(req.url,'http://localhost').pathname);req.socket.destroy();return;}try{let file=resolve(root,'.'+new URL(req.url,'http://localhost').pathname);if(file!==root&&!file.startsWith(root+'/'))throw Error('path');if((await stat(file)).isDirectory())file=join(file,'index.html');res.setHeader('Content-Type',types[extname(file)]||'application/octet-stream');res.setHeader('Cache-Control','public, max-age=0, must-revalidate');res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://ahujagroup.in https://www.ahujagroup.in https://static.wixstatic.com https://qfab.com.qa; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'");res.end(await readFile(file));}catch{res.statusCode=404;res.end('Not found')}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url='http://127.0.0.1:'+server.address().port;
let browser;
try{
 browser=await playwright.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:true});
 const page=await browser.newPage({viewport:{width:1440,height:1000},colorScheme:'light',reducedMotion:'no-preference'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(url,{waitUntil:'load'});
 await page.evaluate(()=>{localStorage.setItem('ahuja-cookie-consent-v1','essential');localStorage.setItem('ahuja-theme','light')});await page.reload({waitUntil:'load'});
 await page.locator('.brand-index').scrollIntoViewIfNeeded();
 const allLogos=async(theme)=>{await page.waitForFunction(t=>{const cards=[...document.querySelectorAll('.brand-index [data-brand]')];return cards.length===9&&cards.every(card=>{const images=[...card.querySelectorAll('img')];const shown=images.filter(i=>getComputedStyle(i).display!=='none'&&i.getBoundingClientRect().width>0);const fallback=card.querySelector('.partner-fallback');return shown.length===1&&shown[0].complete&&shown[0].naturalWidth>0&&(!fallback||getComputedStyle(fallback).display==='none')&&(!shown[0].classList.contains('logo-day')||t==='light')&&(!shown[0].classList.contains('logo-night')||t==='dark')})},theme,{timeout:15000});console.log('Browser: all nine brand logos visible in '+theme+' theme (one per brand).');};
 await allLogos('light');
 const verticalCards=page.locator('.business-verticals .vertical-card');
 assert.equal(await verticalCards.count(),7);
 assert.equal(await verticalCards.locator('.vertical-symbol').count(),7);
 assert.equal(await verticalCards.locator('.vertical-arrow').count(),7);
 const desktopCards=await verticalCards.evaluateAll(cards=>cards.map(c=>{const r=c.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height}}));
 assert.equal(new Set(desktopCards.map(r=>Math.round(r.y))).size,2);
 assert.equal(desktopCards.filter(r=>Math.abs(r.y-desktopCards[0].y)<1).length,4);
 assert.ok(desktopCards.every(r=>Math.abs(r.w-desktopCards[0].w)<1&&Math.abs(r.h-desktopCards[0].h)<1));
 assert.ok(Math.abs((desktopCards[0].x+desktopCards[3].x+desktopCards[0].w)/2-(desktopCards[4].x+desktopCards[6].x+desktopCards[4].w)/2)<2);
 console.log('Browser: seven symbolic cards, equal dimensions and centered 4+3 desktop layout verified.');

 await page.locator('#theme-toggle').click();await allLogos('dark');
 await page.evaluate(()=>scrollTo(0,0));await page.locator('.nav-solutions > a').hover();
 await page.locator('#solutions-menu').waitFor({state:'visible',timeout:3000});await page.locator('#solutions-menu a').first().hover();assert.equal(await page.locator('#solutions-menu').isVisible(),true);await page.keyboard.press('Escape');await page.locator('#solutions-menu').waitFor({state:'hidden',timeout:3000});console.log('Browser: desktop menu opens on pointer entry, remains open for selection and closes with Escape.');
 await page.mouse.move(550,360);await page.waitForFunction(()=>{const g=document.querySelector('#cursor-glow');return g.classList.contains('cursor-active')&&getComputedStyle(g).display!=='none'&&Number(getComputedStyle(g).opacity)>0.7},null,{timeout:3000});assert.equal(await page.locator('#cursor-glow').evaluate(e=>getComputedStyle(e).pointerEvents),'none');const fitting=page.locator('#cursor-glow .cursor-fitting');await page.waitForFunction(()=>{const i=document.querySelector('.cursor-fitting');return i?.complete&&i.naturalWidth>0});assert.equal(await fitting.isVisible(),true);assert.equal(await fitting.evaluate(e=>getComputedStyle(e).width),'44px');assert.equal(await fitting.evaluate(e=>getComputedStyle(e).height),'43px');const before=await page.locator('#cursor-glow').evaluate(e=>e.style.transform);await page.mouse.move(700,480);await page.waitForFunction(v=>document.querySelector('#cursor-glow').style.transform!==v,before);assert.equal(await page.locator('footer').getByText('Website Developer: Vijay Kumar',{exact:true}).count(),0);assert.equal(await page.locator('meta[name=author]').getAttribute('content'),'Vijay Kumar');console.log('Browser: industrial fitting visible and follows pointer; footer credit removed and author metadata preserved.');
 assert.deepEqual(errors,[]);console.log('Browser: no uncaught JavaScript errors on the homepage.');
 await page.goto(url+'/solutions/hangcha-forklifts/',{waitUntil:'load'});assert.equal(await page.locator('#hangcha-range .hangcha-card').count(),14);assert.equal(await page.locator('.class-one-card').count(),12);assert.equal(await page.locator('#forklift-resources .resource-grid a').count(),7);assert.equal(await page.locator('.hangcha-hero-photo img').evaluate(i=>i.complete&&i.naturalWidth>0),true);await page.locator('#hangcha-lithium .button--solid').click();await page.waitForURL('**/contact/**');assert.equal(await page.locator('#product-interest').inputValue(),'HANGCHA');assert.equal(await page.locator('[name=forklift]').inputValue(),'Lithium-ion battery forklifts');assert.equal(await page.locator('#forklift-fields').isVisible(),true);await page.locator('[name=load]').fill('2500');await page.locator('[name=lift]').fill('5000');await page.locator('[name=quantity]').fill('2');assert.equal(await page.locator('[name=load]').inputValue(),'2500');console.log('Browser: HANGCHA 14 product categories, hero image and preselected forklift enquiry fields passed.');
 for(const [route,count] of [['class-ii',19],['class-iii',12],['class-iv-v',19]]){await page.goto(url+'/solutions/hangcha-forklifts/'+route+'/',{waitUntil:'load'});const cards=page.locator('.training-product-card');assert.equal(await cards.count(),count);assert.equal(await cards.locator('img').count(),count);await page.evaluate(async()=>{const imgs=[...document.querySelectorAll('.training-product-card img')];for(const i of imgs)i.loading='eager';await Promise.all(imgs.map(i=>i.decode()));});assert.equal(await cards.locator('img').evaluateAll(imgs=>imgs.every(i=>i.complete&&i.naturalWidth>0)),true);}
 await page.goto(url+'/solutions/hangcha-forklifts/',{waitUntil:'load'});assert.equal(await page.locator('.class-one-card img').count(),12);assert.equal(await page.locator('.hc-class-card').count(),8);
 await page.goto(url+'/solutions/hangcha-forklifts/technical-specifications/',{waitUntil:'load'});assert.equal(await page.locator('.hc-diagram-grid figure').count(),18);await page.evaluate(async()=>{const imgs=[...document.querySelectorAll('.hc-diagram-grid img')];for(const i of imgs)i.loading='eager';await Promise.all(imgs.map(i=>i.decode()));});
 await page.goto(url+'/solutions/hangcha-forklifts/reach-a-ex/',{waitUntil:'load'});assert.equal(await page.locator('.hangcha-hero-photo img').evaluate(i=>i.complete&&i.naturalWidth>0),true);
 await page.locator('.detail-copy .button--solid').first().click();await page.waitForURL('**/contact/**');assert.equal(await page.locator('#product-interest').inputValue(),'HANGCHA');assert.equal(await page.locator('[name=forklift]').inputValue(),'Reach trucks');
 console.log('Browser: all 50 training configuration images, all 12 Class I photos, 18 engineering illustrations and product-specific enquiry links verified.');

 await page.goto(url+'/solutions/aerial-work-platforms/',{waitUntil:'load'});assert.equal(await page.locator('.dingli-group-card').count(),10);await page.goto(url+'/solutions/aerial-work-platforms/d-series/',{waitUntil:'load'});assert.equal(await page.locator('tbody a[href*="/models/"]').count(),40);await page.goto(url+'/solutions/aerial-work-platforms/models/bt24crt2/',{waitUntil:'load'});assert.ok((await page.locator('main').innerText()).includes('24.20 m'));await page.locator('.detail-copy .button--solid').first().click();await page.waitForURL('**/contact/**');assert.equal(await page.locator('#product-interest').inputValue(),'DINGLI');console.log('Browser: DINGLI family pages, model matrix and preselected enquiry verified.');
 await page.goto(url+'/solutions/material-handling/',{waitUntil:'load'});assert.equal(await page.locator('.stack-product-card').count(),114);assert.equal(await page.locator('.stack-family-grid a').count(),11);const sheetImgs=page.locator('.stack-product-card img[src*="/stackeasy/sheet-"]');assert.equal(await sheetImgs.count(),104);await page.evaluate(async()=>{const images=[...document.querySelectorAll('.stack-product-card img[src*="/stackeasy/sheet-"]')];for(const i of images)i.loading='eager';await Promise.all(images.map(i=>i.decode()));});console.log('Browser: all 104 specification-sheet product photographs decoded successfully.');await page.goto(url+'/solutions/material-handling/products/ses-1535/',{waitUntil:'load'});assert.ok((await page.locator('main').innerText()).includes('3500 mm'));assert.ok((await page.locator('main').innerText()).includes('SE/SES1535'));await page.locator('.detail-copy .button--solid').first().click();await page.waitForURL('**/contact/**');assert.equal(await page.locator('#product-interest').inputValue(),'STACKEASY');console.log('Browser: all 114 StackEasy configurations, eleven product families and model-specific quotation fields verified.');
 await page.goto(url+'/solutions/material-handling/products/swcb-200-400/',{waitUntil:'load'});assert.ok((await page.locator('main').innerText()).includes('SE/SWCB/200/400'));assert.ok((await page.locator('main').innerText()).includes('240 mm'));await page.goto(url+'/solutions/material-handling/products/custom-side-mesh-trolley/',{waitUntil:'load'});assert.ok((await page.locator('main').innerText()).includes('5000 kg'));console.log('Browser: source-specific castor data and unresolved capacity conflict verified.');
 await browser.close();
 browser=await playwright.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:true});
 const mobile=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
 await mobile.goto(url,{waitUntil:'load'});await mobile.evaluate(()=>localStorage.setItem('ahuja-cookie-consent-v1','essential'));await mobile.reload({waitUntil:'load'});await mobile.locator('.nav-toggle').click();await mobile.locator('.solutions-toggle').click();await mobile.locator('#solutions-menu').waitFor({state:'visible',timeout:3000});assert.equal(await mobile.locator('#cursor-glow').evaluate(e=>getComputedStyle(e).display),'none');console.log('Browser: mobile menu works and reduced-motion cursor effect is disabled.');
 const mobileCards=await mobile.locator('.business-verticals .vertical-card').evaluateAll(cards=>cards.map(c=>{const r=c.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height}}));assert.equal(mobileCards.length,7);assert.equal(mobileCards.filter(r=>Math.abs(r.y-mobileCards[0].y)<1).length,2);assert.ok(mobileCards.every(r=>r.x>=0&&r.x+r.w<=390.5));assert.ok(mobileCards.every(r=>Math.abs(r.h-mobileCards[0].h)<1));console.log('Browser: mobile vertical cards fit screen with equal dimensions.');

 // Reuse the active page: serverless Chromium runs in single-process mode and closing its final context may terminate the browser.
 const pwa=mobile;
 await pwa.goto(url,{waitUntil:'load'});
 assert.equal(await pwa.locator('link[rel=manifest]').getAttribute('href'),'/manifest.webmanifest');
 const manifest=await (await pwa.request.get(url+'/manifest.webmanifest')).json();
 assert.equal(manifest.display,'standalone');assert.equal(manifest.start_url,'/');assert.equal(manifest.scope,'/');
 assert.ok(manifest.icons.some(i=>i.sizes==='192x192'&&i.purpose==='any'));
 assert.ok(manifest.icons.some(i=>i.sizes==='512x512'&&i.purpose==='any'));
 for(const icon of manifest.icons){assert.equal((await pwa.request.get(url+icon.src)).ok(),true);}
 await pwa.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:20000});

 // CDP page-level offline emulation does not reliably affect the worker's own fetches.
 // Cut network access at the HTTP test origin instead, covering both page and service worker.
 await pwa.goto(url+'/company/',{waitUntil:'load'});
 const companyHeading=await pwa.locator('h1').innerText();
 await pwa.waitForFunction(async()=>{for(const name of await caches.keys()){if(name.startsWith('ahuja-pwa-')&&name.endsWith('-pages')&&await (await caches.open(name)).match(location.origin+'/company/'))return true;}return false;},null,{timeout:15000});
 const contactUrl=url+'/contact/?type=project';
 await pwa.goto(contactUrl,{waitUntil:'load'});
 assert.equal(await pwa.locator('h1').innerText(),'Contact Ahuja Group');
 assert.equal(await pwa.evaluate(async()=>{for(const name of await caches.keys()){if(name.startsWith('ahuja-pwa-')&&name.endsWith('-pages')){const keys=await (await caches.open(name)).keys();if(keys.some(k=>new URL(k.url).pathname.startsWith('/contact/')))return true;}}return false;}),false,'Contact pages must not be cached');
 await pwa.goto(url+'/company/',{waitUntil:'load'});
 interruptedRequests=[];
 simulateOffline=true;
 try{
   await pwa.reload({waitUntil:'domcontentloaded'});assert.equal(await pwa.locator('h1').innerText(),companyHeading);
   await pwa.goto(contactUrl,{waitUntil:'domcontentloaded'});assert.equal(await pwa.locator('h1').innerText(),'You are offline');
   assert.ok(interruptedRequests.includes('/company/'),'Company request must actually fail at the test origin');
   assert.ok(interruptedRequests.includes('/contact/'),'Contact request must actually fail at the test origin');
 }finally{simulateOffline=false;}
 await pwa.goto(contactUrl,{waitUntil:'load'});
 assert.equal(await pwa.locator('h1').innerText(),'Contact Ahuja Group');
 await pwa.close();
 console.log('Browser: PWA manifest, icons, service worker, visited-page offline cache and uncached enquiry fallback verified.');

}finally{await browser?.close();await new Promise(r=>server.close(r));}
