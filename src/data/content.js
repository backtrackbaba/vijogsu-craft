export const fenestrationServices = [
  { slug:'aluminium-windows', title:'Aluminium Windows', summary:'Custom aluminium window systems for commercial, residential and industrial projects.', image:'/assets/about.jpg', features:['Sliding, casement and top-hung configurations','Single, double and laminated glazing options','Powder-coated and anodised finishes','Measurement, fabrication and installation'], problems:['Rainwater leakage','Traffic noise','Dust ingress','Difficult operation'], faq:[['Are aluminium windows suitable for coastal conditions?','Yes. The right profile, surface finish, hardware and sealing specification can improve durability in humid and coastal environments.'],['Can you replace existing windows without major civil work?','Many replacement projects can be planned with limited civil disturbance after a site survey and frame-condition assessment.']] },
  { slug:'aluminium-doors', title:'Aluminium Doors', summary:'Durable aluminium doors for offices, façades, balconies, utility spaces and commercial entrances.', image:'/assets/acp.jpg', features:['Sliding and hinged configurations','Wide-opening and folding options','Custom glass and panel combinations','Commercial-grade hardware'], problems:['Space constraints','Frequent use','Wide balcony openings','Weather exposure'] },
  { slug:'office-glass-partitions', title:'Office Glass Partitions', summary:'Glass and aluminium partition systems for cabins, meeting rooms and efficient workplace zoning.', image:'/assets/about.jpg', features:['Slim-profile framing','Clear, frosted and customised glass','Acoustic configuration options','Minimal-disruption installation'], problems:['Insufficient privacy','Poor natural light','Growing teams','Inefficient layouts'] },
  { slug:'curtain-wall-structural-glazing', title:'Curtain Wall & Structural Glazing', summary:'Engineered façade systems for commercial buildings, showrooms and institutional projects.', image:'/assets/acp.jpg', features:['Design coordination and shop drawings','Glass and aluminium system integration','Water-management detailing','Installation and handover support'], problems:['Façade leakage','Thermal gain','Aged exterior systems','Complex elevations'] },
  { slug:'acp-cladding', title:'ACP Cladding', summary:'Aluminium composite panel cladding for façades, entrances, canopies and architectural features.', image:'/assets/acp.jpg', features:['Exterior and interior applications','Custom colours and panel layouts','Subframe fabrication','Repair and replacement work'], problems:['Dated façades','Damaged panels','Uneven surfaces','Branding upgrades'] },
  { slug:'sliding-folding-systems', title:'Sliding & Folding Systems', summary:'Flexible door and window systems that open wide while using space efficiently.', image:'/assets/about.jpg', features:['Multi-panel configurations','Wide-opening design','Indoor-outdoor transitions','Custom sizing and finishes'], problems:['Limited swing space','Large openings','Balcony access','Flexible zoning'] }
];

export const cncServices = [
  { slug:'cnc-job-work', title:'CNC Job Work', summary:'CNC machining support for prototypes, repeat components and production requirements.', image:'/assets/factory.jpg', features:['Drawing- and sample-based development','One-off and batch requirements','Material procurement support','Inspection before dispatch'], problems:['Vendor capacity constraints','Urgent replacement parts','Repeatability issues','Low-volume requirements'] },
  { slug:'cnc-turning', title:'CNC Turning', summary:'Precision turning for shafts, bushes, pins, sleeves, threaded parts and rotational components.', image:'/assets/factory.jpg', features:['Complex profiles and threads','Repeatable batch production','Multiple engineering materials','Dimensional inspection'], problems:['Worn components','Inconsistent manual machining','Obsolete spares','Production bottlenecks'] },
  { slug:'cnc-milling-vmc', title:'CNC Milling & VMC Machining', summary:'Milling and VMC solutions for plates, blocks, fixtures, housings and complex components.', image:'/assets/factory.jpg', features:['Multi-face machining','Slots, pockets and drilled patterns','Prototype and repeat production','Drawing-led programming'], problems:['Complex geometry','Fixture requirements','Tight hole patterns','Component variation'] },
  { slug:'component-development', title:'Component Development from Drawings or Samples', summary:'Reverse engineering and component development for maintenance, replacement and localisation needs.', image:'/assets/factory.jpg', features:['Sample measurement and study','Material and process recommendation','Prototype validation','Repeat-order documentation'], problems:['Missing drawings','Imported or obsolete parts','Long spare-part lead times','Vendor dependency'] }
];

