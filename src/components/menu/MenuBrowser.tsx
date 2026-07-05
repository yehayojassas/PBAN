"use client";

import { useMemo, useState } from "react";
import { menuResto, categoriesMenu } from "@/data/bowls";
import { BowlCard } from "./BowlCard";
import { cn } from "@/lib/cn";
import type { CategorieBowl, TagBowl } from "@/types";

const tags: { id: TagBowl; label: string }[] = [
  { id: "vegetarien", label: "Végé" },
  { id: "epice", label: "Épicé" },
  { id: "sans-gluten", label: "Sans gluten" },
];

export function MenuBrowser({ slug }: { slug: string }) {
  const [categorie, setCategorie] = useState<CategorieBowl | "tout">("tout");
  const [tagsActifs, setTagsActifs] = useState<TagBowl[]>([]);

  function toggleTag(t: TagBowl) {
    setTagsActifs((prev) =>
      prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t],
    );
  }

  const carte = useMemo(() => menuResto(slug), [slug]);

  // On ne montre que les catégories réellement proposées par ce restaurant.
  const categoriesDispo = useMemo(
    () => categoriesMenu.filter((c) => carte.some((b) => b.categorie === c.id)),
    [carte],
  );

  const resultats = useMemo(() => {
    return carte.filter((b) => {
      const okCat = categorie === "tout" || b.categorie === categorie;
      const okTags =
        tagsActifs.length === 0 ||
        tagsActifs.every((t) => b.tags?.includes(t));
      return okCat && okTags;
    });
  }, [carte, categorie, tagsActifs]);

  return (
    <div>
      {/* Filtres catégories */}
      <div className="flex flex-wrap gap-2 justify-center">
        <FiltrePill actif={categorie === "tout"} onClick={() => setCategorie("tout")}>
          Tout
        </FiltrePill>
        {categoriesDispo.map((c) => (
          <FiltrePill
            key={c.id}
            actif={categorie === c.id}
            onClick={() => setCategorie(c.id)}
          >
            {c.label}
          </FiltrePill>
        ))}
      </div>

      {/* Filtres tags */}
      <div className="flex flex-wrap gap-2 justify-center mt-3">
        {tags.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => toggleTag(t.id)}
            aria-pressed={tagsActifs.includes(t.id)}
            className={cn(
              "rounded-full px-3 py-1 text-xs font-medium font-round border transition-colors",
              tagsActifs.includes(t.id)
                ? "bg-grass text-white border-grass"
                : "bg-transparent text-ink/60 border-ink/15 hover:border-grass",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <p className="text-center text-sm text-ink/50 mt-5">
        {resultats.length} plat{resultats.length > 1 ? "s" : ""}
      </p>

      {resultats.length === 0 ? (
        <p className="text-center text-ink/60 mt-10 font-round">
          Aucun plat ne correspond à ces filtres.
        </p>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {resultats.map((b, i) => (
            <BowlCard key={b.id} bowl={b} priority={i < 3} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}

function FiltrePill({
  actif,
  onClick,
  children,
}: {
  actif: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={actif}
      className={cn(
        "rounded-full px-4 py-2 text-sm font-semibold font-round transition-colors",
        actif ? "bg-ink text-white" : "bg-white text-ink hover:bg-ink/5 border border-ink/10",
      )}
    >
      {children}
    </button>
  );
}
