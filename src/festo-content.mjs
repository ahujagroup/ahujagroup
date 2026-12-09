// Product scope and resources based on Ahuja Group's original FESTO solution page.
export const festoRoot='/solutions/pneumatic-automation/';
export const festoSource='https://ahujagroup.in/industrial-solutions/festo/';
export const festoPhone='+91 70235 40310';
export const festoCertificate='https://ahujagroup.in/wp-content/uploads/2025/06/pdf-2025-Festo-Authorised-Dealer-Certificate.pdf';
export const festoCertificateImage='https://ahujagroup.in/wp-content/uploads/2025/06/pdf-2025-Festo-Authorised-Dealer-Certificate_page-0001-scaled.jpg';
const F=(id,title,desc,series,selection,resources=[],legacy='')=>({id,title,desc,series,selection,resources,legacy});
export const festoFamilies=[
 F('actuators','Actuators','Pneumatic, servo-pneumatic and electromechanical linear and semi-rotary motion for factory automation.',['ADVU compact cylinders','ADN and ADN-S compact cylinders','DSBC and DNC standard cylinders','DSNU and DSNU-S round cylinders','Guided cylinders','Rodless cylinders','Rotary actuators','EGSL linear actuators'],['Bore, stroke, force and speed','Mounting and end-position sensing','Operating pressure, duty and cushioning'],[7,16,17,21,22],'festo-actuators'),
 F('compressed-air-preparation','Compressed air preparation','Individual air-treatment devices and assembled service units for machinery and pneumatic installations.',['Filters','Pressure regulators','Lubricators','FRL assemblies','LFR units','MS series and MS2-B','Filter regulators'],['Required air quality, filtration grade and flow','Inlet and regulated outlet pressure','Condensate removal and maintenance access'],[24,27,30,31],'festo-air-preparation'),
 F('control-technology-and-remote-i-o','Control technology and remote I/O','Industrial controllers, decentralised I/O and electrical peripherals for standard and selected hazardous-area applications.',['CPX','CPX-E','Remote I/O','Control cabinet systems','AP communication technology'],['Fieldbus protocol and I/O count','Control architecture and power supply','Environmental rating and applicable hazardous-area approvals'],[8,10,23]),
 F('function-specific-systems','Function-specific systems','Application-oriented joining and assembly systems combining software, controller and configured hardware.',['Joining technology','Application software','Controller and suitable hardware'],['Joining process, workpiece and force profile','Control interface and process monitoring','System validation and cycle time'],[7,8,14,15]),
 F('grippers','Grippers','Handling components for machine tools, assembly and precision electronics.',['Industrial grippers','Micro-gripping equipment','Application-specific handling'],['Workpiece mass, geometry and grip surfaces','Grip force and stroke','Cycle rate and environment'],[14,15]),
 F('industrial-robots','Industrial robots','Modular multi-axis handling using standard components, from pick-and-place to spatial gantries.',['Pick-and-place systems','Linear gantries','Three-dimensional gantries','Multi-axis handling'],['Payload, travel and axis arrangement','Positioning accuracy and cycle time','Installation envelope and safety integration'],[7,14,15]),
 F('motion-terminal','Motion Terminal','Digitally configurable pneumatic motion and valve functions.',['FESTO Motion Terminal','Modular electrical terminal CPX','Metal manifold rail','Semi in-line valves'],['Confirm valve configuration, pressure and communication interface','Verify actual flow and protection rating against selected product'],[8,10]),
 F('motors-and-servo-drives','Motors and servo drives','Electric motion components and controllers for industrial positioning.',['EMMS servo motors','EDSC stepper drives (source designation)','EMMT and EMMT-AS servo motors','EMTE series (source designation)','Servo and stepper motors','Motor and multi-axis controllers','EGSL linear actuators'],['Torque, speed, payload and travel','Motor/controller compatibility','Feedback, communication and safety requirements'],[7,14,15,25]),
 F('other-pneumatic-components','Other pneumatic components','Complementary pneumatic hardware for application-specific assemblies, including joining-system components where required.',['Pneumatic accessories','Application-specific hardware','Joining-system accessories'],['Connection type and operating medium','Pressure, flow and temperature','Compatibility with existing components'],[5,6,12,13]),
 F('sensors','Sensors','Detection and monitoring devices and accessories for industrial automation.',['Pressure sensors','Flow sensors','Position sensors and switches','Diagnostic sensors'],['Measuring range and accuracy','Output signal and electrical connection','Mounting and environmental protection'],[8,14,15]),
 F('services','Services','Commissioning and compressed-air or energy-efficiency service support.',['On-site commissioning','Remote commissioning','Compressed-air and energy-saving services','Technical selection and replacement support'],['Equipment, installation and project scope','Site access and operating conditions','Agree service scope and certification requirements'],[6]),
 F('software','Software','Engineering and application software with associated user documentation.',['Configuration software','Application software','User documentation'],['Product and controller compatibility','Software version and licence requirements','Commissioning workflow'],[7,8,10,14,15]),
 F('tubes-fittings-plugs-and-cables','Tubes, fittings, plugs and cables','Pneumatic and electrical connection products for equipment installation.',['QS and QSM push-in fittings','PUN-H tubing','PTFEN PTFE tubing','Pneumatic tubing and plugs','Electrical cables and connectors','Thread types'],['Tube outside diameter, thread and seal type','Medium, pressure and temperature','Cable length, connector and protection rating'],[5,6,12,13,26,29]),
 F('vacuum-technologies','Vacuum technologies','Vacuum generation, switching, control and gripping components.',['Vacuum generators','Vacuum-compatible valves','Vacuum switches','Vacuum grippers and accessories'],['Required vacuum level and flow','Workpiece surface and leakage','Grip arrangement and operating cycle'],[6,15]),
 F('valves-and-valve-terminals','Valves and valve terminals','Directional and universal valves, manual and mechanical valves, flow/pressure control and process valve assemblies.',['MFH and VUVG solenoid valves','VMPA valve platform (source names proportional valves; verify exact function)','VTUG and VTUX valve terminals','CPX terminal interface','VSNC NAMUR valves','VZXA angle seat valves','VZBE, VZBF and VZBD stainless steel ball valves','VZAF and VZAV butterfly valves','KVZB and KVZA process valve units','VFOE flow control','Shut-off, pressure-limiting and proportional valves'],['Valve function, ports and flow','Coil voltage, actuation and manifold interface','Operating pressure, process medium and approvals'],[1,2,3,4,10,11,18,20,23,28],'festo-valves')
];
export const festoPortfolio=[
 ['Pneumatic actuators','Compact, guided, rodless and rotary actuators, including ADVU.','actuators'],
 ['Electric drives','EMMS servo motors, EDSC drives and EGSL linear actuators.','motors-and-servo-drives'],
 ['Valves & terminals','VMPA platform, shut-off valves and manifold systems.','valves-and-valve-terminals'],
 ['Sensors','Pressure, flow, position and diagnostics.','sensors'],
 ['Air preparation','Filters, regulators and lubricators.','compressed-air-preparation'],
 ['Tubing & fittings','Connection products selected for pressure and medium.','tubes-fittings-plugs-and-cables']
];
export const motionSpecs=[['Flow rate','550 l/min'],['Supply voltage','24 V DC'],['Pressure range','−0.9 to 8 bar'],['Degree of protection','IP65'],['Valve arrangement','Semi in-line'],['Manifold','Metal manifold rail'],['Fieldbus interface','Modular electrical terminal CPX']];
const files=[
 ['VZXA angle seat valve','VZXA-Angle-seat-valve.pptx.Docu_.VZXA-Angle-seat-valve.pdf','515 KB'],
 ['VZBE, VZBF and VZBD stainless steel ball valves','VZBE-VZBF-and-VZBD-Ball-valves-in-stainless-steel.pdf','633 KB'],
 ['VZAF and VZAV butterfly valves','VZAF-VZAV-Butterfly-valves.pdf','992 KB'],
 ['VSNC standard NAMUR valve','VSNC-Standard-NAMUR-valve.pdf','575 KB'],
 ['Tubing and fitting combinations','Tubing-and-fitting-combinations.pptx.Docu_.Tubing-and-fitting-combinations.pdf','1 MB'],
 ['The Pneumatics Installation Guide','The-Pneumatics-Installation-Guide.pdf','24 MB'],
 ['Simplified Motion Series – customer presentation','Simplified-Motion-Series-Customer-Presentation.pptx.Docu_.Simplified-Motion-Series.pdf','3 MB'],
 ['Seamless Connectivity – from the workpiece to the cloud','Seamless-Connectivity-%E2%80%93-from-the-workpiece-to-the-cloud.pdf','7 MB'],
 ['Less is more','Less-is-more.pdf','955 KB'],
 ['Integrated control cabinet solutions with CPX-E and VTUG','Integrated-control-cabinet-solutions-with-CPX-E-and-VTUG.pdf','1 MB'],
 ['Five steps to your process valve units KVZB and KVZA','Five-steps-to-your-process-valve-units-KVZB-and-KVZA.pdf','641 KB'],
 ['Fittings','Fittings.pptx','2 MB'],
 ['Fitting thread types','Fitting-thread-types.pptx','451 KB'],
 ['Electric Automation Brochure','Electric-Automation-Brochure.pdf','15 MB'],
 ['Electric Automation Overview','Electric-Automation-Overview.pdf','8 MB'],
 ['DSNU, DSNU-S round cylinders','DSNU-DSNU-S-Round-cylinders.pptx','13 MB'],
 ['DSBC standard cylinder to ISO 15552','DSBC-to-ISO-15552-Standard-cylinder.pdf','570 KB'],
 ['Competency from a single source – media valves in factory automation','Competency-from-a-single-source-%E2%80%93-Media-valves-in-factory-automation.pdf','2 MB'],
 ['Better connected','Better-connected.pdf','2 MB'],
 ['Ball valves','Ball-Valves.pdf','3 MB'],
 ['ADN-S compact cylinder','ADN-S-Compact-Cylinder.pptx.Docu_.Compact-cylinder-ADN-S.pdf','1 MB'],
 ['ADN standard cylinders to ISO 21287:2012','ADN-standard-cylinders-to-ISO-21287-2012.pdf','399 KB'],
 ['VTUX valve terminal – platform for the future','08-VTUX-valve-terminal-platform-for-the-future.pdf','5 MB'],
 ['Filter regulators – overview poster','07-Filter-regulators-Overview-Poster.pdf','614 KB'],
 ['EMMT-AS servo motor','06-EMMT-AS-Servo-motor.pptx','3 MB'],
 ['PUN-H and QS tubing-fitting combination','05-PUN-H-and-QS-tubing-fitting-combination.pdf','448 KB'],
 ['Air preparation – basics poster','05-Air-preparation-Basics-Poster.pdf','637 KB'],
 ['VFOE highlights poster','04-VFOE-Highlights-Poster.pdf','1 MB'],
 ['PTFEN – PTFE polytetrafluoroethylene tubing','04-PTFEN-PTFE-polytetrafluoroethylene-tubing.pdf','354 KB'],
 ['MS2-B customer presentation','04-MS2-B-Customer-presentation.pptx','6 MB'],
 ['MS series components in focus – poster','02-MS-series-components-in-focus-Poster-1.pdf','775 KB']
];
export const festoDocs=files.map(([title,file,size],i)=>({id:i+1,title,file,size,type:file.endsWith('.pptx')?'PPTX':'PDF',url:'https://ahujagroup.in/wp-content/uploads/2025/07/'+file}));
export const festoVideos='3kdgfylO_wQ Yc7T8fgUp6w 8jXE7zh8pT8 MK8YXkCc00Q nhSQ9DxoBu4 GUi-lSj51JI sg749nhiSWQ qgeGAo-W1f0 ADYvrAMhjMY mf8F2QXhAiM qKDu0VqDlV4 j5lKnFuZg8U uEvbkkk7_bY RkO5lhN8bEw dkFraVxgXc0 8bne3enpYSc 4jlLrBsVDe0 FemHZylU_Uw A_SF65ssLCs 6PIgWiFp1q8 UYdSA5N6jmA YLcWZ7JiTE4 bYtn5mFG4Wg qkdLimfwldg XT6p2fgkcvk LAXHf4YpQOg Epz5LK2TqzE'.split(' ');
export const festoAwards=['FESTO Best Performer Sales Consistency Award 2026','FESTO Award of Excellence – Best Performer','FESTO Official Partner','FESTO Certificate of Recognition – 25 Years of Partnership','FESTO Certificate of Appreciation'];
export const festoFeatures=[
 ['Complete automation range','Pneumatics, electrics, sensors, servo drives and connected automation.'],
 ['Precision engineering','Compact and durable components selected for the operating duty.'],
 ['Energy efficiency and reliability','Select efficient air preparation, control and motion systems to reduce avoidable losses and downtime.'],
 ['Modular architecture','Scalable product platforms and flexible integration.'],
 ['Product-specific standards','Check ISO, CE, cleanroom and industry-specific conformity documentation for the selected product.']
];
export const festoApplications=['Automotive manufacturing','Food and beverage processing','Pharmaceuticals and biotechnology (cleanroom requirements where applicable)','Electronics and semiconductor automation','Packaging, printing and textile machinery','Medical and laboratory equipment, including dialysis and lab automation','Smart manufacturing and IIoT'];
export const whyFesto=[['Global technology','International automation technology and support network; the original page cites presence in 60+ countries.'],['Connected automation','Industry 4.0 and IIoT integration for appropriate products.'],['FESTO Didactic','Training and simulation for automation skills.'],['Quality and conformity','Engineering and product-specific standards and approvals.'],['Customised automation','Select components and systems for the application and local operating conditions.']];
export const whyAhuja=[['Authorised supply','Ahuja Group’s original site identifies its FESTO dealership. Refer to current certificate and confirm commercial coverage.'],['Technical selection','Application engineering and system design, including bore, stroke, mounting, coil voltage and accessories.'],['Stock and logistics','Jaipur stock and pan-India supply; confirm stock and dispatch before ordering.'],['Installation and after-sales','Commissioning, replacement identification and applicable warranty support.'],['Industrial experience','Group established in 1970; FESTO dealership added in 2000.']];
export const festoFaq=[
 ['Is Ahuja Group an authorised FESTO dealer?','Ahuja Group identifies itself as an authorised FESTO dealer/distributor in India and publishes its dealership certificate. Confirm current authorisation, supply scope and manufacturer warranty terms with our team.'],
 ['Which FESTO products does Ahuja Group supply?','Pneumatic cylinders (ADN, DSBC, DNC, DSNU), valves and terminals (MFH, VUVG, CPX), FRL units (LFR, MS), QS/QSM fittings, PU tubing, electric drives, EMMT/EMTE motors, grippers, sensors and process automation. See the product families for technical selection.'],
 ['Where can I buy FESTO products in Jaipur?','Contact the Ahuja Group city office at B-85, Bais Godam Industrial Area, Jaipur 302006, Rajasthan. Call +91 70235 40310 to request a quote.'],
 ['How do I find a FESTO dealer near me?','Contact Ahuja Group for Rajasthan and pan-India enquiries. Stock and delivery options depend on the selected item and destination.'],
 ['How long does delivery take?','The original site indicates same-day or next-day dispatch for stocked items and typically 3–10 working days for non-stocked catalogue items, subject to FESTO availability. Confirm lead time with your quotation.'],
 ['Do products carry a warranty?','Manufacturer warranty is subject to applicable FESTO terms, product eligibility and documentation. Confirm warranty coverage when ordering.'],
 ['Is technical selection support available?','Yes. Share cylinder bore, stroke, mounting, valve function, coil voltage, pressure and flow; the team can assist with FRL sizing and pneumatic circuit selection.']
];
export const festoSteps=[['Enquiry and specification','Provide the part number or application, component type, working pressure, bore, stroke, coil voltage and quantity. Verify compatibility and any proposed alternatives.'],['Stock and lead time','Confirm ready stock or procurement through FESTO India, delivery schedule and quantity. The published indicative dispatch windows are subject to availability.'],['Genuine product supply','Confirm official supply channel, packaging, documentation, traceability and applicable manufacturer warranty.'],['Post-supply support','Identify replacements and assist with technical issues and applicable warranty claims.']];
export const festoComparison=[['Authenticity','Official supply channel and product identity','Verify independently; authenticity may be uncertain'],['Manufacturer warranty','Confirm applicable manufacturer terms','Warranty eligibility may be limited or uncertain'],['Traceability','Part number, batch and documentation where available','Traceability may be incomplete'],['Technical support','Selection and specification assistance','Support varies by supplier'],['After-sales','Replacement and warranty assistance where applicable','Service arrangements vary'],['Plant risk','Correct selection and maintenance help reduce risk','Unverified or unsuitable components can increase failure risk'],['Price','Quoted commercial terms','Compare total cost and support, not just unit price'],['Authenticity documentation','Request applicable documentation','Availability varies']];
