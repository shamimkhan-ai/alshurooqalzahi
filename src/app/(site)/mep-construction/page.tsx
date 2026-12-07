import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CTA } from "@/components/sections/CTA";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { CapabilityList } from "@/components/sections/CapabilityList";
import { ImageTextSplit } from "@/components/sections/ImageTextSplit";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SmartImage } from "@/components/ui/SmartImage";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/ui/JsonLd";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "MEP and Construction",
  description: "MEP contractors in Abu Dhabi: mechanical engineering, electrical installations, plumbing systems, building infrastructure, industrial electrification, EPC and maintenance services.",
  path: "/mep-construction",
  keywords: ["MEP contractors Abu Dhabi", "MEP services UAE", "industrial electrification UAE"],
});

const crumbs = [{ name: "Home", path: "/" }, { name: "MEP & Construction", path: "/mep-construction" }];

const disciplines = [
  { title: "Mechanical engineering", icon: "Fan", text: "HVAC, ventilation, chilled water, pumps and plant-room equipment installed and commissioned to design intent." },
  { title: "Electrical installations", icon: "Plug", text: "Distribution boards, containment, lighting, small power, fire alarm and ELV systems for buildings and facilities." },
  { title: "Plumbing systems", icon: "Droplets", text: "Water supply, drainage, sanitary fixtures, hot water and pressurisation systems to local authority requirements." },
  { title: "Building infrastructure", icon: "Building", text: "Coordinated services for commercial, residential, institutional and mixed-use developments." },
  { title: "Industrial electrification", icon: "Factory", text: "MCCs, VFDs, motors, hazardous-area wiring and plant lighting for process and manufacturing facilities." },
  { title: "Engineering, procurement & construction", icon: "DraftingCompass", text: "Single-point responsibility for design coordination, procurement, construction and handover." },
  { title: "Maintenance and servicing", icon: "Wrench", text: "Planned preventive maintenance, breakdown response and asset condition reporting." },
];

const gallery = [
  { src: "/images/gallery/mep-1.jpg", alt: "Commercial building plant room" },
  { src: "/images/gallery/mep-2.jpg", alt: "HVAC ductwork installation" },
  { src: "/images/gallery/industrial-1.jpg", alt: "Industrial plant electrification" },
  { src: "/images/gallery/industrial-2.jpg", alt: "Cable tray systems in a process facility" },
];

export default function MepPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <PageHero title="MEP and Construction" text="Integrated mechanical, electrical and plumbing services for commercial, industrial and infrastructure projects." image="/images/hero/mep-hero.jpg" crumbs={crumbs} />

      <section className="section">
        <div className="container-x">
          <ImageTextSplit image="/images/services/mep.jpg" alt="MEP installation in a commercial building">
            <span className="eyebrow mb-4">MEP services</span>
            <h2 className="h2">Coordinated building services from first fix to commissioning.</h2>
            <p className="lead mt-5">Our MEP teams work from approved and coordinated drawings to deliver clash-free, maintainable installations – with the same safety and quality discipline we apply to high-voltage works.</p>
            <div className="mt-6"><CapabilityList items={["Shop drawings and builder's work coordination", "First-fix and second-fix installation", "Equipment setting, piping and ductwork", "Testing, balancing and commissioning", "O&M manuals and as-built documentation"]} columns={1} /></div>
            <Link href="/services/mep" className="btn-primary mt-8">MEP service details <ArrowRight className="h-4 w-4" /></Link>
          </ImageTextSplit>
        </div>
      </section>

      <section className="section bg-brand-grey">
        <div className="container-x">
          <SectionHeading eyebrow="Disciplines" title="What our MEP and construction teams deliver" />
          <div className="mt-12"><FeatureGrid items={disciplines} columns={3} /></div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Environments" title="Commercial and industrial installations" text="Illustrative imagery of the building and industrial environments our MEP teams work in." />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {gallery.map((g, i) => (
              <Reveal as="li" key={g.src} index={i} className="group relative aspect-[4/5] overflow-hidden rounded-lg bg-brand-navy">
                <SmartImage src={g.src} alt={g.alt} fill sizes="(max-width: 640px) 100vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-image-overlay" />
                <p className="absolute inset-x-0 bottom-0 p-4 text-sm font-medium text-white">{g.alt}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CTA title="Need an MEP partner for your next development or facility?" text="From plant rooms to industrial electrification, we deliver coordinated, maintainable installations." />
    </>
  );
}
