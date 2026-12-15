import { createHash, timingSafeEqual } from 'node:crypto';

const expected = Buffer.from('fa840bf32713f74ebb595f7ebbcce9a82c00d562acfe1e9117a584c21ae74e35','hex');
let lastRequest=0;
function authorized(req){
 const token=String(req.headers['x-field-route-token']||'');
 return /^[a-f0-9]{64}$/.test(token)&&timingSafeEqual(createHash('sha256').update(token).digest(),expected);
}
function waypoint(value){
 if(!value||typeof value!=='object')return null;
 if(typeof value.placeId==='string'&&/^[A-Za-z0-9_-]{8,250}$/.test(value.placeId))return {placeId:value.placeId};
 if(typeof value.address==='string'&&value.address.trim().length>=4&&value.address.length<=350&&/indore|madhya pradesh|rau|pedmi/i.test(value.address))return {address:value.address.trim()};
 const a=value.latitude,b=value.longitude;
 if(Number.isFinite(a)&&Number.isFinite(b)&&a>=22.35&&a<=23.1&&b>=75.3&&b<=76.5)return {location:{latLng:{latitude:a,longitude:b}}};
 return null;
}
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({message:'Use POST.'});}
 if(!authorized(req))return res.status(403).json({message:'Open the authorized itinerary link.'});
 const apiKey=process.env.GOOGLE_MAPS_API_KEY;
 if(!apiKey)return res.status(503).json({message:'Google Maps route service is not connected. Open each leg in Maps for road distance and ETA.'});
 if(Date.now()-lastRequest<20000)return res.status(429).json({message:'Please allow 20 seconds between route calculations.'});
 let body=req.body;try{if(typeof body==='string')body=JSON.parse(body);}catch{return res.status(400).json({message:'Invalid request.'});}
 if(!Array.isArray(body?.points)||body.points.length<2||body.points.length>13)return res.status(400).json({message:'Choose 1–12 destinations.'});
 const points=body.points.map(waypoint);
 if(points.some(x=>!x))return res.status(400).json({message:'Check destination addresses and map pins.'});
 const routeRequest={origins:points.map(waypoint=>({waypoint})),destinations:points.map(waypoint=>({waypoint})),travelMode:'DRIVE',routingPreference:'TRAFFIC_AWARE'};
 const departure=Date.parse(body.departure||'');
 if(Number.isFinite(departure)&&departure>Date.now()+60000&&departure<Date.now()+7*86400000)routeRequest.departureTime=new Date(departure).toISOString();
 lastRequest=Date.now();
 try{
  const result=await fetch('https://routes.googleapis.com/distanceMatrix/v2:computeRouteMatrix',{method:'POST',headers:{'Content-Type':'application/json','X-Goog-Api-Key':apiKey,'X-Goog-FieldMask':'originIndex,destinationIndex,distanceMeters,duration,condition,status'},body:JSON.stringify(routeRequest),signal:AbortSignal.timeout(25000)});
  if(!result.ok)return res.status(502).json({message:'Google Maps route service could not calculate the route. Check API activation, billing and quota.'});
  const rows=await result.json();if(!Array.isArray(rows))throw Error('Invalid Google response');
  return res.status(200).json({source:'Google Maps',calculatedAt:new Date().toISOString(),legs:rows.filter(x=>x.condition==='ROUTE_EXISTS'&&(!x.status||!x.status.code)&&Number.isFinite(x.distanceMeters)&&typeof x.duration==='string').map(x=>({from:x.originIndex??0,to:x.destinationIndex??0,meters:x.distanceMeters,seconds:Number.parseFloat(x.duration)})).filter(x=>Number.isFinite(x.seconds))});
 }catch{return res.status(502).json({message:'Google Maps is temporarily unavailable. Open the leg in Maps instead.'});}
}
