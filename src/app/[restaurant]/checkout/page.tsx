import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getRestaurant } from "@/data/restaurants";
import { CheckoutTunnel } from "@/components/checkout/CheckoutTunnel";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = { title: "Commande" };

export default async function CheckoutPage({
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
        <Badge tone="coral">Commande</Badge>
        <h1 className="mt-3 font-display uppercase text-4xl text-ink">Finaliser</h1>
        <p className="mt-2 text-ink/60">Retrait ou livraison depuis {restaurant.nom}.</p>
      </div>
      <CheckoutTunnel restaurant={restaurant} />
    </section>
  );
}
