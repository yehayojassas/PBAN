import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { RestaurantFinder } from "@/components/restaurant/RestaurantFinder";
import { TrustBar } from "@/components/layout/TrustBar";
import { BrushUnderline, Sparkle, Leaf } from "@/components/doodles";
import { heroBowl } from "@/lib/bowlImages";

export default function Home() {
  return (
    <>
      {/* HERO — Trouvez votre Planet Bowl */}
      <section className="bg-lime relative overflow-hidden">
        <Sparkle className="absolute top-12 left-[6%] w-8 text-white/70 float-slow" />
        <Sparkle className="absolute bottom-24 left-[45%] w-5 text-ink/15 float-slower" />
        <div className="container-app py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center relative">
          {/* Colonne texte */}
          <div className="text-center md:text-left">
            <Badge tone="ink" icon={<Leaf className="w-3.5" />}>
              Frais · Fait maison · De saison
            </Badge>
            <h1 className="mt-6">
              <span className="block font-display uppercase font-extrabold text-ink text-5xl md:text-6xl tracking-tight">
                Trouvez votre
              </span>
              <span className="relative inline-block font-display uppercase font-extrabold text-ink text-6xl md:text-7xl leading-[0.95] mt-1">
                <BrushUnderline className="absolute left-0 -bottom-2 w-full text-coral h-3.5" />
                <span className="relative">Planet Bowl</span>
              </span>
            </h1>
            <p className="mt-8 text-lg text-ink/80 max-w-md mx-auto md:mx-0">
              Des bowls frais, colorés et vitaminés près de chez vous. Choisissez
              votre restaurant, composez le vôtre et venez le récupérer.
            </p>
            <p className="mt-4 font-hand text-2xl text-ink/70">
              Du frais, du beau, du bon.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 justify-center md:justify-start">
              <Button variant="ink" size="lg" href="#restaurants">
                Voir les restaurants
              </Button>
            </div>
          </div>

          {/* Colonne visuel */}
          <div className="relative">
            <div className="relative aspect-square max-w-md mx-auto rounded-full overflow-hidden shadow-[var(--shadow-soft)] ring-8 ring-white/40 float-slow">
              <Image
                src={heroBowl}
                alt="Poke bowl signature Planet Bowl : saumon, avocat, mangue, edamame"
                fill
                priority
                sizes="(max-width: 768px) 90vw, 45vw"
                className="object-cover"
              />
            </div>
            <span className="absolute top-4 right-2 md:right-8 rotate-[8deg]">
              <span className="grid place-items-center h-24 w-24 rounded-full bg-ink text-cream text-center font-hand text-xl leading-tight rotate-[-8deg]">
                Frais<br />fait maison<br />de saison
              </span>
            </span>
          </div>
        </div>
      </section>

      {/* Réassurance — information importante, au-dessus des restaurants */}
      <TrustBar />

      {/* RESTAURANTS — carte + recherche + grille dynamique */}
      <section id="restaurants" className="container-app py-16 scroll-mt-20">
        <RestaurantFinder />
      </section>
    </>
  );
}
