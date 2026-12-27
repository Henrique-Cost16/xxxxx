import { createFileRoute, Link } from "@tanstack/react-router";
import { ShoppingBasket, Trash2 } from "lucide-react";

import { DemoTag, PageHeader } from "@/components/site/bits";
import { CopyButton } from "@/components/site/CopyButton";
import { OrderSummary } from "@/components/site/OrderSummary";
import { Photo } from "@/components/site/ProductImage";
import { QuantityStepper } from "@/components/site/QuantityStepper";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { useCart } from "@/context/cart";
import { formatBRL } from "@/lib/format";
import { buildShoppingList } from "@/lib/order-message";

const title = "Carrinho e lista de compras — Empório Lume (demonstração)";
const description = "Confira os produtos da sua lista, ajuste quantidades, veja o subtotal e siga para a finalização do pedido demonstrativo.";

export const Route = createFileRoute("/carrinho")({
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
  component: CartPage,
});

function CartPage() {
  const { lines, ready, setQuantity, remove, clear } = useCart();

  return (
    <>
      <PageHeader eyebrow="Carrinho" title="Sua lista de compras" description="Ajuste as quantidades, confira os valores e finalize quando quiser.">
        {siteConfig.demoMode ? <DemoTag>Demonstração • Nenhum pedido ou pagamento real</DemoTag> : null}
      </PageHeader>

      <div className="container-page py-8 lg:py-10">
        {!ready ? (
          <p className="py-16 text-center text-muted-foreground" role="status">
            Carregando sua lista…
          </p>
        ) : lines.length === 0 ? (
          <div className="mx-auto max-w-lg rounded-lg border border-dashed bg-cream px-6 py-16 text-center">
            <ShoppingBasket className="mx-auto size-10 text-leaf" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-extrabold text-forest">Sua lista está vazia</h2>
            <p className="mt-2 text-muted-foreground">
              Adicione produtos pelo catálogo ou pelas ofertas. Eles aparecem aqui com quantidades e valores.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg">
                <Link to="/catalogo">Explorar catálogo</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/ofertas">Ver ofertas</Link>
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-10">
            <section aria-labelledby="h-itens" className="min-w-0">
              <div className="mb-4 flex items-center justify-between gap-3">
                <h2 id="h-itens" className="text-lg font-bold text-forest">
                  Produtos ({lines.length})
                </h2>
                <button
                  type="button"
                  onClick={clear}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-muted-foreground underline underline-offset-4 hover:text-destructive"
                >
                  <Trash2 className="size-3.5" aria-hidden="true" /> Limpar lista
                </button>
              </div>

              <div role="table" aria-label="Produtos da lista de compras" className="overflow-hidden rounded-lg border">
                <div role="row" className="hidden grid-cols-[minmax(0,1fr)_7rem_9.5rem_7rem_2.5rem] gap-4 bg-cream px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted-foreground md:grid">
                  <span role="columnheader">Produto</span>
                  <span role="columnheader" className="text-right">Preço unitário</span>
                  <span role="columnheader" className="text-center">Quantidade</span>
                  <span role="columnheader" className="text-right">Subtotal</span>
                  <span role="columnheader"><span className="sr-only">Remover</span></span>
                </div>
                {lines.map((l) => (
                  <div
                    role="row"
                    key={l.product.id}
                    className="grid grid-cols-[4rem_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-3 border-t p-3 first:border-t-0 md:grid-cols-[minmax(0,1fr)_7rem_9.5rem_7rem_2.5rem] md:gap-4 md:px-4 md:first:border-t"
                  >
                    <div role="cell" className="contents md:flex md:min-w-0 md:items-center md:gap-3">
                      <Link to="/produto/$id" params={{ id: l.product.id }} className="block size-16 shrink-0 overflow-hidden rounded-md border bg-cream" aria-hidden="true" tabIndex={-1}>
                        <Photo name={l.product.image} alt="" fit="contain" className="size-full" sizes="64px" />
                      </Link>
                      <div className="min-w-0">
                        <Link to="/produto/$id" params={{ id: l.product.id }} className="line-clamp-2 text-sm font-bold hover:text-leaf">
                          {l.product.name}
                        </Link>
                        <p className="text-xs text-muted-foreground">{l.product.unitLabel}</p>
                        <p className="tabular mt-0.5 text-xs text-muted-foreground md:hidden">
                          {formatBRL(l.product.priceCents)}
                          {l.product.unit === "kg" ? "/kg" : " cada"}
                        </p>
                      </div>
                    </div>
                    <div role="cell" className="tabular hidden text-right text-sm md:block">
                      {formatBRL(l.product.priceCents)}
                      {l.product.unit === "kg" ? "/kg" : ""}
                    </div>
                    <div role="cell" className="col-start-3 row-start-1 md:col-auto md:row-auto md:text-center">
                      <button
                        type="button"
                        onClick={() => remove(l.product.id)}
                        className="inline-flex size-9 cursor-pointer items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-destructive md:hidden"
                        aria-label={`Remover ${l.product.name}`}
                      >
                        <Trash2 className="size-4" aria-hidden="true" />
                      </button>
                      <QuantityStepper product={l.product} value={l.qty} onChange={(n) => setQuantity(l.product.id, n)} size="sm" className="hidden md:inline-flex" />
                    </div>
                    <div role="cell" className="col-span-3 flex items-center justify-between md:col-span-1 md:block md:text-right">
                      <QuantityStepper product={l.product} value={l.qty} onChange={(n) => setQuantity(l.product.id, n)} size="sm" className="md:hidden" />
                      <span className="tabular text-base font-extrabold text-forest md:text-sm md:font-bold">{formatBRL(l.lineCents)}</span>
                    </div>
                    <div role="cell" className="hidden md:block">
                      <button
                        type="button"
                        onClick={() => remove(l.product.id)}
                        className="inline-flex size-9 cursor-pointer items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-destructive"
                        aria-label={`Remover ${l.product.name}`}
                      >
                        <Trash2 className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <aside aria-labelledby="h-resumo" className="lg:sticky lg:top-32 lg:self-start">
              <div className="rounded-lg border bg-card p-5 shadow-soft">
                <h2 id="h-resumo" className="mb-4 text-lg font-bold text-forest">
                  Resumo
                </h2>
                <OrderSummary lines={lines} mode={null} />
                <div className="mt-5 flex flex-col gap-2.5">
                  <Button asChild size="lg" className="h-12 text-base">
                    <Link to="/finalizar-pedido">Finalizar pedido</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link to="/catalogo">Continuar comprando</Link>
                  </Button>
                  <CopyButton variant="ghost" label="Copiar lista" copiedLabel="Lista copiada" getText={() => buildShoppingList(lines)} />
                </div>
                <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                  {siteConfig.demoMode
                    ? "Valores de exemplo. O frete demonstrativo é somado na finalização, conforme entrega ou retirada."
                    : "O frete é informado na finalização. O pedido só é confirmado pela loja."}
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </>
  );
}
