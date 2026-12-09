import test from 'node:test';import assert from 'node:assert/strict';import handler from '../api/enquiries.js';
const valid={type:'equipment',name:'Example',company:'Example company',contact:'example@example.com',location:'Jaipur',description:'Equipment enquiry',consent:'yes',website:''};
async function call(overrides={}){let code,body;const headers={host:'www.ahujagroup.site',origin:'https://www.ahujagroup.site','content-type':'application/json','x-forwarded-for':'192.0.2.10',...overrides.headers};const req={method:'POST',body:valid,...overrides,headers};const res={setHeader(){},status(n){code=n;return this},json(v){body=v;return this}};await handler(req,res);return{code,body}}
test('reject wrong method',async()=>assert.equal((await call({method:'GET'})).code,405));
test('reject cross-origin',async()=>assert.equal((await call({headers:{origin:'https://example.org'}})).code,403));
test('reject absent origin',async()=>assert.equal((await call({headers:{origin:undefined}})).code,403));
test('reject unsupported content type',async()=>assert.equal((await call({headers:{'content-type':'text/plain'}})).code,415));
test('reject oversize body',async()=>assert.equal((await call({headers:{'content-length':'17000'}})).code,413));
test('reject bot honeypot',async()=>assert.equal((await call({body:{...valid,website:'spam'}})).code,400));
test('reject invalid contact',async()=>assert.equal((await call({body:{...valid,contact:'invalid'}})).code,400));
test('reject missing consent',async()=>assert.equal((await call({body:{...valid,consent:''}})).code,400));
test('reject invalid type',async()=>assert.equal((await call({body:{...valid,type:'other'}})).code,400));
test('missing database fails closed',async()=>{const keys=['SUPABASE_URL','SUPABASE_SERVICE_ROLE_KEY'];const prior=keys.map(k=>process.env[k]);try{keys.forEach(k=>delete process.env[k]);assert.equal((await call({headers:{'x-forwarded-for':'192.0.2.11'}})).code,503)}finally{keys.forEach((k,i)=>{if(prior[i]===undefined)delete process.env[k];else process.env[k]=prior[i]})}});
test('per-instance limiter',async()=>{for(let i=0;i<8;i++)await call({body:{},headers:{'x-forwarded-for':'192.0.2.12'}});assert.equal((await call({body:{},headers:{'x-forwarded-for':'192.0.2.12'}})).code,429)});
