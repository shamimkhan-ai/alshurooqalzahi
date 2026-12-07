import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";

export function CTA({
  title = "Discuss your next electrical or MEP project with our engineering team.",
  text = "From EHV cable systems to complete MEP packages, we deliver with safety, precision and ethics.",
  image = "/images/hero/cta-substation.jpg",
}: { title?: string; text?: string; image?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-navy text-white">
      <SmartImage src={image} alt="" fill sizes="100vw" className="object-cover opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/90 to-brand-blue/60" />
      <div className="container-x relative flex flex-col items-start gap-8 py-20 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <span className="eyebrow mb-4 text-white/80">Client enquiry</span>
          <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl">{title}</h2>
          <p className="mt-4 text-white/75">{text}</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Link href="/contact" className="btn-primary">Contact Us <ArrowRight className="h-4 w-4" /></Link>
          <Link href="/downloads" className="btn-outline-light">Company Profile</Link>
        </div>
      </div>
    </section>
  );
}
