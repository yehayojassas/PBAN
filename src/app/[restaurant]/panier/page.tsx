import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getRestaurant } from "@/data/restaurants";
import { PanierView } from "@/components/panier/PanierView";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = { title: "Panier" };

export default async function PanierPage({
  params,
}: {
  params: Promise<{ restaurant: string }>;
}) {
  const { restaurant: slug } = await params;
  const restaurant = getRestaurant(slug);
  if (!restaurant) notFound();

  return (
    <section className="container-app py-14">
      <div className="mb-8">
        <Badge tone="coral">Panier</Badge>
        <h1 className="mt-3 font-display uppercase text-4xl text-ink">Votre commande</h1>
        <p className="mt-2 text-ink/60">Retrait chez Planet Bowl {restaurant.ville}.</p>
      </div>
      <PanierView slug={slug} />
    </section>
  );
}
