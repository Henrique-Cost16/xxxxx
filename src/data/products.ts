import type { CategoryId } from "./categories";

/**
 * Arquivo central do catálogo. Todos os produtos e preços são DEMONSTRATIVOS.
 * Para atualizar o catálogo, edite apenas este arquivo (e as fotos em src/data/images.ts).
 * Valores monetários sempre em centavos.
 */
export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  description: string;
  priceCents: number;
  /** "kg" = vendido por peso (passos de 0,5 kg); "un" = unidade inteira. */
  unit: "kg" | "un";
  /** Texto curto da unidade de venda exibido no card. */
  unitLabel: string;
  /** Conteúdo da embalagem, usado para calcular o preço por kg ou litro. */
  measure?: { amount: number; unit: "g" | "ml" };
  /** Preço anterior em centavos. Só existe quando há desconto demonstrativo. */
  previousPriceCents?: number;
  /** Chave da fotografia em src/data/images.ts */
  image: string;
  /** Aparece em "Produtos selecionados" na página inicial. */
  featured: boolean;
}

const p = (x: Product) => x;

export const products: Product[] = [
  // Hortifrúti
  p({ id: "banana-prata", name: "Banana-prata", category: "hortifruti", description: "Banana-prata vendida por peso. Escolha a quantidade em quilos, em passos de meio quilo.", priceCents: 699, previousPriceCents: 849, unit: "kg", unitLabel: "por kg", image: "banana-prata", featured: false }),
  p({ id: "maca", name: "Maçã", category: "hortifruti", description: "Maçã vermelha vendida por peso, para o lanche ou para receitas.", priceCents: 990, previousPriceCents: 1190, unit: "kg", unitLabel: "por kg", image: "maca", featured: false }),
  p({ id: "tomate", name: "Tomate", category: "hortifruti", description: "Tomate vendido por peso, para saladas e molhos.", priceCents: 749, unit: "kg", unitLabel: "por kg", image: "tomate", featured: true }),
  p({ id: "abacate", name: "Abacate", category: "hortifruti", description: "Abacate vendido por peso.", priceCents: 899, unit: "kg", unitLabel: "por kg", image: "abacate", featured: false }),
  p({ id: "laranja", name: "Laranja", category: "hortifruti", description: "Laranja vendida por peso, boa para suco.", priceCents: 549, unit: "kg", unitLabel: "por kg", image: "laranja", featured: true }),
  // Mercearia
  p({ id: "arroz-1kg", name: "Arroz 1 kg", category: "mercearia", description: "Pacote de arroz branco com 1 kg.", priceCents: 790, unit: "un", unitLabel: "pacote 1 kg", measure: { amount: 1000, unit: "g" }, image: "arroz-1kg", featured: true }),
  p({ id: "feijao-1kg", name: "Feijão 1 kg", category: "mercearia", description: "Pacote de feijão com 1 kg.", priceCents: 849, unit: "un", unitLabel: "pacote 1 kg", measure: { amount: 1000, unit: "g" }, image: "feijao-1kg", featured: false }),
  p({ id: "macarrao-500g", name: "Macarrão 500 g", category: "mercearia", description: "Pacote de macarrão tipo espaguete com 500 g.", priceCents: 599, unit: "un", unitLabel: "pacote 500 g", measure: { amount: 500, unit: "g" }, image: "macarrao-500g", featured: false }),
  p({ id: "azeite-500ml", name: "Azeite de oliva 500 ml", category: "mercearia", description: "Garrafa de azeite de oliva com 500 ml.", priceCents: 3990, previousPriceCents: 4990, unit: "un", unitLabel: "garrafa 500 ml", measure: { amount: 500, unit: "ml" }, image: "azeite-500ml", featured: false }),
  p({ id: "cafe-500g", name: "Café torrado e moído 500 g", category: "mercearia", description: "Pacote de café torrado e moído com 500 g.", priceCents: 2490, previousPriceCents: 2990, unit: "un", unitLabel: "pacote 500 g", measure: { amount: 500, unit: "g" }, image: "cafe-500g", featured: false }),
  // Padaria
  p({ id: "pao-frances", name: "Pão francês", category: "padaria", description: "Pão francês vendido por peso.", priceCents: 1490, unit: "kg", unitLabel: "por kg", image: "pao-frances", featured: true }),
  p({ id: "pao-integral", name: "Pão integral", category: "padaria", description: "Pão de forma integral, vendido por unidade.", priceCents: 999, previousPriceCents: 1290, unit: "un", unitLabel: "unidade", image: "pao-integral", featured: false }),
  p({ id: "croissant", name: "Croissant", category: "padaria", description: "Croissant vendido por unidade.", priceCents: 590, unit: "un", unitLabel: "unidade", image: "croissant", featured: true }),
  p({ id: "bolo-laranja", name: "Bolo de laranja", category: "padaria", description: "Bolo de laranja vendido por unidade.", priceCents: 1990, unit: "un", unitLabel: "unidade", image: "bolo-laranja", featured: false }),
  // Laticínios
  p({ id: "leite-1l", name: "Leite integral 1 L", category: "laticinios", description: "Leite integral, embalagem de 1 litro.", priceCents: 549, unit: "un", unitLabel: "embalagem 1 L", measure: { amount: 1000, unit: "ml" }, image: "leite-1l", featured: false }),
  p({ id: "queijo-minas-500g", name: "Queijo minas 500 g", category: "laticinios", description: "Queijo minas, peça de 500 g.", priceCents: 2290, unit: "un", unitLabel: "peça 500 g", measure: { amount: 500, unit: "g" }, image: "queijo-minas-500g", featured: true }),
  p({ id: "iogurte-170g", name: "Iogurte natural 170 g", category: "laticinios", description: "Iogurte natural, pote de 170 g.", priceCents: 399, unit: "un", unitLabel: "pote 170 g", measure: { amount: 170, unit: "g" }, image: "iogurte-170g", featured: false }),
  p({ id: "manteiga-200g", name: "Manteiga 200 g", category: "laticinios", description: "Manteiga, embalagem de 200 g.", priceCents: 1290, unit: "un", unitLabel: "embalagem 200 g", measure: { amount: 200, unit: "g" }, image: "manteiga-200g", featured: false }),
  // Bebidas
  p({ id: "agua-1500ml", name: "Água mineral 1,5 L", category: "bebidas", description: "Água mineral sem gás, garrafa de 1,5 litro.", priceCents: 349, unit: "un", unitLabel: "garrafa 1,5 L", measure: { amount: 1500, unit: "ml" }, image: "agua-1500ml", featured: false }),
  p({ id: "suco-uva-1l", name: "Suco integral de uva 1 L", category: "bebidas", description: "Suco integral de uva, garrafa de 1 litro.", priceCents: 1790, previousPriceCents: 2190, unit: "un", unitLabel: "garrafa 1 L", measure: { amount: 1000, unit: "ml" }, image: "suco-uva-1l", featured: false }),
  p({ id: "agua-coco-1l", name: "Água de coco 1 L", category: "bebidas", description: "Água de coco, embalagem de 1 litro.", priceCents: 1290, unit: "un", unitLabel: "embalagem 1 L", measure: { amount: 1000, unit: "ml" }, image: "agua-coco-1l", featured: true }),
  p({ id: "cha-gelado-500ml", name: "Chá gelado 500 ml", category: "bebidas", description: "Chá gelado, garrafa de 500 ml.", priceCents: 690, unit: "un", unitLabel: "garrafa 500 ml", measure: { amount: 500, unit: "ml" }, image: "cha-gelado-500ml", featured: false }),
  // Produtos naturais
  p({ id: "aveia-500g", name: "Aveia em flocos 500 g", category: "naturais", description: "Aveia em flocos, embalagem de 500 g.", priceCents: 990, unit: "un", unitLabel: "embalagem 500 g", measure: { amount: 500, unit: "g" }, image: "aveia-500g", featured: false }),
  p({ id: "granola-300g", name: "Granola 300 g", category: "naturais", description: "Granola, embalagem de 300 g.", priceCents: 1690, previousPriceCents: 1990, unit: "un", unitLabel: "embalagem 300 g", measure: { amount: 300, unit: "g" }, image: "granola-300g", featured: false }),
  p({ id: "mel-300g", name: "Mel 300 g", category: "naturais", description: "Mel, pote de 300 g.", priceCents: 2490, unit: "un", unitLabel: "pote 300 g", measure: { amount: 300, unit: "g" }, image: "mel-300g", featured: true }),
  p({ id: "castanhas-150g", name: "Castanhas 150 g", category: "naturais", description: "Mix de castanhas, embalagem de 150 g.", priceCents: 1990, unit: "un", unitLabel: "embalagem 150 g", measure: { amount: 150, unit: "g" }, image: "castanhas-150g", featured: true }),
  // Casa e limpeza
  p({ id: "detergente-500ml", name: "Detergente 500 ml", category: "limpeza", description: "Detergente líquido para louças, frasco de 500 ml.", priceCents: 349, previousPriceCents: 449, unit: "un", unitLabel: "frasco 500 ml", measure: { amount: 500, unit: "ml" }, image: "detergente-500ml", featured: false }),
  p({ id: "esponja", name: "Esponja de limpeza", category: "limpeza", description: "Esponja de limpeza dupla face, vendida por unidade.", priceCents: 299, unit: "un", unitLabel: "unidade", image: "esponja", featured: false }),
  p({ id: "sabonete-90g", name: "Sabonete 90 g", category: "limpeza", description: "Sabonete em barra de 90 g.", priceCents: 390, unit: "un", unitLabel: "barra 90 g", measure: { amount: 90, unit: "g" }, image: "sabonete-90g", featured: false }),
  p({ id: "papel-toalha", name: "Papel-toalha", category: "limpeza", description: "Papel-toalha, vendido por pacote.", priceCents: 790, unit: "un", unitLabel: "pacote", image: "papel-toalha", featured: true }),
];

export const productById = (id: string): Product | undefined => products.find((x) => x.id === id);
