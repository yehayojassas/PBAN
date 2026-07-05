/** Formatage des prix au format suisse : "17.90 CHF", "1'234.50 CHF". */
const chf = new Intl.NumberFormat("fr-CH", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatCHF(montant: number): string {
  return `${chf.format(montant)} CHF`;
}
