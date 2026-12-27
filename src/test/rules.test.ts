import { describe, expect, it } from "vitest";

import { siteConfig, type SiteConfig } from "@/config/site";
import { cartTotals, resolveCart } from "@/lib/cart";
import { emptyCheckoutForm, validateCheckout } from "@/lib/checkout";
import { discountPercent, formatBRL, normalizeQuantity } from "@/lib/format";
import { buildOrderMessage, buildWhatsAppUrl } from "@/lib/order-message";
import { productById } from "@/data/products";

const lines = resolveCart([
  { id: "banana-prata", qty: 1.5 }, // R$ 6,99/kg (antes R$ 8,49)
  { id: "arroz-1kg", qty: 2 }, // R$ 7,90
]);

describe("descontos", () => {
  it("arredonda o percentual para o inteiro mais próximo", () => {
    expect(discountPercent(699, 849)).toBe(18);
    expect(discountPercent(3990, 4990)).toBe(20);
  });
  it("não mostra desconto sem preço anterior maior", () => {
    expect(discountPercent(700)).toBe(0);
    expect(discountPercent(700, 700)).toBe(0);
  });
});

describe("quantidades", () => {
  it("vende por peso em passos de 0,5 kg e por unidade inteira", () => {
    const banana = productById("banana-prata");
    const arroz = productById("arroz-1kg");
    if (!banana || !arroz) throw new Error("produto ausente");
    expect(normalizeQuantity(banana, 0.7)).toBe(0.5);
    expect(normalizeQuantity(banana, 0)).toBe(0.5);
    expect(normalizeQuantity(arroz, 2.4)).toBe(2);
  });
});

describe("totais e frete", () => {
  it("soma os itens e a economia", () => {
    const t = cartTotals(lines, null);
    expect(t.subtotalCents).toBe(1049 + 1580);
    expect(t.savingsCents).toBe(225);
    expect(t.itemCount).toBe(2);
  });
  it("cobra R$ 8,00 na entrega e nada na retirada", () => {
    expect(cartTotals(lines, "entrega").totalCents).toBe(2629 + 800);
    expect(cartTotals(lines, "retirada").totalCents).toBe(2629);
  });
});

describe("troco", () => {
  const base = { ...emptyCheckoutForm, name: "Cliente Exemplo", phone: "(00) 00000-0000" };
  it("recusa troco menor que o total e aceita igual ou maior", () => {
    expect(validateCheckout({ ...base, change: "20,00" }, "retirada", "dinheiro", 2629).change).toBeDefined();
    expect(validateCheckout({ ...base, change: "26,29" }, "retirada", "dinheiro", 2629).change).toBeUndefined();
    expect(validateCheckout({ ...base, change: "50" }, "retirada", "dinheiro", 2629).change).toBeUndefined();
  });
  it("exige endereço só na entrega", () => {
    expect(validateCheckout(base, "retirada", "pix", 2629)).toEqual({});
    expect(validateCheckout(base, "entrega", "pix", 3429).cep).toBeDefined();
  });
});

describe("mensagem do pedido", () => {
  const msg = buildOrderMessage(lines, { customerName: "Cliente Exemplo", mode: "entrega", payment: "dinheiro", changeForCents: 5000, address: { street: "Rua Exemplo", number: "000", district: "Bairro", city: "Salvador", state: "BA" } });
  it("traz itens, frete, total e troco", () => {
    expect(msg).toContain("PEDIDO DE DEMONSTRAÇÃO");
    expect(msg).toContain(`1,5 kg x ${formatBRL(699)} = ${formatBRL(1049)}`);
    expect(msg).toContain(`Total estimado: ${formatBRL(3429)}`);
    expect(msg).toContain(`Troco para: ${formatBRL(5000)}`);
  });
  it("nunca inclui CPF, e-mail ou telefone", () => {
    expect(msg).not.toMatch(/cpf|e-mail|telefone|@|\(00\)/i);
  });
});

describe("link do WhatsApp", () => {
  it("não existe no modo demonstrativo nem sem número autorizado", () => {
    expect(buildWhatsAppUrl("oi")).toBeNull();
    const real: SiteConfig = { ...siteConfig, demoMode: false, whatsappNumber: "5571999990000", whatsappAuthorized: false };
    expect(buildWhatsAppUrl("oi", real)).toBeNull();
    expect(buildWhatsAppUrl("oi", { ...real, whatsappAuthorized: true })).toBe("https://wa.me/5571999990000?text=oi");
  });
});
