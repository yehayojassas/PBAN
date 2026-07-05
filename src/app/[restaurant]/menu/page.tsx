import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getRestaurant } from "@/data/restaurants";
import { MenuBrowser } from "@/components/menu/MenuBrowser";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = { title: "La carte" };

export default async function MenuPage({
  params,
}: {
  params: Promise<{ restaurant: string }>;
}) {
  const { restaurant: slug } = await params;
  const restaurant = getRestaurant(slug);
  if (!restaurant) notFound();

  return (
    <section className="container-app py-14">
      <div className="text-center mb-10">
        <Badge tone="coral">La carte</Badge>
        <h1 className="mt-3 font-display uppercase text-4xl md:text-5xl text-ink">
          La carte de {restaurant.ville}
        </h1>
        <p className="mt-3 text-ink/60 max-w-lg mx-auto">
          Signatures, options végé, douceurs et boissons propres à ce
          restaurant — filtrez selon vos envies.
        </p>
      </div>
      <MenuBrowser slug={slug} />
    </section>
  );
}
