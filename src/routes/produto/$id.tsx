import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ChevronRight, Plus } from "lucide-react";
import { useState } from "react";

import { DemoTag } from "@/components/site/bits";
import { ProductCard } from "@/components/site/ProductCard";
import { Photo } from "@/components/site/ProductImage";
import { QuantityStepper } from "@/components/site/QuantityStepper";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { useCart } from "@/context/cart";
import { categoryById } from "@/data/categories";
import { productById, products, type Product } from "@/data/products";
import { useAddToCart } from "@/hooks/use-add-to-cart";
import { lineTotalCents } from "@/lib/cart";
import { discountPercent, formatBRL, formatQuantity, pricePerMeasure, quantityStep } from "@/lib/format";

export const Route = createFileRoute("/produto/$id")({
  loader: ({ params }) => {
    const product = productById(params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Produto não encontrado — Empório Lume" }, { name: "robots", content: "noindex" }] };
    const { product } = loaderData;
    const title = `${product.name} — Empório Lume (demonstração)`;
    const description = `${product.description} Preço de exemplo: ${formatBRL(product.priceCents)}${product.unit === "kg" ? "/kg" : ""}.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProductPage,
  notFoundComponent: ProductNotFound,
  errorComponent: ProductError,
});

function ProductNotFound() {
  return (
    <div className="container-page py-24 text-center">
      <h1 className="text-2xl font-extrabold text-forest">Produto não encontrado</h1>
      <p className="mt-2 text-muted-foreground">Este produto não faz parte do catálogo demonstrativo.</p>
      <Button asChild className="mt-6">
        <Link to="/catalogo">Voltar ao catálogo</Link>
      </Button>
    </div>
  );
}

function ProductError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <div className="container-page py-24 text-center">
      <h1 className="text-2xl font-extrabold text-forest">Não foi possível abrir este produto</h1>
      <Button asChild className="mt-6">
        <Link to="/catalogo">Voltar ao catálogo</Link>
      </Button>
    </div>
  );
}

function ProductPage() {
  const { product } = Route.useLoaderData();
  // key: a quantidade escolhida recomeça ao trocar de produto
  return <ProductView key={product.id} product={product} />;
}

function ProductView({ product }: { product: Product }) {
  const { quantityOf } = useCart();
  const addToCart = useAddToCart();
  const step = quantityStep(product);
  const [qty, setQty] = useState(step);
  const category = categoryById(product.category);
  const discount = discountPercent(product.priceCents, product.previousPriceCents);
  const per = pricePerMeasure(product);
  const inList = quantityOf(product.id);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="container-page py-8 lg:py-12">
      <nav aria-label="Caminho até o produto" className="text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li><Link to="/" className="hover:text-forest hover:underline">Início</Link></li>
          <li aria-hidden="true"><ChevronRight className="size-3.5" /></li>
          <li><Link to="/catalogo" className="hover:text-forest hover:underline">Catálogo</Link></li>
          <li aria-hidden="true"><ChevronRight className="size-3.5" /></li>
          <li>
            <Link to="/catalogo" search={{ categoria: product.category }} className="hover:text-forest hover:underline">
              {category?.name}
            </Link>
          </li>
          <li aria-hidden="true"><ChevronRight className="size-3.5" /></li>
          <li aria-current="page" className="font-semibold text-foreground">{product.name}</li>
        </ol>
      </nav>

      <div className="mt-6 grid gap-8 md:grid-cols-2 lg:gap-14">
        <div className="relative aspect-square overflow-hidden rounded-lg border bg-cream">
          <Photo name={product.image} alt={`Foto de ${product.name}`} fit="contain" priority sizes="(min-width: 768px) 50vw, 100vw" className="size-full" />
          {discount > 0 ? (
            <span className="absolute left-4 top-4 rounded-md bg-amber px-2.5 py-1 text-sm font-extrabold text-foreground">-{discount}%</span>
          ) : null}
        </div>

        <div className="flex flex-col">
          <p className="eyebrow">{category?.name}</p>
          <h1 className="mt-2 text-3xl font-extrabold text-forest sm:text-4xl">{product.name}</h1>
          <p className="mt-2 text-sm font-medium text-muted-foreground">
            Unidade de venda: {product.unit === "kg" ? "por quilo (passos de 0,5 kg)" : product.unitLabel}
          </p>

          <div className="mt-6 border-y py-5">
            {discount > 0 && product.previousPriceCents ? (
              <p className="tabular text-sm text-muted-foreground">
                De <s>{formatBRL(product.previousPriceCents)}</s> por
              </p>
            ) : null}
            <p className="tabular text-4xl font-extrabold text-forest">
              {formatBRL(product.priceCents)}
              {product.unit === "kg" ? <span className="text-lg font-semibold text-muted-foreground">/kg</span> : null}
            </p>
            {per && product.unit !== "kg" ? <p className="tabular mt-1 text-sm text-muted-foreground">{per}</p> : null}
            {siteConfig.demoMode ? <DemoTag className="mt-3">Preço de exemplo • Produto não está à venda</DemoTag> : null}
          </div>

          <p className="mt-5 leading-relaxed text-foreground/90">{product.description}</p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <QuantityStepper product={product} value={qty} onChange={setQty} className="self-start" />
            <Button
              size="lg"
              className="h-12 flex-1 text-base"
              onClick={() => {
                addToCart(product.id, qty);
                setQty(step);
              }}
            >
              <Plus aria-hidden="true" /> Adicionar à lista
            </Button>
          </div>
          <p className="tabular mt-3 text-sm text-muted-foreground">
            {formatQuantity(product, qty)} = <strong className="text-foreground">{formatBRL(lineTotalCents(product.priceCents, qty))}</strong>
            {inList > 0 ? ` · Já na sua lista: ${formatQuantity(product, inList)}` : ""}
          </p>
          <Link to="/carrinho" className="mt-4 self-start text-sm font-semibold text-leaf underline underline-offset-4">
            Ver carrinho
          </Link>
        </div>
      </div>

      {related.length > 0 ? (
        <section className="mt-16" aria-labelledby="relacionados">
          <h2 id="relacionados" className="text-2xl font-extrabold text-forest">
            Mais em {category?.name}
          </h2>
          <ul className="mt-6 grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:gap-4 md:grid-cols-4">
            {related.map((p) => (
              <li key={p.id}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
