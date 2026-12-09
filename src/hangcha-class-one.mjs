// English product data from HANGCHA R&D Class I Products Introduction, April 2024.
const root='https://www.hcforklift.com/product/detail/';
const spec=['Model / variant','Battery / configuration','Travel laden/unladen (km/h)','Gradeability laden (%)','Lift laden/unladen (mm/s)'];
const dual=['Lithium model','Lead-acid model',...spec.slice(1)];
const s=(id,title,range,power,use,source,pages,features,headers=[],rows=[],note='')=>({id,title,range,power,use,source:source?root+source:'',pages,features,headers,rows,note});
export const classOne=[
s('ae','AE Series four-wheel electric forklift','1.5–3.5 t','Lithium-ion / lead-acid','General-duty indoor handling','AE_series_1.5-3.5t_%28Li-Ion%29','4–5, 11, 17–22',[
'Small-tyre platform for general indoor electric-forklift duties. PMSM configurations reduce energy losses; the manufacturer motor comparison reports peak efficiency of 94% versus 90% for AC induction, and high-efficiency zone ratios of 91.33% versus 83.8%. These are motor test figures, not guaranteed whole-truck savings.',
'Front-mounted controller, oil tank and pump motor shorten hydraulic lines. Forward-opening hood, tool-free covers and accessible fluid-level inspection simplify servicing.',
'Rear battery removal: lead-acid supports lifting or fork extraction; lithium supports lifting only.',
'Controller designations: Y2 = permanent magnet synchronous motor system; J2 = HANGCHA full AC; D1/D2 = INMOTION semi-AC.'
],dual,[
['CPD15/18-AEY2-I; CPD15/18-AEJ2/D2-I; CPD15/18-AED1-I','CPD15/18-AEY2; CPD15/18-AEJ2/D2; CPD15/18-AED1','Li: 80 V / 125 Ah CATL; LA: 80 V / 220 Ah (Y2), 48 V / 420 Ah (J2/D2/D1)','Confirm / 14','15','280/430'],
['CPD20-AEXY2-I; CPD20-AEXJ2/D2-I; CPD20-AEXD1-I','CPD20-AEXY2; CPD20-AEXJ2/D2; CPD20-AEXD1','Li: 80 V / 125 Ah CATL; LA: 80 V / 220 Ah (Y2), 48 V / 420 Ah (J2/D2/D1)','Confirm / 14','15','280/430'],
['CPD20/25-AEY2-I; CPD20/25-AEJ2/D2-I; CPD20/25-AED1-I','CPD20/25-AEY2; CPD20/25-AEJ2/D2; CPD20/25-AED1','Li: 80 V / 202 Ah CATL; LA: 80 V / 300 Ah (Y2), 48 V / 640 Ah (J2/D2/D1)','14/14','15','280/430'],
['CPD30/35-AEY2-I; CPD30/35-AEJ2/D2-I; CPD30/35-AED1-I','CPD30/35-AEY2; CPD30/35-AEJ2/D2; CPD30/35-AED1','Li: 80 V / 271 Ah CATL; LA: 80 V / 400 Ah (Y2), 48 V / 480 Ah (J2/D2/D1)','Confirm / 14','15','280/430']
],'The source prints ambiguous laden speeds of 1.35 and 1.4 km/h in two model groups; confirm with the manufacturer. The 3 t comparison separately lists 14/14 km/h for CPD30-AEY2-I.'),
s('x-four','X Series four-wheel electric forklift','1–10 t','Mainly lead-acid; lithium options','Indoor handling and narrow warehouses','X_series_1.0-3.5t_%28Four_wheel_%29','4–5, 12, 23–28',[
'Compact chassis; improved travel and lifting performance compared with the earlier A Series.',
'Reduced front overhang, longer wheelbase and raised steering-axle pivot; shock blocks, tapered roller bearings and larger steering cylinders improve steering-axle durability.',
'Open footplate, large grab handles, enclosed console and underfloor tilt cylinder; reported 5–8% more legroom. Integrated storage and USB port.',
'Standard battery lifting with 150 mm lower baffle; optional side-fork or side-pull extraction.',
'J2/J4 = HANGCHA full AC; C4 = CURTIS full AC; D2 = INMOTION full AC.'
],dual,[
['CPD10/15/18-XJ2/J4/C4/D2-I; CPD20-XXJ2/J4/C4/D2-I','CPD10/15/18-XJ2/J4/C4/D2; CPD20-XXJ2/J4/C4/D2','Li: CATL standard, EVE optional; LA: model-specific','17/17.5','20','450/650'],
['CPD20/25-XJ2/J4/C4/D2-I; CPD25-XLJ2/J4/C4/D2-I; CPD30/35-XJ2/J4/C4/D2-I','CPD20/25-XJ2/J4/C4/D2; CPD25-XLJ2/J4/C4/D2; CPD30/35-XJ2/J4/C4/D2','Li: CATL standard, EVE optional; LA: model-specific','17/17.5','20','380/600'],
['CPD40/45-XC4/D2-I; CPD50-XXC4/D2-I; CPD50-XC4/D2-I','CPD40/45-XC4/D2; CPD50-XXC4/D2; CPD50-XC4/D2','Li: 80 V / 542 Ah CATL; LA: 80 V / 600 Ah (4 t), 700 Ah (4.5–5 t)','16.5/16.5','17','330/475'],
['CPD60/70/80-XC4-I; CPD80-XLC4-I; CPD90/100-XC4-I','CPD60/70/80-XC4; CPD80-XLC4; CPD90/100-XC4','Li: CATL standard, EVE optional; LA: model-specific','15/15.5','16','340/390']
],'The separate 3 t A/X example reports fork-face length 2505/2487 mm, width 1265/1235 mm, turning radius 2230/2195 mm, load distance 475/454 mm, wheelbase 1625/1660 mm, travel 14/14 versus 16.5/17.5 km/h, lift 250/400 versus 320/550 mm/s and gradeability 13% versus 20%. These are comparison examples, not universal values.'),
s('xc-2023','XC Series 2023 four-wheel lithium forklift','1.5–3.8 t','80 V lithium-ion; AC or PMSM','High-performance indoor handling','XC_Series_4-W_Electric_Forklift_Truck_With_Lithium_Power_1.5-3.8t_%28PRO%29','4–5, 13, 29–43',[
'Basic and H high-performance variants at 2–3.5 t; short 2 t and 3.8 t variants introduced. Y2 denotes PMSM and D2 denotes AC.',
'Up to 20 km/h travel; reported 4% reduction in turning radius relative to prior XC. Illustrated 3.5 t example: 1650 mm wheelbase, 2495 mm fork-face length, 1298 mm width, 2190 mm turning radius.',
'Lower centre of gravity, shorter load distance and standard cornering-speed reduction. Confirm residual capacity at height.',
'Ratchet handbrake, elevated steering wheel, floating seat, repositioned colour display and larger boarding step. Optional adaptive steering-pump control and electronic parking brake.',
'Load-sensing multi-way valve improves fine control; manufacturer reports 15% reduction in steering effort.',
'Integrated cast steering axle, tapered roller bearings and steering cylinder increased from 70 to 80 mm. Gearbox design torque 5600 Nm; compatible with XE gearbox subject to ratio.',
'Optional quick-change battery; battery interchangeability with XE subject to exact configuration.'
],spec,[
['CPD15/18-XCY2-SI; CPD15/18-XCD2-SI; CPD20-XCXY2-SI; CPD20-XCXD2-SI','80 V / 173 Ah CATL; HANGCHA optional','16/17','15','360/500'],
['CPD20/25-XCY2-SI; CPD20/25-XCD2-SI','80 V / 228 Ah CATL; HANGCHA optional','16/17','15','350/460'],
['CPD20/25-XCY2H-SI; CPD20/25-XCD2H-SI','80 V / 302 Ah CATL; HANGCHA optional','19/20','20','500/600'],
['CPD30/35-XCY2-SI; CPD30/35-XCD2-SI','80 V / 302 Ah CATL; HANGCHA optional','16/17','15','350/460'],
['CPD30/35-XCY2H-SI; CPD30/35-XCD2H-SI','80 V / 456 Ah CATL; HANGCHA optional','19/20','20','450/550'],
['CPD38-XCY2-SI; CPD38-XCD2-SI','80 V / 456 Ah CATL; HANGCHA optional','16/17','15','350/460']
],'AC variants were described as expected in mid-2024. The 3 t comparison differs from the individual H lift-speed table; confirm the current model datasheet.'),
s('xc-heavy','XC Series heavy-duty four-wheel lithium forklift','6–10 t','96 V lithium-ion; AC or PMSM','High-capacity industrial handling','XC_Series_4-W_Electric_Forklift_Truck_With_Lithium_Power_6.0-10t_%28PRO%29','44–56',[
'Compact high-capacity platform; independent cooling ducts and separate controller cooling.',
'Illustrated manufacturer comparison: travel 17/19 km/h, lift 320/450 mm/s and gradeability 16/25% laden/unladen.',
'96 V / 684 Ah XC 8 t test: 5.63 hours; XP 8 t with optional 813 Ah: 5.83 hours. Actual runtime depends on duty.',
'Loaded rear axle share in cited tests: 11.59% for 7 t and 11.21% for 8 t.',
'Lower colour display with operator viewing and administrator adjustment, improved step height and extended armrest.',
'Double-door charging port; optional dual-gun charging, standard quick-change battery with REMA connector.',
'Tool-free counterweight-cover removal and wide-opening hood provide hydraulic and electrical access. Cold-storage and rain testing reported; confirm permitted environmental ratings.'
],['Model','Motor','Battery at 96 V','Rated range'],[
['CPD60/70/80-XCY2-SI','PMSM','684–906 Ah','6–8 t'],
['CPD60/70/80-XCD4-SI','AC','684–906 Ah','6–8 t'],
['CPD80-XCLY2-SI; CPD90/100-XCY2-SI','PMSM','906–1208 Ah','Large 8–10 t'],
['CPD80-XCLD4-SI; CPD90/100-XCD4-SI','AC','906–1208 Ah','Large 8–10 t']
],'The 2024 presentation listed planned launch dates, not proof of current stock. Confirm model and battery availability.'),
s('xa-iii','XA Series third-generation lithium forklift','2–3.8 t','80 V lithium-ion; PMSM','Outdoor general-duty alternative to IC trucks','XA_III_Series_Electric_Forklift_Truck_with_Lithium_Power','4–5, 14, 57–64',[
'Third-generation 2024 design improves travel and lift performance relative to the second generation.',
'Integrated hydraulic tank and chassis improve strength and heat dissipation. Transmission shares XE hardware; optional electronic parking brake.',
'HC40D-HC 4-inch instrument: 30 monitoring points, 22 adjustable parameters and 44 fault-code interpretations; prior 2.8-inch D28C: 8 monitoring points and 9 adjustments.',
'XE interchangeability listed for mast, transmission, steering axle, hydraulic group, instrument and accelerator; not lithium battery or controller hardware.',
'XA second-generation interchangeability listed for steering axle, hydraulics and controller hardware; not mast, transmission, instrument, pedal or battery. Built-in charger now optional. Confirm exact part numbers.'
],['Model','Rated capacity','Standard battery','Optional capacities','Motor'],[
...['20','25','30','35','38'].map((n,i)=>['CPD'+n+'-XA J4-I',['2.0','2.5','3.0','3.5','3.8'][i]+' t','80 V / 230 Ah',i<2?'160, 205, 280, 304, 410, 460 Ah':'160, 205, 280, 304, 410, 460, 560, 608 Ah','PMSM'])
],'3 t second/third-generation example: service mass 4140/4080 kg; load distance 482.5/477.5 mm; travel 12/13 to 14/15 km/h; lift 290/400 to 400/500 mm/s; gradeability 15% to 18%; turning radius 2375/2400 mm; loaded front/rear axle weights 6430/740 to 6260/830 kg; maximum optional battery 460 to 608 Ah; drive motor 14.5 to 15 kW and lift motor 16 to 24 kW. Earlier history: 2022 CPD30/35-AL J2-IL, 80 V / 202 Ah standard, 302 Ah optional, AC; 2023 CPD30/35-XA J4-IL (3.8 t row repeats CPD35 in source), 80 V / 230 Ah standard, 160/205/304/410/460 Ah options, PMSM.'),
s('xe','XE Series lithium-powered electric forklift','1.5–5 t','80 V lithium-ion','Outdoor medium- to heavy-duty handling','XE_Series_Electric_Forklift_Truck_With_Lithium_Power_1.5-3.8t','4–5, 15, 65–77',[
'IC-style mast, steering axle and tyres. H denotes high-performance; H1 enhanced version adds battery capacity and reinforced mast/steering axle.',
'4–5 t adopts IC mast, drive axle and steering axle with cushioning.',
'Updated lifting potentiometer improves fine motion and demand-based hydraulic supply. Optimised accelerator/steering response, lowered pedal and semi-surround seat with belt switch.',
'Optional electronic parking brake and side battery removal.',
'Manufacturer reports low-temperature testing to -30°C, IPX4 rain protection and 300 mm water-depth testing; confirm actual permitted environmental limits.',
'2024 lifting improvements: 2–3 t examples 290/400 to 400/500 mm/s; 3.5–3.8 t examples 290/350 to 350/440 mm/s; lift motor 16 to 24 kW.',
'Loaded rear axle share in tests: 3 t standard 12.4%, enhanced 12.9%; 3.5 t standard 11.8%, enhanced 12.3%; 5 t at 500 mm load centre 11.8%.'
],spec,[
['CPD15/18-XEY2-SI; CPD20-XEXY2-SI','EVE 80 V / 160 Ah; CATL optional','15/15','18','300/430'],
['CPD20/25-XEY2-SI; CPD30/35/38-XEY2-SI','EVE 80 V / 230 Ah; CATL optional','14/15','18','400/500'],
['CPD20/25-XEY2H-SI; CPD30/35/38-XEY2H-SI','EVE 80 V / 304 Ah; CATL optional','17/18','20','400/500'],
['CPD30/35/38-XEY2H1-SI','EVE 80 V / 460 Ah; CATL optional','Confirm','Confirm','Confirm'],
['CPD40/45-XEY2-SI; CPD50-XEXY2-SI; CPD50-XEY2-SI','EVE 80 V / 460 Ah; CATL optional','19/19','17','450/550']
],'The 3 t example on page 15 refers to a 4.5 m lift and loaded axle figure of 960 kg, not a universal mast limit. The source lists different lift speeds for certain configurations; confirm the current load chart.'),
s('xh','XH Series high-voltage lithium forklift','2–48 t','High-voltage lithium-ion','Outdoor high-temperature and heavy-duty operations','XH_series_high-voltage_lithium_battery_forklift_12-18t','4–5, 16, 78–85',[
'High-voltage counterbalance range with water-cooled motor/controller and air- or water-cooled batteries; the wider family includes empty container handlers and reach stackers.',
'High-voltage interlock, insulation detection, shielded cables and maintenance power-off switch; optional automatic fire suppression.',
'3.5 t comparison example: 21/21.5 km/h travel, 445/525 mm/s lift and 22% laden gradeability, distinct from the 3 t comparison.',
'Voltage examples 309 V, 541 V and 618 V. Air-cooled battery by Pengcheng New Energy; water-cooled standard box by CATL in the presentation.',
'Water-cooled lithium batteries for 4–10 t water-cooled variants and 12–48 t range. Manufacturer reports 1–1.5 hour charging under stated conditions; 1C chargers for 4–18 t and 20–48 t, the latter supporting dual-gun charging. Actual charging time varies.',
'Water cooling controlled at 10–30°C; low-temperature heating at -30°C shown. Verify configuration limits.',
'IC-derived load-bearing components, vehicle-grade PMSM and IP67 system protection; 2–10 t parallel layout, 12–48 t T-shaped layout, Kessler axle listed for 18–48 t.',
'Spray, water-depth, cold-storage, vibration and thermal-balance tests are described; these are test conditions, not permission to exceed rated limits.'
],['Model','Rated capacity (t)','Motor/controller cooling','Battery cooling'],[
...['20','25','30','35','38'].map((n,i)=>['CPD'+n+'-XY2G-SI24',['2','2.5','3','3.5','3.8'][i],'Water','Air']),
...['40','45','50','60','70','80','90','100'].flatMap(n=>[['CPD'+n+'-XHY2G',String(Number(n)/10),'Water','Air'],['CPD'+n+'-XHY2G-W',String(Number(n)/10),'Water','Water']]),
['CPD50-XHXY2G','5 at 500 mm','Water','Air'],['CPD50-XHXY2G-W','5 at 500 mm','Water','Water'],['CPD80-XHLY2G','8 at 900 mm','Water','Air'],['CPD80-XHLY2G-W','8 at 900 mm','Water','Water'],
...['120','140','160','180'].map(n=>['CPD'+n+'-XHXL2G',String(Number(n)/10)+(n==='120'?'':' (compact)'),'Water','Water']),
...['140','160','180','200','250'].map(n=>['CPD'+n+'-XHL2G',String(Number(n)/10),'Water','Water']),
...['280','300','320','350','380','400','460','480'].map(n=>['CPD'+n+'-XHJG',String(Number(n)/10),'Water','Water'])
],'Cooling data and capacities from page 79. Load-centre designations are retained. Manufacturer energy-saving and fastest-charge claims are configuration-specific.'),
s('xf-four','XF Series four-wheel electric forklift','2–3.8 t','Electric; battery on enquiry','Small-tyre indoor range','','4–5',['The overview positions XF as a benchmark-oriented small-tyre electric series.'],[],[],'Overview only: the presentation does not provide a separate XF four-wheel model table.'),
s('x-three','X Series three-wheel electric forklift','0.6–1.5 t','Electric','Elevators and compact spaces','X_series_0.6-1.0t','6–7',['Compact three-wheel layout for restricted space, elevators and floor-to-floor handling. The linked manufacturer photograph represents the 0.6–1.0 t subgroup.'],[],[],'Overview only: no detailed model table is provided.'),
s('a-three','A Series three-wheel electric forklift','1.3–2 t','Electric','Narrow passageways, floors and cold storage','A_series_1.3-2.0t','6–7',['Compact layout for narrow aisles and restricted areas. Confirm cold-store specification and floor loading.'],[],[],'Overview only: no detailed model table is provided.'),
s('xc-three','XC Series three-wheel lithium forklift','1.3–2 t','Lithium-ion','Compact high-performance handling','XC_Series_3-Wheel_Electric_Forklift_Truck_With_Lithium_Power','6–7',['The overview describes higher performance, smaller size and larger operator space compared with A Series.'],[],[],'Overview only: no detailed model table is provided.'),
s('xf-three','XF Series three-wheel electric forklift','1.3–2 t','Electric','Compact indoor handling','','6–7',['Benchmark-oriented three-wheel electric forklift; confirm configuration, battery and load chart.'],[],[],'Overview only: no detailed model table is provided.')
];
export const comparisonHeaders=['Specification','AE CPD30-AEY2-I','X CPD30-XC4-I','XC CPD30-XCY2-SI','XC CPD30-XCY2H-SI','XA CPD30-XAJ4-I','XE CPD30-XEY2-SI','XE CPD30-XEY2H-SI','XH CPD30-XY2G-SI24'];
export const comparisonRows=[
['Length to face of forks (mm)','2587','2561','2498','2498','2680','2665','2665','2645'],
['Overall width (mm)','1241','1235','1298','1298','1240','1225','1225','1225'],
['Turning radius (mm)','2380','2230','2190','2190','2375','2350','2420','2420'],
['Service weight (kg)','4230','4370','4620','4620','4260','4250','4440','4570'],
['Travel laden/unladen (km/h)','14/14','17/17.5','16/17','19/20','14/15','14/15','17/18','21/21.5'],
['Gradeability laden (%)','15','20','15','20','18','18','20','20'],
['Drive motor S2 60 min (kW)','11','18','17','20','15','15','16','20'],
['Lift motor S3 15% (kW)','8','21','23','26','24','24','24','24']
];
