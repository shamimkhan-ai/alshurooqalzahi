import type { ReactNode } from "react";
import { SmartImage } from "@/components/ui/SmartImage";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function ImageTextSplit({ image, alt, reverse = false, children, className }: { image: string; alt: string; reverse?: boolean; children: ReactNode; className?: string }) {
  return (
    <div className={cn("grid items-center gap-10 lg:grid-cols-2 lg:gap-16", className)}>
      <Reveal className={cn("relative aspect-[4/3] overflow-hidden rounded-lg bg-brand-navy shadow-card", reverse && "lg:order-2")}>
        <SmartImage src={image} alt={alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
        <div className="absolute -bottom-3 -left-3 -z-10 h-full w-full rounded-lg bg-brand-blue-light" />
      </Reveal>
      <Reveal index={1} className={cn(reverse && "lg:order-1")}>{children}</Reveal>
    </div>
  );
}
