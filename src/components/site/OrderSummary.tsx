import type { DeliveryMode } from "@/config/site";
import { siteConfig } from "@/config/site";
import { cartTotals, type CartLine } from "@/lib/cart";
import { formatBRL } from "@/lib/format";

/** Resumo financeiro usado no carrinho e na finalização. */
export function OrderSummary({ lines, mode }: { lines: CartLine[]; mode: DeliveryMode | null }) {
  const t = cartTotals(lines, mode);
  const demo = siteConfig.demoMode;
  const row = "flex items-baseline justify-between gap-4 text-sm";
  return (
    <dl className="space-y-2.5">
      <div className={row}>
        <dt className="text-muted-foreground">Itens na lista</dt>
        <dd className="tabular font-semibold">{t.itemCount}</dd>
      </div>
      <div className={row}>
        <dt className="text-muted-foreground">Subtotal dos produtos</dt>
        <dd className="tabular font-semibold">{formatBRL(t.subtotalCents)}</dd>
      </div>
      {t.savingsCents > 0 ? (
        <div className={row}>
          <dt className="text-muted-foreground">Descontos já refletidos nos preços</dt>
          <dd className="tabular font-semibold text-leaf">{formatBRL(t.savingsCents)}</dd>
        </div>
      ) : null}
      <div className={row}>
        <dt className="text-muted-foreground">
          {mode === null ? "Entrega estimada" : demo ? "Frete demonstrativo" : "Frete estimado"}
          {mode ? ` (${mode})` : ""}
        </dt>
        <dd className="tabular font-semibold">
          {mode === null
            ? "Definida na finalização"
            : t.shippingCents === null
              ? "Frete a combinar"
              : formatBRL(t.shippingCents)}
        </dd>
      </div>
      <div className="flex items-baseline justify-between gap-4 border-t pt-3">
        <dt className="font-bold">{t.shippingCents === null ? "Total dos produtos" : "Total estimado"}</dt>
        <dd className="tabular text-2xl font-extrabold text-forest">{formatBRL(t.totalCents)}</dd>
      </div>
    </dl>
  );
}
