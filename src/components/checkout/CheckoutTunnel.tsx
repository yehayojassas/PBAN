"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { StripePayment } from "./StripePayment";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";
import { formatCHF } from "@/lib/format";
import { fraisLivraison, type ModeRetrait } from "@/lib/livraison";
import { creneauxDuJour, type Creneau } from "@/lib/creneaux";
import { useAppStore, selectTotalPanier } from "@/store/useAppStore";
import type { Restaurant } from "@/types";

type Etape = "infos" | "paiement";

export function CheckoutTunnel({ restaurant }: { restaurant: Restaurant }) {
  const router = useRouter();
  const hydrated = useAppStore((s) => s.hydrated);
  const panier = useAppStore((s) => s.panier);
  const sousTotal = useAppStore(selectTotalPanier);
  const viderPanier = useAppStore((s) => s.viderPanier);

  const [etape, setEtape] = useState<Etape>("infos");
  const [mode, setMode] = useState<ModeRetrait>("retrait");
  const [creneaux, setCreneaux] = useState<Creneau[]>([]);
  const [form, setForm] = useState({ creneau: "asap", nom: "", email: "", tel: "", adresse: "" });

  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [demo, setDemo] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const [chargement, setChargement] = useState(false);

  // Créneaux générés côté client (dépend de l'heure).
  useEffect(() => setCreneaux(creneauxDuJour()), []);

  const frais = useMemo(() => fraisLivraison(mode, sousTotal), [mode, sousTotal]);
  const total = sousTotal + frais;

  const infosValides =
    form.nom.trim() && form.email.trim() && (mode === "retrait" || form.adresse.trim());

  if (!hydrated) {
    return <div className="py-20 text-center text-ink/40">Chargement…</div>;
  }

  if (panier.length === 0) {
    return (
      <div className="py-16 text-center">
        <div className="text-6xl mb-4">🥣</div>
        <h2 className="font-round font-bold text-2xl">Votre panier est vide</h2>
        <Button variant="ink" href={`/${restaurant.slug}/menu`} className="mt-6">
          Voir la carte de {restaurant.ville}
        </Button>
      </div>
    );
  }

  async function versPaiement() {
    if (!infosValides) return;
    setChargement(true);
    setErreur(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          restaurantSlug: restaurant.slug,
          mode,
          creneau: form.creneau,
          client: { nom: form.nom, email: form.email, tel: form.tel, adresse: form.adresse },
          lignes: panier.map((l) => ({
            type: l.type,
            nom: l.nom,
            prix: l.prix,
            quantite: l.quantite,
            ingredients: l.ingredients,
          })),
        }),
      });

      if (res.status === 503) {
        // Paiement non configuré → mode démo (le tunnel reste parcourable).
        setDemo(true);
        setEtape("paiement");
        return;
      }
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.error ?? "Erreur lors de la préparation du paiement.");
      }
      const j = await res.json();
      setClientSecret(j.clientSecret);
      setEtape("paiement");
    } catch (e) {
      setErreur(e instanceof Error ? e.message : "Erreur inattendue.");
    } finally {
      setChargement(false);
    }
  }

  function simulerCommande() {
    viderPanier();
    router.push(`/${restaurant.slug}/checkout/confirmation?demo=1`);
  }

  const returnUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/${restaurant.slug}/checkout/confirmation`
      : "";

  return (
    <div className="grid lg:grid-cols-[1fr_340px] gap-8 items-start">
      <div className="space-y-6">
        {/* Étapes */}
        <div className="flex items-center gap-2 text-sm font-round font-semibold">
          <span className={cn(etape === "infos" ? "text-ink" : "text-ink/40")}>1. Informations</span>
          <span className="text-ink/30">→</span>
          <span className={cn(etape === "paiement" ? "text-ink" : "text-ink/40")}>2. Paiement</span>
        </div>

        {etape === "infos" ? (
          <Card tone="blanc" className="space-y-6">
            {/* Mode */}
            <div>
              <p className="font-round font-semibold mb-2">Mode de récupération</p>
              <div className="grid grid-cols-2 gap-3">
                {(["retrait", "livraison"] as ModeRetrait[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMode(m)}
                    className={cn(
                      "rounded-2xl border-2 p-4 text-left transition-all",
                      mode === m ? "border-grass bg-lime-soft" : "border-ink/10 hover:border-ink/20",
                    )}
                  >
                    <span className="block font-round font-semibold capitalize">{m}</span>
                    <span className="block text-xs text-ink/55 mt-0.5">
                      {m === "retrait"
                        ? `Chez ${restaurant.ville} · ${restaurant.tempsPreparation}`
                        : `Frais ${formatCHF(5.9)} · offert dès ${formatCHF(40)}`}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Créneau */}
            <div>
              <label htmlFor="creneau" className="block font-round font-semibold mb-2">
                Créneau
              </label>
              <select
                id="creneau"
                value={form.creneau}
                onChange={(e) => setForm({ ...form, creneau: e.target.value })}
                className="w-full rounded-full bg-white border border-ink/10 px-4 py-3 outline-none focus:border-grass"
              >
                {creneaux.map((c) => (
                  <option key={c.value} value={c.value}>{c.label}</option>
                ))}
              </select>
            </div>

            {/* Coordonnées */}
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Nom" value={form.nom} onChange={(v) => setForm({ ...form, nom: v })} autoComplete="name" />
              <Field label="E-mail" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} autoComplete="email" />
              <Field label="Téléphone" type="tel" value={form.tel} onChange={(v) => setForm({ ...form, tel: v })} autoComplete="tel" />
              {mode === "livraison" && (
                <Field label="Adresse de livraison" value={form.adresse} onChange={(v) => setForm({ ...form, adresse: v })} autoComplete="street-address" />
              )}
            </div>

            {erreur && <p className="text-sm text-coral">{erreur}</p>}

            <Button
              variant="coral"
              size="lg"
              onClick={versPaiement}
              disabled={!infosValides || chargement}
              className="w-full"
            >
              {chargement ? "Préparation…" : "Continuer vers le paiement"}
            </Button>
          </Card>
        ) : (
          <Card tone="blanc" className="space-y-5">
            {demo ? (
              <div>
                <Badge tone="sun">Mode démo</Badge>
                <h2 className="font-round font-bold text-xl mt-3">Paiement à activer</h2>
                <p className="text-ink/60 text-sm mt-2 leading-relaxed">
                  Les clés Stripe ne sont pas encore configurées. Une fois ajoutées
                  (voir <code>.env.example</code>), le Payment Element (Twint, carte,
                  wallets) s'affichera ici automatiquement.
                </p>
                <Button variant="ink" size="lg" onClick={simulerCommande} className="w-full mt-5">
                  Simuler la commande
                </Button>
                <button
                  type="button"
                  onClick={() => setEtape("infos")}
                  className="text-sm text-ink/50 hover:text-ink mt-3"
                >
                  ← Revenir aux informations
                </button>
              </div>
            ) : clientSecret ? (
              <>
                <h2 className="font-round font-bold text-xl">Paiement</h2>
                <StripePayment clientSecret={clientSecret} returnUrl={returnUrl} />
              </>
            ) : (
              <p className="text-ink/50">Préparation du paiement…</p>
            )}
          </Card>
        )}
      </div>

      {/* Récap */}
      <aside className="bg-cream rounded-[var(--radius-card)] p-6 shadow-[var(--shadow-soft)] lg:sticky lg:top-24">
        <h2 className="font-round font-bold text-xl mb-4">Votre commande</h2>
        <ul className="space-y-2 text-sm max-h-52 overflow-auto">
          {panier.map((l) => (
            <li key={l.id} className="flex justify-between gap-3">
              <span className="text-ink/70">{l.quantite}× {l.nom}</span>
              <span className="font-medium whitespace-nowrap">{formatCHF(l.prix * l.quantite)}</span>
            </li>
          ))}
        </ul>
        <div className="border-t border-ink/10 mt-4 pt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-ink/60">Sous-total</span>
            <span>{formatCHF(sousTotal)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-ink/60">{mode === "livraison" ? "Livraison" : "Retrait"}</span>
            <span className={frais === 0 ? "text-grass-deep" : ""}>
              {frais === 0 ? "Gratuit" : formatCHF(frais)}
            </span>
          </div>
        </div>
        <div className="border-t border-ink/10 mt-4 pt-4 flex justify-between items-baseline">
          <span className="font-round font-semibold">Total</span>
          <span className="font-round font-bold text-2xl">{formatCHF(total)}</span>
        </div>
      </aside>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  ...rest
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange" | "value" | "type">) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1.5">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-full bg-white border border-ink/10 px-4 py-3 outline-none focus:border-grass transition-colors"
        {...rest}
      />
    </div>
  );
}
