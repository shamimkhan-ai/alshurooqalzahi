/**
 * Content access layer.
 * Public pages read from PostgreSQL when it is configured and seeded,
 * and fall back to the static data in /src/data so the site renders
 * (and can be statically exported) without a database.
 */
import { cache } from "react";
import { services as staticServices, type Service } from "@/data/services";
import { projects as staticProjects, type Project, type ProjectCategory } from "@/data/projects";
import { company } from "@/data/company";

const dbEnabled = () => Boolean(process.env.DATABASE_URL);

async function db() {
  const { prisma } = await import("@/lib/prisma");
  return prisma;
}

export const getServices = cache(async (): Promise<Service[]> => {
  if (!dbEnabled()) return staticServices;
  try {
    const prisma = await db();
    const rows = await prisma.service.findMany({ where: { published: true }, orderBy: { order: "asc" } });
    if (!rows.length) return staticServices;
    return rows.map((r) => {
      const fallback = staticServices.find((s) => s.slug === r.slug);
      return {
        slug: r.slug,
        title: r.title,
        shortTitle: fallback?.shortTitle ?? r.title,
        icon: r.icon ?? fallback?.icon ?? "Zap",
        image: r.imageUrl ?? fallback?.image ?? "/images/services/placeholder.jpg",
        summary: r.summary,
        description: r.description,
        capabilities: r.capabilities,
        activities: r.activities,
        group: fallback?.group ?? "power",
      };
    });
  } catch (e) {
    console.warn("[content] services fallback:", (e as Error).message);
    return staticServices;
  }
});

export const getServiceBySlug = async (slug: string) => (await getServices()).find((s) => s.slug === slug);

export const getProjects = cache(async (): Promise<Project[]> => {
  if (!dbEnabled()) return staticProjects;
  try {
    const prisma = await db();
    const rows = await prisma.project.findMany({ where: { published: true }, orderBy: { order: "asc" } });
    if (!rows.length) return staticProjects;
    return rows.map((r) => ({
      id: r.id,
      title: r.title,
      category: r.category as ProjectCategory,
      location: r.location ?? undefined,
      description: r.description ?? undefined,
      image: r.imageUrl,
      illustrative: r.illustrative,
    }));
  } catch (e) {
    console.warn("[content] projects fallback:", (e as Error).message);
    return staticProjects;
  }
});

export type Banner = { heading: string; subtitle?: string; image: string; ctaLabel?: string; ctaHref?: string };

const defaultBanner: Banner = {
  heading: company.tagline,
  subtitle: company.subtitle,
  image: "/images/hero/hero-transmission.jpg",
  ctaLabel: "Explore Our Services",
  ctaHref: "/services",
};

export const getBanners = cache(async (): Promise<Banner[]> => {
  if (!dbEnabled()) return [defaultBanner];
  try {
    const prisma = await db();
    const rows = await prisma.banner.findMany({ where: { active: true }, orderBy: { order: "asc" } });
    if (!rows.length) return [defaultBanner];
    return rows.map((b) => ({ heading: b.heading, subtitle: b.subtitle ?? undefined, image: b.imageUrl, ctaLabel: b.ctaLabel ?? undefined, ctaHref: b.ctaHref ?? undefined }));
  } catch {
    return [defaultBanner];
  }
});

/** Site settings merged over env/static defaults. */
export const getSettings = cache(async () => {
  const base: Record<string, string> = {
    companyName: company.name,
    email: company.email,
    website: company.website,
    phone: company.phone,
    mobile: company.mobile,
    whatsapp: company.whatsapp,
    address: company.address,
    poBox: company.poBox,
    crNumber: company.crNumber,
    vatNumber: company.vatNumber,
    mapEmbedUrl: company.map.embedUrl,
    mapLat: String(company.map.lat),
    mapLng: String(company.map.lng),
    intro:
      "AL SHUROOQ AL ZAHI CONTRACTING LLC SPC is an Abu Dhabi-based engineering and contracting company delivering electrical infrastructure, power transmission and distribution, and MEP works across the United Arab Emirates.",
  };
  if (!dbEnabled()) return base;
  try {
    const prisma = await db();
    const rows = await prisma.siteSetting.findMany();
    for (const r of rows) if (r.value) base[r.key] = r.value;
  } catch {
    /* fallback */
  }
  return base;
});

export const getPublicDocuments = cache(async () => {
  const staticDocs = [
    { id: "profile", title: "Company Profile", type: "COMPANY_PROFILE", fileUrl: "/documents/Al-Shurooq-Al-Zahi-Company-Profile.pdf", mimeType: "application/pdf" },
    { id: "letterhead", title: "Official Letterhead", type: "LETTERHEAD", fileUrl: "/documents/Al-Shurooq-Al-Zahi-Letterhead.docx", mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" },
  ];
  if (!dbEnabled()) return staticDocs;
  try {
    const prisma = await db();
    const rows = await prisma.document.findMany({ where: { public: true }, orderBy: { createdAt: "desc" } });
    return rows.length ? rows.map((d) => ({ id: d.id, title: d.title, type: d.type, fileUrl: d.fileUrl, mimeType: d.mimeType })) : staticDocs;
  } catch {
    return staticDocs;
  }
});
