import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CapabilityList } from "@/components/sections/CapabilityList";
import { ContactForm } from "@/components/sections/ContactForm";
import { SmartImage } from "@/components/ui/SmartImage";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/ui/JsonLd";
import { services as staticServices } from "@/data/services";
import { getServiceBySlug, getServices } from "@/lib/content";
import { buildMetadata, breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";

export const dynamicParams = true;
export function generateStaticParams() {
  return staticServices.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const s = await getServiceBySlug(params.slug);
  if (!s) return {};
  return buildMetadata({ title: s.title, description: s.summary, path: `/services/${s.slug}`, image: s.image, keywords: [`${s.title} UAE`, `${s.title} Abu Dhabi`] });
}

export default async function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const [service, all] = await Promise.all([getServiceBySlug(params.slug), getServices()]);
  if (!service) notFound();
  const related = all.filter((s) => s.slug !== service.slug && s.group === service.group).slice(0, 4);
  const crumbs = [{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: service.title, path: `/services/${service.slug}` }];

  return (
    <>
      <JsonLd data={[breadcrumbJsonLd(crumbs), serviceJsonLd(service)]} />
      <PageHero title={service.title} text={service.summary} image={service.image} crumbs={crumbs} />

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <article className="lg:col-span-8">
            <span className="eyebrow mb-4">Service overview</span>
            <h2 className="h2">Professional {service.shortTitle.toLowerCase()} delivered to specification.</h2>
            <div className="prose-corp mt-5"><p>{service.description}</p></div>

            <Reveal className="relative mt-10 aspect-[16/9] overflow-hidden rounded-lg bg-brand-navy">
              <SmartImage src={service.image} alt={`${service.title} – engineering imagery`} fill sizes="(max-width: 1024px) 100vw, 66vw" className="object-cover" />
              <p className="absolute bottom-3 right-3 rounded bg-black/50 px-2 py-1 text-[10px] uppercase tracking-wider text-white/80">Illustrative industry imagery</p>
            </Reveal>

            <div className="mt-12 grid gap-10 md:grid-cols-2">
              <Reveal>
                <h3 className="h3 flex items-center gap-2"><Icon name="Cpu" className="h-5 w-5 text-brand-blue" /> Technical capabilities</h3>
                <div className="mt-5"><CapabilityList items={service.capabilities} columns={1} /></div>
              </Reveal>
              <Reveal index={1}>
                <h3 className="h3 flex items-center gap-2"><Icon name="ListChecks" className="h-5 w-5 text-brand-blue" /> Key activities</h3>
                <div className="mt-5"><CapabilityList items={service.activities} columns={1} /></div>
              </Reveal>
            </div>
          </article>

          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-6">
              <div className="rounded-lg bg-brand-navy p-7 text-white">
                <Icon name={service.icon} className="h-9 w-9 text-brand-blue" />
                <h3 className="mt-4 font-display text-xl font-bold">Enquire about this service</h3>
                <p className="mt-2 text-sm text-white/70">Send us your scope and our engineers will respond with a technical and commercial proposal.</p>
                <a href="#enquiry" className="btn-primary mt-5 w-full">Request a Proposal <ArrowRight className="h-4 w-4" /></a>
              </div>
              <div className="rounded-lg bg-brand-grey p-7">
                <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-brand-navy">Related services</h3>
                <ul className="mt-4 divide-y divide-slate-200">
                  {related.map((r) => (
                    <li key={r.slug}>
                      <Link href={`/services/${r.slug}`} className="flex items-center justify-between py-3 text-sm text-brand-navy hover:text-brand-blue">
                        {r.title} <ArrowRight className="h-4 w-4" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section id="enquiry" className="section bg-brand-grey">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="eyebrow mb-4">Enquiry</span>
            <h2 className="h2">Discuss {service.shortTitle.toLowerCase()} with our team</h2>
            <p className="lead mt-4">Share your project location, scope and timeline. We respond to every enquiry.</p>
          </div>
          <div className="rounded-lg bg-white p-6 shadow-card ring-1 ring-slate-100 md:p-10 lg:col-span-8">
            <ContactForm services={all.map((s) => ({ slug: s.slug, title: s.title }))} defaultService={service.title} />
          </div>
        </div>
      </section>
    </>
  );
}
