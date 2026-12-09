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
 const orange=['#ad470f','#ed771d','#ffac4d'],dark=['#15171b','#30343a','#60656c'],silver=['#828890','#b3b9bf','#e3e5e6'];
 // Open-frame manual hydraulic stacker, based on supplied orange reference.
 for(const y of [-43,30]){box(-29,y,10,153,13,12,orange);box(112,y,8,12,13,10,orange);cylinder(115,y+1,10,8,11,'#d9d7cc','#b7b6ac')}
 box(-46,-43,13,29,86,18,orange);
 for(const y of [-41,28]){box(-49,y,11,14,13,18,orange);cylinder(-49,y,12,12,12,'#e8e5d9','#b6b3a9')}
 // Orange mast and top cross beam.
 for(const y of [-33,23]){box(-17,y,25,15,12,184,orange);box(-2,y+2,34,5,8,163,dark)}
 box(-17,-33,195,18,68,15,orange);box(-17,-33,34,18,68,9,orange);
 // Open wire guard and central hydraulic pump with twin chain runners.
 for(let y=-19;y<=19;y+=6)rod(-12,y,121,-12,y,195,.55,'#9a8171');
 for(let h=125;h<195;h+=6)rod(-12,-20,h,-12,21,h,.55,'#9a8171');
 box(-23,-8,28,12,16,77,dark);box(-21,-4,102,7,8,40,silver);
 for(const y of [-17,15]){box(-9,y,47,7,5,97,dark);rod(-1,y,48,-1,y,145,1.1,'#999ca1');cylinder(-5,y,143,5,6,'#292c31','#6a6e73')}
 // Orange side push handles.
 for(const y of [-37,37]){rod(-16,y,120,-43,y,120,2.6,'#e87921');rod(-43,y,120,-49,y,112,2.6,'#e87921');rod(-49,y,112,-49,y,80,2.6,'#e87921');rod(-49,y,80,-40,y,72,2.6,'#e87921');rod(-40,y,72,-16,y,72,2.6,'#e87921')}
 const h=42+lift*92;
 box(2,-32,h-8,9,65,27,dark);box(10,-32,h+15,8,65,6,dark);
 for(const y of [-26,14]){box(11,y,h,12,13,27,dark);box(21,y,h,105,13,6,dark);box(125,y,h,9,13,3,dark)}
 // One sealed corrugated shipping carton, seated across both moving forks.
 // Every cargo coordinate uses h, the same lift coordinate as the fork carriage.
 const cargoZ=h+6, cargoX=31, cargoY=-30, cargoLength=82, cargoWidth=62, cargoHeight=48;
 box(cargoX,cargoY,cargoZ,cargoLength,cargoWidth,cargoHeight,['#a77b43','#c49a62','#e3c392']);
 // Packing tape crosses the top and continues down both end panels.
 box(cargoX-.15,-4,cargoZ+cargoHeight-13,.3,10,13,['#98713e','#b58b55','#ceab76']);
 box(cargoX+cargoLength-.15,-4,cargoZ+cargoHeight-13,.3,10,13,['#98713e','#b58b55','#ceab76']);
 box(cargoX,-4,cargoZ+cargoHeight,cargoLength,10,.5,['#a8804a','#b08a54','#c29e65']);
 // Black manual pump tiller with loop handle.
 rod(-34,0,26,-70,0,93,3.5,'#25272b');rod(-70,-15,93,-70,15,93,2.8,'#25272b');rod(-70,-15,93,-65,-20,107,2.8,'#25272b');rod(-65,-20,107,-65,20,107,2.8,'#25272b');rod(-65,20,107,-70,15,93,2.8,'#25272b');rod(-70,0,93,-65,0,107,2.2,'#25272b');
 // Small brand plate mounted on the top mast crossmember.
 box(2,-30,170,2,60,25,orange);
 return faces;
}
// Build the geometry once. Only the lift coordinates and camera change during scrolling.
const subtract=(a,b)=>a.map((v,i)=>v-b[i]);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const baseFaces=mesh(0), raisedFaces=mesh(1);
const geometry=baseFaces.map((face,id)=>{
 const vertices=face.vertices, delta=raisedFaces[id].vertices[0][2]-vertices[0][2];
 const normal=cross(subtract(vertices[1],vertices[0]),subtract(vertices[2],vertices[0]));
 const center=vertices.reduce((p,v)=>[p[0]+v[0],p[1]+v[1],p[2]+v[2]],[0,0,0]).map(n=>n/vertices.length);
 return {...face,id,delta,normal,center};
});
function projection(angle,lift){
 angle=clamp(angle,.35,1.14);lift=clamp(lift,0,1);
 const s=Math.sin(angle),c=Math.cos(angle),e=.40,f=Math.sqrt(1-e*e);
 const project=([x,y,z],dz=0)=>[215-x*c-y*s,223+(x*s-y*c)*e-(z+dz)*f];
 const camera=[s*f,-c*f,e];
 const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
 const visible=geometry.filter(face=>dot(face.normal,camera)>0).map(face=>({face,depth:dot(face.center,camera)+face.delta*lift*e})).sort((a,b)=>a.depth-b.depth||a.face.id-b.face.id);
 const points=face=>face.vertices.map(v=>project(v,face.delta*lift).map(n=>n.toFixed(2)).join(',')).join(' ');
 const q=project([4,30,195]),u=project([4,-30,195]),v=project([4,30,170]);
 const matrix=[(u[0]-q[0])/200,(u[1]-q[1])/200,(v[0]-q[0])/98,(v[1]-q[1])/98,q[0],q[1]].map(n=>n.toFixed(4)).join(' ');
 return {visible,points,transform:'matrix('+matrix+')'};
}
export function stackerSVG(angle=.69,lift=.08){
 const p=projection(angle,lift);
 const poly=p.visible.map(({face})=>'<polygon data-face="'+face.id+'" points="'+p.points(face)+'" fill="'+face.fill+'" stroke="'+face.stroke+'" stroke-opacity=".54" stroke-width=".65" stroke-linejoin="round" opacity="'+face.opacity+'"/>').join('');
 const decal='<g data-decal transform="'+p.transform+'"><rect width="200" height="98" rx="3" fill="#fff"/><image href="/assets/stackeasy-logo-hd.svg" x="5" y="4" width="190" height="90" preserveAspectRatio="xMidYMid meet"/></g>';
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="70 20 285 250" role="img" aria-label="Orange StackEasy manual hydraulic stacker lifting a sealed cardboard carton">'+poly+decal+'</svg>';
}
// Reuse SVG elements instead of replacing hundreds of polygons and the logo every frame.
export function createStackerRenderer(root){
 const svg=root.querySelector('svg'),decal=svg?.querySelector('[data-decal]');
 if(!svg||!decal)return ()=>{};
 const ns='http://www.w3.org/2000/svg',nodes=new Map();
 for(const node of svg.querySelectorAll('[data-face]'))nodes.set(Number(node.dataset.face),node);
 const make=face=>{
  const node=document.createElementNS(ns,'polygon');
  for(const [key,value] of Object.entries({'data-face':face.id,fill:face.fill,stroke:face.stroke,'stroke-opacity':.54,'stroke-width':.65,'stroke-linejoin':'round',opacity:face.opacity}))node.setAttribute(key,String(value));
  nodes.set(face.id,node);return node;
 };
 let previousOrder=[...nodes.keys()];
 return (angle,lift)=>{
  const p=projection(angle,lift),order=p.visible.map(({face})=>face.id);
  const changed=order.length!==previousOrder.length||order.some((id,i)=>id!==previousOrder[i]);
  if(changed){
   const shown=new Set(order);
   for(const id of previousOrder)if(!shown.has(id))nodes.get(id)?.remove();
  }
  for(const {face} of p.visible){
   const node=nodes.get(face.id)||make(face),points=p.points(face);
   if(node.getAttribute('points')!==points)node.setAttribute('points',points);
  }
  if(changed){
   let anchor=decal;
   for(let i=order.length-1;i>=0;i--){
    const node=nodes.get(order[i]);
    if(node.nextSibling!==anchor||node.parentNode!==svg)svg.insertBefore(node,anchor);
    anchor=node;
   }
   previousOrder=order;
  }
  if(decal.getAttribute('transform')!==p.transform)decal.setAttribute('transform',p.transform);
 };
}
