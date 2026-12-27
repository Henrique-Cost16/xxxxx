import { siteConfig, type DeliveryMode } from "@/config/site";
import { productById, type Product } from "@/data/products";
import { normalizeQuantity } from "./format";

/** O que é salvo no navegador: somente identificador e quantidade. */
export interface CartEntry {
  id: string;
  qty: number;
}

export interface CartLine {
  product: Product;
  qty: number;
  lineCents: number;
  /** Quanto o preço atual está abaixo do preço anterior nesta linha (já refletido no total). */
  savingsCents: number;
}

export const lineTotalCents = (priceCents: number, qty: number): number => Math.round(priceCents * qty);

/** Resolve as entradas salvas contra o catálogo, descartando produtos que não existem mais. */
export function resolveCart(entries: CartEntry[]): CartLine[] {
  const lines: CartLine[] = [];
  for (const e of entries) {
    const product = productById(e.id);
    if (!product) continue;
    const qty = normalizeQuantity(product, e.qty);
    const lineCents = lineTotalCents(product.priceCents, qty);
    const prev = product.previousPriceCents;
    const savingsCents = prev && prev > product.priceCents ? lineTotalCents(prev, qty) - lineCents : 0;
    lines.push({ product, qty, lineCents, savingsCents });
  }
  return lines;
}

export interface CartTotals {
  /** Número de produtos diferentes na lista. */
  itemCount: number;
  subtotalCents: number;
  savingsCents: number;
  /** null = "Frete a combinar". */
  shippingCents: number | null;
  totalCents: number;
}

export function cartTotals(lines: CartLine[], mode: DeliveryMode | null): CartTotals {
  const subtotalCents = lines.reduce((s, l) => s + l.lineCents, 0);
  const savingsCents = lines.reduce((s, l) => s + l.savingsCents, 0);
  const shippingCents = mode ? siteConfig.delivery.shippingCents[mode] : 0;
  return {
    itemCount: lines.length,
    subtotalCents,
    savingsCents,
    shippingCents,
    totalCents: subtotalCents + (shippingCents ?? 0),
  };
}

export function sanitizeEntries(raw: unknown): CartEntry[] {
  if (!Array.isArray(raw)) return [];
  const out: CartEntry[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const { id, qty } = item as { id?: unknown; qty?: unknown };
    if (typeof id !== "string" || typeof qty !== "number") continue;
    const product = productById(id);
    if (!product || out.some((e) => e.id === id)) continue;
    out.push({ id, qty: normalizeQuantity(product, qty) });
  }
  return out;
}
