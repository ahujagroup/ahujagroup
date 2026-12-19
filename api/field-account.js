// The account app shares its database with the original Visit Planner deployment.
// Only these operations can reach that backend. Never relay visit fragments, browser
// headers, unrelated cookies or credentials from the encrypted field-sync API.
const service = 'https://visit-planner-indore.chalkygrackle9.chatgpt.site';
const session = '__Host-fieldAccount';
const allowed = /^(?:GET state|POST (?:login|logout|trips|users)|(?:DELETE|PUT) (?:users|trips)\/[a-z0-9-]{1,64})$/;

export default async function handler(req, res) {
  res.setHeader('Cache-Control','private, no-store');
  res.setHeader('Vercel-CDN-Cache-Control','no-store');
  res.setHeader('X-Content-Type-Options','nosniff');
  const fail=(status,error)=>res.status(status).json({error});
  if (req.method!=='POST') return fail(405,'Use the Visit Planner app.');
  const {origin,host}=req.headers;
  if (req.headers['sec-fetch-site']==='cross-site' || (origin && origin!=='https://'+host)) {
    return fail(403,'Please open Visit Planner directly.');
  }
  if(req.headers['content-type']?.split(';')[0]!=='application/json') return fail(415,'Send JSON.');
  let input=req.body;
  if(typeof input==='string'){
    try{input=JSON.parse(input);}catch{return fail(400,'Invalid request.');}
  }
  if(typeof input?.path!=='string'||typeof input.method!=='string')return fail(400,'Invalid request.');
  const {method,path,data}=input;
  const [route,...suffix]=path.split('?');
  if(!allowed.test(method+' '+route) || (suffix.length && !(method==='DELETE'&&route.startsWith('trips/')&&suffix.length===1&&/^version=[0-9]+$/.test(suffix[0]))))return fail(400,'Unknown operation.');
  const headers={'Content-Type':'application/json','Accept':'application/json','User-Agent':'AhujaGroupVisitPlanner/1.0'};
  const token=(req.headers.cookie||'').split(';').map(v=>v.trim()).find(s=>s.startsWith(session+'='))?.slice(session.length+1);
  if(/^[a-f0-9]{64}$/.test(token||'')) headers.Cookie='__Host-visit='+token;
  try{
    const response=await fetch(service+'/api/'+path,{
      method,headers,redirect:'error',cache:'no-store',signal:AbortSignal.timeout(12000),
      body:method==='POST'||method==='PUT'?JSON.stringify(data||{}):undefined
    });
    if(!response.headers.get('content-type')?.includes('application/json'))throw Error('Service unavailable');
    const result=await response.json();
    if(method==='POST'&&path==='login'&&response.ok){
      const cookie=response.headers.get('set-cookie')||'';
      const value=cookie.match(/(?:^|,\s*)__Host-visit=([0-9a-f]{64});/i)?.[1];
      if(!value)throw Error('Session unavailable');
      res.setHeader('Set-Cookie',session+'='+value+'; Path=/; Secure; HttpOnly; SameSite=Lax'+(data?.remember===true?'; Max-Age=2592000':''));
    }else if(path==='logout'||response.status===401){
      res.setHeader('Set-Cookie',session+'=; Path=/; Max-Age=0; Secure; HttpOnly; SameSite=Lax');
    }
    return res.status(response.status).json(result);
  }catch{return fail(502,'Account service unavailable. Please try again.');}
}
