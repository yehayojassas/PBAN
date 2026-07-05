import { NextResponse } from "next/server";
import { getStripe, stripeConfigured } from "@/lib/stripe";
import { getSupabaseAdmin } from "@/lib/supabase";
import { fraisLivraison, type ModeRetrait } from "@/lib/livraison";
import { getRestaurant } from "@/data/restaurants";

type LigneEntrée = {
  type: "signature" | "compose";
  nom: string;
  prix: number;
  quantite: number;
  ingredients?: string[];
};

type Payload = {
  restaurantSlug: string;
  mode: ModeRetrait;
  creneau?: string;
  client: { nom: string; email: string; tel?: string; adresse?: string };
  lignes: LigneEntrée[];
};

export async function POST(req: Request) {
  const stripe = getStripe();
  if (!stripe || !stripeConfigured()) {
    return NextResponse.json(
      { error: "Paiement non configuré. Ajoutez vos clés Stripe (voir .env.example)." },
      { status: 503 },
    );
  }

  let body: Payload;
  try {
    body = (await req.json()) as Payload;
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  const { restaurantSlug, mode, creneau, client, lignes } = body;

  // Validations de base
  const restaurant = getRestaurant(restaurantSlug);
  if (!restaurant) return NextResponse.json({ error: "Restaurant inconnu." }, { status: 400 });
  if (!lignes?.length) return NextResponse.json({ error: "Panier vide." }, { status: 400 });
  if (!client?.nom || !client?.email)
    return NextResponse.json({ error: "Coordonnées incomplètes." }, { status: 400 });
  if (mode === "livraison" && !client.adresse)
    return NextResponse.json({ error: "Adresse de livraison requise." }, { status: 400 });

  // Recalcul serveur (ne jamais faire confiance au montant client)
  const sousTotal = lignes.reduce((t, l) => t + l.prix * l.quantite, 0);
  const frais = fraisLivraison(mode, sousTotal);
  const total = sousTotal + frais;
  const totalCents = Math.round(total * 100);

  try {
    const intent = await stripe.paymentIntents.create({
      amount: totalCents,
      currency: "chf",
      // Fait apparaître les moyens éligibles activés sur le compte (dont Twint).
      automatic_payment_methods: { enabled: true },
      metadata: { restaurant: restaurantSlug, mode, creneau: creneau ?? "asap" },
      receipt_email: client.email,
    });

    // Persistance (optionnelle : si Supabase configuré)
    const supabase = getSupabaseAdmin();
    if (supabase) {
      await supabase.from("commandes").insert({
        restaurant_slug: restaurantSlug,
        mode,
        creneau: creneau ?? null,
        client_nom: client.nom,
        client_email: client.email,
        client_tel: client.tel ?? null,
        adresse: client.adresse ?? null,
        lignes,
        sous_total_cents: Math.round(sousTotal * 100),
        frais_livraison_cents: Math.round(frais * 100),
        total_cents: totalCents,
        stripe_payment_intent: intent.id,
      });
    }

    return NextResponse.json({ clientSecret: intent.client_secret, total });
  } catch (err) {
    console.error("Erreur checkout:", err);
    return NextResponse.json({ error: "Impossible de créer le paiement." }, { status: 500 });
  }
}
