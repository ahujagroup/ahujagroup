import { installSheetArtwork } from './stackeasy-sheet-artwork.mjs';
import articleBatch1 from './articles-1.mjs';
import articleBatch2 from './articles-2.mjs';
import articleBatch3 from './articles-3.mjs';
import { stackRoot, stackGroups, stackProducts, stackContact } from './stackeasy-content.mjs';
import { installStackArtwork } from './stackeasy-assets.mjs';
import { dingliRoot, dingliGroups, dingliModels, dingliScissorExamples, acBenefits, dingliContacts, dingliArtLabels } from './dingli-content.mjs';
import { importDingliArtwork } from './dingli-assets.mjs';
import { sourceImage, installTrainingArtwork, classOnePhotos, trainingPhotos, classPhotos, industryPhotos, originalDiagrams } from './hangcha-source-artwork.mjs';
import { trainingProducts, trainingGuides, platformRows, classes, codeTables, technicalRows, a2Rows } from './hangcha-training.mjs';
import { classOne, comparisonHeaders, comparisonRows } from './hangcha-class-one.mjs';
import { hangchaProducts, businessVerticals } from './hangcha-content.mjs';
import { importHangcha } from './hangcha-assets.mjs';
import { importOfficialCatalogue, hcOfficialCategories } from './hangcha-official-catalogue.mjs';
import { importCorporateArtwork } from './corporate-artwork.mjs';
import { companyHighlights, businessStrengths, awardGallery, associationArtworkPatterns, milestones, leadership, events, recognitions, associationNames, productFamilies, serviceDetails } from './expanded-content.mjs';
import { transparentLogo, quickAirLogo } from './logo-assets.mjs';
import { importCustomerLogos } from './customer-logos.mjs';
import { stackerSVG } from './stacker.mjs';
import { access, cp, mkdir, rm, writeFile, readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
const assetVersion=createHash('sha256').update(await readFile('src/site.css')).update(await readFile('src/site.js')).update(await readFile('src/cursor-effects.mjs')).update(await readFile('src/assets/cursor-fitting.webp')).update(await readFile('src/logo-assets.mjs')).update(await readFile('src/scroll-effects.mjs')).digest('hex').slice(0,12);
import {
  company, solutions, projects, facilities, organizations, clients, images, services, contacts, customerGroups,
} from './content.mjs';

const origin = 'https://www.ahujagroup.site';
const developerCredit = { '@type': 'Person', '@id': origin + '/#website-developer', name: 'Vijay Kumar' };
const creditText = 'Website Developer, Designer and Maintainer: Vijay Kumar.';
const name = company.name || 'Ahuja Group';
const launchDescription = 'Ahuja Group, Jaipur, India: TUFIT hydraulic fittings, HANGCHA forklifts, FESTO automation, DINGLI lifts, StackEasy equipment and industrial piping.';
const navigation = [
  ['Solutions', '/solutions/'],
  ['Projects', '/projects/'],
  ['Customers', '/customers/'],
  ['Services & Support', '/services/'],
  ['Company', '/company/'],
  ['Search', '/search/'],
];
const hangchaNewsPath='/news/hangcha-authorised-dealership/';
const hangchaNewsTitle='Authorised HANGCHA Dealer, Partner & Supplier in Jaipur, India';
const hangchaNewsDescription='Ahuja Group announces its authorised HANGCHA dealership based in Jaipur, Rajasthan, India, for forklifts and warehouse equipment enquiries.';
const hangchaNewsDate='2026-12-10';
// Add an approved, non-confidential certificate asset here only after receiving publication permission.
// Example configuration fields: file (relative to src/assets), title, issuer, scope, validity, allowDownload.
const hangchaAuthorisationCertificate=null;
const brandProfiles=[
  {
    "key": "tufit",
    "name": "TUFIT",
    "logo": "TUFIT",
    "role": "Hydraulic fittings manufacturer",
    "basis": "Ahuja Group's manufacturing history records TUFIT hydraulic fitting production since 1973.",
    "url": "/solutions/tufit-hydraulic-fittings/",
    "source": "https://www.tufit.com/",
    "sourceLabel": "TUFIT manufacturer website",
    "products": "Hydraulic and instrumentation tube fittings, adaptors, hose fittings and assemblies, tube clamps, seamless tubes and fluid conveyance components.",
    "applications": "Machine tools, industrial hydraulics, fluid power, OEM machinery, instrumentation and maintenance.",
    "selection": "Provide part number or drawing, tube outside diameter, thread and sealing standard, material, pressure, temperature, fluid and quantity. Verify the complete assembly rating and compatibility.",
    "questions": [
      [
        "Where are TUFIT hydraulic fittings manufactured?",
        "Ahuja Group manufactures TUFIT hydraulic fittings in Jaipur, Rajasthan. Manufacturing under the TUFIT name began in 1973."
      ],
      [
        "Can I request an equivalent hydraulic fitting?",
        "Send the original part number, connection standard, dimensions, material and working conditions. Equivalence must be checked technically before ordering."
      ],
      [
        "Where can I obtain technical catalogues?",
        "The TUFIT manufacturer website provides technical catalogues; contact our team for application-specific selection."
      ]
    ]
  },
  {
    "key": "festo",
    "name": "FESTO",
    "logo": "FESTO",
    "role": "Authorised dealer and automation partner",
    "basis": "Company records document the FESTO dealership from 2000 and official partner recognition.",
    "url": "/solutions/pneumatic-automation/",
    "source": "https://ahujagroup.in/industrial-solutions/festo/",
    "sourceLabel": "Published company dealership information",
    "manufacturer": "https://www.festo.com/",
    "products": "Pneumatic cylinders and actuators, directional valves, valve terminals, air preparation, vacuum technology, sensors, electric automation and motion control.",
    "applications": "Industrial automation, assembly, packaging, machine building and motion control.",
    "selection": "Provide FESTO part number, operating pressure, force, stroke, mounting, cycle rate, electrical interface and quantity as applicable.",
    "links": [
      [
        "Cylinders and actuators",
        "/solutions/festo-actuators/"
      ],
      [
        "Valves and valve terminals",
        "/solutions/festo-valves/"
      ],
      [
        "Air preparation",
        "/solutions/festo-air-preparation/"
      ]
    ],
    "questions": [
      [
        "Who is an authorised FESTO dealer in Jaipur?",
        "Ahuja Group is a FESTO dealer and automation partner in Jaipur; our dealership history and recognition are documented in company records."
      ],
      [
        "Can I enquire about replacement FESTO components?",
        "Provide the complete model or part number and operating conditions so our team can check the appropriate component and availability."
      ],
      [
        "What is needed to select a pneumatic cylinder or valve?",
        "For a cylinder, share force, stroke, pressure and mounting. For a valve, share function, flow, port size, actuation and voltage."
      ]
    ]
  },
  {
    "key": "hangcha",
    "name": "HANGCHA",
    "logo": "HANGCHA",
    "role": "Authorised dealer, business partner and supplier",
    "basis": "Ahuja Group's official partnership announcement records this relationship; the authorisation certificate will be published when supplied and approved.",
    "url": "/solutions/hangcha-forklifts/",
    "source": "/news/hangcha-authorised-dealership/",
    "sourceLabel": "Official company partnership announcement",
    "manufacturer": "https://www.hcforklift.com/",
    "products": "Electric, lithium-ion, diesel and LPG forklifts, reach trucks, pallet trucks, stackers, order pickers and warehouse equipment.",
    "applications": "Factory logistics, warehouses, loading areas, pallet movement and storage.",
    "selection": "Provide load weight and centre, lift height, aisle width, duty cycle, surface conditions, power preference and delivery location. Confirm model-specific capacity and availability.",
    "links": [
      [
        "Forklift classification",
        "/solutions/hangcha-forklifts/forklift-classification/"
      ],
      [
        "Technical specifications",
        "/solutions/hangcha-forklifts/technical-specifications/"
      ],
      [
        "Dealership FAQs",
        "/faq/#faq-hangcha"
      ]
    ],
    "questions": [
      [
        "Is Ahuja Group an authorised HANGCHA dealer?",
        "Yes. Ahuja Corporation Pvt. Ltd. is an authorised HANGCHA dealer, partner and supplier based in Jaipur, Rajasthan."
      ],
      [
        "How do I select a forklift for my warehouse?",
        "Share load dimensions, weight, lifting height, aisle width and duty cycle; our team will discuss suitable configurations."
      ],
      [
        "How can I obtain a forklift quotation?",
        "Contact our Jaipur team with the required model or operating requirements, quantity and delivery location."
      ]
    ]
  },
  {
    "key": "dingli",
    "name": "DINGLI",
    "logo": "Dingli",
    "role": "Authorised dealer and supplier of aerial work platforms",
    "basis": "The published company DINGLI page records appointment by Dingli AWP India Private Limited for sales, service and parts.",
    "url": "/solutions/aerial-work-platforms/",
    "source": "https://ahujagroup.in/industrial-solutions/dingli-aerial-work-platform/",
    "sourceLabel": "Published dealership certificate and product information",
    "products": "Electric and rough-terrain scissor lifts, articulating and telescopic boom lifts, vertical access equipment and stock pickers.",
    "applications": "Industrial maintenance, installation, construction and elevated personnel access.",
    "selection": "Provide working height, horizontal outreach, platform load, indoor or outdoor environment, ground conditions, access width, power and project duration.",
    "questions": [
      [
        "Who supplies DINGLI scissor lifts and boom lifts in Jaipur?",
        "Ahuja Group is an authorised DINGLI dealer and supplier based in Jaipur."
      ],
      [
        "Can I enquire about rental, purchase or financing?",
        "Our team can discuss purchase and rental-related requirements. Availability and financing or buy-back terms depend on the equipment and applicable programme approval."
      ],
      [
        "What is the difference between working height and platform height?",
        "Platform height is the elevation of the platform; working height includes the reach allowance used by the manufacturer. Compare both figures for the selected model."
      ]
    ]
  },
  {
    "key": "stackeasy",
    "name": "StackEasy",
    "logo": "StackEasy",
    "role": "Authorised material handling partner and supplier",
    "basis": "Ahuja Group's published StackEasy equipment page identifies the company as an authorised partner; company history records introduction of the range in 2002.",
    "url": "/solutions/material-handling/",
    "source": "https://ahujagroup.in/material-handling-equipment/",
    "sourceLabel": "Published company partnership and equipment information",
    "products": "Manual, semi-electric and electric stackers, pallet trucks, lift tables, trolleys, drum handling equipment, attachments, castors and spares.",
    "applications": "Pallet movement, goods handling, material positioning, factory stores and warehousing.",
    "selection": "Provide load weight, pallet size and entry, lifting height, aisle width, floor condition, travel distance and operating frequency.",
    "questions": [
      [
        "Where can I buy StackEasy pallet trucks and stackers?",
        "Ahuja Group is an authorised StackEasy partner and supplier in Jaipur."
      ],
      [
        "When should I select a manual or powered stacker?",
        "Consider operating frequency, travel distance, load, lift height and operator effort; check model-specific limits before selection."
      ],
      [
        "Can I enquire about wheels, attachments and spares?",
        "Yes. Provide the equipment code, dimensions, load and operating conditions for a compatibility and availability check."
      ]
    ]
  },
  {
    "key": "anest-iwata",
    "name": "ANEST IWATA",
    "logo": "Anest Iwata",
    "role": "Authorised air compressor dealer in Rajasthan",
    "basis": "Company records document the dealership from 2023 and published compressor dealership and sales recognition.",
    "url": "/solutions/air-compressors/",
    "source": "https://ahujagroup.in/industrial-solutions/anest-iwata-air-compressor/",
    "sourceLabel": "Published Rajasthan dealership information",
    "products": "Oil-free and lubricated screw, scroll and reciprocating air compressors, vacuum pumps, dryers, filters, spare parts and maintenance support.",
    "applications": "Manufacturing, process utilities, pneumatic equipment and compressed air systems.",
    "selection": "Provide required delivered airflow, pressure, duty cycle, air quality, electrical supply, operating environment and maintenance needs.",
    "links": [
      [
        "Screw compressor enquiries",
        "/solutions/anest-iwata-screw-compressors/"
      ]
    ],
    "questions": [
      [
        "Who is an authorised ANEST IWATA dealer in Rajasthan?",
        "Ahuja Group is an authorised ANEST IWATA dealer for Rajasthan, operating from Jaipur."
      ],
      [
        "How do I choose an oil-free or lubricated compressor?",
        "Assess process air-quality requirements, delivered flow, pressure, duty and total operating cost. Confirm the required treatment and filtration with the technical team."
      ],
      [
        "Can I enquire about compressor spares and AMC?",
        "Yes. Share the compressor model, serial number, operating hours, location and service requirements; scope and availability are confirmed per enquiry."
      ]
    ]
  },
  {
    "key": "quickair",
    "name": "QuickAir",
    "logo": "QuickAir",
    "role": "Authorised piping dealer and installation partner",
    "basis": "Published company records identify Ahuja Group as a QuickAir authorised channel partner and aluminium piping installation partner.",
    "url": "/solutions/quickair-aluminium-piping/",
    "source": "https://ahujagroup.in/quickair-aluminium-air-pipeline/",
    "sourceLabel": "Published QuickAir dealership information",
    "products": "Modular aluminium and stainless steel compressed air pipelines, compatible fittings, valves, manifolds, brackets and drainage accessories.",
    "applications": "Factory compressed air distribution, plant mains, machine drops and utility networks.",
    "selection": "Provide compressor flow, working pressure, network length, permitted pressure drop, layout, air quality and operating conditions. Confirm component ratings for the selected system.",
    "links": [
      [
        "Stainless steel piping",
        "/solutions/quickair-stainless-steel-piping/"
      ],
      [
        "Turnkey compressed air piping",
        "/solutions/compressed-air-piping/"
      ]
    ],
    "questions": [
      [
        "Is Ahuja Group an authorised QuickAir dealer?",
        "Yes. Ahuja Group is a QuickAir authorised channel partner and aluminium piping installation partner, as documented in its published company information."
      ],
      [
        "How do I select a compressed air pipeline diameter?",
        "Sizing depends on actual flow, pressure, length, fittings, acceptable pressure drop and future demand. Share the plant layout for engineering assessment."
      ],
      [
        "Can I enquire about installation and commissioning?",
        "Ahuja Group provides turnkey piping project enquiries including design, supply, installation, testing and commissioning."
      ]
    ]
  },
  {
    "key": "kpt",
    "name": "KPT",
    "logo": "KPT",
    "role": "Authorised Greentherm and Pneumato piping dealer",
    "basis": "Published company records identify the Greentherm and Pneumato PPR dealership, added in 2024.",
    "url": "/solutions/industrial-water-piping/",
    "source": "https://ahujagroup.in/kpt-ppr-pipe/",
    "sourceLabel": "Published KPT Greentherm dealership information",
    "products": "KPT Greentherm PPR water pipes and fittings, and KPT Pneumato piping for industrial compressed air networks.",
    "applications": "Chilled, hot and process water systems and suitable compressed air distribution networks.",
    "selection": "Provide fluid, flow, operating and design pressure, temperature, route, joining requirements and application. Select the correct brand system and manufacturer-rated components.",
    "links": [
      [
        "KPT Pneumato compressed air piping",
        "/solutions/kpt-pneumato-air-piping/"
      ]
    ],
    "questions": [
      [
        "Is Ahuja Group a KPT dealer in Jaipur?",
        "Yes. Ahuja Group is an authorised KPT dealer for Greentherm and Pneumato systems, as documented in its company records."
      ],
      [
        "What is the difference between Greentherm and Pneumato?",
        "Greentherm is offered for water piping applications and Pneumato for compressed air distribution. Use the system specified for the actual application and operating conditions."
      ],
      [
        "Can Ahuja Group supply and install PPR piping?",
        "Contact our engineering team for project-specific design, supply and installation scope."
      ]
    ]
  },
  {
    "key": "unipro",
    "name": "UNIPRO",
    "logo": "Unipro",
    "role": "Registered composite piping dealer",
    "basis": "Published company dealership records identify Ahuja Group as a registered Unipro dealer; the piping division was introduced in 2022.",
    "url": "/solutions/unipro-composite-piping/",
    "source": "https://ahujagroup.in/mlc-pipe-compressed-air/",
    "sourceLabel": "Published Unipro piping and dealership information",
    "products": "PneuAir aluminium-polyethylene multilayer composite pipes, compression fittings and compatible branch connections.",
    "applications": "Industrial compressed air distribution and compatible utility gas networks.",
    "selection": "Share medium, pressure, temperature, flow, pipe route, connection requirements and installation environment. Confirm application compatibility and ratings.",
    "questions": [
      [
        "Where can I enquire about Unipro composite pipes in Jaipur?",
        "Ahuja Group is a registered Unipro dealer operating from Jaipur."
      ],
      [
        "What is multilayer composite piping?",
        "The documented Unipro PneuAir range uses a multilayer construction with an aluminium barrier and compatible fittings."
      ],
      [
        "How do I select the correct composite pipe?",
        "Provide the medium, design conditions, flow and layout; select components according to current manufacturer ratings."
      ]
    ]
  },
  {
    "key": "crackamite",
    "name": "CRACKAMITE",
    "role": "Professional product enquiries and supply",
    "basis": "The existing Ahuja Group product page describes CRACKAMITE enquiries; no separate authorised dealership claim is made.",
    "url": "/solutions/crackamite/",
    "source": "https://www.crackamite.com/",
    "sourceLabel": "Manufacturer website",
    "products": "Non-explosive expansive demolition products and associated technical and safety documentation.",
    "applications": "Professional rock and concrete removal projects where appropriate.",
    "selection": "Contact the team and qualified professionals to assess site suitability, regulatory requirements and current manufacturer safety documentation.",
    "questions": [
      [
        "Where can I enquire about CRACKAMITE in Jaipur?",
        "Contact Ahuja Group's Jaipur team for product enquiries and current safety documentation."
      ],
      [
        "Where can I obtain current safety information?",
        "Request the manufacturer’s current technical documentation and safety data sheet before any professional use."
      ],
      [
        "Can suitability be confirmed from the website alone?",
        "No. Site conditions and professional assessment determine suitability; follow applicable safety requirements."
      ]
    ]
  },
  {
    "key": "industrial-epc",
    "name": "Industrial EPC",
    "role": "Engineering, supply and turnkey installation services",
    "basis": "The existing company project portfolio and service records document industrial piping and engineering activities.",
    "url": "/solutions/",
    "source": "/projects/",
    "sourceLabel": "Ahuja Group project portfolio",
    "products": "Industrial compressed air and water piping, engineering, equipment selection, procurement, installation, testing, commissioning and maintenance enquiries.",
    "applications": "Manufacturing facilities, utilities, industrial expansion, plant upgrades and distribution systems.",
    "selection": "Provide project location, layout, design requirements, scope boundaries, operating conditions, schedule and acceptance criteria.",
    "links": [
      [
        "Compressed air piping",
        "/solutions/compressed-air-piping/"
      ],
      [
        "Industrial water piping",
        "/solutions/industrial-water-piping/"
      ],
      [
        "Services and support",
        "/services/"
      ]
    ],
    "questions": [
      [
        "Does Ahuja Group provide turnkey industrial piping projects?",
        "Yes. Our engineering team handles design, supply, installation, testing and commissioning enquiries for industrial piping systems."
      ],
      [
        "Where can I review completed project references?",
        "Browse the existing project portfolio for applications and locations documented by Ahuja Group."
      ],
      [
        "What information is required for an EPC quotation?",
        "Provide the project scope, layout, utilities, operating conditions, schedule, site location and technical acceptance criteria."
      ]
    ]
  }
];
const tufitFamilies=[
  [
    "twin-ferrule-instrumentation",
    "Twin Ferrule Instrumentation Fittings",
    "Instrumentation compression connections",
    "https://www.tufit.com/product-range",
    "For instrument tubing, process measurement and sampling connections, check the tube outside diameter, wall, hardness and material against the selected fitting. Specify both end connections, the required body configuration and operating medium.",
    "Twin-ferrule connections use separate gripping and sealing elements. Use the manufacturer’s specified tube and assembly requirements rather than mixing ferrules and nuts between brands.",
    [
      "Tube size and wall thickness",
      "Tube material and condition",
      "Instrument port thread and configuration"
    ]
  ],
  [
    "single-ferrule-24-degree",
    "24° Single Ferrule & Weld Fittings",
    "ISO 8434-1 / DIN 2353",
    "https://www.tufit.com/24degree",
    "Flareless compression and weld connections for hydraulic tube routing. Select the required series, tube outside diameter, mating connection and geometry; weld variants require separate verification of the joining process.",
    "A 24° cone connection is not interchangeable with a 37° flare merely because the thread engages. Check series, sealing geometry and the exact part number.",
    [
      "Tube outside diameter and series",
      "Stud end and sealing form",
      "Straight, elbow, tee or weld configuration"
    ]
  ],
  [
    "hose-end-fittings",
    "Hydraulic Hose End Fittings",
    "Hose termination components",
    "https://www.tufit.com/product-range",
    "Identify the hose construction and bore before selecting a hose stem, ferrule and terminal connection. Provide hose manufacturer and series, end orientation and service conditions.",
    "Hose end fittings must form a compatible tested assembly with the selected hose. A nominal dash size alone does not establish crimp compatibility.",
    [
      "Hose bore and construction",
      "End connection type and angle",
      "Approved crimp or assembly specification"
    ]
  ],
  [
    "60-degree-cone",
    "60° Cone Connectors",
    "ISO 8434-6",
    "https://www.tufit.com/60-degree-cone-connectors",
    "For 60° cone connections, identify the sealing seat, swivel or fixed end and port thread. Discuss straight, elbow, branch and run tee options with the selection team.",
    "Check whether the joint seals on a cone, O-ring or a separate port seal. A matching BSP thread alone does not prove that the sealing faces are compatible.",
    [
      "Cone and thread dimensions",
      "Swivel versus fixed adaptor",
      "Sealing form and configuration"
    ]
  ],
  [
    "jic-37-degree",
    "37° JIC Flare Connectors",
    "ISO 8434-2 / SAE J514",
    "https://www.tufit.com/jic37degreeflare",
    "For JIC flare fittings, specify tube dimensions, flare geometry, end threads and whether the layout requires a union, reducer, bulkhead or stud connection.",
    "The flare seat is central to JIC sealing. Confirm it is a 37° system rather than a similar-looking 45° connection; verify metric or inch tube components.",
    [
      "Flare angle and tube size",
      "Mating end thread",
      "Union, reducer or bulkhead requirement"
    ]
  ],
  [
    "port-plugs",
    "Hydraulic Port Plugs",
    "Port closure and sealing",
    "https://www.tufit.com/port-plugs",
    "Identify the actual port specification and sealing surface before selecting a closure plug. Check the installation envelope, material and expected system conditions.",
    "Parallel-thread plugs typically require a specified sealing feature; taper-thread closures follow their own thread and sealing requirements. Do not select solely by thread diameter.",
    [
      "Port standard and thread",
      "Seal geometry and material",
      "Access and installation envelope"
    ]
  ],
  [
    "orfs-connectors",
    "O-Ring Face Seal (ORFS) Connectors",
    "ISO 8434-3",
    "https://www.tufit.com/o-ring-seal-connectors",
    "Select ORFS connections using the required tube or hose end, face seal size, mating port and layout. Confirm the seal compound is appropriate to the fluid and temperature.",
    "ORFS uses a face-sealing O-ring. Inspect the mating face and specify the correct seal rather than assuming an ordinary threaded fitting is compatible.",
    [
      "Face seal dimensions",
      "O-ring compound requirements",
      "Tube, hose or port end configuration"
    ]
  ],
  [
    "tube-pipe-clamps",
    "Tube & Pipe Clamps",
    "DIN 3015",
    "https://www.tufit.com/tube-clamps",
    "Choose clamps based on tube outside diameter, vibration, routing, mounting space and environmental exposure. Consider the required clamp arrangement and hardware.",
    "Light, heavy, twin and rail-mounted arrangements address different installation needs. Confirm mounting hardware, support requirements and clamp material for the site.",
    [
      "Tube or pipe outside diameter",
      "Light, heavy, twin or rail-mounted arrangement",
      "Mounting and environmental requirements"
    ]
  ],
  [
    "precision-pipe-adaptors",
    "Precision Pipe Fittings & Port Adaptors",
    "ANSI B16.11 product family",
    "https://www.tufit.com/precision-pipe-fittings",
    "Identify each end separately, including male or female thread, parallel or taper form, sealing method and required flow direction. Provide drawings for unusual geometries.",
    "An adaptor may join different thread systems, but the thread form and pressure capability of both connections must be checked. Avoid forcing incompatible threads.",
    [
      "Connection A and connection B",
      "Straight, elbow, tee or union geometry",
      "Port sealing and clearance"
    ]
  ],
  [
    "sae-hydraulic-flanges",
    "SAE Hydraulic Flanges",
    "Flanged hydraulic connections",
    "https://www.tufit.com/downloads",
    "Provide the mating flange interface, bolt pattern, nominal size, sealing arrangement and required port configuration for selection.",
    "Do not infer flange compatibility from nominal size alone. Check flange dimensions, mating hardware, seal and the pressure class of the exact assembly.",
    [
      "Mating flange drawing and size",
      "Bolt pattern and seal arrangement",
      "System pressure and installation clearance"
    ]
  ],
  [
    "hydraulic-valves",
    "Hydraulic Valves",
    "Fluid control and isolation",
    "https://www.tufit.com/hydraulic-valves",
    "Describe the circuit function, required flow, medium, connection ends and pressure conditions. Share the existing valve identification or schematic for replacement enquiries.",
    "Select by intended circuit function and rated conditions, not body size alone. Confirm flow direction, operating requirements and connection compatibility.",
    [
      "Circuit function and schematic",
      "Flow and operating pressure",
      "Port configuration and actuation"
    ]
  ],
  [
    "seals-washers",
    "Seals & Washers",
    "Hydraulic sealing components",
    "https://www.tufit.com/product-range",
    "Identify the mating fitting or port, dimensions, seal material and media exposure. Replacement seals should be selected against the specified joint design.",
    "Elastomer and metallic sealing components are not universal substitutes. Check fluid compatibility, temperature, compression and the condition of sealing surfaces.",
    [
      "Seal dimensions and joint design",
      "Fluid and temperature",
      "Material or original seal designation"
    ]
  ],
  [
    "hose-assemblies",
    "Hydraulic Hose Assemblies",
    "Flexible fluid conveyance",
    "https://www.tufit.com/product-range",
    "Provide hose length, bore, end connections, orientation, movement and routing. Identify operating and transient pressure, temperature and the conveyed fluid.",
    "The complete hose assembly is limited by its compatible components and installation conditions. Check bending, abrasion, routing and impulse requirements against manufacturer guidance.",
    [
      "Overall assembly length and end orientation",
      "Hose construction and service conditions",
      "Routing, movement and abrasion exposure"
    ]
  ],
  [
    "seamless-tubes",
    "Seamless Hydraulic & Instrumentation Tubes",
    "DIN 2391 / ASTM A106 Grade B / instrumentation ranges",
    "https://www.tufit.com/product-range",
    "Specify tube outside diameter, wall thickness, material grade, dimensional tolerances, required length and application. Confirm the applicable material standard and certification needs.",
    "Hydraulic tube fittings require compatible tubing dimensions and material properties. Do not substitute a pipe specification for an instrumentation tube without engineering review.",
    [
      "Outside diameter and wall thickness",
      "Material grade and certification",
      "Length, finish and end preparation"
    ]
  ],
  [
    "custom-fluid-conveyance",
    "Custom Fluid Conveyance Components",
    "Drawing-based enquiries",
    "https://www.tufit.com/product-range",
    "For non-standard fittings and connections, submit an engineering drawing, interface details, required material, quantities and applicable acceptance criteria.",
    "Custom manufacturing feasibility, tooling and validation requirements are confirmed by technical review before any quotation or production commitment.",
    [
      "Drawing and revision",
      "Material and tolerances",
      "Application, quantities and validation requirements"
    ]
  ]
];
const articleSlugs={hangcha:'hangcha-forklift-buying-guide',tufit:'tufit-hydraulic-fittings-selection',festo:'festo-pneumatic-electric-automation-guide',dingli:'dingli-scissor-boom-lift-selection',stackeasy:'stackeasy-material-handling-guide','anest-iwata':'anest-iwata-compressor-vacuum-guide',quickair:'quickair-compressed-air-piping-guide',kpt:'kpt-greentherm-pneumato-piping-guide',unipro:'unipro-composite-piping-guide',crackamite:'crackamite-professional-project-planning','industrial-epc':'industrial-epc-turnkey-piping-guide'};
const articleDate='2026-12-10';
const brandArticles=[...articleBatch1,...articleBatch2,...articleBatch3].map(a=>({...a,path:'/articles/'+articleSlugs[a.key]+'/',profile:brandProfiles.find(p=>p.key===a.key)}));
const articleByKey=key=>brandArticles.find(a=>a.key===key);
const articleWords=a=>[a.title,...a.sections.flat(),a.profile.role,a.profile.basis,a.profile.products,a.profile.applications,a.profile.selection,...a.profile.questions.flat()].join(' ').trim().split(/\s+/).length;
if(brandArticles.length!==brandProfiles.length||new Set(brandArticles.map(a=>a.path)).size!==brandProfiles.length||brandArticles.some(a=>!a.profile||!articleSlugs[a.key]||articleWords(a)<1000))throw Error('Incomplete article library or article below 1000 words');
const routes = [];
const seoPages = new Map();
const assets = new Set();
const htmlEntities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

const escape = (text) => String(text ?? '').replace(/[&<>"']/g, (char) => htmlEntities[char]);
const slugOf = (text) => String(text).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const slug = (item) => item.slug || slugOf(item.title || item.name);
const homePath = (kind, item) => `/${kind}/${slug(item)}/`;
const label = (item) => item.title || item.name;
const list = (values) => Array.isArray(values) ? values : values ? [values] : [];
const email = company.email || 'projects@ahujagroup.in';
const phone = company.phone || '+91 70235 40310';
const tel = (number) => `tel:${number.replace(/[^\d+]/g, '')}`;
const telephone = tel(phone);
const inquiry = `mailto:${email}?subject=${encodeURIComponent('Project enquiry | Ahuja Group')}`;
const enquiry = (type = 'project', context = '') => '/contact/?' + new URLSearchParams({ type, ...(context ? { context } : {}), ...(/^HANGCHA/i.test(context)?{interest:'HANGCHA'}:/^(DINGLI|TEUPEN)/i.test(context)?{interest:'DINGLI'}:{}) }) + '#enquire';
const hcEnquiry=(p='')=>'/contact/?'+new URLSearchParams({type:'equipment',interest:'HANGCHA',context:p?'HANGCHA – '+p:'HANGCHA forklift enquiry',...(p?{forklift:p}:{})})+'#enquire';
const sector = p => /railway|\brail\b/i.test(p.industry) ? 'Rail' : /\bports?\b/i.test(p.industry) ? 'Ports' : /pharma/i.test(p.industry) ? 'Pharmaceuticals' : 'Manufacturing';
const systemFor = p => solutions.find(s => s.slug === (p.category === 'Compressed Air' ? 'compressed-air-piping' : 'industrial-water-piping'));
const featuredProjects = ['kalyan-diesel-loco-shed', 'mankind-pharma', 'safari-manufacturing']
  .map((id) => projects.find((item) => item.slug === id)).filter(Boolean);

function paragraphs(values) {
  return list(values).filter(Boolean).map((value) => `<p>${escape(value)}</p>`).join('\n');
}

function imageFile(value) {
  const path = typeof value === 'object' && value !== null ? value.file || value.src || value.image : value;
  return typeof path === 'string' ? path.replace(/^\/?assets\//, '') : '';
}

function imagePath(value) {
  const file = imageFile(value);
  if (!file) return '';
  if (file.includes('..') || /^https?:/i.test(file)) throw new Error(`Expected a local image, received ${file}`);
  assets.add(file);
  return `/assets/${file}`;
}

function photo(value, alt, { priority = false, className = '' } = {}) {
  const path = imagePath(value);
  if (!path) return '';
  const description = typeof value === 'object' ? value.alt || alt : alt;
  return `<img${className ? ` class="${escape(className)}"` : ''} src="${escape(path)}" alt="${escape(description)}" ${priority ? 'fetchpriority="high" loading="eager"' : 'loading="lazy"'} decoding="async">`;
}

function button(text, href, variant = 'solid') {
  return `<a class="button button--${variant}" href="${escape(href)}">${escape(text)} <span class="arrow-icon" aria-hidden="true"></span></a>`;
}

function brand() {
  return `<a class="brand" href="/" aria-label="Ahuja Group home">${themeLogo(imagePath(images.logo),'Ahuja Group','brand-art',true)}</a>`;
}

function header(active) {
  return `
<header class="site-header">
  <div class="wrap header-inner">
    ${brand()}
    <div class="header-controls"><button type="button" class="theme-toggle" id="theme-toggle" aria-label="Switch to dark mode" aria-pressed="false"><span aria-hidden="true">☾</span><span class="theme-label">Dark</span></button><button class="nav-toggle" type="button" aria-expanded="false" aria-controls="main-navigation"><span>Menu</span><span class="menu-icon" aria-hidden="true"></span></button></div>
    <nav class="site-nav" id="main-navigation" aria-label="Main navigation">
      ${navigation.map(([title, href]) => href === '/solutions/' ? `<div class="nav-solutions"><a href="/solutions/"${active === href ? ' aria-current="page"' : ''}>Solutions</a><button type="button" class="solutions-toggle" aria-label="Browse solutions" aria-expanded="false" aria-controls="solutions-menu">▾</button><div class="nav-popover" id="solutions-menu"><a href="/solutions/crackamite/"><strong>CRACKAMITE</strong><span>Non-explosive demolition products</span></a><a href="/solutions/tufit-hydraulic-fittings/"><strong>TUFIT Hydraulic Fittings</strong><span>Tube fittings, hose assemblies, clamps and seamless tubes</span></a>${solutions.map(s=>`<a href="${homePath('solutions',s)}"><strong>${escape(s.title)}</strong><span>${escape(s.brand)} · ${escape(s.description)}</span></a>`).join('')}</div></div>` : `<a href="${href}"${active === href ? ' aria-current="page"' : ''}>${title}</a>`).join('\n')}
      ${button('Discuss a project', enquiry('project'))}
    </nav>
  </div>
</header>`;
}

function contactBand() {
  return `<section class="contact-band"><div class="wrap contact-inner"><div><p class="eyebrow">Talk to an engineer</p><h2>Discuss your industrial requirements</h2><p>Tell us about a new installation, equipment requirement or an existing system.</p></div><div class="contact-actions">${button('Get a quote', enquiry('project'))}${button('Request service', enquiry('service'), 'outline')}<a class="contact-email" href="${escape(telephone)}">${escape(phone)}</a><a class="contact-email" href="mailto:${escape(email)}">${escape(email)}</a></div></div></section>`;
}

function footer() {
  return `
<footer class="site-footer">
  <div class="wrap footer-grid">
    <div>${brand()}<p>Industrial piping, fluid conveyance, automation and equipment supply from Jaipur, India.</p><p>Serving industry since ${company.founded} · ${escape(company.certification)}</p><p><a href="/solutions/hangcha-forklifts/">Authorised HANGCHA dealer in Jaipur</a></p></div>
    <div><h3>Explore</h3><nav aria-label="Footer navigation"><ul>
      ${navigation.filter(([, href]) => href !== '/search/').map(([title, href]) => `<li><a href="${href}">${title}</a></li>`).join('\n')}
      <li><a href="/company/history/">Our Story</a></li>
      <li><a href="/india/">Industrial solutions across India</a></li>
      <li><a href="/articles/">Technical articles</a></li>
      <li><a href="/brands/">Brands &amp; dealerships</a></li>
      <li><a href="/resources/industrial-equipment-selection/">Equipment selection guide</a></li>
      <li><a href="/news/">Company news</a></li>
      <li><a href="/company/facilities/">Our Facilities</a></li>
      <li><a href="/contact/">Contact Ahuja Group</a></li>
      <li><a href="/search/">Search</a></li>
    </ul></nav></div>
    <div><h3>Solutions</h3><ul><li><a href="/solutions/tufit-hydraulic-fittings/">TUFIT hydraulic fittings</a></li><li><a href="/solutions/crackamite/">CRACKAMITE</a></li>${solutions.map(s=>`<li><a href="${homePath('solutions',s)}">${escape(s.title)}</a></li>`).join('')}${productFamilies.filter(p=>p.parent==='compressed-air-piping').map(p=>`<li><a href="/solutions/${p.slug}/">${escape(p.title)}</a></li>`).join('')}</ul></div><div><h3>Contact</h3><address>${escape(company.address)}</address><ul><li><a href="${escape(telephone)}">${escape(phone)}</a></li><li><a href="mailto:${escape(email)}">${escape(email)}</a></li><li><a href="${escape(company.whatsapp)}">WhatsApp</a></li><li><a href="/contact/">Office locations & directions</a></li></ul></div>
  </div>
  <div class="wrap footer-bottom"><span>© ${new Date().getFullYear()} ${escape(company.legalName || name)}</span><div class="footer-utilities"><button type="button" id="cookie-settings">Cookie preferences</button><a href="/privacy/">Privacy</a><a href="/company/awards/">Awards</a><a href="/company/events/">Events</a><a href="/downloads/">Downloads</a><a href="/faq/">FAQs</a><a href="/site-map/">Site map</a><a href="https://ahujagroup.in/disclaimer/">Disclaimer</a><a href="#top">Back to top</a></div></div>
</footer>`;
}

function sectionHead({ eyebrow, title, intro = '', action = '' }) {
  return `
<div class="section-head">
  <div>${eyebrow ? `<p class="eyebrow">${escape(eyebrow)}</p>` : ''}<h2>${escape(title)}</h2></div>
  ${intro || action ? `<div class="section-intro">${intro ? paragraphs(intro) : ''}${action}</div>` : ''}
</div>`;
}

function card(item, kind) {
  const isProject = kind === 'projects';
  const type = isProject ? 'project' : 'solution';
  const title = label(item);
  const overview = item.excerpt || item.description;
  return `
<a class="${type}-card" href="${homePath(kind, item)}"${isProject ? ` data-project-category="${escape(item.category)}" data-industry="${escape(sector(item))}"` : ''}>
  <div class="card-media">${photo(item.image, item.alt || title)}</div>
  <div class="${isProject ? 'project-copy' : 'card-copy'}">
    ${item.brand || item.category ? `<span class="card-label">${escape(item.brand || item.category)}</span>` : ''}
    <h3>${escape(title)}</h3>
    ${paragraphs(overview)}
    ${isProject ? '<small>System illustration</small>' : ''}
    <span class="card-arrow" aria-hidden="true"><span class="arrow-icon"></span></span>
  </div>
</a>`;
}

function cardGrid(items, kind) {
  return `<div class="${kind === 'projects' ? 'project' : 'solution'}-grid">${items.map((item) => card(item, kind)).join('\n')}</div>`;
}

function breadcrumbs(items) {
  return `<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a>${items.map(([title, href]) => `<span aria-hidden="true">/</span>${href ? `<a href="${href}">${escape(title)}</a>` : `<span aria-current="page">${escape(title)}</span>`}`).join('')}</nav>`;
}

function pageHero({ title, eyebrow, intro, trail, action = '', logoEntries = [] }) {
  return `
<section class="page-hero${logoEntries.length?' page-hero--solution':''}">
  <div class="wrap">
    ${breadcrumbs(trail)}
    <p class="eyebrow">${escape(eyebrow)}</p>
    <h1>${escape(title)}</h1>
    ${logoEntries.length?`<div class="solution-banner-logos" aria-label="Solution brands">${logoEntries.map(e=>partnerMark(e,true)).join('')}</div>`:''}
    ${intro ? `<div class="section-intro">${paragraphs(intro)}</div>` : ''}
    ${action}
  </div>
</section>`;
}

function infoCard(item) {
  return `<article class="info-card">
    ${photo(item.image, item.alt || label(item))}
    <div><h3>${escape(label(item))}</h3>
    ${paragraphs(item.description || item.address)}
    ${item.size ? `<p class="info-size">${escape(item.size)}</p>` : ''}
    ${item.address && item.address !== item.description ? paragraphs(item.address) : ''}</div>
  </article>`;
}

function infoSection(title, items, eyebrow = '') {
  if (!items.length) return '';
  return `<section class="section"><div class="wrap">
    ${sectionHead({ eyebrow, title })}
    <div class="info-grid">${items.map(infoCard).join('\n')}</div>
  </div></section>`;
}

function clientGrid(items) {
  return `<ul class="client-grid" role="list">${items.map(({ name, logo, matte, compact }) => {
    const className = [matte && 'client-logo--matte', compact && 'client-logo--compact'].filter(Boolean).join(' ');
    const project = projects.find(p => p.title === name); return `<li>${project ? `<a href="${homePath('projects', project)}">${themeLogo(imagePath(logo),name,className)}<span>View project</span></a>` : themeLogo(imagePath(logo),name,className)}</li>`;
  }).join('')}</ul>`;
}

const customerArtwork = new Map();
const logoVariants = new Map();
const partnerArtwork = new Map();
const awardArtwork=new Map(),associationArtwork=new Map();
function themeLogo(src,alt,cls='',eager=false){const v=logoVariants.get(src);const loading=eager?'eager':'lazy';return v?`<img class="${cls} logo-day" src="${escape(v.light)}?v=${assetVersion}" alt="${escape(alt)}" loading="${loading}" decoding="async"><img class="${cls} logo-night" src="${escape(v.dark)}?v=${assetVersion}" alt="${escape(alt)}" loading="${loading}" decoding="async">`:`<img class="${cls} logo-unprocessed" src="${escape(src)}" alt="${escape(alt)}" loading="${loading}" decoding="async" referrerpolicy="no-referrer">`;}
function customerLogo(name,industry){
 const local=clients.find(c=>c.name.toLowerCase()===name.toLowerCase());
 const src=customerArtwork.get(name) || (local?imagePath(local.logo):'');
 if(!src)return `<li data-customer-name="${escape((name+' '+industry).toLowerCase())}"><span class="customer-name-text">${escape(name)}</span></li>`;
 return `<li data-customer-name="${escape((name+' '+industry).toLowerCase())}"><div class="customer-logo-slot">${themeLogo(src,name,'customer-logo-image')}<span class="customer-name-text" hidden>${escape(name)}</span></div></li>`;
}

function customerDirectory(full=false){
 return `<section class="section customer-directory" id="customer-directory"><div class="wrap">${sectionHead({eyebrow:'Our customers',title:full?'Customers by industry':'Our customers',action:full?'':button('View customers','/customers/','outline')})}${full?'<div class="customer-tools"><label>Find a customer<input type="search" id="customer-search" placeholder="Search name or industry"></label><p id="customer-status" role="status"></p></div>':''}<div class="customer-groups customer-logo-groups">${Object.entries(customerGroups).map(([industry,names])=>`<section class="customer-group" data-customer-group><h3>${escape(industry==='Infrastructure'?'Infra':industry==='Pharmaceuticals'?'Pharma':industry)}</h3><ul>${names.map(n=>customerLogo(n,industry)).join('')}</ul></section>`).join('')}</div>${full?`<p class="source-note"><a href="https://ahujagroup.in/our-customers/">Customer testimonials</a></p>`:''}</div></section>`;
}

function companyResources(){
 const leadership=[['V.K. Ahuja','Founder'],['Lalit Ahuja','Managing Director'],['Komal Ahuja','Business Unit Head'],['Pranav Ahuja','Business Unit Head']];
 const links=[['Our story','/company/history/','Read the founding story, milestones, mission and values.'],['Brands & dealerships','/brands/','Explore our brand relationships, product ranges and dealership information.'],['Industrial solutions across India','/india/','National industrial project references and product enquiries through our Jaipur offices.'],['Technical articles','/articles/','In-depth buying guides for all eleven brands and industrial engineering verticals.'],['Our facilities','/company/facilities/','Explore our Jaipur offices, warehousing and service infrastructure.'],['Awards & dealership certificates','/company/awards/','Awards, recognition and dealership information.'],['Exhibitions & events','/company/events/','Explore the group’s industry exhibitions and trade events.'],['Industry memberships','/company/associations/','Discover professional and industry associations.'],['Customer testimonials','https://ahujagroup.in/our-customers/','Customer feedback and testimonials.']];
 return `<section class="section"><div class="wrap">${sectionHead({eyebrow:'Our team',title:'Leadership and expertise.'})}<div class="leadership-grid">${leadership.map(([n,r])=>`<article><h3>${escape(n)}</h3><p>${escape(r)}</p></article>`).join('')}</div><p class="source-note"><a href="/company/leadership/">Our leadership</a></p></div></section><section class="section section--tinted"><div class="wrap">${sectionHead({eyebrow:'Company information',title:'Explore Ahuja Group.'})}<div class="resource-grid">${links.map(([n,u,d])=>`<a href="${u}"><h3>${escape(n)}</h3><p>${escape(d)}</p><span>Explore</span></a>`).join('')}</div></div></section>`;
}
function trustSection(){
 const items=businessStrengths;
 return `<section class="section"><div class="wrap">${sectionHead({eyebrow:'Why Ahuja Group',title:'Equipment supply and engineering support',action:button('Why Ahuja Group','/company/why-ahuja/','outline')})}<div class="delivery-grid">${items.map(([n,d])=>`<article><h3>${escape(n)}</h3><p>${escape(d)}</p></article>`).join('')}</div></div></section>`;
}
function clientSection(items, full = false) {
  if (!items.length) return '';
  return `<section class="section client-section"><div class="wrap">
    ${sectionHead({ eyebrow: 'Our customers', title: 'Built with industry.', action: !full ? button('Meet our customers', '/customers/', 'outline') : '' })}
    ${clientGrid(items)}
  </div></section>`;
}

function featureProject(p) {
  return `<article class="flagship"><figure>${photo(p.image,p.alt)}<figcaption>System illustration</figcaption></figure><div><p class="eyebrow">Featured project / ${escape(p.location)}</p><h2>${escape(p.title)}</h2><p>${escape(p.description)}</p>${projectFacts(p)}${button('View project details',homePath('projects',p))}</div></article>`;
}
let hangchaCatalogue=[], classOneArtwork=new Map(), officialHC={products:[],coverage:null};
const classPath=p=>'/solutions/hangcha-forklifts/'+p.id+'/';
const partnerBrands=[
 ['TUFIT','tufit-hydraulic-fittings','https://static.wixstatic.com/media/89ef35_48e71f466f4c4680833e60fefb14986e~mv2.png','Hydraulic fittings, hose assemblies and fluid conveyance solutions.'],
 ['FESTO','pneumatic-automation','https://ahujagroup.in/wp-content/uploads/2026/04/Festo_logo.webp','Pneumatic and electric industrial automation solutions.'],
 ['QuickAir','compressed-air-piping','','Modular aluminium and stainless steel compressed air piping.'],
 ['Anest Iwata','air-compressors','https://ahujagroup.in/wp-content/uploads/2025/09/aim-logo-1024x382.png','Industrial air compressors and vacuum pumps.'],
 ['Unipro','compressed-air-piping','https://ahujagroup.in/wp-content/uploads/2025/08/50f47e_d14a6803b0a342629c1948a71e90c6e6mv2-1024x178.png','Aluminium composite piping for compressed air distribution.'],
 ['KPT','industrial-water-piping','https://ahujagroup.in/wp-content/uploads/2025/09/imgi_1_new-kpt-logo.png','PPR piping systems for compressed air and industrial water.'],
 ['StackEasy','material-handling','/assets/stackeasy-logo-hd.svg','Material handling, lifting and warehouse equipment.'],
 ['Dingli','aerial-work-platforms','https://qfab.com.qa/wp-content/uploads/2023/10/Dingli-logo-vector-600px.svg','Scissor lifts, boom lifts and aerial work platforms.'],
 ['HANGCHA','hangcha-forklifts','/assets/hangcha/logo.webp','Authorised HANGCHA dealer and supplier in Jaipur for forklifts and powered warehouse handling equipment.']
];
function partnerMark(entry,eager=false) {
 const [name,slug,original]=entry;const url=partnerArtwork.get(name)||original;
 return `<span class="partner-mark" data-mark="${escape(name.toLowerCase())}">${url?`${themeLogo(url,name+' logo','partner-image',eager)}<span class="partner-fallback">${escape(name)}</span>`:`<span class="partner-fallback">${escape(name)}</span>`}</span>`;
}
function verticalSymbol(name){
  const icons={
    'TUFIT':'<g transform="rotate(-32 24 24)"><path d="M5 19h8v10H5a5 5 0 0 1 0-10Z M35 17h6a5 5 0 0 1 5 5v4a5 5 0 0 1-5 5h-6M13 16v16M35 16v16M13 18h5m-5 12h5"/><path class="vertical-accent" d="M18 15h10l7 5v8l-7 5H18Z M27 15v18"/></g>',
    'FESTO':'<rect x="14" y="14" width="20" height="20" rx="3"/><rect class="vertical-accent" x="19" y="19" width="10" height="10" rx="1"/><path d="M19 14V7l-4-3M24 14V5M29 14V7l4-3M14 19H7l-3-4M14 24H5M14 29H7l-3 4M34 19h7l3-4M34 24h9M34 29h7l3 4M19 34v7l-4 3M24 34v9M29 34v7l4 3"/>',
    'Industrial EPC':'<path d="M9 37V29a15 15 0 0 1 15-15h5a6 6 0 0 0 6-6V5M18 37V29a6 6 0 0 1 6-6h5A15 15 0 0 0 44 8V5M5 37h17v6H5zM31 1h16v5H31z"/><rect class="vertical-accent" x="23" y="11" width="5" height="15" rx="1"/>',
    'STACKEASY':'<path class="vertical-accent" d="M19 3v8a5 5 0 0 0 10 0V3M24 16v3a5 5 0 1 1-5 5"/><path d="M23 26 8 33m17-7 15 7M6 33h36v12H6zM12 36v6m6-6v6m6-6v6m6-6v6m6-6v6"/>',
    'DINGLI':'<rect class="vertical-accent" x="6" y="4" width="36" height="13" rx="1"/><path class="vertical-accent" d="M6 11h36M17 4v13M31 4v13"/><path d="m12 17 24 14-24 12m24-26L12 31l24 12M8 39h32v5H8z"/><circle cx="12" cy="44" r="3"/><circle cx="36" cy="44" r="3"/>',
    'HANGCHA':'<path d="M5 35V23h8V8h11l9 23v8H5M13 23h7l5 8h8M33 5v32h11M37 6v25"/><circle cx="12" cy="39" r="5"/><circle cx="29" cy="39" r="5"/><path class="vertical-accent" d="M37 19h10v9H37zM37 29h10v8H37z"/>',
    'CRACKAMITE':'<path d="M3 32h42M3 32l9 12h24l9-12M24 32l-5 5 7 7M13 32l3 4M37 32l-5 5"/><path class="vertical-accent" d="M24 4c-3 6-9 12-9 17a9 9 0 0 0 18 0c0-5-6-11-9-17ZM24 25v7"/>'
  };
  return '<svg class="vertical-symbol" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+(icons[name]||'')+'</svg>';
}
function verticalIndex(){return `<section class="section business-verticals"><div class="wrap">${sectionHead({title:'Our business verticals',eyebrow:'Industrial solutions'})}<div class="vertical-grid">${businessVerticals.map(([n,d,h])=>`<a class="vertical-card" href="${escape(h)}"><span class="vertical-icon" aria-hidden="true">${verticalSymbol(n)}</span><strong>${escape(n)}</strong><span class="vertical-description">${escape(d)}</span><svg class="vertical-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></a>`).join('')}</div></div></section>`;}
function brandIndex(){
 return `<div class="brand-index">${partnerBrands.map(entry=>`<a href="${entry[1].startsWith('https://')?entry[1]:'/solutions/'+entry[1]+'/'}" aria-label="${escape(entry[0]+' — '+entry[3])}" data-brand="${escape(entry[0].toLowerCase())}">${partnerMark(entry,true)}<span class="partner-description">${escape(entry[3])}</span></a>`).join('')}</div>`;
}
function brandsFor(s){const brand=String(s.brand||'').toLowerCase();return partnerBrands.filter(e=>e[1]===s.slug||(s.slug==='compressed-air-piping'&&e[0]==='KPT')||(brand&&brand.includes(e[0].toLowerCase())));}
function solutionMarks(s){return `<div class="solution-marks">${brandsFor(s).map(e=>partnerMark(e)).join('')}</div>`;}
function capabilityIndex() {
  return `<div class="capability-index glass-capabilities">${solutions.map(s=>`<a href="${homePath('solutions',s)}"><figure>${photo(s.image,s.alt)}</figure><div>${solutionMarks(s)}<h3>${escape(s.title)}</h3><p>${escape(s.description)}</p><span class="capability-link">Explore solution <span class="arrow-icon" aria-hidden="true"></span></span></div></a>`).join('')}</div>`;
}
function industryIndex() {
  return `<div class="industry-grid">${['Rail','Ports','Manufacturing','Pharmaceuticals'].map(s=>`<a href="/projects/?industry=${encodeURIComponent(s)}"><h3>${s}</h3><span>${projects.filter(p=>sector(p)===s).length} projects</span> <span class="arrow-icon" aria-hidden="true"></span></a>`).join('')}</div>`;
}
function processSection() {
  const steps=[['Site assessment','Review application, demand and site conditions.'],['System selection','Select equipment, materials and layout against the requirement.'],['Installation','Coordinate supply, assembly and installation.'],['Commissioning','Test the installed system and plan maintenance support.']];
  return `<section class="section section--tinted"><div class="wrap">${sectionHead({eyebrow:'Project delivery',title:'Project delivery process'})}<ol class="delivery-grid">${steps.map(([title,desc],i)=>`<li><span class="index-number">0${i+1}</span><h3>${title}</h3><p>${desc}</p></li>`).join('')}</ol>${button('Services & support','/services/','outline')}</div></section>`;
}
function stackerShowcase(){
 return `<section class="stacker-experience" id="experience" aria-labelledby="hero-title"><div class="wrap stacker-travel"><div class="stacker-story"><div class="stacker-stop stacker-intro"><p class="eyebrow">Ahuja Group · Since ${company.founded}</p><h1 id="hero-title">Your Trusted Partner for Complete Industrial Solutions</h1><p>Compressed air, fluid conveyance, automation, material handling and access equipment. From system selection to installation and support.</p><div class="hero-actions">${button('Discuss a project',enquiry('project'))}${button('Explore solutions','#capabilities','outline')}</div><p class="stacker-note">Explore material handling equipment <span aria-hidden="true">↓</span></p></div>
 <div class="stacker-stop" id="stacker-lift"><p class="eyebrow">StackEasy material handling</p><h2>Manual hydraulic stackers</h2><p>Industrial stackers support controlled vertical movement and positioning of palletised materials in warehouses and manufacturing facilities.</p><div class="stacker-points"><span><strong>01</strong> Twin mast and carriage</span><span><strong>02</strong> Load forks and stabilising legs</span><span><strong>03</strong> Tiller-operated control</span></div></div>
 <div class="stacker-stop" id="stacker-selection"><p class="eyebrow">Find the right stacker</p><h2>Stacker selection criteria</h2><p>Specify your load, required lift height, pallet dimensions and operating aisle. Our team can help identify a suitable model.</p><div class="hero-actions">${button('Explore StackEasy','/solutions/material-handling/')}${button('Enquire for a stacker',enquiry('equipment','StackEasy industrial stacker'),'outline')}</div></div></div>
 <figure class="stacker-stage"><div class="stacker-viewport"><div class="stacker-drawing" id="travelling-product" aria-hidden="true">${stackerSVG(.69,.08)}</div></div><figcaption class="stacker-model-caption">StackEasy manual hydraulic stacker · Product illustration</figcaption></figure></div></section>`;
}
function highlightIcon(type){
 const shapes={legacy:'<circle cx="12" cy="12" r="7"/><path d="m9 12 2 2 4-5M12 2v3M12 19v3M2 12h3M19 12h3"/>',customers:'<circle cx="12" cy="8" r="3"/><path d="M5 21v-2a7 7 0 0 1 14 0v2M4 11a3 3 0 1 1 2-5M20 11a3 3 0 1 0-2-5M1 19v-2a5 5 0 0 1 4-5M23 19v-2a5 5 0 0 0-4-5"/>',engineers:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18M5 7h14M5 17h14"/>',inventory:'<path d="M3 13h5v8H3zM10 8h5v13h-5zM17 3h5v18h-5zM3 9l6-6m-4 0h4v4"/>'};
 return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+shapes[type]+'</svg>';
}
function countMetric(value){const text=String(value);const m=text.match(/^(\d+)(\+?)$/);return m?`<strong class="count-metric"><span class="visually-hidden">${escape(text)}</span><span class="metric-width" aria-hidden="true">${escape(text)}</span><span data-count-to="${m[1]}" data-count-suffix="${m[2]}" aria-hidden="true">${escape(text)}</span></strong>`:`<strong>${escape(text)}</strong>`;}
function companyHighlightsSection(){
 return `<section class="company-highlights section" aria-label="Ahuja Group in numbers"><div class="wrap"><div class="highlight-grid">${companyHighlights.map(([num,title,desc,type])=>`<article class="highlight-item">${highlightIcon(type)}${countMetric(num)}<h3>${escape(title)}</h3><p>${escape(desc)}</p></article>`).join('')}</div><div class="highlight-action">${button('About Ahuja Group','/company/')}</div></div></section>`;
}
function awardsGallery(full=false){
 const items=full?awardGallery:awardGallery.filter(([name])=>awardArtwork.has(name)).slice(0,6);
 return `<section class="section corporate-awards"><div class="wrap">${sectionHead({title:'Our awards',intro:'Recognition from industrial technology partners and industry organizations.',action:full?'':button('View awards & certificates','/company/awards/','outline')})}<div class="award-gallery">${items.map(([name])=>{const image=awardArtwork.get(name);return `<article class="award-item">${image?`<a class="inspect-image" href="${escape(image)}" data-caption="${escape(name)}"><img src="${escape(image)}" alt="${escape(name)}" loading="lazy" decoding="async"></a>`:''}<h3>${escape(name)}</h3></article>`}).join('')}</div>${!items.length?`<p><a href="/company/awards/">Awards and dealership certificates</a></p>`:''}</div></section>`;
}
function associationsSection(full=false){
 const names=[...new Set([...associationArtworkPatterns.map(([name])=>name),...associationNames])];
 return `<section class="section corporate-associations"><div class="wrap">${sectionHead({title:'Industry organizations',intro:'Participation in industry associations, professional bodies and business networks.',action:full?'':button('View organizations','/company/associations/','outline')})}<ul class="association-showcase">${names.map(name=>{const src=associationArtwork.get(name);return `<li>${src?themeLogo(src,name,'association-mark'):''}<span>${escape(name)}</span></li>`}).join('')}</ul></div></section>`;
}
function hangchaDealerSection(){return `<section class="section" aria-label="Authorised HANGCHA dealership"><div class="wrap"><div class="detail-copy"><p class="eyebrow">HANGCHA · Ahuja Group · Jaipur</p><h2>Authorised HANGCHA dealer, partner and supplier in Jaipur, Rajasthan</h2><p>Ahuja Corporation Pvt. Ltd. (Ahuja Group) is an authorised dealer, partner and supplier of HANGCHA forklifts and material handling equipment, alongside its existing industrial equipment brands, including DINGLI and StackEasy. Customers in Jaipur and Rajasthan can contact our team for electric, lithium-ion, diesel and LPG forklifts, reach trucks, pallet trucks and equipment quotations.</p><div class="section-actions">${button('HANGCHA forklift range and dealership','/solutions/hangcha-forklifts/')}${button('Contact our Jaipur team',hcEnquiry(),'outline')}${button('HANGCHA dealership FAQs','/faq/#faq-hangcha','outline')}${button('Official partnership announcement',hangchaNewsPath,'outline')}${button('HANGCHA forklift buying guide',articleByKey('hangcha').path,'outline')}</div></div></div></section>`;}
function buildHome() {
 return `${stackerShowcase()}
 <section class="brand-section" aria-label="Our brands"><div class="wrap"><p class="eyebrow">Our brands and technology partners</p>${brandIndex()}<div class="section-actions">${button('Brands, dealerships and technology partners','/brands/','outline')}</div></div></section>
 ${verticalIndex()}${hangchaDealerSection()}${companyHighlightsSection()}
 <section class="proof-strip"><div class="wrap proof-grid"><div class="proof-item"><strong>1970</strong><span>Year established</span></div><div class="proof-item">${countMetric('120+')}<span>Piping projects</span></div><div class="proof-item">${countMetric(company.metrics.projectStates)}<span>Project coverage across states</span></div><div class="proof-item"><strong>${company.certification}</strong><span>Quality management</span></div></div></section>
 <section class="section" id="featured-project"><div class="wrap">${featureProject(featuredProjects[0])}<div class="section-actions">${button('View all projects','/projects/','outline')}</div></div></section>
 <section class="section section--tinted" id="capabilities"><div class="wrap">${sectionHead({eyebrow:'Industrial solutions',title:'Industrial equipment and systems',intro:'Industrial equipment, piping systems and engineering services.'})}${capabilityIndex()}${tufitLink()}</div></section>
 <section class="section"><div class="wrap">${sectionHead({eyebrow:'Industry applications',title:'Projects by industry'})}${industryIndex()}</div></section>
 ${serviceSection()}${processSection()}${awardsGallery()}${trustSection()}${customerDirectory()}${associationsSection()}${contactBand()}`;
}

function storyIntroduction() {
  return `Founded in ${company.founded} by ${company.founder}, Ahuja Group grew from a Jaipur workshop into a provider of turnkey industrial systems.`;
}

function productFamilyLinks(parent){
 const items=productFamilies.filter(p=>p.parent===parent);
 return items.length?`<h3>Product range</h3><ul class="detail-list">${items.map(p=>`<li><a href="/solutions/${p.slug}/">${escape(p.title)}</a></li>`).join('')}</ul>`:'';
}
function productFamilyDirectory(){
 return `<section class="section"><div class="wrap">${sectionHead({title:'Product families'})}<div class="resource-grid">${productFamilies.map(p=>`<a href="/solutions/${p.slug}/"><h3>${escape(p.title)}</h3><p>${escape(p.description)}</p><span>Product details</span></a>`).join('')}</div></div></section>`;
}
function buildProductFamily(p){
 return pageHero({title:p.title,eyebrow:p.brand,intro:p.description,trail:[['Solutions','/solutions/'],[p.title]],logoEntries:brandsFor(p),action:button('Request a quotation',enquiry('equipment',p.title))})+`<section class="section"><div class="wrap">${p.image?photo(p.image,p.title,{priority:true}):''}${sectionHead({title:'Product range and selection'})}<ul class="detail-list">${p.details.map(d=>`<li>${escape(d)}</li>`).join('')}</ul><div class="section-actions">${button('Technical information and catalogue',p.source)}${button('Related systems','/solutions/'+p.parent+'/','outline')}</div></div></section>`+contactBand();
}
function corporatePage(title,description,body){
 return pageHero({title,eyebrow:'Ahuja Group',intro:description,trail:[['Company','/company/'],[title]]})+`<section class="section"><div class="wrap">${body}</div></section>`+contactBand();
}
function listTable(headers,rows){
 return `<div class="table-scroll" tabindex="0" role="region" aria-label="${escape(headers.join(', '))}"><table><thead><tr>${headers.map(h=>`<th scope="col">${escape(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map((cell,i)=>i===0?`<th scope="row">${escape(cell)}</th>`:`<td>${escape(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
function buildCompany() {
  const story = list(company.story).filter(Boolean);
  return `
${pageHero({ title: 'Ahuja Group since 1970', eyebrow: 'Company', intro: company.description, trail: [['Company']] })}
<section class="section story-section">
  <div class="wrap story-grid">
    <div class="story-image">${photo(images.story, 'Ahuja Group’s early workshop')}</div>
    <div class="story-copy"><p class="eyebrow">Our story</p><h2>From a Jaipur workshop.</h2>
      ${paragraphs(story.length ? story : 'Engineer Virendra Kumar Ahuja founded the group in Jaipur in 1970.')}
    </div>
  </div>
</section>
<section class="section section--tinted"><div class="wrap">${sectionHead({title:'Milestones and quality.',eyebrow:'Since 1970'})}<ol class="delivery-grid">${milestones.filter(([year])=>['1970','1973','2000','2002','2014','2019','2022','2024'].includes(year)).map(([year,desc])=>`<li><strong>${escape(year)}</strong><p>${escape(desc)}</p></li>`).join('')}</ol>${button('Our Story – Company History','/company/history/','outline')}<p>${escape(company.certification)} · Request certificate scope, issuer and validity, or vendor onboarding information.</p>${button('Request procurement documents',enquiry('equipment','Procurement documents'),'outline')}</div></section>
 ${infoSection('Industry associations.', organizations)}
${infoSection('Our facilities.', facilities, 'Jaipur, India')}
${verticalIndex()}${hangchaDealerSection()}${companyHighlightsSection()}${companyResources()}${customerDirectory()}
${contactBand()}`;
}

function projectFilters() {
 const categories=[...new Set(projects.map(p=>p.category))], industries=[...new Set(projects.map(sector))];
 const select=(name,label,options)=>`<label>${label}<select name="${name}"><option value="">All</option>${options.map(x=>`<option>${escape(x)}</option>`).join('')}</select></label>`;
 return `<form class="project-filters" hidden>${select('system','System',categories)}${select('industry','Industry',industries)}<button type="reset">Reset filters</button><span role="status" aria-live="polite"></span></form>`;
}

function serviceSection() {
  return `<section class="section section--tinted"><div class="wrap detail-grid">
    <div class="detail-image">${photo(images.heroAlternate, images.heroAlternateAlt)}</div>
    <div class="detail-copy"><p class="eyebrow">Industrial services</p><h2>Support through the lifecycle.</h2>
      <ul>${serviceDetails.map(([title,desc]) => `<li><strong>${escape(title)}</strong> — ${escape(desc)}</li>`).join('')}</ul>
      <div class="section-actions">${button('View all services','/services/')}${button('Request service',enquiry('service'),'outline')}</div>
    </div>
  </div></section>`;
}

function tufitLink(){
 return `<div class="section-actions">${button('TUFIT hydraulic fittings and hose assemblies','/solutions/tufit-hydraulic-fittings/','outline')}</div>`;
}
const tufitRoot='/solutions/tufit-hydraulic-fittings/';
const tufitFamilyPath=f=>tufitRoot+f[0]+'/';
function tufitFamilyDirectory(){return `<section class="section section--tinted"><div class="wrap">${sectionHead({title:'TUFIT product families and technical selection',intro:'Browse the manufacturer’s distinct product families. Model-specific dimensions and ratings must be confirmed against current technical documentation.'})}<div class="resource-grid">${tufitFamilies.map(f=>`<a href="${tufitFamilyPath(f)}"><h3>${escape(f[1])}</h3><p>${escape(f[2])}</p></a>`).join('')}</div></div></section>`;}
function buildTufitFamily(f){
 const [slug,title,standard,source,intro,technical,checklist]=f;
 return pageHero({title:'TUFIT '+title,eyebrow:standard+' · Ahuja Corporation, Jaipur',intro,trail:[['Solutions','/solutions/'],['TUFIT',tufitRoot],[title]],logoEntries:brandsFor({slug:'tufit-hydraulic-fittings'}),action:button('Request a technical quotation',enquiry('equipment','TUFIT '+title))})+
 `<section class="section"><div class="wrap"><div class="detail-copy"><h2>Selection and compatibility</h2><p>${escape(technical)}</p><h2>Information to include in your enquiry</h2><ul class="detail-list">${checklist.map(x=>`<li>${escape(x)}</li>`).join('')}<li>Required quantity and delivery location</li></ul><p>Specify the exact part number or drawing where available. Confirm dimensions, ratings and material for the selected configuration with TUFIT before ordering.</p><div class="section-actions">${button('Manufacturer product reference',source,'outline')}${button('Current TUFIT catalogues','https://www.tufit.com/downloads','outline')}${button('Explore all TUFIT families',tufitRoot,'outline')}</div></div></div></section>`+contactBand();
}
function buildTufit(){
 const families=[['Hydraulic tube fittings','Single and double ferrule fittings, adaptors and port connections for fluid conveyance.','https://www.tufit.com/product-range'],['Hose assemblies','Flexible connections for hydraulic and pneumatic systems.','https://www.tufit.com/product-range'],['Tube clamps','Support and routing of tubes and pipes.','https://www.tufit.com/tube-clamps'],['Seamless tubes','Tubing for hydraulic and instrumentation applications.','https://www.tufit.com/product-range'],['Precision pipe fittings','Pipe fittings and port adaptors for system connections.','https://www.tufit.com/precision-pipe-fittings'],['Hydraulic valves','Valves for fluid control and isolation.','https://www.tufit.com/hydraulic-valves']];
 return pageHero({title:'TUFIT hydraulic fittings & fluid conveyance',eyebrow:'Ahuja Group · TUFIT',intro:'Manufactured in Jaipur, TUFIT supplies stainless steel and carbon steel fittings, hose assemblies, tube clamps and seamless tubes for hydraulic, instrumentation, alternative fuel and pneumatic applications.',trail:[['Solutions','/solutions/'],['TUFIT']],logoEntries:brandsFor({slug:'tufit-hydraulic-fittings'}),action:button('Request a quotation',enquiry('equipment','TUFIT hydraulic fittings'))})+`<section class="section"><div class="wrap">${sectionHead({title:'Product families',intro:'Choose the connection type, tube or hose size, material and operating conditions to identify the appropriate product.'})}<div class="info-grid">${families.map(([title,desc,url])=>`<article class="info-card"><div><h3>${escape(title)}</h3><p>${escape(desc)}</p><a href="${escape(url)}">Official TUFIT product information</a></div></article>`).join('')}</div></div></section><section class="section section--tinted"><div class="wrap">${sectionHead({eyebrow:'Technical selection',title:'Connection specifications'})}<ul class="detail-list"><li>Tube outside diameter or hose size and thread standard</li><li>Working pressure, temperature and fluid compatibility</li><li>Material, surface finish and seal requirements</li><li>Quantity, drawings and application conditions</li></ul><p>Confirm the exact part number and model-specific ratings against the current manufacturer catalogue.</p><div class="section-actions">${button('View official catalogues','https://www.tufit.com/downloads')}${button('Visit TUFIT website','https://www.tufit.com/','outline')}</div><p>Manufacturing location: A-185, RIICO Prahladpura Industrial Area, Jaipur 302022, Rajasthan, India.</p></div></section>`+contactBand();
}
function buildDirectory(kind) {
 const isProject=kind==='projects';
 return `${pageHero({title:isProject?'Project portfolio.':'Industrial solutions',eyebrow:isProject?'Industrial projects':'Selection guide',intro:isProject?'Browse by installed system and industry.':'Compressed air, process water, automation, hydraulics, material handling and access equipment.',trail:[[isProject?'Projects':'Solutions']],logoEntries:isProject?[]:partnerBrands})}
 <section class="section"><div class="wrap">${isProject?featureProject(featuredProjects[0])+projectFilters()+cardGrid(projects,'projects'):capabilityIndex()+tufitLink()}</div></section>${isProject?'':verticalIndex()+productFamilyDirectory()+processSection()}${contactBand()}`;
}

function detailItems(item) {
  const items = list(item.details || item.features || item.products).filter(Boolean);
  if (!items.length) return '';
  return `<ul class="detail-list">${items.map((entry) => `<li>${escape(typeof entry === 'string' ? entry : label(entry) || entry.description)}</li>`).join('')}</ul>`;
}

function projectFacts(item) {
  const facts = [['Industry', item.industry], ['Location', item.location], ['Application', item.category], ['Material', item.material]].filter(([, value]) => value);
  return `<dl class="project-facts">${facts.map(([key, value]) => `<div><dt>${key}</dt><dd>${escape(value)}</dd></div>`).join('')}</dl>`;
}

function selectionTable(item) {
 const guides={
 'compressed-air-piping':[['Aluminium / QuickAir','Modular compressed-air distribution'],['Stainless steel / QuickAir','Review corrosion and process requirements'],['Aluminium composite / Unipro','Review layout and duty'],['PPR / KPT Pneumato','Review pressure and temperature limits']],
 'air-compressors':[['Oil-free','Air quality, flow, pressure and duty'],['Lubricated','Flow, pressure, duty and air treatment'],['Vacuum pumps','Vacuum level, flow and application']],
 'pneumatic-automation':[['Actuation','Stroke, force, speed'],['Valves and terminals','Flow, ports, control voltage'],['Air preparation','Air quality, flow, pressure'],['Electric drives and controls','Load, travel, interface']],
 'industrial-water-piping':[['Chilled water','Temperature, insulation, condensation'],['Hot water','Temperature, pressure, expansion'],['Process water','Fluid compatibility, flow, pressure']],
 'material-handling':[['Pallet trucks','Load, fork dimensions, travel'],['Stackers','Load, lift height, aisle width'],['Lifting equipment','Load, stroke, operating environment']],
 'aerial-work-platforms':[['Scissor lifts','Working height, platform load, power'],['Boom lifts','Working height, outreach, platform load, power'],['Vertical access','Working height, capacity, footprint']]};
 const rows=guides[item.slug]||[];
 return `<section class="section section--tinted" id="selection"><div class="wrap">${sectionHead({eyebrow:'Engineering selection',title:'Technical selection guide',intro:'Confirm model-specific ratings and operating limits with the engineering team before selection.'})}<div class="table-scroll" tabindex="0" role="region" aria-label="Selection guide"><table><thead><tr><th scope="col">System / family</th><th scope="col">Application or selection criteria</th></tr></thead><tbody>${rows.map(([a,b])=>`<tr><th scope="row">${escape(a)}</th><td>${escape(b)}</td></tr>`).join('')}</tbody></table></div><p class="source-note"><a href="${escape(item.source)}">Product information</a> · Refer to the current manufacturer catalogue for specifications.</p></div></section>`;
}
function hangchaCard(p){return `<article class="info-card hangcha-card" id="hangcha-${escape(p.id)}">${p.localImage?`<a class="inspect-image hangcha-photo" href="${imagePath(p.localImage)}" data-caption="${escape('HANGCHA '+p.title)}">${photo(p.localImage,'HANGCHA '+p.title)}</a>`:''}<div class="hangcha-card-copy"><p class="eyebrow">${escape(p.category)}</p><h3>${escape(p.title)}</h3><dl class="hangcha-specs"><div><dt>Rated capacity</dt><dd>${escape(p.capacity)}</dd></div><div><dt>Lift height</dt><dd>${escape(p.lift)}</dd></div><div><dt>Power</dt><dd>${escape(p.power)}</dd></div></dl><p>${escape(p.features)}</p><div class="section-actions">${button('Request a quotation',hcEnquiry(p.category))}${p.catalogue?`<a class="button button--outline" href="${imagePath(p.catalogue)}" download>Official catalogue (PDF)</a>`:''}</div><a class="text-link" href="${escape(p.source)}">Manufacturer specifications</a></div></article>`;}
function classOneEnquiry(p){return '/contact/?'+new URLSearchParams({type:'equipment',interest:'HANGCHA',context:'HANGCHA '+p.title,forklift:'Electric forklifts'})+'#enquire';}
function classOneIndex(){return `<section class="section section--tinted" id="class-one"><div class="wrap">${sectionHead({title:'Class I electric counterbalance forklifts',intro:'Four-wheel and three-wheel series, with model-specific technical data from the HANGCHA April 2024 product introduction.'})}<div class="hangcha-grid class-one-grid">${classOne.map(p=>{const img=classOneArtwork.get(p.id);return `<article class="info-card hangcha-card class-one-card">${img?`<a class="hangcha-photo" href="${classPath(p)}">${photo(img,'HANGCHA '+p.title)}</a>`:''}<div class="hangcha-card-copy"><p class="eyebrow">${escape(p.range)}</p><h3><a href="${classPath(p)}">${escape(p.title)}</a></h3><p>${escape(p.power)} · ${escape(p.use)}</p>${button('View models and specifications',classPath(p),'outline')}${button('Request a quotation',classOneEnquiry(p))}</div></article>`}).join('')}</div><h3>3 tonne configuration comparison</h3><p>Manufacturer reference values for the listed configurations. The source comparison has an inconsistent lift-speed unit; consult the individual series table for lift speed in mm/s.</p>${listTable(comparisonHeaders,comparisonRows)}<p class="source-note">HANGCHA Class I product introduction, April 2024, page 10. Shared table cells are repeated for the relevant models.</p></div></section>`;}
function buildClassOne(p){const img=classOneArtwork.get(p.id);return pageHero({title:'HANGCHA '+p.title,eyebrow:'Class I electric forklifts · '+p.range,intro:p.use+'. '+p.power+'.',trail:[['Solutions','/solutions/'],['HANGCHA','/solutions/hangcha-forklifts/'],[p.title]],logoEntries:brandsFor({brand:'HANGCHA'}),action:button('Request a quotation',classOneEnquiry(p))})+`<section class="section"><div class="wrap detail-grid">${img?`<figure class="hangcha-hero-photo"><a class="inspect-image" href="${imagePath(img)}" data-caption="${escape('HANGCHA '+p.title)}">${photo(img,'HANGCHA '+p.title,{priority:true})}</a><figcaption>Manufacturer series photograph; individual configurations vary.</figcaption></figure>`:''}<div class="detail-copy"><h2>Series overview</h2><dl class="hangcha-specs"><div><dt>Rated range</dt><dd>${escape(p.range)}</dd></div><div><dt>Drive</dt><dd>${escape(p.power)}</dd></div><div><dt>Application</dt><dd>${escape(p.use)}</dd></div></dl><div class="section-actions">${button('Request a quotation',classOneEnquiry(p))}${button('WhatsApp enquiry',company.whatsapp+'?text='+encodeURIComponent('Hello Ahuja Group, I would like a quotation for HANGCHA '+p.title+'.'),'outline')}</div></div></div></section><section class="section section--tinted" id="features"><div class="wrap">${sectionHead({title:'Engineering features and selection'})}<ul class="detail-list class-one-features">${p.features.map(v=>`<li>${escape(v)}</li>`).join('')}</ul></div></section>${p.rows.length?`<section class="section" id="models"><div class="wrap">${sectionHead({title:'Model range and technical specifications',intro:'Manufacturer model notation is retained. Slash-separated codes denote grouped variants. Confirm exact model, battery, mast, load centre and availability in your quotation.'})}${listTable(p.headers,p.rows)}</div></section>`:''}<section class="section" id="technical-notes"><div class="wrap"><h2>Technical selection notes</h2><p>${escape(p.note)}</p><p>Manufacturer reference: Class I Products Introduction, April 2024, pages ${escape(p.pages)}. Specifications are reference values, not a quotation or operating limit. Confirm the current datasheet and residual capacity chart.</p><div class="section-actions">${button('All HANGCHA series','/solutions/hangcha-forklifts/#class-one','outline')}${p.source?button('Manufacturer product information',p.source,'outline'):''}${button('Request a quotation',classOneEnquiry(p))}</div></div></section>`+contactBand();}
const hcRoot='/solutions/hangcha-forklifts/';
const globalHCRoot=hcRoot+'global-catalogue/';
const hcCategoryPath=id=>globalHCRoot+'category/'+id+'/';
const hcModelPath=p=>globalHCRoot+'model/'+p.id+'/';
const hcCategoryName=id=>hcOfficialCategories.find(c=>c[0]===id)?.[1]||id;
const hcTitle=p=>p.title.startsWith('HANGCHA')?p.title:'HANGCHA '+p.title;
const hcModelLabel=p=>hcTitle(p)+(p.capacity?' · '+p.capacity:'');
const hcModelMeta=p=>{
 const label=hcModelLabel(p);
 return officialHC.products.filter(q=>hcModelLabel(q)===label).length>1?label+' · '+p.id.slice(-10):label;
};
function hcSelectionNote(id){
 return ({
 'lithium-e-trucks':'Confirm battery chemistry, voltage, approved charger, charge windows, mast and residual capacity.',
 'e-trucks':'Confirm battery and charger, tyre type, mast height, turning clearance, load chart and duty cycle.',
 'ic-trucks':'Confirm engine and fuel options, ventilation, emissions requirements, mast and permissible site conditions.',
 'pallet-trucks':'Check pallet entry, fork length and width, floor condition, travel distance and duty cycle.',
 'pallet-stackers':'Check load centre, capacity at lift height, pallet access, support legs and aisle clearance.',
 'reach-trucks':'Provide rack layout, beam height, load dimensions, aisle width and residual capacity requirements.',
 'order-pickers':'Confirm work position, pick height, approved platform capacity, aisle and operator safety arrangements.',
 'tow-tractors':'Confirm whether the manufacturer figure refers to towing or platform load, coupling, route and approved train mass.',
 'very-narrow-aisle-trucks':'Confirm rack and aisle geometry, guidance system, floor requirements, load chart and operating clearances.',
 'rough-terrain-trucks':'Check terrain, gradients, ground bearing capacity, tyre and drive options, attachments and load chart.',
 'aerial-platforms':'Confirm platform versus working height, working envelope, platform load, ground conditions and manufacturer limitations.',
 'port-machinery':'Confirm container or cargo type, load centre, reach and stacking requirements, attachments and operating surface.',
 'explosion-proof-forklift':'Obtain current product-specific hazardous-area classification and certification for the intended jurisdiction and site. Do not assume approval from the product name.',
 'agvs':'Define routes, transfer points, warehouse management interface, fleet size, safety assessment and integration scope.',
 'amrs':'Define transfer tasks, payload, floor conditions, navigation environment, system interfaces and safety requirements.'
 })[id]||'Confirm the exact model and technical configuration against current manufacturer documentation.';
}
function hcGlobalSummary(){
 return `<section class="section section--tinted" id="global-hangcha-catalogue"><div class="wrap">${sectionHead({title:'Explore the complete HANGCHA global product directory',intro:'Manufacturer product listing references, with each series and capacity range identified from the official HANGCHA product finder. Global catalogue inclusion does not establish Indian market availability.'})}<p><strong>${officialHC.coverage.uniqueProducts} unique listed products</strong> · 15 manufacturer categories · ${officialHC.coverage.sourceCards} source listings including repeated category membership.</p><div class="resource-grid">${hcOfficialCategories.map(([id,title,desc])=>`<a href="${hcCategoryPath(id)}"><h3>${escape(title)}</h3><p>${escape(desc)}</p><span>${id==='agvs'?'Automation overview':officialHC.products.filter(p=>p.categories.includes(id)).length+' products'}</span></a>`).join('')}</div><div class="section-actions">${button('Browse all global products',globalHCRoot)}${button('Industry solutions',hcRoot+'industries/','outline')}${button('Spare parts, attachments and service',hcRoot+'parts-service/','outline')}${button('About HANGCHA',hcRoot+'manufacturer/','outline')}</div></div></section>`;
}
function hcProductTable(products,interactive=false){
 return `<div style="overflow-x:auto"><table class="detail-table"${interactive?' id="hc-finder-table"':''}><thead><tr><th>Manufacturer product / series</th><th>Listed load capacity</th><th>Listed lift height</th><th>Drive type</th>${interactive?'<th>Compare</th>':''}</tr></thead><tbody>${products.map(p=>`<tr${interactive?` data-hc-category="${escape(p.categories.join(' '))}" data-hc-search="${escape([hcTitle(p),p.capacity,p.lift,p.drive,...p.categories.map(hcCategoryName)].join(' ').toLowerCase())}"`: ''}><td><a href="${hcModelPath(p)}">${escape(hcTitle(p))}</a></td><td>${escape(p.capacity||'Not stated')}</td><td>${escape(p.lift||'Not stated')}</td><td>${escape(p.drive||'Confirm configuration')}</td>${interactive?`<td><input type="checkbox" aria-label="Compare ${escape(hcTitle(p))}" data-hc-compare></td>`:''}</tr>`).join('')}</tbody></table></div>`;
}
function hcGlobalIndex(){
 return pageHero({title:'HANGCHA Global Product Catalogue — All Manufacturer Categories',eyebrow:'HANGCHA · Ahuja Group · India',intro:'Browse the official manufacturer’s published product listings by equipment category, series, rated capacity and lift height. Our Jaipur team welcomes enquiries from across India; local availability and dealership scope are confirmed for each requirement.',trail:[['Solutions','/solutions/'],['HANGCHA',hcRoot],['Global catalogue']],logoEntries:brandsFor({brand:'HANGCHA'}),action:button('Request a quotation',hcEnquiry())})+hcGlobalSummary()+
 `<section class="section"><div class="wrap"><h2>Product finder — all listed products</h2><p>Search by series, capacity, drive type or equipment name, or filter by category. Select up to three products to compare manufacturer-listed values.</p><form id="hc-finder" class="form-grid"><label>Search product or specification<input type="search" name="query" placeholder="e.g. XH, 5000kg, lithium, reach truck"></label><label>Equipment category<select name="category"><option value="">All categories</option>${hcOfficialCategories.filter(c=>c[0]!=='agvs').map(([id,n])=>`<option value="${escape(id)}">${escape(n)}</option>`).join('')}</select></label><button type="reset" class="button button--outline">Reset filters</button></form><p id="hc-finder-status" role="status"></p><div id="hc-compare-panel" hidden><h3>Selected models</h3><div id="hc-compare-content" style="overflow-x:auto"></div><p>Compare catalogue values only. Confirm exact configurations and applicable load charts.</p><button type="button" id="hc-compare-clear" class="button button--outline">Clear comparison</button></div>${hcProductTable(officialHC.products,true)}<script defer src="/assets/hangcha-finder.js"></script><p><a href="https://www.hcforklift.com/product">Official manufacturer product finder</a> · <a href="/hangcha-catalogue-coverage.json">Catalogue coverage report</a></p></div></section>`+contactBand();
}
function hcGlobalCategory(c){
 const [id,title,desc]=c, products=officialHC.products.filter(p=>p.categories.includes(id));
 return pageHero({title:'HANGCHA '+title,eyebrow:'Manufacturer product range · India enquiries',intro:desc,trail:[['Solutions','/solutions/'],['HANGCHA',hcRoot],['Global catalogue',globalHCRoot],[title]],logoEntries:brandsFor({brand:'HANGCHA'}),action:button('Discuss equipment requirements',hcEnquiry())})+
 `<section class="section"><div class="wrap"><h2>${escape(title)} — manufacturer product listings</h2>${products.length?hcProductTable(products):'<p>The manufacturer describes AGV automation projects and displays product-line illustrations without individual model names or capacities in accessible page text. Request a project-specific selection and technical data.</p>'}<h2>Application and selection requirements</h2><p>${escape(hcSelectionNote(id))}</p>${id==='agvs'?'<h3>Manufacturer automation references</h3><p>HANGCHA describes AGV deployment in automotive manufacturing, tyre production, warehouse logistics and solar manufacturing. Its automation portfolio includes guided reach trucks, stackers and narrow-aisle equipment. These are manufacturer case studies, not projects completed by Ahuja Group.</p><p><a href="https://www.hcforklift.com/product/agvs/2">Manufacturer AGV portfolio and illustrated product line</a></p>':id==='amrs'?'<p><a href="https://www.hcforklift.com/product/list/AMRs">Manufacturer AMR listing</a></p>':'<p><a href="https://www.hcforklift.com/product">Manufacturer catalogue</a></p>'}<p>All capacities and heights are manufacturer catalogue range figures, not guarantees of simultaneous capacity at maximum height. Confirm the exact model, local supply, specifications and service arrangements for your application.</p>${button('All HANGCHA products',globalHCRoot,'outline')}</div></section>`+contactBand();
}
function hcGlobalModel(p){
 const title=hcTitle(p),cat=p.categories[0],desc=hcOfficialCategories.find(c=>c[0]===cat)?.[2]||'Manufacturer listed equipment.';
 return pageHero({title,eyebrow:'HANGCHA global catalogue · '+hcCategoryName(cat),intro:desc,trail:[['Solutions','/solutions/'],['HANGCHA',hcRoot],['Global catalogue',globalHCRoot],[hcCategoryName(cat),hcCategoryPath(cat)],[p.title]],logoEntries:brandsFor({brand:'HANGCHA'}),action:button('Request model quotation',enquiry('equipment','HANGCHA '+p.title))})+
 `<section class="section"><div class="wrap ${p.localImage?'detail-grid':''}">${p.localImage?`<figure class="detail-figure">${photo(p.localImage,title+' manufacturer photograph',{priority:true})}<figcaption>Manufacturer product-series reference. <a href="${escape(p.imageSource)}">Original image</a></figcaption></figure>`:''}<div class="detail-copy"><h2>Manufacturer catalogue specifications</h2>${listTable(['Parameter','Listed value'],[['Product / series',p.title],['Load capacity',p.capacity||'Not stated on source card'],['Lift height',p.lift||'Not stated on source card'],['Drive type',p.drive||'Confirm model-specific configuration'],['Catalogue category',p.categories.map(hcCategoryName).join('; ')]])}<p>Capacity and lift values are the published family range. For towing or access equipment, confirm the meaning of the manufacturer’s capacity or height figure. A model-specific capacity chart and applicable safety documents are required.</p><h3>Before requesting a quotation</h3><p>${escape(hcSelectionNote(cat))}</p><p>Provide your company, intended application, delivery city and state, required model or performance, and quantity. The Ahuja Group team in Jaipur, Rajasthan, India can discuss availability, applicable territory and commercial terms.</p><div class="section-actions">${button('Request model quotation',enquiry('equipment','HANGCHA '+p.title))}${button('WhatsApp enquiry',company.whatsapp+'?text='+encodeURIComponent('Hello Ahuja Group, please share details for '+title),'outline')}</div></div></div></section><section class="section section--tinted"><div class="wrap"><h2>Manufacturer references and documents</h2><p>${p.source?`<a href="${escape(p.source)}">Official product detail page</a>`:'The manufacturer product finder lists this product but does not provide a separate accessible detail link for the card. Request current technical information.'}</p>${p.brochures?.length?`<ul class="detail-list">${p.brochures.map((u,i)=>`<li><a href="${escape(u)}">Manufacturer technical PDF ${i+1}</a></li>`).join('')}</ul>`:''}<p><a href="https://www.hcforklift.com/product">Official global product directory</a></p><div class="section-actions">${p.categories.map(id=>button('More '+hcCategoryName(id),hcCategoryPath(id),'outline')).join('')}${button('All HANGCHA products',globalHCRoot,'outline')}</div></div></section>`+contactBand();
}
function hcIndustryPage(){
 const industries=[['Retail and wholesale','Pallet transfer, order fulfilment and replenishment','pallet-trucks'],['Food and pharmaceuticals','Material movement and application-specific clean handling requirements','e-trucks'],['Transport and logistics','Loading, warehouse transfer and rack storage','reach-trucks'],['Manufacturing','Movement of raw material, components and finished goods','lithium-e-trucks'],['Automotive','Production logistics, tugger and automated transfer enquiries','tow-tractors'],['Ports and terminals','Container handling and high-capacity material movement','port-machinery'],['Chemical and energy','Specialist equipment selection subject to hazardous-area assessment','explosion-proof-forklift'],['Forestry and wood','Outdoor material handling and site-specific attachments','rough-terrain-trucks'],['Other industries','Application-specific warehouse and handling system requirements','pallet-stackers']];
 return pageHero({title:'HANGCHA Industry Solutions in India',eyebrow:'Manufacturer application categories · Ahuja Group',intro:'Explore material handling requirements by industry and identify equipment families for technical assessment.',trail:[['HANGCHA',hcRoot],['Industry solutions']],logoEntries:brandsFor({brand:'HANGCHA'}),action:button('Discuss your application',hcEnquiry())})+
 `<section class="section"><div class="wrap"><div class="resource-grid">${industries.map(([n,d,id])=>`<a href="${hcCategoryPath(id)}"><h2>${escape(n)}</h2><p>${escape(d)}</p><span>Explore equipment category</span></a>`).join('')}</div><p>These application groups follow the manufacturer’s industry navigation. Selection depends on the actual load, environment and permitted operating conditions.</p><p><a href="https://www.hcforklift.com/solutions/industries">Official HANGCHA industries and solutions</a></p></div></section>`+contactBand();
}
function hcPartsPage(){
 const attachments=['Side shifters','Fork positioners','Bale clamps','Paper roll clamps','Tyre clamps','Drum clamps','Multi-purpose clamps','Reach forks','Push-pull attachments','Rotators','Tilting forks','Buckets'];
 return pageHero({title:'HANGCHA Spare Parts, Attachments & Service Enquiries',eyebrow:'Technical support · Ahuja Group India',intro:'Request genuine parts identification, approved attachment selection and manufacturer service information for the exact machine model and serial number.',trail:[['HANGCHA',hcRoot],['Parts and service']],logoEntries:brandsFor({brand:'HANGCHA'}),action:button('Request parts or service',enquiry('service','HANGCHA parts and service'))})+
 `<section class="section"><div class="wrap"><h2>Manufacturer parts and attachments</h2><p>HANGCHA’s published global spare-parts page describes more than 40,000 parts types, and more than 30 attachment series with over 3,000 configurations. These are manufacturer portfolio figures, not Ahuja Group stock counts.</p><h3>Attachment categories</h3><ul class="detail-list">${attachments.map(t=>`<li>${escape(t)}</li>`).join('')}</ul><h3>Parts enquiries</h3><p>Provide machine model and serial number, data-plate photograph, part number or manual reference, quantity and delivery location. Manufacturer parts references also cover forks, seats and tyres. Confirm fitment and approval before ordering.</p><h3>Service and maintenance</h3><p>Discuss the specific equipment, fault symptoms, location, operating hours and maintenance history. The Jaipur team can clarify the support scope and applicable local service arrangements.</p><p><a href="https://www.hcforklift.com/service/spare">Official parts, attachments and brochures</a> · <a href="https://www.hcforklift.com/service/service">Official manufacturer service information</a> · <a href="${hcRoot}product-information/">Technical documentation enquiries</a></p></div></section>`+contactBand();
}
function hcManufacturerPage(){
 return pageHero({title:'About HANGCHA — Global Manufacturer & Ahuja Group Dealership',eyebrow:'Manufacturer and local partner information',intro:'Understand the manufacturer’s global equipment portfolio and Ahuja Group’s authorised HANGCHA relationship based in Jaipur, Rajasthan, India.',trail:[['HANGCHA',hcRoot],['About HANGCHA']],logoEntries:brandsFor({brand:'HANGCHA'}),action:button('Contact Ahuja Group',hcEnquiry())})+
 `<section class="section"><div class="wrap"><h2>HANGCHA global product and company resources</h2><p>HANGCHA is an industrial material handling equipment manufacturer with a global product directory, industry solutions, automation portfolio and parts and service resources. Its international website provides corporate background, application case studies, news, events and product media. The manufacturer website distinguishes the global portfolio from market-specific product enquiries.</p><div class="resource-grid">${[['Manufacturer home','https://www.hcforklift.com/'],['Company profile','https://www.hcforklift.com/hangcha/company'],['Manufacturer case studies','https://www.hcforklift.com/hangcha/casestudies'],['Global product directory',globalHCRoot],['Industrial applications',hcRoot+'industries/'],['Parts and service',hcRoot+'parts-service/'],['Ahuja Group official dealership announcement',hangchaNewsPath],['Ahuja Group India coverage','/india/']].map(([n,u])=>`<a href="${escape(u)}"><h3>${escape(n)}</h3></a>`).join('')}</div><p>Global manufacturer credentials and cases are not representations of Ahuja Group’s own projects or certifications. Current India-market approvals, territory, stock and service arrangements are confirmed separately.</p></div></section>`+contactBand();
}
const trainingPath=p=>hcRoot+p.id+'/';
const trainingQuote=p=>'/contact/?'+new URLSearchParams({type:'equipment',interest:'HANGCHA',context:'HANGCHA '+p.title,forklift:p.category||'Electric forklifts'})+'#enquire';
const trainingGroup=p=>trainingGuides.find(g=>g.kind===p.group);
const trainingPhoto=p=>sourceImage(trainingPhotos[p.id]);
function classCatalogueCards(){return `<div class="hc-class-grid">${classes.map(([id,title,desc,href])=>`<a class="hc-class-card" href="${href}">${photo(sourceImage(classPhotos[id]),'HANGCHA '+title)}<div><p class="eyebrow">${escape(id==='Other'?'Other equipment':'Class '+id)}</p><h3>${escape(title)}</h3><p>${escape(desc)}</p></div></a>`).join('')}</div>`;}
function industryGallery(){return `<div class="hc-industry-grid">${industryPhotos.map(([name,id])=>`<figure class="hc-source-figure">${photo(sourceImage(id),name+' industrial application from HANGCHA training')}<figcaption>${escape(name)}</figcaption></figure>`).join('')}</div>`;}
function guideSchematic(title,kind){const line=(x1,y1,x2,y2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#2563a8" stroke-width="2"/>`;const label=(x,y,t)=>`<text x="${x}" y="${y}" fill="#1b365d" font-size="11" text-anchor="middle">${escape(t)}</text>`;const body='<rect x="153" y="75" width="115" height="68" rx="11" fill="#bfcbd5" stroke="#374151" stroke-width="2"/><path d="M166 75V25H232L253 75" fill="none" stroke="#374151" stroke-width="4"/><rect x="139" y="30" width="10" height="116" fill="#374151"/><path d="M139 126H65V132H139" fill="#64748b"/><circle cx="172" cy="142" r="16" fill="#263445"/><circle cx="248" cy="142" r="13" fill="#263445"/>';let graphic='';
if(kind==='dimensions')graphic=body+line(65,175,268,175)+line(65,165,65,181)+line(268,165,268,181)+label(166,191,'Overall length with forks')+line(139,161,268,161)+label(201,157,'Fork-face length')+line(42,30,42,158)+line(35,30,49,30)+line(35,158,49,158)+label(42,20,'Mast height');
if(kind==='aisle')graphic='<rect x="18" y="22" width="25" height="150" fill="#a9b8c8"/><rect x="317" y="22" width="25" height="150" fill="#a9b8c8"/><rect x="130" y="42" width="70" height="97" rx="8" fill="#bfcbd5" stroke="#374151"/><rect x="148" y="140" width="8" height="32" fill="#374151"/><rect x="178" y="140" width="8" height="32" fill="#374151"/><path d="M205 140A82 82 0 0 1 285 61" fill="none" stroke="#2563a8" stroke-width="2" stroke-dasharray="6 4"/>'+line(43,190,317,190)+line(43,180,43,195)+line(317,180,317,195)+label(180,207,'Right-angle stacking aisle width')+label(246,45,'Turning envelope');
if(kind==='width')graphic='<rect x="120" y="45" width="120" height="94" rx="16" fill="#bfcbd5" stroke="#374151" stroke-width="2"/><rect x="107" y="53" width="15" height="27" fill="#263445"/><rect x="238" y="53" width="15" height="27" fill="#263445"/><rect x="107" y="104" width="15" height="27" fill="#263445"/><rect x="238" y="104" width="15" height="27" fill="#263445"/><rect x="144" y="139" width="8" height="35" fill="#374151"/><rect x="208" y="139" width="8" height="35" fill="#374151"/>'+line(107,27,253,27)+line(107,20,107,35)+line(253,20,253,35)+label(180,18,'Overall width')+line(115,191,245,191)+label(180,207,'Wheel-centre track width');
if(kind==='clearance')graphic=body+'<path d="M32 159H328" stroke="#64748b" stroke-width="2"/>'+line(152,143,152,159)+line(215,143,215,159)+line(270,143,270,159)+label(180,192,'Clearance at specified lowest point')+label(150,171,'Mast')+label(215,171,'Axle')+label(276,171,'Counterweight');
if(kind==='loadcentre')graphic=body+'<rect x="65" y="85" width="71" height="41" fill="#cddae6" stroke="#64748b"/><circle cx="100" cy="105" r="4" fill="#2563a8"/>'+line(100,105,100,63)+line(100,63,139,63)+line(139,52,139,70)+label(119,52,'C')+label(98,80,'Load CG')+label(180,194,'Load centre C: horizontal distance to fork face');
return `<svg class="hc-technical-svg" viewBox="0 0 360 216" role="img" aria-label="${escape(title)}"><rect width="360" height="216" rx="9" fill="#f7f9fb"/>${graphic}</svg>`;}
function technicalArtwork(){const schematics=[['Overall dimensions','dimensions','Vehicle length, fork-face length, mast height and wheelbase are distinct measurements.'],['Right-angle stacking aisle','aisle','Clear working width between obstacles depends on turning radius, load distance, load length and required clearance. The training diagram shows RASA = R + X + a + b for its illustrated geometry; not a universal formula.'],['Load centre and rated capacity','loadcentre','Load centre of gravity moves with load size and placement. Use the model-specific capacity plate and residual load chart.'],['Overall width and track','width','Overall vehicle width is measured at outermost points; track width is measured at wheel centrelines.'],['Minimum ground clearance','clearance','Measure at the manufacturer-specified point and load condition.']];return `<section class="section section--tinted" id="technical-illustrations"><div class="wrap">${sectionHead({title:'Forklift engineering illustrations',intro:'English dimensional schematics and original manufacturer illustrations from pages 30–39. These identify technical terms, not model-specific operating limits.'})}<div class="hc-diagram-grid">${schematics.map(([title,kind,note])=>`<figure class="hc-source-figure hc-diagram"><div class="hc-diagram-art">${guideSchematic(title,kind)}</div><figcaption><strong>${escape(title)}</strong><span>${escape(note)}</span><small>English reference schematic · Not to scale</small></figcaption></figure>`).join('')}${originalDiagrams.map(([title,id,note])=>`<figure class="hc-source-figure hc-diagram"><a class="inspect-image hc-diagram-art" href="${imagePath(sourceImage(id))}" data-caption="${escape(title)}">${photo(sourceImage(id),title+' manufacturer illustration')}</a><figcaption><strong>${escape(title)}</strong><span>${escape(note)}</span><small>Original manufacturer training illustration</small></figcaption></figure>`).join('')}<figure class="hc-source-figure hc-diagram"><a class="inspect-image hc-diagram-art" href="${imagePath(sourceImage(577))}" data-caption="Example load chart illustration">${photo(sourceImage(577),'Partial example of a manufacturer load chart')}</a><figcaption><strong>Rated load chart</strong><span>Incomplete example of capacity curves from the reference. Do not use for load selection or operating limits.</span></figcaption></figure></div></div></section>`;}
function trainingModelSequence(){return `<div class="hc-model-sequence" aria-label="Forklift designation components">${[['C','Forklift code'],['P','Type example: counterbalanced'],['D','Power example: battery'],['20','Rating example: 2,000 kg'],['A / Y2 / I','Illustrative series and suffixes']].map(([code,label])=>`<div><strong>${escape(code)}</strong><span>${escape(label)}</span></div>`).join('')}</div><p>Illustrative components only; actual designation order and suffix positions depend on series and configuration. Refer to the worked examples below.</p>`;}
function detailedTrainingGrid(products,g){let groups;if(g.kind==='II')groups=[['Rider reach trucks',products.filter(p=>p.id.startsWith('reach-')&&!['reach-a-stand-on','reach-x-scissor','reach-x-double-scissor'].includes(p.id))],['Stand-on reach trucks',products.filter(p=>['reach-a-stand-on','reach-x-scissor','reach-x-double-scissor'].includes(p.id))],['Pedestrian stackers',products.filter(p=>['stacker-mast-forward','stacker-scissor-platform','stacker-scissor-pedestrian'].includes(p.id))],['Mid-level order pickers',products.filter(p=>p.id.startsWith('picker-mini')||p.id.startsWith('picker-mid'))],['High-level order pickers',products.filter(p=>p.id.startsWith('picker-high'))],['Three-way stackers',products.filter(p=>p.id==='stacker-a-person-down'||p.id==='stacker-x-person-up')]];else if(g.kind==='III')groups=[['Mini pallet trucks',products.slice(0,4)],['Economy pallet trucks',products.slice(4,6)],['Basic and standard pallet trucks',products.slice(6,11)],['Tuggers',products.slice(11)]];else groups=[['Mainstream internal-combustion forklifts',products.slice(0,8)],['A Series heavy-duty forklifts',products.slice(8).filter(p=>p.id.startsWith('ic-a-'))],['X Series heavy-duty forklifts',products.slice(8).filter(p=>p.id.startsWith('ic-x-'))]];if(groups.reduce((n,x)=>n+x[1].length,0)!==products.length)throw Error('Incomplete category grouping '+g.kind);return groups.map(([title,list])=>`<section class="hc-product-subgroup"><h2>${escape(title)} <span class="hc-count">${list.length} configurations</span></h2><div class="hangcha-grid training-product-grid">${list.map(trainingCard).join('')}</div></section>`).join('');}
function trainingIndex(){return `<section class="section section--tinted" id="forklift-resources"><div class="wrap">${sectionHead({title:'Complete HANGCHA forklift catalogue',intro:'Browse Class I–VII, individual product configurations, application photographs, model-number references and dimensional engineering guides.'})}${classCatalogueCards()}<h2>Technical resources</h2><div class="resource-grid">${trainingGuides.map(g=>`<a href="${trainingPath(g)}"><h3>${escape(g.title)}</h3><p>${escape(g.description)}</p></a>`).join('')}</div></div></section>`;}
function trainingCard(p){const img=trainingPhoto(p);return `<article class="info-card training-product-card">${img?`<a class="hangcha-photo" href="${trainingPath(p)}">${photo(img,'HANGCHA '+p.title+' series reference')}</a>`:''}<div class="hangcha-card-copy"><p class="eyebrow">Class ${escape(p.group)} · ${escape(p.capacity)}</p><h3><a href="${trainingPath(p)}">${escape(p.title)}</a></h3><p>${escape(p.config)}</p><p><strong>Maximum lift:</strong> ${escape(p.lift)}</p><div class="section-actions">${button('View specifications',trainingPath(p),'outline')}${button('Request a quotation',trainingQuote(p))}</div></div></article>`;}
function trainingProductPage(p){const img=trainingPhoto(p), group=trainingGroup(p);return pageHero({title:'HANGCHA '+p.title,eyebrow:'Class '+p.group+' · '+p.capacity,intro:p.config,trail:[['Solutions','/solutions/'],['HANGCHA',hcRoot],[group.title,trainingPath(group)],[p.title]],logoEntries:brandsFor({brand:'HANGCHA'}),action:button('Request a quotation',trainingQuote(p))})+`<section class="section"><div class="wrap ${img?'detail-grid':''}">${img?`<figure class="hangcha-hero-photo"><a class="inspect-image" href="${imagePath(img)}" data-caption="${escape('HANGCHA '+p.title)}">${photo(img,'HANGCHA '+p.title+' manufacturer reference',{priority:true})}</a><figcaption>Original manufacturer reference, page ${p.ref}. A shared series photograph may represent multiple capacity or control variants.</figcaption></figure>`:''}<div class="detail-copy"><h2>Technical specifications</h2>${listTable(['Parameter','Manufacturer reference'],[['Equipment class',p.group],['Rated capacity',p.capacity],['Maximum lift height',p.lift],['Configuration',p.config],['Equipment type',p.category]])}<p>Confirm actual supply, battery or fuel, tyre type, mast, attachment, dimensions and residual capacity for your application. Maximum height and rated capacity are not necessarily simultaneous.</p><div class="section-actions">${button('Request a quotation',trainingQuote(p))}${button('WhatsApp enquiry',company.whatsapp+'?text='+encodeURIComponent('Hello Ahuja Group, please share a quotation for HANGCHA '+p.title),'outline')}</div></div></div></section>${p.id==='qdd20-40-60-ac1-d2s'?`<section class="section"><div class="wrap"><h2>Additional tugger configuration</h2><figure class="hc-source-figure">${photo(sourceImage(306),'HANGCHA QDD20/40/60-AC1/D2S alternative tugger configuration')}<figcaption>Second tugger image illustrated with the same model designation on page 15.</figcaption></figure></div></section>`:''}${p.id==='ic-a2'?`<section class="section section--tinted"><div class="wrap"><h2>A2 2 tonne training example</h2>${listTable(['Parameter','Unit','Reference'],a2Rows)}<p>Reference example only. Lift-speed unit and service weight are inconsistent in the original. Confirm model data and applicable Indian emissions requirements. Manufacturer example refers to GB/T10827.1-2014, JB/T 2391-2017 and JB/T 3300-2010, not proof of certification.</p></div></section>`:''}<section class="section section--tinted"><div class="wrap"><h2>Selection and support</h2><p>Manufacturer reference: HANGCHA Forklift Fundamentals Training, page ${p.ref}. Capacity and configuration are as shown in the training guide; current supply is subject to confirmation.</p><div class="section-actions">${button('Explore related products',trainingPath(group),'outline')}${button('Technical specification guide',hcRoot+'technical-specifications/','outline')}${button('Model numbering guide',hcRoot+'model-number-guide/','outline')}</div></div></section>`+contactBand();}
function trainingGuidePage(g){let body='';
if(g.kind==='classification')body=`<section class="section"><div class="wrap"><h2>Forklift classification</h2><p>Forklifts are industrial vehicles used mainly at designated sites, not public roads or highways. Forks or attachments load, unload, stack, de-stack and move goods over short distances.</p>${classCatalogueCards()}<h2>Applications and operational benefits</h2><p>Counterbalanced trucks serve factories, workshops, warehouses, ports, railway stations, construction sites and airports. Side-loaders suit forestry; battery-powered trucks are used in food and cold storage. Three-way stackers support high-level and multi-tier storage.</p><p>Industrial sectors include tobacco, automotive, tyres, chemicals, papermaking, computers/communications/consumer electronics (3C), e-commerce and ports. Mechanised handling reduces manual workload, supports throughput and improves storage utilisation. The training guide illustrates productivity improvements of 1:8–15, not a guaranteed site-specific result. Safe operation depends on the selected equipment, operator training and site controls.</p>${industryGallery()}<h2>Class I platform comparison</h2>${listTable(['Series','Platform','Training range','Design / use','Positioning'],platformRows)}<p>The overview training ranges differ from the April 2024 Class I product introduction for AE, XC and XE; they are retained separately, not combined into a single rating. Confirm the exact model configuration.</p><h3>Dedicated-platform design</h3><p>Compared with conventional electric platforms, the guide highlights environmental adaptability, operator space and a low centre of gravity. Compared with electric conversions of combustion models, it highlights stability, battery replacement and maintenance access. Compared with combustion platforms, it highlights a low centre of gravity, lower operating costs and vibration, quieter operation and no tailpipe exhaust. Actual results vary by duty and configuration.</p>${button('Detailed Class I series',hcRoot+'#class-one','outline')}</div></section>`;
else if(['II','III','IV/V'].includes(g.kind)){const products=trainingProducts.filter(p=>p.group===g.kind);body=`<section class="section"><div class="wrap">${sectionHead({title:g.title,intro:'Manufacturer training overview. Select the individual configuration for the available technical information and a product-specific quotation.'})}${detailedTrainingGrid(products,g)}<h2>Product comparison</h2>${listTable(['Equipment / model','Rated range','Maximum lift','Configuration'],products.map(p=>[p.title,p.capacity,p.lift,p.config]))}<p>Source: HANGCHA Forklift Fundamentals Training, pages ${g.kind==='II'?'12–14':g.kind==='III'?'15':'16–17'}. Confirm current model availability and residual load capacity.</p></div></section>`;}
else if(g.kind==='codes')body=`<section class="section"><div class="wrap"><h2>Read the model designation</h2>${trainingModelSequence()}<p>The designation begins with the forklift code, followed by type, power source, transmission or support method, structural configuration, rated specification number, and model-specific suffixes. The specification number represents rated lifting capacity in units of 100 kg: 20 = 2 tonnes, 40 = 4 tonnes, 50 = 5 tonnes.</p><p>G/W engine sequences run to 99 before N/H sequences begin in the reference. Special codes appear in the order assigned by the manufacturer; the same letter can have different meanings depending on its position and series. Confirm newer series-specific controller codes before ordering.</p>${codeTables.map(t=>`<section class="training-table-section"><h3>${escape(t.title)}</h3>${listTable(t.headers,t.rows)}</section>`).join('')}<p>Source: HANGCHA Forklift Fundamentals Training, pages 19–25. Codes are manufacturer nomenclature, not certification or a guarantee of supply.</p></div></section>`;
else if(g.kind==='technical')body=`<section class="section"><div class="wrap"><h2>Technical terminology</h2><p>Use the rated capacity plate and current manufacturer load chart for the specific truck, mast and attachments. The following terms describe what to check, not operating instructions.</p>${listTable(['Technical parameter','Definition and selection note'],technicalRows)}<h2>A2 Series 2 tonne IC forklift: manufacturer training example</h2>${listTable(['Parameter','Unit','Reference value'],a2Rows)}<p>Source pages 27–39. The source example refers to GB/T10827.1-2014, JB/T 2391-2017 and JB/T 3300-2010. These references do not establish current India certification. The source lift-speed unit and service-weight/axle-load values conflict; confirm current specifications before quotation or operation.</p>${button('A2 Series product page',hcRoot+'ic-a2/','outline')}</div></section>`+technicalArtwork();
else body=`<section class="section"><div class="wrap"><h2>Request the right product information</h2><div class="resource-grid">${[['Product videos and samples','Request product demonstrations, brochures and samples where available.'],['Manuals and technical data','Request current model-specific manuals, product specifications and parts information.'],['Certification and training','Request applicable certification documents and operator or technical training information.'],['Promotional and market information','Request literature, exhibition information and product updates.'],['Discontinued models','Provide model and serial number, photograph of the data plate and required part or replacement specification. Our team can request manufacturer confirmation.']].map(([t,d])=>`<article class="info-card"><h3>${escape(t)}</h3><p>${escape(d)}</p></article>`).join('')}</div><h2>Product and documentation request process</h2><p>Provide full model code, serial number, data-plate photograph, required configuration, intended application and destination market. Our team can request the current product revision, alternative model and applicable technical documentation, subject to manufacturer confirmation.</p><h2>Manufacturer product resources</h2><div class="section-actions">${button('HANGCHA product finder','https://www.hcforklift.com/product','outline')}${button('Official brochures',hcRoot+'#hangcha-catalogues','outline')}${button('Request technical information',hcEnquiry())}</div></div></section>`;
return pageHero({title:g.title,eyebrow:'HANGCHA · Technical resources',intro:g.description,trail:[['Solutions','/solutions/'],['HANGCHA',hcRoot],[g.title]],logoEntries:brandsFor({brand:'HANGCHA'}),action:button('Discuss your requirements',hcEnquiry())})+body+`<section class="section"><div class="wrap"><div class="section-actions">${button('All HANGCHA products',hcRoot,'outline')}${button('Product and technical guides',hcRoot+'#forklift-resources','outline')}</div></div></section>`+contactBand();}
function buildHangcha(item){return pageHero({title:'HANGCHA Forklift Dealer & Supplier in India',eyebrow:'Authorised HANGCHA partner · Ahuja Group',intro:'Ahuja Corporation Pvt. Ltd. (Ahuja Group) is an authorised HANGCHA dealer, partner and supplier in India, based in Jaipur, Rajasthan. Enquire about electric, lithium-ion, diesel and LPG forklifts, reach trucks and warehouse equipment. Supply and service coverage are confirmed for your location.',trail:[['Solutions','/solutions/'],['HANGCHA']],logoEntries:brandsFor(item),action:button('Request a quotation',hcEnquiry())})+`<section class="section hangcha-intro"><div class="wrap detail-grid"><figure class="hangcha-hero-photo">${photo(item.image,item.alt,{priority:true})}<figcaption>HANGCHA XE Series lithium-ion forklift</figcaption></figure><div class="detail-copy"><h2>Forklifts for your industrial application</h2><p>Choose equipment around load, load centre, lifting height, aisle width, duty cycle, surface conditions and charging or fuel arrangements.</p><p>Explore the manufacturer’s model examples. Supply portfolio, configuration, availability and commercial terms are confirmed for each enquiry.</p><h3>Where can I buy HANGCHA forklifts in Jaipur?</h3><p>Contact Ahuja Group, an authorised HANGCHA dealer, at our Prahladpura head office in Jaipur for equipment enquiries and quotations.</p><h3>Which HANGCHA forklifts can I enquire about?</h3><p>Our catalogue includes electric and lithium-ion forklifts, diesel and LPG forklifts, reach trucks, pallet trucks, stackers and other warehouse equipment. Our team can help you select a configuration for your application.</p><h3>How do I request a HANGCHA forklift quotation?</h3><p>Share your preferred model, required lifting capacity and height, power source, application and delivery location with our Jaipur team. We will discuss suitable options and commercial terms.</p><div class="section-actions">${button('Request a quotation',hcEnquiry())}${button('WhatsApp enquiry',company.whatsapp+'?text='+encodeURIComponent('Hello Ahuja Group, I would like to enquire about HANGCHA forklifts.'),'outline')}${button('Contact us','/contact/','outline')}${button('HANGCHA FAQs','/faq/#faq-hangcha','outline')}${button('Partnership announcement',hangchaNewsPath,'outline')}${button('Read HANGCHA forklift buying guide',articleByKey('hangcha').path,'outline')}</div></div></div></section><div class="wrap section-links"><a href="#class-one">Class I electric series</a><a href="#forklift-resources">All forklift classes &amp; technical guides</a><a href="#hangcha-range">Product range</a><a href="#hangcha-applications">Applications</a><a href="#hangcha-catalogues">Catalogues</a></div>${trainingIndex()}${classOneIndex()}<section class="section" id="hangcha-range"><div class="wrap">${sectionHead({title:'HANGCHA product range',intro:'Manufacturer-published model ranges; confirm residual capacity at the selected lift height, load centre and mast configuration.'})}<div class="hangcha-grid">${hangchaCatalogue.map(hangchaCard).join('')}</div></div></section><section class="section section--tinted" id="hangcha-applications"><div class="wrap">${sectionHead({title:'Industrial applications and selection'})}<div class="info-grid">${[['Manufacturing','Raw material movement and finished-goods handling.'],['Warehousing','Pallet transfer, high-rack storage and picking.'],['Logistics and retail','Dock loading, unloading and internal movement.'],['Outdoor and heavy industry','Select capacity, tyres and terrain configuration.'],['Automation','Assess repetitive material flows for AGV integration.'],['Operational safety','Confirm residual capacity, floor conditions, operator training and applicable safety requirements.']].map(([t,d])=>`<article class="info-card"><h3>${escape(t)}</h3><p>${escape(d)}</p></article>`).join('')}</div></div></section><section class="section" id="hangcha-catalogues"><div class="wrap">${sectionHead({title:'Official HANGCHA catalogues'})}<div class="resource-grid">${hangchaCatalogue.filter(p=>p.catalogue).map(p=>`<a href="${imagePath(p.catalogue)}" download><h3>${escape(p.title)}</h3><span>Download manufacturer PDF</span></a>`).join('')}<a href="https://www.hcforklift.com/product"><h3>Global product finder</h3><span>Manufacturer specifications</span></a><a href="https://www.hangchaetruck.com/en"><h3>HANGCHA E-Truck</h3><span>Manufacturer product information</span></a><a href="https://www.hangchaeurope.com/product"><h3>HANGCHA Europe</h3><span>Regional product information</span></a></div><p>Product imagery and brochures © HANGCHA. Specifications vary by market and configuration.</p></div></section><section class="section section--tinted"><div class="wrap">${sectionHead({title:'Related material handling solutions'})}<div class="resource-grid"><a href="/solutions/material-handling/"><h3>StackEasy</h3><p>Material handling and lifting equipment</p></a><a href="/solutions/aerial-work-platforms/"><h3>Dingli</h3><p>Industrial aerial access equipment</p></a></div></div></section>`+contactBand();}
const dingliGroupPath=g=>dingliRoot+g.id+'/';
const dingliModelPath=m=>dingliRoot+'models/'+m.id+'/';
const dingliQuote=(name)=>'/contact/?'+new URLSearchParams({type:'equipment',interest:'DINGLI',context:name})+'#enquire';
const dingliBrand=()=>brandsFor({brand:'Dingli'});
const dingliGroupFor=m=>dingliGroups.find(g=>g.id===m.group);
const dingliImage=(g,m)=>m&&dingliArtwork.has(m.id)?dingliArtwork.get(m.id):dingliArtwork.get(g.id);
function dingliVisual(g,m,priority=false){const img=dingliImage(g,m);return img?`<figure class="detail-figure dingli-photo"><a class="inspect-image" href="${imagePath(img)}" data-caption="${escape(m&&dingliArtwork.has(m.id)?m.code:dingliArtLabels[g.id])}">${photo(img,m&&dingliArtwork.has(m.id)?g.brand+' '+m.code:g.brand+' '+dingliArtLabels[g.id],{priority})}</a><figcaption>${escape(m&&dingliArtwork.has(m.id)?'Model photograph':'Product family illustration; configurations vary.')}</figcaption></figure>`:'';}
function dingliContact(name){return `<div class="section-actions">${button('Request a quotation',dingliQuote(name))}${button('WhatsApp enquiry','https://wa.me/917023301333?text='+encodeURIComponent('Hello Ahuja Group, I would like to enquire about '+name+'.'),'outline')}${button('Contact us','/contact/','outline')}</div><p class="source-note"><a href="tel:${dingliContacts.tel}">${escape(dingliContacts.phone)}</a> · <a href="mailto:${dingliContacts.email}">${escape(dingliContacts.email)}</a></p>`;}
function dingliGroupCards(){return `<div class="hangcha-grid dingli-group-grid">${dingliGroups.map(g=>`<article class="info-card hangcha-card dingli-group-card">${dingliArtwork.has(g.id)?`<a class="hangcha-photo" href="${dingliGroupPath(g)}">${photo(dingliArtwork.get(g.id),g.brand+' '+dingliArtLabels[g.id])}</a>`:''}<div class="hangcha-card-copy"><p class="eyebrow">${escape(g.brand)} · ${escape(g.height)}</p><h3><a href="${dingliGroupPath(g)}">${escape(g.title)}</a></h3><p>${escape(g.power)}</p><p><strong>Safe working load:</strong> ${escape(g.load)}</p>${button('View range and specifications',dingliGroupPath(g),'outline')}${button('Request a quotation',dingliQuote(g.brand+' '+g.title))}</div></article>`).join('')}</div>`;}
function dingliModelTable(models){return `<div class="table-scroll" tabindex="0" role="region" aria-label="DINGLI model specifications"><table><thead><tr><th scope="col">Model</th><th scope="col">Working height / class</th><th scope="col">Safe working load</th><th scope="col">Power</th><th scope="col">Configuration</th></tr></thead><tbody>${models.map(m=>`<tr><th scope="row"><a href="${dingliModelPath(m)}">${escape(m.code)}</a></th><td>${escape(m.height)}${m.nominal?' (family / nominal class)':''}</td><td>${escape(m.load)}</td><td>${escape(m.power)}</td><td>${escape(m.kind)}</td></tr>`).join('')}</tbody></table></div>`;}
function buildDingli(item){return pageHero({title:'DINGLI Aerial Work Platforms',eyebrow:'Boom lifts · Scissor lifts · Vertical access · Spider lifts',intro:item.description,trail:[['Solutions','/solutions/'],['DINGLI']],logoEntries:dingliBrand(),action:button('Request a quotation',dingliQuote('DINGLI aerial work platform'))})+`<section class="section" id="overview"><div class="wrap detail-grid"><figure class="detail-figure">${photo(item.image,item.alt,{priority:true})}<figcaption>DINGLI aerial access equipment</figcaption></figure><div class="detail-copy"><h2>Industrial access and material handling</h2><p>Explore modular booms, scissor lifts, vertical mast lifts, stock pickers and TEUPEN LEO spider lifts from the DINGLI by Ahuja Group brochure. Equipment selection depends on working height, outreach, safe working load, surface conditions, access width and power source.</p>${detailItems(item)}${dingliContact('DINGLI aerial work platform')}</div></div></section><div class="wrap section-links"><a href="#dingli-range">Product range</a><a href="#dingli-scissor-examples">Scissor specifications</a><a href="#dingli-ac-benefits">AC+ features</a><a href="#selection">Selection guide</a><a href="#related">Related solutions</a></div><section class="section section--tinted" id="dingli-range"><div class="wrap">${sectionHead({title:'Complete DINGLI and TEUPEN equipment range',intro:'All brochure-listed model designations are individually searchable. Nominal scissor height classes and grouped spider-lift ranges are not exact model ratings.'})}${dingliGroupCards()}</div></section><section class="section" id="dingli-scissor-examples"><div class="wrap"><h2>Scissor lift platform examples</h2>${listTable(['Series','Working height','Platform length × width','Safe working load'],dingliScissorExamples)}<p>Brochure reference: page 4. Platform dimensions and loads shown for example configurations only.</p></div></section><section class="section section--tinted" id="dingli-ac-benefits"><div class="wrap"><h2>AC+ scissor series: 14 design benefits</h2>${listTable(['Category','Feature / manufacturer comparison'],acBenefits)}<p>Manufacturer comparison values are model- and duty-dependent. AC+ hydraulic designs and fully oil-free PA variants are not interchangeable.</p></div></section><section class="section" id="dingli-components"><div class="wrap"><h2>Modular boom engineering</h2><p>The brochure highlights reinforced telescopic arms, compact transport dimensions, common structural components and electric, diesel, hybrid and mild-hybrid power choices. Component brands shown include Hengli, Telemecanique Sensors, Deutz, Kubota, Dana / Brevini, HBS, Fullriver, Bosch Rexroth, Parker and Donaldson. Actual component supply varies by configuration.</p></div></section>${selectionTable(item)}<section class="section" id="related"><div class="wrap"><h2>Related industrial solutions</h2><div class="resource-grid"><a href="/solutions/material-handling/"><h3>StackEasy</h3><p>Material handling and lifting equipment</p></a><a href="/solutions/hangcha-forklifts/"><h3>HANGCHA</h3><p>Forklifts and warehouse equipment</p></a><a href="/services/"><h3>Services and support</h3><p>Technical and commercial enquiries</p></a><a href="/projects/"><h3>Project portfolio</h3><p>Industrial project references</p></a></div></div></section>`+contactBand();}
function buildDingliGroup(g){const models=dingliModels.filter(m=>m.group===g.id);return pageHero({title:g.brand+' '+g.title,eyebrow:'Aerial work platforms · '+g.height,intro:g.power+' · '+g.load,trail:[['Solutions','/solutions/'],['DINGLI',dingliRoot],[g.title]],logoEntries:dingliBrand(),action:button('Request a quotation',dingliQuote(g.brand+' '+g.title))})+`<section class="section"><div class="wrap ${dingliArtwork.has(g.id)?'detail-grid':''}">${dingliVisual(g,null,true)}<div class="detail-copy"><h2>Range overview</h2>${listTable(['Parameter','Brochure reference'],[['Working height range',g.height],['Safe working load',g.load],['Power / configuration',g.power]])}<ul class="detail-list">${g.features.map(v=>`<li>${escape(v)}</li>`).join('')}</ul>${dingliContact(g.brand+' '+g.title)}</div></div></section>${models.length?`<section class="section section--tinted" id="models"><div class="wrap">${sectionHead({title:'Model range and specifications',intro:'Select the exact model for a quotation. Values reflect the brochure’s matrix; verify the current rated load chart and working envelope before selection.'})}${dingliModelTable(models)}</div></section>`:''}${g.id.includes('scissors')?`<section class="section"><div class="wrap"><h2>Platform size and safe working load examples</h2>${listTable(['Series','Working height','Platform length × width','Safe working load'],dingliScissorExamples)}${g.id==='slab-scissors'?`<h2>AC+ series design benefits</h2>${listTable(['Category','Feature / comparison'],acBenefits)}`:''}</div></section>`:''}<section class="section"><div class="wrap"><p>Reference: DINGLI by Ahuja Group brochure, page ${g.page}. Confirm current model availability, configuration and safe operating limits.</p>${button('All DINGLI product families',dingliRoot+'#dingli-range','outline')}</div></section>`+contactBand();}
function buildDingliModel(m){const g=dingliGroupFor(m);return pageHero({title:g.brand+' '+m.code,eyebrow:g.title,intro:m.kind+' · '+m.power,trail:[['Solutions','/solutions/'],['DINGLI',dingliRoot],[g.title,dingliGroupPath(g)],[m.code]],logoEntries:dingliBrand(),action:button('Request a quotation',dingliQuote(g.brand+' '+m.code))})+`<section class="section"><div class="wrap ${dingliImage(g,m)?'detail-grid':''}">${dingliVisual(g,m,true)}<div class="detail-copy"><h2>Technical specifications</h2>${listTable(['Parameter','Brochure reference'],[['Model',m.code],['Working height'+(m.nominal?' (nominal class / family range)':''),m.height],['Safe working load',m.load],['Power',m.power],['Configuration',m.kind]])}<p>Confirm platform capacity throughout the working envelope, outreach, dimensions, wind rating, occupant limits, terrain and power configuration with the current model datasheet. A family range or nominal height class is not an exact model specification.</p>${dingliContact(g.brand+' '+m.code)}</div></div></section><section class="section section--tinted"><div class="wrap"><h2>Series engineering features</h2><ul class="detail-list">${g.features.map(v=>`<li>${escape(v)}</li>`).join('')}</ul><p>Features apply to the series and may vary by model or option. Reference: DINGLI by Ahuja Group brochure, page ${g.page}.</p>${button('Compare other models',dingliGroupPath(g),'outline')}${button('All DINGLI product families',dingliRoot+'#dingli-range','outline')}</div></section>`+contactBand();}
const stackGroupPath=g=>stackRoot+'range/'+g[0]+'/';
const stackProductPath=p=>stackRoot+'products/'+p.id+'/';
const stackGroupFor=p=>stackGroups.find(g=>g[0]===p.group);
const stackQuote=p=>'/contact/?'+new URLSearchParams({type:'equipment',interest:'STACKEASY',context:typeof p==='string'?p:'StackEasy '+stackCode(p)+' – '+p.title})+'#enquire';
const stackPhoto=p=>stackArtwork.get(p.art)||stackArtwork.get(p.priorArt);
const stackCode=p=>p.sheetData?.code&&p.sheetData.code!=='Not stated'?p.sheetData.code:p.code;
const stackDisplaySpecs=p=>p.sheetData?.specs||p.specs;
function stackContactActions(p){const name=typeof p==='string'?p:'StackEasy '+stackCode(p)+' – '+p.title;return `<div class="section-actions">${button('Request a quotation',stackQuote(p))}${button('WhatsApp enquiry','https://wa.me/917023301333?text='+encodeURIComponent('Hello Ahuja Group, please quote '+name+'.'),'outline')}${button('Contact us','/contact/','outline')}</div><p class="source-note"><a href="tel:${stackContact.tel}">${escape(stackContact.phone)}</a> · <a href="mailto:${stackContact.email}">${escape(stackContact.email)}</a></p>`;}
function stackCard(p){const img=stackPhoto(p);return `<article class="info-card hangcha-card stack-product-card">${img?`<a class="hangcha-photo" href="${stackProductPath(p)}">${photo(img,'StackEasy '+p.title)}</a>`:''}<div class="hangcha-card-copy"><p class="eyebrow">${escape(stackCode(p))} · ${escape(p.capacity)}</p><h3><a href="${stackProductPath(p)}">${escape(p.title)}</a></h3><dl class="hangcha-specs">${stackDisplaySpecs(p).slice(0,3).map(([k,v])=>`<div><dt>${escape(k)}</dt><dd>${escape(v)}</dd></div>`).join('')}</dl><div class="section-actions">${button('View specifications',stackProductPath(p),'outline')}${button('Request a quotation',stackQuote(p))}</div></div></article>`;}
function stackGroupCards(){return `<div class="resource-grid stack-family-grid">${stackGroups.map(g=>`<a href="${stackGroupPath(g)}"><h3>${escape(g[1])}</h3><p>${escape(g[2])}</p><span>${stackProducts.filter(p=>p.group===g[0]).length} configurations</span></a>`).join('')}</div>`;}
function stackCatalogue(){return `<section class="section section--tinted" id="stackeasy-catalogue"><div class="wrap">${sectionHead({title:'StackEasy complete product catalogue',intro:'Handle With Ease. Explore the complete equipment range, original product codes, castors, wheels and spare components.'})}${stackGroupCards()}<p>104 product entries from the product specifications sheet are included alongside the September 2025 brochure. For spare parts not listed, supply the equipment model, dimensions and required component to our team.</p>${button('Request spare parts',stackQuote('StackEasy material handling equipment spare parts'),'outline')}<div class="section-links">${stackGroups.map(g=>`<a href="#stack-${g[0]}">${escape(g[1])}</a>`).join('')}</div>${stackGroups.map(g=>`<section id="stack-${g[0]}" class="stack-category"><h2>${escape(g[1])}</h2><p>${escape(g[2])}</p><div class="hangcha-grid stack-product-grid">${stackProducts.filter(p=>p.group===g[0]).map(stackCard).join('')}</div></section>`).join('')}</div></section>`;}
function buildStackGroup(g){const products=stackProducts.filter(p=>p.group===g[0]);return pageHero({title:'StackEasy '+g[1],eyebrow:'Handle With Ease',intro:g[2],trail:[['Solutions','/solutions/'],['StackEasy',stackRoot],[g[1]]],logoEntries:brandsFor({brand:'StackEasy'}),action:button('Request a quotation',stackQuote('StackEasy '+g[1]))})+`<section class="section"><div class="wrap"><div class="hangcha-grid stack-product-grid">${products.map(stackCard).join('')}</div><h2>Compare models</h2>${listTable(['Model','Product configuration','Capacity'],products.map(p=>[stackCode(p),p.title,p.capacity]))}<p>Specifications reflect the StackEasy brochure and product specifications sheet. Confirm actual supply configuration and component ratings.</p>${button('Complete StackEasy catalogue',stackRoot+'#stackeasy-catalogue','outline')}</div></section>`+contactBand();}
function buildStackProduct(p){const g=stackGroupFor(p),img=stackPhoto(p);return pageHero({title:'StackEasy '+p.title,eyebrow:stackCode(p)+' · '+p.capacity,intro:g[2],trail:[['Solutions','/solutions/'],['StackEasy',stackRoot],[g[1],stackGroupPath(g)],[p.title]],logoEntries:brandsFor({brand:'StackEasy'}),action:button('Request a quotation',stackQuote(p))})+`<section class="section"><div class="wrap ${img?'detail-grid':''}">${img?`<figure class="detail-figure stack-photo"><a class="inspect-image" href="${imagePath(img)}" data-caption="${escape('StackEasy '+p.title)}">${photo(img,'StackEasy '+p.title,{priority:true})}</a><figcaption>${stackArtwork.has('sheet-'+p.sheetRow)?'Original specification-sheet product photograph. Confirm supplied configuration.':'Original StackEasy product family photograph; model configuration may differ.'}</figcaption></figure>`:''}<div class="detail-copy"><h2>Technical specifications</h2>${p.sheetData?listTable(['Parameter','Specification sheet value'],[['Product code',p.sheetData.code],...p.sheetData.specs]):listTable(['Parameter','Catalogue value'],[['Product code',p.code],...p.specs])}${p.sheetData?.note?`<p class="source-note">${escape(p.sheetData.note)}</p>`:''}${p.sheetData&&!p.sheet?`<details class="stack-prior-specs"><summary>September 2025 brochure reference</summary>${listTable(['Parameter','Earlier brochure value'],[['Product code',p.code],...p.specs])}<p>Where published values differ, confirm the configuration before ordering.</p></details>`:''}${p.note&&!p.sheet?`<p class="source-note">${escape(p.note)}</p>`:''}${stackContactActions(p)}</div></div></section><section class="section section--tinted"><div class="wrap"><h2>Features and applications</h2><ul class="detail-list">${p.features.map(f=>`<li>${escape(f)}</li>`).join('')}</ul><p>${p.sheetData?'Source: StackEasy Product Specifications Sheet, page '+p.sheetData.page+', entry '+p.sheetData.n+'.':'Source: StackEasy Material Handling Equipment brochure, September 2025, page '+p.page+'.'} Confirm the current technical drawing, actual configuration, applicable load limits and availability with our team.</p><div class="section-actions">${button('Compare related products',stackGroupPath(g),'outline')}${button('Complete StackEasy catalogue',stackRoot+'#stackeasy-catalogue','outline')}</div></div></section>`+contactBand();}
function buildDetail(kind,item) {
 if(kind==='solutions'&&item.slug==='aerial-work-platforms')return buildDingli(item);
 if(kind==='solutions'&&item.slug==='hangcha-forklifts')return buildHangcha(item)+hcGlobalSummary();
 const isProject=kind==='projects', listTitle=isProject?'Projects':'Solutions', system=isProject?systemFor(item):item;
 const related=isProject?projects.filter(p=>p.slug!==item.slug&&p.category===item.category):projects.filter(p=>systemFor(p)?.slug===item.slug);
 return `${pageHero({title:label(item),eyebrow:item.brand||item.category,intro:item.description,trail:[[listTitle,'/'+kind+'/'],[label(item)]],logoEntries:isProject?[]:brandsFor(item)})}
 <div class="wrap section-links"><a href="#overview">Overview</a>${!isProject&&item.slug==='material-handling'?'<a href="#stackeasy-catalogue">Complete StackEasy catalogue</a>':''}<a href="#${isProject?'evidence':'selection'}">${isProject?'Project scope':'Selection guide'}</a><a href="#related">Related work</a><a href="/services/">Support</a></div>
 <section class="section detail-section" id="overview"><div class="wrap detail-grid"><figure class="detail-figure"><a class="detail-image inspect-image" href="${imagePath(item.image)}" data-caption="${escape(item.alt)}">${photo(item.image,item.alt,{priority:true})}</a><figcaption>${isProject?'System illustration':'Equipment overview'}</figcaption></figure><div class="detail-copy"><h2>${isProject?'Requirement and system':'Solution overview'}</h2>${paragraphs(item.description)}${isProject?projectFacts(item):detailItems(item)+productFamilyLinks(item.slug)}${item.slug==='material-handling'?`<h3>StackEasy manual hydraulic stacker</h3><p>Manual hydraulic stacker for lifting and positioning palletised material. Confirm model-specific specifications before ordering.</p><a class="text-link" href="/#stacker-lift">Explore the StackEasy stacker <span class="arrow-icon" aria-hidden="true"></span></a>`:''}<div class="section-actions">${button(isProject?'Discuss a similar project':'Ask about this system',enquiry(isProject?'project':'equipment',item.title))}</div></div></div></section>
 ${!isProject&&item.slug==='material-handling'?stackCatalogue():''}${isProject?`<section class="section section--tinted" id="evidence"><div class="wrap">${sectionHead({eyebrow:'Project scope',title:'System and application'})}<dl class="decision-list"><div><dt>Client application</dt><dd>${escape(item.industry)}</dd></div><div><dt>System</dt><dd>${escape(item.material)} · ${escape(item.category)}</dd></div><div><dt>Engineering enquiries</dt><dd>Contact our team for application-specific scope and technical requirements.</dd></div></dl><p class="source-note"><a href="${escape(item.source)}">Project portfolio</a> · <a href="/summaries/${item.slug}.html" download>Download project summary</a></p>${system?button('Explore the related system',homePath('solutions',system),'outline'):''}</div></section>`:selectionTable(item)}
 <section class="section" id="related"><div class="wrap">${sectionHead({title:isProject?'Related projects':'Project references',action:button('View project portfolio','/projects/','outline')})}${related.length?cardGrid(related,'projects'):'<p>Contact our team for relevant project references.</p>'}</div></section>${contactBand()}`;
}

function enquiryForm() {
 const field=(name,label,required=false)=>`<label>${label}${required?' (required)':''}<input name="${name}" maxlength="200" ${name==='name'?'autocomplete="name"':name==='company'?'autocomplete="organization"':name==='location'?'autocomplete="address-level2"':''} ${required?'required':''}></label>`;
 return `<form class="contact-form" id="request-form" action="/api/enquiries" method="post">
 <label>Enquiry type (required)<select name="type" required><option value="project">New project</option><option value="equipment">Equipment enquiry</option><option value="service">Service request</option></select></label>
 <div class="form-grid">${field('name','Name',true)}${field('company','Company',true)}${field('contact','Email or phone',true)}${field('location','Site location',true)}</div>
 <label>Product interest<select name="interest" id="product-interest"><option value="">Select product or system</option>${businessVerticals.map(([n])=>`<option>${escape(n)}</option>`).join('')}${partnerBrands.filter(([n])=>!businessVerticals.some(([v])=>v.toLowerCase()===n.toLowerCase())).map(([n])=>`<option>${escape(n)}</option>`).join('')}</select></label>
 ${field('context','System, equipment or project reference')}
 <fieldset id="forklift-fields" hidden disabled><legend>HANGCHA forklift requirements</legend><div class="form-grid"><label>Forklift type<select name="forklift"><option value="">Select forklift type</option>${hangchaProducts.map(p=>`<option>${escape(p.category)}</option>`).join('')}</select></label><label>Required load capacity (kg)<input name="load" type="number" min="1" max="100000" step="1"></label><label>Required lifting height (mm)<input name="lift" type="number" min="0" max="50000" step="1"></label><label>Fuel or battery preference<select name="power"><option value="">To be discussed</option><option>Lithium-ion</option><option>Lead-acid</option><option>Diesel</option><option>LPG</option><option>Other</option></select></label><label>Quantity<input name="quantity" type="number" min="1" max="10000" step="1"></label>${field('application','Application / duty cycle')}</div></fieldset>
 <label>Requirement (required)<textarea name="description" required maxlength="3000"></textarea></label>
 <label id="technical-label">Optional technical details (pressure, flow, capacity or target date)<textarea name="technical" maxlength="2000"></textarea></label>
 <div class="visually-hidden" aria-hidden="true"><label>Leave blank<input name="website" tabindex="-1" autocomplete="off"></label></div>
 <p>We use these details to respond to your request. Do not include confidential drawings or sensitive personal information. If the online service is unavailable, contact the team directly below.</p>
 <label class="consent"><input type="checkbox" name="consent" value="yes" required> I agree to be contacted regarding this enquiry.</label>
 <div class="enquiry-actions"><button class="button button--solid" type="submit">Submit enquiry</button><button class="button button--outline" type="button" id="email-enquiry" data-recipient="${escape(email)}">Prepare email enquiry</button></div><p id="form-status" role="status" aria-live="polite"></p><noscript><p>JavaScript is required for this enquiry form. Alternatively, call or email the team below.</p></noscript></form>`;
}
function buildServices() {
 return `${pageHero({title:'Services & support.',eyebrow:'Equipment lifecycle',intro:'Installation, commissioning, preventive maintenance and breakdown support.',trail:[['Services & Support']],action:button('Request service',enquiry('service'))})}
 <section class="section service-identity"><div class="wrap">${brand()}<p>Ahuja Group · Industrial engineering, installation and lifecycle support</p></div></section>${serviceSection()}${processSection()}<section class="section"><div class="wrap">${sectionHead({title:'Prepare your service request.',intro:'Include equipment family, model, site location, symptoms, operating conditions and urgency. Service availability is confirmed for each location.'})}${button('Request equipment support',enquiry('service'))}</div></section>${contactBand()}`;
}
function buildContact() {
  return `
${pageHero({ title: 'Contact Ahuja Group', eyebrow: 'Contact Ahuja Group', intro: 'Talk to our team about equipment, project requirements or an industrial solution for your site.', trail: [['Contact']], action: button('Submit an enquiry', '#enquire') })}
<section class="section contact-section" id="enquire">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Enquiries', title: 'Submit an industrial enquiry' })}
    ${enquiryForm()}
    <h2 class="direct-heading">Direct contacts</h2>
    <div class="contact-options">
      ${contacts.map((contact) => `<article class="contact-card"><h3>${escape(contact.title)}</h3><a href="${escape(tel(contact.phone))}">${escape(contact.phone)}</a>${contact.email ? `<a href="mailto:${escape(contact.email)}">${escape(contact.email)}</a>${button('WhatsApp our team', company.whatsapp, 'outline')}` : ''}</article>`).join('')}
    </div>
  </div>
</section>
<section class="section section--tinted"><div class="wrap">
  ${sectionHead({ eyebrow: 'Jaipur, India', title: 'Jaipur office locations' })}
  <div class="info-grid">
    ${facilities.map((office) => `<article class="info-card">${photo(office.image, office.alt)}<div><h3>${escape(office.title)}</h3><address>${escape(office.address)}</address><a class="text-link" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(`Ahuja Group, ${office.address}`)}">Get directions <span class="arrow-icon" aria-hidden="true"></span></a></div></article>`).join('')}
  </div>
</div></section>`;
}

function layout({ title, description, body, path, active = '/', page = 'detail', image = images.heroAlternate }) {
  const canonical = new URL(path, origin).href;
  const siteTitle = path === '/' ? 'Ahuja Group | Industrial Equipment & EPC Solutions in India | Jaipur' : `${title} | ${name}`;
  const thumbnail = imagePath(image);
  const noindex = page === 'error' || path === '/search/';
  const pageMetadata = {'@context':'https://schema.org','@type':path==='/contact/'?'ContactPage':path==='/company/'?'AboutPage':path==='/solutions/'||path==='/projects/'||path==='/site-map/'||path==='/news/'||path==='/brands/'||path==='/articles/'?'CollectionPage':'WebPage','@id':canonical+'#webpage',url:canonical,name:siteTitle,description:description || launchDescription,isPartOf:{'@id':origin+'/#website'},inLanguage:'en-IN',publisher:{'@id':origin+'/#organization'}};
  const relatedBrands=path==='/brands/'?brandProfiles.filter(p=>p.key!=='industrial-epc'):brandRelatedProfiles(path).filter(p=>p.key!=='industrial-epc');
  if(relatedBrands.length)pageMetadata.about=relatedBrands.map(p=>({'@type':'Brand',name:p.name,...(p.manufacturer?{url:p.manufacturer}:{})}));
  const metadata = {
    '@context': 'https://schema.org',
    '@type': ['Organization','Corporation'],
    '@id': origin + '/#organization',
    name,
    legalName: company.legalName,
    description: company.description+' Based in Jaipur, Rajasthan, India, Ahuja Group serves industrial customers across India. Brand-specific supply and service coverage is confirmed for each enquiry.',
    areaServed:{'@type':'Country',name:'India'},
    address: {'@type':'PostalAddress',streetAddress:'B-85, Bais Godam Industrial Area',addressLocality:'Jaipur',addressRegion:'Rajasthan',postalCode:'302006',addressCountry:'IN'},
    contactPoint: {'@type':'ContactPoint',telephone:phone,email,contactType:'sales',areaServed:'IN'},
    location: facilities.map((office,i)=>({'@type':'Place',name:office.title,address:{'@type':'PostalAddress',streetAddress:i===0?'A-185, Prahladpura Industrial Area':'B-85, Bais Godam Industrial Area',addressLocality:'Jaipur',addressRegion:'Rajasthan',postalCode:i===0?'302022':'302006',addressCountry:'IN'}})),
    sameAs:['https://ahujagroup.in/'],
    url: origin,
    foundingDate: String(company.founded || 1970),
    email,
    telephone: phone,
    ...(imageFile(images.logo) ? { logo: origin + imagePath(images.logo) } : {}),
  };
  const websiteMetadata = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': origin + '/#website',
    name: 'Ahuja Group',
    alternateName: ['Ahuja Corporation Pvt. Ltd.', 'ahujagroup.site'],
    url: origin + '/',
    creator: developerCredit,
    creditText,
    maintainer: developerCredit,
    publisher: { '@id': origin + '/#organization' }
  };
  const crumbParts=path.split('/').filter(Boolean);
  const crumbLabels={'solutions':'Solutions','projects':'Projects','company':'Company','news':'News','resources':'Resources','articles':'Articles'};
  const crumbItems=[{name:'Home',item:origin+'/'}];
  if(crumbParts.length>1&&crumbParts[0]!=='resources')crumbItems.push({name:crumbLabels[crumbParts[0]]||crumbParts[0],item:origin+'/'+crumbParts[0]+'/'});
  if(crumbParts.length)crumbItems.push({name:title,item:canonical});
  const breadcrumbMetadata=crumbParts.length?{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:crumbItems.map((item,i)=>({'@type':'ListItem',position:i+1,...item}))}:null;
  const serviceItem=solutions.find(s=>homePath('solutions',s)===path);
  // Enquiry-only catalogue: no fabricated offers, ratings or product rich-result claims.
  const catalogueMetadata=path==='/solutions/hangcha-forklifts/'?{'@context':'https://schema.org','@type':'ItemList',name:'HANGCHA forklift catalogue',itemListElement:hangchaCatalogue.filter(p=>p.id!=='warehouse'&&p.id!=='agv').map((p,i)=>({'@type':'ListItem',position:i+1,name:'HANGCHA '+p.title,url:canonical+'#hangcha-'+p.id}))}:null;
  if(['/solutions/hangcha-forklifts/','/solutions/material-handling/','/solutions/aerial-work-platforms/','/solutions/tufit-hydraulic-fittings/'].includes(path))pageMetadata['@type']='CollectionPage';
  const serviceMetadata=serviceItem?{'@context':'https://schema.org','@type':'Service',name:serviceItem.title,description:serviceItem.description,serviceType:serviceItem.category,provider:{'@id':origin+'/#organization'},areaServed:{'@type':'Country',name:'India'},url:canonical}:null;
  const publishedArticle=brandArticles.find(a=>a.path===path);
  if(publishedArticle){pageMetadata.about=publishedArticle.key==='industrial-epc'?{'@type':'Thing',name:'Industrial EPC'}:{'@type':'Brand',name:publishedArticle.profile.name};}
  const articleMetadata=path===hangchaNewsPath||publishedArticle?{'@context':'https://schema.org','@type':'Article','@id':canonical+'#article',headline:publishedArticle?.title||hangchaNewsTitle,description:publishedArticle?.description||hangchaNewsDescription,datePublished:publishedArticle?articleDate:hangchaNewsDate,author:{'@id':origin+'/#organization'},publisher:{'@id':origin+'/#organization'},mainEntityOfPage:{'@id':canonical+'#webpage'},inLanguage:'en-IN',...(publishedArticle?{wordCount:articleWords(publishedArticle)}:{}),...(thumbnail?{image:origin+thumbnail}:{})}:null;
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(siteTitle)}</title>
  <meta name="description" content="${escape(description || launchDescription)}">
  <meta name="theme-color" content="#F7F6F1">
  <meta name="author" content="Vijay Kumar">
  <meta name="creator" content="Vijay Kumar">
  <meta name="designer" content="Vijay Kumar">
  <meta name="maintainer" content="Vijay Kumar">
  <link rel="author" href="/humans.txt" type="text/plain">
  <meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}">
  <link rel="canonical" href="${canonical}">
  <meta property="og:type" content="${articleMetadata?'article':'website'}">
  <meta property="og:site_name" content="Ahuja Group">
  <meta property="og:locale" content="en_IN">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escape(siteTitle)}">
  <meta name="twitter:description" content="${escape(description || launchDescription)}">
  ${thumbnail ? `<meta name="twitter:image" content="${origin}${escape(thumbnail)}">` : ''}
  <meta property="og:title" content="${escape(siteTitle)}">
  <meta property="og:description" content="${escape(description || launchDescription)}">
  <meta property="og:url" content="${canonical}">
  ${thumbnail ? `<meta property="og:image" content="${origin}${escape(thumbnail)}">` : ''}
  <link rel="icon" href="/favicon.ico" type="image/vnd.microsoft.icon" sizes="16x16 32x32 48x48 96x96">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180">
  <link rel="manifest" href="/manifest.webmanifest">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-title" content="Ahuja Group">
  <script defer src="/assets/pwa.js?v=${assetVersion}"></script>
  <link rel="preload" href="/assets/fonts/manrope.woff2" as="font" type="font/woff2" crossorigin>
  <script src="/assets/theme-init.js?v=${assetVersion}"></script>
  <link rel="stylesheet" href="/assets/site.css?v=${assetVersion}">
  <script type="application/ld+json">${JSON.stringify(metadata).replace(/</g, '\\u003c')}</script>
  <script type="application/ld+json">${JSON.stringify(websiteMetadata).replace(/</g, '\\u003c')}</script>
  <script type="application/ld+json">${JSON.stringify(pageMetadata).replace(/</g, '\\u003c')}</script>
  ${breadcrumbMetadata&&!noindex?`<script type="application/ld+json">${JSON.stringify(breadcrumbMetadata).replace(/</g,'\\u003c')}</script>`:''}
  ${serviceMetadata?`<script type="application/ld+json">${JSON.stringify(serviceMetadata).replace(/</g,'\\u003c')}</script>`:''}
  ${catalogueMetadata?`<script type="application/ld+json">${JSON.stringify(catalogueMetadata).replace(/</g,'\\u003c')}</script>`:''}
  ${articleMetadata?`<script type="application/ld+json">${JSON.stringify(articleMetadata).replace(/</g,'\\u003c')}</script>`:''}
  <script defer src="/assets/site.js?v=${assetVersion}"></script>
  <script type="module" src="/assets/scroll-effects.mjs?v=${assetVersion}"></script>
  <script type="module" src="/assets/cursor-effects.mjs?v=${assetVersion}"></script>
  ${page === 'home' ? '<script type="module" src="/assets/stacker-motion.mjs"></script>' : ''}

  <noscript><style>.nav-toggle{display:none!important}@media(max-width:860px){.site-nav{display:flex!important;position:static!important;flex-wrap:wrap}.header-inner{flex-wrap:wrap}}</style></noscript>
</head>
<body id="top" data-page="${escape(page)}">
  <a class="skip-link" href="#main-content">Skip to content</a>
  ${header(active)}
  <main id="main-content" tabindex="-1">${body}</main>
  <div id="cursor-glow" aria-hidden="true"><img class="cursor-fitting" src="/assets/cursor-fitting.webp?v=${assetVersion}" alt="" width="44" height="43" decoding="async"></div>
  ${footer()}
<aside id="cookie-banner" class="cookie-banner" hidden aria-label="Cookie preferences"><div><h2>Cookie preferences</h2><p>We use essential browser storage to remember your preferences. Optional cookies are off unless you accept them. No advertising or analytics cookies are currently installed. <a href="/privacy/">Learn more</a>.</p></div><div class="cookie-actions"><button type="button" class="button button--outline" data-cookie="essential">Reject optional</button><button type="button" class="button button--solid" data-cookie="all">Accept all</button></div></aside>
<dialog id="image-dialog" aria-label="Expanded engineering image"><button type="button" class="button" id="close-image">Close image</button><figure><img alt=""><figcaption></figcaption></figure></dialog>
</body>
</html>
`;
}

const nationalSearchPages=new Map([["/solutions/hangcha-forklifts/",["HANGCHA Forklift Dealer & Supplier in India","Ahuja Group is an authorised HANGCHA dealer based in Jaipur, India. Explore electric, lithium-ion, diesel and LPG forklifts and request a quotation."]],["/solutions/tufit-hydraulic-fittings/",["TUFIT Hydraulic Fittings Manufacturer in India | Jaipur","TUFIT manufactures hydraulic and instrumentation fittings, adaptors, hose assemblies and tube clamps in Jaipur, Rajasthan, India. Request a quotation."]],["/solutions/pneumatic-automation/",["FESTO Automation Supplier in India | Authorised Dealer Jaipur","Contact Ahuja Group, a FESTO dealer based in Jaipur, India, for cylinders, valves, air preparation, vacuum and electric automation enquiries."]],["/solutions/aerial-work-platforms/",["DINGLI Scissor & Boom Lift Supplier in India | Jaipur","Ahuja Group is a DINGLI dealer based in Jaipur, Rajasthan, India. Enquire about scissor lifts, boom lifts and aerial access equipment."]],["/solutions/material-handling/",["StackEasy Material Handling Equipment in India | Jaipur","Explore StackEasy pallet trucks, stackers, lifting tables and industrial handling equipment with Ahuja Group in Jaipur, Rajasthan, India."]],["/solutions/compressed-air-piping/",["Industrial EPC & Compressed Air Piping Contractor in India","Ahuja Group, Jaipur, provides industrial compressed air piping design, supply, installation and commissioning. Explore project references across India."]],["/solutions/industrial-water-piping/",["KPT PPR Industrial Water Piping Supplier in India | Jaipur","KPT Greentherm PPR water piping and turnkey industrial installation enquiries in India. Contact Ahuja Group's Jaipur engineering team."]],["/solutions/air-compressors/",["ANEST IWATA Air Compressors in India | Rajasthan Dealer","Contact Ahuja Group, an ANEST IWATA dealer in Rajasthan, India, for industrial compressor, vacuum pump, air treatment and service enquiries."]],["/solutions/crackamite/",["CRACKAMITE Non-Explosive Demolition Products in India | Jaipur","Contact Ahuja Group in Jaipur, India, for professional CRACKAMITE product enquiries and current manufacturer safety documentation."]],["/solutions/",["Industrial Equipment, Automation & EPC Solutions in India","Ahuja Group in Jaipur, India: industrial piping, TUFIT fittings, FESTO automation, HANGCHA forklifts, DINGLI lifts and StackEasy equipment."]],["/solutions/quickair-aluminium-piping/",["QuickAir Aluminium Compressed Air Piping in India | Jaipur","Explore QuickAir aluminium compressed air distribution and turnkey piping project enquiries through Ahuja Group in Jaipur, India."]],["/solutions/quickair-stainless-steel-piping/",["QuickAir Stainless Steel Air Piping in India | Jaipur","Explore QuickAir stainless steel compressed air pipe and fittings for suitable industrial applications. Ahuja Group, Jaipur, India."]],["/solutions/unipro-composite-piping/",["UNIPRO PneuAir Composite Piping Supplier in India | Jaipur","Ahuja Group, Jaipur, India, handles UNIPRO PneuAir multilayer composite piping, compatible fittings and industrial project enquiries."]],["/solutions/kpt-pneumato-air-piping/",["KPT Pneumato Compressed Air Piping in India | Jaipur","Enquire about KPT Pneumato compressed air piping and compatible components with Ahuja Group's engineering team in Jaipur, India."]],["/solutions/festo-actuators/",["FESTO Pneumatic Cylinders & Actuators in India | Jaipur","Contact Ahuja Group in Jaipur, India, for FESTO cylinder, actuator, mounting and technical replacement enquiries."]],["/solutions/festo-valves/",["FESTO Valves & Valve Terminals in India | Jaipur","Explore FESTO solenoid valves, directional control, valve terminals and technical selection enquiries with Ahuja Group in Jaipur, India."]],["/solutions/festo-air-preparation/",["FESTO Compressed Air Preparation in India | Jaipur","Contact Ahuja Group in Jaipur, India, for FESTO air filters, regulators, air preparation assemblies and component selection."]],["/solutions/anest-iwata-screw-compressors/",["ANEST IWATA Screw Compressors in India | Rajasthan Dealer","Ahuja Group in Jaipur, Rajasthan, India, handles ANEST IWATA screw compressor, spare part and maintenance enquiries."]],["/brands/",["Industrial Brands & Dealerships in India | Ahuja Group Jaipur","Explore Ahuja Group's manufacturing, authorised dealership and industrial equipment relationships in India, with offices in Jaipur, Rajasthan."]],["/articles/",["Industrial Technical Articles & Buying Guides in India","Read Ahuja Group's industrial buying guides for HANGCHA, TUFIT, FESTO, DINGLI, handling equipment, compressors and piping in India."]]]);
const localSearchPages = {
  "/solutions/hangcha-forklifts/": [
    "Authorised HANGCHA Forklift Dealer in Jaipur",
    "Ahuja Group is an authorised HANGCHA dealer and supplier in Jaipur, Rajasthan. Enquire about electric, lithium-ion, diesel and LPG forklifts.",
    "Your authorised HANGCHA partner in Jaipur, Rajasthan",
    "Ahuja Corporation Pvt. Ltd. (Ahuja Group) is an authorised HANGCHA dealer, partner and supplier. Our Jaipur team assists customers in Rajasthan with equipment selection, technical information and quotations for HANGCHA forklifts, reach trucks and warehouse handling equipment. Share your load capacity, lift height, aisle width and power requirements for a suitable model recommendation. Availability and commercial terms are confirmed for each enquiry."
  ],
  "/solutions/tufit-hydraulic-fittings/": [
    "TUFIT Hydraulic Fittings Manufacturer in Jaipur",
    "TUFIT manufactures hydraulic and instrumentation fittings, hose assemblies, tube clamps and seamless tubes in Jaipur, Rajasthan. Request a quotation.",
    "TUFIT hydraulic fittings and fluid conveyance in Jaipur",
    "Contact our Jaipur team for hydraulic and instrumentation tube fittings, adaptors, hose assemblies, clamps and seamless tubes. Share your part number, connection standard, material, tube size and quantity for product selection and a quotation."
  ],
  "/solutions/pneumatic-automation/": [
    "Authorised FESTO Dealer & Automation Supplier in Jaipur",
    "Enquire with Ahuja Group in Jaipur, Rajasthan for FESTO pneumatic cylinders, valves, air preparation, electric automation and motion control products.",
    "FESTO pneumatic automation enquiries in Jaipur",
    "Our Jaipur team assists industrial customers with enquiries for FESTO actuators, valves, air preparation, vacuum technology and electric automation. Share the required part number or machine application for equipment selection and a quotation."
  ],
  "/solutions/aerial-work-platforms/": [
    "Authorised DINGLI Dealer – Scissor & Boom Lifts Jaipur",
    "Explore DINGLI scissor lifts, boom lifts and aerial work platforms with Ahuja Group in Jaipur, Rajasthan. Request equipment selection and quotations.",
    "DINGLI aerial work platform enquiries in Jaipur",
    "For industrial maintenance, installation and access projects in Rajasthan, contact Ahuja Group for DINGLI equipment enquiries. Specify working height, outreach, platform capacity and site conditions so the team can discuss suitable models and commercial options."
  ],
  "/solutions/material-handling/": [
    "StackEasy Authorised Partner & Equipment Supplier Jaipur",
    "Explore StackEasy pallet trucks, hydraulic stackers, lift tables, trolleys and handling equipment with Ahuja Group in Jaipur, Rajasthan.",
    "StackEasy material handling equipment in Jaipur",
    "Ahuja Group's Jaipur team handles enquiries for StackEasy pallet trucks, manual and hydraulic stackers, lifting tables, trolleys and related equipment. Share load weight, lifting height and floor conditions to discuss equipment for your factory or warehouse."
  ],
  "/solutions/compressed-air-piping/": [
    "Industrial EPC & Compressed Air Piping in Jaipur",
    "Ahuja Group provides turnkey compressed air piping design, supply, installation and commissioning for industrial facilities in Jaipur and Rajasthan.",
    "Industrial EPC and compressed air piping in Jaipur",
    "Discuss factory compressed air distribution projects with Ahuja Group's Jaipur engineering team. We provide site assessment, system sizing, layout, supply, installation and commissioning for industrial piping projects. Browse our project portfolio for examples."
  ],
  "/solutions/industrial-water-piping/": [
    "KPT PPR Water Piping & Industrial Installation Jaipur",
    "Ahuja Group offers turnkey industrial water piping design, supply and installation for chilled, hot and process water systems in Jaipur, Rajasthan.",
    "Industrial water piping projects in Jaipur",
    "Contact our Jaipur engineering team for industrial chilled water, hot water and process water piping enquiries. Share flow requirements, operating conditions, layout and project location to discuss PPR piping selection and installation."
  ],
  "/solutions/air-compressors/": [
    "Authorised ANEST IWATA Compressor Dealer in Jaipur",
    "Explore Anest Iwata industrial air compressors, vacuum pumps, dryers and service enquiries through Ahuja Group in Jaipur, Rajasthan.",
    "Air compressor and vacuum pump enquiries in Jaipur",
    "Our Jaipur team handles industrial compressor and vacuum equipment enquiries, including dryers, filters, spares and maintenance. Share your flow, pressure and application requirements to discuss suitable equipment and service options."
  ],
  "/solutions/crackamite/": [
    "CRACKAMITE Non-Explosive Demolition Products Jaipur",
    "Contact Ahuja Group in Jaipur for CRACKAMITE product enquiries and current safety documentation for professional industrial and construction projects.",
    "CRACKAMITE product enquiries in Jaipur",
    "Contact Ahuja Group's Jaipur team for CRACKAMITE product selection enquiries and manufacturer safety documentation. Confirm suitability with the manufacturer and follow applicable safety requirements."
  ],
  "/solutions/": [
    "Industrial Equipment & EPC Solutions in Jaipur",
    "Explore Ahuja Group industrial piping, TUFIT fittings, FESTO automation, HANGCHA forklifts, StackEasy equipment and DINGLI platforms in Jaipur.",
    "Industrial equipment and engineering enquiries in Jaipur",
    "Ahuja Group serves factories, warehouses and industrial projects from its Jaipur offices. Explore the business verticals above for equipment selection, technical information and quotations, or contact our team to discuss a project."
  ]
};

function brandRelatedProfiles(path){return brandProfiles.filter(p=>p.url===path||(p.links||[]).some(([,u])=>u===path));}
function brandDetailSection(p){
 return `<section class="section" aria-label="${escape(p.name+' product and dealership information')}"><div class="wrap"><div class="detail-copy"><h2>${escape(p.name+' — '+p.role+' in Jaipur')}</h2><p>${escape(p.basis)}</p><h3>Product range and applications</h3><p>${escape(p.products)} ${escape(p.applications)}</p><h3>Information required for a quotation</h3><p>${escape(p.selection)}</p><div class="decision-list">${p.questions.map(([q,a])=>`<div><h3>${escape(q)}</h3><p>${escape(a)}</p></div>`).join('')}</div><div class="section-actions">${button('Contact our Jaipur team',enquiry('equipment',p.name))}${button('All brands and partnerships','/brands/','outline')}${button('Read '+p.name+' technical article',articleByKey(p.key).path,'outline')}${button('Awards and dealership documentation','/company/awards/','outline')}</div><p><a href="${escape(p.source)}">${escape(p.sourceLabel)}</a></p></div></div></section>`;
}
function brandHub(){
 return pageHero({title:'Our brands, dealerships and technology partners',eyebrow:'Ahuja Corporation Pvt. Ltd. · Jaipur, Rajasthan',intro:'Explore Ahuja Group’s manufacturing, authorised dealership, registered dealer, equipment supply and industrial engineering relationships. Each brand has a distinct product range and business relationship.',trail:[['Brands']],action:button('Contact our Jaipur team','/contact/')})+
 `<section class="section"><div class="wrap"><div class="section-links">${brandProfiles.map(p=>`<a href="#brand-${p.key}">${escape(p.name)}</a>`).join('')}</div></div></section>`+
 brandProfiles.map((p,i)=>`<section class="section${i%2?' section--tinted':''}" id="brand-${p.key}"><div class="wrap"><div class="detail-copy">${p.logo?partnerMark(partnerBrands.find(e=>e[0]===p.logo)):''}<p class="eyebrow">${escape(p.role)}</p><h2>${escape(p.name)}</h2><p>${escape(p.basis)}</p><h3>Product and service range</h3><p>${escape(p.products)}</p><h3>Typical industrial applications</h3><p>${escape(p.applications)}</p><h3>Equipment selection and quotation</h3><p>${escape(p.selection)}</p><div class="section-actions">${button('Explore '+p.name,p.url)}${button('Read technical article',articleByKey(p.key).path,'outline')}${button('Request a quotation',enquiry('equipment',p.name),'outline')}</div>${p.links?.length?`<ul class="detail-list">${p.links.map(([n,u])=>`<li><a href="${escape(u)}">${escape(n)}</a></li>`).join('')}</ul>`:''}<p><a href="${escape(p.source)}">${escape(p.sourceLabel)}</a>${p.manufacturer?' · <a href="'+escape(p.manufacturer)+'">Manufacturer website</a>':''}</p></div></div></section>`).join('')+
 `<section class="section"><div class="wrap">${sectionHead({title:'Business authorisations and documentation',intro:'For procurement and vendor onboarding, ask our team to confirm current certificate scope, validity and commercial coverage.'})}${button('Awards and dealership documentation','/company/awards/')}${button('Equipment selection guide','/resources/industrial-equipment-selection/','outline')}${button('Technical article library','/articles/','outline')}${button('Brand and product FAQs','/faq/','outline')}</div></section>`+contactBand();
}
function brandDocumentation(){
 return `<section class="section"><div class="wrap">${sectionHead({title:'Brand relationships and documentation',intro:'Company records describe the following relationships. Awards and historic certificates are not a substitute for confirmation of current dealership scope and validity.'})}<div class="decision-list">${brandProfiles.map(p=>`<div><h3>${escape(p.name+' — '+p.role)}</h3><p>${escape(p.basis)}</p><p><a href="${escape(p.source)}">${escape(p.sourceLabel)}</a> · <a href="/brands/#brand-${p.key}">Brand profile</a></p></div>`).join('')}</div>${button('Request current procurement documents',enquiry('equipment','Procurement documents'),'outline')}</div></section>`;
}
function equipmentSelectionGuide(){
 return pageHero({title:'Industrial equipment selection and quotation guide',eyebrow:'Technical buying guide · Ahuja Group',intro:'Prepare an application-specific enquiry for industrial equipment and engineering projects. Use this guide to compare requirements before requesting a quotation.',trail:[['Equipment selection guide']],action:button('Submit an enquiry','/contact/#enquire')})+
 `<section class="section"><div class="wrap">${sectionHead({title:'Prepare your requirements before ordering'})}<div class="decision-list"><div><h3>Application and operating conditions</h3><p>Describe the duty, environment, operating pressure or load, temperature, required capacity, available space, and safety requirements.</p></div><div><h3>Technical compatibility</h3><p>Check model-specific dimensions, connection standards, power or fluid compatibility, rated limits and required accessories. Do not assume interchangeability based on appearance alone.</p></div><div><h3>Commercial and project scope</h3><p>Include quantities, delivery location, schedule, installation and commissioning needs, documentation, warranty expectations and service requirements. Confirm all commercial terms for the specific quotation.</p></div></div></div></section>`+
 brandProfiles.map(p=>`<section class="section section--tinted"><div class="wrap"><h2>${escape(p.name+' selection checklist')}</h2><p>${escape(p.selection)}</p><p><a href="${escape(p.url)}">Explore ${escape(p.name)} product information</a></p></div></section>`).join('')+contactBand();
}
function indiaCoverageSection(profile){
 const copy=profile?('For '+profile.name+' enquiries from anywhere in India, send your application requirements, delivery city and state to our Jaipur team. We will confirm product availability, applicable dealership territory, delivery feasibility, installation and service coverage for your location before quotation.'): 'Ahuja Corporation Pvt. Ltd. operates from Jaipur, Rajasthan, India. Our industrial customer and project portfolio extends beyond Rajasthan. We welcome enquiries from businesses across India; product availability, dealership territory, delivery and service coverage depend on the brand and project location.';
 return `<section class="section section--tinted" aria-label="Industrial enquiries in India"><div class="wrap"><div class="detail-copy"><h2>${escape(profile?profile.name+' enquiries in India — based in Jaipur, Rajasthan':'Industrial equipment and engineering solutions across India')}</h2><p>${escape(copy)}</p><p><a href="/india/">India-wide enquiry and project coverage</a> · <a href="/projects/">Industrial project references</a> · <a href="/contact/">Jaipur offices and contact details</a></p></div></div></section>`;
}
function indiaCoveragePage(){
 const locations=[...new Set(projects.map(p=>p.location).filter(x=>typeof x==='string'&&x.trim()&&x!=='India'))];
 const refs=projects.filter(p=>/Maharashtra|Andhra Pradesh|Haryana|Gujarat|Karnataka|Tamil Nadu|Punjab|Uttar Pradesh|Uttarakhand|Assam/i.test(p.location||'')).slice(0,8);
 return pageHero({title:'Ahuja Group — Industrial Equipment & EPC Solutions in India',eyebrow:'India · Rajasthan · Jaipur',intro:'Ahuja Corporation Pvt. Ltd. is an Indian industrial solutions company based in Jaipur, Rajasthan. Established in 1970, the group serves manufacturing plants, warehouses, EPC contractors and industrial project teams across India.',trail:[['India coverage']],action:button('Discuss your requirement','/contact/#enquire')})+
 `<section class="section"><div class="wrap">${sectionHead({title:'Industrial project experience across India'})}<p>Ahuja Group’s published company history records customers across more than 12 states and 30 cities. The published piping project portfolio records over 120 projects across 10 states. These figures refer to the group’s documented business history, not to nationwide authorisation for every brand.</p><p>Examples of locations in our existing project catalogue: ${escape(locations.join('; '))}.</p><div class="resource-grid">${refs.map(p=>`<a href="${homePath('projects',p)}"><h3>${escape(p.title)}</h3><p>${escape(p.location)} · ${escape(p.category)}</p></a>`).join('')}</div><p><a href="/projects/">View project portfolio</a> · <a href="/company/history/">Company history</a> · <a href="https://ahujagroup.in/project-portfolio/">Published project reference</a></p></div></section><section class="section section--tinted"><div class="wrap">${sectionHead({title:'Brands and industrial product enquiries in India',intro:'Our team handles national enquiries from Jaipur, with brand-specific supply and service coverage confirmed before quotation.'})}<div class="resource-grid">${brandProfiles.map(p=>`<a href="${p.url}"><h3>${escape(p.name)}</h3><p>${escape(p.role)}</p><p>${escape(p.products)}</p></a>`).join('')}</div><p><a href="/brands/">View brand relationships and dealership information</a></p></div></section><section class="section"><div class="wrap"><h2>How to request equipment or project quotations from another state</h2><p>Provide your company name, site city and state, equipment model or technical requirements, quantity, delivery schedule and required support. The Jaipur team will establish the suitable product or project scope, applicable dealer territory, freight arrangements and any installation or service obligations before confirming commercial terms.</p><h2>Where is Ahuja Group located in India?</h2><div class="info-grid">${facilities.map(infoCard).join('')}</div><p>Our two offices are in Jaipur, Rajasthan; we do not claim a physical branch or showroom in every state.</p><p><a href="${escape(telephone)}">${escape(phone)}</a> · <a href="mailto:${escape(email)}">${escape(email)}</a></p>${button('Request quotation','/contact/#enquire')}${button('Technical buying guides','/articles/','outline')}</div></section>`;
}
function localSearchSection(info){
  return `<section class="section section--tinted" aria-label="Local equipment and project enquiries"><div class="wrap"><div class="detail-copy"><h2>${escape(info[2])}</h2><p>${escape(info[3])}</p><p><strong>Ahuja Group Head Office:</strong> ${escape(facilities[0].address)}. <strong>City Office:</strong> ${escape(facilities[1].address)}.</p><p><a href="${escape(telephone)}">${escape(phone)}</a> · <a href="mailto:${escape(email)}">${escape(email)}</a> · <a href="/company/facilities/">Our facilities</a></p><div class="section-actions">${button('Contact our Jaipur team','/contact/','outline')}</div></div></div></section>`;
}

async function writePage(path, options) {
  const localInfo=localSearchPages[path];
  if(localInfo)options={...options,title:localInfo[0],description:localInfo[1],body:options.body+localSearchSection(localInfo)};
  if(path.startsWith('/solutions/')&&path!=='/solutions/hangcha-forklifts/'){
    const matching=brandRelatedProfiles(path);
    if(matching.length)options={...options,body:options.body+matching.map(brandDetailSection).join('')};
  }
  const nationalInfo=nationalSearchPages.get(path);
  if(nationalInfo)options={...options,title:nationalInfo[0],description:nationalInfo[1]};
  if(path==='/'||path==='/company/'||path==='/contact/'||path==='/brands/'||path==='/solutions/'||path==='/services/'||nationalInfo&&path.startsWith('/solutions/')||path===hangchaNewsPath){
    options={...options,body:options.body+indiaCoverageSection(brandRelatedProfiles(path)[0]||(path===hangchaNewsPath?brandProfiles.find(p=>p.key==='hangcha'):null))};
  }
  if(path.startsWith('/solutions/tufit-hydraulic-fittings/')&&path!=='/solutions/tufit-hydraulic-fittings/'){
    options={...options,title:options.title+' in India',body:options.body+`<section class="section"><div class="wrap"><p>TUFIT manufacturing in Jaipur, Rajasthan, India. <a href="/india/">Contact our team for India-wide product enquiries.</a></p></div></section>`};
  }
  if (routes.includes(path)) throw new Error(`Duplicate route ${path}`);
  routes.push(path);
  if (options.page !== 'error' && path !== '/search/') seoPages.set(path,{ title: options.title, image: options.image || (path === '/' ? images.heroAlternate : null) });
  const output = join('dist', path.slice(1), 'index.html');
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, layout({ ...options, path }));
}

await rm('dist', { recursive: true, force: true });
await mkdir('dist/assets', { recursive: true });
await cp('src/assets', 'dist/assets', { recursive: true });
// Render each size directly from the official artwork for a crisp browser icon.
const faviconArtwork = sharp(join('src/assets', imageFile(images.logo))).trim();
const renderFavicon = size => faviconArtwork.clone()
  .resize(size, size, { fit: 'contain', background: '#ffffff' })
  .flatten({ background: '#ffffff' })
  .png().toBuffer();
const icoSizes = [16, 32, 48, 96];
const icoImages = await Promise.all(icoSizes.map(renderFavicon));
const touchIcon = await renderFavicon(180);
// Preserve the previously published PNG for clients that have cached its URL.
await writeFile(join('dist/assets', imageFile(images.favicon)), icoImages[icoSizes.indexOf(96)]);
await writeFile('dist/apple-touch-icon.png', touchIcon);
const icoDirectory = Buffer.alloc(6 + 16 * icoImages.length);
icoDirectory.writeUInt16LE(1, 2);
icoDirectory.writeUInt16LE(icoImages.length, 4);
let icoOffset = icoDirectory.length;
for (const [i, image] of icoImages.entries()) {
  const entry = 6 + 16 * i;
  icoDirectory[entry] = icoSizes[i];
  icoDirectory[entry + 1] = icoSizes[i];
  icoDirectory.writeUInt16LE(1, entry + 4);
  icoDirectory.writeUInt16LE(32, entry + 6);
  icoDirectory.writeUInt32LE(image.length, entry + 8);
  icoDirectory.writeUInt32LE(icoOffset, entry + 12);
  icoOffset += image.length;
}
const ico = Buffer.concat([icoDirectory, ...icoImages]);
if (ico.length !== icoOffset) throw new Error('Invalid favicon ICO directory');
await writeFile('dist/favicon.ico', ico);

/* Progressive Web App: preserve the existing website design and public URLs. */
const pwaIcons = [];
for (const size of [192,512]) {
  const file = 'pwa-icon-'+size+'.png';
  await writeFile('dist/'+file,await renderFavicon(size));
  pwaIcons.push({src:'/'+file,sizes:size+'x'+size,type:'image/png',purpose:'any'});
}
const maskableLogo = await faviconArtwork.clone().resize(350,350,{fit:'contain',background:'#ffffff'}).flatten({background:'#ffffff'}).png().toBuffer();
await sharp({create:{width:512,height:512,channels:3,background:'#ffffff'}}).composite([{input:maskableLogo,gravity:'centre'}]).png().toFile('dist/pwa-maskable-512.png');
pwaIcons.push({src:'/pwa-maskable-512.png',sizes:'512x512',type:'image/png',purpose:'maskable'});
const pwaManifest = {id:'/',name:'Ahuja Group',short_name:'Ahuja Group',description:'Industrial solutions, equipment catalogues and engineering support from Ahuja Group, India.',lang:'en-IN',start_url:'/',scope:'/',display:'standalone',background_color:'#f5f5f7',theme_color:'#273E82',icons:pwaIcons,shortcuts:[{name:'Industrial solutions',url:'/solutions/'},{name:'Product catalogues',url:'/downloads/'},{name:'Contact Ahuja Group',url:'/contact/'}]};
await writeFile('dist/manifest.webmanifest',JSON.stringify(pwaManifest,null,2));
for(const icon of pwaIcons){const info=await sharp('dist'+icon.src).metadata();if(info.width+'x'+info.height!==icon.sizes)throw Error('Invalid PWA icon: '+icon.src);}
const offlineHtml='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Offline | Ahuja Group</title><style>body{font:16px/1.6 system-ui,Arial,sans-serif;color:#17191e;background:#f5f5f7;margin:0;min-height:100vh;display:grid;place-items:center}main{box-sizing:border-box;max-width:36rem;width:100%;padding:2rem}img{width:120px;height:120px;object-fit:contain}a{color:#273e82;font-weight:700}h1{line-height:1.2}</style></head><body><main><img src="/pwa-icon-192.png" alt="Ahuja Group"><h1>You are offline</h1><p>Reconnect to the internet to view current product information or submit an enquiry. Previously visited public pages may still be available.</p><p><a href="/">Return to homepage</a> · <a href="/solutions/">Industrial solutions</a></p></main></body></html>';
await mkdir('dist/offline',{recursive:true});
await writeFile('dist/offline/index.html',offlineHtml);
const pwaVersion=createHash('sha256').update(await readFile('src/build.mjs')).update(assetVersion).update(process.env.VERCEL_GIT_COMMIT_SHA||'local').digest('hex').slice(0,16);
const pwaConfig={version:pwaVersion,shell:['/offline/','/pwa-icon-192.png','/pwa-icon-512.png','/assets/site.css?v='+assetVersion,'/assets/site.js?v='+assetVersion,'/assets/theme-init.js?v='+assetVersion]};
await writeFile('dist/sw.js','('+"function worker(config){\n  const prefix='ahuja-pwa-';\n  const core=prefix+config.version+'-core';\n  const pages=prefix+config.version+'-pages';\n  const assets=prefix+config.version+'-assets';\n  const active=new Set([core,pages,assets]);\n  self.addEventListener('install',event=>{\n    event.waitUntil(caches.open(core).then(cache=>cache.addAll(config.shell.map(url=>new Request(url,{cache:'reload'})))));\n  });\n  self.addEventListener('activate',event=>{\n    event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(prefix)&&!active.has(key))await caches.delete(key);await self.clients.claim();})());\n  });\n  async function remember(name,request,response,limit){\n    if(!response.ok||response.redirected||response.type!=='basic'||/\\b(no-store|private)\\b/i.test(response.headers.get('cache-control')||'')||response.headers.has('content-range')||response.headers.get('vary')==='*')return;\n    const size=Number(response.headers.get('content-length')||0);\n    if(size>4_000_000)return;\n    try{const cache=await caches.open(name);await cache.put(request,response);const keys=await cache.keys();for(const key of keys.slice(0,Math.max(0,keys.length-limit)))await cache.delete(key);}catch{}\n  }\n  self.addEventListener('fetch',event=>{\n    const request=event.request,url=new URL(request.url);\n    if(request.method!=='GET'||url.origin!==self.location.origin||request.headers.has('range')||url.pathname.startsWith('/api/')||url.pathname==='/api')return;\n    if(request.mode==='navigate'){\n      const publicPage=!url.search&&!/^\\/(?:contact|search)(?:\\/|$)/.test(url.pathname);\n      event.respondWith((async()=>{\n        try{const response=await fetch(request);if(publicPage&&response.headers.get('content-type')?.includes('text/html'))await remember(pages,request,response.clone(),24);return response;}\n        catch{if(publicPage){const saved=await (await caches.open(pages)).match(request);if(saved)return saved;}return (await (await caches.open(core)).match('/offline/'))||new Response('Offline. Reconnect to continue.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});}\n      })());return;\n    }\n    if(!url.pathname.startsWith('/assets/')&&!['/pwa-icon-192.png','/pwa-icon-512.png'].includes(url.pathname))return;\n    if(!['style','script','image','font'].includes(request.destination))return;\n    event.respondWith((async()=>{\n      const shell=await (await caches.open(core)).match(request);\n      if(shell)return shell;\n      const cache=await caches.open(assets);\n      try{const response=await fetch(request);await remember(assets,request,response.clone(),100);return response;}\n      catch{return (await cache.match(request))||Response.error();}\n    })());\n  });\n}"+')('+JSON.stringify(pwaConfig)+');');
await writeFile('dist/assets/pwa.js','('+"function register(){\n  if(!('serviceWorker' in navigator)||!window.isSecureContext)return;\n  window.addEventListener('load',()=>{navigator.serviceWorker.register('/sw.js',{scope:'/',updateViaCache:'none'}).catch(()=>{});},{once:true});\n  let pending=null,button=null;\n  function clear(){pending=null;button?.remove();button=null;}\n  window.addEventListener('beforeinstallprompt',event=>{\n    event.preventDefault();pending=event;\n    if(button)return;\n    const footer=document.querySelector('.footer-utilities');if(!footer)return;\n    button=document.createElement('button');button.type='button';button.textContent='Install app';\n    button.addEventListener('click',async()=>{const prompt=pending;if(!prompt)return;try{await prompt.prompt();await prompt.userChoice;}catch{}finally{clear();}});\n    footer.prepend(button);\n  });\n  window.addEventListener('appinstalled',clear);\n}"+')();');


const dingliArtwork=await importDingliArtwork(dingliGroups,dingliModels);
const stackArtwork=await installStackArtwork(stackProducts);
for(const [k,v] of await installSheetArtwork())stackArtwork.set(k,v);
await cp('src/site.css', 'dist/assets/site.css');
await cp('src/site.js', 'dist/assets/site.js');
await cp('src/scroll-effects.mjs', 'dist/assets/scroll-effects.mjs');
await cp('src/cursor-effects.mjs', 'dist/assets/cursor-effects.mjs');
await cp('src/stacker.mjs', 'dist/assets/stacker.mjs');
await cp('src/stacker-motion.mjs', 'dist/assets/stacker-motion.mjs');
await cp('src/theme-init.js', 'dist/assets/theme-init.js');
await writeFile('dist/assets/print-summary.js',"document.getElementById('print-summary')?.addEventListener('click',()=>window.print());");
const sourceAssets=await installTrainingArtwork();
for(const p of trainingProducts)if(!sourceAssets.has(String(trainingPhotos[p.id])))throw Error('Missing original training photograph: '+p.id);
for(const p of classOne)if(!sourceAssets.has(String(classOnePhotos[p.id])))throw Error('Missing original Class I photograph: '+p.id);
const hcAssets=await importHangcha(hangchaProducts);hangchaCatalogue=hcAssets.products;
officialHC=await importOfficialCatalogue();
await writeFile('dist/assets/hangcha-finder.js',"(()=>{const form=document.getElementById('hc-finder'),table=document.getElementById('hc-finder-table');if(!form||!table)return;const rows=[...table.tBodies[0].rows],status=document.getElementById('hc-finder-status'),panel=document.getElementById('hc-compare-panel'),content=document.getElementById('hc-compare-content'),chosen=new Set();const filters=()=>{const q=form.elements.query.value.toLowerCase().trim().split(/\\s+/).filter(Boolean),cat=form.elements.category.value;let count=0;rows.forEach(r=>{const match=(!cat||r.dataset.hcCategory.split(' ').includes(cat))&&q.every(t=>r.dataset.hcSearch.includes(t));r.hidden=!match;r.style.display=match?'':'none';if(match)count++});status.textContent=count+' matching products of '+rows.length+'. '+chosen.size+' selected for comparison.'};const compare=()=>{content.replaceChildren();panel.hidden=!chosen.size;const checkboxes=table.querySelectorAll('[data-hc-compare]');checkboxes.forEach(c=>{c.checked=chosen.has(c.closest('tr'));c.disabled=!c.checked&&chosen.size>=3});if(chosen.size){const cmp=document.createElement('table');cmp.className='detail-table';const head=cmp.createTHead().insertRow();['Model','Listed capacity','Listed lift height','Drive'].forEach(label=>{const th=document.createElement('th');th.textContent=label;head.append(th)});const body=cmp.createTBody();chosen.forEach(r=>{const tr=body.insertRow();[...r.cells].slice(0,4).forEach(c=>{tr.insertCell().textContent=c.textContent.trim()})});content.append(cmp)}filters()};form.addEventListener('submit',e=>e.preventDefault());form.addEventListener('input',filters);form.addEventListener('change',filters);form.addEventListener('reset',()=>requestAnimationFrame(filters));table.addEventListener('change',e=>{if(!e.target.matches('[data-hc-compare]'))return;const r=e.target.closest('tr');if(e.target.checked&&chosen.size<3)chosen.add(r);else chosen.delete(r);compare()});document.getElementById('hc-compare-clear').addEventListener('click',()=>{chosen.clear();compare()});filters()})();");
const hcFallbacks={electric:110,lithium:115,diesel:336,reach:202,pallet:298,picker:247,tow:305,vna:271,rough:89,heavy:'heavy-xc'};
for(const p of hangchaCatalogue)if(!p.localImage&&hcFallbacks[p.id])p.localImage=sourceImage(hcFallbacks[p.id]);
classOneArtwork=new Map(classOne.map(p=>[p.id,sourceImage(classOnePhotos[p.id])]));
console.log('Local reference photos: '+trainingProducts.length+'/'+trainingProducts.length+' training configurations, '+classOneArtwork.size+'/'+classOne.length+' Class I series.');
if(!hcAssets.logo)throw Error('HANGCHA logo artwork unavailable');
const hcHero=hangchaCatalogue.find(p=>p.id==='lithium'&&p.localImage)?.localImage;if(!hcHero)throw Error('HANGCHA XE forklift photo unavailable');
solutions.push({slug:'hangcha-forklifts',title:'HANGCHA Forklifts & Material Handling Solutions',brand:'HANGCHA',category:'Handling',description:'Ahuja Group is an authorised HANGCHA dealer, partner and supplier in Jaipur, Rajasthan. Enquire about electric, lithium-ion, diesel and LPG forklifts, reach trucks and pallet equipment.',image:hcHero,alt:'HANGCHA XE Series lithium-ion forklift',details:hangchaProducts.map(p=>p.category),source:'https://www.hcforklift.com/product'});
for(const [name,path] of await importCustomerLogos(customerGroups)) customerArtwork.set(name,path);
for(const [name,path] of await importCorporateArtwork(awardGallery,'award',['/awards-and-dealership-certificate/','/']))awardArtwork.set(name,path);
for(const [name,path] of await importCorporateArtwork(associationArtworkPatterns,'association',['/our-organizations/','/']))associationArtwork.set(name,path);
const logoJobs=[];for(const [name,path] of associationArtwork)logoJobs.push([path,'association-'+slugOf(name)]);for(const [name,path] of customerArtwork)logoJobs.push([path,'customer-'+slugOf(name)]);for(const client of clients)logoJobs.push([imagePath(client.logo),'client-'+slugOf(client.name)]);logoJobs.push([imagePath(images.logo),'ahuja-group']);
for(const entry of partnerBrands){const src=entry[2]||await quickAirLogo();if(src){partnerArtwork.set(entry[0],src);logoJobs.push([src,'partner-'+slugOf(entry[0])]);}}
for(let i=0;i<logoJobs.length;i+=6)await Promise.all(logoJobs.slice(i,i+6).map(async([src,key])=>{const variants=await transparentLogo(src,key);if(variants)logoVariants.set(src,variants)}));
console.log('Transparent theme-aware logos generated:',logoVariants.size,'of',logoJobs.length,'; partner logos:',partnerBrands.filter(e=>logoVariants.has(partnerArtwork.get(e[0])||e[2])).length,'of',partnerBrands.length);
await writePage('/', { title: name, body: buildHome(), page: 'home' });
await writePage('/privacy/', {title:'Privacy & cookie preferences',description:'Learn how Ahuja Group handles website preferences, enquiries and external resources.',active:'',body:pageHero({title:'Privacy & cookie preferences',eyebrow:'Website preferences',trail:[['Privacy']]})+`<section class="section"><div class="wrap privacy-copy"><h2>Website materials</h2><p>Company marks, customer logos and third-party materials remain subject to their respective rights and licences.</p><h2>Essential browser storage</h2><p>We store your cookie choice and light or dark display preference in your browser. No analytics or advertising cookies are currently installed. You can change your choice at any time using Cookie preferences in the footer.</p><h2>Enquiries</h2><p>Information submitted through the enquiry form is intended to be used to respond to your request. Please do not include confidential drawings or sensitive information. For questions, contact <a href="mailto:${escape(email)}">${escape(email)}</a>.</p><h2>External resources</h2><p>Partner artwork is reproduced from the relevant brand and company resources; the website uses locally generated logo assets where available. External links and services have their own privacy practices.</p></div></section>`});
await writePage('/company/', { title: 'Our company', description: 'Learn about Ahuja Group, its industrial engineering history since 1970 and manufacturing and service operations in Jaipur.', active: '/company/', body: buildCompany() });
await writePage('/solutions/', { title: 'Industrial solutions', description: 'Explore compressed air and industrial water piping, air compressors, FESTO automation, StackEasy material handling and aerial work platforms.', active: '/solutions/', body: buildDirectory('solutions')+hangchaDealerSection() });
await writePage('/projects/', { title: 'Project portfolio', description: 'Explore Ahuja Group industrial piping project profiles across manufacturing, railways, ports and process industries in India.', active: '/projects/', body: buildDirectory('projects') });
await writePage('/services/', { title: 'Services & Support', active: '/services/', body: buildServices(), description: 'Industrial installation, commissioning, maintenance and equipment support.' });
for(const g of stackGroups)await writePage(stackGroupPath(g),{title:'StackEasy '+g[1],description:'StackEasy '+g[2]+' Catalogue models and technical data from Ahuja Group, Jaipur.',active:'/solutions/',body:buildStackGroup(g)});
for(const p of stackProducts)await writePage(stackProductPath(p),{title:'StackEasy '+p.title+' | '+p.code,description:'StackEasy '+p.title+' · '+p.code+' · '+p.capacity+'. Technical specifications and quotation enquiries from Ahuja Group, Jaipur.',active:'/solutions/',body:buildStackProduct(p),...(stackPhoto(p)?{image:stackPhoto(p)}:{})});
for(const g of dingliGroups)await writePage(dingliGroupPath(g),{title:g.brand+' '+g.title+' | '+g.height,description:g.brand+' '+g.title+' '+g.height+'. '+g.power+'. Ahuja Group equipment enquiries, Jaipur, India.',active:'/solutions/',body:buildDingliGroup(g),...(dingliArtwork.has(g.id)?{image:dingliArtwork.get(g.id)}:{})});
for(const m of dingliModels){const g=dingliGroupFor(m),img=dingliImage(g,m);await writePage(dingliModelPath(m),{title:g.brand+' '+m.code+' | '+g.title,description:g.brand+' '+m.code+' '+m.kind+'. '+m.height+' · '+m.load+' · '+m.power+'. Ahuja Group, Jaipur, India.',active:'/solutions/',body:buildDingliModel(m),...(img?{image:img}:{})});}
for(const g of trainingGuides)await writePage(trainingPath(g),{title:g.title,description:g.description+' Ahuja Group, Jaipur, India.',active:'/solutions/',body:trainingGuidePage(g)});
for(const p of trainingProducts)await writePage(trainingPath(p),{title:'HANGCHA '+p.title+' | '+p.capacity,description:'HANGCHA '+p.title+' · '+p.capacity+' · '+p.config+' · Ahuja Group, Jaipur, India.',active:'/solutions/',body:trainingProductPage(p),...(trainingPhoto(p)?{image:trainingPhoto(p)}:{})});
for(const p of classOne)await writePage(classPath(p),{title:'HANGCHA '+p.title+' | '+p.range,description:'HANGCHA '+p.title+' '+p.range+'. '+p.power+'. '+p.use+'. Model data and equipment enquiries in Jaipur, Rajasthan, India.',active:'/solutions/',body:buildClassOne(p),...(classOneArtwork.has(p.id)?{image:classOneArtwork.get(p.id)}:{})});
await writePage('/search/', {title:'Search systems and projects',active:'/search/',description:'Search Ahuja Group solutions, industrial projects and support.',body:pageHero({title:'Find a system or project.',eyebrow:'Technical search',trail:[['Search']]})+`<section class="section"><div class="wrap"><form id="site-search" role="search"><label>Search by system, application, brand or client<input type="search" name="q" placeholder="e.g. air line, FESTO, railway"></label><button class="button" type="submit">Search</button></form><p id="search-count" role="status"></p><div class="search-results">${officialHC.products.map(p=>`<article data-search="${escape([hcTitle(p),p.capacity,p.lift,p.drive,...p.categories.map(hcCategoryName),'hangcha global catalogue india jaipur rajasthan'].join(' ').toLowerCase())}"><a href="${hcModelPath(p)}"><h2>${escape(hcTitle(p))}</h2></a><p>${escape([p.capacity,p.lift,p.drive].filter(Boolean).join(' · '))}</p></article>`).join('')}<article data-search="hangcha global product directory all product models categories"><a href="${globalHCRoot}"><h2>HANGCHA global product catalogue</h2></a><p>All fifteen manufacturer product categories.</p></article><article data-search="india pan india national industrial equipment supplier manufacturer dealer engineering project coverage ahuja group jaipur rajasthan"><a href="/india/"><h2>Industrial solutions across India</h2></a><p>National project references, industrial equipment and brand enquiries from Jaipur.</p></article>${brandArticles.map(a=>`<article data-search="${escape([a.title,a.description,a.profile.name,a.profile.role,a.profile.products,'technical article buying guide jaipur rajasthan'].join(' ').toLowerCase())}"><a href="${a.path}"><h2>${escape(a.title)}</h2></a><p>${escape(a.description)}</p></article>`).join('')}${tufitFamilies.map(f=>`<article data-search="${escape(['tufit',f[1],f[2],f[4],...f[6]].join(' ').toLowerCase())}"><a href="${tufitFamilyPath(f)}"><h2>${escape('TUFIT '+f[1])}</h2></a><p>${escape(f[2])}</p></article>`).join('')}${brandProfiles.map(p=>`<article data-search="${escape([p.name,p.role,p.products,p.applications,'ahuja group jaipur rajasthan'].join(' ').toLowerCase())}"><a href="/brands/#brand-${p.key}"><h2>${escape(p.name+' — '+p.role)}</h2></a><p>${escape(p.products)}</p></article>`).join('')}<article data-search="industrial equipment selection quotation guide technical checklist"><a href="/resources/industrial-equipment-selection/"><h2>Industrial equipment selection guide</h2></a><p>Technical enquiry checklist for all business verticals.</p></article><article data-search="ahuja group hangcha authorised authorized dealer partner supplier forklifts jaipur rajasthan official partnership announcement"><a href="${hangchaNewsPath}"><h2>${escape(hangchaNewsTitle)}</h2></a><p>${escape(hangchaNewsDescription)}</p></article><article data-search="ahuja group hangcha authorised authorized dealer faq questions forklifts jaipur rajasthan"><a href="/faq/"><h2>HANGCHA and industrial equipment FAQs</h2></a><p>Dealership, model selection and commercial enquiries.</p></article>${[...solutions.map(s=>({item:s,kind:'solutions'})),...projects.map(p=>({item:p,kind:'projects'}))].map(({item,kind})=>`<article data-search="${escape([item.title,item.description,item.brand,item.industry,item.location,item.material,item.category,item.slug==='compressed-air-piping'?'air line airline air distribution':item.category==='Compressed Air'?'air line airline':''].filter(Boolean).join(' ').toLowerCase())}"><a href="${homePath(kind,item)}"><h2>${escape(item.title)}</h2></a><p>${escape(item.description)}</p></article>`).join('')}${productFamilies.map(p=>`<article data-search="${escape([p.title,p.description,p.brand,...p.details].join(' ').toLowerCase())}"><a href="/solutions/${p.slug}/"><h2>${escape(p.title)}</h2></a><p>${escape(p.description)}</p></article>`).join('')}${stackGroups.map(g=>`<article data-search="${escape(('stackeasy '+g.join(' ')).toLowerCase())}"><a href="${stackGroupPath(g)}"><h2>${escape('StackEasy '+g[1])}</h2></a><p>${escape(g[2])}</p></article>`).join('')}${stackProducts.map(p=>`<article data-search="${escape(['stackeasy',p.code,stackCode(p),p.title,p.capacity,p.group,...p.specs.flat(),...stackDisplaySpecs(p).flat(),...p.features].join(' ').toLowerCase())}"><a href="${stackProductPath(p)}"><h2>${escape('StackEasy '+p.title+' – '+p.code)}</h2></a><p>${escape(p.capacity+' · '+p.code)}</p></article>`).join('')}${dingliGroups.map(g=>`<article data-search="${escape([g.brand,g.title,g.height,g.load,g.power,...g.features].join(' ').toLowerCase())}"><a href="${dingliGroupPath(g)}"><h2>${escape(g.brand+' '+g.title)}</h2></a><p>${escape(g.height+' · '+g.power)}</p></article>`).join('')}${dingliModels.map(m=>`<article data-search="${escape([dingliGroupFor(m).brand,m.code,m.height,m.load,m.power,m.kind,dingliGroupFor(m).title].join(' ').toLowerCase())}"><a href="${dingliModelPath(m)}"><h2>${escape(dingliGroupFor(m).brand+' '+m.code)}</h2></a><p>${escape(m.height+' · '+m.kind+' · '+m.power)}</p></article>`).join('')}${trainingGuides.map(g=>`<article data-search="${escape([g.title,g.description,g.keywords].join(' ').toLowerCase())}"><a href="${trainingPath(g)}"><h2>${escape(g.title)}</h2></a><p>${escape(g.description)}</p></article>`).join('')}${trainingProducts.map(p=>`<article data-search="${escape([p.title,p.group,p.capacity,p.lift,p.config,p.category].join(' ').toLowerCase())}"><a href="${trainingPath(p)}"><h2>${escape('HANGCHA '+p.title)}</h2></a><p>${escape(p.capacity+' · '+p.config)}</p></article>`).join('')}${classOne.map(p=>`<article data-search="${escape([p.title,p.range,p.power,p.use,...p.rows.flat()].join(' ').toLowerCase())}"><a href="${classPath(p)}"><h2>${escape('HANGCHA '+p.title)}</h2></a><p>${escape(p.range+' · '+p.power)}</p></article>`).join('')}${hangchaCatalogue.map(p=>`<article data-search="${escape(('hangcha '+p.category+' '+p.title+' '+p.features+' '+p.power+' forklift warehouse material handling').toLowerCase())}"><a href="/solutions/hangcha-forklifts/#hangcha-${p.id}"><h2>${escape('HANGCHA '+p.category)}</h2></a><p>${escape(p.title)}</p></article>`).join('')}<article data-search="crackamite demolition products"><a href="/solutions/crackamite/"><h2>CRACKAMITE</h2></a><p>Non-explosive demolition products.</p></article><article data-search="tufit hydraulic tube fittings hose assemblies seamless tubes clamps adaptors ferrule"><a href="/solutions/tufit-hydraulic-fittings/"><h2>TUFIT Hydraulic Fittings</h2></a><p>Hydraulic and instrumentation fluid conveyance products.</p></article><article data-search="services support maintenance breakdown amc commissioning repair"><a href="/services/"><h2>Services & Support</h2></a><p>Installation, commissioning and maintenance.</p></article></div></div></section>`});
await writePage('/contact/', { title: 'Contact', description: 'Contact Ahuja Group in Jaipur for industrial equipment selection, piping projects, installation, maintenance and technical enquiries.', active: '/contact/', body: buildContact() });
if (clients.length) {
  await writePage('/customers/', {
    title: 'Our customers', description: 'Explore Ahuja Group customer relationships across manufacturing, automotive, pharmaceuticals, textiles and other industries.', active: '/customers/',
    body: pageHero({ title: 'Our customers.', eyebrow: 'Ahuja Group', intro:'', trail: [['Company', '/company/'], ['Our customers']] }) + customerDirectory(true) + contactBand(),
  });
}
for (const [kind, entries] of [['solutions', solutions], ['projects', projects]]) {
  for (const item of entries) {
    await writePage(homePath(kind, item), {
      title: kind === 'solutions' && item.brand ? label(item) + ' – ' + item.brand : label(item), description: [kind === 'projects' ? label(item) : '',item.excerpt || list(item.description)[0],kind === 'solutions' ? item.brand : item.location].filter(Boolean).join(' · '),
      body: buildDetail(kind, item), active: `/${kind}/`, image: item.image,
    });
  }
}
await writePage('/solutions/tufit-hydraulic-fittings/',{title:'TUFIT Hydraulic Fittings, Hose Assemblies & Tube Clamps',description:'TUFIT hydraulic and instrumentation fittings, hose assemblies, seamless tubes and tube clamps manufactured in Jaipur, India. Explore product families and catalogues.',active:'/solutions/',body:buildTufit()+tufitFamilyDirectory()});
for(const f of tufitFamilies)await writePage(tufitFamilyPath(f),{title:'TUFIT '+f[1]+' Manufacturer & Selection',description:'TUFIT '+f[1]+' from Ahuja Corporation, Jaipur. '+f[2]+'. '+f[6][0]+' and technical quotation enquiries.',active:'/solutions/',body:buildTufitFamily(f)});
await writePage('/solutions/crackamite/',{title:'CRACKAMITE | Non-explosive Demolition Products',description:'CRACKAMITE non-explosive demolition products from Ahuja Corporation. Contact the team for product selection and safety documentation.',active:'/solutions/',body:pageHero({title:'CRACKAMITE',eyebrow:'Non-explosive demolition products',intro:'CRACKAMITE is an expansive, non-explosive demolition product for controlled rock and concrete removal. Contact Ahuja Group for product selection and current safety documentation.',trail:[['Solutions','/solutions/'],['CRACKAMITE']],action:button('Product enquiry',enquiry('equipment','CRACKAMITE'))})+`<section class="section"><div class="wrap"><h2>Product information</h2><p>For professional industrial and construction applications. Consult the manufacturer and current safety data sheet before use.</p>${button('Contact our team','/contact/')}${button('Manufacturer website','https://www.crackamite.com/','outline')}</div></section>`+contactBand()});
const faqGroups = [
  [
    "hangcha",
    "HANGCHA forklifts — dealership, selection and quotations",
    [
      [
        "Is Ahuja Group an authorised HANGCHA dealer in Jaipur?",
        "Yes. Ahuja Corporation Pvt. Ltd. (Ahuja Group) is an authorised HANGCHA dealer, partner and supplier based in Jaipur, Rajasthan. Customers can contact our Jaipur team for forklift selection, technical information and quotations. <a href=\"/solutions/hangcha-forklifts/\">Explore HANGCHA forklifts and dealership information.</a>"
      ],
      [
        "Where can I buy HANGCHA forklifts in Jaipur or Rajasthan?",
        "Contact Ahuja Group at our Jaipur office for HANGCHA forklift enquiries. Discuss your application, preferred model and delivery location with our team. <a href=\"/contact/\">View our office locations and contact details.</a>"
      ],
      [
        "Does Ahuja Group supply HANGCHA forklifts as well as DINGLI and StackEasy equipment?",
        "Yes. HANGCHA is part of our material handling portfolio alongside DINGLI aerial work platforms and StackEasy material handling equipment. Each brand has its own product range: HANGCHA forklifts and warehouse equipment, DINGLI aerial access platforms, and StackEasy handling equipment."
      ],
      [
        "What HANGCHA equipment can I enquire about?",
        "Our <a href=\"/solutions/hangcha-forklifts/\">HANGCHA catalogue</a> covers electric, lithium-ion, diesel and LPG forklifts, reach trucks, pallet trucks, stackers, order pickers and other warehouse handling equipment. Model availability is confirmed for each enquiry."
      ],
      [
        "How do I choose between electric, lithium-ion, diesel and LPG forklifts?",
        "Consider duty cycle, indoor or outdoor use, ventilation, load, lifting height, charging or refuelling facilities and site safety requirements. Our team can help compare suitable configurations using current manufacturer specifications."
      ],
      [
        "How can I select the right forklift capacity and lift height?",
        "Provide the maximum load weight, load dimensions and centre, required lift height, aisle width, surface conditions and attachment requirements. Final capacity must be checked against the manufacturer’s load chart for the exact configuration."
      ],
      [
        "Where can I find HANGCHA technical specifications and model details?",
        "See the <a href=\"/solutions/hangcha-forklifts/technical-specifications/\">technical specifications</a>, <a href=\"/solutions/hangcha-forklifts/model-number-guide/\">model number guide</a> and <a href=\"/solutions/hangcha-forklifts/forklift-classification/\">forklift classification</a> on our website. Confirm current manufacturer data before ordering."
      ],
      [
        "How much does a HANGCHA forklift cost?",
        "Prices depend on model, capacity, mast, power source, attachments and delivery requirements. Contact Ahuja Group for a quotation for your specific configuration; catalogue information is not a fixed price offer."
      ],
      [
        "Can I enquire about HANGCHA spare parts, warranty or service support?",
        "Contact our team with the model, serial number, operating location and requirement. We will confirm the available support, applicable warranty terms and spare-part arrangements for the specific equipment."
      ],
      [
        "How can I request a HANGCHA quotation from Ahuja Group?",
        "Use our <a href=\"/contact/?type=equipment&amp;interest=HANGCHA#enquire\">equipment enquiry form</a> with your capacity, lift height, power preference, quantity and delivery location. Our team will discuss suitable options and commercial terms."
      ]
    ]
  ],
  [
    "handling",
    "Material handling and aerial access",
    [
      [
        "Where can I enquire about DINGLI scissor lifts and boom lifts?",
        "Explore <a href=\"/solutions/aerial-work-platforms/\">DINGLI aerial work platforms</a> and contact Ahuja Group in Jaipur. Share the working height, platform load, outreach, access constraints and ground conditions."
      ],
      [
        "What StackEasy material handling equipment is available?",
        "Our <a href=\"/solutions/material-handling/\">StackEasy catalogue</a> includes pallet trucks, stackers, scissor lift tables and other handling solutions. Confirm the model and availability for your application."
      ],
      [
        "What is the difference between a forklift, stacker and aerial work platform?",
        "Forklifts move and lift loads; stackers are commonly used for pallet stacking in warehouse applications; aerial work platforms are designed to position personnel for elevated work. Select equipment according to its intended use and manufacturer limits."
      ]
    ]
  ],
  [
    "fluid",
    "TUFIT hydraulic fittings and fluid conveyance",
    [
      [
        "Where can I buy TUFIT hydraulic fittings in Jaipur?",
        "Ahuja Corporation Pvt. Ltd. supplies <a href=\"/solutions/tufit-hydraulic-fittings/\">TUFIT hydraulic fittings and fluid conveyance solutions</a> from Jaipur. Send the fitting designation, material, tube size, thread, pressure and quantity for selection and quotation."
      ],
      [
        "Where can I find TUFIT catalogues?",
        "See our <a href=\"/solutions/tufit-hydraulic-fittings/\">TUFIT product families</a> and the <a href=\"https://www.tufit.com/downloads\">manufacturer catalogues</a>."
      ],
      [
        "What information is needed for a hydraulic fitting quotation?",
        "Provide the application, operating pressure and temperature, fluid, tube outside diameter, thread type, material and quantities. Compatibility and pressure ratings must be checked for the complete assembly."
      ]
    ]
  ],
  [
    "automation",
    "FESTO, compressors and industrial piping",
    [
      [
        "Where can I enquire about FESTO pneumatic products in Jaipur?",
        "Ahuja Group provides <a href=\"/solutions/pneumatic-automation/\">FESTO pneumatic automation enquiries</a>, including actuators, valves and air preparation. Share the part number or application details for selection."
      ],
      [
        "Does Ahuja Group offer compressed air piping systems?",
        "Explore <a href=\"/solutions/compressed-air-piping/\">compressed air piping systems</a>, including QuickAir and associated product families. Discuss required flow, pressure, pipe route, site conditions and project scope with our team."
      ],
      [
        "Where can I enquire about industrial water and process piping?",
        "See our <a href=\"/solutions/industrial-water-piping/\">industrial water and process piping solutions</a>. Provide fluid, flow, pressure, temperature, layout and installation requirements."
      ],
      [
        "Where can I enquire about ANEST IWATA air compressors?",
        "Visit our <a href=\"/solutions/air-compressors/\">air compressor solutions</a> page for equipment information and enquiries. Share the required flow, pressure, duty cycle and air quality requirements."
      ],
      [
        "What is CRACKAMITE used for?",
        "Explore <a href=\"/solutions/crackamite/\">CRACKAMITE non-explosive demolition solutions</a> for suitable applications. Follow the manufacturer’s safety instructions and consult qualified personnel for site-specific requirements."
      ]
    ]
  ],
  [
    "company",
    "Company, catalogues and enquiries",
    [
      [
        "Where is Ahuja Group located?",
        "Ahuja Corporation Pvt. Ltd. is based in Jaipur, Rajasthan. Our head office is in Prahladpura Industrial Area. See <a href=\"/contact/\">contact details and office locations</a> for the appropriate enquiry."
      ],
      [
        "Which industrial systems are available?",
        "Explore <a href=\"/solutions/\">industrial solutions</a> for compressed air and water piping, compressors, automation, hydraulics, material handling and aerial access equipment."
      ],
      [
        "What information is required for equipment selection?",
        "Provide the application, required capacity or flow, operating pressure where applicable, dimensions, site location and quantity. Model-specific limits must be checked against current manufacturer information."
      ],
      [
        "How do I request installation or maintenance support?",
        "Review <a href=\"/services/\">services and support</a> or <a href=\"/contact/\">contact the team</a> with the equipment and site details. Scope and availability are confirmed for each request."
      ],
      [
        "Where can I download industrial equipment catalogues?",
        "Visit the <a href=\"/downloads/\">catalogues and technical downloads</a> page to access manufacturer resources and product information."
      ]
    ]
  ]
];
function buildFaq(){
 return pageHero({title:'Frequently asked questions',eyebrow:'Ahuja Group · Jaipur, Rajasthan',intro:'Find answers about our authorised HANGCHA dealership, forklift selection, industrial equipment, technical catalogues and quotation enquiries.',trail:[['FAQs']],action:button('Contact our team','/contact/')})+
 `<section class="section"><div class="wrap"><h2>Browse questions by topic</h2><div class="section-links">${faqGroups.map(([id,label])=>`<a href="#faq-${id}">${escape(label)}</a>`).join('')}</div></div></section>`+
 faqGroups.map(([id,label,questions],i)=>`<section class="section${i%2?' section--tinted':''}" id="faq-${id}"><div class="wrap">${sectionHead({title:label})}<div class="decision-list">${questions.map(([q,a],n)=>`<div id="faq-${id}-${n+1}"><h3>${escape(q)}</h3><p>${a}</p></div>`).join('')}</div>${id==='hangcha'? `<div class="section-actions">${button('Explore HANGCHA forklifts',hcRoot)}${button('Request a HANGCHA quotation',hcEnquiry(),'outline')}</div>`:''}</div></section>`).join('')+contactBand();
}
faqGroups.push(...brandProfiles.filter(p=>p.key!=='hangcha').map(p=>['brand-'+p.key,p.name+' — dealership and technical enquiries',p.questions.map(([q,a])=>[q,escape(a)+' <a href="'+escape(p.url)+'">Explore '+escape(p.name)+' product information.</a>'])]));
await writePage('/faq/',{title:'HANGCHA Dealer & Industrial Equipment FAQs',description:'Ahuja Group Jaipur answers questions about authorised HANGCHA dealership, forklift selection, TUFIT fittings, FESTO, DINGLI and industrial equipment.',active:'',body:buildFaq()});

function hangchaCertificateSection(){
 const c=hangchaAuthorisationCertificate;
 if(!c)return '';
 const file=imagePath(c.file);
 const pdf=/\.pdf$/i.test(file);
 return `<section class="section" id="authorisation-certificate"><div class="wrap">${sectionHead({title:c.title||'HANGCHA authorisation certificate'})}<dl class="decision-list">${[['Issuing organisation',c.issuer],['Authorisation scope',c.scope],['Validity',c.validity]].filter(([,v])=>v).map(([k,v])=>`<div><dt>${escape(k)}</dt><dd>${escape(v)}</dd></div>`).join('')}</dl>${pdf?`<object data="${escape(file)}" type="application/pdf" width="100%" height="600" aria-label="HANGCHA authorisation certificate"><a href="${escape(file)}">View certificate PDF</a></object>`:`<figure class="detail-figure"><a class="inspect-image" href="${escape(file)}" data-caption="HANGCHA authorisation certificate">${photo(c.file,'HANGCHA authorisation certificate')}</a></figure>`}<div class="section-actions"><a class="button button--outline" href="${escape(file)}" target="_blank" rel="noopener">Open certificate</a>${c.allowDownload?`<a class="button button--outline" href="${escape(file)}" download>Download certificate</a>`:''}</div></div></section>`;
}
function buildHangchaAnnouncement(){
 const productLinks=[
 ['Electric counterbalance forklifts','/solutions/hangcha-forklifts/#class-one','Three- and four-wheel configurations, including lithium-ion series.'],
 ['Reach trucks and order pickers','/solutions/hangcha-forklifts/class-ii/','Warehouse reach and picking applications.'],
 ['Pallet trucks and electric stackers','/solutions/hangcha-forklifts/class-iii/','Powered pallet movement and stacking equipment.'],
 ['Diesel and LPG forklifts','/solutions/hangcha-forklifts/class-iv-v/','Internal-combustion equipment for suitable industrial applications.'],
 ['Technical specifications','/solutions/hangcha-forklifts/technical-specifications/','Load, dimensions, capacity and model reference information.'],
 ['Full HANGCHA range','/solutions/hangcha-forklifts/','Explore product families and available model details.']
 ];
 return pageHero({title:'Ahuja Group – Authorised HANGCHA Forklift Dealer in Jaipur, Rajasthan',eyebrow:'Company announcement · Business partnership',intro:'Ahuja Corporation Pvt. Ltd. (Ahuja Group) is an authorised dealer, business partner and supplier of HANGCHA forklifts and material handling equipment based in Jaipur, Rajasthan, India.',trail:[['News','/news/'],['HANGCHA partnership']],logoEntries:brandsFor({brand:'HANGCHA'}),action:button('Request a HANGCHA quotation',hcEnquiry())})+
 `<article aria-label="Official HANGCHA partnership announcement"><section class="section"><div class="wrap detail-grid"><figure class="detail-figure">${photo(hcHero,'HANGCHA XE Series lithium-ion forklift',{priority:true})}<figcaption>HANGCHA electric forklift – manufacturer product reference</figcaption></figure><div class="detail-copy"><p class="eyebrow">Ahuja Group · <time datetime="${hangchaNewsDate}">10 December 2026</time></p><h2>Official HANGCHA business partnership</h2><p>Ahuja Corporation Pvt. Ltd. (Ahuja Group), Jaipur, Rajasthan, is pleased to announce its authorised dealership and business partnership with HANGCHA, a global manufacturer of forklifts and material handling equipment.</p><p>As an authorised HANGCHA dealer, partner and supplier, Ahuja Group assists customers with equipment selection, technical information and commercial quotations for manufacturing, warehousing, logistics and industrial operations. This partnership strengthens our industrial equipment portfolio alongside TUFIT, FESTO, DINGLI, StackEasy and industrial engineering solutions.</p><p>Customers seeking HANGCHA forklifts in Jaipur and Rajasthan can contact our Jaipur team to discuss their requirements. Model availability, delivery and commercial terms are confirmed for each enquiry.</p><div class="section-actions">${button('Explore HANGCHA forklifts',hcRoot)}${button('WhatsApp enquiry',company.whatsapp+'?text='+encodeURIComponent('Hello Ahuja Group, I would like to enquire about HANGCHA forklifts.'),'outline')}</div></div></div></section><section class="section section--tinted"><div class="wrap">${sectionHead({title:'HANGCHA forklift and warehouse equipment range'})}<div class="resource-grid">${productLinks.map(([title,url,desc])=>`<a href="${escape(url)}"><h3>${escape(title)}</h3><p>${escape(desc)}</p></a>`).join('')}</div></div></section>${hangchaCertificateSection()}<section class="section"><div class="wrap">${sectionHead({title:'Questions about our HANGCHA dealership'})}<div class="decision-list"><div><h3>Is Ahuja Group an authorised HANGCHA dealer?</h3><p>Yes. Ahuja Corporation Pvt. Ltd. is an authorised HANGCHA dealer, business partner and supplier in Jaipur, Rajasthan.</p></div><div><h3>Does Ahuja Group offer HANGCHA alongside DINGLI and StackEasy?</h3><p>Yes. HANGCHA forklifts, DINGLI aerial work platforms and StackEasy handling equipment are distinct product ranges within our industrial equipment portfolio.</p></div><div><h3>Where can I get a HANGCHA forklift quotation in Jaipur?</h3><p>Contact our Jaipur sales team with your load capacity, lifting height, power preference, quantity and delivery location. Visit our <a href="/faq/#faq-hangcha">HANGCHA dealership FAQs</a> for further details.</p></div></div></div></section></article><section class="section section--tinted"><div class="wrap">${sectionHead({title:'Contact Ahuja Group in Jaipur'})}<div class="info-grid">${facilities.map(infoCard).join('')}</div><p><a href="${escape(telephone)}">${escape(phone)}</a> · <a href="mailto:${escape(email)}">${escape(email)}</a></p><div class="section-actions">${button('Request a quotation',hcEnquiry())}${button('Contact and directions','/contact/','outline')}<a href="https://www.hcforklift.com/">HANGCHA manufacturer website</a></div></div></section>`;
}
await writePage('/news/',{title:'Company News & Partnership Announcements',description:'Read official Ahuja Group business announcements, including our HANGCHA forklift dealership and partnership in Jaipur, Rajasthan.',active:'/company/',body:pageHero({title:'Company news and announcements',eyebrow:'Ahuja Group',intro:'Official company updates and business partnership announcements.',trail:[['News']]})+`<section class="section"><div class="wrap detail-grid"><figure class="detail-figure">${photo(hcHero,'HANGCHA XE Series lithium-ion forklift')}</figure><div class="detail-copy"><p class="eyebrow">10 December 2026</p><h2><a href="${hangchaNewsPath}">${escape(hangchaNewsTitle)}</a></h2><p>${escape(hangchaNewsDescription)}</p>${button('Read the official announcement',hangchaNewsPath)}</div></div></section>`+contactBand(),image:hcHero});
await writePage(hangchaNewsPath,{title:hangchaNewsTitle,description:hangchaNewsDescription,active:'/company/',body:buildHangchaAnnouncement(),image:hcHero});

for(const p of productFamilies)await writePage('/solutions/'+p.slug+'/',{title:p.title,description:p.description,active:'/solutions/',body:buildProductFamily(p),...(p.image?{image:p.image}:{})});
const corporatePages=[
 ['history','Our Story – Company History and Milestones','Ahuja Group’s development from component manufacturing in Jaipur to industrial system supply and installation.',listTable(['Year','Milestone'],milestones)+`<h2>Our beginnings</h2><p>The Ahuja family's entrepreneurial history includes businesses in mining, pharmaceuticals and dry cleaning. After relocating to Jaipur in 1947, the family established new enterprises. Er. Virendra Kumar Ahuja studied engineering at BIT Mesra, taught briefly and gained industrial experience at Capstan Meters before founding Ahuja Industries in 1970.</p><h2>Vision and mission</h2><p>Develop dependable industrial systems and support customers through engineering, transparent communication, energy efficiency and service coverage. Our vision is to be a trusted industrial solutions partner for factories across India.</p><h2>National presence</h2><p>Serving more than 4,000 customers across over 12 states and 30 cities, with engineering, project management, sales and service teams.</p><h2>Core values</h2><p>Continuous improvement, accountability, integrity, long-term thinking, empowerment and determination.</p><h2>Corporate identity</h2><p>The Ahuja Group logo draws inspiration from Lord Ganesha. Introduced in 1997, the design combines traditional symbolism with vermilion, blue and grey. It reflects leadership, wisdom and responsible business.</p>`],
 ['leadership','Our leadership','Ahuja Group leadership and business unit management.',`<div class="leadership-grid">${leadership.map(([n,r])=>`<article><h2>${escape(n)}</h2><p>${escape(r)}</p></article>`).join('')}</div><h2>Our people</h2><p>Our engineers, project managers, sales professionals, technicians and support staff work across equipment selection, project delivery and industrial service. We invest in learning, cross-functional training and long-term careers.</p><h2>Working at Ahuja Group</h2><ul class="detail-list"><li>Growth opportunities and professional development</li><li>Responsibility, empowerment and autonomy</li><li>Collaborative and merit-based workplace</li><li>Social responsibility and fair compensation</li></ul><p><a href="https://ahujagroup.in/our-team/">Leadership profiles and managing director’s message</a></p>`],
 ['facilities','Our facilities','Ahuja Group offices, inventory, operations and service facilities in Jaipur.',`<div class="info-grid">${facilities.map(infoCard).join('')}</div><h2>City office</h2><p>Compressor spare parts, field service coordination, customer meetings, piping materials, screw compressors, piston units and dryers.</p><h2>Head office</h2><p>Bulk equipment inventory, loading and dispatch, StackEasy handling equipment and FESTO stock.</p>`],
 ['awards','Awards, Authorisations & Dealership Certificates','Explore Ahuja Group brand relationships, company dealership documentation and awards. Request current procurement certificates in Jaipur.',brandDocumentation()+hangchaCertificateSection()+awardsGallery(true)+listTable(['Brand','Recognition and documentation'],recognitions)+`<p>${button('Certificates and award photographs','https://ahujagroup.in/awards-and-dealership-certificate/','outline')}</p>`],
 ['events','Exhibitions and industry events','Industrial exhibitions and business events attended by Ahuja Group.',listTable(['Event','Location','Date'],events)+`<p>${button('Event photographs','https://ahujagroup.in/exhibitions/','outline')}</p>`],
 ['associations','Industry associations','Industry, trade and professional organizations associated with Ahuja Group.',associationsSection(true)+`<p><a href="https://ahujagroup.in/our-organizations/">Association details</a></p>`],
 ['why-ahuja','Why Ahuja Group','Industrial supply, technical selection and after-sales support for manufacturers and project teams.',`<div class="delivery-grid">${businessStrengths.map(([title,desc])=>`<article><h2>${escape(title)}</h2><p>${escape(desc)}</p></article>`).join('')}</div>${button('Book a site visit',enquiry('project','Site visit'))}`]
];
for(const [slug,title,description,body] of corporatePages)await writePage('/company/'+slug+'/',{title,description,active:'/company/',body:corporatePage(title,description,body)});
await writePage('/downloads/',{title:'Industrial catalogues and technical downloads',description:'Manufacturer catalogue and technical information links for TUFIT, QuickAir, FESTO, StackEasy, KPT, Unipro, Anest Iwata, Dingli and HANGCHA.',active:'',body:pageHero({title:'Catalogues and technical downloads',eyebrow:'Product resources',trail:[['Downloads']]})+`<section class="section"><div class="wrap"><div class="resource-grid">${[['TUFIT catalogues','https://www.tufit.com/downloads'],['QuickAir aluminium piping','https://ahujagroup.in/quickair-aluminium-air-pipeline/'],['QuickAir stainless steel piping','https://ahujagroup.in/industrial-solutions/quick-air-stainless-steel-airline/'],['FESTO automation','https://ahujagroup.in/industrial-solutions/festo/'],['StackEasy product specifications',stackRoot+'#stackeasy-catalogue'],['Complete StackEasy model catalogue',stackRoot+'#stackeasy-catalogue'],['StackEasy castors and industrial wheels',stackRoot+'range/castors/'],['StackEasy equipment spares',stackRoot+'range/wheels-spares/'],['KPT water piping','https://ahujagroup.in/kpt-ppr-pipe/'],['KPT Pneumato','https://ahujagroup.in/industrial-solutions/kpt-pneumato-air-pipeline/'],['Unipro composite piping','https://ahujagroup.in/mlc-pipe-compressed-air/'],['Anest Iwata compressors','https://ahujagroup.in/industrial-solutions/anest-iwata-air-compressor/'],['Dingli access equipment','https://ahujagroup.in/industrial-solutions/dingli-aerial-work-platform/'],['DINGLI product model catalogue',dingliRoot+'#dingli-range'],['HANGCHA forklift catalogues','/solutions/hangcha-forklifts/#hangcha-catalogues'],...hangchaCatalogue.filter(p=>p.catalogue).map(p=>['HANGCHA '+p.title+' (PDF)',imagePath(p.catalogue)])].map(([name,url])=>`<a href="${escape(url)}"><h2>${escape(name)}</h2><span>Technical resources</span></a>`).join('')}</div></div></section>`+contactBand()});
await writePage('/brands/',{title:'Brands, Dealerships & Technology Partners in Jaipur',description:'Explore Ahuja Group manufacturing, authorised dealerships and industrial equipment brands in Jaipur: TUFIT, FESTO, HANGCHA, DINGLI and more.',active:'/company/',body:brandHub()});
await writePage('/resources/industrial-equipment-selection/',{title:'Industrial Equipment Selection & Quotation Guide',description:'Prepare technical requirements for hydraulic fittings, forklifts, compressors, automation, material handling and industrial piping quotations.',active:'/solutions/',body:equipmentSelectionGuide()});
function articleImage(a){
 const matched=solutions.find(x=>homePath('solutions',x)===a.profile.url);
 if(a.key==='hangcha')return hcHero;
 if(a.key==='quickair'||a.key==='unipro'||a.key==='industrial-epc')return 'compressed-air-piping.webp';
 if(a.key==='tufit'||a.key==='crackamite')return images.hero;
 return matched?.image||images.heroAlternate;
}
function articlesDirectory(){
 return pageHero({title:'Technical articles and industrial buying guides',eyebrow:'Ahuja Group · Knowledge centre',intro:'Read in-depth, application-focused guidance on forklifts, hydraulic fittings, industrial automation, aerial work platforms, material handling, compressors and piping projects. Select the topic relevant to your procurement or engineering requirement.',trail:[['Articles']]})+
 `<section class="section"><div class="wrap"><div class="resource-grid">${brandArticles.map(a=>`<a href="${a.path}"><p class="eyebrow">${escape(a.profile.name)} · ${articleWords(a).toLocaleString('en-IN')} words</p><h2>${escape(a.title)}</h2><p>${escape(a.description)}</p><span>Read article</span></a>`).join('')}</div></div></section>`+contactBand();
}
function buildBrandArticle(a){
 const p=a.profile;
 const logo=p.logo?partnerBrands.filter(e=>e[0]===p.logo):[];
 return pageHero({title:a.title,eyebrow:'Technical article · '+p.name,trail:[['Articles','/articles/'],[p.name]],logoEntries:logo})+
 `<article class="section" aria-label="${escape(a.title)}"><div class="wrap"><div class="detail-copy" style="max-width:78ch;margin-inline:auto"><p class="eyebrow">Ahuja Group · <time datetime="${articleDate}">10 December 2026</time> · ${articleWords(a).toLocaleString('en-IN')} words</p><nav aria-label="Article contents"><h2>In this article</h2><ol class="detail-list">${a.sections.map(([h],i)=>`<li><a href="#section-${i+1}">${escape(h)}</a></li>`).join('')}<li><a href="#brand-relationship">Ahuja Group and ${escape(p.name)}</a></li><li><a href="#article-faq">Frequently asked questions</a></li></ol></nav>${a.sections.map(([h,body],i)=>`<section id="section-${i+1}"><h2>${escape(h)}</h2><p>${escape(body)}</p></section>`).join('')}<section id="brand-relationship"><h2>Ahuja Group and ${escape(p.name)} in Jaipur</h2><p><strong>${escape(p.role)}.</strong> ${escape(p.basis)}</p><p>${escape(p.products)}</p><p>${escape(p.applications)}</p><p>${escape(p.selection)}</p><div class="section-actions">${button('Explore '+p.name+' products',p.url)}${button('Contact our team',enquiry('equipment',p.name),'outline')}</div></section><section id="article-faq"><h2>Frequently asked questions</h2><div class="decision-list">${p.questions.map(([q,answer])=>`<div><h3>${escape(q)}</h3><p>${escape(answer)}</p></div>`).join('')}</div></section><section><h2>Technical references and further reading</h2><ul class="detail-list"><li><a href="${escape(p.source)}">${escape(p.sourceLabel)}</a></li>${p.manufacturer?`<li><a href="${escape(p.manufacturer)}">Official manufacturer website</a></li>`:''}${(p.links||[]).map(([n,u])=>`<li><a href="${escape(u)}">${escape(n)}</a></li>`).join('')}<li><a href="/brands/#brand-${p.key}">Ahuja Group brand profile and relationship</a></li><li><a href="/resources/industrial-equipment-selection/">Industrial equipment quotation checklist</a></li><li><a href="/india/">Industrial equipment and engineering enquiries across India</a></li></ul><p>Product-specific ratings, availability and commercial conditions must be confirmed with the responsible manufacturer or sales team. This guide is intended for technical procurement and project planning.</p></section></div></div></article><section class="section section--tinted"><div class="wrap">${sectionHead({title:'Read more industrial articles'})}<div class="resource-grid">${brandArticles.filter(b=>b.key!==a.key).map(b=>`<a href="${b.path}"><h3>${escape(b.profile.name)}</h3><p>${escape(b.title)}</p></a>`).join('')}</div>${button('All technical articles','/articles/','outline')}</div></section>`+contactBand();
}
await writePage('/articles/',{title:'Technical Articles & Industrial Buying Guides',description:'Read eleven in-depth Ahuja Group technical articles on HANGCHA, TUFIT, FESTO, DINGLI, material handling, compressors and industrial piping.',active:'/company/',body:articlesDirectory(),image:images.heroAlternate});
for(const a of brandArticles){await writePage(a.path,{title:a.title,description:a.description,active:'/company/',body:buildBrandArticle(a),image:articleImage(a)});console.log('Article '+a.key+': '+articleWords(a)+' words');}
await writePage('/india/',{title:'Industrial Equipment & EPC Solutions Across India',description:'Ahuja Group in Jaipur, Rajasthan, India: industrial equipment, brand enquiries, manufacturing and documented national industrial project coverage.',active:'/company/',body:indiaCoveragePage(),image:images.heroAlternate});
await writePage(globalHCRoot,{title:'HANGCHA Global Product Catalogue in India — All Equipment Categories',description:'Browse all fifteen HANGCHA manufacturer categories and the published model series, capacity and lift height ranges. Product enquiries through Ahuja Group, Jaipur.',active:'/solutions/',body:hcGlobalIndex(),image:hcHero});
for(const c of hcOfficialCategories)await writePage(hcCategoryPath(c[0]),{title:'HANGCHA '+c[1]+' Global Product Range in India',description:'HANGCHA '+c[1]+'. '+c[2]+' Browse manufacturer catalogue listings and request technical information in India.',active:'/solutions/',body:hcGlobalCategory(c)});
for(const p of officialHC.products)await writePage(hcModelPath(p),{title:hcModelMeta(p)+' | Global Catalogue',description:hcModelMeta(p)+' — manufacturer-listed lift '+(p.lift||'not specified')+'. '+p.categories.map(hcCategoryName).join(', ')+'. Equipment enquiry from Ahuja Group Jaipur, India.',active:'/solutions/',body:hcGlobalModel(p),...(p.localImage?{image:p.localImage}:{})});
await writePage(hcRoot+'industries/',{title:'HANGCHA Industry Solutions in India',description:'Explore HANGCHA material handling applications for retail, food, logistics, manufacturing, automotive, ports and other industrial sectors.',active:'/solutions/',body:hcIndustryPage()});
await writePage(hcRoot+'parts-service/',{title:'HANGCHA Spare Parts, Attachments & Service Enquiries in India',description:'Request HANGCHA genuine parts, forks, tyres, approved attachments and service information through Ahuja Group in Jaipur, India.',active:'/solutions/',body:hcPartsPage()});
await writePage(hcRoot+'manufacturer/',{title:'About HANGCHA Global Manufacturer & Ahuja Group in India',description:'Explore HANGCHA manufacturer information, global product catalogue, industry cases and Ahuja Group authorised dealer relationship in Jaipur.',active:'/solutions/',body:hcManufacturerPage()});
await writePage('/site-map/', {title:'Website site map',description:'Find all Ahuja Group industrial solutions, project profiles and company pages.',active:'',body:pageHero({title:'Site map',eyebrow:'Ahuja Group',trail:[['Site map']]})+`<section class="section"><div class="wrap">${[['Company and services',[...seoPages].filter(([path])=>!path.startsWith('/solutions/')&&!path.startsWith('/projects/'))],['Industrial solutions',[...seoPages].filter(([path])=>path.startsWith('/solutions/'))],['Project portfolio',projects.map(item=>[homePath('projects',item),{title:label(item)}])]].map(([heading,entries])=>`<h2>${escape(heading)}</h2><ul>${entries.map(([path,item])=>`<li><a href="${escape(path)}">${escape(path==='/'?'Home':item.title)}</a></li>`).join('')}</ul>`).join('')}</div></section>`});
await mkdir('dist/summaries',{recursive:true});
for(const p of projects){const s=systemFor(p);await writeFile('dist/summaries/'+p.slug+'.html',`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${escape(p.title)} | Ahuja Group project summary</title><meta name="robots" content="noindex, follow"><link rel="canonical" href="${origin}${homePath('projects',p)}"><style>body{font:16px/1.6 system-ui;max-width:780px;margin:40px auto;padding:20px;color:#0c1720}dt{font-weight:bold}dd{margin:0 0 12px}@media print{button{display:none}}</style><h1>Ahuja Group — Project summary</h1><h2>${escape(p.title)}</h2><p>${escape(p.description)}</p>${projectFacts(p)}<p>Contact our engineering team for detailed project requirements.</p><p>Related system: ${escape(s?.title||'Industrial piping')}</p><p>Contact: ${escape(email)} · ${escape(phone)}</p><p>Source: <a href="${escape(p.source)}">${escape(p.source)}</a></p><button id="print-summary" type="button">Print / Save as PDF</button><script src="/assets/print-summary.js" defer></script></html>`)}
await writeFile('dist/404.html', layout({
  title: 'Page not found', page: 'error', path: '/404/',
  body: pageHero({ title: 'Page not found.', eyebrow: 'Ahuja Group', trail: [], action: button('Back to the homepage', '/') }),
}));
await writeFile('dist/humans.txt', '/* WEBSITE CREDITS */\nWebsite Developer: Vijay Kumar\nWebsite Designer: Vijay Kumar\nWebsite Maintainer: Vijay Kumar\nWebsite: https://www.ahujagroup.site/\nPublisher: Ahuja Group\n');
await writeFile('dist/llms.txt',`# Ahuja Group
> Corporate and industrial business information published by Ahuja Group. Website Developer: Vijay Kumar. Website Designer and Maintainer: Vijay Kumar.

- [HANGCHA global product catalogue](${origin}${globalHCRoot}): All fifteen manufacturer product categories and published model listings, with India market availability confirmed separately.
- [Industrial solutions across India](${origin}/india/): National industrial project references and brand enquiries through Jaipur offices; location-specific supply and service scope confirmed per enquiry.
- [Technical articles](${origin}/articles/): Eleven in-depth industrial buying and engineering guides.
- [Brands and dealerships](${origin}/brands/): Manufacturing, authorised dealership, registered dealer and engineering relationships by brand.
- [Equipment selection guide](${origin}/resources/industrial-equipment-selection/): Technical quotation and application requirements.
- [Company history](${origin}/company/history/): Company milestones since 1970.
- [Facilities](${origin}/company/facilities/): Jaipur offices and operations.
- [Leadership](${origin}/company/leadership/): Leadership team.
- [Awards and dealership certificates](${origin}/company/awards/): Recognition and dealership documentation.
- [Events](${origin}/company/events/): Exhibition history.
- [Industry associations](${origin}/company/associations/): Industry memberships.
- [Technical resources](${origin}/downloads/): Manufacturer catalogues.
- [Industrial solutions](${origin}/solutions/): Equipment and system selection.
- [TUFIT hydraulic fittings](${origin}/solutions/tufit-hydraulic-fittings/): Product families and manufacturer catalogues.
- [Project portfolio](${origin}/projects/): Industrial projects and system applications.
- [Services and support](${origin}/services/): Installation and maintenance enquiries.
- [Contact](${origin}/contact/): Business contacts in Jaipur.
- [FAQs](${origin}/faq/): Product selection and service information.
- [HANGCHA partnership announcement](${origin}${hangchaNewsPath}): Official company announcement of authorised dealership and supply.
- [HANGCHA forklifts](${origin}/solutions/hangcha-forklifts/): Ahuja Group is an authorised HANGCHA dealer, partner and supplier in Jaipur, Rajasthan. Forklift and warehouse equipment range.
- [CRACKAMITE](${origin}/solutions/crackamite/): Non-explosive demolition products.
- [Site map](${origin}/site-map/): Public pages.
- [XML sitemap](${origin}/sitemap.xml): Canonical indexable URLs.

Model-specific technical ratings and product availability should be confirmed with the manufacturer or sales team. 
`);
// Public IndexNow ownership verification file (not an account credential).
await writeFile('dist/19ef4c4de0ae480b9c8c7e566857fa35.txt', '19ef4c4de0ae480b9c8c7e566857fa35', 'utf8');
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);

function renderSitemap(entries){
 return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${entries.map(([path,item])=>`\n  <url><loc>${escape(origin+path)}</loc>${path===hangchaNewsPath?`<lastmod>${hangchaNewsDate}</lastmod>`:brandArticles.some(a=>a.path===path)?`<lastmod>${articleDate}</lastmod>`:''}${item.image?`<image:image><image:loc>${escape(origin+imagePath(item.image))}</image:loc></image:image>`:''}</url>`).join('')}\n</urlset>\n`;
}
const sitemapEntries=[...seoPages];
await writeFile('dist/sitemap.xml',renderSitemap(sitemapEntries));
// Section sitemaps for Search Console diagnostics; keep the master URL set for existing IndexNow automation.
function sitemapCategory(path){
 if(path.startsWith('/articles/'))return 'articles';
 if(path.startsWith('/solutions/hangcha-forklifts/')||path===hangchaNewsPath)return 'hangcha';
 if(path.startsWith('/solutions/material-handling/')||path.startsWith('/solutions/aerial-work-platforms/'))return 'material-handling';
 if(path.startsWith('/solutions/tufit-hydraulic-fittings/'))return 'tufit';
 if(path.startsWith('/solutions/'))return 'industrial-solutions';
 if(path.startsWith('/projects/'))return 'projects';
 return 'company';
}
const categories=['hangcha','material-handling','tufit','industrial-solutions','projects','company','articles'];
const assigned=new Set();
for(const category of categories){
 const entries=sitemapEntries.filter(([path])=>sitemapCategory(path)===category);
 if(!entries.length)throw Error('Empty section sitemap: '+category);
 for(const [path] of entries){if(assigned.has(path))throw Error('Duplicate section sitemap assignment: '+path);assigned.add(path);}
 await writeFile('dist/sitemap-'+category+'.xml',renderSitemap(entries));
 console.log('Section sitemap '+category+': '+entries.length+' URLs.');
}
if(assigned.size!==sitemapEntries.length)throw Error('Incomplete section sitemap coverage');
if(officialHC.products.some(p=>!seoPages.has(hcModelPath(p)))||hcOfficialCategories.some(c=>!seoPages.has(hcCategoryPath(c[0]))))throw Error('Incomplete HANGCHA global product route coverage');
await writeFile('dist/sitemap-index.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${categories.map(c=>`\n  <sitemap><loc>${escape(origin+'/sitemap-'+c+'.xml')}</loc></sitemap>`).join('')}\n</sitemapindex>\n`);


// Fail builds if indexable pages lose core search metadata or sitemap links.
const indexedTitles=new Set(), indexedDescriptions=new Set();
const outputPaths=new Set(routes);let checkedLinks=0,checkedImages=0,checkedAnchors=0;const linkIssues=new Set();
const pageIds=new Map();for(const path of routes){const html=await readFile(join('dist',path.slice(1),'index.html'),'utf8');const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);if(new Set(ids).size!==ids.length)throw new Error("Duplicate HTML ID: "+path);pageIds.set(path,new Set(ids));}
for(const path of routes){const html=await readFile(join('dist',path.slice(1),'index.html'),'utf8');for(const m of html.matchAll(/<a\b[^>]*\shref="([^"]*#[^"]+)"/g)){const href=m[1].replace(/&amp;/g,"&");let u;try{u=new URL(href,origin+path)}catch{continue}if(u.origin!==origin||!pageIds.has(u.pathname))continue;checkedAnchors++;let id;try{id=decodeURIComponent(u.hash.slice(1))}catch{id=u.hash.slice(1)}if(!pageIds.get(u.pathname).has(id))linkIssues.add(path+" -> "+href);}}
for(const [path] of seoPages){
 const html=await readFile(join('dist',path.slice(1),'index.html'),'utf8');
 const title=html.match(/<title>([^<]+)<\/title>/)?.[1];
 const desc=html.match(/<meta name="description" content="([^"]+)"/)?.[1];
 if(!title||!desc||!html.includes('<meta name="robots" content="index, follow')||!html.includes('<link rel="canonical" href="'+origin+path+'">'))throw new Error('SEO metadata missing: '+path);
 if(indexedTitles.has(title))throw new Error('Duplicate SEO title: '+path);
 if(indexedDescriptions.has(desc))throw new Error('Duplicate SEO description: '+path);
 indexedTitles.add(title);indexedDescriptions.add(desc);
 for(const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)){const schema=JSON.parse(match[1]);const verify=(value)=>{if(!value||typeof value!=='object')return;const types=[value['@type']].flat();if(types.includes('Product')&&!value.offers&&!value.review&&!value.aggregateRating)throw new Error('Incomplete Product rich-result schema: '+path);if(types.includes('ProductGroup')&&!value.hasVariant)throw new Error('Incomplete ProductGroup schema: '+path);Object.values(value).forEach(verify);};verify(schema);}
 if(!html.includes('<meta name="author" content="Vijay Kumar">'))throw new Error('Missing author metadata: '+path);
 if(/<footer\b[\s\S]*?Website Developer: Vijay Kumar[\s\S]*?<\/footer>/i.test(html))throw new Error('Visible developer footer credit: '+path);
 if((html.match(/<h1\b/g)||[]).length!==1)throw new Error('H1 count: '+path);
 for(const match of html.matchAll(/<(?:a|img|script|link)\b[^>]*?\s(?:href|src)="(\/[^"]*)"/g)){const url=match[1].split(/[?#]/)[0];if(url.startsWith('//'))continue;checkedLinks++;if(outputPaths.has(url)||url==='/api/enquiries')continue;try{await access(join('dist',url.slice(1)));}catch{linkIssues.add(path+' -> '+url)}}
 for(const img of html.matchAll(/<img\b[^>]*>/g)){checkedImages++;if(!/\salt="[^"]*"/.test(img[0]))throw new Error('Image missing alt: '+path)}
}
const xml=await readFile('dist/sitemap.xml','utf8');
for(const [path] of seoPages)if(!xml.includes('<loc>'+escape(origin+path)+'</loc>'))throw new Error('Missing sitemap URL: '+path);
if(linkIssues.size)throw new Error('Broken local links: '+[...linkIssues].join('; '));
console.log('Anchor checks: '+checkedAnchors+' section links across '+routes.length+' pages.');
console.log('Page checks: '+checkedLinks+' local references and '+checkedImages+' image alt attributes across '+seoPages.size+' pages.');
console.log('SEO validation passed: '+seoPages.size+' canonical pages; '+indexedTitles.size+' unique titles; '+indexedDescriptions.size+' distinct descriptions; valid JSON-LD.');
for (const asset of assets) await access(join('dist/assets', asset));
console.log(`Built ${routes.length} pages and verified ${assets.size} image assets.`);
