import { createFileRoute, Link } from "@tanstack/react-router";

import { DemoTag } from "@/components/site/bits";
import { Photo } from "@/components/site/ProductImage";
import { Button } from "@/components/ui/button";

const title = "Sobre nós — Empório Lume (demonstração)";
const description = "A história fictícia do Empório Lume: encontros à mesa, escolhas cuidadosas e a alegria de comprar bem.";

export const Route = createFileRoute("/sobre")({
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
  component: Page,
});

const story = [
  "O Empório Lume nasceu de uma ideia simples: transformar as pequenas compras de todos os dias em momentos que merecem atenção.",
  "Na história fictícia da marca, em 2021, duas pessoas apaixonadas por comida e pela convivência à mesa, Helena Duarte e Miguel Campos, imaginavam um lugar onde encontrar ingredientes frescos, produtos de confiança e novidades para a despensa fosse tão agradável quanto preparar uma refeição em família.",
  "Em vez de pensar apenas em prateleiras cheias, imaginaram um comércio de bairro que ajudasse as pessoas a fazer escolhas com calma, descobrir novos sabores e encontrar o que precisavam sem complicação. Assim nasceu o conceito do Empório Lume.",
  "O nome Lume representa a luz que ilumina os encontros cotidianos: o café da manhã compartilhado, o pão quentinho no fim da tarde e aquele jantar preparado para alguém especial.",
  "A proposta da marca evoluiu para unir o carinho do empório de bairro à praticidade de um catálogo digital. A experiência começa antes mesmo da visita: é possível explorar produtos, conhecer ofertas, organizar a cesta e preparar a lista de compras.",
  "Mais do que oferecer variedade, queremos fazer parte dos momentos que tornam a rotina especial. Em cada pequena escolha, acreditamos que qualidade, simplicidade e cuidado fazem diferença.",
];
const timeline = [
  ["2021", "Uma ideia ganha nome", "Nasce o conceito de um empório de bairro acolhedor."],
  ["2023", "A variedade cresce", "A proposta passa a reunir categorias para toda a rotina, da padaria aos itens de casa."],
  ["2026", "Uma experiência digital", "Surge o catálogo interativo com ofertas, lista de compras e finalização de pedido."],
] as const;
const highlights = [
  ["Do frescor do hortifrúti ao pão da manhã", "Frutas e legumes vendidos por peso e itens de padaria, lado a lado no mesmo catálogo."],
  ["Organização e variedade no catálogo", "Sete categorias, busca por nome, filtros e ordenação para encontrar rápido."],
  ["Uma lista de compras feita do seu jeito", "Adicione de qualquer página, ajuste as quantidades e copie a lista quando quiser."],
  ["Clareza de preços e ofertas demonstrativas", "Preço atual, preço anterior e percentual de desconto sempre calculados dos mesmos dados."],
  ["Facilidade de conferir o pedido antes de finalizar", "Tabela de itens, frete e total estimado na tela antes de qualquer envio."],
] as const;
const values = [
  ["Frescor", "Valorizar alimentos de qualidade e escolhas bem apresentadas."],
  ["Cuidado", "Pensar nas necessidades de diferentes famílias."],
  ["Variedade", "Reunir produtos úteis a diferentes ocasiões."],
  ["Transparência", "Apresentar informações claras sobre os preços e produtos."],
  ["Praticidade", "Facilitar a experiência de compra presencial ou digital."],
] as const;

function Page() {
  const h2 = "text-2xl font-extrabold text-forest sm:text-3xl";
  return (
    <>
      <section className="bg-cream">
        <div className="container-page grid items-center gap-8 py-10 md:grid-cols-2 md:py-16 lg:gap-14">
          <div>
            <p className="eyebrow">Sobre nós</p>
            <h1 className="mt-2 text-4xl font-extrabold leading-tight text-forest sm:text-5xl">O melhor da rotina começa aqui.</h1>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-foreground/80">
              Uma história sobre encontros à mesa, escolhas cuidadosas e a alegria de comprar bem.
            </p>
            <DemoTag className="mt-5">História fictícia da marca • Projeto de demonstração</DemoTag>
          </div>
          <Photo name="sobre-mesa" priority sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[4/3] w-full rounded-lg shadow-lift" />
        </div>
      </section>

      <section className="container-page grid gap-10 py-14 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
        <div className="max-w-2xl">
          <h2 className={h2}>Nossa história</h2>
          <div className="mt-5 space-y-4 leading-relaxed text-foreground/90">
            {story.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
          <p className="mt-5 text-sm text-muted-foreground">
            Helena Duarte e Miguel Campos são personagens fictícios, criados para este projeto de demonstração.
          </p>
        </div>
        <div className="space-y-4 lg:pt-14">
          <Photo name="sobre-maos" sizes="(min-width: 1024px) 22rem, 100vw" className="aspect-[4/3] w-full rounded-lg shadow-soft" />
          <Photo name="sobre-pao" sizes="(min-width: 1024px) 22rem, 100vw" className="aspect-[4/3] w-full rounded-lg shadow-soft" />
          <p className="text-xs text-muted-foreground">Fotos ilustrativas. Não retratam a loja, a equipe ou os personagens.</p>
        </div>
      </section>

      <section className="bg-cream py-14">
        <div className="container-page">
          <h2 className={h2}>Linha do tempo</h2>
          <DemoTag className="mt-3">Storytelling fictício</DemoTag>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {timeline.map(([y, t, d]) => (
              <li key={y} className="border-t-2 border-leaf pt-4">
                <p className="tabular text-2xl font-extrabold text-amber-deep">{y}</p>
                <h3 className="mt-1 font-bold text-forest">{t}</h3>
                <p className="mt-1 text-muted-foreground">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-page py-14">
        <h2 className={h2}>Missão, visão e valores</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-lg bg-forest p-6 text-primary-foreground">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-amber">Missão</h3>
            <p className="mt-2 text-lg font-semibold leading-snug">Tornar as compras do cotidiano mais práticas, agradáveis e conscientes.</p>
          </div>
          <div className="rounded-lg border bg-card p-6 shadow-soft">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-amber-deep">Visão</h3>
            <p className="mt-2 text-lg font-semibold leading-snug text-forest">
              Representar a combinação entre a proximidade do comércio de bairro e a facilidade das compras digitais.
            </p>
          </div>
        </div>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {values.map(([t, d]) => (
            <li key={t} className="rounded-lg border bg-card p-4 shadow-soft">
              <h3 className="font-bold text-forest">{t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{d}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page grid items-center gap-10 pb-14 md:grid-cols-2 lg:gap-16">
        <Photo name="cat-hortifruti" sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[4/3] w-full rounded-lg shadow-soft" />
        <div>
          <h2 className={h2}>Diferenciais da experiência Lume</h2>
          <ol className="mt-6 space-y-4">
            {highlights.map(([t, d], i) => (
              <li key={t} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                <span className="tabular mt-0.5 inline-flex size-7 items-center justify-center rounded-full bg-leaf/10 text-sm font-extrabold text-leaf">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-bold text-forest">{t}</h3>
                  <p className="text-sm text-muted-foreground">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="-mb-20 bg-forest py-14 text-center">
        <div className="container-page">
          <h2 className="text-3xl font-extrabold text-primary-foreground">Encontre o que faz parte do seu dia</h2>
          <Button asChild size="lg" className="mt-6 h-12 bg-cream px-7 text-base text-forest hover:bg-cream/90">
            <Link to="/catalogo">Explorar catálogo</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
