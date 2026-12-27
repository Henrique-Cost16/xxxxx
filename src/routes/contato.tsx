import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, LifeBuoy, Mail, MapPin, Phone, Wand2 } from "lucide-react";
import { useState, type FormEvent } from "react";

import { DemoTag, PageHeader } from "@/components/site/bits";
import { CopyButton } from "@/components/site/CopyButton";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { demoContactData, siteConfig } from "@/config/site";
import { useCart } from "@/context/cart";
import { buildShoppingList } from "@/lib/order-message";

const title = "Contato — Empório Lume (demonstração)";
const description = "Contatos e horários ilustrativos do Empório Lume. Dados fictícios e não funcionais.";

export const Route = createFileRoute("/contato")({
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
  component: ContactPage,
});

const card = "rounded-lg border bg-card p-5 shadow-soft";
const emptyForm = { name: "", email: "", subject: "", message: "" };
type ContactForm = typeof emptyForm;

function HelpDialog() {
  const { lines } = useCart();
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Ajuda com meu pedido</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-forest">Ajuda com o pedido</DialogTitle>
          <DialogDescription>
            {siteConfig.demoMode
              ? "Nesta demonstração não existe atendimento real. Você pode copiar a sua lista de compras ou conferir os itens no carrinho."
              : "Copie a sua lista de compras para enviar pelo canal de atendimento da loja ou confira os itens no carrinho."}
          </DialogDescription>
        </DialogHeader>
        {lines.length === 0 ? (
          <p className="rounded-md bg-cream px-4 py-3 text-sm">Sua lista de compras está vazia no momento.</p>
        ) : (
          <pre className="max-h-56 overflow-auto whitespace-pre-wrap rounded-md border bg-cream p-3 text-sm">
            {buildShoppingList(lines)}
          </pre>
        )}
        <div className="flex flex-wrap gap-2">
          {lines.length > 0 ? (
            <CopyButton label="Copiar lista" copiedLabel="Lista copiada" getText={() => buildShoppingList(lines)} />
          ) : null}
          <Button asChild variant="outline">
            <Link to={lines.length > 0 ? "/carrinho" : "/catalogo"}>{lines.length > 0 ? "Ir para o carrinho" : "Explorar catálogo"}</Link>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function DemoContactForm() {
  const [form, setForm] = useState<ContactForm>(emptyForm);
  const [errors, setErrors] = useState<Partial<ContactForm>>({});
  const [done, setDone] = useState(false);
  const set = (k: keyof ContactForm) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setDone(false);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found: Partial<ContactForm> = {};
    if (form.name.trim().length < 3) found.name = "Informe o nome.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) found.email = "Informe um e-mail em formato válido.";
    if (!form.subject.trim()) found.subject = "Informe o assunto.";
    if (form.message.trim().length < 10) found.message = "Escreva uma mensagem com pelo menos 10 caracteres.";
    setErrors(found);
    // Nada é enviado: a mensagem fica apenas nesta página.
    setDone(Object.keys(found).length === 0);
  };

  const fields: { key: keyof ContactForm; label: string; type?: string }[] = [
    { key: "name", label: "Nome" },
    { key: "email", label: "E-mail", type: "email" },
    { key: "subject", label: "Assunto" },
  ];

  return (
    <section aria-labelledby="h-form" className={card}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 id="h-form" className="text-lg font-bold text-forest">
            Envie uma mensagem
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Formulário de demonstração: valida os campos, mas não envia nada. Use apenas dados fictícios.
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            setForm({ ...demoContactData });
            setErrors({});
            setDone(false);
          }}
        >
          <Wand2 aria-hidden="true" /> Preencher com dados de exemplo
        </Button>
      </div>
      <form onSubmit={submit} noValidate className="mt-5 grid gap-4 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.key} className={f.key === "subject" ? "sm:col-span-2" : undefined}>
            <Label htmlFor={`contato-${f.key}`} className="mb-1.5 block font-semibold">
              {f.label}
            </Label>
            <Input
              id={`contato-${f.key}`}
              type={f.type ?? "text"}
              className="h-11"
              autoComplete="off"
              value={form[f.key]}
              onChange={set(f.key)}
              aria-invalid={Boolean(errors[f.key])}
            />
            {errors[f.key] ? <p className="mt-1 text-sm font-medium text-destructive">{errors[f.key]}</p> : null}
          </div>
        ))}
        <div className="sm:col-span-2">
          <Label htmlFor="contato-message" className="mb-1.5 block font-semibold">
            Mensagem
          </Label>
          <Textarea id="contato-message" rows={5} maxLength={1000} value={form.message} onChange={set("message")} aria-invalid={Boolean(errors.message)} />
          {errors.message ? <p className="mt-1 text-sm font-medium text-destructive">{errors.message}</p> : null}
        </div>
        <div className="sm:col-span-2">
          <Button type="submit" size="lg">
            Preparar prévia da mensagem
          </Button>
        </div>
      </form>
      {done ? (
        <div role="status" className="mt-5 rounded-md border border-leaf/40 bg-leaf/5 p-4">
          <p className="font-bold text-forest">Prévia preparada; nenhum contato real realizado</p>
          <dl className="mt-3 space-y-1 text-sm">
            <div><dt className="inline font-semibold">De: </dt><dd className="inline break-words">{form.name} ({form.email})</dd></div>
            <div><dt className="inline font-semibold">Assunto: </dt><dd className="inline">{form.subject}</dd></div>
            <div><dt className="font-semibold">Mensagem:</dt><dd className="whitespace-pre-wrap break-words">{form.message}</dd></div>
          </dl>
        </div>
      ) : null}
    </section>
  );
}

