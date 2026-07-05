import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="container-app py-24 text-center">
      <div className="text-7xl mb-4">🥢</div>
      <h1 className="font-display text-4xl text-ink">Page introuvable</h1>
      <p className="text-ink/60 mt-3 max-w-md mx-auto">
        Ce bol a dû être mangé. Retournez choisir votre restaurant.
      </p>
      <Button variant="ink" size="lg" href="/" className="mt-8">
        Retour à l'accueil
      </Button>
    </section>
  );
}
