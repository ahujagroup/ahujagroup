import { randomUUID } from 'node:crypto';
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({message:'Use POST.'});}
 const origin=req.headers.origin;
 if(origin){try{if(new URL(origin).host!==req.headers.host)return res.status(403).json({message:'Please submit from the website.'});}catch{return res.status(403).json({message:'Invalid origin.'});}}
 if(!String(req.headers['content-type']||'').startsWith('application/json'))return res.status(415).json({message:'Use the web form or contact our team directly.'});
 let body=req.body;try{if(typeof body==='string')body=JSON.parse(body);}catch{return res.status(400).json({message:'Invalid request.'});}
 if(!body||typeof body!=='object'||Array.isArray(body)||JSON.stringify(body).length>12000)return res.status(400).json({message:'Invalid request.'});
 const limits={type:20,name:200,company:200,contact:200,location:200,context:200,description:3000,technical:2000,consent:5,website:200};
 const fields={};for(const [key,max] of Object.entries(limits)){const value=body[key]??'';if(typeof value!=='string'||value.length>max)return res.status(400).json({message:'Check the length of your details.'});fields[key]=value.trim();}
 if(fields.website||fields.consent!=='yes'||!['project','equipment','service'].includes(fields.type)||!['name','company','contact','location','description'].every(k=>fields[k]))return res.status(400).json({message:'Please complete all required fields.'});
 if(!(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.contact)||/^\+?[\d\s().-]{7,25}$/.test(fields.contact)))return res.status(400).json({message:'Enter a valid email address or phone number.'});
 const {SUPABASE_URL,SUPABASE_SERVICE_ROLE_KEY}=process.env;
 if(!SUPABASE_URL||!SUPABASE_SERVICE_ROLE_KEY)return res.status(503).json({message:'Online enquiries are temporarily unavailable. Your details have been retained on this page; please contact us by phone or email.'});
 const reference=randomUUID();
 const {website,consent,...data}=fields;
 const department={project:'projects',equipment:'product sales',service:'service'}[data.type];
 try{const saved=await fetch(new URL('/rest/v1/enquiries',SUPABASE_URL),{method:'POST',headers:{apikey:SUPABASE_SERVICE_ROLE_KEY,Authorization:'Bearer '+SUPABASE_SERVICE_ROLE_KEY,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({...data,reference,department,consent:true}),signal:AbortSignal.timeout(10000)});if(!saved.ok)throw Error('storage');return res.status(201).json({reference,type:data.type});}catch{return res.status(503).json({message:'Your request could not be recorded. Please retry or contact our team directly.'});}
}
