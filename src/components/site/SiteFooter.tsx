import { Link } from "@tanstack/react-router";

import { siteConfig } from "@/config/site";

import { Logo } from "./Logo";
import { mainNav } from "./SiteHeader";

export function SiteFooter() {
  const { contact, hours, brand, demoMode } = siteConfig;
  const h = "text-xs font-bold uppercase tracking-[0.14em] text-primary-foreground/60";
  const link = "text-sm text-primary-foreground/85 underline-offset-4 hover:text-primary-foreground hover:underline";
  return (
    <footer className="mt-20 bg-forest text-primary-foreground">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo tone="light" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-primary-foreground/80">{brand.slogan}</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-primary-foreground/70">
            Catálogo demonstrativo: os produtos, preços e ofertas são exemplos e nada é vendido por este site.
          </p>
        </div>

        <nav aria-label="Navegação do rodapé">
          <h2 className={h}>Navegação</h2>
          <ul className="mt-4 space-y-2.5">
            {mainNav.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className={link}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Ajuda">
          <h2 className={h}>Ajuda</h2>
          <ul className="mt-4 space-y-2.5">
            <li><Link to="/carrinho" className={link}>Carrinho</Link></li>
            <li><Link to="/faq" className={link}>Perguntas frequentes</Link></li>
            <li><Link to="/privacidade" className={link}>Política de privacidade</Link></li>
            <li><Link to="/creditos" className={link}>Créditos das fotografias</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className={h}>Contato {demoMode ? "fictício" : ""}</h2>
          <ul className="mt-4 space-y-2 text-sm text-primary-foreground/85">
            <li>{contact.phone}</li>
            <li className="break-all">{contact.emailGeneral}</li>
            <li>{contact.addressLine}</li>
          </ul>
          {demoMode ? (
            <p className="mt-2 text-xs font-semibold text-amber">Contato fictício — não funcional</p>
          ) : null}
          <h2 className={`${h} mt-6`}>Horários {demoMode ? "ilustrativos" : ""}</h2>
          <dl className="mt-3 space-y-1 text-sm text-primary-foreground/85">
            {hours.map((x) => (
              <div key={x.label} className="flex justify-between gap-4">
                <dt>{x.label}</dt>
                <dd className="tabular">{x.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-primary-foreground/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {demoMode
              ? `Site demonstrativo • Marca e informações fictícias • Projeto demonstrativo de varejo em ${brand.referenceCity}`
              : `${brand.name} • ${brand.referenceCity}`}
          </p>
          {demoMode ? <p>Projeto de portfólio. Não há venda real de produtos ou serviços.</p> : null}
        </div>
      </div>
    </footer>
  );
}
