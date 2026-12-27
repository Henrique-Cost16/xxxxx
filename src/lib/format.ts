import type { Product } from "@/data/products";

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

/** Formata centavos como moeda brasileira, com espaço comum (não o espaço especial do Intl). */
export const formatBRL = (cents: number): string => brl.format(cents / 100).replace(/\u00a0/g, " ");

/** Percentual de desconto arredondado para o inteiro mais próximo; 0 quando não há desconto válido. */
export function discountPercent(priceCents: number, previousPriceCents?: number): number {
  if (!previousPriceCents || previousPriceCents <= priceCents) return 0;
  return Math.round(((previousPriceCents - priceCents) / previousPriceCents) * 100);
}

export const hasDiscount = (p: Product): boolean => discountPercent(p.priceCents, p.previousPriceCents) > 0;

export const quantityStep = (p: Product): number => (p.unit === "kg" ? 0.5 : 1);

/** Ajusta a quantidade ao passo do produto (0,5 kg ou 1 unidade), nunca abaixo de um passo. */
export function normalizeQuantity(p: Product, qty: number): number {
  const step = quantityStep(p);
  if (!Number.isFinite(qty)) return step;
  const snapped = Math.round(qty / step) * step;
  return Math.min(Math.max(snapped, step), 99);
}

const decimal = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 });

/** "1,5 kg", "1 unidade", "2 unidades" */
export function formatQuantity(p: Product, qty: number): string {
  if (p.unit === "kg") return `${decimal.format(qty)} kg`;
  return `${qty} ${qty === 1 ? "unidade" : "unidades"}`;
}

/** Preço por kg, litro ou unidade, quando faz sentido mostrar. */
export function pricePerMeasure(p: Product): string | null {
  if (p.unit === "kg") return `${formatBRL(p.priceCents)}/kg`;
  if (!p.measure) return `${formatBRL(p.priceCents)}/unidade`;
  if (p.measure.amount === 1000) return null; // já é o preço por kg ou litro
  const per = Math.round((p.priceCents * 1000) / p.measure.amount);
  return `${formatBRL(per)}/${p.measure.unit === "g" ? "kg" : "L"}`;
}

export function formatDateBR(iso: string): string {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((w) => w.charAt(0))
    .join("")
    .replace(/[^A-Za-zÀ-ú]/g, "")
    .slice(0, 2)
    .toUpperCase();
}

/** Converte "50", "50,00" ou "R$ 50,00" em centavos; null quando não é um valor. */
export function parseBRLToCents(input: string): number | null {
  const cleaned = input.replace(/[^\d,.]/g, "").replace(/\./g, "").replace(",", ".");
  if (!cleaned) return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? Math.round(n * 100) : null;
}