function ContactPage() {
  const { contact, hours, demoMode, features } = siteConfig;
  const note = demoMode ? <p className="mt-3 text-xs font-semibold text-amber-deep">Contato fictício — não funcional</p> : null;
  return (
    <>
      <PageHeader
        eyebrow="Contato"
        title="Fale com o Empório Lume"
        description="Canais e horários de exemplo, para mostrar como ficaria a página de contato de uma loja."
      >
        {demoMode ? <DemoTag>Marca fictícia • Contato fictício — não funcional</DemoTag> : null}
      </PageHeader>

      <div className="container-page space-y-8 py-10">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <li className={card}>
            <Phone className="size-5 text-leaf" aria-hidden="true" />
            <h2 className="mt-3 font-bold text-forest">Telefone</h2>
            <p className="tabular mt-2 text-sm">{contact.phone}</p>
            <p className="tabular text-sm">WhatsApp: {contact.whatsappDisplay}</p>
            {note}
          </li>
          <li className={card}>
            <Mail className="size-5 text-leaf" aria-hidden="true" />
            <h2 className="mt-3 font-bold text-forest">E-mail</h2>
            <p className="mt-2 break-words text-sm">Geral: {contact.emailGeneral}</p>
            <p className="break-words text-sm">Atendimento: {contact.emailSupport}</p>
            {note}
          </li>
          <li className={card}>
            <MapPin className="size-5 text-leaf" aria-hidden="true" />
            <h2 className="mt-3 font-bold text-forest">Localização</h2>
            <p className="mt-2 text-sm">{contact.addressLine}</p>
            <p className="tabular text-sm">
              {contact.city} · CEP {contact.postalCode}
            </p>
            {note}
          </li>
          <li className={card}>
            <Clock className="size-5 text-leaf" aria-hidden="true" />
            <h2 className="mt-3 font-bold text-forest">Horários</h2>
            <dl className="mt-2 space-y-1 text-sm">
              {hours.map((h) => (
                <div key={h.label} className="flex justify-between gap-3">
                  <dt>{h.label}</dt>
                  <dd className="tabular font-semibold">{h.value}</dd>
                </div>
              ))}
            </dl>
            {demoMode ? <p className="mt-3 text-xs font-semibold text-amber-deep">Horários ilustrativos</p> : null}
          </li>
        </ul>

        <div className="grid gap-4 lg:grid-cols-2">
          <section aria-labelledby="h-mapa" className="flex min-h-56 flex-col items-center justify-center rounded-lg border border-dashed bg-cream p-8 text-center">
            <MapPin className="size-8 text-leaf" aria-hidden="true" />
            <h2 id="h-mapa" className="mt-3 text-lg font-bold text-forest">
              Localização da loja a configurar
            </h2>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              O Empório Lume não tem endereço físico. Em um site comercial, este espaço mostraria o mapa da loja em{" "}
              {siteConfig.brand.referenceCity} ou na cidade do cliente.
            </p>
          </section>
          <section aria-labelledby="h-ajuda" className={card}>
            <LifeBuoy className="size-5 text-leaf" aria-hidden="true" />
            <h2 id="h-ajuda" className="mt-3 text-lg font-bold text-forest">
              Ajuda com pedidos
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Confira a sua lista de compras, copie o texto e veja como seria a solicitação de pedido. Dúvidas comuns
              estão nas perguntas frequentes.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <HelpDialog />
              <Button asChild variant="outline">
                <Link to="/faq">Perguntas frequentes</Link>
              </Button>
            </div>
          </section>
        </div>

        {features.showContactForm && demoMode ? <DemoContactForm /> : null}
      </div>
    </>
  );
}
