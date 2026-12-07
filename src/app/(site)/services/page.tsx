import { PageHero } from "@/components/sections/PageHero";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { CTA } from "@/components/sections/CTA";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/ui/JsonLd";
import { getServices } from "@/lib/content";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Services",
  description: "Electrical contracting services in the UAE: power transmission & distribution, EHV/HV/MV/LV cable works, substations, transformers, GIS & switchgear, testing & commissioning, EPC, MEP and industrial electrical works.",
  path: "/services",
});

const crumbs = [{ name: "Home", path: "/" }, { name: "Services", path: "/services" }];

export default async function ServicesPage() {
  const services = await getServices();
  const power = services.filter((s) => s.group === "power");
  const mep = services.filter((s) => s.group === "mep");
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <PageHero title="Our Services" text="Twelve specialist disciplines covering electrical infrastructure, power systems, MEP and industrial works." image="/images/hero/services-hero.jpg" crumbs={crumbs} />

      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Power & electrical infrastructure" title="Transmission, distribution and substation disciplines" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {power.map((s, i) => <Reveal key={s.slug} index={i}><ServiceCard service={s} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="section bg-brand-grey">
        <div className="container-x">
          <SectionHeading eyebrow="MEP, industrial & utilities" title="Building services, industrial and water infrastructure" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {mep.map((s, i) => <Reveal key={s.slug} index={i}><ServiceCard service={s} /></Reveal>)}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
