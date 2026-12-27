import type { Review } from "@/data/reviews";

export interface ReviewStats {
  total: number;
  /** Média com uma casa decimal. */
  average: number;
  distribution: { stars: number; count: number; percent: number }[];
}

export function reviewStats(list: Review[]): ReviewStats {
  const total = list.length;
  const sum = list.reduce((s, r) => s + r.nota, 0);
  const average = total ? Math.round((sum / total) * 10) / 10 : 0;
  const distribution = [5, 4, 3, 2, 1].map((stars) => {
    const count = list.filter((r) => r.nota === stars).length;
    return { stars, count, percent: total ? Math.round((count / total) * 100) : 0 };
  });
  return { total, average, distribution };
}

export type ReviewSort = "recentes" | "maior" | "menor";

export function sortReviews(list: Review[], sort: ReviewSort): Review[] {
  const byDate = (a: Review, b: Review) => b.data.localeCompare(a.data);
  const copy = [...list];
  if (sort === "maior") return copy.sort((a, b) => b.nota - a.nota || byDate(a, b));
  if (sort === "menor") return copy.sort((a, b) => a.nota - b.nota || byDate(a, b));
  return copy.sort(byDate);
}

export const formatAverage = (n: number): string => n.toFixed(1).replace(".", ",");
