/**
 * Arquivo central de avaliações. TODAS são fictícias (demonstrativa: true).
 * Média, total e distribuição são calculados em src/lib/reviews.ts a partir desta lista.
 * Datas em ISO (AAAA-MM-DD).
 */
export interface Review {
  id: string;
  nome: string;
  data: string;
  nota: 1 | 2 | 3 | 4 | 5;
  texto: string;
  demonstrativa: boolean;
}

export const reviews: Review[] = [
  { id: "r01", nome: "Mariana A.", data: "2026-12-12", nota: 5, demonstrativa: true, texto: "Adorei a organização do catálogo. Encontrei os produtos que procurava e consegui montar minha lista de compras com muita facilidade." },
  { id: "r02", nome: "Lucas M.", data: "2026-12-10", nota: 5, demonstrativa: true, texto: "A variedade me chamou a atenção. Achei muito prática a divisão por categorias, principalmente para as compras do dia a dia." },
  { id: "r03", nome: "Camila R.", data: "2026-12-08", nota: 5, demonstrativa: true, texto: "Gostei bastante da apresentação dos produtos e da clareza dos preços. A lista de compras é uma ideia excelente." },
  { id: "r04", nome: "Rafael D.", data: "2026-12-06", nota: 4, demonstrativa: true, texto: "O catálogo está bem organizado e as ofertas são fáceis de encontrar. Gostaria de ver ainda mais opções de produtos integrais." },
  { id: "r05", nome: "Beatriz S.", data: "2026-12-04", nota: 5, demonstrativa: true, texto: "Uma experiência muito agradável. Consegui pesquisar pelo celular, separar os itens de mercearia e conferir o total sem dificuldade." },
  { id: "r06", nome: "André L.", data: "2026-12-01", nota: 5, demonstrativa: true, texto: "Gostei da seção de hortifrúti e das fotografias dos produtos. Tudo está apresentado de um jeito simples e bonito." },
  { id: "r07", nome: "Juliana P.", data: "2026-11-28", nota: 4, demonstrativa: true, texto: "As categorias ajudam bastante. Seria interessante ter mais opções de produtos sem lactose, mas a navegação já é muito boa." },
  { id: "r08", nome: "Pedro F.", data: "2026-11-25", nota: 5, demonstrativa: true, texto: "Consegui escolher os ingredientes de uma receita rapidamente. Gostei de revisar a lista e o resumo do pedido antes de finalizar." },
  { id: "r09", nome: "Fernanda C.", data: "2026-11-21", nota: 3, demonstrativa: true, texto: "A organização é boa, mas senti falta de algumas informações sobre as embalagens e de uma variedade maior de marcas." },
  { id: "r10", nome: "Ricardo T.", data: "2026-11-18", nota: 5, demonstrativa: true, texto: "Gostei especialmente da visualização das ofertas e do filtro por preço. A maneira como os itens são exibidos facilita bastante a escolha." },
];
