export type CategoryId =
  | "hortifruti"
  | "mercearia"
  | "bebidas"
  | "padaria"
  | "laticinios"
  | "naturais"
  | "limpeza";

export interface Category {
  id: CategoryId;
  name: string;
  blurb: string;
  /** Chave da fotografia em src/data/images.ts */
  image: string;
}

export const categories: Category[] = [
  { id: "hortifruti", name: "Hortifrúti", blurb: "Frutas, legumes e verduras", image: "cat-hortifruti" },
  { id: "mercearia", name: "Mercearia", blurb: "O básico da despensa", image: "cat-mercearia" },
  { id: "bebidas", name: "Bebidas", blurb: "Águas, sucos e chás", image: "cat-bebidas" },
  { id: "padaria", name: "Padaria", blurb: "Pães e bolos do dia", image: "cat-padaria" },
  { id: "laticinios", name: "Laticínios", blurb: "Leite, queijos e iogurtes", image: "cat-laticinios" },
  { id: "naturais", name: "Produtos naturais", blurb: "Grãos, cereais e castanhas", image: "cat-naturais" },
  { id: "limpeza", name: "Casa e limpeza", blurb: "Para o dia a dia da casa", image: "cat-limpeza" },
];

export const categoryById = (id: string): Category | undefined => categories.find((c) => c.id === id);
