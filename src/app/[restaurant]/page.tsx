import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getRestaurant } from "@/data/restaurants";
import { bowlsParCategorie } from "@/data/bowls";
import { BowlCard } from "@/components/menu/BowlCard";
import { HorairesInfos } from "@/components/restaurant/HorairesInfos";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import Image from "next/image";
import { BrushHighlight, Sparkle, Leaf, Heart } from "@/components/doodles";
import { heroBowl } from "@/lib/bowlImages";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ restaurant: string }>;
}): Promise<Metadata> {
  const { restaurant: slug } = await params;
  const r = getRestaurant(slug);
  return { title: r ? r.nom : "Restaurant" };
}

export default async function RestaurantHome({
  params,
}: {
  params: Promise<{ restaurant: string }>;
}) {
  const { restaurant: slug } = await params;
  const restaurant = getRestaurant(slug);
  if (!restaurant) notFound();

  const signatures = bowlsParCategorie("signature", slug);
  const vegetariens = bowlsParCategorie("vegetarien", slug);
  const bowlImage = signatures[0]?.image || heroBowl;

  return (
    <>
      {/* HERO resto */}
      <section className="bg-lime relative overflow-hidden">
        <Sparkle className="absolute top-10 right-[8%] w-7 text-white/70 float-slow" />
        <div className="container-app py-14 md:py-20 grid md:grid-cols-2 gap-10 items-center">
          <div className="text-center md:text-left">
            <Badge tone="ink" icon={<Leaf className="w-3.5" />}>
              Frais · Fait maison · De saison
            </Badge>
            <h1 className="mt-6 font-display text-ink text-5xl md:text-6xl">
              Du frais, du beau,{" "}
              <span className="relative inline-block text-cream px-3 -rotate-1">
                <BrushHighlight className="absolute inset-0 -z-10 w-full h-full text-ink" />
                du bon.
              </span>
            </h1>
            <p className="mt-6 text-lg text-ink/80 max-w-md mx-auto md:mx-0">
              Bienvenue au Planet Bowl {restaurant.ville}. Choisissez une
              signature ou composez le vôtre.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 justify-center md:justify-start">
              <Button variant="ink" size="lg" href={`/${slug}/composer`}>
                Composer mon bowl
              </Button>
              <Button variant="outline" size="lg" href={`/${slug}/menu`}>
                Voir la carte de {restaurant.ville}
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="relative aspect-square max-w-sm mx-auto rounded-[var(--radius-xl2)] overflow-hidden shadow-[var(--shadow-soft)] float-slow">
              <Image
                src={bowlImage}
                alt={`Bowl signature — ${restaurant.nom}`}
                fill
                priority
                sizes="(max-width: 768px) 90vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Carte du resto — concentrée */}
      <section className="container-app py-14">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <Badge tone="coral">La carte de {restaurant.ville}</Badge>
            <h2 className="mt-3 font-display uppercase text-3xl md:text-4xl text-ink flex items-center gap-2">
              À la carte <Heart className="w-6 text-coral/40" />
            </h2>
          </div>
          <Button variant="primary" href={`/${slug}/menu`}>
            Voir la carte de {restaurant.ville}
          </Button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[...signatures, ...vegetariens].map((b, i) => (
            <BowlCard key={b.id} bowl={b} priority={i === 0} index={i} />
          ))}
        </div>
      </section>

      {/* Compose ton bowl — bandeau compact */}
      <section className="container-app pb-14">
        <Card tone="corail" className="flex flex-col md:flex-row items-center gap-6 md:gap-10 text-center md:text-left">
          <div className="flex-1">
            <Badge tone="ink" icon={<Sparkle className="w-3.5" />}>Le signature du site</Badge>
            <h2 className="mt-3 font-display text-3xl md:text-4xl text-ink">Compose ton bowl</h2>
            <p className="mt-2 text-ink/70 max-w-md">
              Tes ingrédients, calque par calque, prix en direct.
            </p>
          </div>
          <Button variant="ink" size="lg" href={`/${slug}/composer`}>Commencer</Button>
        </Card>
      </section>

      {/* Infos & horaires */}
      <section className="container-app pb-16">
        <HorairesInfos restaurant={restaurant} />
      </section>
    </>
  );
}
