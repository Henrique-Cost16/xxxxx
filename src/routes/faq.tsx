import { createFileRoute, Link } from "@tanstack/react-router";

import { DemoTag, PageHeader } from "@/components/site/bits";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const title = "Perguntas frequentes — Empório Lume (demonstração)";
const description = "Respostas sobre o catálogo, o carrinho, a simulação de pedido e a natureza demonstrativa do Empório Lume.";

export const Route = createFileRoute("/faq")({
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

const faqs = [
  ["Como funciona o catálogo?", "O catálogo reúne produtos de exemplo organizados por categoria. Você pode buscar por nome, filtrar por categoria, preço e ofertas e ordenar os resultados."],
  ["Como funciona o carrinho e a finalização de pedido?", "Ao adicionar produtos, eles entram em uma lista compartilhada por todo o site. No carrinho você ajusta quantidades e confere o subtotal antes de seguir para a finalização."],
  ["A simulação envia uma mensagem de verdade?", "Não. Nenhuma mensagem é enviada, nenhum pedido é registrado e a loja fictícia não recebe nada."],
  ["Como seria o envio pelo WhatsApp na versão comercial?", "Com um número real e autorizado configurado, o site abriria uma conversa com o texto do pedido para o próprio cliente revisar e enviar. O pedido é uma solicitação, não uma confirmação de compra."],
  ["Posso pagar pelo site?", "Não. O site não processa pagamentos nem pede dados de cartão. A forma de pagamento é só uma preferência indicada."],
  ["Como funciona a escolha entre entrega e retirada?", "Na demonstração, a entrega soma um frete ilustrativo de R$ 8,00 e a retirada não tem frete. Não existe loja em endereço real."],
  ["Por que os contatos e os dados de exemplo não funcionam?", "Porque são deliberadamente fictícios: e-mails terminados em .invalid, telefones com DDD 00 e CEP de zeros, para não levar a pessoas ou lugares reais."],
  ["Como pesquisar produtos?", "Use o campo de pesquisa no topo do site ou a busca dentro do catálogo."],
  ["Como consultar as ofertas?", "A página Ofertas lista automaticamente os produtos com preço promocional de exemplo."],
  ["Posso alterar as quantidades?", "Sim, no próprio card do produto e no carrinho. Itens vendidos por peso variam de meio em meio quilo."],
  ["Os preços exibidos são reais?", "Não. Todos os produtos, preços e descontos são exemplos."],
  ["Como funciona o atendimento em uma versão comercial?", "A loja responderia pelo canal autorizado, confirmando disponibilidade, frete, valor final e pagamento. Aqui não há operação comercial, cadastro de cliente nem publicação de avaliações."],
] as const;

function Page() {
  return (
    <>
      <PageHeader eyebrow="Ajuda" title="Perguntas frequentes">
        <DemoTag>Site demonstrativo • Marca e informações fictícias</DemoTag>
      </PageHeader>
      <div className="container-page max-w-3xl py-10">
        <Accordion type="single" collapsible>
          {faqs.map(([q, a], i) => (
            <AccordionItem key={q} value={`q${i}`}>
              <AccordionTrigger className="text-left text-base font-bold">{q}</AccordionTrigger>
              <AccordionContent className="text-base leading-relaxed text-foreground/85">{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <Button asChild className="mt-8"><Link to="/catalogo">Explorar catálogo</Link></Button>
      </div>
    </>
  );
}
