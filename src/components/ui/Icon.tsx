import { icons, type LucideProps } from "lucide-react";

type IconName = keyof typeof icons;

/** Renders a lucide icon by its name string (used by data-driven content). */
export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Cmp = icons[name as IconName] ?? icons.Zap;
  return <Cmp aria-hidden="true" {...props} />;
}
