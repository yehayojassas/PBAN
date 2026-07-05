/**
 * Génère des créneaux de retrait/livraison à venir.
 * À appeler côté client uniquement (dépend de l'heure courante → éviter en SSR).
 */
export type Creneau = { value: string; label: string };

export function creneauxDuJour(pasMinutes = 15, nb = 12): Creneau[] {
  const now = new Date();
  const creneaux: Creneau[] = [
    { value: "asap", label: "Dès que possible" },
  ];

  // Arrondit au prochain pas, +30 min de délai de préparation.
  const start = new Date(now.getTime() + 30 * 60 * 1000);
  const reste = start.getMinutes() % pasMinutes;
  if (reste !== 0) start.setMinutes(start.getMinutes() + (pasMinutes - reste));
  start.setSeconds(0, 0);

  for (let i = 0; i < nb; i++) {
    const d = new Date(start.getTime() + i * pasMinutes * 60 * 1000);
    // On s'arrête après 21h (fermeture indicative).
    if (d.getHours() >= 21) break;
    const hh = d.getHours().toString().padStart(2, "0");
    const mm = d.getMinutes().toString().padStart(2, "0");
    creneaux.push({ value: `${hh}:${mm}`, label: `${hh}:${mm}` });
  }
  return creneaux;
}
