import { restaurants } from "@/data/restaurants";
import type {
  Order,
  OrderAction,
  OrderStatus,
  RestaurantSettings,
  StaffMember,
} from "./types";

/**
 * Couche « back-end » MOCK de l'espace staff.
 *
 * ⚠️ C'est la couture destinée à être remplacée par le vrai back-end Planet Bowl
 * (catalogue, commandes, `transitionOrder`, `setAvailability`, paiement, Telegram,
 * impression). Le dashboard n'appelle QUE les fonctions/routes d'ici — aucune
 * logique métier ne vit dans l'UI. En attendant, l'état est en mémoire serveur.
 */

type StaffDB = {
  orders: Order[];
  rupture: Record<string, Set<string>>; // slug -> ids d'items en rupture
  settings: Record<string, RestaurantSettings>;
  seq: number;
};

// Singleton qui survit au HMR en dev.
const g = globalThis as unknown as { __pbStaff?: StaffDB };

function seed(): StaffDB {
  const now = Date.now();
  const db: StaffDB = { orders: [], rupture: {}, settings: {}, seq: 40 };

  for (const r of restaurants) {
    db.settings[r.slug] = {
      ouvertAujourdhui: true,
      tempsPreparation: r.tempsPreparation,
    };
    db.rupture[r.slug] = new Set();
  }

  // Quelques commandes de démo sur Grancy (réparties par statut).
  const mk = (
    o: Omit<Order, "id" | "events" | "createdAt"> & { minsAgo: number },
  ): Order => {
    db.seq += 1;
    const createdAt = now - o.minsAgo * 60_000;
    const { minsAgo: _m, ...rest } = o;
    void _m;
    return {
      ...rest,
      id: `PB-2607-${String(db.seq).padStart(4, "0")}`,
      createdAt,
      events: [{ at: createdAt, type: "created", canal: "system" }],
    };
  };

  db.orders.push(
    mk({
      restaurantSlug: "grancy",
      status: "paid",
      mode: "retrait",
      creneau: "Dès que possible",
      client: { nom: "Sophie", tel: "078 123 45 67" },
      lignes: [
        { type: "signature", nom: "Le Nordique", quantite: 1, prix: 23 },
        { type: "signature", nom: "Coca", quantite: 1, prix: 4 },
      ],
      sousTotal: 27,
      fraisLivraison: 0,
      total: 27,
      paiement: "twint",
      paye: true,
      minsAgo: 2,
    }),
    mk({
      restaurantSlug: "grancy",
      status: "paid",
      mode: "livraison",
      creneau: "12:45",
      client: { nom: "Marc", tel: "079 555 22 11", adresse: "Rue de Genève 12" },
      lignes: [
        {
          type: "compose",
          nom: "Bowl composé",
          quantite: 1,
          prix: 21.5,
          ingredients: ["Riz", "Saumon cru", "Avocat", "Concombre", "Edamame", "Sésame blanc", "Sauce soja"],
        },
      ],
      sousTotal: 21.5,
      fraisLivraison: 5.9,
      total: 27.4,
      paiement: "carte",
      paye: true,
      minsAgo: 6,
    }),
    mk({
      restaurantSlug: "grancy",
      status: "accepted",
      mode: "retrait",
      creneau: "Dès que possible",
      client: { nom: "Lea", tel: "076 999 88 77" },
      lignes: [{ type: "signature", nom: "L'Hawaïen", quantite: 2, prix: 23 }],
      sousTotal: 46,
      fraisLivraison: 0,
      total: 46,
      paiement: "twint",
      paye: true,
      minsAgo: 11,
      acceptedBy: "grancy@planetbowl.ch",
    }),
    mk({
      restaurantSlug: "grancy",
      status: "ready",
      mode: "retrait",
      creneau: "Dès que possible",
      client: { nom: "Tom" },
      lignes: [{ type: "signature", nom: "Le Bouda", quantite: 1, prix: 21 }],
      sousTotal: 21,
      fraisLivraison: 0,
      total: 21,
      paiement: "especes",
      paye: true,
      minsAgo: 18,
      acceptedBy: "grancy@planetbowl.ch",
    }),
  );

  return db;
}

function db(): StaffDB {
  if (!g.__pbStaff) g.__pbStaff = seed();
  return g.__pbStaff;
}

// --- Comptes staff (démo) ---
export const STAFF: StaffMember[] = [
  { email: "grancy@planetbowl.ch", password: "cuisine", nom: "Équipe Grancy", role: "staff", restaurantSlug: "grancy" },
  { email: "vevey@planetbowl.ch", password: "cuisine", nom: "Équipe Vevey", role: "staff", restaurantSlug: "vevey" },
  { email: "manager@planetbowl.ch", password: "cuisine", nom: "Gérant", role: "manager", restaurantSlug: null },
];

// --- Statuts / colonnes ---
const ACTIFS: OrderStatus[] = ["paid", "accepted", "preparing", "ready", "out_for_delivery"];

/** Transitions autorisées (garde-fou serveur). */
const TRANSITIONS: Record<OrderAction, { from: OrderStatus[]; to: OrderStatus }> = {
  accept: { from: ["paid"], to: "accepted" },
  refuse: { from: ["paid"], to: "refused" },
  ready: { from: ["accepted", "preparing"], to: "ready" },
  out_for_delivery: { from: ["ready"], to: "out_for_delivery" },
  complete: { from: ["ready", "out_for_delivery"], to: "completed" },
  reprint: { from: ACTIFS, to: "accepted" }, // ne change pas le statut, cf. plus bas
};

