"use client";

import { useEffect, useState } from "react";
import { useStaff } from "@/components/staff/StaffProvider";
import { useOrders } from "@/components/staff/useOrders";
import { OrderCard } from "@/components/staff/OrderCard";
import { debloquerSon } from "@/components/staff/sound";
import { cn } from "@/lib/cn";
import type { Order, OrderAction, OrderStatus } from "@/lib/staff/types";

const COLONNES: { titre: string; statuts: OrderStatus[]; accent: string }[] = [
  { titre: "Nouvelles", statuts: ["paid"], accent: "border-grass" },
  { titre: "En préparation", statuts: ["accepted", "preparing"], accent: "border-sun" },
  { titre: "Prêtes", statuts: ["ready", "out_for_delivery"], accent: "border-white/30" },
];

export default function BoardPage() {
  const { resto, connexion } = useStaff();
  const { orders, settings, nouvelles, refresh } = useOrders();
  const [now, setNow] = useState(() => Date.now());

  // Horloge (couleur des minuteurs).
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 15000);
    return () => clearInterval(t);
  }, []);

  // Débloque l'audio au premier geste.
  useEffect(() => {
    const h = () => debloquerSon();
    window.addEventListener("pointerdown", h, { once: true });
    return () => window.removeEventListener("pointerdown", h);
  }, []);

  async function action(order: Order, act: OrderAction) {
    const res = await fetch(`/api/staff/orders/${order.id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: act }),
    });
    if (!res.ok) {
      const j = await res.json().catch(() => ({}));
      alert(j.error ?? "Action refusée par le serveur.");
    }
    await refresh(); // pas d'état optimiste : on attend la vérité serveur
  }

  async function simuler() {
    debloquerSon();
    await fetch(`/api/staff/orders?resto=${resto}`, { method: "POST" });
    await refresh();
  }

  return (
    <div className="h-[calc(100dvh-6.5rem)] flex flex-col">
      {/* Bandeau reconnexion */}
      {connexion === "lost" && (
        <div className="bg-coral text-white text-center py-2 font-semibold text-sm">
          Connexion perdue — reconnexion en cours… Le board se resynchronisera automatiquement.
        </div>
      )}
      {settings && !settings.ouvertAujourdhui && (
        <div className="bg-sun text-ink text-center py-2 font-semibold text-sm">
          Restaurant fermé aujourd'hui — aucune nouvelle commande acceptée.
        </div>
      )}

      {/* Barre d'outils */}
      <div className="flex items-center gap-3 px-4 py-2 text-white/70 text-sm">
        <span>{orders.length} commande{orders.length > 1 ? "s" : ""} active{orders.length > 1 ? "s" : ""}</span>
        <div className="flex-1" />
        <button onClick={simuler} className="rounded-lg bg-white/10 hover:bg-white/20 px-3 py-1.5 font-medium">
          + Commande (démo)
        </button>
        <button onClick={() => refresh()} className="rounded-lg bg-white/10 hover:bg-white/20 px-3 py-1.5 font-medium">
          ⟳ Rafraîchir
        </button>
      </div>

      {/* Colonnes */}
      <div className="flex-1 min-h-0 grid grid-cols-3 gap-3 px-3 pb-3">
        {COLONNES.map((col) => {
          const cartes = orders.filter((o) => col.statuts.includes(o.status));
          return (
            <section key={col.titre} className={cn("flex flex-col min-h-0 rounded-2xl bg-black/25 border-t-4", col.accent)}>
              <h2 className="px-4 py-3 font-round font-bold text-white flex items-center justify-between">
                {col.titre}
                <span className="text-sm bg-white/15 rounded-full px-2.5 py-0.5">{cartes.length}</span>
              </h2>
              <div className="flex-1 min-h-0 overflow-y-auto px-3 pb-3 space-y-3">
                {cartes.length === 0 && (
                  <p className="text-white/30 text-sm text-center py-8">Aucune commande</p>
                )}
                {cartes.map((o) => (
                  <OrderCard
                    key={o.id}
                    order={o}
                    now={now}
                    isNew={nouvelles.has(o.id)}
                    onAction={(act) => action(o, act)}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
