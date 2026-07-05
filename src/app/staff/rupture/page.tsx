"use client";

import { useEffect, useMemo, useState } from "react";
import { useStaff } from "@/components/staff/StaffProvider";
import { bowls } from "@/data/bowls";
import { ingredients, categoriesIngredient } from "@/data/ingredients";
import { cn } from "@/lib/cn";

type Item = { id: string; nom: string; emoji: string; groupe: string };

const items: Item[] = [
  ...bowls.map((b) => ({ id: b.id, nom: b.nom, emoji: "🥣", groupe: "Bowls" })),
  ...ingredients.map((i) => ({
    id: i.id,
    nom: i.nom,
    emoji: i.emoji,
    groupe: categoriesIngredient.find((c) => c.id === i.categorie)?.label ?? "Ingrédients",
  })),
];

const groupes = ["Bowls", ...categoriesIngredient.map((c) => c.label)];

export default function RupturePage() {
  const { resto } = useStaff();
  const [rupture, setRupture] = useState<Set<string>>(new Set());
  const [q, setQ] = useState("");
  const [groupe, setGroupe] = useState<string>("Tous");

  useEffect(() => {
    fetch(`/api/staff/availability?resto=${resto}`, { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setRupture(new Set(d.rupture ?? [])))
      .catch(() => {});
  }, [resto]);

  async function toggle(id: string) {
    const enRupture = rupture.has(id);
    // On bascule : si en rupture → redevient dispo, sinon → rupture.
    const next = new Set(rupture);
    enRupture ? next.delete(id) : next.add(id);
    setRupture(next); // retour visuel immédiat
    const res = await fetch(`/api/staff/availability?resto=${resto}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itemId: id, disponible: enRupture }),
    });
    if (res.ok) {
      const d = await res.json();
      setRupture(new Set(d.rupture ?? []));
    }
  }

  const filtres = useMemo(() => {
    const t = q.trim().toLowerCase();
    return items.filter(
      (it) =>
        (groupe === "Tous" || it.groupe === groupe) &&
        (!t || it.nom.toLowerCase().includes(t)),
    );
  }, [q, groupe]);

  return (
    <div className="h-[calc(100dvh-6.5rem)] overflow-y-auto p-4 text-white">
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <h1 className="font-round font-bold text-2xl">Rupture / 86</h1>
        <span className="text-white/50 text-sm">
          {rupture.size} en rupture · effet immédiat sur le site
        </span>
        <div className="flex-1" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Rechercher…"
          className="rounded-xl bg-white/10 px-4 py-2.5 outline-none placeholder:text-white/40 min-w-52"
        />
      </div>

      {/* Filtres catégorie */}
      <div className="flex flex-wrap gap-2 mb-5">
        {["Tous", ...groupes].map((g) => (
          <button
            key={g}
            onClick={() => setGroupe(g)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-round font-semibold",
              groupe === g ? "bg-white text-ink" : "bg-white/10 text-white/70",
            )}
          >
            {g}
          </button>
        ))}
      </div>

      {/* Grille */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {filtres.map((it) => {
          const off = rupture.has(it.id);
          return (
            <button
              key={it.id}
              onClick={() => toggle(it.id)}
              aria-pressed={off}
              className={cn(
                "relative rounded-2xl p-4 text-left min-h-24 transition-all active:scale-[0.98]",
                off ? "bg-coral text-white" : "bg-white text-ink",
              )}
            >
              <div className="text-2xl">{it.emoji}</div>
              <div className="font-round font-semibold text-sm mt-1 leading-tight">{it.nom}</div>
              <div className={cn("text-xs mt-1 font-bold", off ? "text-white" : "text-grass-deep")}>
                {off ? "● En rupture — tap pour rétablir" : "● Disponible"}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
