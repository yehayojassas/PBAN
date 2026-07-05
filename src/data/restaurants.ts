import type { Restaurant } from "@/types";

/**
 * Restaurants Planet Bowl (Suisse romande).
 * Adresses, téléphones et horaires réels repris des sites d'origine
 * (grancy/saintlaurent/…/planetbowl.ch, planetbowlvevey.ch) — juillet 2026.
 */

const JOURS = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];

/** Construit les horaires d'une semaine depuis une liste de 7 chaînes. */
function semaine(heures: [string, string, string, string, string, string, string]) {
  return JOURS.map((jour, i) => ({ jour, heures: heures[i] }));
}

const H_CONTINU = "10:00 – 21:00";

export const restaurants: Restaurant[] = [
  {
    slug: "grancy",
    nom: "Lausanne – Grancy",
    ville: "Lausanne",
    npa: "1006",
    adresse: "Boulevard de Grancy 58",
    telephone: "021 218 49 48",
    horaires: semaine([
      H_CONTINU, H_CONTINU, H_CONTINU, H_CONTINU, H_CONTINU, H_CONTINU, "11:00 – 21:00",
    ]),
    tempsPreparation: "15–20 min",
    couleurCarte: "vert",
    favori: true,
    coords: { lat: 46.5163, lng: 6.6275 },
  },
  {
    slug: "saint-laurent",
    nom: "Lausanne – Saint-Laurent",
    ville: "Lausanne",
    npa: "1003",
    adresse: "Rue Saint-Laurent 38",
    telephone: "021 217 76 17",
    horaires: semaine([
      "11:30–14:00 · 17:45–21:00",
      "11:30–14:00 · 17:45–21:00",
      "11:30–14:00 · 17:45–21:00",
      "11:30–14:00 · 17:45–21:00",
      "11:30–14:00 · 17:45–21:00",
      "11:30–14:00 · 17:45–21:00",
      "11:30 – 21:30",
    ]),
    tempsPreparation: "15–20 min",
    couleurCarte: "corail",
    coords: { lat: 46.523, lng: 6.635 },
  },
  {
    slug: "vevey",
    nom: "Vevey",
    ville: "Vevey",
    npa: "1800",
    adresse: "Rue du Lac 8",
    telephone: "021 922 06 11",
    horaires: semaine([
      "11:30 – 21:30", "11:30 – 21:30", "11:30 – 21:30", "11:30 – 21:30",
      "11:30 – 22:00", "12:00 – 22:00", "12:00 – 22:30",
    ]),
    tempsPreparation: "15 min",
    couleurCarte: "jaune",
    coords: { lat: 46.459, lng: 6.843 },
    sansCategories: ["douceur"], // Vevey ne propose pas de desserts (site officiel)
  },
  {
    slug: "yverdon",
    nom: "Yverdon-les-Bains",
    ville: "Yverdon-les-Bains",
    npa: "1400",
    adresse: "Rue du Milieu 6",
    telephone: "024 438 88 85",
    horaires: semaine([
      "10:30 – 21:00", "10:30 – 21:00", "10:30 – 21:00", "10:30 – 21:00",
      "10:30 – 21:00", "10:30 – 21:00", "10:30 – 21:00",
    ]),
    tempsPreparation: "15–20 min",
    couleurCarte: "vert",
    coords: { lat: 46.7785, lng: 6.641 },
    sansCategories: ["douceur"], // Yverdon ne propose pas de desserts
  },
  {
    slug: "renens",
    nom: "Renens",
    ville: "Renens",
    npa: "1020",
    adresse: "Rue de la Gare de Triage 6",
    telephone: "076 693 05 26",
    horaires: semaine([
      "09:00 – 22:00", "09:30 – 22:00", "09:00 – 22:00", "09:00 – 22:00",
      "09:00 – 22:00", "09:00 – 22:00", "17:00 – 21:00",
    ]),
    tempsPreparation: "15 min",
    couleurCarte: "corail",
    coords: { lat: 46.537, lng: 6.582 },
  },
  {
    slug: "geneve",
    nom: "Genève",
    ville: "Genève",
    npa: "1201",
    adresse: "Rue du Môle 31",
    telephone: "022 314 48 42",
    horaires: semaine([
      "11:00–14:30 · 18:00–21:00",
      "11:00–14:30 · 18:00–21:00",
      "11:00–14:30 · 18:00–21:00",
      "11:00–14:30 · 18:00–21:00",
      "11:00–14:30 · 18:00–21:00",
      "11:00–14:30 · 18:00–21:00",
      "Fermé",
    ]),
    tempsPreparation: "20 min",
    couleurCarte: "jaune",
    favori: true,
    coords: { lat: 46.21, lng: 6.147 },
  },
  {
    slug: "morges",
    nom: "Morges",
    ville: "Morges",
    npa: "1110",
    adresse: "Grand-Rue 6",
    telephone: "021 556 52 54",
    horaires: semaine([
      H_CONTINU, H_CONTINU, H_CONTINU, H_CONTINU, H_CONTINU, H_CONTINU, "17:00 – 21:00",
    ]),
    tempsPreparation: "15 min",
    couleurCarte: "vert",
    coords: { lat: 46.51, lng: 6.498 },
  },
  {
    slug: "romont",
    nom: "Romont",
    ville: "Romont",
    npa: "1680",
    adresse: "Place de la Gare 1",
    telephone: "026 652 32 58",
    horaires: semaine([
      "08:00 – 21:00", "08:00 – 21:00", "08:00 – 21:00", "08:00 – 21:00",
      "08:00 – 21:00", "10:00 – 21:00", "Fermé",
    ]),
    tempsPreparation: "15–20 min",
    couleurCarte: "corail",
    coords: { lat: 46.6935, lng: 6.912 },
  },
];

export function getRestaurant(slug: string): Restaurant | undefined {
  return restaurants.find((r) => r.slug === slug);
}
