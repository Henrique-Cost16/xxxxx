import { createFileRoute } from "@tanstack/react-router";

import { DemoTag, PageHeader } from "@/components/site/bits";
import { ProductBrowser } from "@/components/site/ProductBrowser";
import { siteConfig } from "@/config/site";
import { parseCatalogSearch, patchSearch } from "@/lib/search";

const title = "Catálogo de produtos — Empório Lume (demonstração)";
const description =
  "Explore o catálogo demonstrativo do Empório Lume: busque por nome, filtre por categoria, preço e ofertas e monte sua lista de compras.";

export const Route = createFileRoute("/catalogo")({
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
  component: CatalogPage,
});

function CatalogPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <>
      <PageHeader
        eyebrow="Catálogo"
        title="Explore nosso catálogo"
        description="Busque pelo nome, filtre por categoria ou preço e adicione os produtos à sua lista."
      >
        {siteConfig.demoMode ? <DemoTag>Catálogo demonstrativo • Produtos e preços de exemplo</DemoTag> : null}
      </PageHeader>
      <ProductBrowser
        search={search}
        onChange={(patch) => void navigate({ to: ".", search: (prev) => patchSearch(prev, patch), replace: true, resetScroll: false })}
        onClear={() => void navigate({ to: ".", search: {}, replace: true, resetScroll: false })}
      />
    </>
  );
}
