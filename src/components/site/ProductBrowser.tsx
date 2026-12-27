import { Search, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { categories } from "@/data/categories";
import { filterProducts, offerProducts, priceBands, sortOptions, type SortKey } from "@/lib/catalog";
import type { CatalogSearch } from "@/lib/search";

import { ProductCard } from "./ProductCard";

type Patch = { [K in keyof CatalogSearch]?: CatalogSearch[K] | undefined };

function Filters({
  idPrefix,
  search,
  onChange,
  offersOnly,
}: {
  idPrefix: string;
  search: CatalogSearch;
  onChange: (patch: Patch) => void;
  offersOnly: boolean;
}) {
  const legend = "text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground";
  return (
    <div className="space-y-7">
      <fieldset>
        <legend className={legend}>Categoria</legend>
        <RadioGroup
          className="mt-3 gap-2.5"
          value={search.categoria ?? "todas"}
          onValueChange={(v) => onChange({ categoria: v === "todas" ? undefined : v })}
        >
          {[{ id: "todas", name: "Todas as categorias" }, ...categories].map((c) => (
            <div key={c.id} className="flex items-center gap-2.5">
              <RadioGroupItem value={c.id} id={`${idPrefix}-cat-${c.id}`} />
              <Label htmlFor={`${idPrefix}-cat-${c.id}`} className="cursor-pointer font-medium">
                {c.name}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </fieldset>

      <fieldset>
        <legend className={legend}>Faixa de preço</legend>
        <RadioGroup
          className="mt-3 gap-2.5"
          value={search.faixa ?? "todas"}
          onValueChange={(v) => onChange({ faixa: v === "todas" ? undefined : v })}
        >
          {[{ id: "todas", label: "Qualquer preço" }, ...priceBands].map((b) => (
            <div key={b.id} className="flex items-center gap-2.5">
              <RadioGroupItem value={b.id} id={`${idPrefix}-faixa-${b.id}`} />
              <Label htmlFor={`${idPrefix}-faixa-${b.id}`} className="tabular cursor-pointer font-medium">
                {b.label}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </fieldset>

      {offersOnly ? null : (
        <fieldset>
          <legend className={legend}>Ofertas</legend>
          <div className="mt-3 flex items-center gap-2.5">
            <Checkbox
              id={`${idPrefix}-oferta`}
              checked={search.oferta === true}
              onCheckedChange={(v) => onChange({ oferta: v === true ? true : undefined })}
            />
            <Label htmlFor={`${idPrefix}-oferta`} className="cursor-pointer font-medium">
              Somente produtos em oferta
            </Label>
          </div>
        </fieldset>
      )}
    </div>
  );
}

/** Busca, filtros, ordenação e grade. Usado no catálogo e na página de ofertas. */
export function ProductBrowser({
  search,
  onChange,
  onClear,
  offersOnly = false,
}: {
  search: CatalogSearch;
  onChange: (patch: Patch) => void;
  onClear: () => void;
  offersOnly?: boolean;
}) {
  const [term, setTerm] = useState(search.q ?? "");
  const [sheetOpen, setSheetOpen] = useState(false);
  useEffect(() => setTerm(search.q ?? ""), [search.q]);

  const defaultSort: SortKey = offersOnly ? "descontos" : "recomendados";
  const sort = sortOptions.some((o) => o.value === search.ordem) ? (search.ordem as SortKey) : defaultSort;
  const results = filterProducts({ ...search, ordem: sort }, offersOnly ? offerProducts() : undefined);
  const activeCount = [search.q, search.categoria, search.faixa, search.oferta].filter(Boolean).length;
  const options = offersOnly ? sortOptions.filter((o) => o.value !== "recomendados") : sortOptions;

  return (
    <div className="container-page py-8 lg:py-10">
      <div className="grid gap-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10">
        <aside className="hidden lg:block" aria-label="Filtros">
          <div className="sticky top-32">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-base font-bold text-forest">Filtrar</h2>
              {activeCount > 0 ? (
                <button type="button" onClick={onClear} className="cursor-pointer text-sm font-semibold text-leaf underline underline-offset-4">
                  Limpar filtros
                </button>
              ) : null}
            </div>
            <Filters idPrefix="d" search={search} onChange={onChange} offersOnly={offersOnly} />
          </div>
        </aside>

        <div className="min-w-0">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Label htmlFor="busca-catalogo" className="sr-only">
                Buscar por nome do produto
              </Label>
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
              <Input
                id="busca-catalogo"
                type="search"
                value={term}
                onChange={(e) => {
                  setTerm(e.target.value);
                  onChange({ q: e.target.value.trim() || undefined });
                }}
                placeholder="Buscar por nome do produto"
                className="h-11 pl-9"
                autoComplete="off"
              />
            </div>
            <div className="flex gap-2">
              <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
                <SheetTrigger asChild>
                  <Button variant="outline" className="h-11 flex-1 lg:hidden">
                    <SlidersHorizontal aria-hidden="true" /> Filtrar{activeCount > 0 ? ` (${activeCount})` : ""}
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="flex w-[min(22rem,90vw)] flex-col overflow-y-auto">
                  <SheetHeader className="text-left">
                    <SheetTitle>Filtrar produtos</SheetTitle>
                    <SheetDescription>Os resultados são atualizados a cada escolha.</SheetDescription>
                  </SheetHeader>
                  <div className="mt-6 flex-1">
                    <Filters idPrefix="m" search={search} onChange={onChange} offersOnly={offersOnly} />
                  </div>
                  <div className="sticky bottom-0 mt-6 flex gap-2 bg-background py-3">
                    <Button variant="outline" className="flex-1" onClick={onClear}>
                      Limpar filtros
                    </Button>
                    <Button className="flex-1" onClick={() => setSheetOpen(false)}>
                      Ver {results.length} {results.length === 1 ? "produto" : "produtos"}
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>
              <div className="flex-1 sm:w-52 sm:flex-none">
                <Label htmlFor="ordenar" className="sr-only">
                  Ordenar por
                </Label>
                <Select value={sort} onValueChange={(v) => onChange({ ordem: v === defaultSort ? undefined : v })}>
                  <SelectTrigger id="ordenar" className="h-11" aria-label="Ordenar por">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {options.map((o) => (
                      <SelectItem key={o.value} value={o.value}>
                        {o.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-muted-foreground" role="status" aria-live="polite">
              <strong className="tabular font-bold text-foreground">{results.length}</strong>{" "}
              {results.length === 1 ? "produto encontrado" : "produtos encontrados"}
            </p>
            {activeCount > 0 ? (
              <button
                type="button"
                onClick={onClear}
                className="inline-flex cursor-pointer items-center gap-1 text-sm font-semibold text-leaf underline underline-offset-4 lg:hidden"
              >
                <X className="size-3.5" aria-hidden="true" /> Limpar filtros
              </button>
            ) : null}
          </div>

          {results.length > 0 ? (
            <ul className="mt-5 grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
              {results.map((p) => (
                <li key={p.id}>
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-6 rounded-lg border border-dashed bg-cream px-6 py-14 text-center">
              <h2 className="text-lg font-bold text-forest">Nenhum produto encontrado</h2>
              <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
                Tente outro nome ou remova algum filtro para ver mais produtos.
              </p>
              <Button className="mt-5" onClick={onClear}>
                Limpar filtros
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
