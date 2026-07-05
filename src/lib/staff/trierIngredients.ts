import { ingredients } from "@/data/ingredients";
import type { CategorieIngredient } from "@/types";

const ORDRE: Record<CategorieIngredient, number> = {
  base: 0,
  proteine: 1,
  legume: 2,
  topping: 3,
  sauce: 4,
};

const parNom = new Map(ingredients.map((i) => [i.nom.toLowerCase(), i.categorie]));

/** Trie les ingrédients d'un bowl composé par catégorie (Base → … → Sauce). */
export function trierIngredients(noms: string[]): string[] {
  return [...noms].sort((a, b) => {
    const ca = parNom.get(a.toLowerCase());
    const cb = parNom.get(b.toLowerCase());
    const ra = ca ? ORDRE[ca] : 99;
    const rb = cb ? ORDRE[cb] : 99;
    return ra - rb;
  });
}
