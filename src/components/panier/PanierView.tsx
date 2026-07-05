"use client";

import Image from "next/image";
import { useAppStore, selectTotalPanier } from "@/store/useAppStore";
import { Button } from "@/components/ui/Button";
import { formatCHF } from "@/lib/format";
import { getRestaurant } from "@/data/restaurants";
import { menuResto } from "@/data/bowls";
import type { Bowl } from "@/types";

export function PanierView({ slug }: { slug: string }) {
  const ville = getRestaurant(slug)?.ville ?? "";
  const hydrated = useAppStore((s) => s.hydrated);
  const panier = useAppStore((s) => s.panier);
  const total = useAppStore(selectTotalPanier);
  const changerQuantite = useAppStore((s) => s.changerQuantite);
  const retirerDuPanier = useAppStore((s) => s.retirerDuPanier);
  const ajouterAuPanier = useAppStore((s) => s.ajouterAuPanier);

  // Suggestions : douceurs & boissons du resto, pas déjà dans le panier.
  const dejaAjoutes = new Set(panier.map((l) => l.refId).filter(Boolean));
  const pool = menuResto(slug).filter((b) => !dejaAjoutes.has(b.id));
  const douceurs = pool.filter((b) => b.categorie === "douceur").slice(0, 2);
  const boissons = pool
    .filter((b) => b.categorie === "boisson")
    .slice(0, 4 - douceurs.length);
  const suggestions = [...douceurs, ...boissons];

  // Évite le flash SSR/localStorage.
  if (!hydrated) {
    return <div className="py-20 text-center text-ink/40">Chargement du panier…</div>;
  }

  if (panier.length === 0) {
    return (
      <div className="py-16 text-center">
        <div className="text-6xl mb-4">🥣</div>
        <h2 className="font-round font-bold text-2xl">Votre panier est vide</h2>
        <p className="text-ink/60 mt-2">Composez un bowl ou piochez dans nos signatures.</p>
        <div className="mt-8 flex flex-wrap gap-3 justify-center">
          <Button variant="ink" href={`/${slug}/composer`}>Composer mon bowl</Button>
          <Button variant="outline" href={`/${slug}/menu`}>Voir la carte de {ville}</Button>
        </div>
      </div>
    );
  }

  function ajouterSuggestion(b: Bowl) {
    ajouterAuPanier({
      type: "signature",
      refId: b.id,
      nom: b.nom,
      prix: b.prix,
      image: b.image || undefined,
    });
  }

  return (
    <div className="space-y-10">
      <div className="grid lg:grid-cols-[1fr_340px] gap-8 items-start">
      {/* Lignes */}
      <ul className="space-y-4">
        {panier.map((ligne) => (
          <li
            key={ligne.id}
            className="flex gap-4 bg-white rounded-[var(--radius-card)] p-4 shadow-[var(--shadow-soft)]"
          >
            <div className="relative h-20 w-20 shrink-0 rounded-2xl overflow-hidden bg-lime-soft grid place-items-center">
              {ligne.image ? (
                <Image src={ligne.image} alt={ligne.nom} fill sizes="80px" className="object-cover" />
              ) : (
                <span className="text-3xl" aria-hidden="true">🥗</span>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-round font-bold text-lg leading-tight">{ligne.nom}</h3>
                  {ligne.type === "compose" && ligne.ingredients && (
                    <p className="text-xs text-ink/50 mt-1 line-clamp-2">
                      {ligne.ingredients.join(" · ")}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => retirerDuPanier(ligne.id)}
                  aria-label={`Retirer ${ligne.nom}`}
                  className="text-ink/40 hover:text-coral transition-colors shrink-0"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M6 7h12M9 7V5h6v2M8 7l1 12h6l1-12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>

              <div className="flex items-center justify-between mt-3">
                <div className="inline-flex items-center rounded-full border border-ink/15 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => changerQuantite(ligne.id, ligne.quantite - 1)}
                    aria-label="Diminuer"
                    className="h-8 w-8 grid place-items-center hover:bg-ink/5"
                  >
                    −
                  </button>
                  <span className="w-8 text-center text-sm font-semibold">{ligne.quantite}</span>
                  <button
                    type="button"
                    onClick={() => changerQuantite(ligne.id, ligne.quantite + 1)}
                    aria-label="Augmenter"
                    className="h-8 w-8 grid place-items-center hover:bg-ink/5"
                  >
                    +
                  </button>
                </div>
                <span className="font-round font-bold text-grass-deep">
                  {formatCHF(ligne.prix * ligne.quantite)}
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {/* Récap */}
      <aside className="bg-cream rounded-[var(--radius-card)] p-6 shadow-[var(--shadow-soft)] lg:sticky lg:top-24">
        <h2 className="font-round font-bold text-xl mb-4">Récapitulatif</h2>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-ink/60">Sous-total</span>
            <span className="font-medium">{formatCHF(total)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-ink/60">Récupération</span>
            <span className="font-medium text-grass-deep">Gratuit</span>
          </div>
        </div>
        <div className="border-t border-ink/10 mt-4 pt-4 flex justify-between items-baseline">
          <span className="font-round font-semibold">Total</span>
          <span className="font-round font-bold text-2xl">{formatCHF(total)}</span>
        </div>
        <Button variant="coral" size="lg" href={`/${slug}/checkout`} className="w-full mt-6">
          Commander
        </Button>
        <p className="text-xs text-ink/40 text-center mt-3">
          Paiement Twint & carte à l'étape suivante.
        </p>
      </aside>
      </div>

      {/* Suggestions — inciter à compléter la commande */}
      {suggestions.length > 0 && (
        <section>
          <h2 className="font-round font-bold text-xl mb-1">Une petite envie en plus ?</h2>
          <p className="text-ink/60 text-sm mb-5">Complétez votre commande avec une douceur ou une boisson.</p>
          <div className="flex gap-4 overflow-x-auto pb-2 -mx-1 px-1 snap-x">
            {suggestions.map((b) => (
              <div
                key={b.id}
                className="snap-start shrink-0 w-40 bg-white rounded-[var(--radius-card)] p-3 shadow-[var(--shadow-soft)] flex flex-col"
              >
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-lime-soft grid place-items-center mb-2">
                  {b.image ? (
                    <Image src={b.image} alt={b.nom} fill sizes="160px" className="object-cover" />
                  ) : (
                    <span className="text-4xl" aria-hidden="true">
                      {b.categorie === "boisson" ? "🥤" : "🍮"}
                    </span>
                  )}
                </div>
                <p className="font-round font-semibold text-sm leading-tight line-clamp-2 flex-1">{b.nom}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="font-round font-bold text-sm text-grass-deep">{formatCHF(b.prix)}</span>
                  <button
                    type="button"
                    onClick={() => ajouterSuggestion(b)}
                    aria-label={`Ajouter ${b.nom}`}
                    className="grid place-items-center h-8 w-8 rounded-full bg-ink text-white hover:bg-grass transition-colors active:scale-95"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
