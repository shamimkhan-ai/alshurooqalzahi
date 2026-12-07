export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  icon: string; // lucide-react icon name
  image: string;
  summary: string;
  description: string;
  capabilities: string[];
  activities: string[];
  group: "power" | "mep";
};

export const services: Service[] = [
  {
    slug: "power-transmission-distribution",
    title: "Power Transmission and Distribution",
    shortTitle: "Transmission & Distribution",
    icon: "Zap",
    image: "/images/services/transmission.jpg",
    group: "power",
    summary: "Construction and maintenance works for transmission and distribution networks that carry power from generation to end users.",
    description:
      "We deliver electromechanical works across the transmission and distribution chain – from EHV grid connections to MV/LV distribution networks serving industrial, commercial and residential developments. Our teams work under utility and consultant supervision, following approved drawings, method statements and the applicable UAE standards.",
    capabilities: [
      "Overhead line and underground network interfaces",
      "Distribution substation and ring main unit works",
      "Feeder pillars, LV panels and metering installations",
      "Network extensions, diversions and upgrades",
      "Coordination with utility authorities for outages and energisation",
    ],
    activities: [
      "Route survey and site preparation",
      "Installation of cables, terminations and link boxes",
      "Earthing and bonding systems",
      "Pre-commissioning checks and energisation support",
      "As-built documentation and handover",
    ],
  },
  {
    slug: "ehv-hv-mv-lv-cable-works",
    title: "EHV, HV, MV and LV Cable Works",
    shortTitle: "Cable Works",
    icon: "Cable",
    image: "/images/services/cable-works.jpg",
    group: "power",
    summary: "Complete underground cable works for extra-high, high, medium and low voltage systems, including XLPE cable installation.",
    description:
      "Our cable works capability spans the full voltage range used in UAE networks. We install XLPE underground cable systems in open trenches, ducts, troughs and cable tunnels, together with the associated civil and earthing works, and manage the interfaces with substations and other contractors.",
    capabilities: [
      "EHV (132kV–400kV), HV (33kV–66kV), MV (11kV–22kV) and LV cable systems",
      "Single-core and multi-core XLPE cables",
      "Cable trench, duct bank and trough installation",
      "Cable tunnel and bridge crossing works",
      "Cross-bonding, link boxes and sheath voltage limiters",
    ],
    activities: [
      "Trenching, bedding and backfilling to specification",
      "Cable pulling using winches, rollers and tension monitoring",
      "Cable protection, warning tapes and route markers",
      "Fibre optic cable installation alongside power circuits",
      "Sheath testing and route documentation",
    ],
  },
  {
    slug: "electrical-substation-works",
    title: "Electrical Substation Works",
    shortTitle: "Substation Works",
    icon: "Building2",
    image: "/images/services/substation.jpg",
    group: "power",
    summary: "Electromechanical installation works for primary and distribution substations, from equipment erection to energisation.",
    description:
      "We undertake the electrical installation scope of new substations and extensions, including equipment erection, cabling, earthing, auxiliary systems and support to testing and commissioning. Work is coordinated with civil contractors, equipment suppliers and the client's operations team.",
    capabilities: [
      "Primary (132kV/33kV/11kV) and distribution substations",
      "Indoor and outdoor switchyard installations",
      "Control, protection and relay panel installation",
      "LVAC / DC auxiliary systems and battery chargers",
      "Earthing grids, lightning protection and cable management",
    ],
    activities: [
      "Equipment receipt, storage and erection",
      "Control and power cable installation and termination",
      "Panel wiring and loop checking",
      "Interface coordination with SCADA and telecom contractors",
      "Pre-commissioning and energisation support",
    ],
  },
  {
    slug: "power-transformer-installation-maintenance",
    title: "Power Transformer Installation and Maintenance",
    shortTitle: "Power Transformers",
    icon: "Box",
    image: "/images/services/transformer.jpg",
    group: "power",
    summary: "Installation, erection, oil processing and maintenance of power and distribution transformers.",
    description:
      "From unloading and positioning to final energisation, we manage the installation of power transformers and reactors. Our scope includes accessory assembly, oil filling and filtration, and the maintenance activities that keep transformers reliable throughout their service life.",
    capabilities: [
      "Power transformers, auto-transformers and reactors",
      "Distribution and earthing transformers",
      "Bushing, conservator and radiator assembly",
      "Oil filtration, vacuum drying and dew-point monitoring",
      "Cooling system and OLTC maintenance",
    ],
    activities: [
      "Jacking, skidding and positioning on foundations",
      "Accessory erection and pipework",
      "Oil sampling, filling and treatment",
      "Protective device wiring and marshalling",
      "Periodic inspection and preventive maintenance",
    ],
  },
  {
    slug: "gis-switchgear-installation",
    title: "GIS and Switchgear Installation",
    shortTitle: "GIS & Switchgear",
    icon: "Server",
    image: "/images/services/gis.jpg",
    group: "power",
    summary: "Installation of gas-insulated switchgear, GIB and air-insulated switchgear under manufacturer supervision.",
    description:
      "Gas-insulated systems demand clean-room discipline and exact alignment. Our teams support manufacturers with the mechanical assembly, gas handling, bus-duct installation and secondary wiring of GIS, GIB and AIS switchgear in primary and distribution substations.",
    capabilities: [
      "GIS bays, extensions and GIB bus ducts",
      "MV and LV switchgear and motor control centres",
      "SF6 gas handling and leak testing",
      "Secondary wiring, interlocking and loop checks",
      "Busbar, earthing and cable termination works",
    ],
    activities: [
      "Foundation checks and base-frame alignment",
      "Module assembly in controlled environments",
      "Gas filling, moisture and leak testing",
      "Mechanical and electrical interlock checks",
      "Support to manufacturer commissioning engineers",
    ],
  },
  {
    slug: "cable-laying-jointing-termination",
    title: "Cable Laying, Jointing and Termination",
    shortTitle: "Jointing & Termination",
    icon: "GitMerge",
    image: "/images/services/jointing.jpg",
    group: "power",
    summary: "Qualified jointers for straight joints, transition joints and terminations on XLPE cable systems.",
    description:
      "Cable accessories are where network reliability is won or lost. Our jointers are trained on the accessory types used in the UAE and follow manufacturer instructions, controlled environments and quality checklists for every joint and termination.",
    capabilities: [
      "Straight, transition and trifurcating joints",
      "Indoor, outdoor and GIS terminations",
      "Cold-shrink, heat-shrink and pre-moulded accessories",
      "Fibre optic splicing and termination",
      "Jointing in tents, bays and cable tunnels",
    ],
    activities: [
      "Cable preparation and insulation screen cutting",
      "Accessory assembly in controlled conditions",
      "Earthing, bonding and sheath continuity checks",
      "Quality records and photographic documentation",
      "High-voltage testing support after jointing",
    ],
  },
  {
    slug: "testing-commissioning",
    title: "Testing and Commissioning",
    shortTitle: "Testing & Commissioning",
    icon: "Activity",
    image: "/images/services/testing.jpg",
    group: "power",
    summary: "Pre-commissioning, testing and commissioning support for cables, substations and electrical installations.",
    description:
      "We provide structured testing and commissioning support to confirm that installed systems meet design intent before energisation. Activities are planned through inspection and test plans and documented for client and authority review.",
    capabilities: [
      "Cable sheath, insulation resistance and VLF/AC testing support",
      "Primary and secondary injection of protection schemes",
      "Transformer ratio, winding resistance and insulation tests",
      "Switchgear functional and interlock testing",
      "Earthing resistance and continuity measurements",
    ],
    activities: [
      "Preparation of ITPs and test procedures",
      "Coordination with test equipment providers and utilities",
      "Witnessed testing and record sheets",
      "Punch-list closure and energisation readiness",
      "Final documentation and handover packs",
    ],
  },
  {
    slug: "electrical-engineering-epc",
    title: "Electrical Engineering and EPC Services",
    shortTitle: "Engineering & EPC",
    icon: "DraftingCompass",
    image: "/images/services/epc.jpg",
    group: "power",
    summary: "Engineering, procurement and construction delivery for electrical infrastructure packages.",
    description:
      "For clients who need a single point of responsibility, we offer engineering, procurement and construction services covering design coordination, material procurement, installation, testing and handover of electrical infrastructure.",
    capabilities: [
      "Design review and shop-drawing coordination",
      "Material take-off and procurement management",
      "Construction planning and resource scheduling",
      "Quality and HSE management on site",
      "Testing, commissioning and handover",
    ],
    activities: [
      "Scope definition and project execution plans",
      "Vendor coordination and factory acceptance tests",
      "Site mobilisation and construction supervision",
      "Progress reporting and change management",
      "Close-out documentation",
    ],
  },
  {
    slug: "mep",
    title: "Mechanical, Electrical and Plumbing (MEP)",
    shortTitle: "MEP Services",
    icon: "Wrench",
    image: "/images/services/mep.jpg",
    group: "mep",
    summary: "Integrated MEP installation for commercial, industrial and infrastructure buildings.",
    description:
      "Our MEP teams deliver coordinated mechanical, electrical and plumbing installations for buildings and infrastructure facilities, working from approved drawings and BIM-coordinated models to ensure clash-free, maintainable systems.",
    capabilities: [
      "HVAC, ventilation and ducting installations",
      "Electrical distribution, lighting and small power",
      "Fire alarm, ELV and containment systems",
      "Water supply, drainage and sanitary systems",
      "Pump rooms, plant rooms and equipment installation",
    ],
    activities: [
      "Shop drawings and builder's work coordination",
      "First-fix and second-fix installation",
      "Equipment setting, piping and ductwork",
      "Testing, balancing and commissioning",
      "O&M manuals and as-built drawings",
    ],
  },
  {
    slug: "industrial-electrical-works",
    title: "Industrial Electrical Works",
    shortTitle: "Industrial Electrical",
    icon: "Factory",
    image: "/images/services/industrial.jpg",
    group: "mep",
    summary: "Electrification of industrial plants, process facilities and heavy equipment.",
    description:
      "We support industrial clients with the electrical installations that keep plants running – motor control centres, power distribution, process instrumentation interfaces, lighting and earthing – under strict safety and permit-to-work regimes.",
    capabilities: [
      "MCCs, VFDs and motor installations",
      "Power distribution and cable tray systems",
      "Hazardous-area wiring and equipment",
      "Plant lighting and small power",
      "Earthing, bonding and lightning protection",
    ],
    activities: [
      "Shutdown and brownfield works planning",
      "Equipment installation and cabling",
      "Loop checks and instrumentation interface",
      "Pre-start safety reviews",
      "Preventive and corrective maintenance",
    ],
  },
  {
    slug: "water-wastewater-infrastructure",
    title: "Water and Wastewater Infrastructure",
    shortTitle: "Water & Wastewater",
    icon: "Droplets",
    image: "/images/services/water.jpg",
    group: "mep",
    summary: "Electrical and mechanical works for pumping stations, treatment plants and water networks.",
    description:
      "Water infrastructure relies on robust electromechanical systems. We install and maintain the pumps, panels, cabling, instrumentation and control systems that keep pumping stations and treatment plants operating reliably.",
    capabilities: [
      "Pumping station electrical and mechanical works",
      "Treatment plant MCC and panel installation",
      "Instrumentation and control cabling",
      "Standby power and changeover systems",
      "Odour control, ventilation and ancillary services",
    ],
    activities: [
      "Pump, valve and pipework installation",
      "Power and control cabling",
      "Panel installation and termination",
      "Testing and commissioning support",
      "Maintenance and emergency call-out",
    ],
  },
  {
    slug: "power-generation-desalination-support",
    title: "Power Generation and Desalination Support",
    shortTitle: "Generation & Desalination",
    icon: "Waves",
    image: "/images/services/generation.jpg",
    group: "mep",
    summary: "Electrical and mechanical support services for power generation plants and desalination facilities.",
    description:
      "We provide electromechanical installation and maintenance support to generation and desalination plants, including balance-of-plant electrical works, cabling, switchgear and transformer activities under plant operational constraints.",
    capabilities: [
      "Balance-of-plant electrical works",
      "Auxiliary transformer and switchgear works",
      "Cable installation and termination within plant areas",
      "Outage and shutdown support",
      "Maintenance manpower supply",
    ],
    activities: [
      "Work planning within permit systems",
      "Installation and replacement of electrical equipment",
      "Testing and recommissioning",
      "Inspection and maintenance campaigns",
      "Documentation and reporting",
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const powerServices = services.filter((s) => s.group === "power");
export const mepServices = services.filter((s) => s.group === "mep");
