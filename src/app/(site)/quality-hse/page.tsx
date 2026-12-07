import { PageHero } from "@/components/sections/PageHero";
import { CTA } from "@/components/sections/CTA";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { CapabilityList } from "@/components/sections/CapabilityList";
import { ImageTextSplit } from "@/components/sections/ImageTextSplit";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/ui/JsonLd";
import { hseCommitments } from "@/data/company";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Quality, Safety and HSE",
  description: "Our commitment to health and safety, engineering quality, operational excellence, risk management, safety procedures, environmental responsibility and a professional workforce.",
  path: "/quality-hse",
});

const crumbs = [{ name: "Home", path: "/" }, { name: "Quality, Safety & HSE", path: "/quality-hse" }];

const procedures = [
  "Site-specific HSE plans and risk assessments",
  "Permit-to-work and electrical isolation procedures",
  "Lock-out / tag-out (LOTO) controls",
  "Working at height and lifting operations plans",
  "Confined-space entry procedures",
  "Daily toolbox talks and site inductions",
  "PPE standards and inspection",
  "Incident reporting, investigation and lessons learned",
];

const quality = [
  "Approved method statements for each activity",
  "Inspection and test plans (ITPs) with hold and witness points",
  "Material inspection and traceability",
  "Calibrated test equipment",
  "Non-conformance control and corrective action",
  "As-built documentation and handover packs",
];

const steps = [
  { n: "01", title: "Plan", text: "Scope, hazards and quality requirements are defined before mobilisation." },
  { n: "02", title: "Control", text: "Permits, supervision and inspections govern execution on site." },
  { n: "03", title: "Verify", text: "Testing, witnessed inspections and records confirm conformance." },
  { n: "04", title: "Improve", text: "Lessons learned feed back into procedures and training." },
];

export default function QualityHsePage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <PageHero title="Quality, Safety and HSE" text="Safety is our first core value. Quality is how we protect our clients' assets and our reputation." image="/images/hero/hse-hero.jpg" crumbs={crumbs} />

      <section className="section">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="Our commitments" title="Seven commitments on every site" />
          <div className="mt-12"><FeatureGrid items={hseCommitments} columns={4} /></div>
        </div>
      </section>

      <section className="section bg-brand-navy text-white">
        <div className="container-x">
          <SectionHeading light eyebrow="Operational excellence" title="A simple management cycle, applied consistently" />
          <ol className="mt-12 grid gap-6 md:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.n} index={i} className="rounded-lg border border-white/10 bg-white/5 p-7">
                <span className="font-display text-4xl font-bold text-brand-blue">{s.n}</span>
                <h3 className="mt-3 font-display text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-white/70">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <ImageTextSplit image="/images/hero/hse-site.jpg" alt="Site safety briefing at an electrical installation">
            <span className="eyebrow mb-4">Safety procedures</span>
            <h2 className="h2">Controls that are enforced, not just documented.</h2>
            <p className="lead mt-4">Electrical and construction work carries real hazards. Our procedures follow the hierarchy of controls and are verified through site inspections.</p>
            <div className="mt-6"><CapabilityList items={procedures} /></div>
          </ImageTextSplit>
        </div>
      </section>

      <section className="section bg-brand-grey">
        <div className="container-x">
          <ImageTextSplit image="/images/hero/quality-testing.jpg" alt="Electrical testing and inspection" reverse>
            <span className="eyebrow mb-4">Engineering quality</span>
            <h2 className="h2">Traceable quality from material receipt to handover.</h2>
            <p className="lead mt-4">Our quality system is built around documented methods, planned inspections and complete records.</p>
            <div className="mt-6"><CapabilityList items={quality} /></div>
            <p className="mt-6 text-xs text-slate-500">Certifications and regulatory approvals are published only when verified. Please contact us for current documentation.</p>
          </ImageTextSplit>
        </div>
      </section>

      <CTA title="Request our HSE and quality documentation." text="We are happy to share our policies, procedures and project-specific plans with prospective clients." />
    </>
  );
}
