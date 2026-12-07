import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type Item = { title: string; text: string; icon: string };

export function FeatureGrid({ items, columns = 3, dark = false }: { items: Item[]; columns?: 2 | 3 | 4; dark?: boolean }) {
  return (
    <ul className={cn("grid gap-6", columns === 2 && "md:grid-cols-2", columns === 3 && "md:grid-cols-2 lg:grid-cols-3", columns === 4 && "md:grid-cols-2 lg:grid-cols-4")}>
      {items.map((it, i) => (
        <Reveal as="li" key={it.title} index={i} className={cn("rounded-lg p-7 ring-1", dark ? "bg-white/5 ring-white/10" : "bg-white ring-slate-100 shadow-card")}>
          <div className={cn("mb-5 grid h-12 w-12 place-items-center rounded-md", dark ? "bg-brand-blue text-white" : "bg-brand-blue-light text-brand-blue")}>
            <Icon name={it.icon} className="h-6 w-6" />
          </div>
          <h3 className={cn("font-display text-lg font-semibold", dark ? "text-white" : "text-brand-navy")}>{it.title}</h3>
          <p className={cn("mt-2 text-sm leading-relaxed", dark ? "text-white/70" : "text-slate-600")}>{it.text}</p>
        </Reveal>
      ))}
    </ul>
  );
}
