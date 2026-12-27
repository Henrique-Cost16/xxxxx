import { Link } from "@tanstack/react-router";
import { Check, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart";
import { categoryById } from "@/data/categories";
import type { Product } from "@/data/products";
import { useAddToCart } from "@/hooks/use-add-to-cart";
import { discountPercent, formatBRL, pricePerMeasure } from "@/lib/format";

import { Photo } from "./ProductImage";
import { QuantityStepper } from "./QuantityStepper";

/** Card de produto reutilizado na página inicial, catálogo, ofertas e relacionados. */
export function ProductCard({ product }: { product: Product }) {
  const { quantityOf, setQuantity } = useCart();
  const addToCart = useAddToCart();
  const qty = quantityOf(product.id);
  const discount = discountPercent(product.priceCents, product.previousPriceCents);
  const per = pricePerMeasure(product);
  const category = categoryById(product.category);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border bg-card shadow-soft transition-shadow hover:shadow-lift">
      <Link
        to="/produto/$id"
        params={{ id: product.id }}
        className="relative block aspect-square overflow-hidden bg-cream"
        aria-label={`Ver detalhes de ${product.name}`}
      >
        <Photo
          name={product.image}
          alt={`Foto de ${product.name}`}
          fit="contain"
          sizes="(min-width: 1280px) 240px, (min-width: 768px) 30vw, 46vw"
          className="size-full transition-transform duration-300 group-hover:scale-[1.03]"
        />
        {discount > 0 ? (
          <span className="absolute left-2.5 top-2.5 rounded-md bg-amber px-2 py-1 text-xs font-extrabold text-foreground">
            -{discount}%
          </span>
        ) : null}
      </Link>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="truncate text-[0.7rem] font-semibold uppercase tracking-wider text-muted-foreground">
          {category?.name} · {product.unitLabel}
        </p>
        <h3 className="mt-1 line-clamp-2 min-h-[2.6em] text-sm font-bold leading-snug sm:text-[0.95rem]">
          <Link to="/produto/$id" params={{ id: product.id }} className="hover:text-leaf">
            {product.name}
          </Link>
        </h3>

        <div className="mt-auto pt-3">
          <p className="tabular h-4 text-xs text-muted-foreground">
            {discount > 0 && product.previousPriceCents ? (
              <>
                <span className="sr-only">Preço anterior: </span>
                <s>{formatBRL(product.previousPriceCents)}</s>
              </>
            ) : null}
          </p>
          <p className="tabular text-xl font-extrabold text-forest">
            {formatBRL(product.priceCents)}
            {product.unit === "kg" ? <span className="text-sm font-semibold text-muted-foreground">/kg</span> : null}
          </p>
          <p className="tabular h-4 text-xs text-muted-foreground">{product.unit === "kg" ? "Vendido por peso" : per}</p>

          <div className="mt-3">
            {qty > 0 ? (
              <div>
                <QuantityStepper
                  product={product}
                  value={qty}
                  onChange={(n) => setQuantity(product.id, n)}
                  allowZero
                  size="sm"
                  className="w-full"
                />
                <p className="mt-1.5 flex items-center justify-center gap-1 text-xs font-semibold text-leaf">
                  <Check className="size-3.5" aria-hidden="true" /> Na sua lista
                </p>
              </div>
            ) : (
              <>
                <Button
                  type="button"
                  className="h-10 w-full px-2"
                  onClick={() => addToCart(product.id)}
                  aria-label={`Adicionar ${product.name} à lista`}
                >
                  <Plus aria-hidden="true" /> Adicionar à lista
                </Button>
                <p className="mt-1.5 h-4" aria-hidden="true" />
              </>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
