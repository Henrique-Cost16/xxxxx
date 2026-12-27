import { createFileRoute, Link } from "@tanstack/react-router";

import { DemoTag, PageHeader } from "@/components/site/bits";
import { Button } from "@/components/ui/button";
import { images } from "@/data/images";

const title = "Créditos das fotografias — Empório Lume (demonstração)";
const description = "Autoria e licenças das fotografias reais usadas neste site demonstrativo.";

export const Route = createFileRoute("/creditos")({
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

function Page() {
  const list = Object.entries(images);
  return (
    <>
      <PageHeader eyebrow="Fotografias" title="Créditos das fotografias" description="O site usa apenas fotografias reais com licença de uso; nenhuma imagem gerada por inteligência artificial.">
        <DemoTag>Fotos ilustrativas</DemoTag>
      </PageHeader>
      <div className="container-page max-w-3xl py-10">
        {list.length === 0 ? (
          <p className="text-muted-foreground">As fotografias ainda não foram adicionadas. Os espaços reservados do site aguardam substituição.</p>
        ) : (
          <ul className="space-y-2 text-sm">
            {list.map(([k, i]) => (
              <li key={k}>{i.credit.title} — {i.credit.author} ({i.credit.license}), via {i.credit.source}</li>
            ))}
          </ul>
        )}
        <Button asChild className="mt-8"><Link to="/catalogo">Explorar catálogo</Link></Button>
      </div>
    </>
  );
}
