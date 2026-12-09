// English catalogue transcribed from the eight-page DINGLI by Ahuja Group brochure.
// Working height is not platform height. Nominal chart columns are explicitly labelled.
// Model-level capacity must be checked against the working envelope and configuration.
export const dingliRoot='/solutions/aerial-work-platforms/';
export const dingliGroups=[
{id:'d-series',title:'D-Series modular boom lifts',brand:'DINGLI',height:'16.27–24.27 m (illustrated range)',load:'300–320 kg (chart values)',power:'Diesel, mild hybrid, electric, hybrid',page:2,features:['Common modular platform with 85% shared components.','Kubota D1105 three-cylinder diesel configuration, 18.2 kW / 24.4 HP.','Integrated axle, four-wheel drive and two-wheel steering.','Proportional joystick control and full-height drive capability subject to the model operating envelope.','The brochure headline describes 16–22 m; the model matrix also includes 24 m variants.']},
{id:'m-series',title:'M-Series modular boom lifts',brand:'DINGLI',height:'24.80–34.46 m',load:'250–454 kg (model dependent)',power:'Diesel, electric, hybrid',page:2,features:['454 kg platform capacity for illustrated telescopic models.','Deutz 55.4 kW engine and gradeability up to 45% for applicable configuration.','Integrated axle with four-wheel drive and steering; hydraulic differential lock.','90% common components and more than 95% common structural parts.','Standard container transport across the range.','Regular jib, barb jib and telescopic barb jib configurations.']},
{id:'t-series',title:'T-Series modular boom lifts',brand:'DINGLI',height:'36.20–44.44 m',load:'272–454 kg (chart values)',power:'Diesel, electric, hybrid',page:2,features:['Developed by TEUPEN, DINGLI’s German R&D centre.','55.4 kW engine on applicable engine-powered versions.','One-key in-situ axle expansion, four-wheel drive and steering.','Front, rear, crab and big U-turn steering modes.','Category 3 electronic-control redundancy as described in the brochure.','Brochure reports 40% higher operational efficiency for a comparison configuration; actual productivity depends on application.']},
{id:'small-booms',title:'Small articulated boom lifts',brand:'DINGLI',height:'10.80–18.00 m (illustrated range)',load:'227–230 kg (chart values)',power:'Electric',page:2,features:['Compact articulated boom platform with regular jib.','For elevated access around obstacles where site dimensions permit.','Six model codes are listed against four illustrated height positions; confirm model-specific height and capacity.']},
{id:'large-scissors',title:'Large and rough-terrain scissor lifts',brand:'DINGLI',height:'8–37 m (brochure family)',load:'Up to 1,000 kg on selected configurations',power:'Diesel, electric, hybrid, mild hybrid',page:4,features:['Four-wheel drive, multi-mode steering and up to 40% gradeability on applicable rough-terrain models.','55 kW engine for applicable outdoor configurations.','Automatic self-levelling outriggers and extendable deck with stop-at-any-point control.','Driveable at working height only within the approved operating limits.','Integrated axle design and on-board diagnostics.','Manufacturer brochure reports uptime up to 95% for applicable configurations; no site-specific guarantee.']},
{id:'slab-scissors',title:'Electric slab, AC+ and oil-free scissor lifts',brand:'DINGLI',height:'5–16 m (illustrated slab range)',load:'Model-specific',power:'Electric / oil-free variants',page:4,features:['AC drive and non-marking tyres; lithium battery options up to 48 V on applicable models.','Compact design, automatic braking, hose-burst protection and active safety features.','Suitable for indoor and approved outdoor use, subject to operating limits.','Oil-free series replaces hydraulic cylinders with dual electric actuators and uses electric actuator steering.','Manufacturer comparison claims up to 95% transmission efficiency, over 30% energy savings and 66% lower steering energy consumption for the oil-free design.']},
{id:'self-propelled-mast',title:'Self-propelled vertical mast boom',brand:'DINGLI',height:'6.7–13 m',load:'200–250 kg',power:'Electric',page:6,features:['Compact electric design with precise control and manoeuvrability in tight spaces.','Indoor access in warehouses, malls and airports.','No tailpipe emissions during electric operation.']},
{id:'push-around-mast',title:'Push-around vertical mast (single / dual)',brand:'DINGLI',height:'9.5–14 m',load:'150–300 kg',power:'AC and DC configurations',page:6,features:['Lightweight, compact design for confined spaces and quick access.','Stable and straightforward handling for maintenance work.','Applications include supermarkets, warehouses and commercial spaces.']},
{id:'stock-picker',title:'Stock and order pickers',brand:'DINGLI',height:'4.7–6.5 m',load:'135–300 kg',power:'Electric / oil-free range',page:6,features:['Ergonomic operator design, precise control and smooth mobility.','For picking and stocking in warehouses, retail stores and logistics hubs.']},
{id:'spider-lifts',title:'TEUPEN LEO spider lifts',brand:'TEUPEN',height:'12–39 m',load:'Confirm model-specific working envelope',power:'Model-specific',page:7,features:['Compact tracked access platform with stabilising and levelling outriggers.','Designed for access through standard doorways and narrow alleyways, subject to actual dimensions.','Manufacturer illustrates precision positioning, staircase and incline traversal, tight-space manoeuvring and levelling on uneven surfaces. Use only within the approved site and operating limits.','Applications include construction, cleaning and maintenance, tree care, facade works, offices, installations, facility management, shopping centres, hotels and casinos, universities, hospitals, museums and art centres, industrial facilities, difficult-to-reach structures, auditoriums and stadiums.']}
];
export const dingliModels=[];
const add=(group,code,height,load,power,kind,extra={})=>dingliModels.push({group,code,id:code.toLowerCase().replace(/\+/g,'-plus').replace(/[^a-z0-9]+/g,'-'),height,load,power,kind,...extra});
const boom=(group,prefix,height,load,variants,kind='Regular jib')=>variants.forEach(([suffix,power])=>add(group,prefix+suffix,height+' m',load+' kg',power,kind));
const dVariants=[['CRT2','Diesel'],['CMRT2','Mild hybrid'],['CERT2','Electric'],['CHRT2','Hybrid']];
for(const [p,h,l] of [['BT24',24.20,300],['BT22',22.22,320],['BT20',20.23,320],['BT18',18.26,320],['BT16',16.33,320],['BA24',24.27,300],['BA22',22.04,320],['BA20',20.15,320],['BA18',18.11,320],['BA16',16.27,320]])boom('d-series',p,h.toFixed(2),l,dVariants);
const rt=[['RT','Diesel'],['ERT','Electric'],['HRT','Hybrid']];
const brt=[['BRT','Diesel'],['BERT','Electric'],['BHRT','Hybrid']];
const srt=[['SRT','Diesel'],['SERT','Electric'],['SHRT','Hybrid']];
for(const [p,h,l] of [['BT34','34.46',454],['BT30','30.30',454],['BT28','28.60',454],['BT26','26.70',454],['BT24','24.80',454],['BA28','28.15',250],['BA24','24.82',300]]){
 boom('m-series',p,h,l,rt);
 if(p!=='BT30')boom('m-series',p,h,l,brt,'Barb jib');
 if(['BT30','BT28','BT26'].includes(p))boom('m-series',p,h,l,srt,'Telescopic barb jib');
}
for(const [p,h,l] of [['BT44','44.44',454],['BT41','41.54',454],['BT36','36.23',454],['BA44','44.06',272],['BA41','41.08',272],['BA36','36.20',272]])boom('t-series',p,h,l,rt);
for(const code of ['BA18NE','BA17NE','BA16NE','BA15NE','BA12NE','BA11NE'])add('small-booms',code,'10.80–18.00 m family range','227–230 kg family range','Electric','Regular jib',{nominal:true});
const large=[
[37,'JCPT3730DC JCPT3730HRT'],[35,'JCPT3518DC JCPT3514DC'],[32,'JCPT3225RT JCPT3225DC JCPT3214DC JCPT3225HRT'],[28,'JCPT2825RT JCPT2825DC JCPT2814DC JCPT2825HRT'],[22,'JCPT2223RTB JCPT2223DC JCPT2212DC JCPT2223HRT'],[19,'JCPT1923RTB JCPT1923DC JCPT1923RTL JCPT1923DCL JCPT1912DC JCPT1912DCL'],[18,'JCPT1823RTB JCPT1823DCB JCPT1823RTL2 JCPT1823DCL JCPT1823MRT2 JCPT1823HRT2'],[17,'JCPT1712DCL'],[15,'JCPT1523RTB JCPT1523DCB JCPT1523RTL2 JCPT1523DCL JCPT1523MRT2 JCPT1523HRT2'],[14,'JCPT1418RT JCPT1418DC'],[12,'JCPT1218RT JCPT1218DC']
];
const slab=[
[16,'JCPT1614AC JCPT1614HA S1614AC+ JCPT1614PA JCPT1612AC JCPT1612HA S1612AC+ JCPT1612ACS JCPT1612HAS JCPT1612PA S1612ACS+'],
[14,'JCPT1412AC JCPT1412HA S1412AC+ JCPT1412PA'],
[12,'JCPT1212AC JCPT1212HA S1212AC+ JCPT1212PA'],
[10,'JCPT1012AC JCPT1012HA S1012AC+ JCPT1012PA JCPT1008AC JCPT1008HA S1008AC+ JCPT1008ACS JCPT1008PA'],
[8,'JCPT0812AC JCPT0812HA JCPT0808AC JCPT0808HA S0808AC+ JCPT0808PA JCPT0807AC JCPT0807HA S0807AC+ JCPT0807PA'],
[7,'JCPT0708DCM JCPT0708DCH JCPT0708PA JCPT0708PAH JCPT0707DCM'],
[6,'JCPT0608DCM JCPT0608DCH JCPT0607DCM JCPT0607DCH JCPT0607PA JCPT0607PAH JCPT0607B'],
[5,'JCPT0507PA']
];
const power=code=>/PAH?$/.test(code)?'Oil-free electric':/HRT\d?$/.test(code)?'Hybrid':/MRT\d?$/.test(code)?'Mild hybrid':/RT(?:B|L2?)?$/.test(code)?'Diesel':'Electric';
for(const [h,codes] of large)for(const code of codes.split(' '))add('large-scissors',code,h+' m',h===37?'750 kg (37 m family example)':'Confirm exact model',power(code),'Large scissor lift',{nominal:h!==37});
for(const [h,codes] of slab)for(const code of codes.split(' '))add('slab-scissors',code,h+' m','Confirm exact model',power(code),code.includes('+')?'AC+ series':/PAH?$/.test(code)?'Oil-free series':'Slab scissor lift',{nominal:true});
for(const [group,codes] of [['30–39 m','LEO 39GT PLUS|LEO 35T PLUS|LEO 34GT PLUS|LEO 30T PLUS'],['23–27 m','LEO 27GT PLUS|LEO 24GT|LEO 24T'],['12–18 m','LEO 18GT PLUS|LEO 15GT|LEO 13GT|LEO 12T']])for(const code of codes.split('|'))add('spider-lifts',code,group+' family range','Confirm exact model','Confirm exact model','Tracked spider lift',{nominal:true});
export const dingliScissorExamples=[
['Rough terrain','8 m','2.73 × 1.40 m','420 kg'],['Rough terrain','37 m','7.46 × 2.74 m','750 kg'],['Electric slab','5 m','1.15 × 0.52 m','240 kg'],['Electric slab','16 m','2.64 × 1.12 m','350 kg'],['Oil-free / all-electric','5 m','1.16 × 0.56 m','230 kg'],['Oil-free / all-electric','16 m','2.64 × 1.12 m','250 kg']
];
export const acBenefits=[
['Performance','Platform capacity increased by up to 45% against the original model.'],
['Performance','Side and rear forklift pockets for transport handling.'],
['Performance','High-density lithium-ion battery, long duty cycle and fast recharging. Brochure cites five-year battery warranty; confirm current commercial terms.'],
['Performance','Wear-resistant tyre compound, reported twice the life of conventional tyres.'],
['Reliability','Integrated four-in-one motor controller; reported 40% fewer connections and harnesses.'],
['Reliability','Improved touch-pad durability, easy-clean control-box surface and three-times larger display.'],
['Reliability','Load sensing designed to be less affected by temperature and friction.'],
['Reliability','Improved scissor-angle sensing; reported 60% fewer limit switches.'],
['Reliability','Optional hydraulic oil heater for cold environments.'],
['Environment','Hydraulic oil leak containment for sensitive applications.'],
['Environment','Electric actuator steering without hydraulic oil in the steering system; reported 66% lower steering energy use.'],
['Environment','Gravity-down energy recovery during platform descent.'],
['Environment','Electric drive system: reported 15% reduction in energy consumption.'],
['Environment','Electric lift pump: reported 20% reduction in energy consumption.']
];
export const dingliContacts={phone:'+91 70233 01333',tel:'+917023301333',email:'support@ahujagroup.in'};
export const dingliArtLabels={ 'd-series':'D-Series modular boom','m-series':'M-Series modular boom','t-series':'T-Series modular boom','small-booms':'Small articulated boom','large-scissors':'Rough-terrain scissor lift','slab-scissors':'Electric slab scissor lift','self-propelled-mast':'Self-propelled vertical mast','push-around-mast':'Push-around vertical mast','stock-picker':'Stock picker','spider-lifts':'TEUPEN LEO spider lift'};
