// English adaptation of HANGCHA Forklift Fundamentals Training and Product Information Search Guide.
// Public product reference only. No internal network addresses, employee directory or private systems.
const product=(id,title,group,capacity,lift,config,ref,category,photo='')=>({id,title,group,capacity,lift,config,ref,category,photo});
export const trainingProducts=[
product('reach-a-standard','A Series standard rider reach truck','II','1.2–2.0 t','12.5 m','Standard rider, general warehouse use',12,'Reach trucks'),
product('reach-a-high-spec','A Series high-spec rider reach truck','II','1.2–2.0 t','12.5 m','High-spec rider configuration',12,'Reach trucks'),
product('reach-xc-lithium','XC Series dedicated lithium-ion reach truck','II','1.4–2.5 t','13 m','Dedicated lithium battery platform',12,'Reach trucks','reach'),
product('reach-a-ex','A Series explosion-protected reach truck','II','1.2–2.0 t','12.5 m','Explosion-protected rider configuration; verify hazardous-area certification, zone and local approvals',12,'Reach trucks'),
product('reach-a-stand-on','A Series stand-on reach truck','II','1.5–2.5 t','7 m','Stand-on operator configuration',12,'Reach trucks'),
product('reach-x-scissor','X Series scissor-fork reach truck','II','1.4–2.0 t','10.7 m','Unidirectional or bidirectional stand-on configuration',12,'Reach trucks'),
product('reach-x-double-scissor','X Series double-scissor-fork reach truck','II','1.4–2.0 t','10.7 m','Unidirectional or bidirectional stand-on configuration',12,'Reach trucks'),
product('stacker-mast-forward','Pedestrian mast-forward stacker','II','1.2 / 1.6 / 2.0 t','5.5 m','Pedestrian-operated forward mast',12,'Pallet stackers'),
product('stacker-scissor-platform','Scissor-fork stacker with folding platform','II','1.2 / 1.6 t','5.5 m','Pedestrian stacker with folding operator platform',12,'Pallet stackers'),
product('stacker-scissor-pedestrian','Scissor-fork stacker without platform','II','1.4 t','5.5 m','Pedestrian operation without platform',12,'Pallet stackers'),
product('picker-mini-02','Mini mid-level order picker','II','0.2 t','2.7 m','Europe and North America shown in reference',13,'Order pickers'),
product('picker-mid-05','Mid-level order picker','II','0.5 t','3.7 m','Europe and North America shown in reference',13,'Order pickers'),
product('picker-mid-10-enclosed','Mid-level enclosed order picker with auxiliary lift','II','1.0 t','4.5 m','Enclosed; European configuration shown',13,'Order pickers','picker'),
product('picker-mid-10-open','Mid-level open order picker without auxiliary lift','II','1.0 t','4.5 m','Open; European configuration shown',13,'Order pickers'),
product('picker-high-12-enclosed','High-level enclosed order picker with auxiliary lift','II','1.2 t','9.5 m','Enclosed; European configuration shown',13,'Order pickers'),
product('picker-high-12-open','High-level open order picker without auxiliary lift','II','1.2 t','9.5 m','Open; European configuration shown',13,'Order pickers'),
product('picker-high-136','High-level order picker','II','1.36 t','9.3 m','North American configuration shown',13,'Order pickers'),
product('stacker-a-person-down','A Series light-duty person-down three-way stacker','II','1.2 t','10 m','600 mm load centre; person-down turret configuration',14,'Very narrow aisle trucks','vna'),
product('stacker-x-person-up','X Series person-up three-way stacker','II','1.2–1.6 t','12 m','600 mm load centre; person-up configuration',14,'Very narrow aisle trucks'),
...[
['cbd12-amc1-i','CBD12-AMC1-I','1.2 t','Mini pallet truck'],
['cbd15-a2mc1','CBD15-A2MC1','1.5 t','Mini pallet truck'],
['cbd15-amc1-i','CBD15-AMC1-I','1.5 t','Mini pallet truck'],
['cbd20-amc1','CBD20-AMC1','2.0 t','Mini pallet truck'],
['cbd20-aec1-z3s','CBD20-AEC1/Z3S','2.0 t','Economy pallet truck'],
['cbd20-aec1-z3','CBD20-AEC1/Z3','2.0 t','Economy pallet truck'],
['cbd20-30-ac1-z3s-su','CBD20/30-AC1/Z3S-SU','2.0 / 3.0 t','Basic / standard pallet truck; full enclosure code SU'],
['cbd20-30-abc1-z3s-su','CBD20/30-ABC1/Z3S-SU','2.0 / 3.0 t','Basic / standard pallet truck; full enclosure code SU'],
['cbd20-30-ac1-z3s','CBD20/30-AC1/Z3S','2.0 / 3.0 t','Basic / standard pallet truck'],
['cbd20-30-abc1-z3s','CBD20/30-ABC1/Z3S','2.0 / 3.0 t','Basic / standard pallet truck'],
['cbd20-30-ac1-z3','CBD20/30-AC1/Z3','2.0 / 3.0 t','Basic / standard pallet truck']
].map(([id,model,cap,config])=>product(id,model+' electric pallet truck','III',cap,'Not specified',config+'; model designation retained as published. Confirm battery, controls and fork dimensions.',15,'Pallet trucks')),
product('qdd20-40-60-ac1-d2s','QDD20/40/60-AC1/D2S electric tugger','III','2 / 4 / 6 t towing class (confirm rated drawbar load)','Not applicable','Two tugger configurations illustrated under the same model code; verify exact variant',15,'Tow tractors','tow'),
...[
['ic-a','A Series','1 to under 4 t','Entry-level'],
['ic-a2','A2 Series','1.5 to under 5 t','Entry-level'],
['ic-xa','XA Series','5–10 t','Mid-range'],
['ic-x','X Series','1.5–10 t','Mid-range'],
['ic-x-2023','2023 X Series','1.5–10 t','Mid-range'],
['ic-xf','XF Series','1 to under 12 t','High-end'],
['ic-xf2-small','XF2 Series','1.5–3.5 t','High-end'],
['ic-xf2-large','XF2 Series','4 to under 5.5 t','High-end']
].map(([id,title,cap,segment])=>product(id,title+' internal-combustion forklift','IV/V',cap,'Not specified',segment+' mainstream range; confirm solid or pneumatic tyre, fuel and regional engine specification',16,'Diesel forklifts',id==='ic-x'?'diesel':'')),
...['a','x'].flatMap(series=>[
['12-16-600','12–16 t','600 mm'],['14-18-900','14–18 t','900 mm'],['16-18-1200','16–18 t','1200 mm'],['20-25-1200','20–25 t','1200 mm'],['28-35-1200','28–35 t','1200 mm'],...(series==='x'?[['38-48-1200','38–48 t','1200 mm']]:[])
].map(([id,cap,centre])=>product('ic-'+series+'-'+id,series.toUpperCase()+' Series heavy-duty IC forklift '+cap+' at '+centre,'IV/V',cap,'Not specified',centre+' load centre; '+(series==='a'?'mid- and entry-level':'mid- and high-end')+' heavy-duty range',17,'Heavy-duty forklifts'))),
];
export const platformRows=[
['AE','General-purpose, four-wheel','1–3.8 t','Large front / small rear wheels; indoor offset-weight design','Entry to mid-range'],
['X','General-purpose, four-wheel','1–10 t','Small tyres; indoor offset-weight design','Mid-range'],
['XF','General-purpose, four-wheel','2–3.8 t','Small tyres; indoor offset-weight design','High-end'],
['XC','Dedicated, four-wheel','1–8 t','Small tyres, indoor; alternative to conventional electric forklift','Medium and heavy duty'],
['XA','Dedicated, four-wheel','2–3.8 t','Large tyres, outdoor; alternative to internal combustion','Light duty'],
['XE','Dedicated, four-wheel','1.5–3.8 t','Large tyres, outdoor; alternative to internal combustion','Medium and heavy duty'],
['XH','Dedicated, four-wheel','2–48 t','Large tyres, outdoor; alternative to internal combustion','Heavy duty'],
['X','General-purpose, three-wheel','0.6–1.5 t','Compact electric platform','Entry-level'],
['A','General-purpose, three-wheel','1.3–2 t','Compact electric platform','Entry to mid-range'],
['XF','General-purpose, three-wheel','1.3–2 t','Compact electric platform','High-end'],
['XC','Dedicated, three-wheel','1.3–2 t','Compact dedicated platform','Mid to high-end']
];
export const classes=[
['I','Electric counterbalanced rider forklifts','Electric sit-on counterbalance trucks','/solutions/hangcha-forklifts/#class-one'],
['II','Electric narrow-aisle forklifts','Reach trucks, order pickers and three-way stackers','/solutions/hangcha-forklifts/class-ii/'],
['III','Electric pedestrian stackers and warehouse trucks','Pallet trucks and tuggers shown in the manufacturer overview','/solutions/hangcha-forklifts/class-iii/'],
['IV','Internal-combustion counterbalanced forklifts','Solid tyres','/solutions/hangcha-forklifts/class-iv-v/'],
['V','Internal-combustion counterbalanced forklifts','Pneumatic tyres','/solutions/hangcha-forklifts/class-iv-v/'],
['VI','Tuggers','Industrial towing vehicles','/solutions/hangcha-forklifts/#hangcha-tow'],
['VII','Rough-terrain forklifts','Equipment for uneven terrain','/solutions/hangcha-forklifts/#hangcha-rough'],
['Other','Other industrial vehicle types','Aerial work platforms, including the scissor lift illustrated in the reference','/solutions/aerial-work-platforms/']
];
export const codeTables=[
{title:'Forklift designation components',headers:['Position','Code','Meaning'],rows:[
['Forklift code','C','Forklift'],...Object.entries({P:'Counterbalanced',Q:'Reach truck',D:'Pallet stacker',C:'Side-loader',T:'Straddle',B:'Pallet truck',J:'Order picker',G:'High-level stacker',S:'Three-way stacker'}).map(([c,v])=>['Type',c,v]),
...Object.entries({C:'Diesel',Q:'Gasoline',Y:'LPG',QY:'Gasoline/LPG',D:'Battery'}).map(([c,v])=>['Power source',c,v]),
['Transmission/support','Unmarked','Mechanical transmission or four-point support (context-specific)'],['Transmission/support','D','Hydrodynamic'],['Transmission/support','J','Hydrostatic'],['Transmission/support','S','Three-point support'],['Structural configuration','Unmarked','Standard'],['Structural configuration','Ex','Explosion-protected'],['Structural configuration','B','Pedestrian'],['Structural configuration','S','Person-up'],['Structural configuration','M','Manually propelled']]},
{title:'Engine codes',headers:['Engine category','Code range','Meaning'],rows:[['Domestic engine','G1–G99; N1–N99','Sequential types'],['Imported engine','W1–W99; H1–H99','Sequential types; W/H can also denote certain domestic export engines']]},
{title:'Electronic control codes',headers:['Control system','Code sequence'],rows:[['GE','G1, G2, …'],['Zapi','Z1, Z2, …'],['Curtis','C1, C2, …'],['Danaher','D1, D2, …']]},
{title:'Specification suffix codes',headers:['Code','Component or configuration'],rows:[
['Unmarked','Localised TCM transmission'],['A','Nissin transmission'],['B / BN','Okamura new-generation transmission'],['F','HANGCHA new transmission'],['M','MS transmission'],['T','Railway-specific'],['Z','YQX5K5 domestic transmission'],['E','CN Fullpower transmission'],['N','Korea TNA transmission'],['Q','Forward-shift gearbox / forward-facing three-way truck'],['G','ZF transmission / domestic high-speed gearbox'],['D','Dual control levers'],['L','4L domestic mechanical transmission'],['I','India Stage III emissions designation (historical code, not current certification)'],['S','Stand-on'],['H','High performance / engine heater / hybrid power'],['J','Beijing emissions standard designation'],['C','Xichai transmission'],['K','Unite drive unit'],['Y','Permanent-magnet synchronous motor control']]},
{title:'Special-use and structural codes',headers:['Code','Special use or structure'],rows:[
['X','Container forklift (in-container work)'],['S','Stone handling'],['D','Low-headroom IC or e-commerce warehouse truck'],['C / CB','Solid-tyre forklift, narrow wheelbase'],['LT','Liquefied natural gas'],['L','Low-level or auxiliary-lift warehouse truck'],['Z','Rental truck'],['M','Mid-level'],['G (IC) / H (electric)','High-level'],['J','Scissor-fork'],['I / SI','Dedicated lithium battery'],['I','India-specific IC truck'],['F','Cold storage'],['DCZL','Battery rental'],['BZ','Slag raking'],['ZT','Narrow body'],['DZ','Bagged load'],['CT','Compressed natural gas'],['DL','Furnace-front-specific'],['GW','High-level truck'],['GY','High altitude'],['XP','Slope operation'],['YY','Fishery use'],['HM','Manual'],['SE','Semi-electric'],['SU','Full enclosure'],['Q','Pallet truck with towing facility'],['A','Corrosion-resistant'],['DM','Dual drive motors'],['W','Five-point support'],['SS','Three-way attachments'],['DL','Flue-gas duct'],['JC','Compact North American configuration'],['TP','Load pusher truck'],['SZ','Dual masts'],['H','Heavy duty'],['NA','North America'],['K','Open type'],['JD','Double scissor-fork'],['CZ','Weighing system'],['GT','High traversability']]},
{title:'Worked model examples',headers:['Model','Manufacturer training explanation'],rows:[
['CPQYD40-RW57','4 t gasoline/LPG counterbalance truck, hydrodynamic transmission, US GM 4.3 L gasoline engine W57 and gasoline/LPG changeover'],
['CPCD50-RXG24','5 t R Series IC counterbalance truck, hydrodynamic transmission, Luotuo LR4B3-24 (LR4108G) engine G24'],
['CPC50-RXG24','5 t R Series IC counterbalance truck, mechanical transmission, same Luotuo engine G24'],
['CBD20-AC1','2 t A Series electric pallet truck, first Curtis controller C1'],
['CBD20-AC1S-ISU','2 t A Series stand-on electric pallet truck, Curtis C1, lithium battery and full enclosure']
]}];
export const technicalRows=[
['Rated lifting capacity (m)','Maximum load at the specified load centre and applicable rated configuration. Standard examples: 0.5, 0.75, 1, 1.5, 2, 3, 4, 5, 8, 10, 12, 15, 16, 20, 25 and 32 t. Select a suitable higher rating when required; verify residual capacity.'],
['Load centre (C)','Horizontal distance from load centre of gravity to front face of vertical fork section. The training reference cites 500 mm for 1–3 t standard forklifts; verify each model.'],
['Rated load chart','Load geometry, position, mast height and attachments affect capacity. Read the vehicle capacity plate and manufacturer load chart; never exceed the approved residual rating.'],
['Right-angle stacking aisle width','Clear distance between obstacles needed for a forklift to turn 90 degrees and handle the specified load. Confirm pallet dimensions and clearances.'],
['Maximum lift height (Hmax)','Vertical distance from ground to top of horizontal fork section with mast upright and load raised to maximum on firm, level ground. Minimum fork height corresponds to fork thickness when resting on ground.'],
['Free lift travel','Fork height before the inner mast or backrest rises above the lowered outer mast. Adding or removing the backrest changes this value.'],
['Mast tilt angles (alpha / beta)','Forward and backward mast inclination relative to vertical.'],
['Fork dimensions (T × W × L)','Thickness, width and length. The source notes some 2 and 2.5 t masts may interchange while forks differ in thickness; confirm exact component compatibility.'],
['Vehicle length','Rear-most body point to the front face of the vertical fork section; excludes projecting fork length.'],
['Overall width','Distance between the outermost lateral points; essential for containers, entrances, narrow aisles and ship interiors.'],
['Load distance','Distance from front axle centreline to fork face; specialised masts or attachments alter load distance, residual capacity and aisle space.'],
['Travel speed, laden/unladen','Measured on firm level ground in forward and reverse. The training document cites historical regional reference speeds of 13 km/h electric and 20 km/h IC, not exceeding 28 km/h; not operating limits for India or modern model specifications.'],
['Lifting speed, laden/unladen','Rate at which load is raised; must allow safe control at height.'],
['Lowering speed, laden/unladen','Rate at which forks descend; a hydraulic cylinder throttle valve controls lowering speed.'],
['Gradeability, laden/unladen','Steepest rated slope at steady low speed on a dry firm surface, expressed as percent or degrees; IC performance depends on torque and transmission ratio. Not permission to operate beyond the approved manual.'],
['Minimum outside turning radius (Rmin)','Minimum distance from outermost vehicle point to turning centre at low speed, unladen with maximum steering angle.'],
['Wheelbase','Distance between front and rear axle centrelines; a longer wheelbase may improve comfort but affect turning.'],
['Track width','Distance between left and right wheel centrelines; wider track affects stability and rear turning envelope.'],
['Minimum ground clearance','Gap between lowest vehicle point and ground; measure at specified mast, axle or counterweight location and load condition.']
];
export const a2Rows=[
['Rated lifting capacity','kg','2000'],['Load centre','mm','500'],['Maximum lift height','mm','3000'],['Free lift','mm','160'],['Maximum laden lift speed','Source labels m/s','580 (unit inconsistent; confirm manufacturer datasheet)'],['Mast tilt forward/rear','degrees','6 / 12'],['Maximum unladen travel speed','km/h','19'],['Maximum laden gradeability / 2 km','%','20'],['Minimum turning radius','mm','2230'],['Minimum ground clearance, unladen','mm','105'],['Maximum drawbar pull, full load','N','21300; unladen not stated'],['Overall length','mm','3630 (source overall dimension, distinct from fork-face vehicle length)'],['Overall width','mm','1155'],['Overall height','mm','2120'],['Service weight, unladen','kg','2440 (inconsistent with axle totals; verify)'],['Axle load unladen front/rear','kg','1640 / 1800 (total 3440; verify)'],['Axle load full front/rear','kg','4815 / 625'],['Engine manufacturer','—','Zhejiang Xinchai Co., Ltd.'],['Engine model','—','4D29G31-007'],['Regional emissions designation','—','China III / Beijing IV (example only; not India compliance)'],['Rated power / speed','kW / r/min','36.8 / 2500'],['Maximum torque / speed','Nm / r/min','155 / 1700–1900'],['Front tyres / quantity','—','7.00-12-12PR / 2'],['Rear tyres / quantity','—','6.00-9-10PR / 2'],['Battery voltage / capacity','V / Ah','12 / 90']
];
export const trainingGuides=[
{id:'forklift-classification',title:'Forklift classes and applications',description:'ITA classes I–VII, HANGCHA platform comparisons and industrial applications.',keywords:'ITA classification classes forklift indoor outdoor automotive tobacco tyre paper chemical electronics ports e-commerce',kind:'classification'},
{id:'class-ii',title:'Class II electric narrow-aisle equipment',description:'Reach trucks, order pickers and three-way stackers with capacities and maximum lift heights.',keywords:'reach truck scissor fork picker stacker explosion protected VNA',kind:'II'},
{id:'class-iii',title:'Class III electric warehouse equipment',description:'Mini, economy and standard pallet trucks and tugger model designations.',keywords:'pallet CBD tugger QDD warehouse electric pedestrian',kind:'III'},
{id:'class-iv-v',title:'Class IV and V internal-combustion forklifts',description:'Mainstream and heavy-duty IC forklift series, load capacities and load centres.',keywords:'diesel LPG IC A2 XA XF2 solid pneumatic heavy duty',kind:'IV/V'},
{id:'model-number-guide',title:'HANGCHA forklift model numbering guide',description:'Model designation, engine and controller codes, specification suffixes, special-use codes and worked examples.',keywords:codeTables.flatMap(t=>t.rows.flat()).join(' '),kind:'codes'},
{id:'technical-specifications',title:'Forklift technical specifications and selection guide',description:'Understand rated capacity, load centre, lift height, aisle width, turning radius and the A2 example specification.',keywords:technicalRows.flat().join(' ')+' '+a2Rows.flat().join(' '),kind:'technical'},
{id:'product-information',title:'HANGCHA product information and technical support',description:'Request product manuals, videos, certifications, configuration details and discontinued-model assistance.',keywords:'manual catalogue training certification product information discontinued models replacement parts technical support',kind:'support'}
];
