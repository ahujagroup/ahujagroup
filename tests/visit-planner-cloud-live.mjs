import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
if(process.env.VERCEL_ENV!=='production'){console.log('Private cloud QA skipped outside production.');process.exit(0)}
const token=process.env.BLOB_READ_WRITE_TOKEN;
const store=token?.match(/^vercel_blob_rw_([a-z0-9]+)_/i)?.[1];
if(!store){console.error('Private cloud QA: storage credential is missing.');process.exit(1)}
const id=randomUUID(),path='visit-planner/qa/'+id+'.json',url='https://'+store.toLowerCase()+'.private.blob.vercel-storage.com/'+path+'?cache=0';
const endpoint='https://vercel.com/api/blob',auth={'Authorization':'Bearer '+token};
function apiHeaders(extra={}){return {...auth,'x-api-version':'12','x-vercel-blob-store-id':store,'x-api-blob-request-id':store+':'+randomUUID(),'x-api-blob-request-attempt':'0',...extra}}
async function put(value,etag){return fetch(endpoint+'?pathname='+encodeURIComponent(path),{method:'PUT',headers:apiHeaders({'x-vercel-blob-access':'private','x-add-random-suffix':'0','x-allow-overwrite':etag?'1':'0','x-content-type':'application/json','Content-Type':'application/json','x-cache-control-max-age':'60',...(etag?{'x-if-match':etag}:{})}),body:JSON.stringify(value),signal:AbortSignal.timeout(15000),redirect:'error'})}
async function get(tag){return fetch(url,{headers:{...auth,...(tag?{'If-None-Match':tag}:{})},signal:AbortSignal.timeout(15000),redirect:'error'})}
let uploaded=false,failed=false;
try{const first=await put({qa:id,version:1},null);assert.ok(first.ok,'Initial private storage write returned '+first.status);uploaded=true;const one=await first.json();assert.ok(one.etag,'Missing first version');const read=await get();assert.ok(read.ok,'Read returned '+read.status);assert.deepEqual(await read.json(),{qa:id,version:1});assert.equal(read.headers.get('etag'),one.etag);const same=await get(one.etag);assert.equal(same.status,304,'Unchanged revision must be conditional');
const second=await put({qa:id,version:2},one.etag);assert.ok(second.ok,'Conditional update returned '+second.status);const two=await second.json();assert.notEqual(two.etag,one.etag);
const fresh=await get(one.etag);assert.equal(fresh.status,200,'Fresh read must return the updated version');assert.deepEqual(await fresh.json(),{qa:id,version:2});
const stale=await put({qa:id,version:3},one.etag);const staleBody=await stale.json().catch(()=>({}));assert.ok(stale.status===409||stale.status===412||staleBody.error?.code==='precondition_failed','Stale version must not overwrite new data');const final=await get();assert.deepEqual(await final.json(),{qa:id,version:2});
console.log('Private cloud QA passed: real storage create, read, conditional read/write, immediate fresh reads and conflict protection (synthetic test only).')
}catch(e){failed=true;console.error('Private cloud QA failed:',e.message)}finally{if(uploaded){try{const del=await fetch(endpoint+'/delete',{method:'POST',headers:apiHeaders({'Content-Type':'application/json'}),body:JSON.stringify({urls:[path]}),signal:AbortSignal.timeout(15000)});if(!del.ok){failed=true;console.error('Private cloud QA: synthetic test cleanup returned '+del.status)}else console.log('Private cloud QA: synthetic test cleaned up.')}catch{failed=true;console.error('Private cloud QA: synthetic test cleanup unavailable.')}}}
if(failed)process.exit(1);
