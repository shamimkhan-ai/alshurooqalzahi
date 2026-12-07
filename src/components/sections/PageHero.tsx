import { SmartImage } from "@/components/ui/SmartImage";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export function PageHero({ title, text, image, crumbs }: { title: string; text?: string; image: string; crumbs: { name: string; path: string }[] }) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-navy text-white">
      <SmartImage src={image} alt="" fill priority sizes="100vw" className="object-cover opacity-70" />
      <div className="absolute inset-0 bg-hero-overlay" />
      <div className="container-x relative py-20 md:py-28">
        <Breadcrumbs items={crumbs} />
        <h1 className="h1 mt-5 max-w-3xl animate-fade-up">{title}</h1>
        {text && <p className="mt-5 max-w-2xl text-lg text-white/80 animate-fade-up [animation-delay:120ms]">{text}</p>}
      </div>
    </section>
  );
}
