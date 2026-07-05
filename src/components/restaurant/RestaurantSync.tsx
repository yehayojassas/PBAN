"use client";

import { useEffect } from "react";
import { useAppStore } from "@/store/useAppStore";

/**
 * Synchronise le store avec le restaurant de l'URL.
 * Ainsi un accès direct à /grancy sélectionne bien Grancy.
 */
export function RestaurantSync({ slug }: { slug: string }) {
  const restaurantSlug = useAppStore((s) => s.restaurantSlug);
  const selectRestaurant = useAppStore((s) => s.selectRestaurant);

  useEffect(() => {
    if (restaurantSlug !== slug) {
      selectRestaurant(slug);
    }
  }, [slug, restaurantSlug, selectRestaurant]);

  return null;
}
