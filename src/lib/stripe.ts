import Stripe from "stripe";

/**
 * Client Stripe côté serveur (lazy + garde-fou).
 * Retourne null tant que STRIPE_SECRET_KEY n'est pas configurée, pour que
 * l'app tourne sans clé — le paiement s'active dès que la clé est présente.
 */
let cached: Stripe | null = null;

export function getStripe(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  if (!cached) cached = new Stripe(key);
  return cached;
}

export const stripeConfigured = () => Boolean(process.env.STRIPE_SECRET_KEY);
