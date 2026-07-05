import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getRestaurant } from "@/data/restaurants";
import { Composer } from "@/components/composer/Composer";
import { Badge } from "@/components/ui/Badge";
import { Sparkle } from "@/components/doodles";

export const metadata: Metadata = { title: "Compose ton bowl" };

export default async function ComposerPage({
  params,
}: {
  params: Promise<{ restaurant: string }>;
}) {
  const { restaurant: slug } = await params;
  const restaurant = getRestaurant(slug);
  if (!restaurant) notFound();

  return (
    <section className="container-app py-12">
      <div className="text-center mb-10">
        <Badge tone="coral" icon={<Sparkle className="w-3.5" />}>
          Compose ton bowl
        </Badge>
        <h1 className="mt-3 font-display text-4xl md:text-5xl text-ink">
          Ton bowl, calque par calque
        </h1>
        <p className="mt-3 text-ink/60 max-w-lg mx-auto">
          Ajoute tes ingrédients : ils se posent dans le bol et le prix se met à
          jour en direct.
        </p>
      </div>
      <Composer slug={slug} />
    </section>
  );
}
