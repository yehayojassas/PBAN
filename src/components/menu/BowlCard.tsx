"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Heart, Leaf } from "@/components/doodles";
import { formatCHF } from "@/lib/format";
import { useAppStore } from "@/store/useAppStore";
import type { Bowl } from "@/types";

const tagLabel: Record<string, string> = {
  vegetarien: "Végé",
  epice: "Épicé",
  "sans-gluten": "Sans gluten",
};

const fallbackEmoji: Record<string, string> = {
  douceur: "🍮",
  boisson: "🥤",
  signature: "🥗",
  vegetarien: "🥗",
};

const fallbackBg: Record<string, string> = {
  douceur: "bg-coral-soft",
  boisson: "bg-lime-soft",
  signature: "bg-sun-soft",
  vegetarien: "bg-lime-soft",
};

export function BowlCard({
  bowl,
  priority = false,
  index = 0,
}: {
  bowl: Bowl;
  priority?: boolean;
  index?: number;
}) {
  const ajouterAuPanier = useAppStore((s) => s.ajouterAuPanier);
  const [ajoute, setAjoute] = useState(false);

  function ajouter() {
    ajouterAuPanier({
      type: "signature",
      refId: bowl.id,
      nom: bowl.nom,
      prix: bowl.prix,
      image: bowl.image || undefined,
    });
    setAjoute(true);
    setTimeout(() => setAjoute(false), 1400);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.3), ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="h-full"
    >
    <Card tone="blanc" className="group h-full flex flex-col p-0 overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden">
        {bowl.image ? (
          <Image
            src={bowl.image}
            alt={bowl.nom}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            priority={priority}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className={`h-full w-full grid place-items-center text-6xl ${fallbackBg[bowl.categorie]}`}
          >
            <span>{fallbackEmoji[bowl.categorie]}</span>
          </div>
        )}
        {bowl.coupDeCoeur && (
          <span className="absolute top-3 left-3">
            <Badge tone="coral" icon={<Heart className="w-3.5" />}>
              Coup de cœur
            </Badge>
          </span>
        )}
      </div>

      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-round font-bold text-xl leading-tight">{bowl.nom}</h3>
          <span className="font-round font-bold text-lg text-grass-deep whitespace-nowrap">
            {formatCHF(bowl.prix)}
          </span>
        </div>

        {bowl.description && (
          <p className="text-sm text-ink/60 mt-2 leading-relaxed">
            {bowl.description}
          </p>
        )}

        {bowl.tags && bowl.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {bowl.tags.map((t) => (
              <Badge key={t} tone="neutral" icon={t === "vegetarien" ? <Leaf className="w-3" /> : undefined}>
                {tagLabel[t]}
              </Badge>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={ajouter}
          className={`mt-5 inline-flex items-center justify-center gap-2 rounded-full font-round font-semibold px-5 py-2.5 text-sm transition-all active:scale-[0.97] ${
            ajoute ? "bg-grass text-white" : "bg-ink text-white hover:bg-ink-soft"
          }`}
        >
          {ajoute ? (
            <>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12l4 4 10-10" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Ajouté !
            </>
          ) : (
            <>
              Ajouter
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
              </svg>
            </>
          )}
        </button>
      </div>
    </Card>
    </motion.div>
  );
}
