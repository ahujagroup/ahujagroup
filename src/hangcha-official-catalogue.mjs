import sharp from 'sharp';
import { createHash } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';

const origin='https://www.hcforklift.com';
const host=new Set(['www.hcforklift.com','hcforklift.com','cdn.hcforklift.com']);
const allowed=u=>u.protocol==='https:'&&host.has(u.hostname);
export const hcOfficialCategories=[
 ['lithium-e-trucks','Lithium E-Trucks','Lithium-ion counterbalance forklifts and lithium-powered handling equipment.'],
 ['e-trucks','E-Trucks','Electric counterbalance forklifts and other electric trucks.'],
 ['ic-trucks','IC - Trucks','Internal-combustion forklifts for applications requiring engine-driven equipment.'],
 ['pallet-trucks','Pallet Trucks','Horizontal pallet movement, pedestrian and ride-on configurations.'],
 ['pallet-stackers','Pallet Stackers','Pallet stacking equipment for suitable storage and handling tasks.'],
 ['reach-trucks','Reach Trucks','Reach equipment for rack storage and retrieval.'],
 ['order-pickers','Order Pickers','Equipment intended for order collection and warehouse picking.'],
 ['tow-tractors','Tow Tractors','Towing and platform transport equipment for suitable site routes.'],
 ['very-narrow-aisle-trucks','Very Narrow Aisle Trucks','Turret and stock-picking equipment for constrained aisle layouts.'],
 ['rough-terrain-trucks','Rough Terrain Trucks','Rough-terrain forklifts and telehandler equipment for approved site conditions.'],
 ['aerial-platforms','Aerial Platforms','Scissor lifts, boom lifts and vertical mast access equipment.'],
 ['port-machinery','Port Machinery','Heavy forklifts, container handlers and reachstackers.'],
 ['explosion-proof-forklift','Explosion Proof Forklift','Specialist forklift equipment; verify the exact hazardous-area classification and certification.'],
 ['agvs','AGVs','Automated guided vehicles and warehouse system integration enquiries.'],
 ['amrs','AMRs','Autonomous mobile robot and associated equipment enquiries.']
];
const decode=s=>String(s||'').replace(/&(?:amp|lt|gt|quot|apos|nbsp|ndash|mdash|times|plusmn|#\d+|#x[\da-f]+);/gi,x=>{
 const n=x.slice(1,-1);if(n[0]==='#'){const v=n[1].toLowerCase()==='x'?parseInt(n.slice(2),16):Number(n.slice(1));return v>0&&v<=0x10ffff?String.fromCodePoint(v):''}
 return ({amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' ',ndash:'–',mdash:'—',times:'×',plusmn:'±'})[n.toLowerCase()]||x;
});
const clean=s=>decode(String(s||'').replace(/<script\b[\s\S]*?<\/script>/gi,' ').replace(/<style\b[\s\S]*?<\/style>/gi,' ').replace(/<[^>]*>/g,' ')).replace(/\s+/g,' ').trim();
const slug=s=>clean(s).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const stable=s=>createHash('sha256').update(s).digest('hex').slice(0,10);
function toUrl(raw,base=origin){try{const u=new URL(decode(raw),base);return allowed(u)?u.href:''}catch{return ''}}
function links(html,base=origin){return [...html.matchAll(/\bhref\s*=\s*["']([^"']+)["']/gi)].map(m=>toUrl(m[1],base)).filter(Boolean)}
function assetUrls(html,base=origin){return [...html.matchAll(/\b(?:src|data-src|data-original|href)\s*=\s*["']([^"']+)["']/gi)].map(m=>toUrl(m[1],base)).filter(Boolean)}
const isProduct=u=>{try{return /^\/product\/detail\//i.test(new URL(u).pathname)}catch{return false}};
const isPicture=u=>{try{return /\/(?:upload|uploads)\/.*\.(?:jpe?g|png|webp)$/i.test(new URL(u).pathname)}catch{return false}};
const categoryOf=t=>{const k=slug(t);if(k==='products')return 'amrs';return hcOfficialCategories.find(x=>slug(x[1])===k)?.[0]||''};
function valueBefore(t,label){const i=t.search(label);if(i<0)return '';return t.slice(0,i).match(/(?:\d[\d,.]*(?:\s*(?:~|–|—|-|to)\s*\d[\d,.]*)?\s*(?:kg|mm|m|t)|\/|N\/A)\s*$/i)?.[0].trim()||''}
function parseCards(html,base,forceCategory=''){
 const headings=[...html.matchAll(/<h([56])\b[^>]*>([\s\S]*?)<\/h\1\s*>/gi)];
 let group=forceCategory;const rows=[];
 for(let i=0;i<headings.length;i++){
  const h=headings[i], title=clean(h[2]);
  if(h[1]==='6'){const g=categoryOf(title);if(g)group=forceCategory||g;continue}
  const end=headings[i+1]?.index??html.length;
  const block=html.slice(h.index,end), t=clean(block);
  if(!/Load\s+Capac?ity|Load\s+Capcity/i.test(t)||!/Lift\s+Height/i.test(t))continue;
  if(!group)throw Error('Unclassified HANGCHA listing: '+title);
  const capacity=valueBefore(t,/Load\s+Capac?ity|Load\s+Capcity/i);
  const lift=valueBefore(t,/Lift\s+Height/i);
  const source=[...block.matchAll(/<a\b[^>]*href\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)].filter(m=>/learn\s*more/i.test(clean(m[2]))).map(m=>toUrl(m[1],base)).find(isProduct)||links(h[2],base).find(isProduct)||'';
  // Image is used only if it is in the same product detail link, not a neighbouring card.
  const exactImage=[...block.matchAll(/<a\b[^>]*href\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)].filter(m=>toUrl(m[1],base)===source&&source).flatMap(m=>assetUrls(m[2],base)).find(isPicture)||'';
  rows.push({title,capacity,lift,category:group,source,cardImage:exactImage});
 }
 return rows;
}
export {parseCards};
async function get(raw,limit=9_000_000){const u=new URL(raw);if(!allowed(u))throw Error('Unapproved manufacturer URL');const r=await fetch(u,{signal:AbortSignal.timeout(6500),redirect:'follow',headers:{'User-Agent':'Mozilla/5.0 (compatible; AhujaGroup-Catalogue/1.0)'}});if(!r.ok||!allowed(new URL(r.url)))throw Error('HTTP '+r.status);const b=Buffer.from(await r.arrayBuffer());if(!b.length||b.length>limit)throw Error('Invalid response size');return b}
async function pool(items,n,fn){let cursor=0;await Promise.all(Array.from({length:n},async()=>{while(cursor<items.length){const i=cursor++;await fn(items[i],i)}}))}
function detailFacts(html,source){
 const text=clean(html);const before=text.match(/(Li[\s-]*Ion|Lithium(?:[\s-]*ion)?|Lead[\s-]*Acid(?: Battery)?|Diesel\s*(?:\/|and|,)?\s*LPG|Diesel|LPG|Gasoline|Manual\/Semi|Fuel Cell)\s*Drive Types/i)?.[1]||'';
 const pdf=[...new Set(assetUrls(html,source).filter(u=>/\.pdf(?:$|\?)/i.test(u)))];
 const gallery=html.search(/>\s*GALLERY\s*</i);
 const photos=gallery>=0?assetUrls(html.slice(gallery,gallery+35000),source).filter(isPicture):[];
 return {drive:before,pdfs:pdf,images:[...new Set(photos)]};
}
async function localPicture(p,candidates){
 for(const u of [...new Set(candidates.filter(Boolean))].slice(0,2)){
  try{const b=await get(u,8_000_000);const pipe=sharp(b,{limitInputPixels:30_000_000});const meta=await pipe.metadata();if((meta.width||0)<300||(meta.height||0)<180)continue;const name='hangcha/global/'+p.id+'.webp';await pipe.resize({width:850,height:650,fit:'inside',withoutEnlargement:true}).webp({quality:82}).toFile('dist/assets/'+name);return {localImage:name,imageSource:u}}catch{}
 }
 return {};
}
export async function importOfficialCatalogue(){
 const raw=(await get(origin+'/product')).toString('utf8');
 const rows=parseCards(raw,origin+'/product');
 // All cards including those with no Learn More link remain in the category list.
 if(rows.length<180)throw Error('Official catalogue incomplete: '+rows.length+' cards (expected at least 180 based on the manufacturer directory review)');
 const amrRaw=(await get(origin+'/product/list/AMRs')).toString('utf8');
 const amr=parseCards(amrRaw,origin+'/product/list/AMRs','amrs');
 if(!amr.length)throw Error('AMR source category has no extracted product cards');
 rows.push(...amr);
 const agvRaw=(await get(origin+'/product/agvs/2')).toString('utf8');
 const agvText=clean(agvRaw);
 if(!/PRODUCTS LINE|automation/i.test(agvText))throw Error('AGV source is not the manufacturer automation page');
 const by=new Map();
 for(const row of rows){
  if(!row.title)throw Error('Unnamed official product card');
  // A product can occur in multiple manufacturer sections; retain every membership but publish one page per exact product.
  const key=row.source?new URL(row.source).pathname.toLowerCase().replace(/\/$/,''):slug(row.title)+'|'+row.capacity+'|'+row.lift;
  let p=by.get(key);
  if(!p){p={id:(slug(row.title).slice(0,100)||'product')+'-'+stable(key),title:row.title,capacity:row.capacity,lift:row.lift,source:row.source,categories:[],listings:[],cardImage:row.cardImage};by.set(key,p)}
  if(!p.categories.includes(row.category))p.categories.push(row.category);
  if(!p.listings.some(r=>r.category===row.category&&r.title===row.title&&r.capacity===row.capacity&&r.lift===row.lift))p.listings.push({category:row.category,title:row.title,capacity:row.capacity,lift:row.lift});
 }
 const products=[...by.values()];
 // Compare the distinct source detail links against the parsed model records. Never silently skip a linked manufacturer product.
 const expectedDetailPaths=new Set([...links(raw,origin+'/product'),...links(amrRaw,origin+'/product/list/AMRs')].filter(isProduct).map(u=>new URL(u).pathname.toLowerCase().replace(/\/$/,'')));
 const actualDetailPaths=new Set(products.filter(p=>p.source).map(p=>new URL(p.source).pathname.toLowerCase().replace(/\/$/,'')));
 const unmatchedDetailLinks=[...expectedDetailPaths].filter(p=>!actualDetailPaths.has(p));
 if(unmatchedDetailLinks.length)throw Error('Manufacturer product detail links missing from catalogue: '+unmatchedDetailLinks.join('; '));
 const counts=Object.fromEntries(hcOfficialCategories.map(([id])=>[id,rows.filter(p=>p.category===id).length]));
 for(const [id] of hcOfficialCategories)if(id!=='agvs'&&!counts[id])throw Error('Missing official category: '+id);
 await mkdir('dist/assets/hangcha/global',{recursive:true});
 await pool(products,12,async p=>{
  let facts={drive:'',pdfs:[],images:[]};
  if(p.source){try{facts=detailFacts((await get(p.source)).toString('utf8'),p.source);p.detailChecked=true}catch{p.detailChecked=false}}
  p.drive=facts.drive;p.brochures=facts.pdfs;p.detailChecked=Boolean(p.detailChecked);
  Object.assign(p,await localPicture(p,[p.cardImage,...facts.images]));
 });
 const agvPictures=[...new Set(assetUrls(agvRaw.slice(Math.max(0,agvRaw.search(/PRODUCTS LINE/i)),agvRaw.search(/PRODUCTS LINE/i)+60000),origin+'/product/agvs/2').filter(isPicture))];
 // The AGV product-line illustrations are not labelled in the source HTML. Do not invent model identities from images.
 const coverage={source:origin+'/product',amrSource:origin+'/product/list/AMRs',agvSource:origin+'/product/agvs/2',sourceCards:rows.length,uniqueProducts:products.length,sourceDetailLinks:expectedDetailPaths.size,matchedDetailLinks:actualDetailPaths.size,unmatchedDetailLinks,counts,detailPagesChecked:products.filter(p=>p.detailChecked).length,images:products.filter(p=>p.localImage).length,brochureLinks:products.filter(p=>p.brochures?.length).length,agvIllustrationCandidates:agvPictures.length,unlinkedCards:products.filter(p=>!p.source).map(p=>p.title),missingSpecs:products.filter(p=>!p.capacity||!p.lift).map(p=>p.title)};
 await writeFile('dist/hangcha-catalogue-coverage.json',JSON.stringify(coverage,null,2));
 console.log('Official HANGCHA coverage:',JSON.stringify(coverage));
 return {products,coverage};
}
