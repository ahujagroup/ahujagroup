import {storageTag} from './api/field-sync.js';
const token=process.env.BLOB_READ_WRITE_TOKEN;
const store=token?.match(/^vercel_blob_rw_([a-z0-9]+)_/i)?.[1]?.toLowerCase();
if (!store) throw Error('Planner storage check: missing connection');
const path='visit-planner/indore-2026-12-16.json';
const response=await fetch('https://'+store+'.private.blob.vercel-storage.com/'+path+'?cache=0',{
  headers:{authorization:'Bearer '+token,'Accept-Encoding':'identity'},signal:AbortSignal.timeout(12000),redirect:'error'
}).catch(()=>null);
if (!response) throw Error('Planner storage check: network failed');
const check={status:response.status,firewall:response.headers.get('x-vercel-mitigated')==='deny'};
if (response.ok) {
 const body=await response.json().catch(()=>null);
 check.encrypted=!!(body && typeof body.iv==='string' && typeof body.data==='string' && body.data && storageTag(response.headers.get('etag')));
} else {
 const errorText=(await response.text()).slice(0,2000);
 check.reason=['suspended','blocked','denied','forbidden','expired','invalid token','unauthorized','quota','rate limit','disabled','not found','access mode','not allowed'].filter(label=>errorText.toLowerCase().includes(label));
}
console.log('Planner read-only storage verification',JSON.stringify(check));
if (!check.encrypted) throw Error('Planner storage not verified');
