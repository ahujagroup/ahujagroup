import {createHash,timingSafeEqual,randomUUID} from 'node:crypto';
const expected=Buffer.from('fa840bf32713f74ebb595f7ebbcce9a82c00d562acfe1e9117a584c21ae74e35','hex');
const pathname='visit-planner/indore-2026-12-16.json';
export const etagOk=v=>typeof v==='string'&&v.length>0&&v.length<150&&/^(?:[\x21\x23-\x7e]+|(?:W\/)?"[\x21\x23-\x7e]+")$/.test(v);
export const storageTag=v=>etagOk(v)?v.replace(/^W\//,''):null;
function authorized(req){const v=String(req.headers['x-field-route-token']||'');return /^[a-f0-9]{64}$/.test(v)&&timingSafeEqual(createHash('sha256').update(v).digest(),expected)}
export function makeHandler(storagePath=pathname,checkAuth=authorized){return async function handler(req,res){
res.setHeader('Cache-Control','private, no-store');res.setHeader('Vercel-CDN-Cache-Control','no-store');
if(!['GET','PUT','POST'].includes(req.method)){res.setHeader('Allow','GET, PUT, POST');return res.status(405).json({message:'Method not allowed'})}
if(!checkAuth(req))return res.status(403).json({message:'Use the authorized private visit link.'});
const token=process.env.BLOB_READ_WRITE_TOKEN;
const store=token?.match(/^vercel_blob_rw_([a-z0-9]+)_/i)?.[1];
if(!store)return res.status(503).json({message:'Cloud storage is not connected.'});
const headers={authorization:'Bearer '+token};let stage='read',upstream=0;
try{
if(req.method==='GET'){
const tag=storageTag(req.headers['if-none-match']);if(tag)headers['If-None-Match']=tag;headers['Accept-Encoding']='identity';
const r=await fetch('https://'+store.toLowerCase()+'.private.blob.vercel-storage.com/'+storagePath+'?cache=0',{headers,signal:AbortSignal.timeout(12000),redirect:'error'});
upstream=r.status;if(r.status===404)return res.status(404).json({message:'No shared plan yet.'});if(r.status===304)return res.status(304).end();
if(!r.ok)throw Error('Read failed');
const etag=storageTag(r.headers.get('etag'));if(!etag)throw Error('Missing version');
const value=await r.json();if(!value||typeof value.iv!=='string'||typeof value.data!=='string')throw Error('Invalid stored plan');return res.status(200).json({etag,value});
}
stage='write';let body=req.body;try{if(typeof body==='string')body=JSON.parse(body)}catch{return res.status(400).json({message:'Invalid request.'})}
const value=body?.value,rawTag=body?.etag,etag=rawTag===null?null:storageTag(rawTag);
if(!value||typeof value.iv!=='string'||!/^[A-Za-z0-9_-]{16}$/.test(value.iv)||typeof value.data!=='string'||value.data.length>900000||!/^[A-Za-z0-9_-]+$/.test(value.data)||!(rawTag===null||etag!==null))return res.status(400).json({message:'Invalid plan or version.'});
Object.assign(headers,{'x-api-version':'12','x-vercel-blob-store-id':store,'x-api-blob-request-id':store+':'+randomUUID(),'x-api-blob-request-attempt':'0','Content-Type':'application/json','x-vercel-blob-access':'private','x-add-random-suffix':'0','x-allow-overwrite':etag?'1':'0','x-content-type':'application/json','x-cache-control-max-age':'60'});
if(etag)headers['x-if-match']=etag;
const r=await fetch('https://vercel.com/api/blob?pathname='+encodeURIComponent(storagePath),{method:'PUT',headers,body:JSON.stringify({iv:value.iv,data:value.data}),signal:AbortSignal.timeout(15000),redirect:'error'});
upstream=r.status;if(!r.ok){const err=await r.json().catch(()=>({}));if(r.status===409||r.status===412||err.error?.code==='precondition_failed'||(!etag&&/exist|overwrite/i.test(err.error?.message||'')))return res.status(409).json({message:'Another device saved a newer plan.'});console.warn('Visit cloud write rejected; upstream='+r.status+'; code='+String(err.error?.code||'unknown').replace(/[^a-zA-Z0-9_-]/g,'').slice(0,60));throw Error('Write failed')}
const result=await r.json();const savedTag=storageTag(result.etag);if(!savedTag)throw Error('Missing saved version');
return res.status(200).json({etag:savedTag});
}catch(e){console.warn('Visit cloud '+stage+' failed; upstream='+upstream+'; kind='+(e?.name||'Error'));return res.status(502).json({message:'Cloud '+stage+' unavailable. Changes are not confirmed saved.',code:'CLOUD_'+stage.toUpperCase(),upstream:upstream||undefined})}
}}
// Short-lived QA credential: synthetic record only; never authorizes the real visit.
const qaHash=Buffer.from('3c4c233578bdd729b6c141cedfcbb921783a2dd2e9f7bfe78d708221d7783b01','hex');
const qaPath='visit-planner/qa/818d28da-b286-48da-95c5-387cf8b53bf5.json';
const qaAuthorized=req=>{const v=String(req.headers['x-field-route-token']||'');return Date.now()<1797351123695&&/^[a-f0-9]{64}$/.test(v)&&timingSafeEqual(createHash('sha256').update(v).digest(),qaHash)};
const primaryHandler=makeHandler(),qaHandler=makeHandler(qaPath,qaAuthorized);
export default async function handler(req,res){
 if(!qaAuthorized(req))return primaryHandler(req,res);
 if(req.method!=='DELETE')return qaHandler(req,res);
 res.setHeader('Cache-Control','no-store');
 const token=process.env.BLOB_READ_WRITE_TOKEN,store=token?.match(/^vercel_blob_rw_([a-z0-9]+)_/i)?.[1];if(!store)return res.status(503).json({message:'Storage unavailable'});
 try{const r=await fetch('https://vercel.com/api/blob/delete',{method:'POST',headers:{authorization:'Bearer '+token,'Content-Type':'application/json','x-api-version':'12','x-vercel-blob-store-id':store,'x-api-blob-request-id':store+':'+randomUUID(),'x-api-blob-request-attempt':'0'},body:JSON.stringify({urls:[qaPath]}),signal:AbortSignal.timeout(12000)});return res.status(r.ok?200:502).json({removed:r.ok})}catch{return res.status(502).json({removed:false})}
}
