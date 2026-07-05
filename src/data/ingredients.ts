import type { CategorieIngredient, Ingredient } from "@/types";

/**
 * « Compose ton bowl » — ingrédients repris de la carte officielle Planet Bowl
 * (palette réelle des bowls signature) + sauces poke standard.
 * Placeholders emoji en v1 ; `layer` (PNG) prendra le dessus dès qu'une vraie
 * photo détourée sera fournie. Tout est data-driven.
 */

/** Prix de base d'un bowl composé (bol + base incluse). */
export const PRIX_BASE_BOWL = 14.9;

export const ingredients: Ingredient[] = [
  // --- Bases (1 obligatoire) ---
  { id: "riz", nom: "Riz", categorie: "base", prix: 0, emoji: "🍚", color: "#F4EFE2", position: { top: 52, left: 50, scale: 1.7, rotate: 0 }, z: 1, tags: ["vege", "sans-gluten"] },
  { id: "riz-venere", nom: "Riz vénéré", categorie: "base", prix: 0.5, emoji: "🍚", color: "#4A3A55", position: { top: 52, left: 50, scale: 1.7, rotate: 0 }, z: 1, tags: ["vege", "sans-gluten"] },
  { id: "quinoa", nom: "Quinoa", categorie: "base", prix: 0.5, emoji: "🌾", color: "#E4D6A7", position: { top: 52, left: 50, scale: 1.6, rotate: 0 }, z: 1, tags: ["vege", "sans-gluten"] },

  // --- Protéines (1 à 2) ---
  { id: "poulet-grille", nom: "Poulet grillé", categorie: "proteine", prix: 3.0, emoji: "🍗", color: "#C98A3A", position: { top: 38, left: 52, scale: 1.15, rotate: -4 }, z: 3, tags: ["sans-gluten"] },
  { id: "tofu-grille", nom: "Tofu grillé", categorie: "proteine", prix: 2.5, emoji: "🧈", color: "#EED98A", position: { top: 40, left: 60, scale: 1.1, rotate: -6 }, z: 3, tags: ["vege"] },
  { id: "falafels", nom: "Falafels maison", categorie: "proteine", prix: 2.5, emoji: "🧆", color: "#A9812F", position: { top: 42, left: 44, scale: 1.1, rotate: 8 }, z: 3, tags: ["vege"] },
  { id: "saumon-cru", nom: "Saumon cru", categorie: "proteine", prix: 4.0, emoji: "🍣", color: "#F5936B", position: { top: 40, left: 40, scale: 1.15, rotate: -8 }, z: 3, tags: ["sans-gluten"] },
  { id: "thon-cru", nom: "Thon cru", categorie: "proteine", prix: 4.0, emoji: "🍥", color: "#E0574C", position: { top: 42, left: 58, scale: 1.15, rotate: 6 }, z: 3, tags: ["sans-gluten"] },
  { id: "crevettes", nom: "Crevettes", categorie: "proteine", prix: 3.8, emoji: "🦐", color: "#F19C8E", position: { top: 46, left: 52, scale: 1.1, rotate: 4 }, z: 3, tags: ["sans-gluten"] },

  // --- Légumes & fruits ---
  { id: "avocat", nom: "Avocat", categorie: "legume", prix: 1.5, emoji: "🥑", color: "#9DBB54", position: { top: 34, left: 46, scale: 1.05, rotate: -10 }, z: 4, tags: ["vege", "sans-gluten"] },
  { id: "concombre", nom: "Concombre", categorie: "legume", prix: 0.5, emoji: "🥒", color: "#8FC06A", position: { top: 58, left: 34, scale: 1, rotate: 12 }, z: 4, tags: ["vege", "sans-gluten"] },
  { id: "chou-rouge", nom: "Chou rouge", categorie: "legume", prix: 0.5, emoji: "🥬", color: "#9B5FA6", position: { top: 62, left: 60, scale: 1, rotate: -6 }, z: 4, tags: ["vege", "sans-gluten"] },
  { id: "carotte", nom: "Carotte râpée", categorie: "legume", prix: 0.5, emoji: "🥕", color: "#E8843C", position: { top: 36, left: 62, scale: 1, rotate: 16 }, z: 4, tags: ["vege", "sans-gluten"] },
  { id: "radis", nom: "Radis", categorie: "legume", prix: 0.5, emoji: "🔴", color: "#E15D74", position: { top: 66, left: 40, scale: 0.8, rotate: 0 }, z: 4, tags: ["vege", "sans-gluten"] },
  { id: "tomate", nom: "Tomate", categorie: "legume", prix: 0.8, emoji: "🍅", color: "#E1503C", position: { top: 48, left: 66, scale: 0.9, rotate: 6 }, z: 4, tags: ["vege", "sans-gluten"] },
  { id: "oignon-rouge", nom: "Oignon rouge", categorie: "legume", prix: 0.5, emoji: "🧅", color: "#B4527A", position: { top: 40, left: 50, scale: 0.85, rotate: 10 }, z: 4, tags: ["vege", "sans-gluten"] },
  { id: "mangue", nom: "Mangue", categorie: "legume", prix: 1.2, emoji: "🥭", color: "#F2B33D", position: { top: 32, left: 54, scale: 1, rotate: -12 }, z: 4, tags: ["vege", "sans-gluten"] },
  { id: "courgette", nom: "Courgette", categorie: "legume", prix: 0.5, emoji: "🥒", color: "#6FA64B", position: { top: 60, left: 48, scale: 0.95, rotate: 8 }, z: 4, tags: ["vege", "sans-gluten"] },
  { id: "fenouil", nom: "Fenouil", categorie: "legume", prix: 0.8, emoji: "🌿", color: "#B9D18A", position: { top: 50, left: 32, scale: 0.9, rotate: 14 }, z: 4, tags: ["vege", "sans-gluten"] },
  { id: "edamame", nom: "Edamame", categorie: "legume", prix: 0.8, emoji: "🫛", color: "#7DB33F", position: { top: 56, left: 66, scale: 0.9, rotate: -8 }, z: 4, tags: ["vege", "sans-gluten"] },
  { id: "grenade", nom: "Grenade", categorie: "legume", prix: 1.0, emoji: "🔴", color: "#C33B4E", position: { top: 44, left: 36, scale: 0.75, rotate: 0 }, z: 4, tags: ["vege", "sans-gluten"] },

  // --- Toppings ---
  { id: "cacahuete", nom: "Cacahuète", categorie: "topping", prix: 0.5, emoji: "🥜", color: "#D9A15A", position: { top: 54, left: 56, scale: 0.75, rotate: -6 }, z: 5, tags: ["vege", "sans-gluten"] },
  { id: "wakame", nom: "Algues wakamé", categorie: "topping", prix: 0.8, emoji: "🌿", color: "#4E8C5A", position: { top: 50, left: 30, scale: 0.85, rotate: 14 }, z: 5, tags: ["vege", "sans-gluten"] },
  { id: "oignon-frit", nom: "Oignon frit", categorie: "topping", prix: 0.5, emoji: "🧅", color: "#C98A3A", position: { top: 40, left: 50, scale: 0.75, rotate: 10 }, z: 5, tags: ["vege"] },
  { id: "sesame-blanc", nom: "Sésame blanc", categorie: "topping", prix: 0, emoji: "🌾", color: "#EBDFC2", position: { top: 44, left: 48, scale: 0.65, rotate: 0 }, z: 5, tags: ["vege", "sans-gluten"] },
  { id: "sesame-noir", nom: "Sésame noir", categorie: "topping", prix: 0, emoji: "⚫", color: "#3A3A3A", position: { top: 46, left: 54, scale: 0.55, rotate: 0 }, z: 5, tags: ["vege", "sans-gluten"] },
  { id: "coriandre", nom: "Coriandre", categorie: "topping", prix: 0, emoji: "🌿", color: "#6FA64B", position: { top: 42, left: 58, scale: 0.7, rotate: 8 }, z: 5, tags: ["vege", "sans-gluten"] },
  { id: "menthe", nom: "Menthe", categorie: "topping", prix: 0, emoji: "🌱", color: "#8FB35A", position: { top: 52, left: 44, scale: 0.7, rotate: -8 }, z: 5, tags: ["vege", "sans-gluten"] },
  { id: "feta", nom: "Feta", categorie: "topping", prix: 1.0, emoji: "🧀", color: "#F2EEE4", position: { top: 48, left: 60, scale: 0.8, rotate: 6 }, z: 5, tags: ["vege", "sans-gluten"] },
  { id: "houmous", nom: "Houmous", categorie: "topping", prix: 1.0, emoji: "🥣", color: "#D8C79A", position: { top: 56, left: 40, scale: 0.85, rotate: 0 }, z: 5, tags: ["vege", "sans-gluten"] },

  // --- Sauces (0 à 2) ---
  { id: "soja", nom: "Sauce soja", categorie: "sauce", prix: 0, emoji: "💧", color: "#5A3A2A", position: { top: 46, left: 46, scale: 0.9, rotate: 0 }, z: 6, tags: ["vege"] },
  { id: "teriyaki", nom: "Teriyaki", categorie: "sauce", prix: 0.5, emoji: "💧", color: "#8A5A2A", position: { top: 48, left: 54, scale: 0.9, rotate: 0 }, z: 6, tags: ["vege"] },
  { id: "spicy-mayo", nom: "Spicy mayo", categorie: "sauce", prix: 0.5, emoji: "💧", color: "#E9705A", position: { top: 44, left: 54, scale: 0.9, rotate: 0 }, z: 6, tags: ["vege", "epice"] },
  { id: "sauce-sesame", nom: "Sauce sésame", categorie: "sauce", prix: 0.5, emoji: "💧", color: "#C9A66B", position: { top: 50, left: 48, scale: 0.9, rotate: 0 }, z: 6, tags: ["vege"] },
  { id: "ponzu", nom: "Ponzu", categorie: "sauce", prix: 0.5, emoji: "💧", color: "#B7913A", position: { top: 46, left: 50, scale: 0.9, rotate: 0 }, z: 6, tags: ["vege"] },
];

export const categoriesIngredient: {
  id: CategorieIngredient;
  label: string;
  min: number;
  max: number;
}[] = [
  { id: "base", label: "Base", min: 1, max: 1 },
  { id: "proteine", label: "Protéines", min: 1, max: 2 },
  { id: "legume", label: "Légumes", min: 0, max: 99 },
  { id: "topping", label: "Toppings", min: 0, max: 99 },
  { id: "sauce", label: "Sauces", min: 0, max: 2 },
];

export function getIngredient(id: string): Ingredient | undefined {
  return ingredients.find((i) => i.id === id);
}

export function ingredientsParCategorie(c: CategorieIngredient): Ingredient[] {
  return ingredients.filter((i) => i.categorie === c);
}
