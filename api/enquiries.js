import { randomUUID } from 'node:crypto';
import { isIP } from 'node:net';
// Best-effort per-instance limiter. Distributed enforcement belongs at the hosting firewall.
const windows=new Map(), windowMs=60000, maxRequests=8;
function allowed(req){const now=Date.now();for(const [key,value] of windows)if(value.until<=now)windows.delete(key);const raw=String(req.headers['x-forwarded-for']||req.socket?.remoteAddress||'').split(',')[0].trim();const key=isIP(raw)?raw:'unknown';if(!windows.has(key)){if(windows.size>=2048)return false;windows.set(key,{count:0,until:now+windowMs})}return ++windows.get(key).count<=maxRequests;}
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({message:'Use POST.'});}
 const origin=req.headers.origin;
 try{const parsed=new URL(origin);if(parsed.protocol!=='https:'||parsed.host!==req.headers.host||req.headers['sec-fetch-site']==='cross-site')return res.status(403).json({message:'Please submit from the website.'});}catch{return res.status(403).json({message:'Please submit from the website.'});}
 if(!allowed(req)){res.setHeader('Retry-After','60');return res.status(429).json({message:'Too many requests. Please try again shortly or contact us directly.'});}
 if(Number(req.headers['content-length']||0)>16000)return res.status(413).json({message:'Request too large.'});
 if(!String(req.headers['content-type']||'').startsWith('application/json'))return res.status(415).json({message:'Use the web form or contact our team directly.'});
 let body=req.body;try{if(typeof body==='string')body=JSON.parse(body);}catch{return res.status(400).json({message:'Invalid request.'});}
 if(!body||typeof body!=='object'||Array.isArray(body)||JSON.stringify(body).length>12000)return res.status(400).json({message:'Invalid request.'});
 const limits={type:20,name:200,company:200,contact:200,location:200,context:200,description:3000,technical:2000,consent:5,website:200,interest:60,forklift:80,load:12,lift:12,power:40,quantity:12,application:200};
 const fields={};for(const [key,max] of Object.entries(limits)){const value=body[key]??'';if(typeof value!=='string'||value.length>max||/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(value))return res.status(400).json({message:'Check the length of your details.'});fields[key]=value.trim();}
 if(fields.website||fields.consent!=='yes'||!['project','equipment','service'].includes(fields.type)||!['name','company','contact','location','description'].every(k=>fields[k]))return res.status(400).json({message:'Please complete all required fields.'});
 if(!(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.contact)||/^\+?[\d\s().-]{7,25}$/.test(fields.contact)))return res.status(400).json({message:'Enter a valid email address or phone number.'});
 for(const [k,min,max] of [['load',1,100000],['lift',0,50000],['quantity',1,10000]]){if(fields[k]&&(!/^\d+$/.test(fields[k])||Number(fields[k])<min||Number(fields[k])>max))return res.status(400).json({message:'Check forklift capacity, lift height and quantity.'});}
 const extras=[['Product interest','interest'],['Forklift type','forklift'],['Load capacity (kg)','load'],['Lift height (mm)','lift'],['Power preference','power'],['Quantity','quantity'],['Application','application']].filter(([,k])=>fields[k]).map(([label,k])=>label+': '+fields[k]);
 if(extras.length){const technical=[fields.technical,...extras].filter(Boolean).join('\n');if(technical.length>2000)return res.status(400).json({message:'Please shorten the technical details.'});fields.technical=technical;}
 for(const k of ['interest','forklift','load','lift','power','quantity','application'])delete fields[k];
 const {SUPABASE_URL,SUPABASE_SERVICE_ROLE_KEY}=process.env;
 if(!SUPABASE_URL||!SUPABASE_SERVICE_ROLE_KEY)return res.status(503).json({message:'Online enquiries are temporarily unavailable. Your details have been retained on this page; please contact us by phone or email.'});
 const reference=randomUUID();
 const {website,consent,...data}=fields;
 const department={project:'projects',equipment:'product sales',service:'service'}[data.type];
 try{const storage=new URL(SUPABASE_URL);if(storage.protocol!=='https:'||storage.username||storage.password)throw Error('storage configuration');const saved=await fetch(new URL('/rest/v1/enquiries',storage),{method:'POST',headers:{apikey:SUPABASE_SERVICE_ROLE_KEY,Authorization:'Bearer '+SUPABASE_SERVICE_ROLE_KEY,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({...data,reference,department,consent:true}),signal:AbortSignal.timeout(10000)});if(!saved.ok)throw Error('storage');return res.status(201).json({reference,type:data.type});}catch{return res.status(503).json({message:'Your request could not be recorded. Please retry or contact our team directly.'});}
}
