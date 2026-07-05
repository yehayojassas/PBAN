-- Schéma Supabase — commandes Planet Bowl.
-- À exécuter dans le SQL Editor de votre projet Supabase.

create table if not exists public.commandes (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),

  restaurant_slug text not null,
  mode text not null check (mode in ('retrait', 'livraison')),
  creneau text,

  -- Coordonnées client
  client_nom text not null,
  client_email text not null,
  client_tel text,
  adresse text, -- pour la livraison

  -- Contenu (snapshot du panier) + montants en centimes
  lignes jsonb not null,
  sous_total_cents integer not null,
  frais_livraison_cents integer not null default 0,
  total_cents integer not null,

  -- Paiement
  statut text not null default 'en_attente'
    check (statut in ('en_attente', 'paye', 'echoue', 'annule')),
  stripe_payment_intent text unique
);

-- Le service_role (utilisé côté serveur) bypasse RLS.
-- On active RLS et on ne crée aucune policy publique : la table n'est
-- accessible que via les Route Handlers serveur.
alter table public.commandes enable row level security;

create index if not exists commandes_restaurant_idx
  on public.commandes (restaurant_slug, created_at desc);
