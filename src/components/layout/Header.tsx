"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import { navigation, company } from "@/data/company";
import { cn, telHref } from "@/lib/utils";

export function Header({ phone, email }: { phone?: string; email: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [logoOk, setLogoOk] = useState(true);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className={cn("sticky top-0 z-50 w-full transition-all duration-300", scrolled ? "bg-white/95 shadow-card backdrop-blur" : "bg-white")}>
      {/* Top utility bar */}
      <div className="hidden bg-brand-navy text-xs text-white/85 lg:block">
        <div className="container-x flex h-9 items-center justify-between">
          <p className="tracking-wide">{company.city}, {company.country} · Electrical, Power &amp; MEP Contractors</p>
          <div className="flex items-center gap-6">
            {phone && (
              <a href={telHref(phone)} className="inline-flex items-center gap-1.5 hover:text-white"><Phone className="h-3.5 w-3.5" /> {phone}</a>
            )}
            <a href={`mailto:${email}`} className="inline-flex items-center gap-1.5 hover:text-white"><Mail className="h-3.5 w-3.5" /> {email}</a>
          </div>
        </div>
      </div>

      <div className="container-x flex h-[76px] items-center justify-between">
        <Link href="/" className="flex items-center gap-3" aria-label={`${company.name} – home`}>
          {logoOk ? (
            <Image src={company.logo.primary} alt={company.name} width={1274} height={438} priority className="h-12 w-auto sm:h-14" onError={() => setLogoOk(false)} />
          ) : (
            <span className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded bg-brand-blue font-display text-lg font-bold text-white">SZ</span>
              <span className="leading-tight">
                <span className="block font-display text-base font-bold tracking-tight text-brand-navy">AL SHUROOQ AL ZAHI</span>
                <span className="block text-[11px] font-medium uppercase tracking-[0.2em] text-brand-blue">Contracting LLC SPC</span>
              </span>
            </span>
          )}
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) =>
            item.children ? (
              <div key={item.href} className="group relative">
                <Link
                  href={item.href}
                  className={cn("inline-flex items-center gap-1 rounded-md px-3.5 py-2 text-sm font-medium text-brand-navy transition-colors hover:text-brand-blue", isActive(item.href) && "text-brand-blue")}
                >
                  {item.label} <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
                </Link>
                <div className="invisible absolute left-0 top-full w-72 translate-y-2 rounded-lg bg-white p-2 opacity-0 shadow-card-hover ring-1 ring-slate-100 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  {item.children.map((c) => (
                    <Link key={c.href} href={c.href} className="block rounded-md px-3 py-2.5 text-sm text-brand-navy hover:bg-brand-grey hover:text-brand-blue">
                      {c.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={cn("relative rounded-md px-3.5 py-2 text-sm font-medium text-brand-navy transition-colors hover:text-brand-blue", isActive(item.href) && "text-brand-blue")}
              >
                {item.label}
                {isActive(item.href) && <span className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded bg-brand-blue" />}
              </Link>
            )
          )}
          <Link href="/contact" className="btn-primary ml-3 !py-2.5">Get a Quote</Link>
        </nav>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="rounded-md p-2 text-brand-navy lg:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-slate-100 bg-white lg:hidden"
          >
            <nav aria-label="Mobile" className="container-x flex flex-col py-3">
              {navigation.map((item) => (
                <div key={item.href}>
                  <Link href={item.href} className={cn("block py-3 text-base font-medium text-brand-navy", isActive(item.href) && "text-brand-blue")}>{item.label}</Link>
                  {item.children && (
                    <div className="mb-2 ml-4 border-l border-slate-200 pl-4">
                      {item.children.slice(1).map((c) => (
                        <Link key={c.href} href={c.href} className="block py-2 text-sm text-slate-600">{c.label}</Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link href="/contact" className="btn-primary mt-3">Get a Quote</Link>
              <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-4 text-sm text-slate-600">
                {phone && <a href={telHref(phone)} className="inline-flex items-center gap-2"><Phone className="h-4 w-4 text-brand-blue" /> {phone}</a>}
                <a href={`mailto:${email}`} className="inline-flex items-center gap-2"><Mail className="h-4 w-4 text-brand-blue" /> {email}</a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
