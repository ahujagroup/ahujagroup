import sharp from 'sharp';
import {mkdir,readFile} from 'node:fs/promises';
import {load} from 'cheerio';
import {festoFamilies,festoDocs,festoVideos,festoSource,festoCertificate,festoCertificateImage} from './festo-content.mjs';
const allowed=new Set(['ahujagroup.in','www.ahujagroup.in','i.ytimg.com','img.youtube.com','www.youtube.com']);
const safe=u=>u.protocol==='https:'&&allowed.has(u.hostname);
const urlOf=(raw,base=festoSource)=>{try{const u=new URL(raw,base);return safe(u)?u.href:''}catch{return ''}};
async function get(raw,opts={}){const u=new URL(raw);if(!safe(u))throw Error('Unapproved host');const r=await fetch(u,{signal:AbortSignal.timeout(8500),redirect:'follow',...opts,headers:{'User-Agent':'Mozilla/5.0',...(opts.headers||{})}});if(!r.ok||!safe(new URL(r.url)))throw Error('HTTP '+r.status);return r;}
function imgURL($el){const raw=$el.attr('data-src')||$el.attr('data-lazy-src')||$el.attr('src')||'';const u=urlOf(raw);return /\.(?:jpg|jpeg|png|webp|avif)(?:\?|$)/i.test(u)?u:'';}
async function save(url,name){const path='festo/'+name+'.webp';try{const m=await sharp(await readFile('dist/assets/'+path)).metadata();if(m.width&&m.height)return path}catch{}if(!url)return '';try{const r=await get(url);if(Number(r.headers.get('content-length')||0)>12_000_000)return '';const bytes=Buffer.from(await r.arrayBuffer());if(!bytes.length||bytes.length>12_000_000)return '';const im=sharp(bytes,{limitInputPixels:30_000_000});const m=await im.metadata();if(m.width<100||m.height<70)return '';await im.resize({width:1100,height:950,fit:'inside',withoutEnlargement:true}).webp({quality:86}).toFile('dist/assets/'+path);return path}catch{return '';}}
async function check(url,type){try{const r=await get(url,{method:'HEAD'});const ct=r.headers.get('content-type')||'';if(type==='PDF'&&/pdf|octet-stream/i.test(ct)||type==='PPTX'&&/presentation|octet-stream|zip/i.test(ct))return true}catch{}try{const r=await get(url,{headers:{Range:'bytes=0-7'}});const ct=r.headers.get('content-type')||'';const ok=type==='PDF'?/pdf|octet-stream/i.test(ct):/presentation|octet-stream|zip/i.test(ct);await r.body?.cancel();return ok}catch{return false}}
export async function importFestoArtwork(){await mkdir('dist/assets/festo',{recursive:true});const images=new Map(),docs=new Map(),videos=new Map();let $=load('');
 try{$=load(await(await get(festoSource)).text());}catch(e){console.warn('FESTO original page fetch:',e.message)}
 const tasks=festoFamilies.map(p=>async()=>{let src='';const target='/'+p.id+'/';
 $('a[href]').each((_,a)=>{if(src)return;const href=$(a).attr('href')||'';if(!href.includes('/festo'+target))return;src=imgURL($(a).find('img').first());if(!src){const par=$(a).closest('.elementor-widget-container,article,.product-item,.product-card');src=imgURL(par.find('img').first());}});
 if(!src){const norm=s=>String(s).toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();$('img').each((_,i)=>{if(src)return;const alt=norm($(i).attr('alt')||'');if(alt&&alt.includes(norm(p.title)))src=imgURL($(i));});}
 if(!src){try{const child=load(await(await get(festoSource+p.id+'/')).text());child('main img, article img, .elementor-widget-image img').each((_,i)=>{if(src)return;const alt=(child(i).attr('alt')||'').toLowerCase();if(alt.includes(p.title.toLowerCase()))src=imgURL(child(i));});}catch{}}
 const img=await save(src,p.id);if(img)images.set(p.id,img);});
 tasks.push(async()=>{const img=await save(festoCertificateImage,'dealer-certificate');if(img)images.set('certificate',img);docs.set(0,await check(festoCertificate,'PDF'));});
 for(const d of festoDocs)tasks.push(async()=>{docs.set(d.id,await check(d.url,d.type));let src='';$('a[href]').each((_,a)=>{if(src)return;const href=urlOf($(a).attr('href')||'');if(href!==d.url)return;src=imgURL($(a).closest('tr').find('img').first());});if(src){const im=await save(src,'catalogue-'+d.id);if(im)images.set('doc-'+d.id,im);}});
 for(const id of festoVideos)tasks.push(async()=>{const img=await save('https://i.ytimg.com/vi/'+id+'/hqdefault.jpg','video-'+id);let title='';try{const r=await get('https://www.youtube.com/oembed?url='+encodeURIComponent('https://www.youtube.com/watch?v='+id)+'&format=json');const o=await r.json();title=typeof o.title==='string'?o.title.slice(0,180):'';}catch{}videos.set(id,{img,title});});
 for(let i=0;i<tasks.length;i+=12)await Promise.all(tasks.slice(i,i+12).map(t=>t()));
 console.log('FESTO artwork: '+festoFamilies.filter(p=>images.has(p.id)).length+'/15 family images; certificate '+images.has('certificate')+'; '+festoDocs.filter(d=>docs.get(d.id)).length+'/31 catalogue links verified; '+festoVideos.filter(id=>videos.get(id)?.img).length+'/27 video thumbnails.');return {images,docs,videos};
}
