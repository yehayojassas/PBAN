"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { StaffSession } from "@/lib/staff/types";

export type Connexion = "connecting" | "ok" | "lost";

type Ctx = {
  session: StaffSession;
  resto: string;
  setResto: (slug: string) => void;
  connexion: Connexion;
  setConnexion: (c: Connexion) => void;
};

const StaffCtx = createContext<Ctx | null>(null);

export function useStaff() {
  const c = useContext(StaffCtx);
  if (!c) throw new Error("useStaff hors StaffProvider");
  return c;
}

export function StaffProvider({
  session,
  children,
}: {
  session: StaffSession;
  children: React.ReactNode;
}) {
  const [resto, setResto] = useState<string>(session.restaurantSlug ?? "grancy");
  const [connexion, setConnexion] = useState<Connexion>("connecting");

  // Wake Lock : empêche la mise en veille pendant le service.
  const lockRef = useRef<WakeLockSentinel | null>(null);
  useEffect(() => {
    let actif = true;
    async function acquerir() {
      try {
        if ("wakeLock" in navigator && actif) {
          lockRef.current = await navigator.wakeLock.request("screen");
        }
      } catch {
        /* non supporté / refusé : sans conséquence */
      }
    }
    acquerir();
    const onVisible = () => {
      if (document.visibilityState === "visible") acquerir();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      actif = false;
      document.removeEventListener("visibilitychange", onVisible);
      lockRef.current?.release().catch(() => {});
      lockRef.current = null;
    };
  }, []);

  return (
    <StaffCtx.Provider value={{ session, resto, setResto, connexion, setConnexion }}>
      {children}
    </StaffCtx.Provider>
  );
}
