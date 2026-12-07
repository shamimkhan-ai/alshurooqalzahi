import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { CapabilityList } from "@/components/sections/CapabilityList";
import { ImageTextSplit } from "@/components/sections/ImageTextSplit";
import { CTA } from "@/components/sections/CTA";
import { Gallery } from "@/components/ui/Gallery";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { Icon } from "@/components/ui/Icon";
import { capabilities, coreValues, sectors, whyChooseUs } from "@/data/company";
import { projectCategories } from "@/data/projects";
import { getBanners, getProjects, getServices, getSettings } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Home",
  description:
    "Al Shurooq Al Zahi Contracting LLC SPC – Abu Dhabi electrical contractors delivering power transmission & distribution, EHV/HV cable works, substations, GIS, transformers and MEP services across the UAE.",
  path: "/",
});

export default async function HomePage() {
  const [banners, services, projects, settings] = await Promise.all([getBanners(), getServices(), getProjects(), getSettings()]);
  const featured = services.slice(0, 6);

  return (
    <>
      <Hero banner={banners[0]} />

      {/* Introduction */}
      <section id="intro" className="section">
        <div className="container-x">
          <ImageTextSplit image="/images/hero/intro-engineers.jpg" alt="Engineers reviewing substation drawings">
            <span className="eyebrow mb-4">Who we are</span>
            <h2 className="h2">An Abu Dhabi engineering and contracting company built on technical depth.</h2>
            <p className="lead mt-5">{settings.intro}</p>
            <p className="mt-4 text-slate-600">
              Our teams combine qualified engineers, experienced supervisors and skilled technicians to deliver electrical infrastructure, substations, cable systems and MEP installations to the standards expected by UAE utilities, consultants and industrial clients.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/about" className="btn-primary">About the Company <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/downloads" className="btn-secondary">Download Profile</Link>
            </div>
          </ImageTextSplit>
        </div>
      </section>

      {/* Capabilities strip */}
      <section className="bg-brand-navy py-16 text-white">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <span className="eyebrow mb-4 text-white/80">Key capabilities</span>
            <h2 className="font-display text-3xl font-bold leading-tight">End-to-end electrical and electromechanical delivery.</h2>
            <p className="mt-4 text-white/70">From EHV grid connections to building services, one contractor accountable for safety, quality and programme.</p>
          </div>
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:col-span-8">
            {capabilities.map((c, i) => (
              <Reveal as="li" key={c} index={i} className="flex items-center gap-3 border-b border-white/10 py-3 text-sm">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded bg-brand-blue text-[11px] font-bold">{String(i + 1).padStart(2, "0")}</span>
                {c}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured services */}
      <section className="section bg-brand-grey">
        <div className="container-x">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow="Featured services" title="Specialist services for power, electrical and MEP infrastructure" text="Core disciplines delivered by our engineering teams across transmission, distribution, substations and buildings." />
            <Link href="/services" className="btn-secondary shrink-0">All 12 Services <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((s, i) => (
              <Reveal key={s.slug} index={i}><ServiceCard service={s} index={i} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="section">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="Why choose us" title="Engineering discipline you can rely on" text="Clients work with us for technical competence, reliable manpower and a safety culture that is lived on site every day." />
          <div className="mt-12"><FeatureGrid items={whyChooseUs} columns={3} /></div>
        </div>
      </section>

      {/* Core values */}
      <section className="relative isolate overflow-hidden bg-brand-navy py-20 text-white">
        <SmartImage src="/images/hero/values-bg.jpg" alt="" fill sizes="100vw" className="object-cover opacity-20" />
        <div className="container-x relative">
          <SectionHeading light align="center" eyebrow="Core values" title="Safety. Precision. Ethics." text="Three principles that guide how we plan, build and hand over every project." />
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {coreValues.map((v, i) => (
              <Reveal as="li" key={v.title} index={i} className="rounded-lg border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
                <Icon name={v.icon} className="h-9 w-9 text-brand-blue" />
                <h3 className="mt-5 font-display text-2xl font-bold">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/75">{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Gallery */}
      <section className="section">
        <div className="container-x">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow="Infrastructure & projects" title="The environments we work in" text="Transmission corridors, substations, cable tunnels, plant rooms and industrial facilities across the UAE." />
            <Link href="/projects" className="btn-secondary shrink-0">Full Gallery <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-12">
            <Gallery projects={projects.slice(0, 6)} categories={projectCategories} showFilter={false} />
          </div>
          <p className="mt-6 text-xs text-slate-500">Images marked “illustrative” represent the type of infrastructure we work on and are not presented as completed company projects.</p>
        </div>
      </section>

      {/* Sectors */}
      <section className="section bg-brand-grey">
        <div className="container-x">
          <SectionHeading eyebrow="Business sectors" title="Sectors we serve" />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {sectors.map((s, i) => (
              <Reveal as="li" key={s.title} index={i} className="group relative aspect-[3/4] overflow-hidden rounded-lg bg-brand-navy">
                <SmartImage src={s.image} alt={s.title} fill sizes="(max-width: 640px) 100vw, 20vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-image-overlay" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <h3 className="font-display text-lg font-semibold">{s.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/70">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          <div className="mt-10"><CapabilityList items={["Utility and government infrastructure", "Industrial and process facilities", "Commercial and mixed-use developments", "Water, wastewater and desalination plants"]} /></div>
        </div>
      </section>

      <CTA />
    </>
  );
}
