import type { DeliveryMode, PaymentMethod } from "@/config/site";
import { formatBRL, parseBRLToCents } from "./format";

/** Campos do checkout. Ficam só no estado da página: nunca são salvos nem enviados. */
export interface CheckoutForm {
  name: string;
  phone: string;
  email: string;
  notes: string;
  cep: string;
  street: string;
  number: string;
  complement: string;
  district: string;
  city: string;
  state: string;
  reference: string;
  /** "Precisa de troco para quanto?" (texto livre, ex.: "50,00"). */
  change: string;
}

export const emptyCheckoutForm: CheckoutForm = {
  name: "",
  phone: "",
  email: "",
  notes: "",
  cep: "",
  street: "",
  number: "",
  complement: "",
  district: "",
  city: "",
  state: "",
  reference: "",
  change: "",
};

export type CheckoutErrors = Partial<Record<keyof CheckoutForm, string>>;

const digits = (s: string) => s.replace(/\D/g, "");

/** Valida os dados do pedido. Os dados de exemplo (DDD 00, CEP de zeros) são aceitos de propósito. */
export function validateCheckout(
  f: CheckoutForm,
  mode: DeliveryMode,
  payment: PaymentMethod,
  totalCents: number,
): CheckoutErrors {
  const e: CheckoutErrors = {};
  if (f.name.trim().length < 3) e.name = "Informe o nome completo.";
  const phone = digits(f.phone);
  if (phone.length < 10 || phone.length > 11) e.phone = "Informe o telefone com DDD.";
  if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "E-mail em formato inválido.";
  if (f.notes.length > 300) e.notes = "Use até 300 caracteres.";

  if (mode === "entrega") {
    if (digits(f.cep).length !== 8) e.cep = "Informe o CEP com 8 dígitos.";
    if (!f.street.trim()) e.street = "Informe a rua ou avenida.";
    if (!f.number.trim()) e.number = "Informe o número.";
    if (!f.district.trim()) e.district = "Informe o bairro.";
    if (!f.city.trim()) e.city = "Informe a cidade.";
    if (!/^[A-Za-z]{2}$/.test(f.state.trim())) e.state = "Use a sigla com 2 letras.";
  }

  if (payment === "dinheiro" && f.change.trim()) {
    const cents = parseBRLToCents(f.change);
    if (cents === null) e.change = "Informe um valor, por exemplo 50,00.";
    else if (cents < totalCents) e.change = `O valor precisa ser de pelo menos ${formatBRL(totalCents)} (total estimado).`;
  }
  return e;
}
