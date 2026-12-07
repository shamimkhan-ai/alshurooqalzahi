import type { Metadata } from "next";
import { company } from "@/data/company";

export const seoKeywords = [
  "contracting companies in Abu Dhabi",
  "electrical contracting UAE",
  "power transmission UAE",
  "substation contractors UAE",
  "EHV cable installation UAE",
  "HV cable installation UAE",
  "MEP contractors Abu Dhabi",
  "electrical infrastructure contractors",
  "industrial electrical services UAE",
  "GIS installation UAE",
  "power transformer installation UAE",
];

type PageMeta = {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
  noIndex?: boolean;
};

export function buildMetadata({ title, description, path, image, keywords, noIndex }: PageMeta): Metadata {
  const url = `${company.siteUrl}${path}`;
  const ogImage = image ?? "/images/og-default.jpg";
  const fullTitle = path === "/" ? `${company.name} | Electrical, Power & MEP Contractors, Abu Dhabi` : `${title} | ${company.shortName}`;
  return {
    title: fullTitle,
    description,
    keywords: [...(keywords ?? []), ...seoKeywords],
    alternates: { canonical: url },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      type: "website",
      url,
      siteName: company.name,
      title: fullTitle,
      description,
      locale: "en_AE",
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [ogImage] },
  };
}

/** JSON-LD structured data for the organisation. */
export function organisationJsonLd(settings: Record<string, string>) {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["Organization", "GeneralContractor"],
    name: company.name,
    url: company.siteUrl,
    logo: `${company.siteUrl}${company.logo.primary}`,
    email: settings.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: company.city,
      addressCountry: "AE",
      streetAddress: settings.address,
      ...(settings.poBox ? { postOfficeBoxNumber: settings.poBox } : {}),
    },
    areaServed: { "@type": "Country", name: "United Arab Emirates" },
    knowsAbout: seoKeywords,
  };
  if (settings.phone) data.telephone = settings.phone;
  if (settings.mapLat && settings.mapLng) {
    data.geo = { "@type": "GeoCoordinates", latitude: Number(settings.mapLat), longitude: Number(settings.mapLng) };
  }
  return data;
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${company.siteUrl}${it.path}` })),
  };
}

export function serviceJsonLd(s: { title: string; summary: string; slug: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: s.summary,
    provider: { "@type": "Organization", name: company.name, url: company.siteUrl },
    areaServed: "United Arab Emirates",
    url: `${company.siteUrl}/services/${s.slug}`,
  };
}
