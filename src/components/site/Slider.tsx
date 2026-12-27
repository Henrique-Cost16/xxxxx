import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Carrossel horizontal contido na própria seção (não gera rolagem da página).
 * Navegação por setas, indicadores e teclado; não avança sozinho.
 */
export function Slider({
  label,
  slides,
  slideClassName = "basis-1/2 md:basis-1/3 xl:basis-1/5",
}: {
  label: string;
  slides: { key: string; node: ReactNode }[];
  slideClassName?: string;
}) {
  const [ref, api] = useEmblaCarousel({ align: "start", slidesToScroll: "auto", containScroll: "trimSnaps" });
  const [snaps, setSnaps] = useState<number[]>([]);
  const [selected, setSelected] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const sync = useCallback(() => {
    if (!api) return;
    setSnaps(api.scrollSnapList());
    setSelected(api.selectedScrollSnap());
    setCanPrev(api.canScrollPrev());
    setCanNext(api.canScrollNext());
  }, [api]);

  useEffect(() => {
    if (!api) return;
    sync();
    api.on("select", sync);
    api.on("reInit", sync);
    return () => {
      api.off("select", sync);
      api.off("reInit", sync);
    };
  }, [api, sync]);

  const arrow =
    "inline-flex size-10 cursor-pointer items-center justify-center rounded-full border bg-background text-forest shadow-soft transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <section
      aria-roledescription="carrossel"
      aria-label={label}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") api?.scrollPrev();
        if (e.key === "ArrowRight") api?.scrollNext();
      }}
    >
      <div ref={ref} className="overflow-hidden px-1 py-2 -mx-1">
        <ul className="-ml-3 flex touch-pan-y sm:-ml-4">
          {slides.map((s, i) => (
            <li
              key={s.key}
              className={cn("min-w-0 shrink-0 grow-0 pl-3 sm:pl-4", slideClassName)}
              aria-roledescription="slide"
              aria-label={`${i + 1} de ${slides.length}`}
            >
              {s.node}
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {snaps.map((_, i) => (
            <span
              key={i}
              className={cn("h-1.5 rounded-full transition-all", i === selected ? "w-6 bg-forest" : "w-1.5 bg-input")}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" className={arrow} onClick={() => api?.scrollPrev()} disabled={!canPrev} aria-label={`${label}: anteriores`}>
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <button type="button" className={arrow} onClick={() => api?.scrollNext()} disabled={!canNext} aria-label={`${label}: próximos`}>
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
