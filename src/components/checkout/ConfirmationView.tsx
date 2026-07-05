"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useAppStore } from "@/store/useAppStore";
import { getRestaurant } from "@/data/restaurants";

export function ConfirmationView({ slug }: { slug: string }) {
  const params = useSearchParams();
  const viderPanier = useAppStore((s) => s.viderPanier);

  const statut = params.get("redirect_status"); // Stripe: succeeded | processing | failed
  const demo = params.get("demo") === "1";
  const succes = demo || statut === "succeeded";
  const enCours = statut === "processing";

  // Sur succès, on vide le panier (idempotent).
  useEffect(() => {
    if (succes) viderPanier();
  }, [succes, viderPanier]);

  if (enCours) {
    return (
      <Etat emoji="⏳" titre="Paiement en cours" slug={slug}>
        Votre paiement est en cours de traitement. Vous recevrez un e-mail de
        confirmation dès qu'il est validé.
      </Etat>
    );
  }

  if (!succes) {
    return (
      <Etat emoji="⚠️" titre="Paiement non abouti" slug={slug} retry>
        Le paiement n'a pas pu être finalisé. Aucun montant n'a été débité.
      </Etat>
    );
  }

  return (
    <Etat emoji="🎉" titre="Merci, commande confirmée !" slug={slug}>
      Votre bowl est en préparation. Un récapitulatif vous a été envoyé par
      e-mail. À tout de suite chez Planet Bowl !
    </Etat>
  );
}

function Etat({
  emoji,
  titre,
  children,
  slug,
  retry = false,
}: {
  emoji: string;
  titre: string;
  children: React.ReactNode;
  slug: string;
  retry?: boolean;
}) {
  return (
    <div className="max-w-lg mx-auto text-center">
      <div className="text-6xl mb-4">{emoji}</div>
      <h1 className="font-display text-3xl text-ink">{titre}</h1>
      <Card tone="blanc" className="mt-6">
        <p className="text-ink/70 leading-relaxed">{children}</p>
        <div className="mt-6 flex flex-wrap gap-3 justify-center">
          {retry ? (
            <Button variant="coral" href={`/${slug}/checkout`}>Réessayer</Button>
          ) : (
            <Button variant="ink" href={`/${slug}`}>Retour au restaurant</Button>
          )}
          <Button variant="outline" href={`/${slug}/menu`}>
            Voir la carte de {getRestaurant(slug)?.ville ?? ""}
          </Button>
        </div>
      </Card>
    </div>
  );
}
