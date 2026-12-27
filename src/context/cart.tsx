import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import { productById } from "@/data/products";
import { cartTotals, resolveCart, sanitizeEntries, type CartEntry, type CartLine } from "@/lib/cart";
import { normalizeQuantity } from "@/lib/format";

/** Só identificadores e quantidades ficam no navegador. Nada de dados pessoais. */
const STORAGE_KEY = "emporio-lume:lista";

interface CartContextValue {
  ready: boolean;
  lines: CartLine[];
  count: number;
  subtotalCents: number;
  quantityOf: (id: string) => number;
  add: (id: string, qty?: number) => void;
  setQuantity: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<CartEntry[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setEntries(sanitizeEntries(JSON.parse(raw)));
    } catch {
      // armazenamento indisponível: a lista funciona só nesta visita
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      if (entries.length) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
      else window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignora
    }
  }, [entries, ready]);

  const add = useCallback((id: string, qty?: number) => {
    const product = productById(id);
    if (!product) return;
    setEntries((prev) => {
      const amount = normalizeQuantity(product, qty ?? 0);
      const existing = prev.find((e) => e.id === id);
      if (!existing) return [...prev, { id, qty: amount }];
      return prev.map((e) => (e.id === id ? { id, qty: normalizeQuantity(product, e.qty + amount) } : e));
    });
  }, []);

  const setQuantity = useCallback((id: string, qty: number) => {
    const product = productById(id);
    if (!product) return;
    setEntries((prev) =>
      qty <= 0 ? prev.filter((e) => e.id !== id) : prev.map((e) => (e.id === id ? { id, qty: normalizeQuantity(product, qty) } : e)),
    );
  }, []);

  const remove = useCallback((id: string) => setEntries((prev) => prev.filter((e) => e.id !== id)), []);
  const clear = useCallback(() => setEntries([]), []);

  const value = useMemo<CartContextValue>(() => {
    const lines = resolveCart(entries);
    return {
      ready,
      lines,
      count: lines.length,
      subtotalCents: cartTotals(lines, null).subtotalCents,
      quantityOf: (id) => lines.find((l) => l.product.id === id)?.qty ?? 0,
      add,
      setQuantity,
      remove,
      clear,
    };
  }, [entries, ready, add, setQuantity, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart precisa estar dentro de CartProvider");
  return ctx;
}
