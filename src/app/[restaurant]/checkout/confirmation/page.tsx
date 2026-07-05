import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getRestaurant } from "@/data/restaurants";
import { ConfirmationView } from "@/components/checkout/ConfirmationView";

export const metadata: Metadata = { title: "Confirmation" };

export default async function ConfirmationPage({
  params,
}: {
  params: Promise<{ restaurant: string }>;
}) {
  const { restaurant: slug } = await params;
  const restaurant = getRestaurant(slug);
  if (!restaurant) notFound();

  return (
    <section className="container-app py-20">
      <Suspense fallback={<div className="text-center text-ink/40">Chargement…</div>}>
        <ConfirmationView slug={slug} />
      </Suspense>
    </section>
  );
}
