import {mkdir,writeFile} from 'node:fs/promises';
// Import only customer artwork explicitly identified on the original Ahuja page.
const source='https://ahujagroup.in/our-customers/';
const normalize=s=>s.toLowerCase().replace(/&amp;/g,'and').replace(/&/g,'and').replace(/ahuja group customer/g,'').replace(/[^a-z0-9]/g,'');
const aliases={'hero motocorp':['Hero'],'dainik bhaskar':['Denik Bhaskar'],'rajasthan patrika':['Rajsthan Patrika'],'rswm limited':['RSWN Limites','RSWM Limited'],'artasia furniture textile rugs':['Artasia Furniture Texttile Rugs']};
const attr=(tag,key)=>{const m=tag.match(new RegExp('(?:^|\\s)'+key+'\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\'|([^\\s>]+))','i'));return m?(m[1]??m[2]??m[3]??''):''};
const get=async url=>fetch(url,{signal:AbortSignal.timeout(6500),headers:{'User-Agent':'Mozilla/5.0 AhujaGroup website content migration','Accept':'*/*'},redirect:'follow'});
function originalImage(tag){
 const set=attr(tag,'data-srcset')||attr(tag,'srcset');
 const variants=set.split(',').map(x=>x.trim().split(/\s+/)).filter(x=>x[0]);
 const ranked=variants.sort((a,b)=>(parseInt(b[1])||0)-(parseInt(a[1])||0));
 const urls=[ranked[0]?.[0],attr(tag,'data-lazy-src'),attr(tag,'data-src'),attr(tag,'src')];
 for(const raw of urls){if(!raw)continue;try{const url=new URL(raw.replace(/&amp;/g,'&'),source);if(url.protocol==='https:'&&['ahujagroup.in','www.ahujagroup.in'].includes(url.hostname)&&url.pathname.startsWith('/wp-content/uploads/')&&/\.(png|jpe?g|webp|avif)$/i.test(url.pathname))return url.href}catch{}}
 return '';
}
export async function importCustomerLogos(groups){
 const out=new Map();let html='';
 try{const response=await get(source);if(!response.ok)throw Error('HTTP '+response.status);html=await response.text();}catch(e){console.warn('Customer artwork import unavailable:',e.message);return out}
 const candidates=[];
 for(const tag of html.match(/<img\b[^>]*>/gi)||[]){const alt=attr(tag,'alt');const url=originalImage(tag);if(!url)continue;if(/ahuja group customer/i.test(alt))candidates.push({name:normalize(alt),url});else if(normalize(alt)==='mangal')candidates.push({name:'mangal',url});}
 const names=[...new Set(Object.values(groups).flat())];await mkdir('dist/assets/customer-original',{recursive:true});
 const pending=names.map(name=>({name,match:candidates.find(c=>[name,...(aliases[name.toLowerCase()]||[])].map(normalize).includes(c.name))})).filter(x=>x.match);
 // Only use an unambiguous Mangal match from the original customer page.
 if(!pending.some(x=>x.name==='Mangal')&&names.includes('Mangal')){
 const possible=[...new Set((html.match(/<img\b[^>]*>/gi)||[]).map(originalImage).filter(url=>url&&/(?:^|[\/_-])mangal(?:[_.-]|$)/i.test(new URL(url).pathname)))];
 if(possible.length===1)pending.push({name:'Mangal',match:{url:possible[0]}});
 }
 for(let i=0;i<pending.length;i+=8){await Promise.all(pending.slice(i,i+8).map(async({name,match})=>{try{const r=await get(match.url);if(!r.ok||!r.headers.get('content-type')?.startsWith('image/'))return;const buf=Buffer.from(await r.arrayBuffer());if(!buf.length||buf.length>3000000)return;const ext=new URL(match.url).pathname.split('.').pop().toLowerCase();const filename=normalize(name)+'.'+ext;await writeFile('dist/assets/customer-original/'+filename,buf);out.set(name,'/assets/customer-original/'+filename)}catch{}}))}
 // Retry missing artwork using the original homepage's customer logo carousel.
 if(names.some(n=>!out.has(n))){try{
 const response=await get('https://ahujagroup.in/');if(response.ok){const homepage=await response.text();
 const tags=homepage.match(/<img\b[^>]*>/gi)||[];
 for(const name of names.filter(n=>!out.has(n))){
 const keys=[name,...(aliases[name.toLowerCase()]||[])].map(normalize);
 const urls=[...new Set(tags.filter(tag=>keys.includes(normalize(attr(tag,'alt')))).map(originalImage).filter(Boolean))];
 for(const url of urls){try{const r=await get(url);if(!r.ok||!r.headers.get('content-type')?.startsWith('image/'))continue;const buf=Buffer.from(await r.arrayBuffer());if(!buf.length||buf.length>3000000)continue;const filename=normalize(name)+'.'+new URL(url).pathname.split('.').pop().toLowerCase();await writeFile('dist/assets/customer-original/'+filename,buf);out.set(name,'/assets/customer-original/'+filename);break}catch{}}
 }
 }}catch{}}
 console.log('Original customer logos downloaded:',out.size,'of',names.length);return out;
}
