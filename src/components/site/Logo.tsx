import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/** Símbolo original: uma folha geométrica com um ponto de luz ("lume"). */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("size-9", className)} aria-hidden="true">
      <rect width="64" height="64" rx="14" className="fill-forest" />
      <path d="M18 46V32c0-9.9 8.1-18 18-18h10v14c0 9.9-8.1 18-18 18H18Z" className="fill-cream" />
      <path d="M18 46 40 24" className="stroke-forest" strokeWidth="3" strokeLinecap="round" />
      <circle cx="46" cy="46" r="5" className="fill-amber" />
    </svg>
  );
}

export function Logo({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="leading-none">
        <span
          className={cn(
            "block text-[0.62rem] font-bold uppercase tracking-[0.28em]",
            tone === "dark" ? "text-leaf" : "text-primary-foreground/70",
          )}
        >
          Empório
        </span>
        <span
          className={cn(
            "block text-[1.35rem] font-extrabold tracking-tight",
            tone === "dark" ? "text-forest" : "text-primary-foreground",
          )}
        >
          Lume
        </span>
      </span>
      <span className="sr-only">{siteConfig.brand.name}</span>
    </span>
  );
}
