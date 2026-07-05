import { notFound } from "next/navigation";
import { restaurants, getRestaurant } from "@/data/restaurants";
import { RestaurantBar } from "@/components/restaurant/RestaurantBar";
import { RestaurantSync } from "@/components/restaurant/RestaurantSync";

export function generateStaticParams() {
  return restaurants.map((r) => ({ restaurant: r.slug }));
}

export default async function RestaurantLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ restaurant: string }>;
}) {
  const { restaurant: slug } = await params;
  const restaurant = getRestaurant(slug);

  // Slug inconnu → 404 (un accès sans resto valide retombe sur la landing via les liens).
  if (!restaurant) {
    notFound();
  }

  return (
    <>
      <RestaurantSync slug={slug} />
      <RestaurantBar restaurant={restaurant} />
      {children}
    </>
  );
}
