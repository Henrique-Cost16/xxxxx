import { createFileRoute, Link } from "@tanstack/react-router";
import { Banknote, CreditCard, QrCode, Store, Truck, Wand2 } from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import { toast } from "sonner";

import { DemoTag, PageHeader } from "@/components/site/bits";
import { CopyButton } from "@/components/site/CopyButton";
import { OrderSummary } from "@/components/site/OrderSummary";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import {
  deliveryLabels,
  demoCheckoutData,
  paymentLabels,
  siteConfig,
  type DeliveryMode,
  type PaymentMethod,
} from "@/config/site";
import { useCart } from "@/context/cart";
import { cartTotals } from "@/lib/cart";
import { emptyCheckoutForm, validateCheckout, type CheckoutErrors, type CheckoutForm } from "@/lib/checkout";
import { formatBRL, formatQuantity, parseBRLToCents } from "@/lib/format";
import { buildOrderMessage, buildWhatsAppUrl, formatAddress, type OrderDetails } from "@/lib/order-message";
import { cn } from "@/lib/utils";

const title = "Finalizar pedido — Empório Lume (demonstração)";
const description =
  "Simulação de finalização de pedido do Empório Lume. Nenhuma informação é enviada e nenhum pagamento é cobrado.";

export const Route = createFileRoute("/finalizar-pedido")({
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
  component: CheckoutPage,
});

const steps = [
  { id: "passo-dados", label: "Dados do pedido" },
  { id: "passo-entrega", label: "Entrega ou retirada" },
  { id: "passo-pagamento", label: "Forma de pagamento" },
  { id: "passo-conferencia", label: "Conferência e envio" },
] as const;

const deliveryIcons = { entrega: Truck, retirada: Store } as const;
const deliveryTitles: Record<DeliveryMode, string> = {
  entrega: "Entrega no endereço",
  retirada: "Retirada no estabelecimento",
};
const paymentIcons = { pix: QrCode, cartao: CreditCard, dinheiro: Banknote } as const;

const box = "rounded-lg border bg-card p-5 shadow-soft sm:p-6";

