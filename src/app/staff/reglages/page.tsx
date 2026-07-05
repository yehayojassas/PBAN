"use client";

import { useEffect, useState } from "react";
import { useStaff } from "@/components/staff/StaffProvider";
import { getRestaurant } from "@/data/restaurants";
import { cn } from "@/lib/cn";
import type { RestaurantSettings } from "@/lib/staff/types";

const PREP_OPTIONS = ["15–20 min", "20–30 min", "30–40 min", "40–50 min"];

export default function ReglagesPage() {
  const { resto } = useStaff();
  const [settings, setSettings] = useState<RestaurantSettings | null>(null);
  const restaurant = getRestaurant(resto);
  const jourIdx = (new Date().getDay() + 6) % 7;

  useEffect(() => {
    fetch(`/api/staff/settings?resto=${resto}`, { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setSettings(d.settings))
      .catch(() => {});
  }, [resto]);

  async function patch(p: Partial<RestaurantSettings>) {
    setSettings((s) => (s ? { ...s, ...p } : s)); // retour immédiat
    const res = await fetch(`/api/staff/settings?resto=${resto}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(p),
    });
    if (res.ok) setSettings((await res.json()).settings);
  }

  if (!settings) return <div className="p-8 text-white/50">Chargement…</div>;

  return (
    <div className="h-[calc(100dvh-6.5rem)] overflow-y-auto p-4 md:p-6 text-white">
      <h1 className="font-round font-bold text-2xl mb-5">Réglages · {restaurant?.ville}</h1>

      <div className="grid md:grid-cols-2 gap-4 max-w-4xl">
        {/* Ouvrir / fermer */}
        <section className="bg-white text-ink rounded-2xl p-5">
          <h2 className="font-round font-bold text-lg">Service du jour</h2>
          <p className="text-ink/60 text-sm mt-1">
            Fermer arrête d'accepter de nouvelles commandes sur le site.
          </p>
          <div className="flex gap-2 mt-4">
            <button
              onClick={() => patch({ ouvertAujourdhui: true })}
              className={cn(
                "flex-1 rounded-xl py-4 font-round font-bold text-lg min-h-14",
                settings.ouvertAujourdhui ? "bg-grass text-white" : "bg-ink/10 text-ink",
              )}
            >
              Ouvert
            </button>
            <button
              onClick={() => patch({ ouvertAujourdhui: false })}
              className={cn(
                "flex-1 rounded-xl py-4 font-round font-bold text-lg min-h-14",
                !settings.ouvertAujourdhui ? "bg-coral text-white" : "bg-ink/10 text-ink",
              )}
            >
              Fermé
            </button>
          </div>
        </section>

        {/* Temps de prépa */}
        <section className="bg-white text-ink rounded-2xl p-5">
          <h2 className="font-round font-bold text-lg">Temps de préparation</h2>
          <p className="text-ink/60 text-sm mt-1">
            En rush, augmentez-le : les créneaux proposés au client s'ajustent.
          </p>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {PREP_OPTIONS.map((opt) => (
              <button
                key={opt}
                onClick={() => patch({ tempsPreparation: opt })}
                className={cn(
                  "rounded-xl py-3.5 font-round font-bold min-h-12",
                  settings.tempsPreparation === opt ? "bg-ink text-white" : "bg-ink/10 text-ink",
                )}
              >
                {opt}
              </button>
            ))}
          </div>
        </section>

        {/* Horaires du jour */}
        <section className="bg-white text-ink rounded-2xl p-5 md:col-span-2">
          <h2 className="font-round font-bold text-lg mb-3">Horaires</h2>
          <ul className="text-sm">
            {restaurant?.horaires.map((h, i) => (
              <li
                key={h.jour}
                className={cn(
                  "flex justify-between py-1.5 px-2 rounded-lg",
                  jourIdx === i && "bg-lime-soft font-semibold",
                )}
              >
                <span>{h.jour}{jourIdx === i && " · aujourd'hui"}</span>
                <span className="tabular-nums">{h.heures}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