export function getOrders(slug: string): Order[] {
  return db()
    .orders.filter((o) => o.restaurantSlug === slug && ACTIFS.includes(o.status))
    .sort((a, b) => a.createdAt - b.createdAt);
}

export function getHistory(slug: string): Order[] {
  return db()
    .orders.filter(
      (o) => o.restaurantSlug === slug && ["completed", "refused"].includes(o.status),
    )
    .sort((a, b) => b.createdAt - a.createdAt);
}

export function getOrder(id: string): Order | undefined {
  return db().orders.find((o) => o.id === id);
}

/**
 * Machine à états — équivalent de `transitionOrder()` du back-end.
 * Valide la transition, journalise l'événement, (mock) déclenche impression/refund.
 */
export function transitionOrder(
  id: string,
  action: OrderAction,
  par: string,
): { ok: true; order: Order } | { ok: false; error: string } {
  const order = getOrder(id);
  if (!order) return { ok: false, error: "Commande introuvable." };

  const rule = TRANSITIONS[action];
  if (!rule.from.includes(order.status)) {
    return { ok: false, error: `Action « ${action} » impossible depuis « ${order.status} ».` };
  }

  const at = Date.now();

  if (action === "reprint") {
    order.events.push({ at, type: "reprint", canal: "staff", par });
    // (mock) ré-impression du ticket
    return { ok: true, order };
  }

  order.status = rule.to;
  if (action === "accept") {
    order.acceptedBy = par;
    order.events.push({ at, type: "accepted", canal: "staff", par });
    // (mock) impression du ticket
  } else if (action === "refuse") {
    order.events.push({ at, type: "refused", canal: "staff", par });
    // (mock) remboursement
  } else if (action === "ready") {
    order.events.push({ at, type: "ready", canal: "staff", par });
  } else if (action === "out_for_delivery") {
    order.events.push({ at, type: "out_for_delivery", canal: "staff", par });
  } else if (action === "complete") {
    order.events.push({ at, type: "completed", canal: "staff", par });
  }

  return { ok: true, order };
}

/** Crée une commande (démo : simulation d'une commande entrante). */
export function creerCommandeDemo(slug: string): Order {
  const d = db();
  d.seq += 1;
  const now = Date.now();
  const exemples = [
    { nom: "L'Atlantique", prix: 22 },
    { nom: "L'Indien", prix: 21 },
    { nom: "Le Nordique", prix: 23 },
    { nom: "Le Libanais", prix: 21 },
  ];
  const pick = exemples[Math.floor(Math.random() * exemples.length)];
  const prenoms = ["Alex", "Nina", "Yann", "Chloé", "Karim", "Julie"];
  const order: Order = {
    id: `PB-2607-${String(d.seq).padStart(4, "0")}`,
    restaurantSlug: slug,
    status: "paid",
    mode: Math.random() > 0.5 ? "retrait" : "livraison",
    creneau: "Dès que possible",
    client: { nom: prenoms[Math.floor(Math.random() * prenoms.length)], tel: "078 000 00 00" },
    lignes: [{ type: "signature", nom: pick.nom, quantite: 1, prix: pick.prix }],
    sousTotal: pick.prix,
    fraisLivraison: 0,
    total: pick.prix,
    paiement: "twint",
    paye: true,
    createdAt: now,
    events: [{ at: now, type: "created", canal: "telegram" }],
  };
  d.orders.push(order);
  return order;
}

// --- Rupture / 86 ---
export function getRupture(slug: string): string[] {
  return Array.from(db().rupture[slug] ?? []);
}

export function setAvailability(slug: string, itemId: string, disponible: boolean) {
  const set = db().rupture[slug] ?? (db().rupture[slug] = new Set());
  if (disponible) set.delete(itemId);
  else set.add(itemId);
  return Array.from(set);
}

// --- Réglages ---
export function getSettings(slug: string): RestaurantSettings {
  return db().settings[slug] ?? { ouvertAujourdhui: true, tempsPreparation: "15–20 min" };
}

export function setSettings(slug: string, patch: Partial<RestaurantSettings>): RestaurantSettings {
  const cur = getSettings(slug);
  const next = { ...cur, ...patch };
  db().settings[slug] = next;
  return next;
}

/** Mini-stats du jour. */
export function getStats(slug: string) {
  const since = new Date();
  since.setHours(0, 0, 0, 0);
  const jour = db().orders.filter(
    (o) => o.restaurantSlug === slug && o.createdAt >= since.getTime(),
  );
  const encaissees = jour.filter((o) => o.status !== "refused");
  const ca = encaissees.reduce((s, o) => s + o.total, 0);
  const acceptDelais = jour
    .map((o) => {
      const acc = o.events.find((e) => e.type === "accepted");
      return acc ? (acc.at - o.createdAt) / 1000 : null;
    })
    .filter((x): x is number => x !== null);
  const delaiMoyen = acceptDelais.length
    ? Math.round(acceptDelais.reduce((s, x) => s + x, 0) / acceptDelais.length)
    : 0;
  return {
    nbCommandes: jour.length,
    ca: Number(ca.toFixed(2)),
    panierMoyen: encaissees.length ? Number((ca / encaissees.length).toFixed(2)) : 0,
    delaiAcceptationMoyenSec: delaiMoyen,
  };
}
