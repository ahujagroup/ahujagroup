// A small dependency-free 3D mesh, projected to SVG. Dimensions are illustrative.
const C={red:'#ba252f',redTop:'#e04c51',redDark:'#761921',steel:'#30333b',steelTop:'#777d85',black:'#171a21',blackTop:'#474d56',wheel:'#24272e',hub:'#a7acb3',chrome:'#c2c7ce',pallet:'#b59a72',palletTop:'#d8c6a4',palletDark:'#816b4e'};
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
function mesh(lift){
 const faces=[];
 const add=(vertices,fill,stroke='#11151c',opacity=1)=>faces.push({vertices,fill,stroke,opacity});
 function box(x,y,z,dx,dy,dz,colors){
  const [side,front,top]=colors;const p=[[x,y,z],[x+dx,y,z],[x+dx,y+dy,z],[x,y+dy,z],[x,y,z+dz],[x+dx,y,z+dz],[x+dx,y+dy,z+dz],[x,y+dy,z+dz]];
  for(const [ids,col] of [[[0,3,2,1],side],[[0,1,5,4],front],[[1,2,6,5],side],[[2,3,7,6],front],[[3,0,4,7],side],[[4,5,6,7],top]])add(ids.map(i=>p[i]),col);
 }
 function cylinder(x,y,z,r,width,side,cap){const count=20,ring=(a,Y)=>[x+r*Math.cos(a),Y,z+r*Math.sin(a)];const left=[],right=[];for(let i=0;i<count;i++){let a=i*Math.PI*2/count;left.push(ring(a,y));right.push(ring(a,y+width))}for(let i=0;i<count;i++){let k=(i+1)%count;add([left[i],right[i],right[k],left[k]],side)}add(left.slice().reverse(),cap);add(right,cap)}
 function rod(x1,y1,z1,x2,y2,z2,r,color){const v=[x2-x1,y2-y1,z2-z1],L=Math.hypot(...v),d=v.map(x=>x/L);let a=[-d[1],d[0],0];if(Math.hypot(...a)<.01)a=[1,0,0];let m=Math.hypot(...a);a=a.map(x=>x/m);const q=[d[1]*a[2]-d[2]*a[1],d[2]*a[0]-d[0]*a[2],d[0]*a[1]-d[1]*a[0]];const ring=(p,i)=>p.map((v,j)=>v+r*(a[j]*Math.cos(i*Math.PI/6)+q[j]*Math.sin(i*Math.PI/6)));for(let i=0;i<12;i++)add([ring([x1,y1,z1],i),ring([x1,y1,z1],i+1),ring([x2,y2,z2],i+1),ring([x2,y2,z2],i)],color)}
 const red=[C.redDark,C.red,C.redTop],dark=[C.black,C.steel,C.steelTop],black=[C.black,C.black,C.blackTop],silver=['#707781','#9299a2','#d4d8df'];
 // Low stabilising legs and polyurethane load wheels.
 for(const y of [-42,30]){box(-26,y,12,151,13,12,black);box(111,y,10,14,13,7,dark);cylinder(113,y+1,11,10,11,C.wheel,C.hub)}
 cylinder(-64,-29,13,13,15,C.wheel,C.hub);cylinder(-64,14,13,13,15,C.wheel,C.hub);
 box(-82,-35,20,63,70,15,black);box(-79,-32,35,51,64,47,red);box(-73,-30,82,45,60,5,red);box(-28,-30,30,10,60,15,dark);
 // Twin mast channels, crossmembers, chrome lifting cylinder and chain rails.
 for(const y of [-31,22]){box(-22,y,28,13,9,176,black);box(-15,y+1,33,5,7,164,silver);box(-4,y,40,5,9,155,dark)}
 box(-22,-32,196,19,64,10,black);box(-22,-32,34,19,64,10,dark);box(-23,-32,142,7,64,6,dark);
 box(-18,-7,39,8,14,82,dark);box(-16,-3,117,4,6,71,silver);
 for(const y of [-21,17])rod(-6,y,47,-6,y,190,1.35,C.chrome);
 // Lift carriage, fork heels and horizontal tapered-looking forks.
 const z=35+lift*99;box(-4,-35,z-7,10,70,29,dark);box(4,-35,z+12,8,70,8,black);
 for(const y of [-29,17]){box(5,y,z,13,13,27,black);box(11,y,z,114,13,6,dark);box(122,y,z,10,13,3,black)}
 // Tiller handle, controls and guard hoop.
 rod(-68,-4,78,-101,-4,119,3.2,C.black);rod(-101,-18,119,-101,13,119,3.3,C.black);rod(-101,-18,119,-95,-18,132,2.8,C.black);rod(-95,-18,132,-95,13,132,2.8,C.black);rod(-95,13,132,-101,13,119,2.8,C.black);box(-100,-7,120,9,9,5,red);
 return faces;
}
export function stackerSVG(angle=.69,lift=.08){
 angle=clamp(angle,.35,1.14);lift=clamp(lift,0,1);
 const s=Math.sin(angle),c=Math.cos(angle),e=.40,f=Math.sqrt(1-e*e);
 const project=([x,y,z])=>[215+x*c+y*s,223+(x*s-y*c)*e-z*f];
 const depth=([x,y,z])=>(x*s-y*c)*f+z*e;
 const dot=(a,b)=>a.reduce((n,v,i)=>n+v*b[i],0);
 const camera=[s*f,-c*f,e],sub=(a,b)=>a.map((v,i)=>v-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 const faces=mesh(lift).filter(({vertices:v})=>dot(cross(sub(v[1],v[0]),sub(v[2],v[0])),camera)>0).sort((a,b)=>a.vertices.reduce((s,v)=>s+depth(v),0)/a.vertices.length-b.vertices.reduce((s,v)=>s+depth(v),0)/b.vertices.length);
 const poly=faces.map(({vertices,fill,stroke,opacity})=>'<polygon points="'+vertices.map(v=>project(v).map(n=>n.toFixed(2)).join(',')).join(' ')+'" fill="'+fill+'" stroke="'+stroke+'" stroke-opacity=".54" stroke-width=".65" stroke-linejoin="round" opacity="'+opacity+'"/>').join('');
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 305" role="img" aria-label="Isometric industrial stacker with red body, twin mast, lifting forks and tiller"><g class="stacker-floor"><ellipse cx="234" cy="255" rx="141" ry="19" fill="currentColor" opacity=".07"/><path d="M69 244 220 287 376 232M102 225 253 268 410 214M135 206 286 249" fill="none" stroke="currentColor" opacity=".12" stroke-width=".7"/></g>'+poly+'<g class="stacker-guide" fill="none" stroke="currentColor" stroke-width="1.25" stroke-dasharray="220" stroke-dashoffset="220" stroke-linecap="round"><path d="M367 218V48M362 55l5-8 5 8M362 211l5 8 5-8"/><path d="M345 218h37M345 48h37" opacity=".5"/></g></svg>';
}
