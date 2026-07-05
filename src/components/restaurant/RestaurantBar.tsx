import Link from "next/link";
import type { Restaurant } from "@/types";

/** Barre « Où récupérer votre bowl ? » avec le resto actif + changement. */
export function RestaurantBar({ restaurant }: { restaurant: Restaurant }) {
  return (
    <div className="bg-ink text-cream">
      <div className="container-app py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid place-items-center h-9 w-9 rounded-full bg-white/10 shrink-0">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 21s7-6.5 7-12a7 7 0 10-14 0c0 5.5 7 12 7 12z"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.8" />
            </svg>
          </span>
          <div className="leading-tight">
            <p className="text-xs text-cream/60">Où récupérer votre bowl ?</p>
            <p className="font-round font-semibold">
              {restaurant.nom} · {restaurant.tempsPreparation}
            </p>
          </div>
        </div>
        <Link
          href="/"
          className="text-sm font-medium font-round rounded-full border border-white/25 px-4 py-1.5 hover:bg-white/10 transition-colors"
        >
          Changer
        </Link>
      </div>
    </div>
  );
}
