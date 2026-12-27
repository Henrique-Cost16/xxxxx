import type { Review } from "@/data/reviews";
import { formatDateBR, initials } from "@/lib/format";

import { Stars } from "./bits";

export function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="flex h-full flex-col rounded-lg border bg-card p-5 shadow-soft">
      <div className="flex items-center justify-between gap-3">
        <Stars value={review.nota} />
        {review.demonstrativa ? (
          <span className="rounded-full bg-amber/10 px-2 py-0.5 text-[0.68rem] font-bold uppercase tracking-wider text-amber-deep">
            Avaliação fictícia
          </span>
        ) : null}
      </div>
      <blockquote className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-foreground">“{review.texto}”</blockquote>
      <footer className="mt-5 flex items-center gap-3 border-t pt-4">
        <span
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-forest"
          aria-hidden="true"
        >
          {initials(review.nome)}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-bold">{review.nome}</span>
          <time dateTime={review.data} className="block text-xs text-muted-foreground">
            {formatDateBR(review.data)}
          </time>
        </span>
      </footer>
    </article>
  );
}
