import { products, type Product } from "@/data/products";
import { discountPercent, hasDiscount } from "./format";

export type SortKey = "recomendados" | "menor-preco" | "maior-preco" | "alfabetica" | "descontos";

export const sortOptions: { value: SortKey; label: string }[] = [
  { value: "recomendados", label: "Recomendados" },
  { value: "menor-preco", label: "Menor preço" },
  { value: "maior-preco", label: "Maior preço" },
  { value: "alfabetica", label: "Ordem alfabética" },
  { value: "descontos", label: "Maiores descontos" },
];

export const priceBands = [
  { id: "ate-5", label: "Até R$ 5,00", min: 0, max: 500 },
  { id: "5-10", label: "R$ 5,01 a R$ 10,00", min: 501, max: 1000 },
  { id: "10-20", label: "R$ 10,01 a R$ 20,00", min: 1001, max: 2000 },
  { id: "acima-20", label: "Acima de R$ 20,00", min: 2001, max: Number.MAX_SAFE_INTEGER },
] as const;

export interface CatalogFilters {
  q?: string | undefined;
  categoria?: string | undefined;
  faixa?: string | undefined;
  oferta?: boolean | undefined;
  ordem?: string | undefined;
}

const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

export function filterProducts(f: CatalogFilters, source: Product[] = products): Product[] {
  const q = f.q ? fold(f.q.trim()) : "";
  const band = priceBands.find((b) => b.id === f.faixa);
  const list = source.filter((p) => {
    if (q && !fold(p.name).includes(q)) return false;
    if (f.categoria && p.category !== f.categoria) return false;
    if (band && (p.priceCents < band.min || p.priceCents > band.max)) return false;
    if (f.oferta && !hasDiscount(p)) return false;
    return true;
  });
  const disc = (p: Product) => discountPercent(p.priceCents, p.previousPriceCents);
  switch (f.ordem) {
    case "menor-preco":
      return list.sort((a, b) => a.priceCents - b.priceCents);
    case "maior-preco":
      return list.sort((a, b) => b.priceCents - a.priceCents);
    case "alfabetica":
      return list.sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
    case "descontos":
      return list.sort((a, b) => disc(b) - disc(a) || a.name.localeCompare(b.name, "pt-BR"));
    default:
      return list;
  }
}

export const offerProducts = (): Product[] => products.filter(hasDiscount);
