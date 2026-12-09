import {mkdir} from 'node:fs/promises';
import sharp from 'sharp';
const domain='https://ahujagroup.in/';
const allowed=new Set(['ahujagroup.in','www.ahujagroup.in']);
const attr=(tag,key)=>{const m=tag.match(new RegExp('(?:^|\\s)'+key+'\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\'|([^\\s>]+))','i'));return m?(m[1]??m[2]??m[3]??''):''};
const get=async(url)=>{const u=new URL(url);if(u.protocol!=='https:'||!allowed.has(u.hostname))throw Error('origin');const r=await fetch(u,{signal:AbortSignal.timeout(8500),redirect:'follow',headers:{'User-Agent':'Mozilla/5.0 Ahuja Group site asset migration'}});if(!r.ok||!allowed.has(new URL(r.url).hostname))throw Error('response');return r};
function artwork(tag){const set=attr(tag,'data-srcset')||attr(tag,'srcset');const ranked=set.split(',').map(x=>x.trim().split(/\s+/)).filter(x=>x[0]).sort((a,b)=>(parseInt(b[1])||0)-(parseInt(a[1])||0));for(const raw of [ranked[0]?.[0],attr(tag,'data-lazy-src'),attr(tag,'data-src'),attr(tag,'src')]){try{if(!raw)continue;const u=new URL(raw.replace(/&amp;/g,'&'),domain);if(u.protocol==='https:'&&allowed.has(u.hostname)&&u.pathname.startsWith('/wp-content/uploads/')&&/\.(png|jpe?g|webp|avif)$/i.test(u.pathname))return u.href}catch{}}return ''}
const normalize=s=>s.toLowerCase().replace(/&amp;/g,'&').replace(/[_–—-]+/g,' ').replace(/\s+/g,' ');
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
export async function importCorporateArtwork(specs,kind,paths){
 const found=new Map(),candidates=[],used=new Set();
 await mkdir('dist/assets/corporate',{recursive:true});
 for(const path of paths){try{const html=await(await get(new URL(path,domain).href)).text();for(const tag of html.match(/<img\b[^>]*>/gi)||[]){const src=artwork(tag);if(src)candidates.push({src,alt:normalize(attr(tag,'alt')),key:normalize(decodeURIComponent(new URL(src).pathname.split('/').pop()))})}}catch{}}
 for(let i=0;i<specs.length;i+=5){const batch=specs.slice(i,i+5);await Promise.all(batch.map(async([name,pattern])=>{const re=new RegExp(pattern,'i');const match=candidates.find(c=>!used.has(c.src)&&re.test(c.alt))||candidates.find(c=>!used.has(c.src)&&re.test(c.key));if(!match)return;used.add(match.src);try{const r=await get(match.src);if(!r.headers.get('content-type')?.startsWith('image/'))return;const bytes=Buffer.from(await r.arrayBuffer());if(!bytes.length||bytes.length>8_000_000)return;const file='/assets/corporate/'+kind+'-'+slug(name)+'.webp';await sharp(bytes,{limitInputPixels:24_000_000}).resize({width:kind==='award'?1250:620,height:kind==='award'?1250:400,fit:'inside',withoutEnlargement:true}).webp({quality:88}).toFile('dist'+file);found.set(name,file)}catch{}}))}
 console.log('Corporate artwork:',kind,found.size,'of',specs.length);return found;
}
