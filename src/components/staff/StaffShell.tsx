"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useStaff } from "./StaffProvider";
import { restaurants, getRestaurant } from "@/data/restaurants";
import { cn } from "@/lib/cn";

const onglets = [
  { href: "/staff", label: "Commandes", exact: true },
  { href: "/staff/rupture", label: "Rupture / 86" },
  { href: "/staff/reglages", label: "Réglages" },
  { href: "/staff/historique", label: "Historique" },
];

const badgeConnexion = {
  ok: { txt: "En ligne", cls: "bg-grass text-white" },
  connecting: { txt: "Connexion…", cls: "bg-sun text-ink" },
  lost: { txt: "Reconnexion…", cls: "bg-coral text-white animate-pulse" },
};

export function StaffShell({ children }: { children: React.ReactNode }) {
  const { session, resto, setResto, connexion } = useStaff();
  const pathname = usePathname();
  const router = useRouter();

  async function deconnexion() {
    await fetch("/api/staff/logout", { method: "POST" });
    router.replace("/staff/login");
    router.refresh();
  }

  const restoNom = getRestaurant(resto)?.nom ?? resto;
  const b = badgeConnexion[connexion];

  return (
    <div className="min-h-dvh flex flex-col bg-ink text-white">
      {/* Barre du haut */}
      <header className="shrink-0 bg-black/40 border-b border-white/10">
        <div className="flex items-center gap-4 px-4 h-16">
          <span className="font-round font-bold text-lg">🥣 Staff</span>

          {/* Resto : sélecteur (manager) ou fixe (staff) */}
          {session.role === "manager" ? (
            <select
              value={resto}
              onChange={(e) => setResto(e.target.value)}
              className="bg-white/10 rounded-xl px-3 py-2 text-sm font-medium outline-none"
              aria-label="Restaurant"
            >
              {restaurants.map((r) => (
                <option key={r.slug} value={r.slug} className="text-ink">
                  {r.nom}
                </option>
              ))}
            </select>
          ) : (
            <span className="text-sm font-medium bg-white/10 rounded-xl px-3 py-2">
              {restoNom}
            </span>
          )}

          <span className={cn("ml-1 rounded-full px-3 py-1 text-xs font-semibold", b.cls)}>
            ● {b.txt}
          </span>

          <div className="flex-1" />

          <span className="text-sm text-white/60 hidden sm:block">{session.nom}</span>
          <button
            onClick={deconnexion}
            className="rounded-xl bg-white/10 hover:bg-white/20 px-3 py-2 text-sm font-medium"
          >
            Déconnexion
          </button>
        </div>

        {/* Onglets */}
        <nav className="flex gap-1 px-3 pb-2 overflow-x-auto">
          {onglets.map((o) => {
            const actif = o.exact ? pathname === o.href : pathname.startsWith(o.href);
            return (
              <Link
                key={o.href}
                href={o.href}
                className={cn(
                  "rounded-xl px-4 py-2.5 text-sm font-round font-semibold whitespace-nowrap transition-colors",
                  actif ? "bg-white text-ink" : "text-white/70 hover:bg-white/10",
                )}
              >
                {o.label}
              </Link>
            );
          })}
        </nav>
      </header>

      <main className="flex-1 min-h-0 bg-ink-soft">{children}</main>
    </div>
  );
}
