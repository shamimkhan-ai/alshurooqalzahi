import { PageHero } from "@/components/sections/PageHero";
import { ImageTextSplit } from "@/components/sections/ImageTextSplit";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { CapabilityList } from "@/components/sections/CapabilityList";
import { CTA } from "@/components/sections/CTA";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/ui/JsonLd";
import { coreValues, capabilities, whyChooseUs } from "@/data/company";
import { getSettings } from "@/lib/content";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Us",
  description: "Learn about Al Shurooq Al Zahi Contracting LLC SPC – an Abu Dhabi engineering and contracting company focused on electrical infrastructure, substations, cable works and MEP services across the UAE.",
  path: "/about",
});

const crumbs = [{ name: "Home", path: "/" }, { name: "About Us", path: "/about" }];

const expertise = [
  { title: "Electrical engineering", text: "Design review, shop drawings, load schedules and protection coordination support.", icon: "CircuitBoard" },
  { title: "Site execution", text: "Supervised installation teams with method statements and daily progress controls.", icon: "HardHat" },
  { title: "Testing & commissioning", text: "Structured ITPs, witnessed testing and energisation readiness.", icon: "Activity" },
  { title: "Project management", text: "Planning, procurement coordination, reporting and client interface.", icon: "ClipboardList" },
];

const manpower = [
  "Electrical and mechanical engineers",
  "Site supervisors and foremen",
  "Qualified HV/MV cable jointers",
  "Electricians and technicians",
  "Mechanical fitters and plumbers",
  "HSE officers and quality inspectors",
  "Riggers, operators and support staff",
  "Document controllers and planners",
];

export default async function AboutPage() {
  const settings = await getSettings();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <PageHero title="About Al Shurooq Al Zahi" text="A professional engineering and contracting organisation headquartered in Abu Dhabi, serving the UAE's power, industrial and building sectors." image="/images/hero/about-hero.jpg" crumbs={crumbs} />

      <section className="section">
        <div className="container-x">
          <ImageTextSplit image="/images/hero/about-overview.jpg" alt="Substation installation works">
            <span className="eyebrow mb-4">Company overview</span>
            <h2 className="h2">Engineering-led contracting for critical infrastructure.</h2>
            <div className="prose-corp mt-5">
              <p>{settings.intro}</p>
              <p>
                We specialise in the electrical backbone of modern infrastructure – transmission and distribution networks, EHV/HV/MV cable systems, substations, power transformers and gas-insulated switchgear – and complement this with MEP, industrial electrification and water infrastructure services.
              </p>
              <p>
                Our organisation is structured around qualified engineering leadership, competent site teams and disciplined quality and HSE management, so that every assignment is delivered safely, precisely and ethically.
              </p>
            </div>
          </ImageTextSplit>
        </div>
      </section>

      <section className="section bg-brand-grey">
        <div className="container-x grid gap-8 lg:grid-cols-2">
          <Reveal className="rounded-lg bg-white p-10 shadow-card ring-1 ring-slate-100">
            <Icon name="Eye" className="h-9 w-9 text-brand-blue" />
            <h2 className="mt-5 font-display text-2xl font-bold text-brand-navy">Our vision</h2>
            <p className="mt-3 leading-relaxed text-slate-600">To be a trusted electrical and electromechanical contracting partner for utilities, developers and industrial clients across the United Arab Emirates, recognised for engineering quality and safe delivery.</p>
          </Reveal>
          <Reveal index={1} className="rounded-lg bg-brand-navy p-10 text-white">
            <Icon name="Target" className="h-9 w-9 text-brand-blue" />
            <h2 className="mt-5 font-display text-2xl font-bold">Our mission</h2>
            <p className="mt-3 leading-relaxed text-white/75">To deliver electrical infrastructure, power systems and MEP works to specification, on programme and without harm – through qualified people, proven methods and transparent relationships with our clients.</p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="Corporate values" title="Safety, precision and ethics in everything we do" />
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {coreValues.map((v, i) => (
              <Reveal as="li" key={v.title} index={i} className="card p-8">
                <div className="grid h-12 w-12 place-items-center rounded-md bg-brand-blue-light text-brand-blue"><Icon name={v.icon} className="h-6 w-6" /></div>
                <h3 className="mt-5 font-display text-xl font-bold text-brand-navy">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-brand-grey">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Engineering capabilities" title="What we deliver" />
            <div className="mt-8"><CapabilityList items={capabilities} /></div>
          </div>
          <div>
            <SectionHeading eyebrow="Technical expertise" title="How we deliver it" />
            <div className="mt-8"><FeatureGrid items={expertise} columns={2} /></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <ImageTextSplit image="/images/hero/about-manpower.jpg" alt="Site team at an electrical installation" reverse>
            <span className="eyebrow mb-4">Qualified manpower</span>
            <h2 className="h2">Competent people, properly supervised.</h2>
            <p className="lead mt-5">Our workforce is organised into engineering, execution and support functions with clear supervision ratios and competency requirements.</p>
            <div className="mt-6"><CapabilityList items={manpower} /></div>
          </ImageTextSplit>
        </div>
      </section>

      <section className="section bg-brand-navy text-white">
        <div className="container-x">
          <SectionHeading light eyebrow="Commitment to safety & quality · UAE market focus" title="Built for the standards of the UAE market" text="Headquartered in Abu Dhabi, we align our methods with the expectations of UAE utilities, consultants and industrial clients." />
          <div className="mt-12"><FeatureGrid items={whyChooseUs} columns={3} dark /></div>
        </div>
      </section>

      <CTA />
    </>
  );
}
