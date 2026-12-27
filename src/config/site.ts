/**
 * Configuração central da marca e das regras comerciais.
 *
 * ATENÇÃO: enquanto `demoMode` for true, tudo aqui é FICTÍCIO e nenhuma ação
 * externa (WhatsApp, e-mail, telefone) é disparada. Só desative o modo
 * demonstrativo depois de substituir e validar TODOS os dados abaixo
 * (veja o README, seção "Do modelo demonstrativo ao site comercial").
 */

export type DeliveryMode = "entrega" | "retirada";
export type PaymentMethod = "pix" | "cartao" | "dinheiro";

export interface SiteConfig {
  demoMode: boolean;
  brand: { name: string; slogan: string; description: string; referenceCity: string };
  /** Número real e autorizado da loja, só dígitos, com DDI e DDD (ex.: "5571999990000"). */
  whatsappNumber: string | null;
  /** Confirmação explícita de que o número acima foi autorizado pelo estabelecimento. */
  whatsappAuthorized: boolean;
  contact: {
    emailGeneral: string;
    emailSupport: string;
    phone: string;
    whatsappDisplay: string;
    addressLine: string;
    city: string;
    postalCode: string;
  };
  hours: { label: string; value: string }[];
  delivery: {
    modes: DeliveryMode[];
    /** Frete em centavos. Use `null` para exibir "Frete a combinar" (versão comercial sem regra definida). */
    shippingCents: Record<DeliveryMode, number | null>;
  };
  payments: PaymentMethod[];
  features: {
    /** Oculta toda a área de avaliações (home, menu e página) até existirem depoimentos legítimos. */
    showReviews: boolean;
    /** Campo de CPF no checkout. Na demonstração é só leitura e nunca sai do navegador. */
    showCpfField: boolean;
    /** Formulário de contato. Na demonstração não envia nada. */
    showContactForm: boolean;
  };
  seo: {
    /** Mantém "noindex" enquanto o site for uma demonstração. */
    allowIndexing: boolean;
  };
}

export const siteConfig: SiteConfig = {
  demoMode: true,
  brand: {
    name: "Empório Lume",
    slogan: "Qualidade que faz parte do seu dia.",
    description:
      "Catálogo demonstrativo de um empório contemporâneo: alimentos, bebidas não alcoólicas e produtos para o cotidiano.",
    referenceCity: "Salvador, BA",
  },
  whatsappNumber: null,
  whatsappAuthorized: false,
  contact: {
    emailGeneral: "contato@emporiolume.invalid",
    emailSupport: "atendimento@emporiolume.invalid",
    phone: "(00) 0000-0000",
    whatsappDisplay: "(00) 00000-0000",
    addressLine: "Rua Modelo Fictícia, nº 000 - Bairro Demonstrativo",
    city: "Salvador, BA",
    postalCode: "00000-000",
  },
  hours: [
    { label: "Segunda a sexta", value: "08h às 20h" },
    { label: "Sábado", value: "08h às 18h" },
    { label: "Domingo", value: "08h às 13h" },
  ],
  delivery: {
    modes: ["entrega", "retirada"],
    shippingCents: { entrega: 800, retirada: 0 },
  },
  payments: ["pix", "cartao", "dinheiro"],
  features: {
    showReviews: true,
    showCpfField: true,
    showContactForm: true,
  },
  seo: { allowIndexing: false },
};

export const deliveryLabels: Record<DeliveryMode, string> = {
  entrega: "Entrega",
  retirada: "Retirada",
};

export const paymentLabels: Record<PaymentMethod, { title: string; short: string; hint: string }> = {
  pix: {
    title: "Pix após confirmação pela loja",
    short: "Pix após confirmação",
    hint: "A chave só seria informada pela loja depois de confirmar o pedido.",
  },
  cartao: {
    title: "Cartão na entrega/retirada",
    short: "Cartão na entrega/retirada",
    hint: "Nenhum dado de cartão é pedido neste site.",
  },
  dinheiro: {
    title: "Dinheiro na entrega/retirada",
    short: "Dinheiro na entrega/retirada",
    hint: "Você pode indicar se precisa de troco.",
  },
};

/** Dados de exemplo usados pelo botão "Preencher com dados de exemplo" e na prévia demonstrativa. */
export const demoCheckoutData = {
  name: "Cliente Exemplo",
  phone: "(00) 00000-0000",
  email: "cliente@exemplo.invalid",
  cpf: "000.000.000-00",
  notes: "Separar os produtos em uma única sacola.",
  address: {
    cep: "00000-000",
    street: "Rua Exemplo Fictício",
    number: "000",
    complement: "Apto. Modelo",
    district: "Bairro Demonstrativo",
    city: "Salvador",
    state: "BA",
    reference: "Endereço fictício, não corresponde a um local de entrega.",
  },
} as const;

export const demoContactData = {
  name: "Visitante Exemplo",
  email: "visitante@exemplo.invalid",
  subject: "Dúvida sobre o catálogo",
  message: "Olá! Esta é uma mensagem de exemplo para demonstrar o formulário de contato.",
} as const;
