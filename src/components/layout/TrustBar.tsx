const items = [
  {
    titre: "Livraison gratuite",
    sous: "Sur tous les produits",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8" aria-hidden="true">
        <path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        <circle cx="7" cy="17.5" r="1.8" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="17.5" cy="17.5" r="1.8" stroke="currentColor" strokeWidth="1.7" />
      </svg>
    ),
  },
  {
    titre: "Commander en ligne",
    sous: "Rapide et facile",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
        <path d="M12 7v5l3.5 2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    titre: "Paiement sécurisé",
    sous: "Paiement 100% sécurisé",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.7" />
        <path d="M3 9.5h18" stroke="currentColor" strokeWidth="1.7" />
        <path d="M6.5 14.5h4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    ),
  },
];

/** Barre de réassurance : livraison · commande · paiement (site-wide). */
export function TrustBar() {
  return (
    <section className="bg-paper border-t border-ink/8">
      <div className="container-app grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-ink/10">
        {items.map((it) => (
          <div key={it.titre} className="flex flex-col items-center text-center gap-2 py-8 px-4">
            <span className="text-grass">{it.icon}</span>
            <p className="font-round font-bold uppercase tracking-wide text-ink">{it.titre}</p>
            <p className="text-ink/60">{it.sous}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
