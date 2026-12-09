// Extract product photographs from the corresponding publicly published manufacturer sheet.
// PDF is never written to dist. Verify the 13-page layout and source-row identities before cropping.
import sharp from 'sharp';
import {mkdir,readFile} from 'node:fs/promises';
import {createCanvas,DOMMatrix,ImageData,Path2D} from '@napi-rs/canvas';
const geometry=[[100.5,169.7,239.1,308.5,377.9,447.3,516.7,586.1,655.5,725.05],[72.15,141.7,211.1,280.5,341.3,476.75,565.23,646.23,730.9],[72.23,157.03,241.65,327.7,410.9,491.9,570.1,735.25],[72.15,237.3,336.5,421.1,505.7,611.3,716.25],[72.15,183.1,256.9,348.1,439.3,530.5,604.3,680.9,763.65],[72.15,152.5,239.9,317.3,404.7,498.1,598.7,683.3,760.85],[72.15,175.95,265.83,350.43,454.63,550.25,623.9,700.05],[72.15,151.1,234.3,308.7,386.1,466.3,557.5,635.7,716.05],[72.15,146.7,232.1,310.3,390.5,473.1,550.5,633.1,715.05],[72.15,151.9,234.5,312.7,390.1,474.7,552.9,631.1,709.45],[72.15,148.3,218.3,287.1,358.1,420.9,501.1,559.7,623.3,688.65],[72.15,155.5,228.5,295.7,363.7,420.1,479.3,542.1,605.7,669.3,742.45],[72.15,150.5,227.1,296.5,357.9,418.7,475.1,543.1,624.9]];
const source='https://ahujagroup.in/download/StackEasy_-_Material_Handling_Equipment/StackEasy_Product_Specifications_Sheet.pdf';
export async function installSheetArtwork(){
 const out=new Map();await mkdir('dist/assets/stackeasy',{recursive:true});
 // Prefer vendored assets if they have already been supplied.
 for(let n=1;n<=104;n++){const path='stackeasy/sheet-'+n+'.webp';try{const meta=await sharp(await readFile('dist/assets/'+path)).metadata();if(meta.width&&meta.height)out.set('sheet-'+n,path)}catch{}}
 if(out.size===104)return out;
 let doc;
 try{
  const validHost=u=>u.protocol==='https:'&&['ahujagroup.in','www.ahujagroup.in'].includes(u.hostname);
  const candidates=new Set([source.replace('.pdf','-compressed.pdf'),source,source.replace('://ahujagroup.in','://www.ahujagroup.in').replace('.pdf','-compressed.pdf'),source.replace('://ahujagroup.in','://www.ahujagroup.in')]);
  try{const page='https://ahujagroup.in/material-handling-equipment/';const htmlRes=await fetch(page,{signal:AbortSignal.timeout(8000),redirect:'follow'});if(htmlRes.ok&&validHost(new URL(htmlRes.url))){const html=await htmlRes.text();for(const m of html.matchAll(/(?:href|data-url|data-href|data-download-url)\s*=\s*["']([^"']+)["']/gi)){try{const u=new URL(m[1].replaceAll('&amp;','&'),page);if(validHost(u)&&/StackEasy[_-]Product[_-]Specifications[_-]Sheet/i.test(decodeURIComponent(u.pathname)))candidates.add(u.href)}catch{}}}}catch{}
  let bytes=null;
  for(const url of candidates){try{const res=await fetch(url,{signal:AbortSignal.timeout(8000),redirect:'follow',headers:{'User-Agent':'Mozilla/5.0','Referer':'https://ahujagroup.in/material-handling-equipment/'}});if(!res.ok||!validHost(new URL(res.url))||Number(res.headers.get('content-length')||0)>60_000_000)continue;const v=new Uint8Array(await res.arrayBuffer());if(v.length<=60_000_000&&String.fromCharCode(...v.slice(0,5))==='%PDF-'){bytes=v;break}}catch{}}
  if(!bytes)throw Error('No verified manufacturer PDF download available');
  globalThis.DOMMatrix??=DOMMatrix;globalThis.ImageData??=ImageData;globalThis.Path2D??=Path2D;
  const {getDocument}=await import('pdfjs-dist/legacy/build/pdf.mjs');
  doc=await getDocument({data:bytes,isEvalSupported:false,useSystemFonts:true,disableFontFace:true}).promise;
  if(doc.numPages!==13)throw Error('Manufacturer PDF page count changed');
  let first=1;
  for(let i=0;i<geometry.length;i++){
   const p=await doc.getPage(i+1),v=p.getViewport({scale:1}),bounds=geometry[i];
   if(Math.abs(v.width-595.25)>1||Math.abs(v.height-841.85)>1)throw Error('Manufacturer PDF layout changed');
   const txt=await p.getTextContent();
   const positions=txt.items.filter(x=>typeof x.str==='string').map(x=>{const [px,py]=v.convertToViewportPoint(x.transform[4],x.transform[5]);return {str:x.str.trim(),x:px,y:py}});
   const matches=bounds.slice(0,-1).every((top,j)=>positions.some(t=>t.x>=50&&t.x<75&&t.y>top-2&&t.y<bounds[j+1]+2&&(t.str===String(first+j)||t.str.startsWith(String(first+j)+' '))));
   if(!matches)throw Error('Manufacturer source-row identity mismatch, page '+(i+1));
   const vp=p.getViewport({scale:2}),canvas=createCanvas(Math.ceil(vp.width),Math.ceil(vp.height)),ctx=canvas.getContext('2d');
   await p.render({canvasContext:ctx,viewport:vp}).promise;
   const png=canvas.toBuffer('image/png');
   for(let j=0;j<bounds.length-1;j++){const n=first+j,key='sheet-'+n;if(out.has(key))continue;
    const path='stackeasy/'+key+'.webp',left=Math.ceil((286.25+1.8)*2),top=Math.ceil((bounds[j]+1.8)*2),right=Math.floor((390.9-1.8)*2),bottom=Math.floor((bounds[j+1]-1.8)*2);
    const cropped=await sharp(png).extract({left,top,width:right-left,height:bottom-top}).flatten({background:'#fff'}).png().toBuffer();
    await sharp(cropped).trim({background:'#fff',threshold:15}).extend({top:6,bottom:6,left:6,right:6,background:'#fff'}).webp({quality:88}).toFile('dist/assets/'+path);
    out.set(key,path);
   }
   first+=bounds.length-1;p.cleanup();
  }
 }catch(e){console.warn('StackEasy source-sheet artwork unavailable:',e.message)}finally{await doc?.destroy()}
 console.log('StackEasy specification sheet images: '+out.size+'/104.');return out;
}
