"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

/** Adresse de destination des messages du formulaire. */
const DESTINATAIRE = "hello@planetbowl.ch";

export function ContactForm() {
  const [envoye, setEnvoye] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const nom = String(data.get("nom") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");

    // Envoi direct vers l'adresse concernée via le client mail de l'utilisateur.
    const sujet = encodeURIComponent(`Contact site — ${nom}`);
    const corps = encodeURIComponent(
      `Nom : ${nom}\nE-mail : ${email}\n\n${message}`,
    );
    window.location.href = `mailto:${DESTINATAIRE}?subject=${sujet}&body=${corps}`;
    setEnvoye(true);
  }

  if (envoye) {
    return (
      <div className="text-center py-10">
        <div className="text-5xl mb-3">💌</div>
        <h2 className="font-round font-bold text-2xl">C'est parti !</h2>
        <p className="text-ink/60 mt-2">
          Votre messagerie s'ouvre pour envoyer le message à {DESTINATAIRE}.
          Il ne reste qu'à cliquer sur « Envoyer ».
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <Champ label="Nom" name="nom" autoComplete="name" required />
        <Champ label="E-mail" name="email" type="email" autoComplete="email" required />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium mb-1.5">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full rounded-2xl bg-white border border-ink/10 px-4 py-3 outline-none focus:border-grass transition-colors resize-y"
        />
      </div>
      <Button type="submit" variant="coral" size="lg">Envoyer</Button>
    </form>
  );
}

function Champ({
  label,
  name,
  type = "text",
  ...rest
}: { label: string; name: string; type?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium mb-1.5">{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        className="w-full rounded-full bg-white border border-ink/10 px-4 py-3 outline-none focus:border-grass transition-colors"
        {...rest}
      />
    </div>
  );
}
