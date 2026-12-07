/**
 * Project gallery – static fallback content.
 * All entries default to `illustrative: true` (industry imagery), because no
 * verified Al Shurooq Al Zahi project records were supplied. Replace or extend
 * via the admin dashboard once verified project photographs are available.
 */

export const projectCategories = [
  "Power Transmission",
  "Electrical Substations",
  "Cable Installation",
  "Power Transformers",
  "GIS and Switchgear",
  "MEP Projects",
  "Industrial Infrastructure",
  "Water and Desalination",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  location?: string;
  description?: string;
  image: string;
  illustrative: boolean;
};

export const projects: Project[] = [
  { id: "p1", title: "High-voltage transmission corridor", category: "Power Transmission", location: "UAE", image: "/images/gallery/transmission-1.jpg", illustrative: true, description: "Overhead transmission towers carrying bulk power across desert terrain." },
  { id: "p2", title: "Transmission line and substation interface", category: "Power Transmission", image: "/images/gallery/transmission-2.jpg", illustrative: true },
  { id: "p3", title: "132kV primary substation switchyard", category: "Electrical Substations", image: "/images/gallery/substation-1.jpg", illustrative: true },
  { id: "p4", title: "Indoor distribution substation", category: "Electrical Substations", image: "/images/gallery/substation-2.jpg", illustrative: true },
  { id: "p5", title: "Underground XLPE cable pulling", category: "Cable Installation", image: "/images/gallery/cable-1.jpg", illustrative: true },
  { id: "p6", title: "EHV cable jointing bay", category: "Cable Installation", image: "/images/gallery/cable-2.jpg", illustrative: true },
  { id: "p7", title: "Power transformer erection", category: "Power Transformers", image: "/images/gallery/transformer-1.jpg", illustrative: true },
  { id: "p8", title: "Transformer oil processing", category: "Power Transformers", image: "/images/gallery/transformer-2.jpg", illustrative: true },
  { id: "p9", title: "Gas-insulated switchgear hall", category: "GIS and Switchgear", image: "/images/gallery/gis-1.jpg", illustrative: true },
  { id: "p10", title: "MV switchgear room", category: "GIS and Switchgear", image: "/images/gallery/gis-2.jpg", illustrative: true },
  { id: "p11", title: "Commercial building MEP plant room", category: "MEP Projects", image: "/images/gallery/mep-1.jpg", illustrative: true },
  { id: "p12", title: "HVAC ductwork and services coordination", category: "MEP Projects", image: "/images/gallery/mep-2.jpg", illustrative: true },
  { id: "p13", title: "Industrial plant electrification", category: "Industrial Infrastructure", image: "/images/gallery/industrial-1.jpg", illustrative: true },
  { id: "p14", title: "Process facility cable tray systems", category: "Industrial Infrastructure", image: "/images/gallery/industrial-2.jpg", illustrative: true },
  { id: "p15", title: "Water treatment plant", category: "Water and Desalination", image: "/images/gallery/water-1.jpg", illustrative: true },
  { id: "p16", title: "Desalination facility electrical works", category: "Water and Desalination", image: "/images/gallery/water-2.jpg", illustrative: true },
];
