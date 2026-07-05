"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { RestaurantCard } from "./RestaurantCard";
import { CurvyArrow, Heart } from "@/components/doodles";
import { restaurants } from "@/data/restaurants";

// Carte Leaflet : client-only (Leaflet a besoin de window).
const RealMap = dynamic(() => import("./RealMap").then((m) => m.RealMap), {
  ssr: false,
  loading: () => (
    <div className="h-[300px] sm:h-[380px] lg:h-[440px] rounded-[18px] bg-lime-soft animate-pulse" />
  ),
});

export function RestaurantFinder() {
  const [query, setQuery] = useState("");

  const resultats = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return restaurants;
    return restaurants.filter(
      (r) =>
        r.ville.toLowerCase().includes(q) ||
        r.nom.toLowerCase().includes(q) ||
        r.npa.includes(q),
    );
  }, [query]);

  const filtre = query.trim().length > 0;
  const featured = !filtre ? resultats[0] : null;
  const reste = featured ? resultats.slice(1) : resultats;

  return (
    <div>
      {/* En-tête */}
      <div className="mb-6">
        <h2 className="font-display uppercase text-4xl md:text-5xl text-ink leading-[0.95]">
          Nos restaurants
        </h2>
        <div className="flex items-center gap-2 mt-2">
          <span className="inline-block font-round font-semibold text-sm bg-lime text-ink rounded-full px-3 py-1">
            Près de chez vous
          </span>
          <CurvyArrow className="w-9 text-coral" />
        </div>
      </div>

      <div className="grid lg:grid-cols-[minmax(300px,360px)_1fr] gap-8 lg:gap-12 items-start">
        {/* Carte (affichée après les cartes sur mobile) */}
        <div className="order-2 lg:order-1 lg:sticky lg:top-24">
          <div className="bg-cream rounded-[var(--radius-card)] p-3 shadow-[var(--shadow-soft)]">
            <RealMap />
          </div>
          <p className="mt-5 font-hand text-2xl text-ink/70 flex items-center gap-2">
            Des ingrédients sélectionnés avec soin
            <Heart className="w-6 text-coral shrink-0" />
          </p>
        </div>

        {/* Recherche + grille bento (en premier sur mobile) */}
        <div className="order-1 lg:order-2">
        <div className="relative">
          <span className="absolute left-5 top-1/2 -translate-y-1/2 text-ink/40">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
              <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Votre ville ou code postal (ex. Lausanne, 1006)…"
            aria-label="Rechercher un restaurant par ville ou code postal"
            className="w-full rounded-full bg-white border border-ink/10 pl-13 pr-5 py-4 text-base shadow-[var(--shadow-soft)] outline-none focus:border-grass transition-colors"
          />
        </div>
        <p className="text-sm text-ink/50 mt-3 mb-5">
          {resultats.length} restaurant{resultats.length > 1 ? "s" : ""}
          {filtre ? " trouvé" + (resultats.length > 1 ? "s" : "") : " en Suisse romande"}
        </p>

        {resultats.length === 0 ? (
          <div className="py-10 text-center">
            <p className="font-round font-semibold text-xl">Aucun restaurant trouvé</p>
            <p className="text-ink/60 mt-2">Essayez une autre ville ou un autre code postal.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 auto-rows-fr">
            {featured && (
              <RestaurantCard
                restaurant={featured}
                size="large"
                priority
                index={0}
                className="sm:col-span-2"
              />
            )}
            {reste.map((r, i) => (
              <RestaurantCard
                key={r.slug}
                restaurant={r}
                index={i + (featured ? 1 : 0)}
                priority={!featured && i < 2}
              />
            ))}
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
