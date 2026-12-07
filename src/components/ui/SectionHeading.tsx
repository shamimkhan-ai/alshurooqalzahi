import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  light = false,
  className,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <span className={cn("eyebrow mb-4", light && "text-white/80")}>{eyebrow}</span>}
      <h2 className={cn("h2", light && "text-white")}>{title}</h2>
      {text && <p className={cn("lead mt-4", light && "text-white/75")}>{text}</p>}
    </div>
  );
}
