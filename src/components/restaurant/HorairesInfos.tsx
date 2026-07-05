"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import type { Restaurant } from "@/types";

/** Index du jour de la semaine (0 = Lundi … 6 = Dimanche). */
function jourIndexLundi(d: Date) {
  return (d.getDay() + 6) % 7;
}

export function HorairesInfos({ restaurant }: { restaurant: Restaurant }) {
  // Jour courant calculé côté client (évite tout décalage d'hydratation).
  const [aujourdHui, setAujourdHui] = useState<number | null>(null);
  useEffect(() => setAujourdHui(jourIndexLundi(new Date())), []);

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {/* Coordonnées */}
      <div className="bg-white rounded-[var(--radius-card)] p-6 shadow-[var(--shadow-soft)]">
        <h3 className="font-round font-bold text-xl mb-4">Nous trouver</h3>
        <ul className="space-y-3 text-sm">
          <li className="flex gap-3">
            <span className="text-grass-deep shrink-0 mt-0.5">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 21s7-6.5 7-12a7 7 0 10-14 0c0 5.5 7 12 7 12z" stroke="currentColor" strokeWidth="1.8" />
                <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </span>
            <span>{restaurant.adresse}<br />{restaurant.npa} {restaurant.ville}</span>
          </li>
          <li className="flex gap-3 items-center">
            <span className="text-grass-deep shrink-0">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 5c0 8 7 15 15 15l-2-4-4-1-2-2-2-2-1-4-4-2z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
              </svg>
            </span>
            <a href={`tel:${restaurant.telephone.replace(/\s/g, "")}`} className="hover:text-grass-deep transition-colors">
              {restaurant.telephone}
            </a>
          </li>
        </ul>
      </div>

      {/* Horaires */}
      <div className="bg-white rounded-[var(--radius-card)] p-6 shadow-[var(--shadow-soft)]">
        <h3 className="font-round font-bold text-xl mb-4">Horaires</h3>
        <ul className="text-sm">
          {restaurant.horaires.map((h, i) => {
            const actif = aujourdHui === i;
            const ferme = h.heures.toLowerCase() === "fermé";
            return (
              <li
                key={h.jour}
                className={cn(
                  "flex items-center justify-between gap-4 py-1.5 px-2 rounded-lg",
                  actif && "bg-lime-soft font-semibold",
                )}
              >
                <span className={cn(actif ? "text-ink" : "text-ink/70")}>
                  {h.jour}
                  {actif && <span className="ml-2 text-xs text-grass-deep">aujourd'hui</span>}
                </span>
                <span className={cn(ferme ? "text-coral" : "text-ink", "tabular-nums whitespace-nowrap")}>
                  {h.heures}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
