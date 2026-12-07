import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function CapabilityList({ items, columns = 2, className }: { items: string[]; columns?: 1 | 2; className?: string }) {
  return (
    <ul className={cn("grid gap-3", columns === 2 && "sm:grid-cols-2", className)}>
      {items.map((it) => (
        <li key={it} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700">
          <CheckCircle2 className="mt-0.5 h-[18px] w-[18px] shrink-0 text-brand-blue" aria-hidden />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}
