"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { LignePanier } from "@/types";

/**
 * État global de l'app : restaurant sélectionné + panier.
 * Persisté en localStorage, hydration-safe (flag `hydrated`).
 */
type AppState = {
  restaurantSlug: string | null;
  panier: LignePanier[];
  hydrated: boolean;

  selectRestaurant: (slug: string) => void;
  clearRestaurant: () => void;

  ajouterAuPanier: (ligne: Omit<LignePanier, "id" | "quantite"> & { quantite?: number }) => void;
  retirerDuPanier: (id: string) => void;
  changerQuantite: (id: string, quantite: number) => void;
  viderPanier: () => void;

  setHydrated: () => void;
};

let compteurLigne = 0;
function nouvelId() {
  compteurLigne += 1;
  return `ligne-${Date.now()}-${compteurLigne}`;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      restaurantSlug: null,
      panier: [],
      hydrated: false,

      selectRestaurant: (slug) => set({ restaurantSlug: slug }),
      clearRestaurant: () => set({ restaurantSlug: null }),

      ajouterAuPanier: (ligne) =>
        set((state) => {
          const quantite = ligne.quantite ?? 1;
          // Fusion des quantités pour les bowls signature identiques.
          if (ligne.type === "signature" && ligne.refId) {
            const existante = state.panier.find(
              (l) => l.type === "signature" && l.refId === ligne.refId,
            );
            if (existante) {
              return {
                panier: state.panier.map((l) =>
                  l.id === existante.id
                    ? { ...l, quantite: l.quantite + quantite }
                    : l,
                ),
              };
            }
          }
          return {
            panier: [...state.panier, { ...ligne, id: nouvelId(), quantite }],
          };
        }),

      retirerDuPanier: (id) =>
        set((state) => ({ panier: state.panier.filter((l) => l.id !== id) })),

      changerQuantite: (id, quantite) =>
        set((state) => ({
          panier: state.panier
            .map((l) => (l.id === id ? { ...l, quantite } : l))
            .filter((l) => l.quantite > 0),
        })),

      viderPanier: () => set({ panier: [] }),

      setHydrated: () => set({ hydrated: true }),
    }),
    {
      name: "planetbowl:app",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        restaurantSlug: state.restaurantSlug,
        panier: state.panier,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
      },
    },
  ),
);

/** Sélecteurs dérivés. */
export const selectNbArticles = (s: AppState) =>
  s.panier.reduce((n, l) => n + l.quantite, 0);

export const selectTotalPanier = (s: AppState) =>
  s.panier.reduce((t, l) => t + l.prix * l.quantite, 0);
