"use client";

import { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { Button } from "@/components/ui/Button";

const pk = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
const stripePromise = pk ? loadStripe(pk) : null;

/** Formulaire de paiement (Payment Element : Twint, carte, wallets). */
function PaymentForm({ returnUrl }: { returnUrl: string }) {
  const stripe = useStripe();
  const elements = useElements();
  const [erreur, setErreur] = useState<string | null>(null);
  const [enCours, setEnCours] = useState(false);

  async function payer(e: React.FormEvent) {
    e.preventDefault();
    if (!stripe || !elements) return;
    setEnCours(true);
    setErreur(null);
    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: { return_url: returnUrl },
    });
    // On n'arrive ici qu'en cas d'erreur immédiate (sinon redirection).
    if (error) {
      setErreur(error.message ?? "Le paiement a échoué.");
      setEnCours(false);
    }
  }

  return (
    <form onSubmit={payer} className="space-y-5">
      <PaymentElement />
      {erreur && <p className="text-sm text-coral">{erreur}</p>}
      <Button type="submit" variant="coral" size="lg" className="w-full">
        {enCours ? "Paiement…" : "Payer maintenant"}
      </Button>
    </form>
  );
}

export function StripePayment({
  clientSecret,
  returnUrl,
}: {
  clientSecret: string;
  returnUrl: string;
}) {
  if (!stripePromise) {
    return (
      <p className="text-sm text-coral">
        Clé publiable Stripe manquante (NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY).
      </p>
    );
  }

  return (
    <Elements
      stripe={stripePromise}
      options={{
        clientSecret,
        appearance: {
          theme: "flat",
          variables: { colorPrimary: "#7FB539", borderRadius: "12px" },
        },
      }}
    >
      <PaymentForm returnUrl={returnUrl} />
    </Elements>
  );
}