function Field({
  label,
  optional,
  error,
  hint,
  className,
  children,
}: {
  label: string;
  optional?: boolean;
  error?: string | undefined;
  hint?: string;
  className?: string;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby": string | undefined }) => ReactNode;
}) {
  const id = useId();
  const describedBy = error ? `${id}-erro` : hint ? `${id}-dica` : undefined;
  return (
    <div className={cn("min-w-0", className)}>
      <Label htmlFor={id} className="mb-1.5 block font-semibold">
        {label}
        {optional ? <span className="font-normal text-muted-foreground"> (opcional)</span> : null}
      </Label>
      {children({ id, "aria-invalid": Boolean(error), "aria-describedby": describedBy })}
      {error ? (
        <p id={`${id}-erro`} className="mt-1 text-sm font-medium text-destructive">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-dica`} className="mt-1 text-xs text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

function StepSection({ n, id, title: heading, children }: { n: number; id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={cn(box, "scroll-mt-36")}>
      <h2 id={`${id}-h`} className="flex items-center gap-3 text-lg font-bold text-forest">
        <span className="tabular inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-forest text-sm text-primary-foreground">
          {n}
        </span>
        {heading}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function CheckoutPage() {
  const { lines, ready } = useCart();
  const { demoMode, features, delivery, payments } = siteConfig;
  // Tudo abaixo vive só na memória desta página: nada é salvo no navegador nem enviado.
  const [form, setForm] = useState<CheckoutForm>(emptyCheckoutForm);
  const [mode, setMode] = useState<DeliveryMode>(delivery.modes[0] ?? "retirada");
  const [payment, setPayment] = useState<PaymentMethod>(payments[0] ?? "pix");
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [preview, setPreview] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  if (!ready) {
    return (
      <p className="container-page py-24 text-center text-muted-foreground" role="status">
        Carregando sua lista…
      </p>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="container-page py-24 text-center">
        <h1 className="text-2xl font-extrabold text-forest">Sua lista está vazia</h1>
        <p className="mt-2 text-muted-foreground">Adicione produtos antes de finalizar um pedido.</p>
        <Button asChild size="lg" className="mt-6">
          <Link to="/catalogo">Explorar catálogo</Link>
        </Button>
      </div>
    );
  }

  const totals = cartTotals(lines, mode);
  const set = (key: keyof CheckoutForm) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const fillExample = () => {
    const d = demoCheckoutData;
    setForm({
      name: d.name,
      phone: d.phone,
      email: d.email,
      notes: d.notes,
      cep: d.address.cep,
      street: d.address.street,
      number: d.address.number,
      complement: d.address.complement,
      district: d.address.district,
      city: d.address.city,
      state: d.address.state,
      reference: d.address.reference,
      change: "",
    });
    setErrors({});
    toast.success("Formulário preenchido com dados de exemplo");
  };

  const address = {
    street: form.street,
    number: form.number,
    complement: form.complement,
    district: form.district,
    city: form.city,
    state: form.state.toUpperCase(),
  };
  const changeCents = payment === "dinheiro" && form.change.trim() ? parseBRLToCents(form.change) : null;

  // Na demonstração, a mensagem usa sempre os dados fictícios de exemplo, nunca o que foi digitado.
  const order: OrderDetails = demoMode
    ? { customerName: demoCheckoutData.name, mode, address: demoCheckoutData.address, payment, changeForCents: changeCents, notes: demoCheckoutData.notes }
    : { customerName: form.name.trim(), mode, address, payment, changeForCents: changeCents, notes: form.notes };
  const message = buildOrderMessage(lines, order);
  const whatsappUrl = buildWhatsAppUrl(message);

  const submit = () => {
    const found = validateCheckout(form, mode, payment, totals.totalCents);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      toast.error("Confira os campos destacados antes de continuar.");
      requestAnimationFrame(() => document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    setConfirmed(false);
    setPreview(true);
  };

  const review: [string, string][] = [
    ["Modalidade", deliveryTitles[mode]],
    ...(mode === "entrega"
      ? ([["Endereço", form.street.trim() ? formatAddress(address) : "A preencher"]] satisfies [string, string][])
      : ([["Retirada", demoMode ? "Retirada demonstrativa • Horário a combinar" : "Horário a combinar com a loja"]] satisfies [string, string][])),
    ["Pagamento pretendido", paymentLabels[payment].short + (changeCents ? ` · troco para ${formatBRL(changeCents)}` : "")],
    ["Observações", form.notes.trim() || "Nenhuma"],
  ];

  return (
    <>
      <PageHeader
        eyebrow="Finalizar pedido"
        title="Finalize seu pedido"
        description="Informe os dados, escolha entrega ou retirada e a forma de pagamento. Você confere tudo antes de enviar."
      >
        {demoMode ? <DemoTag>Simulação de pedido • Nenhum envio ou cobrança</DemoTag> : null}
      </PageHeader>

      <div className="container-page py-8 lg:py-10">
        <nav aria-label="Etapas do pedido" className="mb-6">
          <ol className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="flex h-full items-center gap-2 rounded-md border bg-card px-3 py-2 font-semibold text-forest hover:bg-cream"
                >
                  <span className="tabular text-amber-deep">{i + 1}.</span>
                  <span className="min-w-0">{s.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-10">
          <div className="min-w-0 space-y-6">
            {demoMode ? (
              <div className="rounded-lg border border-amber/40 bg-amber/10 p-4 sm:flex sm:items-center sm:justify-between sm:gap-4">
                <p className="text-sm font-medium leading-relaxed text-foreground">
                  Simulação de pedido. Utilize apenas dados fictícios. Nenhuma informação será enviada à loja e nenhum
                  pagamento será cobrado.
                </p>
                <Button type="button" variant="outline" className="mt-3 shrink-0 bg-background sm:mt-0" onClick={fillExample}>
                  <Wand2 aria-hidden="true" /> Preencher com dados de exemplo
                </Button>
              </div>
            ) : null}

            <StepSection n={1} id="passo-dados" title="Dados do pedido">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Nome completo" error={errors.name} className="sm:col-span-2">
                  {(p) => <Input {...p} className="h-11" autoComplete="off" value={form.name} onChange={set("name")} />}
                </Field>
                <Field label="Telefone/WhatsApp" error={errors.phone} hint="Com DDD.">
                  {(p) => <Input {...p} className="h-11" inputMode="tel" autoComplete="off" value={form.phone} onChange={set("phone")} />}
                </Field>
                <Field label="E-mail" optional error={errors.email}>
                  {(p) => <Input {...p} className="h-11" type="email" autoComplete="off" value={form.email} onChange={set("email")} />}
                </Field>
                {features.showCpfField ? (
                  <Field
                    label="CPF para nota fiscal"
                    hint={
                      demoMode
                        ? "Campo ilustrativo e somente leitura. O exemplo é inválido de propósito e não entra no pedido."
                        : "Informado apenas à loja, pelo canal fiscal adequado. Não entra na mensagem do pedido."
                    }
                    className="sm:col-span-2"
                  >
                    {(p) => <Input {...p} className="h-11 bg-muted sm:max-w-xs" readOnly value={demoCheckoutData.cpf} />}
                  </Field>
                ) : null}
                <Field label="Observações sobre o pedido" optional error={errors.notes} className="sm:col-span-2">
                  {(p) => <Textarea {...p} rows={3} maxLength={300} value={form.notes} onChange={set("notes")} />}
                </Field>
              </div>
            </StepSection>

            <StepSection n={2} id="passo-entrega" title="Entrega ou retirada">
              <RadioGroup
                value={mode}
                onValueChange={(v) => setMode(v as DeliveryMode)}
                aria-label="Modalidade"
                className="grid gap-3 sm:grid-cols-2"
              >
                {delivery.modes.map((m) => {
                  const Icon = deliveryIcons[m];
                  const cents = delivery.shippingCents[m];
                  return (
                    <Label
                      key={m}
                      htmlFor={`modo-${m}`}
                      className={cn(
                        "flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors",
                        mode === m ? "border-leaf bg-leaf/5" : "hover:bg-cream",
                      )}
                    >
                      <RadioGroupItem value={m} id={`modo-${m}`} className="mt-0.5" />
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2 font-bold text-forest">
                          <Icon className="size-4 shrink-0" aria-hidden="true" /> {deliveryTitles[m]}
                        </span>
                        <span className="tabular mt-1 block text-sm font-normal text-muted-foreground">
                          {cents === null
                            ? "Frete a combinar"
                            : `${demoMode ? "Frete demonstrativo" : "Frete estimado"}: ${formatBRL(cents)}`}
                        </span>
                      </span>
                    </Label>
                  );
                })}
              </RadioGroup>

              {mode === "entrega" ? (
                <div className="mt-5 grid gap-4 sm:grid-cols-6">
                  <Field label="CEP" error={errors.cep} className="sm:col-span-2">
                    {(p) => <Input {...p} className="h-11" inputMode="numeric" autoComplete="off" value={form.cep} onChange={set("cep")} />}
                  </Field>
                  <Field label="Rua/avenida" error={errors.street} className="sm:col-span-4">
                    {(p) => <Input {...p} className="h-11" autoComplete="off" value={form.street} onChange={set("street")} />}
                  </Field>
                  <Field label="Número" error={errors.number} className="sm:col-span-2">
                    {(p) => <Input {...p} className="h-11" autoComplete="off" value={form.number} onChange={set("number")} />}
                  </Field>
                  <Field label="Complemento" optional className="sm:col-span-4">
                    {(p) => <Input {...p} className="h-11" autoComplete="off" value={form.complement} onChange={set("complement")} />}
                  </Field>
                  <Field label="Bairro" error={errors.district} className="sm:col-span-3">
                    {(p) => <Input {...p} className="h-11" autoComplete="off" value={form.district} onChange={set("district")} />}
                  </Field>
                  <Field label="Cidade" error={errors.city} className="sm:col-span-2">
                    {(p) => <Input {...p} className="h-11" autoComplete="off" value={form.city} onChange={set("city")} />}
                  </Field>
                  <Field label="Estado/UF" error={errors.state} className="sm:col-span-1">
                    {(p) => <Input {...p} className="h-11 uppercase" maxLength={2} autoComplete="off" value={form.state} onChange={set("state")} />}
                  </Field>
                  <Field label="Referência" optional className="sm:col-span-6">
                    {(p) => <Input {...p} className="h-11" autoComplete="off" value={form.reference} onChange={set("reference")} />}
                  </Field>
                </div>
              ) : (
                <p className="mt-5 rounded-md bg-cream px-4 py-3 text-sm font-semibold text-forest">
                  {demoMode ? "Retirada demonstrativa • Horário a combinar" : "Retirada na loja • Horário a combinar"}
                </p>
              )}
            </StepSection>

            <StepSection n={3} id="passo-pagamento" title="Forma de pagamento">
              <RadioGroup
                value={payment}
                onValueChange={(v) => setPayment(v as PaymentMethod)}
                aria-label="Forma de pagamento"
                className="grid gap-3"
              >
                {payments.map((m) => {
                  const Icon = paymentIcons[m];
                  return (
                    <Label
                      key={m}
                      htmlFor={`pag-${m}`}
                      className={cn(
                        "flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors",
                        payment === m ? "border-leaf bg-leaf/5" : "hover:bg-cream",
                      )}
                    >
                      <RadioGroupItem value={m} id={`pag-${m}`} className="mt-0.5" />
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2 font-bold text-forest">
                          <Icon className="size-4 shrink-0" aria-hidden="true" /> {paymentLabels[m].title}
                        </span>
                        <span className="mt-1 block text-sm font-normal text-muted-foreground">{paymentLabels[m].hint}</span>
                      </span>
                    </Label>
                  );
                })}
              </RadioGroup>
              {payment === "dinheiro" ? (
                <Field
                  label="Precisa de troco para quanto?"
                  optional
                  error={errors.change}
                  hint={`Total estimado: ${formatBRL(totals.totalCents)}.`}
                  className="mt-4 sm:max-w-xs"
                >
                  {(p) => <Input {...p} className="h-11" inputMode="decimal" placeholder="Ex.: 100,00" value={form.change} onChange={set("change")} />}
                </Field>
              ) : null}
              <p className="mt-4 text-sm text-muted-foreground">
                {demoMode
                  ? "Preferência ilustrativa. O site não gera Pix, não pede dados de cartão e não cobra nada."
                  : "Você só indica a preferência. A loja confirma o valor final e o pagamento no atendimento."}
              </p>
            </StepSection>

            <StepSection n={4} id="passo-conferencia" title="Conferência e envio">
              <div className="overflow-x-auto rounded-md border">
                <table className="w-full min-w-[26rem] text-sm">
                  <caption className="sr-only">Itens do pedido</caption>
                  <thead className="bg-cream text-left text-xs uppercase tracking-wider text-muted-foreground">
                    <tr>
                      <th scope="col" className="px-3 py-2.5">Item</th>
                      <th scope="col" className="px-3 py-2.5">Quantidade</th>
                      <th scope="col" className="px-3 py-2.5 text-right">Preço unitário</th>
                      <th scope="col" className="px-3 py-2.5 text-right">Valor</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lines.map((l) => (
                      <tr key={l.product.id} className="border-t">
                        <th scope="row" className="px-3 py-2.5 text-left font-semibold">{l.product.name}</th>
                        <td className="tabular px-3 py-2.5">{formatQuantity(l.product, l.qty)}</td>
                        <td className="tabular px-3 py-2.5 text-right">
                          {formatBRL(l.product.priceCents)}
                          {l.product.unit === "kg" ? "/kg" : ""}
                        </td>
                        <td className="tabular px-3 py-2.5 text-right font-semibold">{formatBRL(l.lineCents)}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="tabular border-t bg-cream/60">
                    <tr>
                      <th scope="row" colSpan={3} className="px-3 py-2 text-right font-medium">Subtotal</th>
                      <td className="px-3 py-2 text-right">{formatBRL(totals.subtotalCents)}</td>
                    </tr>
                    <tr>
                      <th scope="row" colSpan={3} className="px-3 py-2 text-right font-medium">
                        {demoMode ? "Frete demonstrativo" : "Frete estimado"}
                      </th>
                      <td className="px-3 py-2 text-right">
                        {totals.shippingCents === null ? "A combinar" : formatBRL(totals.shippingCents)}
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" colSpan={3} className="px-3 py-2 text-right font-bold">
                        {totals.shippingCents === null ? "Total dos produtos" : "Total estimado"}
                      </th>
                      <td className="px-3 py-2 text-right text-base font-extrabold text-forest">{formatBRL(totals.totalCents)}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
              <dl className="mt-5 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
                {review.map(([k, v]) => (
                  <div key={k} className="min-w-0">
                    <dt className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{k}</dt>
                    <dd className="mt-0.5 break-words">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-sm text-muted-foreground">
                Uma solicitação pelo WhatsApp não significa que a compra foi aceita: a loja ainda confirmaria
                disponibilidade, frete, valores e pagamento.
              </p>
              <p className="mt-2 text-sm">
                <Link to="/carrinho" className="font-semibold text-leaf underline underline-offset-4">
                  Voltar ao carrinho para editar os itens
                </Link>
              </p>
            </StepSection>
          </div>

          <aside className={cn(box, "lg:sticky lg:top-32 lg:self-start")} aria-labelledby="h-resumo">
            <h2 id="h-resumo" className="mb-4 text-lg font-bold text-forest">
              Resumo do pedido
            </h2>
            <ul className="mb-4 space-y-1.5 border-b pb-4 text-sm">
              {lines.map((l) => (
                <li key={l.product.id} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3">
                  <span className="min-w-0 truncate">
                    {l.product.name} <span className="text-muted-foreground">· {formatQuantity(l.product, l.qty)}</span>
                  </span>
                  <span className="tabular font-semibold">{formatBRL(l.lineCents)}</span>
                </li>
              ))}
            </ul>
            <OrderSummary lines={lines} mode={mode} />
            <Button type="button" size="lg" className="mt-5 h-12 w-full text-base" onClick={submit}>
              {demoMode || !whatsappUrl ? "Simular envio ao WhatsApp" : "Enviar pedido pelo WhatsApp"}
            </Button>
            <Button asChild variant="outline" className="mt-2 w-full">
              <Link to="/carrinho">Voltar ao carrinho</Link>
            </Button>
          </aside>
        </div>
      </div>

      <Dialog open={preview} onOpenChange={setPreview}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
          <DialogHeader>
            <DialogTitle className="text-forest">
              {whatsappUrl ? "Confira a mensagem do pedido" : "Simulação preparada. Nenhuma mensagem foi enviada"}
            </DialogTitle>
            <DialogDescription>
              {whatsappUrl
                ? "Ao continuar, o WhatsApp abre com esta mensagem para você revisar e enviar. O pedido só vale depois da confirmação da loja."
                : "Esta é a prévia do texto que seria levado ao WhatsApp. A prévia usa os dados fictícios de exemplo, e não o que foi digitado no formulário."}
            </DialogDescription>
          </DialogHeader>
          <pre className="max-h-[45vh] overflow-auto whitespace-pre-wrap rounded-md border bg-cream p-4 text-sm leading-relaxed">
            {message}
          </pre>
          {whatsappUrl ? (
            <div className="flex items-start gap-2.5">
              <Checkbox id="confirmo" checked={confirmed} onCheckedChange={(v) => setConfirmed(v === true)} className="mt-0.5" />
              <Label htmlFor="confirmo" className="cursor-pointer leading-snug">
                Conferi a mensagem e quero abrir o WhatsApp para enviá-la à loja.
              </Label>
            </div>
          ) : null}
          <div className="flex flex-wrap gap-2">
            {whatsappUrl ? (
              <Button asChild={confirmed} disabled={!confirmed}>
                {confirmed ? (
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    Abrir o WhatsApp
                  </a>
                ) : (
                  "Abrir o WhatsApp"
                )}
              </Button>
            ) : null}
            <CopyButton
              variant={whatsappUrl ? "outline" : "default"}
              label={whatsappUrl ? "Copiar pedido" : "Copiar pedido de exemplo"}
              copiedLabel="Pedido copiado"
              getText={() => message}
            />
            <Button asChild variant="outline">
              <Link to="/carrinho">Voltar ao carrinho</Link>
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