export const fabricationServices = [
  { slug:'custom-metal-fabrication', title:'Custom Metal Fabrication', summary:'Made-to-order metal assemblies, frames, supports, guards and industrial structures.', image:'/assets/factory.jpg', features:['Cutting, forming and welding','Drawing-based fabrication','Site measurement support','Finishing coordination'] },
  { slug:'factory-shed-fabrication', title:'Factory Shed Fabrication & Erection', summary:'Structural fabrication and site erection for factory sheds, extensions and industrial enclosures.', image:'/assets/factory.jpg', features:['Structural detailing support','Workshop fabrication','Transport and erection','Roofing and cladding coordination'] },
  { slug:'sheet-metal-fabrication', title:'Sheet Metal Fabrication', summary:'Custom sheet-metal parts, panels, covers, trays, brackets and enclosures.', image:'/assets/factory.jpg', features:['Cutting and bending','Welded assemblies','Prototype and batch quantities','Powder coating and painting coordination'] }
];

export const problems = [
  { slug:'rainwater-leakage-through-windows', title:'Rainwater Leakage Through Windows', intro:'Water entering around a window can come from failed sealant, blocked drainage, poor sill slopes, frame movement or incorrect installation.', solution:'We inspect the path of entry, frame condition, drainage and perimeter interfaces before recommending sealing, hardware correction, partial repair or replacement.', service:'/fenestration-solutions/aluminium-windows/', serviceLabel:'Aluminium Windows', image:'/assets/about.jpg' },
  { slug:'traffic-noise-through-windows', title:'Traffic Noise Through Windows', intro:'Noise often enters through glass, frame gaps, lightweight profiles and poorly sealed interfaces rather than through one component alone.', solution:'A suitable solution may combine laminated or insulated glazing, stronger profiles, compression seals and improved perimeter sealing.', service:'/fenestration-solutions/aluminium-windows/', serviceLabel:'Acoustic Window Solutions', image:'/assets/about.jpg' },
  { slug:'dust-entering-sliding-windows', title:'Dust Entering Through Sliding Windows', intro:'Dust ingress is common where brushes, interlocks, drainage slots or perimeter seals are inadequate for the building exposure.', solution:'We assess the existing track and profile system, identify leakage paths and recommend seal replacement, track correction or a better-performing window configuration.', service:'/fenestration-solutions/aluminium-windows/', serviceLabel:'Window Repair or Replacement', image:'/assets/about.jpg' },
  { slug:'obsolete-machine-components', title:'Obsolete Machine Components', intro:'A machine can remain idle when an original spare is discontinued, imported or unavailable within the required timeline.', solution:'We can study the physical sample or available drawing, develop a manufacturable model, produce a prototype and retain details for repeat orders.', service:'/cnc-machining/component-development/', serviceLabel:'Component Development', image:'/assets/factory.jpg' },
  { slug:'low-volume-cnc-requirements', title:'Low-Volume CNC Requirements', intro:'Small batches are often difficult to place with production-focused vendors, especially when the component still needs refinement.', solution:'Our workflow supports technical review, prototype machining, validation and controlled repeat batches as the requirement stabilises.', service:'/cnc-machining/cnc-job-work/', serviceLabel:'CNC Job Work', image:'/assets/factory.jpg' }
];

export const industries = [
  { slug:'builders-developers', title:'Builders & Developers', summary:'Project fenestration, façades, cladding, railings and coordinated site execution.', needs:['BOQ and drawing review','Mock-ups and sample approvals','Project scheduling','Floor-wise manufacturing and delivery','Installation coordination'], services:['Aluminium windows and doors','Curtain walls and glazing','ACP cladding','Railings and architectural fabrication'] },
  { slug:'offices-commercial-spaces', title:'Offices & Commercial Spaces', summary:'Partitions, cabins, entrances and architectural systems for functional, modern workplaces.', needs:['Fast execution with limited disruption','Space optimisation','Visual and acoustic privacy','Consistent finishes','Future modifications'], services:['Glass partitions','Aluminium doors','Façade work','Custom fabrication'] },
  { slug:'factories-industrial-units', title:'Factories & Industrial Units', summary:'Machined parts, fabrication, structural work and maintenance-oriented component support.', needs:['Replacement components','Short production runs','Repeatable parts','Site fabrication','Vendor consolidation'], services:['CNC machining','Component development','Sheet-metal fabrication','Factory shed work'] },
  { slug:'procurement-teams', title:'Procurement Teams', summary:'Structured RFQ support, technical clarification, samples, repeat orders and delivery coordination.', needs:['Comparable quotations','Drawing and material clarity','Inspection documentation','Reliable lead times','Single-point coordination'], services:['CNC job work','Fenestration packages','Fabrication assemblies','Repeat component supply'] }
];

