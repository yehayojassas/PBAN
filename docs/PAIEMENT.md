# Paiement & commandes (Phase 6)

Le tunnel de commande fonctionne en **mode démo** tant que les clés ne sont pas
configurées (il reste entièrement parcourable). Pour activer le paiement réel :

## 1. Stripe (Twint + carte)

1. Créer un compte sur https://dashboard.stripe.com et **activer Twint**
   (Settings → Payment methods → Twint ; devise CHF).
2. Copier les clés (`sk_test_…`, `pk_test_…`) dans `.env.local` :
   ```
   STRIPE_SECRET_KEY=sk_test_...
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
   ```
3. Webhook en local :
   ```
   stripe listen --forward-to localhost:3000/api/webhook/stripe
   ```
   puis coller le `whsec_…` affiché dans `STRIPE_WEBHOOK_SECRET`.
   En prod : créer le endpoint `/api/webhook/stripe` dans le dashboard Stripe.

## 2. Supabase (persistance des commandes) — optionnel

1. Créer un projet sur https://app.supabase.com.
2. SQL Editor → exécuter [`supabase/schema.sql`](../supabase/schema.sql).
3. Renseigner dans `.env.local` :
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=...   # service_role, serveur uniquement
   ```

Sans Supabase, le paiement fonctionne quand même (aucune commande n'est
persistée). La clé `service_role` ne doit **jamais** être exposée côté client.

## Flux

`panier → /checkout` (infos : mode retrait/livraison, créneau, coordonnées)
→ `POST /api/checkout` (recalcul serveur du montant + PaymentIntent + insert
commande `en_attente`) → Payment Element (Twint/carte) → redirection
`/checkout/confirmation` → webhook `payment_intent.succeeded` passe la
commande à `payé`.

## Montants

Le montant est **toujours recalculé côté serveur** (`/api/checkout`) à partir
des lignes du panier ; le total client n'est jamais utilisé pour débiter.
Frais de livraison : `src/lib/livraison.ts` (5.90 CHF, offerts dès 40 CHF).
