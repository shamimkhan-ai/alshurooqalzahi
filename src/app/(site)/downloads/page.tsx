import { Download, FileText, FileType2, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CTA } from "@/components/sections/CTA";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/ui/JsonLd";
import { getPublicDocuments } from "@/lib/content";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Downloads – Company Profile & Letterhead",
  description: "Download the Al Shurooq Al Zahi Contracting company profile and official letterhead.",
  path: "/downloads",
});

const crumbs = [{ name: "Home", path: "/" }, { name: "Downloads", path: "/downloads" }];

const labels: Record<string, string> = {
  COMPANY_PROFILE: "Company profile",
  LETTERHEAD: "Official stationery",
  BROCHURE: "Brochure",
  CERTIFICATE: "Certificate",
  OTHER: "Document",
};

export default async function DownloadsPage() {
  const docs = await getPublicDocuments();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <PageHero title="Downloads" text="Official company documents for clients, consultants and partners." image="/images/hero/downloads-hero.jpg" crumbs={crumbs} />
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Documents" title="Company profile and official letterhead" text="The company profile presents our capabilities and services. The letterhead is the official stationery used for all business correspondence, quotations and proposals." />
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {docs.map((d, i) => {
              const isPdf = d.mimeType === "application/pdf";
              return (
                <Reveal as="li" key={d.id} index={i} className="card flex items-start gap-5 p-7">
                  <div className="grid h-14 w-14 shrink-0 place-items-center rounded-md bg-brand-blue-light text-brand-blue">
                    {isPdf ? <FileText className="h-7 w-7" /> : <FileType2 className="h-7 w-7" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-brand-blue">{labels[d.type] ?? "Document"}</p>
                    <h3 className="h3 mt-1">{d.title}</h3>
                    <p className="mt-1 text-sm text-slate-500">{isPdf ? "PDF document" : "Word document (.docx)"}</p>
                    <a href={d.fileUrl} download className="btn-primary mt-5 !py-2.5" rel="noopener">
                      <Download className="h-4 w-4" /> Download
                    </a>
                  </div>
                </Reveal>
              );
            })}
          </ul>
          <div className="mt-10 flex items-start gap-3 rounded-md bg-brand-grey p-5 text-sm text-slate-600">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" />
            <p>Official letters, quotations, proposals and purchase orders are issued on the company letterhead by authorised personnel. Documents not bearing the official letterhead should be verified with us before acceptance.</p>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
