import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import sharp from 'sharp';
// Original embedded photographs and English-labelled illustrations from the supplied manufacturer references.
export const sourceImage=id=>'hangcha/source/'+id+'.webp';
export async function installTrainingArtwork(){
 const seen=new Set();await mkdir('dist/assets/hangcha/source',{recursive:true});
 for(let i=0;i<11;i++){
  const rows=JSON.parse(await readFile(new URL('./hangcha-source-images/'+i+'.json',import.meta.url),'utf8'));
  for(const row of rows){
   if(!/^(\d+|heavy-xc)$/.test(row.id)||seen.has(row.id))throw Error('Invalid/duplicate source image '+row.id);
   const bytes=Buffer.from(row.data,'base64');
   const hash=createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
   if(hash!==row.sha)throw Error('Source asset checksum mismatch: '+row.id);
   const meta=await sharp(bytes).metadata();
   if(meta.format!=='webp'||meta.width!==row.w||meta.height!==row.h)throw Error('Source asset dimensions mismatch: '+row.id);
   await writeFile('dist/assets/'+sourceImage(row.id),bytes);seen.add(row.id);
  }
 }
 if(seen.size!==87)throw Error('Missing manufacturer source images: '+seen.size);
 console.log('Verified locally stored HANGCHA manufacturer photographs and illustrations:',seen.size);
 return seen;
}
export const classOnePhotos={'ae':110,'x-four':111,'xc-2023':113,'xc-heavy':'heavy-xc','xa-iii':114,'xe':115,'xh':116,'xf-four':112,'x-three':180,'a-three':181,'xc-three':183,'xf-three':182};
export const trainingPhotos={
'reach-a-standard':200,'reach-a-high-spec':201,'reach-xc-lithium':202,'reach-a-ex':203,'reach-a-stand-on':204,'reach-x-scissor':205,'reach-x-double-scissor':206,'stacker-mast-forward':207,'stacker-scissor-platform':208,'stacker-scissor-pedestrian':209,
'picker-mini-02':245,'picker-mid-05':246,'picker-mid-10-enclosed':247,'picker-mid-10-open':248,'picker-high-12-enclosed':249,'picker-high-12-open':250,'picker-high-136':251,'stacker-a-person-down':271,'stacker-x-person-up':272,
'cbd12-amc1-i':296,'cbd15-a2mc1':297,'cbd15-amc1-i':298,'cbd20-amc1':299,'cbd20-aec1-z3s':300,'cbd20-aec1-z3':301,'cbd20-30-ac1-z3s-su':302,'cbd20-30-abc1-z3s-su':302,'cbd20-30-ac1-z3s':303,'cbd20-30-abc1-z3s':303,'cbd20-30-ac1-z3':304,'qdd20-40-60-ac1-d2s':305,
'ic-a':333,'ic-a2':334,'ic-xa':335,'ic-x':336,'ic-x-2023':337,'ic-xf':338,'ic-xf2-small':339,'ic-xf2-large':340,
'ic-a-12-16-600':359,'ic-a-14-18-900':360,'ic-a-16-18-1200':360,'ic-a-20-25-1200':361,'ic-a-28-35-1200':361,'ic-x-12-16-600':362,'ic-x-14-18-900':363,'ic-x-16-18-1200':363,'ic-x-20-25-1200':364,'ic-x-28-35-1200':365,'ic-x-38-48-1200':366
};
export const classPhotos={'I':83,'II':84,'III':85,'IV':86,'V':87,'VI':88,'VII':89,'Other':90};
export const industryPhotos=[['Tobacco',61],['Automotive',62],['Tyres',63],['Chemicals',64],['Papermaking',65],['Electronics (3C)',66],['E-commerce',67],['Ports and terminals',68]];
export const originalDiagrams=[
 ['Maximum lift height',587,'Measure vertically from ground level to the upper fork surface at maximum rated lift.'],
 ['Free lift travel',597,'Fork elevation before the inner mast or load backrest extends above the lowered outer mast.'],
 ['Mast tilt angles',598,'Forward and backward angular movement relative to vertical.'],
 ['Fork dimensions (T × W × L)',608,'T: thickness; W: width; L: length. Confirm fork rating and compatibility.'],
 ['Vehicle length',609,'Measure from the rear-most point to the vertical fork face.'],
 ['Load distance',620,'Distance from the front axle centreline to the front face of the vertical fork section.'],
 ['Travel speeds',630,'Forward and reverse, laden and unladen, as specified by the manufacturer.'],
 ['Lifting and lowering speeds',640,'Rate of upward and downward fork travel with and without load.'],
 ['Gradeability',641,'Rated slope performance under specified conditions, not an instruction to operate on slopes.'],
 ['Turning radius',651,'Front-wheel steering versus forklift rear-wheel steering. Confirm the truck turning envelope.'],
 ['Wheelbase',652,'Distance between front and rear axle centrelines.'],
 ['Track width',662,'Distance between left and right wheel centrelines.']
];
