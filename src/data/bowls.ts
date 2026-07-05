import type { Bowl, CategorieBowl } from "@/types";
import { getRestaurant } from "@/data/restaurants";

/**
 * Carte Planet Bowl — reprise fidèlement du site officiel (planet-bowl-lausanne.ch),
 * juillet 2026 : 6 bowls signature, desserts et boissons.
 */
export const bowls: Bowl[] = [
  // --- Signatures ---
  {
    id: "le-nordique",
    nom: "Le Nordique",
    prix: 23,
    description:
      "Dés de saumon cru, riz, avocat, concombre, algues wakamé, radis, aneth, oignon frit, sésame noir.",
    ingredients: ["Saumon cru", "Riz", "Avocat", "Concombre", "Algues wakamé", "Radis", "Aneth", "Oignon frit", "Sésame noir"],
    categorie: "signature",
    image: "/images/bowls/nordique.jpg",
    coupDeCoeur: true,
  },
  {
    id: "l-hawaien",
    nom: "L'Hawaïen",
    prix: 23,
    description:
      "Dés de thon cru, quinoa, edamame, fenouil, oignon rouge, grenade, coriandre, avocat, gingembre, sésame blanc.",
    ingredients: ["Thon cru", "Quinoa", "Edamame", "Fenouil", "Oignon rouge", "Grenade", "Coriandre", "Avocat", "Gingembre", "Sésame blanc"],
    categorie: "signature",
    image: "/images/bowls/hawaien.jpg",
    coupDeCoeur: true,
  },
  {
    id: "l-atlantique",
    nom: "L'Atlantique",
    prix: 22,
    description:
      "Crevettes, riz vénéré, avocat, edamame, tomate, fenouil, mangue, oignon frit, algues wakamé.",
    ingredients: ["Crevettes", "Riz vénéré", "Avocat", "Edamame", "Tomate", "Fenouil", "Mangue", "Oignon frit", "Algues wakamé"],
    categorie: "signature",
    image: "/images/bowls/atlantique.jpg",
  },
  {
    id: "l-indien",
    nom: "L'Indien",
    prix: 21,
    description:
      "Poulet grillé, riz, concombre, carotte râpée, chou rouge, radis, avocat, cacahuète.",
    ingredients: ["Poulet grillé", "Riz", "Concombre", "Carotte râpée", "Chou rouge", "Radis", "Avocat", "Cacahuète"],
    categorie: "signature",
    image: "/images/bowls/indien.jpg",
  },

  // --- Végétarien ---
  {
    id: "le-bouda",
    nom: "Le Bouda",
    prix: 21,
    description:
      "Tofu grillé, quinoa, chou rouge, mangue, avocat, courgette, ciboulette, algues wakamé.",
    ingredients: ["Tofu grillé", "Quinoa", "Chou rouge", "Mangue", "Avocat", "Courgette", "Ciboulette", "Algues wakamé"],
    categorie: "vegetarien",
    image: "/images/bowls/bouda.jpg",
    tags: ["vegetarien"],
    coupDeCoeur: true,
  },
  {
    id: "le-libanais",
    nom: "Le Libanais",
    prix: 21,
    description:
      "Falafels maison, houmous, tomate, concombre, feta, oignon rouge, grenade, menthe.",
    ingredients: ["Falafels maison", "Houmous", "Tomate", "Concombre", "Feta", "Oignon rouge", "Grenade", "Menthe"],
    categorie: "vegetarien",
    image: "/images/bowls/libanais.jpg",
    tags: ["vegetarien"],
  },

  // --- Douceurs ---
  {
    id: "cookie-creme-gruyere",
    nom: "Cookie double crème de la Gruyère & noix de Pécan",
    prix: 4.2,
    description: "Cookie maison, double crème de la Gruyère, noix de pécan.",
    ingredients: [],
    categorie: "douceur",
    image: "/images/desserts/cookie-creme-gruyere.png",
  },
  {
    id: "cookie-double-chocolat",
    nom: "Cookie double chocolat & noisettes",
    prix: 4.2,
    description: "Cookie maison, double chocolat, noisettes.",
    ingredients: [],
    categorie: "douceur",
    image: "/images/desserts/cookie-double-chocolat.png",
  },
  {
    id: "muffin-chocolat",
    nom: "Muffin au chocolat",
    prix: 4.2,
    description: "Muffin moelleux tout chocolat.",
    ingredients: [],
    categorie: "douceur",
    image: "/images/desserts/muffin-chocolat.png",
  },
  {
    id: "muffin-fruits-rouges",
    nom: "Muffin aux fruits rouges",
    prix: 4.2,
    description: "Muffin moelleux, éclats de fruits rouges.",
    ingredients: [],
    categorie: "douceur",
    image: "/images/desserts/muffin-fruits-rouges.png",
  },

  // --- Boissons (carte officielle, identique dans tous les restos) ---
  { id: "coca", nom: "Coca", prix: 4, description: "Canette 0.33 L.", ingredients: [], categorie: "boisson", image: "/images/boissons/coca.jpg" },
  { id: "coca-zero", nom: "Coca Zéro", prix: 4, description: "Canette 0.33 L.", ingredients: [], categorie: "boisson", image: "/images/boissons/coca-zero.jpg" },
  { id: "eau-plate", nom: "Eau plate (Henniez)", prix: 4, description: "Henniez, 0.50 L.", ingredients: [], categorie: "boisson", image: "/images/boissons/eau-plate.jpg" },
  { id: "eau-gazeuse", nom: "Eau gazeuse (Henniez)", prix: 4, description: "Henniez, 0.50 L.", ingredients: [], categorie: "boisson", image: "/images/boissons/eau-gazeuse.jpg" },
  { id: "goginger", nom: "Go ginger & curcuma", prix: 5, description: "Gingembre & curcuma, 0.50 L.", ingredients: [], categorie: "boisson", image: "/images/boissons/goginger.jpg" },
  { id: "jus-pomme", nom: "Jus de pomme", prix: 5, description: "Jus de pomme naturel, 0.50 L.", ingredients: [], categorie: "boisson", image: "/images/boissons/jus-pomme.jpg" },
  { id: "charitea-mate", nom: "Charitea Mate", prix: 4, description: "Thé maté bio, 0.33 L.", ingredients: [], categorie: "boisson", image: "/images/boissons/charitea-mate.jpg" },
  { id: "charitea-green", nom: "Charitea Green", prix: 4, description: "Thé vert bio, 0.33 L.", ingredients: [], categorie: "boisson", image: "/images/boissons/charitea-green.jpg" },
  { id: "charitea-red", nom: "Charitea Red", prix: 4, description: "Rooibos bio, 0.33 L.", ingredients: [], categorie: "boisson", image: "/images/boissons/charitea-red.jpg" },
  { id: "charitea-black", nom: "Charitea Black", prix: 4, description: "Thé noir bio, 0.33 L.", ingredients: [], categorie: "boisson", image: "/images/boissons/charitea-black.jpg" },
  { id: "citronnade-maison", nom: "Limonade Maison citron", prix: 4.5, description: "Citron, 0.33 L.", ingredients: [], categorie: "boisson", image: "/images/boissons/citronnade-maison.jpg" },
  { id: "the-froid-maison", nom: "Thé froid maison", prix: 4.5, description: "0.33 L.", ingredients: [], categorie: "boisson", image: "/images/boissons/the-froid-maison.jpg" },
];

export const categoriesMenu: { id: CategorieBowl; label: string }[] = [
  { id: "signature", label: "Signatures" },
  { id: "vegetarien", label: "Végétarien" },
  { id: "douceur", label: "Douceurs" },
  { id: "boisson", label: "Boissons" },
];

export function getBowl(id: string): Bowl | undefined {
  return bowls.find((b) => b.id === id);
}

/**
 * Un item est proposé si : la catégorie n'est pas exclue par le resto, ET
 * (aucune restriction `dispo`, ou le resto figure dans `dispo`).
 */
export function estDisponible(b: Bowl, slug?: string): boolean {
  if (!slug) return true;
  const resto = getRestaurant(slug);
  if (resto?.sansCategories?.includes(b.categorie)) return false;
  return !b.dispo || b.dispo.includes(slug);
}

/** Items d'une catégorie, filtrés selon le restaurant courant. */
export function bowlsParCategorie(categorie: CategorieBowl, slug?: string): Bowl[] {
  return bowls.filter((b) => b.categorie === categorie && estDisponible(b, slug));
}

/** Carte complète d'un restaurant. */
export function menuResto(slug: string): Bowl[] {
  return bowls.filter((b) => estDisponible(b, slug));
}
