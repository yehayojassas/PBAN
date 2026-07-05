/** Modèle de domaine de l'espace staff (KDS). */

export type OrderStatus =
  | "paid" // payée, en attente d'acceptation → colonne NOUVELLES
  | "accepted" // acceptée → EN PRÉPARATION
  | "preparing" // en préparation → EN PRÉPARATION
  | "ready" // prête → PRÊTES
  | "out_for_delivery" // partie en livraison
  | "completed" // terminée
  | "refused"; // refusée (remboursée)

export type OrderMode = "retrait" | "livraison";
export type Paiement = "twint" | "carte" | "especes";

export type OrderLine = {
  type: "signature" | "compose";
  nom: string;
  quantite: number;
  prix: number;
  /** Bowl composé : ingrédients (idéalement déjà triés par catégorie). */
  ingredients?: string[];
};

export type OrderEventType =
  | "created"
  | "accepted"
  | "refused"
  | "ready"
  | "out_for_delivery"
  | "completed"
  | "reprint";

export type OrderEvent = {
  at: number; // timestamp ms
  type: OrderEventType;
  canal: "telegram" | "staff" | "system";
  par?: string; // auteur (email staff) si applicable
};

export type Order = {
  id: string; // "PB-2607-0042"
  restaurantSlug: string;
  status: OrderStatus;
  mode: OrderMode;
  creneau: string; // "Dès que possible" | "12:30"
  client: { nom: string; tel?: string; adresse?: string };
  lignes: OrderLine[];
  sousTotal: number;
  fraisLivraison: number;
  total: number;
  paiement: Paiement;
  paye: boolean;
  createdAt: number; // réception
  events: OrderEvent[];
  acceptedBy?: string;
};

/** Action de transition (mêmes verbes que le back-end / Telegram). */
export type OrderAction =
  | "accept"
  | "refuse"
  | "ready"
  | "out_for_delivery"
  | "complete"
  | "reprint";

export type StaffMember = {
  email: string;
  password: string; // démo uniquement
  nom: string;
  role: "staff" | "manager";
  /** Resto rattaché ; null = accès multi-restos (manager). */
  restaurantSlug: string | null;
};

export type StaffSession = {
  email: string;
  nom: string;
  role: "staff" | "manager";
  restaurantSlug: string | null;
};

export type RestaurantSettings = {
  ouvertAujourdhui: boolean;
  tempsPreparation: string; // override du jour, ex. "30–40 min"
};
