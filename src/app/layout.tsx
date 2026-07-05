import type { Metadata } from "next";
import { Archivo_Black, Baloo_2, Inter, Caveat } from "next/font/google";
import "./globals.css";
import { PublicShell } from "@/components/layout/PublicShell";

// Gros titres — grotesque black, très impactant (« Du frais, du beau, du bon »)
const archivo = Archivo_Black({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: "400", // Archivo Black = poids unique (900 visuel)
  display: "swap",
});

// Titres secondaires / boutons — rond & punchy, dans l'esprit du logo
const baloo = Baloo_2({
  variable: "--font-baloo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

// Corps de texte
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Accent manuscrit
const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Planet Bowl — Du frais, du beau, du bon",
    template: "%s · Planet Bowl",
  },
  description:
    "Poke bowls frais, faits maison et de saison en Suisse romande. Composez votre bowl et commandez dans votre restaurant Planet Bowl.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${archivo.variable} ${baloo.variable} ${inter.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink">
        <PublicShell>{children}</PublicShell>
      </body>
    </html>
  );
}
