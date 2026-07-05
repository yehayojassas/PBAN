import type { Metadata } from "next";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <section className="container-app py-14">
      <div className="mb-10">
        <Badge tone="coral">Contact</Badge>
        <h1 className="mt-3 font-display uppercase text-4xl md:text-5xl text-ink">
          Une question ? Écrivez-nous
        </h1>
      </div>

      <div className="grid lg:grid-cols-[1fr_340px] gap-8 items-start">
        <Card tone="blanc">
          <ContactForm />
        </Card>

        <Card tone="creme">
          <h2 className="font-round font-bold text-lg">Écrire</h2>
          <a
            href="mailto:hello@planetbowl.ch"
            className="text-grass-deep text-sm mt-1 inline-block hover:underline"
          >
            hello@planetbowl.ch
          </a>
          <p className="text-ink/55 text-sm mt-4 leading-relaxed">
            Votre message nous est envoyé directement par e-mail. On vous répond
            au plus vite !
          </p>
        </Card>
      </div>
    </section>
  );
}
