"use client";

import { usePathname } from "next/navigation";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { TrustBarAuto } from "./TrustBarAuto";

/**
 * Chrome public (header / footer / réassurance).
 * Masqué sur l'espace staff (/staff), qui a sa propre interface tablette.
 */
export function PublicShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname.startsWith("/staff")) return <>{children}</>;

  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <TrustBarAuto />
      <Footer />
    </>
  );
}
