import { createFileRoute, Link } from "@tanstack/react-router";

import { DemoTag, PageHeader } from "@/components/site/bits";
import { ProductBrowser } from "@/components/site/ProductBrowser";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { useCart } from "@/context/cart";
import { parseCatalogSearch, patchSearch } from "@/lib/search";

const title = "Ofertas — Empório Lume (demonstração)";
const description =
  "Produtos do catálogo demonstrativo com preço promocional de exemplo. Descontos calculados a partir do preço anterior e do preço atual.";

export const Route = createFileRoute("/ofertas")({
  validateSearch: parseCatalogSearch,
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
  component: OffersPage,
});

function OffersPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const { count } = useCart();
  return (
    <>
      <PageHeader
        eyebrow="Ofertas"
        title="Ofertas do catálogo"
        description="Todos os produtos com preço promocional, selecionados automaticamente a partir do catálogo."
      >
        {siteConfig.demoMode ? <DemoTag>Preços e ofertas de exemplo • Sem prazo, estoque ou venda real</DemoTag> : null}
      </PageHeader>
      <ProductBrowser
        offersOnly
        search={search}
        onChange={(patch) => void navigate({ to: ".", search: (prev) => patchSearch(prev, patch), replace: true, resetScroll: false })}
        onClear={() => void navigate({ to: ".", search: {}, replace: true, resetScroll: false })}
      />
      {count > 0 ? (
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-4 rounded-lg border bg-cream p-5 sm:flex-row sm:items-center">
            <p className="font-semibold text-forest">
              Sua lista tem {count} {count === 1 ? "produto" : "produtos"}.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button asChild variant="outline">
                <Link to="/carrinho">Ver carrinho</Link>
              </Button>
              <Button asChild>
                <Link to="/finalizar-pedido">Finalizar pedido</Link>
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
