/**
 * Types du domaine Planet Bowl.
 * La donnée (mock) vit dans /src/data et s'appuie sur ces types.
 * Objectif : data séparée du rendu, tout est data-driven.
 */

export type CouleurCarte = "vert" | "corail" | "jaune";

export type Restaurant = {
  slug: string; // "grancy"
  nom: string; // "Lausanne – Grancy"
  ville: string;
  npa: string; // code postal
  adresse: string;
  telephone: string;
  /** Horaires par jour ; `heures` peut contenir un créneau coupé ou « Fermé ». */
  horaires: { jour: string; heures: string }[];
  tempsPreparation: string; // "15–20 min"
  couleurCarte: CouleurCarte;
  favori?: boolean;
  coords: { lat: number; lng: number };
  image?: string; // photo de devanture
  /** Catégories non proposées par ce restaurant (ex. Vevey n'a pas de desserts). */
  sansCategories?: CategorieBowl[];
};

export type CategorieBowl = "signature" | "vegetarien" | "douceur" | "boisson";

export type TagBowl = "vegetarien" | "epice" | "sans-gluten";

export type Bowl = {
  id: string;
  nom: string;
  prix: number; // CHF
  ingredients: string[];
  categorie: CategorieBowl;
  image: string;
  description?: string;
  tags?: TagBowl[];
  coupDeCoeur?: boolean;
  /** Slugs des restaurants où l'item est proposé. Absent = disponible partout. */
  dispo?: string[];
};

/** Catégories du compositeur, ordonnées de la base (bas) vers la sauce (haut). */
export type CategorieIngredient =
  | "base"
  | "proteine"
  | "legume"
  | "topping"
  | "sauce";

export type TagIngredient = "vege" | "epice" | "sans-gluten";

export type Ingredient = {
  id: string;
  nom: string; // "Tomates cerises"
  categorie: CategorieIngredient;
  prix: number; // supplément CHF (0 si inclus dans la base)
  /**
   * Calque visuel dans le bowl. En v1 on utilise un placeholder (emoji + couleur) ;
   * `layer` (PNG détouré) est prioritaire dès qu'une vraie photo est fournie —
   * ajouter un ingrédient = une ligne de data + un PNG, zéro code à toucher.
   */
  layer?: string; // PNG détouré (optionnel en v1)
  emoji: string; // placeholder visuel
  color: string; // couleur d'accent (pastille / halo)
  position: {
    top: number; // % depuis le haut du bowl
    left: number; // % depuis la gauche
    scale: number;
    rotate: number; // degrés
  };
  z: number; // ordre d'empilement (base en bas, sauce en haut)
  tags?: TagIngredient[];
};

/** Une ligne de bowl dans le panier : soit un bowl signature, soit un bowl composé. */
export type LigneBowlComposé = {
  ingredients: string[]; // ids d'ingrédients
};

export type LignePanier = {
  id: string; // identifiant unique de ligne
  type: "signature" | "compose";
  refId?: string; // id du bowl signature (pour fusionner les quantités)
  nom: string;
  prix: number; // prix unitaire CHF
  quantite: number;
  image?: string;
  ingredients?: string[]; // pour un bowl composé : liste lisible
};
