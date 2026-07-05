"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { formatCHF } from "@/lib/format";
import { trierIngredients } from "@/lib/staff/trierIngredients";
import type { Order, OrderAction } from "@/lib/staff/types";

function minutes(from: number, now: number) {
  return Math.max(0, Math.floor((now - from) / 60000));
}

/** Couleur du minuteur selon l'ancienneté (vert → orange → rouge). */
function tempsClasse(min: number) {
  if (min >= 12) return "bg-coral text-white";
  if (min >= 6) return "bg-sun text-ink";
  return "bg-white/15 text-white";
}

export function OrderCard({
  order,
  now,
  isNew,
  onAction,
}: {
  order: Order;
  now: number;
  isNew: boolean;
  onAction: (action: OrderAction) => Promise<void>;
}) {
  const [busy, setBusy] = useState<OrderAction | null>(null);
  const min = minutes(order.createdAt, now);

  async function faire(action: OrderAction) {
    if (action === "refuse" && !confirm("Refuser cette commande ? Elle sera remboursée.")) return;
    setBusy(action);
    try {
      await onAction(action);
    } finally {
      setBusy(null);
    }
  }

  const btn =
    "flex-1 rounded-xl font-round font-bold text-base py-3 min-h-12 transition-all active:scale-[0.98] disabled:opacity-50";

  return (
    <article
      className={cn(
        "rounded-2xl bg-white text-ink p-4 shadow-lg",
        isNew && "ring-4 ring-grass animate-pulse",
      )}
    >
      {/* En-tête : numéro + minuteur */}
      <div className="flex items-center justify-between gap-2">
        <span className="font-round font-bold text-lg tabular-nums">{order.id}</span>
        <span className={cn("rounded-full px-3 py-1 text-sm font-bold tabular-nums", tempsClasse(min))}>
          {min} min
        </span>
      </div>

      {/* Type + créneau + paiement */}
      <div className="flex items-center flex-wrap gap-2 mt-2 text-sm">
        <span className="font-semibold">
          {order.mode === "livraison" ? "🛵 Livraison" : "🏠 Retrait"}
        </span>
        <span className="text-ink/50">· {order.creneau}</span>
        <span className="ml-auto rounded-full bg-grass/15 text-grass-deep px-2 py-0.5 text-xs font-bold">
          payé · {order.paiement}
        </span>
      </div>

      {/* Client */}
      <div className="mt-2 text-sm">
        <span className="font-semibold">{order.client.nom}</span>
        {order.client.tel && <span className="text-ink/50"> · {order.client.tel}</span>}
        {order.mode === "livraison" && order.client.adresse && (
          <div className="text-ink/60 text-xs mt-0.5">{order.client.adresse}</div>
        )}
      </div>

      {/* Lignes */}
      <ul className="mt-3 space-y-1.5 border-t border-ink/10 pt-3">
        {order.lignes.map((l, i) => (
          <li key={i}>
            <div className="flex justify-between gap-2 font-medium">
              <span>
                <span className="tabular-nums">{l.quantite}×</span> {l.nom}
              </span>
              <span className="text-ink/50 whitespace-nowrap">{formatCHF(l.prix * l.quantite)}</span>
            </div>
            {l.type === "compose" && l.ingredients && (
              <div className="text-xs text-ink/60 mt-0.5 leading-snug">
                {trierIngredients(l.ingredients).join(" · ")}
              </div>
            )}
          </li>
        ))}
      </ul>

      <div className="flex justify-between mt-3 pt-2 border-t border-ink/10 font-bold">
        <span>Total</span>
        <span>{formatCHF(order.total)}</span>
      </div>

      {/* Actions selon le statut */}
      <div className="flex gap-2 mt-4">
        {order.status === "paid" && (
          <>
            <button disabled={!!busy} onClick={() => faire("accept")} className={cn(btn, "bg-grass text-white")}>
              {busy === "accept" ? "…" : "✅ Accepter"}
            </button>
            <button disabled={!!busy} onClick={() => faire("refuse")} className={cn(btn, "bg-coral/15 text-coral")}>
              {busy === "refuse" ? "…" : "❌ Refuser"}
            </button>
          </>
        )}

        {(order.status === "accepted" || order.status === "preparing") && (
          <>
            <button disabled={!!busy} onClick={() => faire("ready")} className={cn(btn, "bg-grass text-white")}>
              {busy === "ready" ? "…" : "🍱 Prête"}
            </button>
            <button disabled={!!busy} onClick={() => faire("reprint")} className={cn(btn, "flex-none px-4 bg-ink/10 text-ink")}>
              🖨️
            </button>
          </>
        )}

        {order.status === "ready" && order.mode === "retrait" && (
          <>
            <button disabled={!!busy} onClick={() => faire("complete")} className={cn(btn, "bg-ink text-white")}>
              {busy === "complete" ? "…" : "✔️ Remise au client"}
            </button>
            <button disabled={!!busy} onClick={() => faire("reprint")} className={cn(btn, "flex-none px-4 bg-ink/10 text-ink")}>
              🖨️
            </button>
          </>
        )}

        {order.status === "ready" && order.mode === "livraison" && (
          <button disabled={!!busy} onClick={() => faire("out_for_delivery")} className={cn(btn, "bg-ink text-white")}>
            {busy === "out_for_delivery" ? "…" : "🛵 Partie en livraison"}
          </button>
        )}

        {order.status === "out_for_delivery" && (
          <button disabled={!!busy} onClick={() => faire("complete")} className={cn(btn, "bg-grass text-white")}>
            {busy === "complete" ? "…" : "✔️ Livrée"}
          </button>
        )}
      </div>

      {order.acceptedBy && (
        <p className="text-[11px] text-ink/40 mt-2">Acceptée par {order.acceptedBy}</p>
      )}
    </article>
  );
}
