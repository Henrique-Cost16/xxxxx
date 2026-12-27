import { deliveryLabels, paymentLabels, siteConfig, type DeliveryMode, type PaymentMethod, type SiteConfig } from "@/config/site";
import { cartTotals, type CartLine } from "./cart";
import { formatBRL, formatQuantity } from "./format";

export interface OrderAddress {
  street: string;
  number: string;
  complement?: string;
  district: string;
  city: string;
  state: string;
}

export interface OrderDetails {
  customerName: string;
  mode: DeliveryMode;
  address?: OrderAddress;
  payment: PaymentMethod;
  /** Troco para quanto (centavos), só quando o pagamento é em dinheiro. */
  changeForCents?: number | null;
  notes?: string;
}

export function formatAddress(a: OrderAddress): string {
  const comp = a.complement?.trim() ? `, ${a.complement.trim()}` : "";
  return `${a.street}, ${a.number}${comp} - ${a.district}, ${a.city}/${a.state}`;
}

/**
 * Única função que monta o texto do pedido.
 * Nunca inclui CPF, e-mail, telefone ou dados de pagamento.
 */
export function buildOrderMessage(lines: CartLine[], order: OrderDetails, config: SiteConfig = siteConfig): string {
  const demo = config.demoMode;
  const totals = cartTotals(lines, order.mode);
  const out: string[] = [];

  out.push(`${demo ? "PEDIDO DE DEMONSTRAÇÃO" : "SOLICITAÇÃO DE PEDIDO"} - ${config.brand.name.toUpperCase()}`, "");
  out.push(`Cliente: ${order.customerName}`);
  out.push(`Modalidade: ${deliveryLabels[order.mode]}`);
  if (order.mode === "entrega" && order.address) {
    out.push(`${demo ? "Endereço ilustrativo" : "Endereço"}: ${formatAddress(order.address)}`);
  }
  out.push("", "ITENS");
  lines.forEach((l, i) => {
    out.push(`${i + 1}. ${l.product.name}`);
    out.push(`   ${formatQuantity(l.product, l.qty)} x ${formatBRL(l.product.priceCents)} = ${formatBRL(l.lineCents)}`);
  });
  out.push("", `Subtotal: ${formatBRL(totals.subtotalCents)}`);
  if (totals.shippingCents === null) {
    out.push("Frete: a combinar", `Total dos produtos: ${formatBRL(totals.subtotalCents)}`);
  } else {
    out.push(`${demo ? "Frete ilustrativo" : "Frete estimado"}: ${formatBRL(totals.shippingCents)}`);
    out.push(`Total estimado: ${formatBRL(totals.totalCents)}`);
  }
  out.push("", `Pagamento pretendido: ${paymentLabels[order.payment].short}`);
  if (order.payment === "dinheiro" && order.changeForCents) {
    out.push(`Troco para: ${formatBRL(order.changeForCents)}`);
  }
  if (order.notes?.trim()) out.push(`Observações: ${order.notes.trim()}`);
  out.push(
    "",
    demo
      ? "Simulação de portfólio. Nenhum pedido ou pagamento real foi realizado."
      : "Solicitação de pedido. Aguardo a confirmação de disponibilidade, valores e pagamento.",
  );
  return out.join("\n");
}

/**
 * Link do WhatsApp. Devolve null (nenhuma chamada externa) enquanto o site estiver em modo
 * demonstrativo ou sem um número real, autorizado e com DDI + DDD.
 */
export function buildWhatsAppUrl(message: string, config: SiteConfig = siteConfig): string | null {
  if (config.demoMode || !config.whatsappAuthorized || !config.whatsappNumber) return null;
  const digits = config.whatsappNumber.replace(/\D/g, "");
  if (digits.length < 12 || digits.length > 13 || /^0+$/.test(digits) || digits.startsWith("00")) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const canSendOrders = (config: SiteConfig = siteConfig): boolean => buildWhatsAppUrl("teste", config) !== null;

/** Texto simples da lista de compras, para o botão "Copiar lista". */
export function buildShoppingList(lines: CartLine[], config: SiteConfig = siteConfig): string {
  const totals = cartTotals(lines, null);
  return [
    `LISTA DE COMPRAS - ${config.brand.name.toUpperCase()}${config.demoMode ? " (demonstração)" : ""}`,
    "",
    ...lines.map((l) => `- ${l.product.name}: ${formatQuantity(l.product, l.qty)} = ${formatBRL(l.lineCents)}`),
    "",
    `Subtotal: ${formatBRL(totals.subtotalCents)}`,
  ].join("\n");
}
