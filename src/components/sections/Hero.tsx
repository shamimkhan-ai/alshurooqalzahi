"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import type { Banner } from "@/lib/content";

export function Hero({ banner }: { banner: Banner }) {
  return (
    <section className="relative isolate flex min-h-[88vh] items-center overflow-hidden bg-brand-navy text-white">
      <motion.div initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 1.6, ease: "easeOut" }} className="absolute inset-0 -z-10">
        <SmartImage src={banner.image} alt="UAE electrical infrastructure" fill priority sizes="100vw" className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-hero-overlay" />

      <div className="container-x py-24 md:py-32">
        <motion.span initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="eyebrow text-white/85">
          Abu Dhabi · United Arab Emirates
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="h1 mt-6 max-w-4xl"
        >
          {banner.heading}
        </motion.h1>
        {banner.subtitle && (
          <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.25 }} className="mt-6 max-w-2xl text-lg text-white/80 md:text-xl">
            {banner.subtitle}
          </motion.p>
        )}
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.4 }} className="mt-10 flex flex-wrap gap-4">
          <Link href={banner.ctaHref ?? "/services"} className="btn-primary !px-7 !py-3.5">
            {banner.ctaLabel ?? "Explore Our Services"} <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/contact" className="btn-outline-light !px-7 !py-3.5">Contact Us</Link>
        </motion.div>
      </div>

      <motion.a
        href="#intro"
        aria-label="Scroll to content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{ opacity: { delay: 1 }, y: { repeat: Infinity, duration: 2 } }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-white"
      >
        <ChevronDown className="h-7 w-7" />
      </motion.a>

      {/* Decorative blue edge */}
      <div className="absolute bottom-0 left-0 h-1.5 w-1/3 bg-brand-blue" aria-hidden />
    </section>
  );
}
