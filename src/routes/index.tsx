import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { DemoTag, SectionHeading, Stars } from "@/components/site/bits";
import { ProductCard } from "@/components/site/ProductCard";
import { Photo } from "@/components/site/ProductImage";
import { ReviewCard } from "@/components/site/ReviewCard";
import { Slider } from "@/components/site/Slider";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { reviews } from "@/data/reviews";
import { offerProducts } from "@/lib/catalog";
import { formatAverage, reviewStats, sortReviews } from "@/lib/reviews";

const title = "Empório Lume — Qualidade que faz parte do seu dia (site demonstrativo)";
const description =
  "Site demonstrativo de um empório contemporâneo: catálogo com busca e filtros, ofertas, lista de compras e simulação de pedido pelo WhatsApp. Marca e informações fictícias.";

// Sem og:image: a foto principal é um arquivo do projeto e a hospedagem fornece a prévia.
export const Route = createFileRoute("/")({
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
  component: HomePage,
});

function HomePage() {
  const { demoMode, features } = siteConfig;
  const offers = offerProducts();
  const selected = products.filter((p) => p.featured);
  const stats = reviewStats(reviews);
  const latestReviews = sortReviews(reviews, "recentes").slice(0, 6);

  return (
    <>
      {/* 8.1 Hero */}
      <section className="bg-cream">
        <div className="container-page grid items-center gap-8 py-10 md:grid-cols-[1.05fr_1fr] md:py-16 lg:gap-14">
          <div>
            <p className="eyebrow">{siteConfig.brand.slogan}</p>
            <h1 className="mt-3 text-4xl font-extrabold leading-[1.08] text-forest sm:text-5xl lg:text-[3.4rem]">
              Descubra um novo jeito de comprar bem.
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-foreground/80">
              Produtos selecionados, variedade e praticidade para todos os momentos do seu dia.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 px-7 text-base">
                <Link to="/catalogo">
                  Explorar catálogo <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 border-forest/30 px-7 text-base text-forest">
                <Link to="/ofertas">Conferir ofertas</Link>
              </Button>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-forest/15 pt-6">
              {[
                { k: String(products.length), v: "produtos de exemplo" },
                { k: String(categories.length), v: "categorias" },
                { k: String(offers.length), v: "ofertas demonstrativas" },
              ].map((x) => (
                <div key={x.v}>
                  <dt className="tabular text-2xl font-extrabold text-forest">{x.k}</dt>
                  <dd className="text-xs leading-snug text-muted-foreground">{x.v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative">
            <Photo
              name="hero"
              priority
              sizes="(min-width: 768px) 48vw, 100vw"
              className="aspect-[4/3] w-full rounded-lg shadow-lift md:aspect-[5/5.2]"
            />
            <div className="absolute -bottom-4 left-4 hidden rounded-lg border bg-background px-4 py-3 shadow-lift sm:block">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-deep">Lista de compras</p>
              <p className="text-sm font-semibold text-forest">Monte, confira e simule o pedido</p>
            </div>
          </div>
        </div>
      </section>

      {/* 8.2 Categorias */}
      <section className="container-page pt-16">
        <SectionHeading eyebrow="Categorias" title="Compre por categoria" />
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-7">
          {categories.map((c) => (
            <li key={c.id}>
              <Link
                to="/catalogo"
                search={{ categoria: c.id }}
                className="group block overflow-hidden rounded-lg border bg-card shadow-soft transition-shadow hover:shadow-lift"
              >
                <div className="aspect-[4/3] overflow-hidden lg:aspect-square">
                  <Photo
                    name={c.image}
                    sizes="(min-width: 1024px) 14vw, (min-width: 640px) 32vw, 48vw"
                    className="size-full transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-3">
                  <p className="text-sm font-bold text-forest">{c.name}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{c.blurb}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 8.3 Destaques do dia */}
      <section className="container-page pt-16">
        <SectionHeading
          eyebrow="Destaques do dia"
          title="Ofertas em destaque"
          {...(demoMode ? { description: "Preços e descontos de exemplo, calculados a partir do catálogo." } : {})}
          action={
            <Link to="/ofertas" className="text-sm font-bold text-leaf underline underline-offset-4">
              Ver todas as ofertas
            </Link>
          }
        />
        <Slider label="Destaques do dia" slides={offers.map((p) => ({ key: p.id, node: <ProductCard product={p} /> }))} />
      </section>

      {/* 8.4 Banner */}
      <section className="container-page pt-16">
        <div className="relative isolate overflow-hidden rounded-lg bg-forest">
          <Photo name="banner" className="absolute inset-0 -z-10 size-full opacity-55" sizes="100vw" />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-forest via-forest/85 to-forest/10" aria-hidden="true" />
          <div className="max-w-xl px-6 py-14 sm:px-12 sm:py-20">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber">Hortifrúti</p>
            <h2 className="mt-3 text-3xl font-extrabold text-primary-foreground sm:text-4xl">Mais frescor para sua rotina.</h2>
            <p className="mt-3 text-primary-foreground/85">
              Frutas, legumes e verduras vendidos por peso, na quantidade que você precisa.
            </p>
            <Button asChild size="lg" className="mt-7 h-12 bg-cream px-7 text-base text-forest hover:bg-cream/90">
              <Link to="/catalogo" search={{ categoria: "hortifruti" }}>
                Conhecer produtos
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 8.5 Produtos selecionados */}
      <section className="container-page pt-16">
        <SectionHeading
          eyebrow="Seleção Lume"
          title="Produtos selecionados"
          description="Um pouco de cada categoria para a semana."
          action={
            <Link to="/catalogo" className="text-sm font-bold text-leaf underline underline-offset-4">
              Ver catálogo completo
            </Link>
          }
        />
        <ul className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
          {selected.map((p) => (
            <li key={p.id}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </section>

      {/* 8.6 Apresentação */}
      <section className="container-page pt-20">
        <div className="grid items-center gap-8 md:grid-cols-2 lg:gap-16">
          <Photo name="emporio" className="aspect-[4/3] w-full rounded-lg shadow-soft" sizes="(min-width: 768px) 50vw, 100vw" />
          <div>
            <p className="eyebrow">Sobre o Empório Lume</p>
            <h2 className="mt-2 text-3xl font-extrabold text-forest">O carinho do empório de bairro, a praticidade do catálogo digital.</h2>
            <p className="mt-4 leading-relaxed text-foreground/85">
              O Empório Lume nasceu de uma ideia simples: transformar as pequenas compras de todos os dias em momentos que
              merecem atenção. Aqui você explora produtos, conhece ofertas e organiza a lista de compras com calma.
            </p>
            {demoMode ? <DemoTag className="mt-4">História fictícia da marca • Foto ilustrativa</DemoTag> : null}
            <div className="mt-6">
              <Button asChild variant="outline" size="lg" className="border-forest/30 text-forest">
                <Link to="/sobre">
                  Conhecer nossa história <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 8.7 Avaliações */}
      {features.showReviews ? (
        <section className="-mb-20 mt-20 bg-cream py-16">
          <div className="container-page">
            <SectionHeading
              eyebrow="Avaliações"
              title="A experiência de quem compra"
              action={
                <div className="flex items-center gap-3">
                  <span className="tabular text-3xl font-extrabold text-forest">{formatAverage(stats.average)}</span>
                  <span>
                    <Stars value={stats.average} />
                    <span className="block text-xs text-muted-foreground">
                      de 5 · {stats.total} avaliações demonstrativas
                    </span>
                  </span>
                </div>
              }
            />
            <DemoTag className="-mt-3 mb-6">Depoimentos fictícios • Exemplo de apresentação</DemoTag>
            <Slider
              label="Avaliações demonstrativas"
              slideClassName="basis-[88%] sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
              slides={latestReviews.map((r) => ({ key: r.id, node: <ReviewCard review={r} /> }))}
            />
            <div className="mt-8">
              <Button asChild variant="outline" size="lg" className="border-forest/30 bg-background text-forest">
                <Link to="/avaliacoes">Ver todas as avaliações</Link>
              </Button>
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
