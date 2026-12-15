import { mkdir, writeFile } from 'node:fs/promises';
import sharp from 'sharp';
const root='dist/assets/field-7d42a9/company-logos';
const companies=[
 ['indtools',['https://indtools.co.in/'],['https://indtools.co.in/cdn/shop/files/Indtools_Sales_Services_1203x630.jpg?v=1691644145']],
 ['jindal-saw',['https://jindalsaw.com/'],['https://images.seeklogo.com/logo-png/36/1/jindal-saw-ltd-logo-png_seeklogo-366281.png']],
 ['mec',['https://mectechnology.co.in/','https://www.mecbandsaw.com/','https://www.mecbandsawmachine.com/'],[]],
 ['masu',['https://www.masuindia.com/','https://www.masubricklining.com/'],[]],
 ['gulmohar',['https://www.gulmohargroup.com/','https://www.gulmohargroup.co.in/'],[]],
 ['vaishnavi',['https://www.vaishnavishydraulics.com/'],[]],
 ['mpidc',['https://invest.mp.gov.in/previous-portal/mpidc/','https://sws.invest.mp.gov.in/InvestMP'],[]]
];
const attr=(tag,key)=>tag.match(new RegExp('(?:^|\\s)'+key+'\\s*=\\s*["\\\']([^"\\\']*)["\\\']','i'))?.[1]?.replace(/&amp;/g,'&');
async function get(url){const r=await fetch(url,{signal:AbortSignal.timeout(6500),headers:{'User-Agent':'Mozilla/5.0 (compatible; WebsiteLogoAsset/1.0)'}});if(!r.ok)throw Error('HTTP '+r.status);return r}
function absolute(src,base){try{const u=new URL(src,base);return u.protocol==='https:'?u.href:null}catch{return null}}
async function fromPage(url){const r=await get(url),html=(await r.text()).slice(0,1500000),list=[];
 for(const m of html.matchAll(/<img\b[^>]*>/gi)){const tag=m[0],src=attr(tag,'data-src')||attr(tag,'src');if(!src)continue;const descriptor=[src,attr(tag,'alt'),attr(tag,'class'),attr(tag,'id')].filter(Boolean).join(' ');if(!/logo|brand-mark|site-brand/i.test(descriptor)||/client|customer|partner|payment|social|footer|loader|preload/i.test(descriptor))continue;const u=absolute(src,r.url);if(u)list.push(u)}
 return [...new Set(list)].slice(0,5)
}
async function saveLogo(url,id){const r=await get(url),type=r.headers.get('content-type')||'';if(!type.startsWith('image/'))throw Error('Not an image');const b=Buffer.from(await r.arrayBuffer());if(b.length>4000000)throw Error('Too large');const image=sharp(b,{limitInputPixels:20000000});const m=await image.metadata();if((m.width||0)<20||(m.height||0)<16)throw Error('Small image');await image.trim({threshold:10}).resize(420,180,{fit:'inside',withoutEnlargement:true}).webp({quality:92}).toFile(root+'/'+id+'.webp');return true}
export async function installFieldCompanyLogos(){await mkdir(root,{recursive:true});const results=await Promise.all(companies.map(async([id,pages,direct])=>{for(const url of direct){try{await saveLogo(url,id);return [id,url]}catch{}}
 for(const page of pages){try{for(const candidate of await fromPage(page)){try{await saveLogo(candidate,id);return [id,candidate]}catch{}}}catch{}}
 return [id,null]}));await writeFile(root+'/sources.json',JSON.stringify(Object.fromEntries(results),null,2));console.log('Visit planner company logos: '+results.filter(x=>x[1]).length+'/'+results.length);for(const [id,url] of results)console.log('Visit logo '+id+': '+(url||'not found'))}
