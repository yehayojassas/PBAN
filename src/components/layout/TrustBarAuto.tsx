"use client";

import { usePathname } from "next/navigation";
import { TrustBar } from "./TrustBar";

/**
 * Barre de réassurance en pied de page, sur toutes les pages SAUF la home :
 * sur la home, elle est affichée en évidence au-dessus de « Nos restaurants ».
 */
// Pages sans barre en pied : home (elle est déjà en haut), à-propos et contact.
const SANS_BARRE = ["/", "/contact"];

export function TrustBarAuto() {
  const pathname = usePathname();
  if (SANS_BARRE.includes(pathname)) return null;
  return <TrustBar />;
}
