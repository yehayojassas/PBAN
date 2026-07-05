"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [erreur, setErreur] = useState<string | null>(null);
  const [enCours, setEnCours] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setEnCours(true);
    setErreur(null);
    const res = await fetch("/api/staff/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (res.ok) {
      const from = params.get("from");
      router.replace(from && from.startsWith("/staff") ? from : "/staff");
      router.refresh();
    } else {
      const j = await res.json().catch(() => ({}));
      setErreur(j.error ?? "Connexion impossible.");
      setEnCours(false);
    }
  }

  return (
    <div className="min-h-dvh grid place-items-center bg-ink p-6">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-sm bg-white rounded-3xl p-8 shadow-xl space-y-5"
      >
        <div className="text-center">
          <div className="text-4xl mb-2">🥣</div>
          <h1 className="font-round font-bold text-2xl">Espace staff</h1>
          <p className="text-ink/50 text-sm mt-1">Planet Bowl · cuisine</p>
        </div>

        <label className="block">
          <span className="text-sm font-medium">E-mail</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="username"
            required
            className="mt-1 w-full rounded-xl border border-ink/15 px-4 py-3 outline-none focus:border-grass"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Mot de passe</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
            className="mt-1 w-full rounded-xl border border-ink/15 px-4 py-3 outline-none focus:border-grass"
          />
        </label>

        {erreur && <p className="text-sm text-coral">{erreur}</p>}

        <button
          type="submit"
          disabled={enCours}
          className="w-full rounded-full bg-grass text-white font-round font-semibold py-3.5 text-lg hover:bg-grass-deep transition-colors disabled:opacity-60"
        >
          {enCours ? "Connexion…" : "Se connecter"}
        </button>

        <p className="text-xs text-ink/40 text-center leading-relaxed">
          Démo : <code>grancy@planetbowl.ch</code> ·{" "}
          <code>manager@planetbowl.ch</code> — mot de passe <code>cuisine</code>
        </p>
      </form>
    </div>
  );
}

export default function StaffLoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
