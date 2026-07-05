"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { BowlPreview } from "./BowlPreview";
import { Chip } from "@/components/ui/Chip";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";
import { formatCHF } from "@/lib/format";
import {
  ingredients as tousIngredients,
  categoriesIngredient,
  PRIX_BASE_BOWL,
  getIngredient,
} from "@/data/ingredients";
import { useAppStore } from "@/store/useAppStore";
import type { CategorieIngredient, Ingredient } from "@/types";

export function Composer({ slug }: { slug: string }) {
  const router = useRouter();
  const ajouterAuPanier = useAppStore((s) => s.ajouterAuPanier);

  const [selection, setSelection] = useState<string[]>(["riz"]);
  const [ongletActif, setOngletActif] = useState<CategorieIngredient>("base");
  const [ajoute, setAjoute] = useState(false);

  const selectionne = (id: string) => selection.includes(id);

  const parCategorie = (c: CategorieIngredient) =>
    selection.map(getIngredient).filter((i): i is Ingredient => !!i && i.categorie === c);

  function toggle(ing: Ingredient) {
    setSelection((prev) => {
      if (prev.includes(ing.id)) {
        return prev.filter((x) => x !== ing.id);
      }
      const regle = categoriesIngredient.find((c) => c.id === ing.categorie)!;
      const memeCat = prev
        .map(getIngredient)
        .filter((i): i is Ingredient => !!i && i.categorie === ing.categorie);

      // À la limite : base (max 1) → remplace ; autres → bloque.
      if (memeCat.length >= regle.max) {
        if (regle.max === 1) {
          const idsMemeCat = memeCat.map((i) => i.id);
          return [...prev.filter((x) => !idsMemeCat.includes(x)), ing.id];
        }
        return prev; // max atteint, on ignore
      }
      return [...prev, ing.id];
    });
  }

  const ingredientsSelectionnes = useMemo(
    () => selection.map(getIngredient).filter((i): i is Ingredient => !!i),
    [selection],
  );

  // Prix live
  const total = useMemo(
    () => PRIX_BASE_BOWL + ingredientsSelectionnes.reduce((s, i) => s + i.prix, 0),
    [ingredientsSelectionnes],
  );

  // Badges auto (calculés depuis les tags)
  const proteines = parCategorie("proteine");
  const estVege =
    proteines.length > 0 && proteines.every((p) => p.tags?.includes("vege"));
  const estEpice = ingredientsSelectionnes.some((i) => i.tags?.includes("epice"));
  const estSansGluten =
    ingredientsSelectionnes.length > 0 &&
    ingredientsSelectionnes.every((i) => i.tags?.includes("sans-gluten"));

  // Validation
  const aBase = parCategorie("base").length >= 1;
  const aProteine = proteines.length >= 1;
  const valide = aBase && aProteine;

  function ajouterBowl() {
    if (!valide) return;
    ajouterAuPanier({
      type: "compose",
      nom: "Bowl composé",
      prix: Number(total.toFixed(2)),
      ingredients: ingredientsSelectionnes.map((i) => i.nom),
    });
    setAjoute(true);
    setTimeout(() => {
      setAjoute(false);
      router.push(`/${slug}/panier`);
    }, 900);
  }

  return (
    <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-8 lg:gap-12">
      {/* --- Colonne gauche : bowl vivant --- */}
      <div className="lg:sticky lg:top-24 lg:self-start">
        <div className="bg-cream rounded-[var(--radius-xl2)] p-4 sm:p-6 shadow-[var(--shadow-soft)]">
          <BowlPreview ingredients={ingredientsSelectionnes} />
        </div>

        {/* Récap live */}
        <div className="mt-5">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            {estVege && <Badge tone="grass">Végé</Badge>}
            {estEpice && <Badge tone="coral">Épicé</Badge>}
            {estSansGluten && <Badge tone="sun">Sans gluten</Badge>}
          </div>
          <div className="flex flex-wrap gap-2">
            {ingredientsSelectionnes.length === 0 && (
              <p className="text-ink/50 text-sm">Aucun ingrédient sélectionné.</p>
            )}
            {ingredientsSelectionnes.map((i) => (
              <Chip key={i.id} onRemove={() => toggle(i)}>
                {i.nom}
              </Chip>
            ))}
          </div>
        </div>
      </div>

      {/* --- Colonne droite : contrôles --- */}
      <div>
        {/* Onglets catégories */}
        <div className="flex flex-wrap gap-2 mb-6">
          {categoriesIngredient.map((c) => {
            const n = parCategorie(c.id).length;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setOngletActif(c.id)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-semibold font-round transition-colors",
                  ongletActif === c.id
                    ? "bg-ink text-white"
                    : "bg-white text-ink hover:bg-ink/5 border border-ink/10",
                )}
              >
                {c.label}
                {n > 0 && (
                  <span
                    className={cn(
                      "ml-2 inline-grid place-items-center h-5 min-w-5 px-1 rounded-full text-xs",
                      ongletActif === c.id ? "bg-white/20" : "bg-grass text-white",
                    )}
                  >
                    {n}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Règle de la catégorie active */}
        <p className="text-sm text-ink/50 mb-4">{regleTexte(ongletActif)}</p>

        {/* Tuiles ingrédients */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {tousIngredients
            .filter((i) => i.categorie === ongletActif)
            .map((ing) => {
              const on = selectionne(ing.id);
              return (
                <button
                  key={ing.id}
                  type="button"
                  onClick={() => toggle(ing)}
                  aria-pressed={on}
                  className={cn(
                    "relative flex flex-col items-center text-center gap-1 rounded-2xl p-3 border-2 transition-all active:scale-[0.97]",
                    on
                      ? "border-grass bg-lime-soft"
                      : "border-transparent bg-white hover:border-ink/15 shadow-sm",
                  )}
                >
                  <span className="text-3xl leading-none select-none" aria-hidden="true">
                    {ing.emoji}
                  </span>
                  <span className="text-sm font-medium leading-tight">{ing.nom}</span>
                  <span className="text-xs text-ink/50">
                    {ing.prix === 0 ? "inclus" : `+ ${formatCHF(ing.prix)}`}
                  </span>
                  <span
                    className={cn(
                      "absolute top-2 right-2 grid place-items-center h-6 w-6 rounded-full text-white transition-all",
                      on ? "bg-grass scale-100" : "bg-ink/15 scale-90",
                    )}
                  >
                    {on ? (
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M5 12l4 4 10-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ) : (
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                      </svg>
                    )}
                  </span>
                </button>
              );
            })}
        </div>

        {/* Barre prix + ajout */}
        <div className="sticky bottom-4 mt-8">
          <div className="bg-ink text-cream rounded-[var(--radius-card)] p-5 shadow-[var(--shadow-soft)] flex items-center justify-between gap-4">
            <div>
              <p className="text-xs text-cream/60">Total</p>
              <p className="font-round font-bold text-2xl">{formatCHF(total)}</p>
              {!valide && (
                <p className="text-xs text-coral mt-0.5">
                  {!aBase ? "Choisis une base" : "Ajoute une protéine"}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={ajouterBowl}
              disabled={!valide}
              className={cn(
                "inline-flex items-center gap-2 rounded-full font-round font-semibold px-6 py-3.5 transition-all active:scale-[0.97]",
                ajoute
                  ? "bg-grass text-white"
                  : valide
                    ? "bg-lime text-ink hover:brightness-105"
                    : "bg-white/15 text-cream/50 cursor-not-allowed",
              )}
            >
              {ajoute ? "Ajouté !" : "Ajouter au panier"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function regleTexte(c: CategorieIngredient): string {
  switch (c) {
    case "base":
      return "1 base obligatoire.";
    case "proteine":
      return "1 à 2 protéines.";
    case "sauce":
      return "0 à 2 sauces.";
    default:
      return "À volonté.";
  }
}
