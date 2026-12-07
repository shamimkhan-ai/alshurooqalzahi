import { PageHero } from "@/components/sections/PageHero";
import { CTA } from "@/components/sections/CTA";
import { Gallery } from "@/components/ui/Gallery";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/ui/JsonLd";
import { projectCategories } from "@/data/projects";
import { getProjects } from "@/lib/content";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Projects and Gallery",
  description: "Project gallery covering power transmission, electrical substations, cable installation, power transformers, GIS & switchgear, MEP, industrial infrastructure and water & desalination works.",
  path: "/projects",
});

const crumbs = [{ name: "Home", path: "/" }, { name: "Projects & Gallery", path: "/projects" }];

export default async function ProjectsPage() {
  const projects = await getProjects();
  const hasIllustrative = projects.some((p) => p.illustrative);
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <PageHero title="Projects and Gallery" text="Transmission, substations, cable systems, transformers, switchgear, MEP and water infrastructure." image="/images/hero/projects-hero.jpg" crumbs={crumbs} />
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Gallery" title="Infrastructure we build and maintain" text="Filter by category to explore the environments and equipment our teams work with." />
          {hasIllustrative && (
            <p className="mt-6 rounded-md border border-brand-blue/20 bg-brand-blue-light px-4 py-3 text-sm text-brand-navy">
              Items marked <strong>“illustrative industry imagery”</strong> represent the type of infrastructure we work on. They are not presented as completed Al Shurooq Al Zahi projects. Verified project photographs can be added through the administration dashboard.
            </p>
          )}
          <div className="mt-10"><Gallery projects={projects} categories={projectCategories} /></div>
        </div>
      </section>
      <CTA />
    </>
  );
}
