"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useStaff } from "./StaffProvider";
import { bipNouvelleCommande } from "./sound";
import type { Order, RestaurantSettings } from "@/lib/staff/types";

const INTERVALLE = 2500; // polling court (v1)

/**
 * Récupère les commandes actives du resto en temps réel (polling court) et
 * gère la résilience : au chargement on resynchronise TOUT depuis le serveur
 * (source de vérité), on maintient un indicateur de connexion, et on détecte
 * les nouvelles commandes (bip + flash).
 */
export function useOrders() {
  const { resto, setConnexion } = useStaff();
  const [orders, setOrders] = useState<Order[]>([]);
  const [settings, setSettings] = useState<RestaurantSettings | null>(null);
  const [nouvelles, setNouvelles] = useState<Set<string>>(new Set());
  const connus = useRef<Set<string>>(new Set());
  const premier = useRef(true);

  const charger = useCallback(async () => {
    try {
      const res = await fetch(`/api/staff/orders?resto=${resto}`, { cache: "no-store" });
      if (!res.ok) throw new Error("http");
      const data = (await res.json()) as { orders: Order[]; settings: RestaurantSettings };

      // Détection des nouvelles commandes « paid » entrantes.
      const idsPaid = data.orders.filter((o) => o.status === "paid").map((o) => o.id);
      if (!premier.current) {
        const fraiches = idsPaid.filter((id) => !connus.current.has(id));
        if (fraiches.length > 0) {
          bipNouvelleCommande();
          setNouvelles((prev) => {
            const n = new Set(prev);
            fraiches.forEach((id) => n.add(id));
            return n;
          });
          fraiches.forEach((id) =>
            setTimeout(() => {
              setNouvelles((prev) => {
                const n = new Set(prev);
                n.delete(id);
                return n;
              });
            }, 6000),
          );
        }
      }
      connus.current = new Set(data.orders.map((o) => o.id));
      premier.current = false;

      setOrders(data.orders);
      setSettings(data.settings);
      setConnexion("ok");
    } catch {
      setConnexion("lost");
    }
  }, [resto, setConnexion]);

  // Resync au changement de resto.
  useEffect(() => {
    premier.current = true;
    connus.current = new Set();
    setConnexion("connecting");
    charger();
    const t = setInterval(charger, INTERVALLE);
    return () => clearInterval(t);
  }, [charger, setConnexion]);

  return { orders, settings, nouvelles, refresh: charger };
}
