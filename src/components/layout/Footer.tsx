import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone, Smartphone, Globe } from "lucide-react";
import { company } from "@/data/company";
import { services } from "@/data/services";
import { telHref } from "@/lib/utils";

export function Footer({ settings }: { settings: Record<string, string> }) {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-brand-navy text-white/80">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Link href="/" className="inline-block rounded-md bg-white px-4 py-3" aria-label={company.name}>
            <Image src={company.logo.primary} alt={company.name} width={1274} height={438} className="h-12 w-auto" />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            {settings.companyName} is an Abu Dhabi-based engineering and contracting company specialising in electrical infrastructure, power transmission and distribution, substations and MEP works across the UAE.
          </p>
          <ul className="mt-6 space-y-2.5 text-sm">
            <li className="flex items-start gap-2.5"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" /> <span>{settings.address}{settings.poBox ? `, P.O. Box ${settings.poBox}` : ""}</span></li>
            {settings.phone && <li className="flex items-center gap-2.5"><Phone className="h-4 w-4 text-brand-blue" /> <a href={telHref(settings.phone)} className="hover:text-white">{settings.phone}</a></li>}
            {settings.mobile && <li className="flex items-center gap-2.5"><Smartphone className="h-4 w-4 text-brand-blue" /> <a href={telHref(settings.mobile)} className="hover:text-white">{settings.mobile}</a></li>}
            <li className="flex items-center gap-2.5"><Mail className="h-4 w-4 text-brand-blue" /> <a href={`mailto:${settings.email}`} className="hover:text-white">{settings.email}</a></li>
            <li className="flex items-center gap-2.5"><Globe className="h-4 w-4 text-brand-blue" /> <a href={`https://${settings.website}`} className="hover:text-white">{settings.website}</a></li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-white">Services</h3>
          <ul className="mt-5 space-y-2.5 text-sm">
            {services.slice(0, 8).map((s) => (
              <li key={s.slug}><Link href={`/services/${s.slug}`} className="hover:text-white">{s.shortTitle}</Link></li>
            ))}
            <li><Link href="/services" className="font-medium text-brand-blue hover:text-white">View all services →</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-white">Company</h3>
          <ul className="mt-5 space-y-2.5 text-sm">
            <li><Link href="/about" className="hover:text-white">About Us</Link></li>
            <li><Link href="/power-infrastructure" className="hover:text-white">Power Infrastructure</Link></li>
            <li><Link href="/mep-construction" className="hover:text-white">MEP &amp; Construction</Link></li>
            <li><Link href="/projects" className="hover:text-white">Projects</Link></li>
            <li><Link href="/quality-hse" className="hover:text-white">Quality &amp; HSE</Link></li>
            <li><Link href="/downloads" className="hover:text-white">Downloads</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-white">Start a conversation</h3>
          <p className="mt-5 text-sm leading-relaxed">Share your project requirements and our engineering team will respond with a tailored proposal.</p>
          <Link href="/contact" className="btn-primary mt-5">Request a Proposal</Link>
          {(settings.crNumber || settings.vatNumber) && (
            <p className="mt-6 text-xs text-white/50">
              {settings.crNumber && <>CR No. {settings.crNumber}<br /></>}
              {settings.vatNumber && <>TRN {settings.vatNumber}</>}
            </p>
          )}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/50 sm:flex-row">
          <p>© {year} {settings.companyName}. All rights reserved.</p>
          <p>{company.city}, {company.country}</p>
        </div>
      </div>
    </footer>
  );
}
