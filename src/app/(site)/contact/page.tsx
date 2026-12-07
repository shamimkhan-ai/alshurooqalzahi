import { Mail, MapPin, Phone, Smartphone, Globe, MessageCircle, Clock } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/sections/ContactForm";
import { MapEmbed } from "@/components/sections/MapEmbed";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/ui/JsonLd";
import { getServices, getSettings } from "@/lib/content";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { telHref, whatsappHref } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Contact Us",
  description: "Contact Al Shurooq Al Zahi Contracting LLC SPC in Abu Dhabi, UAE for electrical infrastructure, substation, cable and MEP enquiries.",
  path: "/contact",
});

const crumbs = [{ name: "Home", path: "/" }, { name: "Contact Us", path: "/contact" }];

export default async function ContactPage() {
  const [settings, services] = await Promise.all([getSettings(), getServices()]);
  const wa = whatsappHref(settings.whatsapp, "Hello, I would like to enquire about your services.");

  const rows = [
    { icon: MapPin, label: "Location", value: `${settings.address}${settings.poBox ? `, P.O. Box ${settings.poBox}` : ""}` },
    settings.phone ? { icon: Phone, label: "Telephone", value: settings.phone, href: telHref(settings.phone) } : null,
    settings.mobile ? { icon: Smartphone, label: "Mobile", value: settings.mobile, href: telHref(settings.mobile) } : null,
    { icon: Mail, label: "Email", value: settings.email, href: `mailto:${settings.email}` },
    { icon: Globe, label: "Website", value: settings.website, href: `https://${settings.website}` },
    { icon: Clock, label: "Working hours", value: "Monday – Saturday, 8:00 – 18:00 (GST)" },
  ].filter(Boolean) as { icon: typeof MapPin; label: string; value: string; href?: string }[];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <PageHero title="Contact Us" text="Tell us about your project. Our engineering team responds to every enquiry." image="/images/hero/contact-hero.jpg" crumbs={crumbs} />

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Get in touch" title={settings.companyName} />
            <ul className="mt-8 space-y-5">
              {rows.map((r) => (
                <li key={r.label} className="flex items-start gap-4">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-brand-blue-light text-brand-blue"><r.icon className="h-5 w-5" /></div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{r.label}</p>
                    {r.href ? <a href={r.href} className="font-medium text-brand-navy hover:text-brand-blue">{r.value}</a> : <p className="font-medium text-brand-navy">{r.value}</p>}
                  </div>
                </li>
              ))}
            </ul>
            {!settings.phone && !settings.mobile && (
              <p className="mt-6 rounded-md bg-brand-grey p-4 text-xs text-slate-500">Telephone numbers will be published once verified. Please use email or the enquiry form in the meantime.</p>
            )}
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn mt-8 bg-[#25D366] text-white hover:brightness-95">
                <MessageCircle className="h-4 w-4" /> Enquire on WhatsApp
              </a>
            )}
            {(settings.crNumber || settings.vatNumber) && (
              <p className="mt-8 text-xs text-slate-500">
                {settings.crNumber && <>CR No. {settings.crNumber} · </>}
                {settings.vatNumber && <>TRN {settings.vatNumber}</>}
              </p>
            )}
          </div>

          <div className="rounded-lg bg-white p-6 shadow-card ring-1 ring-slate-100 md:p-10 lg:col-span-7">
            <h2 className="h3">Send an enquiry</h2>
            <p className="mt-1 mb-8 text-sm text-slate-500">Fields marked * are required.</p>
            <ContactForm services={services.map((s) => ({ slug: s.slug, title: s.title }))} />
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-x">
          <MapEmbed embedUrl={settings.mapEmbedUrl} lat={settings.mapLat} lng={settings.mapLng} title={`${settings.companyName} location`} />
        </div>
      </section>
    </>
  );
}
