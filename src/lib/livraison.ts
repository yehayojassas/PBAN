/** Paramètres de livraison (v1, mock — ajustables côté métier). */
export const LIVRAISON = {
  frais: 5.9, // CHF
  seuilGratuit: 40, // livraison offerte dès ce montant
};

export type ModeRetrait = "retrait" | "livraison";

/** Frais de livraison selon le mode et le sous-total. */
export function fraisLivraison(mode: ModeRetrait, sousTotal: number): number {
  if (mode === "retrait") return 0;
  return sousTotal >= LIVRAISON.seuilGratuit ? 0 : LIVRAISON.frais;
}
