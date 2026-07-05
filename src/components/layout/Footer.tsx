import Link from "next/link";
import { Logo } from "./Logo";

const cols: { titre: string; liens: { href: string; label: string }[] }[] = [
  {
    titre: "Découvrir",
    liens: [{ href: "/", label: "Nos restaurants" }],
  },
  {
    titre: "Aide",
    liens: [{ href: "/contact", label: "Contact" }],
  },
];

export function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="container-app py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div className="space-y-4">
            <Logo onDark />
            <p className="text-sm text-cream/70 max-w-xs leading-relaxed">
              Poke bowls frais, faits maison et de saison. Une chaîne suisse
              romande, huit adresses.
            </p>
            <p className="font-hand text-2xl text-lime">
              Du frais, du beau, du bon.
            </p>
            <a
              href="https://www.instagram.com/planetbowl.romont/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Planet Bowl sur Instagram"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-round font-medium text-cream hover:bg-white/10 hover:text-lime transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
                <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
              </svg>
              Instagram
            </a>
          </div>

          {cols.map((col) => (
            <div key={col.titre}>
              <h3 className="font-round font-semibold text-sm uppercase tracking-wider text-cream/60 mb-4">
                {col.titre}
              </h3>
              <ul className="space-y-2">
                {col.liens.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-cream/85 hover:text-lime transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-10 mt-10 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-cream/60">
          <p>© {new Date().getFullYear()} Planet Bowl · Suisse romande</p>
          <p>Frais · Fait maison · De saison</p>
        </div>
      </div>
    </footer>
  );
}
