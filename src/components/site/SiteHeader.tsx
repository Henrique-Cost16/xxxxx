import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, Search, ShoppingBasket } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { siteConfig } from "@/config/site";
import { useCart } from "@/context/cart";
import { cn } from "@/lib/utils";

import { Logo } from "./Logo";

const allNav = [
  { to: "/", label: "Início" },
  { to: "/catalogo", label: "Catálogo" },
  { to: "/ofertas", label: "Ofertas" },
  { to: "/sobre", label: "Sobre nós" },
  { to: "/avaliacoes", label: "Avaliações" },
  { to: "/contato", label: "Contato" },
] as const;

export const mainNav = allNav.filter((n) => n.to !== "/avaliacoes" || siteConfig.features.showReviews);

function SearchForm({ id, onDone, className }: { id: string; onDone?: () => void; className?: string }) {
  const navigate = useNavigate();
  const [term, setTerm] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const q = term.trim();
    void navigate({ to: "/catalogo", search: q ? { q } : {} });
    onDone?.();
  };
  return (
    <form role="search" onSubmit={submit} className={cn("relative", className)}>
      <label htmlFor={id} className="sr-only">
        Pesquisar produtos
      </label>
      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
      <Input
        id={id}
        type="search"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        placeholder="Pesquisar produtos"
        className="h-10 bg-cream pl-9 pr-20"
        autoComplete="off"
      />
      <Button type="submit" size="sm" className="absolute right-1 top-1 h-8">
        Buscar
      </Button>
    </form>
  );
}

export function SiteHeader() {
  const { count } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const cart = (
    <Link
      to="/carrinho"
      className="relative inline-flex size-10 items-center justify-center rounded-md text-forest transition-colors hover:bg-accent"
      aria-label={count > 0 ? `Carrinho: ${count} ${count === 1 ? "item" : "itens"} na lista` : "Carrinho vazio"}
    >
      <ShoppingBasket className="size-5.5" aria-hidden="true" />
      {count > 0 ? (
        <span className="tabular absolute -right-0.5 -top-0.5 flex min-w-5 items-center justify-center rounded-full bg-amber px-1 text-[0.7rem] font-extrabold leading-5 text-foreground">
          {count}
        </span>
      ) : null}
    </Link>
  );

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur-sm">
      {siteConfig.demoMode ? (
        <p className="bg-forest px-4 py-1.5 text-center text-xs font-semibold tracking-wide text-primary-foreground">
          Site demonstrativo • Marca e informações fictícias
        </p>
      ) : null}
      <div className="container-page flex h-16 items-center gap-3 lg:gap-6">
        <Link to="/" aria-label={`${siteConfig.brand.name}: página inicial`} className="shrink-0">
          <Logo />
        </Link>

        <SearchForm id="busca-desktop" className="hidden max-w-sm flex-1 lg:block" />

        <nav aria-label="Menu principal" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {mainNav.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  activeOptions={{ exact: item.to === "/" }}
                  className="rounded-md px-3 py-2 text-sm font-semibold text-foreground/80 transition-colors hover:bg-accent hover:text-forest data-[status=active]:text-forest data-[status=active]:underline data-[status=active]:decoration-amber data-[status=active]:decoration-2 data-[status=active]:underline-offset-8"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1 lg:ml-0">
          <button
            type="button"
            className="inline-flex size-10 cursor-pointer items-center justify-center rounded-md text-forest hover:bg-accent lg:hidden"
            aria-label="Pesquisar produtos"
            aria-expanded={searchOpen}
            aria-controls="busca-mobile-painel"
            onClick={() => setSearchOpen((v) => !v)}
          >
            <Search className="size-5" aria-hidden="true" />
          </button>
          {cart}
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className="inline-flex size-10 cursor-pointer items-center justify-center rounded-md text-forest hover:bg-accent lg:hidden"
                aria-label="Abrir menu"
              >
                <Menu className="size-5.5" aria-hidden="true" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(20rem,88vw)]">
              <SheetHeader className="text-left">
                <SheetTitle>
                  <Logo />
                </SheetTitle>
                <SheetDescription>{siteConfig.brand.slogan}</SheetDescription>
              </SheetHeader>
              <nav aria-label="Menu principal (celular)" className="mt-6">
                <ul className="flex flex-col">
                  {[...mainNav, { to: "/faq", label: "Perguntas frequentes" } as const, { to: "/carrinho", label: "Carrinho" } as const].map((item) => (
                    <li key={item.to} className="border-b last:border-0">
                      <Link
                        to={item.to}
                        activeOptions={{ exact: item.to === "/" }}
                        onClick={() => setMenuOpen(false)}
                        className="block py-3.5 text-base font-semibold text-foreground data-[status=active]:text-leaf"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      {searchOpen ? (
        <div id="busca-mobile-painel" className="border-t bg-background px-4 py-3 lg:hidden">
          <SearchForm id="busca-mobile" onDone={() => setSearchOpen(false)} />
        </div>
      ) : null}
    </header>
  );
}
