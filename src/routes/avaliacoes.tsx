import { createFileRoute, Link } from "@tanstack/react-router";

import { DemoTag, PageHeader } from "@/components/site/bits";
import { Button } from "@/components/ui/button";
import { useState } from "react";

import { Stars } from "@/components/site/bits";
import { ReviewCard } from "@/components/site/ReviewCard";
import { reviews } from "@/data/reviews";
import { formatAverage, reviewStats, sortReviews, type ReviewSort } from "@/lib/reviews";
import { cn } from "@/lib/utils";

const title = "Avaliações — Empório Lume (demonstração)";
const description = "Avaliações fictícias do Empório Lume, usadas para demonstrar o layout de depoimentos. Não são depoimentos reais.";

export const Route = createFileRoute("/avaliacoes")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

const sorts: { value: ReviewSort; label: string }[] = [
  { value: "recentes", label: "Mais recentes" },
  { value: "maior", label: "Maior nota" },
  { value: "menor", label: "Menor nota" },
];

function Page() {
  const [stars, setStars] = useState<number | null>(null);
  const [sort, setSort] = useState<ReviewSort>("recentes");
  const stats = reviewStats(reviews);
  const list = sortReviews(stars ? reviews.filter((r) => r.nota === stars) : reviews, sort);
  const chip = (active: boolean) =>
    cn("cursor-pointer rounded-full border px-3 py-1.5 text-sm font-semibold", active ? "border-forest bg-forest text-primary-foreground" : "bg-background hover:bg-accent");

  return (
    <>
      <PageHeader eyebrow="Avaliações" title="Avaliações e experiências">
        <DemoTag>{stats.total} avaliações fictícias - demonstração de layout, não depoimentos reais</DemoTag>
      </PageHeader>
      <div className="container-page py-10">
        <div className="grid gap-8 rounded-lg border bg-card p-6 shadow-soft md:grid-cols-[14rem_1fr]">
          <div>
            <p className="tabular text-5xl font-extrabold text-forest">{formatAverage(stats.average)}</p>
            <Stars value={stats.average} className="mt-2" />
            <p className="mt-1 text-sm text-muted-foreground">de 5 · {stats.total} avaliações demonstrativas</p>
          </div>
          <ul className="space-y-2">
            {stats.distribution.map((d) => (
              <li key={d.stars} className="grid grid-cols-[5.5rem_1fr_5rem] items-center gap-3 text-sm">
                <span>{d.stars} {d.stars === 1 ? "estrela" : "estrelas"}</span>
                <span className="h-2 overflow-hidden rounded-full bg-mist" aria-hidden="true">
                  <span className="block h-full rounded-full bg-amber" style={{ width: `${d.percent}%` }} />
                </span>
                <span className="tabular text-right text-muted-foreground">{d.count} ({d.percent}%)</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div role="group" aria-label="Filtrar por estrelas" className="flex flex-wrap gap-2">
            <button type="button" className={chip(stars === null)} aria-pressed={stars === null} onClick={() => setStars(null)}>Todas</button>
            {[5, 4, 3, 2, 1].map((n) => (
              <button key={n} type="button" className={chip(stars === n)} aria-pressed={stars === n} onClick={() => setStars(n)}>
                {n} {n === 1 ? "estrela" : "estrelas"}
              </button>
            ))}
          </div>
          <div role="group" aria-label="Ordenar avaliações" className="flex flex-wrap gap-2">
            {sorts.map((s) => (
              <button key={s.value} type="button" className={chip(sort === s.value)} aria-pressed={sort === s.value} onClick={() => setSort(s.value)}>
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {list.length > 0 ? (
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((r) => <li key={r.id}><ReviewCard review={r} /></li>)}
          </ul>
        ) : (
          <div className="mt-6 rounded-lg border border-dashed bg-cream px-6 py-14 text-center">
            <h2 className="text-lg font-bold text-forest">Nenhuma avaliação com essa nota</h2>
            <p className="mt-2 text-sm text-muted-foreground">Escolha outra quantidade de estrelas ou veja todas.</p>
            <Button className="mt-5" onClick={() => setStars(null)}>Ver todas</Button>
          </div>
        )}
        <Button asChild variant="outline" className="mt-10"><Link to="/catalogo">Voltar ao catálogo</Link></Button>
      </div>
    </>
  );
}
