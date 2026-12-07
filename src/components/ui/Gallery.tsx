"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Info, MapPin, X } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { cn } from "@/lib/utils";
import type { Project } from "@/data/projects";

export function Gallery({ projects, categories, showFilter = true }: { projects: Project[]; categories: readonly string[]; showFilter?: boolean }) {
  const [filter, setFilter] = useState<string>("All");
  const [active, setActive] = useState<number | null>(null);

  const visible = useMemo(() => (filter === "All" ? projects : projects.filter((p) => p.category === filter)), [filter, projects]);

  const prev = useCallback(() => setActive((i) => (i === null ? null : (i - 1 + visible.length) % visible.length)), [visible.length]);
  const next = useCallback(() => setActive((i) => (i === null ? null : (i + 1) % visible.length)), [visible.length]);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, prev, next]);

  return (
    <div>
      {showFilter && (
        <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
          {["All", ...categories].map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={filter === c}
              onClick={() => setFilter(c)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                filter === c ? "bg-brand-blue text-white" : "bg-brand-grey text-brand-navy hover:bg-brand-blue-light"
              )}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      <motion.ul layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence>
          {visible.map((p, i) => (
            <motion.li
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
            >
              <button
                onClick={() => setActive(i)}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-lg bg-brand-navy text-left focus-visible:ring-4 focus-visible:ring-brand-blue/40"
                aria-label={`Open ${p.title}`}
              >
                <SmartImage src={p.image} alt={p.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-image-overlay" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <span className="mb-2 inline-block rounded bg-brand-blue px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">{p.category}</span>
                  <h3 className="font-display text-lg font-semibold text-white">{p.title}</h3>
                  {p.illustrative && <p className="mt-1 text-[11px] text-white/60">Illustrative industry imagery</p>}
                </div>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>
        {active !== null && visible[active] && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={visible[active].title}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-navy/95 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <button onClick={() => setActive(null)} aria-label="Close" className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20">
              <X className="h-6 w-6" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous" className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 md:left-8">
              <ChevronLeft className="h-7 w-7" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 md:right-8">
              <ChevronRight className="h-7 w-7" />
            </button>

            <motion.figure
              key={visible[active].id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-black">
                <SmartImage src={visible[active].image} alt={visible[active].title} fill sizes="100vw" className="object-contain" priority />
              </div>
              <figcaption className="mt-4 flex flex-wrap items-start justify-between gap-3 text-white">
                <div>
                  <p className="text-xs uppercase tracking-wider text-white/60">{visible[active].category}</p>
                  <h3 className="font-display text-xl font-semibold">{visible[active].title}</h3>
                  {visible[active].description && <p className="mt-1 max-w-2xl text-sm text-white/75">{visible[active].description}</p>}
                  {visible[active].location && (
                    <p className="mt-1 inline-flex items-center gap-1 text-sm text-white/60"><MapPin className="h-3.5 w-3.5" /> {visible[active].location}</p>
                  )}
                </div>
                {visible[active].illustrative && (
                  <p className="inline-flex items-center gap-1.5 rounded bg-white/10 px-3 py-1.5 text-xs text-white/80">
                    <Info className="h-3.5 w-3.5" /> Illustrative industry imagery – not a completed company project
                  </p>
                )}
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
