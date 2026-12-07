/**
 * Company identity – single source of truth for branding & contact details.
 * Values marked "configurable" are read from environment variables so that
 * unverified/masked details from the letterhead are never hard-coded.
 */

const env = (key: string, fallback = "") => process.env[key] ?? fallback;

export const company = {
  name: env("NEXT_PUBLIC_COMPANY_NAME", "AL SHUROOQ AL ZAHI CONTRACTING LLC SPC"),
  shortName: "Al Shurooq Al Zahi",
  tagline: "Powering Infrastructure. Building the Future.",
  subtitle: "Integrated Engineering, Electrical, MEP and Construction Solutions in the UAE.",
  legalForm: "LLC SPC",
  city: "Abu Dhabi",
  country: "United Arab Emirates",
  address: env("NEXT_PUBLIC_ADDRESS", "Abu Dhabi, United Arab Emirates"),
  poBox: env("NEXT_PUBLIC_PO_BOX"),
  email: env("NEXT_PUBLIC_EMAIL", "info@alshurooqalzahi.com"),
  website: env("NEXT_PUBLIC_WEBSITE", "www.alshurooqalzahi.com"),
  siteUrl: env("NEXT_PUBLIC_SITE_URL", "https://www.alshurooqalzahi.com"),
  // Configurable placeholders – masked on the supplied letterhead.
  phone: env("NEXT_PUBLIC_PHONE"),
  mobile: env("NEXT_PUBLIC_MOBILE"),
  whatsapp: env("NEXT_PUBLIC_WHATSAPP"),
  crNumber: env("NEXT_PUBLIC_CR_NUMBER"),
  vatNumber: env("NEXT_PUBLIC_VAT_NUMBER"),
  map: {
    embedUrl: env("NEXT_PUBLIC_MAP_EMBED_URL"),
    lat: Number(env("NEXT_PUBLIC_MAP_LAT", "24.4539")),
    lng: Number(env("NEXT_PUBLIC_MAP_LNG", "54.3773")),
  },
  logo: {
    // Drop the original logo extracted from the letterhead here. Do not redesign it.
    primary: "/brand/logo.png",
    mark: "/brand/logo-mark.png",
  },
  colors: {
    blue: "#1457A6",
    navy: "#10243A",
    white: "#FFFFFF",
    grey: "#F4F6F9",
    black: "#171717",
  },
};

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "All Services", href: "/services" },
      { label: "Power & Electrical Infrastructure", href: "/power-infrastructure" },
      { label: "MEP & Construction", href: "/mep-construction" },
    ],
  },
  { label: "Projects", href: "/projects" },
  { label: "Quality & HSE", href: "/quality-hse" },
  { label: "Downloads", href: "/downloads" },
  { label: "Contact", href: "/contact" },
];

export const coreValues = [
  {
    title: "Safety",
    icon: "ShieldCheck",
    text: "Every activity is planned, risk-assessed and supervised so that our people, our clients' assets and the public are protected at all times.",
  },
  {
    title: "Precision",
    icon: "Crosshair",
    text: "Electrical infrastructure demands exact engineering. We work to specification, test rigorously and document every stage of delivery.",
  },
  {
    title: "Ethics",
    icon: "Scale",
    text: "We deal transparently with clients, consultants, suppliers and authorities, honouring commitments on scope, quality and schedule.",
  },
];

export const whyChooseUs = [
  { title: "Specialist electrical focus", text: "Deep technical capability across EHV, HV, MV and LV systems, substations, transformers and GIS.", icon: "Zap" },
  { title: "Qualified manpower", text: "Engineers, supervisors, jointers, technicians and HSE personnel with industry-relevant training and experience.", icon: "Users" },
  { title: "Quality-driven delivery", text: "Method statements, inspection and test plans, and structured handover documentation on every assignment.", icon: "ClipboardCheck" },
  { title: "UAE market focus", text: "Headquartered in Abu Dhabi and aligned with the standards and expectations of the UAE utility and industrial sectors.", icon: "MapPin" },
  { title: "Integrated capability", text: "Electrical, mechanical, plumbing and civil interfaces coordinated under one responsible contractor.", icon: "Layers" },
  { title: "Safety first culture", text: "Permit-to-work, lock-out/tag-out, toolbox talks and site inspections are part of our daily routine.", icon: "HardHat" },
];

export const sectors = [
  { title: "Power Utilities", text: "Transmission and distribution networks, substations and grid infrastructure.", image: "/images/sectors/power-utilities.jpg" },
  { title: "Oil, Gas & Industrial", text: "Electrification and MEP works for process plants and industrial facilities.", image: "/images/sectors/industrial.jpg" },
  { title: "Water & Wastewater", text: "Electrical and mechanical works for pumping stations and treatment plants.", image: "/images/sectors/water.jpg" },
  { title: "Power Generation & Desalination", text: "Support services for generation plants and desalination facilities.", image: "/images/sectors/generation.jpg" },
  { title: "Commercial & Infrastructure", text: "MEP installations for buildings, infrastructure and development projects.", image: "/images/sectors/commercial.jpg" },
];

export const capabilities = [
  "EHV / HV / MV / LV cable works",
  "Substation electromechanical installation",
  "Power transformer installation & maintenance",
  "GIS, GIB and switchgear installation",
  "Cable laying, jointing & termination",
  "Testing & commissioning",
  "Electrical EPC services",
  "MEP installations",
  "Industrial electrification",
  "Water & wastewater infrastructure",
];

export const hseCommitments = [
  { title: "Health & Safety", icon: "HeartPulse", text: "Site-specific HSE plans, risk assessments and permit-to-work systems govern every activity we undertake." },
  { title: "Engineering Quality", icon: "BadgeCheck", text: "Work is executed to approved drawings, method statements and inspection and test plans with full traceability." },
  { title: "Operational Excellence", icon: "Gauge", text: "Planned resources, competent supervision and daily progress reporting keep projects predictable." },
  { title: "Risk Management", icon: "AlertTriangle", text: "Hazards are identified early and controlled through the hierarchy of controls – elimination before PPE." },
  { title: "Safety Procedures", icon: "ListChecks", text: "Lock-out/tag-out, confined-space, working-at-height and electrical-isolation procedures are enforced on site." },
  { title: "Environmental Responsibility", icon: "Leaf", text: "Waste segregation, spill prevention and responsible use of resources are built into our site set-up." },
  { title: "Professional Workforce", icon: "Users", text: "Inductions, toolbox talks and competency checks ensure our people are trained for the tasks they perform." },
];
