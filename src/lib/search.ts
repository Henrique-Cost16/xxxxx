/** Leitura segura dos parâmetros de busca do catálogo e das ofertas (filtros ficam na URL). */
export interface CatalogSearch {
  q?: string;
  categoria?: string;
  faixa?: string;
  oferta?: boolean;
  ordem?: string;
}

const text = (v: unknown): string | undefined => {
  if (typeof v === "number") return String(v);
  return typeof v === "string" && v.trim() ? v.slice(0, 80) : undefined;
};

export function parseCatalogSearch(search: Record<string, unknown>): CatalogSearch {
  const out: CatalogSearch = {};
  const q = text(search["q"]);
  const categoria = text(search["categoria"]);
  const faixa = text(search["faixa"]);
  const ordem = text(search["ordem"]);
  if (q) out.q = q;
  if (categoria) out.categoria = categoria;
  if (faixa) out.faixa = faixa;
  if (ordem) out.ordem = ordem;
  if (search["oferta"] === true || search["oferta"] === "true") out.oferta = true;
  return out;
}

/** Aplica uma alteração aos filtros, removendo as chaves vazias. */
export function patchSearch(prev: CatalogSearch, patch: { [K in keyof CatalogSearch]?: CatalogSearch[K] | undefined }): CatalogSearch {
  const merged = { ...prev, ...patch };
  const out: CatalogSearch = {};
  if (merged.q) out.q = merged.q;
  if (merged.categoria) out.categoria = merged.categoria;
  if (merged.faixa) out.faixa = merged.faixa;
  if (merged.ordem) out.ordem = merged.ordem;
  if (merged.oferta) out.oferta = true;
  return out;
}
