"use client";

import { useEffect, useState } from "react";
import { useStaff } from "@/components/staff/StaffProvider";
import { formatCHF } from "@/lib/format";
import { trierIngredients } from "@/lib/staff/trierIngredients";
import { cn } from "@/lib/cn";
import type { Order } from "@/lib/staff/types";

type Stats = {
  nbCommandes: number;
  ca: number;
  panierMoyen: number;
  delaiAcceptationMoyenSec: number;
};

const EVENT_LABEL: Record<string, string> = {
  created: "Reçue",
  accepted: "Acceptée",
  refused: "Refusée",
  ready: "Prête",
  out_for_delivery: "Partie en livraison",
  completed: "Terminée",
  reprint: "Ticket réimprimé",
};

function heure(ts: number) {
  return new Date(ts).toLocaleTimeString("fr-CH", { hour: "2-digit", minute: "2-digit" });
}

export default function HistoriquePage() {
  const { resto } = useStaff();
  const [orders, setOrders] = useState<Order[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState<Order | null>(null);

  async function charger(query = "") {
    const res = await fetch(`/api/staff/history?resto=${resto}&q=${encodeURIComponent(query)}`, { cache: "no-store" });
    const d = await res.json();
    setOrders(d.orders ?? []);
    setStats(d.stats ?? null);
  }

  useEffect(() => {
    charger("");
    setSel(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resto]);

  async function reimprimer(id: string) {
    await fetch(`/api/staff/orders/${id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "reprint" }),
    });
    charger(q);
  }

  return (
    <div className="h-[calc(100dvh-6.5rem)] overflow-y-auto p-4 text-white">
      {/* Mini-stats */}
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
          {[
            ["Commandes du jour", String(stats.nbCommandes)],
            ["Chiffre d'affaires", formatCHF(stats.ca)],
            ["Panier moyen", formatCHF(stats.panierMoyen)],
            ["Accept. moyenne", `${stats.delaiAcceptationMoyenSec}s`],
          ].map(([label, val]) => (
            <div key={label} className="bg-white/10 rounded-2xl p-4">
              <div className="text-white/50 text-xs">{label}</div>
              <div className="font-round font-bold text-2xl mt-1">{val}</div>
            </div>
          ))}
        </div>
      )}

      <form
        onSubmit={(e) => { e.preventDefault(); charger(q); }}
        className="flex gap-2 mb-4"
      >
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Numéro ou nom du client…"
          className="flex-1 rounded-xl bg-white/10 px-4 py-2.5 outline-none placeholder:text-white/40"
        />
        <button className="rounded-xl bg-white/15 hover:bg-white/25 px-4 font-medium">Rechercher</button>
      </form>

      <div className="grid lg:grid-cols-[1fr_360px] gap-4 items-start">
        {/* Liste */}
        <ul className="space-y-2">
          {orders.length === 0 && <li className="text-white/40 py-8 text-center">Aucune commande.</li>}
          {orders.map((o) => (
            <li key={o.id}>
              <button
                onClick={() => setSel(o)}
                className={cn(
                  "w-full text-left rounded-xl px-4 py-3 flex items-center gap-3 transition-colors",
                  sel?.id === o.id ? "bg-white text-ink" : "bg-white/10 hover:bg-white/15",
                )}
              >
                <span className="font-round font-bold tabular-nums">{o.id}</span>
                <span className="text-sm opacity-70">{o.client.nom}</span>
                <span className="ml-auto text-sm">{formatCHF(o.total)}</span>
                <span
                  className={cn(
                    "text-xs font-bold rounded-full px-2 py-0.5",
                    o.status === "refused" ? "bg-coral text-white" : "bg-grass text-white",
                  )}
                >
                  {o.status === "refused" ? "Refusée" : "Terminée"}
                </span>
              </button>
            </li>
          ))}
        </ul>

        {/* Détail */}
        {sel && (
          <aside className="bg-white text-ink rounded-2xl p-5 lg:sticky lg:top-2">
            <div className="flex items-center justify-between">
              <h2 className="font-round font-bold text-xl">{sel.id}</h2>
              <button onClick={() => setSel(null)} className="text-ink/40 lg:hidden">✕</button>
            </div>
            <p className="text-sm text-ink/60">
              {sel.mode === "livraison" ? "Livraison" : "Retrait"} · {sel.client.nom}
              {sel.client.tel ? ` · ${sel.client.tel}` : ""}
            </p>

            <ul className="mt-3 border-t border-ink/10 pt-3 space-y-1.5 text-sm">
              {sel.lignes.map((l, i) => (
                <li key={i}>
                  <div className="flex justify-between font-medium">
                    <span>{l.quantite}× {l.nom}</span>
                    <span>{formatCHF(l.prix * l.quantite)}</span>
                  </div>
                  {l.ingredients && (
                    <div className="text-xs text-ink/50">{trierIngredients(l.ingredients).join(" · ")}</div>
                  )}
                </li>
              ))}
            </ul>
            <div className="flex justify-between font-bold border-t border-ink/10 mt-2 pt-2">
              <span>Total ({sel.paiement})</span>
              <span>{formatCHF(sel.total)}</span>
            </div>

            {/* Journal d'événements */}
            <h3 className="font-round font-semibold text-sm mt-4 mb-1">Journal</h3>
            <ul className="text-xs text-ink/70 space-y-1">
              {sel.events.map((e, i) => (
                <li key={i} className="flex justify-between gap-2">
                  <span>{EVENT_LABEL[e.type] ?? e.type} · {e.canal}{e.par ? ` (${e.par})` : ""}</span>
                  <span className="tabular-nums text-ink/40">{heure(e.at)}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => reimprimer(sel.id)}
              className="mt-4 w-full rounded-xl bg-ink text-white font-round font-semibold py-3 min-h-12"
            >
              🖨️ Réimprimer le ticket
            </button>
          </aside>
        )}
      </div>
    </div>
  );
}
