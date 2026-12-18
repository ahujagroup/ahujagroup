import sharp from 'sharp';
import {mkdir,readFile} from 'node:fs/promises';
const dir='dist/assets/logos';
const allowed=new Set(['ahujagroup.in','www.ahujagroup.in','static.wixstatic.com','qfab.com.qa']);
async function remote(url){let u=new URL(url);if(u.protocol!=='https:'||!allowed.has(u.hostname))throw Error('Logo source');let last;for(let attempt=0;attempt<3;attempt++){try{const r=await fetch(u,{signal:AbortSignal.timeout(8000),redirect:'error'});if(!r.ok||!r.headers.get('content-type')?.startsWith('image/'))throw Error('Logo response');const bytes=Buffer.from(await r.arrayBuffer());if(!bytes.length||bytes.length>5_000_000)throw Error('Logo size');return bytes}catch(e){last=e}}throw last}
const attr=(tag,key)=>tag.match(new RegExp('(?:^|\\s)'+key+'\\s*=\\s*["\\x27]([^"\\x27]+)["\\x27]','i'))?.[1]||'';
export async function quickAirLogo(){try{const r=await fetch('https://ahujagroup.in/quickair-aluminium-air-pipeline/',{signal:AbortSignal.timeout(8000)});if(!r.ok)return '';const html=await r.text();for(const tag of html.match(/<img\b[^>]*>/gi)||[]){if(!/quick\s*air.*logo|logo.*quick\s*air/i.test(attr(tag,'alt')))continue;const src=attr(tag,'data-src')||attr(tag,'src');if(src){const u=new URL(src.replace(/&amp;/g,'&'),'https://ahujagroup.in/');if(allowed.has(u.hostname)&&u.protocol==='https:')return u.href}}}catch{}return ''}
export async function transparentLogo(src,key){
 try{
 if(!src)return null;
 const input=src.startsWith('/assets/')?await readFile('dist'+src):await remote(src);
 const preserveBrand=key==='partner-tufit';
 const pipeline=sharp(input,{limitInputPixels:16_000_000});
 const {data,info}=await (preserveBrand?pipeline:pipeline.resize({width:720,height:420,fit:'inside',withoutEnlargement:true})).ensureAlpha().raw().toBuffer({resolveWithObject:true});
 const {width:w,height:h}=info;const n=w*h;const original=Buffer.from(data);const corners=[0,w-1,(h-1)*w,n-1];const alreadyTransparent=corners.filter(i=>data[i*4+3]<30).length>=2;const seen=new Uint8Array(n),queue=new Int32Array(n);let head=0,tail=0;
 // Remove only connected pale neutral exterior, preserving enclosed white brand details.
 const eligible=i=>{let p=i*4;const min=Math.min(data[p],data[p+1],data[p+2]),max=Math.max(data[p],data[p+1],data[p+2]);return data[p+3]<10||(!alreadyTransparent&&min>=235&&max-min<=18)};
 const add=i=>{if(!seen[i]&&eligible(i)){seen[i]=1;queue[tail++]=i}};
 for(let x=0;x<w;x++){add(x);add((h-1)*w+x)}for(let y=0;y<h;y++){add(y*w);add(y*w+w-1)}
 while(head<tail){const i=queue[head++],x=i%w,y=(i/w)|0;if(x>0)add(i-1);if(x<w-1)add(i+1);if(y>0)add(i-w);if(y<h-1)add(i+w)}
 for(let i=0;i<n;i++)if(seen[i])data[i*4+3]=0;
 let x0=w,y0=h,x1=-1,y1=-1;for(let i=0;i<n;i++)if(data[i*4+3]>15){const x=i%w,y=(i/w)|0;x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)}
 if(x1<x0||y1<y0){original.copy(data);x0=0;y0=0;x1=w-1;y1=h-1;}
 const bounds={left:x0,top:y0,width:x1-x0+1,height:y1-y0+1};
 await mkdir(dir,{recursive:true});
 const light='/assets/logos/'+key+'.webp',dark='/assets/logos/'+key+'-dark.webp';
 await sharp(data,{raw:{width:w,height:h,channels:4}}).extract(bounds).resize({width:1100,height:650,fit:'inside',withoutEnlargement:true}).webp({lossless:true}).toFile('dist'+light);
 // TUFIT's white shield provides its own contrast; retain the original navy and red on both themes.
 if(preserveBrand){await sharp(data,{raw:{width:w,height:h,channels:4}}).extract(bounds).resize({width:1100,height:650,fit:'inside',withoutEnlargement:true}).webp({lossless:true}).toFile('dist'+dark);return {light,dark};}
 const adjusted=Buffer.from(data);
 for(let i=0;i<n;i++){let p=i*4;if(adjusted[p+3]===0)continue;const lum=.2126*adjusted[p]+.7152*adjusted[p+1]+.0722*adjusted[p+2];if(lum<145){const lift=(145-lum)/145*.72;for(let k=0;k<3;k++)adjusted[p+k]=Math.round(adjusted[p+k]+(255-adjusted[p+k])*lift)}}
 await sharp(adjusted,{raw:{width:w,height:h,channels:4}}).extract(bounds).webp({lossless:true}).toFile('dist'+dark);
 return {light,dark};
 }catch(e){console.warn('Logo conversion fallback:',key,String(e.message).slice(0,140));return null}
}
