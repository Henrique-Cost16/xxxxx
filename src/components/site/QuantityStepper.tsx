import { Minus, Plus, Trash2 } from "lucide-react";

import type { Product } from "@/data/products";
import { formatQuantity, quantityStep } from "@/lib/format";
import { cn } from "@/lib/utils";

export function QuantityStepper({
  product,
  value,
  onChange,
  allowZero = false,
  size = "md",
  className,
}: {
  product: Product;
  value: number;
  onChange: (next: number) => void;
  /** Quando true, diminuir abaixo do mínimo remove o item (onChange(0)). */
  allowZero?: boolean;
  size?: "sm" | "md";
  className?: string;
}) {
  const step = quantityStep(product);
  const atMin = value <= step;
  const btn = cn(
    "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-md text-forest transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40",
    size === "sm" ? "size-8" : "size-10",
  );
  return (
    <div
      className={cn("inline-flex items-center justify-between rounded-md border border-input bg-background", className)}
      role="group"
      aria-label={`Quantidade de ${product.name}`}
    >
      <button
        type="button"
        className={btn}
        disabled={atMin && !allowZero}
        onClick={() => onChange(atMin ? 0 : value - step)}
        aria-label={atMin && allowZero ? `Remover ${product.name} da lista` : `Diminuir quantidade de ${product.name}`}
      >
        {atMin && allowZero ? <Trash2 className="size-4" aria-hidden="true" /> : <Minus className="size-4" aria-hidden="true" />}
      </button>
      <span className="tabular min-w-[4.5rem] px-1 text-center text-sm font-semibold" aria-live="polite">
        {product.unit === "kg" ? formatQuantity(product, value) : value}
      </span>
      <button
        type="button"
        className={btn}
        disabled={value >= 99}
        onClick={() => onChange(value + step)}
        aria-label={`Aumentar quantidade de ${product.name}`}
      >
        <Plus className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}
