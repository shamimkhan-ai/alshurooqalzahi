import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CTA } from "@/components/sections/CTA";
import { CapabilityList } from "@/components/sections/CapabilityList";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SmartImage } from "@/components/ui/SmartImage";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/ui/JsonLd";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Power and Electrical Infrastructure",
  description: "EHV, HV and MV cable systems, underground XLPE cables, cable laying and jointing, fibre optic installation, substations, GIS/GIB, transformers and testing & commissioning in the UAE.",
  path: "/power-infrastructure",
  keywords: ["EHV cable systems UAE", "XLPE cable installation", "GIS installation Abu Dhabi"],
});

const crumbs = [{ name: "Home", path: "/" }, { name: "Power & Electrical Infrastructure", path: "/power-infrastructure" }];

const blocks = [
  { title: "EHV, HV and MV cable systems", icon: "Cable", image: "/images/gallery/cable-1.jpg", href: "/services/ehv-hv-mv-lv-cable-works", text: "Installation of extra-high, high and medium voltage cable circuits connecting substations, generation plants and distribution networks.", items: ["132kV–400kV EHV circuits", "33kV–66kV HV circuits", "11kV–22kV MV circuits", "Cross-bonding and sheath systems"] },
  { title: "Underground XLPE cable systems", icon: "Layers", image: "/images/gallery/cable-2.jpg", href: "/services/ehv-hv-mv-lv-cable-works", text: "Direct-buried, ducted and trough-laid XLPE cable systems with the associated civil works, protection and route marking.", items: ["Open-trench and duct-bank installation", "Thermal backfill and bedding", "Cable protection and warning systems", "Route surveys and as-built records"] },
  { title: "Cable laying and pulling", icon: "MoveRight", image: "/images/services/cable-works.jpg", href: "/services/cable-laying-jointing-termination", text: "Controlled pulling operations using winches, rollers and tension monitoring to protect cable integrity over long routes and crossings.", items: ["Drum handling and positioning", "Tension and sidewall-pressure control", "Bridge, tunnel and HDD crossings", "Long-length single pulls"] },
  { title: "Cable jointing and termination", icon: "GitMerge", image: "/images/services/jointing.jpg", href: "/services/cable-laying-jointing-termination", text: "Qualified jointers installing straight joints, transition joints and indoor, outdoor and GIS terminations under controlled conditions.", items: ["Pre-moulded and cold-shrink accessories", "Jointing bays and tents", "Earthing and link box connections", "Quality records per joint"] },
  { title: "Fibre optic cable installation", icon: "Radio", image: "/images/gallery/transmission-2.jpg", href: "/services/ehv-hv-mv-lv-cable-works", text: "Fibre optic cables installed alongside power circuits for protection signalling, SCADA and telecommunications.", items: ["Duct and sub-duct installation", "Splicing and termination", "OTDR testing support", "Joint closures and patch panels"] },
  { title: "Power transmission and distribution", icon: "Zap", image: "/images/services/transmission.jpg", href: "/services/power-transmission-distribution", text: "Network works from grid connections through to MV/LV distribution for industrial, commercial and residential developments.", items: ["Distribution substations and RMUs", "Feeder pillars and LV panels", "Network extensions and diversions", "Utility coordination"] },
  { title: "Substation installation", icon: "Building2", image: "/images/services/substation.jpg", href: "/services/electrical-substation-works", text: "Electromechanical installation of primary and distribution substations, including control, protection and auxiliary systems.", items: ["Equipment erection", "Control and power cabling", "LVAC/DC systems", "Earthing and lightning protection"] },
  { title: "GIS and GIB systems", icon: "Server", image: "/images/services/gis.jpg", href: "/services/gis-switchgear-installation", text: "Assembly, gas handling and secondary wiring of gas-insulated switchgear and gas-insulated bus ducts.", items: ["GIS bay assembly and extensions", "GIB installation", "SF6 handling and leak testing", "Interlock and loop checks"] },
  { title: "Transformer installation", icon: "Box", image: "/images/services/transformer.jpg", href: "/services/power-transformer-installation-maintenance", text: "Positioning, accessory erection, oil processing and energisation support for power and distribution transformers.", items: ["Jacking and skidding", "Bushing and radiator assembly", "Oil filtration and vacuum drying", "OLTC and cooling maintenance"] },
  { title: "Electrical testing and commissioning", icon: "Activity", image: "/images/services/testing.jpg", href: "/services/testing-commissioning", text: "Structured pre-commissioning and commissioning support with witnessed testing and full documentation.", items: ["Cable and transformer tests", "Protection injection", "Functional and interlock tests", "Energisation readiness"] },
];

export default function PowerInfrastructurePage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <PageHero title="Power and Electrical Infrastructure" text="The complete electrical chain – cable systems, substations, GIS, transformers and commissioning – delivered by specialist teams." image="/images/hero/power-hero.jpg" crumbs={crumbs} />

      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Electrical infrastructure" title="Ten technical disciplines, one accountable contractor" text="Each discipline below is supported by qualified personnel, approved method statements and inspection and test plans." />
          <div className="mt-8"><CapabilityList items={blocks.map((b) => b.title)} /></div>
        </div>
      </section>

      {blocks.map((b, i) => (
        <section key={b.title} className={i % 2 === 0 ? "section bg-brand-grey" : "section"}>
          <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal className={`relative aspect-[4/3] overflow-hidden rounded-lg bg-brand-navy shadow-card ${i % 2 === 1 ? "lg:order-2" : ""}`}>
              <SmartImage src={b.image} alt={b.title} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              <p className="absolute bottom-3 right-3 rounded bg-black/50 px-2 py-1 text-[10px] uppercase tracking-wider text-white/80">Illustrative industry imagery</p>
            </Reveal>
            <Reveal index={1} className={i % 2 === 1 ? "lg:order-1" : ""}>
              <div className="grid h-12 w-12 place-items-center rounded-md bg-brand-blue-light text-brand-blue"><Icon name={b.icon} className="h-6 w-6" /></div>
              <h2 className="h2 mt-5">{b.title}</h2>
              <p className="lead mt-4">{b.text}</p>
              <div className="mt-6"><CapabilityList items={b.items} /></div>
              <Link href={b.href} className="btn-secondary mt-8">Service details <ArrowRight className="h-4 w-4" /></Link>
            </Reveal>
          </div>
        </section>
      ))}

      <CTA title="Planning an EHV, HV or MV project in the UAE?" text="Our cable, substation and commissioning teams are ready to support your programme." />
    </>
  );
}
