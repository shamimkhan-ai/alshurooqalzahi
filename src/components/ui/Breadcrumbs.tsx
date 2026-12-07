import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs text-white/70">
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((it, i) => (
          <li key={it.path} className="flex items-center gap-1">
            {i > 0 && <ChevronRight className="h-3 w-3" aria-hidden />}
            {i < items.length - 1 ? (
              <Link href={it.path} className="hover:text-white">{it.name}</Link>
            ) : (
              <span aria-current="page" className="text-white">{it.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
