import {createHash,timingSafeEqual,randomUUID} from 'node:crypto';
const expected=Buffer.from('fa840bf32713f74ebb595f7ebbcce9a82c00d562acfe1e9117a584c21ae74e35','hex');
const pathname='visit-planner/indore-2026-12-16.json';
const etagOk=v=>typeof v==='string'&&v.length<150&&/^"[^"\r\n]+"$/.test(v);
function authorized(req){const v=String(req.headers['x-field-route-token']||'');return /^[a-f0-9]{64}$/.test(v)&&timingSafeEqual(createHash('sha256').update(v).digest(),expected)}
export default async function handler(req,res){
res.setHeader('Cache-Control','private, no-store');res.setHeader('Vercel-CDN-Cache-Control','no-store');
if(!['GET','PUT'].includes(req.method)){res.setHeader('Allow','GET, PUT');return res.status(405).json({message:'Method not allowed'})}
if(!authorized(req))return res.status(403).json({message:'Use the authorized private visit link.'});
const token=process.env.BLOB_READ_WRITE_TOKEN;
const store=token?.match(/^vercel_blob_rw_([a-z0-9]+)_/i)?.[1];
if(!store)return res.status(503).json({message:'Cloud storage is not connected.'});
const headers={authorization:'Bearer '+token};
try{
if(req.method==='GET'){
const tag=req.headers['if-none-match'];if(etagOk(tag))headers['If-None-Match']=tag;
const r=await fetch('https://'+store.toLowerCase()+'.private.blob.vercel-storage.com/'+pathname+'?cache=0',{headers,signal:AbortSignal.timeout(12000),redirect:'error'});
if(r.status===404)return res.status(404).json({message:'No shared plan yet.'});if(r.status===304)return res.status(304).end();
if(!r.ok)throw Error('Read failed');
const etag=r.headers.get('etag');if(!etagOk(etag))throw Error('Missing version');
const value=await r.json();return res.status(200).json({etag,value});
}
let body=req.body;try{if(typeof body==='string')body=JSON.parse(body)}catch{return res.status(400).json({message:'Invalid request.'})}
const value=body?.value,etag=body?.etag;
if(!value||typeof value.iv!=='string'||!/^[A-Za-z0-9_-]{16}$/.test(value.iv)||typeof value.data!=='string'||value.data.length>900000||!/^[A-Za-z0-9_-]+$/.test(value.data)||!(etag===null||etagOk(etag)))return res.status(400).json({message:'Invalid plan or version.'});
Object.assign(headers,{'x-api-version':'12','x-vercel-blob-store-id':store,'x-api-blob-request-id':store+':'+randomUUID(),'x-api-blob-request-attempt':'0','Content-Type':'application/json','x-vercel-blob-access':'private','x-add-random-suffix':'0','x-allow-overwrite':etag?'1':'0','x-content-type':'application/json','x-cache-control-max-age':'60'});
if(etag)headers['x-if-match']=etag;
const r=await fetch('https://vercel.com/api/blob?pathname='+encodeURIComponent(pathname),{method:'PUT',headers,body:JSON.stringify({iv:value.iv,data:value.data}),signal:AbortSignal.timeout(15000),redirect:'error'});
if(!r.ok){const err=await r.json().catch(()=>({}));if(r.status===409||r.status===412||err.error?.code==='precondition_failed'||(!etag&&/exist|overwrite/i.test(err.error?.message||'')))return res.status(409).json({message:'Another device saved a newer plan.'});throw Error('Write failed')}
const result=await r.json();if(!etagOk(result.etag))throw Error('Missing saved version');
return res.status(200).json({etag:result.etag});
}catch{return res.status(502).json({message:'Cloud sync unavailable. Changes are not confirmed saved.'})}
}
