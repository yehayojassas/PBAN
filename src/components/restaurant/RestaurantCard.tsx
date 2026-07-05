"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Star } from "@/components/doodles";
import { cn } from "@/lib/cn";
import { useAppStore } from "@/store/useAppStore";
import type { Restaurant } from "@/types";

const toneParCouleur = {
  vert: "vert",
  corail: "corail",
  jaune: "jaune",
} as const;

const badgeTone = {
  vert: "grass",
  corail: "coral",
  jaune: "sun",
} as const;

// Contour de sélection / survol par couleur de carte
const ringSelect = {
  vert: "ring-grass",
  corail: "ring-coral",
  jaune: "ring-sun",
} as const;

const ringHover = {
  vert: "hover:ring-grass",
  corail: "hover:ring-coral",
  jaune: "hover:ring-sun",
} as const;

export function RestaurantCard({
  restaurant,
  priority = false,
  size = "normal",
  index = 0,
  className,
}: {
  restaurant: Restaurant;
  priority?: boolean;
  size?: "normal" | "large";
  index?: number;
  className?: string;
}) {
  const router = useRouter();
  const selectRestaurant = useAppStore((s) => s.selectRestaurant);
  const clearRestaurant = useAppStore((s) => s.clearRestaurant);
  const hydrated = useAppStore((s) => s.hydrated);
  const selectedSlug = useAppStore((s) => s.restaurantSlug);
  const selectionne = hydrated && selectedSlug === restaurant.slug;

  function choisir() {
    selectRestaurant(restaurant.slug);
    router.push(`/${restaurant.slug}`);
  }

  const photo = restaurant.image ?? `/images/restaurants/${restaurant.slug}.jpg`;
  const large = size === "large";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.3), ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className={cn("h-full", className)}
    >
      <Card
        tone={toneParCouleur[restaurant.couleurCarte]}
        className={cn(
          "group relative h-full flex p-0 overflow-hidden transition-all ring-0 ring-offset-2 ring-offset-cream",
          "hover:ring-4",
          ringHover[restaurant.couleurCarte],
          large ? "flex-col sm:flex-row" : "flex-col",
          selectionne && cn("ring-4", ringSelect[restaurant.couleurCarte]),
        )}
      >
        {selectionne && (
          <button
            type="button"
            onClick={() => clearRestaurant()}
            aria-label="Désélectionner ce restaurant"
            className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-ink text-white px-3 py-1 text-xs font-semibold font-round shadow-sm hover:bg-coral transition-colors"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12l4 4 10-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Sélectionné
            <span className="ml-0.5 text-white/70">✕</span>
          </button>
        )}
        {/* Visuel */}
        <div
          className={cn(
            "relative overflow-hidden shrink-0",
            large ? "aspect-[16/10] sm:aspect-auto sm:w-1/2" : "aspect-[16/10]",
          )}
        >
          <Image
            src={photo}
            alt={`Restaurant Planet Bowl — ${restaurant.nom}`}
            fill
            sizes={large ? "(max-width: 640px) 100vw, 40vw" : "(max-width: 768px) 100vw, 30vw"}
            priority={priority}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {restaurant.favori && (
            <span
              className="absolute top-3 right-3 grid place-items-center h-9 w-9 rounded-full bg-white/90 text-sun shadow-sm"
              title="Restaurant favori"
            >
              <Star className="w-5" filled />
            </span>
          )}
        </div>

        {/* Infos */}
        <div className={cn("flex flex-col flex-1 justify-between", large ? "p-6" : "p-5")}>
          <div>
            <h3 className={cn("font-round font-bold leading-tight", large ? "text-2xl" : "text-lg")}>
              {restaurant.nom}
            </h3>
            <p className="text-sm text-ink/60 mt-1">
              {restaurant.adresse} · {restaurant.npa}
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 mt-4">
            <Badge tone={badgeTone[restaurant.couleurCarte]}>
              Prêt dès {restaurant.tempsPreparation}
            </Badge>
            <button
              type="button"
              onClick={choisir}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-ink text-white font-round font-semibold px-4 py-2 text-sm transition-all hover:bg-ink-soft active:scale-[0.97]"
            >
              Commander
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
