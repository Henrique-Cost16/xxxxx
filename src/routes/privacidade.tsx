import { createFileRoute, Link } from "@tanstack/react-router";

import { DemoTag, PageHeader } from "@/components/site/bits";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart";

const title = "Política de privacidade — Empório Lume (demonstração)";
const description = "Como este site demonstrativo trata dados: só a lista de compras fica no navegador e nada é enviado.";

export const Route = createFileRoute("/privacidade")({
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
  const { clear, count } = useCart();
  return (
    <>
      <PageHeader eyebrow="Privacidade" title="Política de privacidade">
        <DemoTag>Site demonstrativo • Marca e informações fictícias</DemoTag>
      </PageHeader>
      <div className="container-page max-w-3xl space-y-4 py-10 leading-relaxed">
        <p>Este é um modelo de portfólio. Não existe operação comercial, pedido real ou processamento de pagamento.</p>
        <h2 className="pt-4 text-xl font-bold text-forest">O que fica no seu navegador</h2>
        <p>Somente os itens da lista de compras (identificador do produto e quantidade) são gravados no seu navegador, para que a lista continue disponível entre as páginas. Nenhum dado pessoal é gravado.</p>
        <h2 className="pt-4 text-xl font-bold text-forest">Formulários</h2>
        <p>Dados digitados em formulários (finalização de pedido e contato) são temporários, ficam apenas na página aberta e não são salvos nem encaminhados a ninguém. Use apenas dados fictícios. O campo de CPF é somente leitura e nunca entra no texto do pedido.</p>
        <h2 className="pt-4 text-xl font-bold text-forest">Cookies e rastreadores</h2>
        <p>O site não usa cookies de publicidade, ferramentas de análise de audiência nem rastreadores.</p>
        <h2 className="pt-4 text-xl font-bold text-forest">Serviços de terceiros</h2>
        <p>Nenhuma mensagem é enviada por WhatsApp, e-mail ou telefone enquanto o site estiver em modo demonstrativo. As fontes do site e as fotografias são carregadas de servidores externos, que podem registrar dados técnicos de acesso, como o endereço IP.</p>
        <h2 className="pt-4 text-xl font-bold text-forest">Como apagar seus dados</h2>
        <p>Use o botão abaixo para apagar a lista de compras guardada neste navegador. Não há mais nada armazenado.</p>
        <h2 className="pt-4 text-xl font-bold text-forest">Versão comercial</h2>
        <p>Em uma versão comercial, esta página deve ser substituída pela política real da loja, com responsável pelos dados, finalidades e canal de atendimento, antes de qualquer coleta ou envio de dados.</p>
        <Button variant="outline" onClick={clear} disabled={count === 0}>
          {count === 0 ? "Lista de compras vazia" : "Limpar minha lista de compras"}
        </Button>
        <p><Link to="/catalogo" className="font-semibold text-leaf underline underline-offset-4">Voltar ao catálogo</Link></p>
      </div>
    </>
  );
}