export const areas = [
  { slug:'airoli', name:'Airoli', context:'Our home base, providing responsive site visits and project coordination across residential, commercial and industrial pockets.' },
  { slug:'rabale', name:'Rabale', context:'Fenestration, CNC job work and fabrication support for offices and industries around Rabale MIDC.' },
  { slug:'ghansoli', name:'Ghansoli', context:'Commercial fenestration, office partitions and industrial support across Ghansoli and nearby TTC areas.' },
  { slug:'mahape', name:'Mahape', context:'CNC machining, component development, fabrication and office-project support for Mahape business and industrial zones.' },
  { slug:'vashi', name:'Vashi', context:'Architectural aluminium, office partitions, commercial doors and project support across Vashi.' },
  { slug:'thane', name:'Thane', context:'Fenestration and custom fabrication for builders, offices and industrial customers across Thane.' },
  { slug:'mulund', name:'Mulund', context:'Commercial and residential aluminium systems, office partitions and replacement work in Mulund.' },
  { slug:'navi-mumbai', name:'Navi Mumbai', context:'End-to-end fenestration, CNC and fabrication solutions across Navi Mumbai and the TTC industrial belt.' },
  { slug:'mumbai', name:'Mumbai', context:'Commercial fenestration, architectural work and project-based CNC and fabrication support across Mumbai.' }
];


export const projects = [
  {
    slug:'commercial-window-package-airoli',
    title:'Commercial Aluminium Window Package in Airoli',
    location:'Airoli, Navi Mumbai',
    industry:'Builders & Developers',
    services:['Aluminium Windows','Installation Coordination'],
    image:'/assets/about.jpg',
    summary:'A coordinated aluminium window package planned for consistent appearance, weather protection and phased site installation.',
    challenge:'The project required repeatable window configurations, site measurement coordination and staged delivery aligned with civil readiness.',
    solution:'Vijogsu Craft reviewed opening conditions, standardised practical configurations and planned fabrication and installation in manageable phases.',
    outcome:'A consistent fenestration package with a single point of coordination for measurement, fabrication, delivery and installation.',
    featured:true
  },
  {
    slug:'office-glass-partitions-navi-mumbai',
    title:'Office Glass Partition Fit-out in Navi Mumbai',
    location:'Navi Mumbai',
    industry:'Offices & Commercial Spaces',
    services:['Office Glass Partitions','Aluminium Doors'],
    image:'/assets/about.jpg',
    summary:'Slim aluminium and glass partitions for cabins and meeting spaces while retaining daylight and visual openness.',
    challenge:'The office needed additional private rooms without making the floorplate feel smaller or disrupting ongoing operations for long.',
    solution:'A modular glass-partition approach was proposed with coordinated door locations, frosted privacy bands and an installation sequence designed to limit disruption.',
    outcome:'Better space utilisation, improved privacy and a clean corporate finish that remains adaptable for future changes.',
    featured:true
  },
  {
    slug:'acp-facade-upgrade-mumbai',
    title:'ACP Façade Upgrade for a Commercial Entrance',
    location:'Mumbai',
    industry:'Offices & Commercial Spaces',
    services:['ACP Cladding','Custom Metal Fabrication'],
    image:'/assets/acp.jpg',
    summary:'A refreshed commercial entrance using fabricated support framing and aluminium composite panel cladding.',
    challenge:'The existing frontage appeared dated and had uneven surfaces that complicated a clean panel layout.',
    solution:'A new supporting subframe and coordinated ACP module layout were used to create a straighter, more contemporary elevation.',
    outcome:'A sharper entrance identity with maintainable modular panels and concealed support work.',
    featured:true
  },
  {
    slug:'obsolete-component-development-rabale',
    title:'Development of an Obsolete Machine Component',
    location:'Rabale MIDC',
    industry:'Factories & Industrial Units',
    services:['Component Development','CNC Turning'],
    image:'/assets/factory.jpg',
    summary:'Sample-led development of a replacement machine component where the original spare was unavailable within the required timeline.',
    challenge:'The maintenance team had a worn sample but incomplete drawings and needed a locally manufacturable replacement.',
    solution:'The sample was studied, critical dimensions were identified, a prototype was produced and the component details were retained for repeat requirements.',
    outcome:'Reduced dependence on an unavailable original spare and a documented route for future replacements.',
    featured:true
  },
  {
    slug:'custom-fabricated-assembly-mahape',
    title:'Custom Fabricated Industrial Assembly in Mahape',
    location:'Mahape, Navi Mumbai',
    industry:'Procurement Teams',
    services:['Custom Metal Fabrication','Sheet Metal Fabrication'],
    image:'/assets/factory.jpg',
    summary:'A drawing-led fabricated assembly combining cut, formed and welded components with coordinated finishing.',
    challenge:'The buyer needed one vendor to coordinate multiple fabrication steps and deliver an assembly ready for installation.',
    solution:'Material, fabrication sequence, welding access and finishing requirements were reviewed together before production.',
    outcome:'Simplified procurement and a completed assembly supplied through a single accountable workflow.',
    featured:true
  }
];
