"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import type { Ingredient } from "@/types";

/**
 * Le « bowl vivant ».
 * Chaque ingrédient sélectionné s'empile via son calque (PNG `layer` si fourni,
 * sinon placeholder emoji), positionné en absolu et ordonné par `z`.
 * Ajout : chute depuis le haut + petit rebond. Retrait : fade + scale down.
 *
 * Archi : ce composant est le seul point à remplacer pour passer à une variante
 * 3D (react-three-fiber) plus tard — l'API (liste d'ingrédients) reste identique.
 */

/** Jitter déterministe par id (évite les décalages d'hydratation). */
function jitter(id: string) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) & 0xffff;
  const dx = ((h % 9) - 4) * 0.8; // ±3.2 %
  const dy = (((h >> 4) % 9) - 4) * 0.8;
  const dr = (((h >> 8) % 13) - 6) * 1.2; // ±7°
  return { dx, dy, dr };
}

export function BowlPreview({ ingredients }: { ingredients: Ingredient[] }) {
  const ordonnes = [...ingredients].sort((a, b) => a.z - b.z);

  return (
    <div className="relative w-full aspect-square max-w-[240px] sm:max-w-md mx-auto">
      {/* Bol (base) */}
      <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full" aria-hidden="true">
        <ellipse cx="100" cy="176" rx="70" ry="10" fill="rgba(20,20,20,0.10)" />
        <path
          d="M28 92h144c0 8-3 16-8 22 3 3 4 7 2 11-6 20-33 35-66 35s-60-15-66-35c-2-4-1-8 2-11-5-6-8-14-8-22z"
          fill="#ffffff"
          stroke="rgba(20,20,20,0.10)"
          strokeWidth="2"
        />
        <ellipse cx="100" cy="92" rx="72" ry="20" fill="#F3EEE3" stroke="rgba(20,20,20,0.08)" strokeWidth="2" />
        <ellipse cx="100" cy="92" rx="60" ry="15" fill="#EDE6D6" />
      </svg>

      {/* Calques d'ingrédients */}
      <div className="absolute inset-0">
        <AnimatePresence>
          {ordonnes.map((ing) => {
            const j = jitter(ing.id);
            return (
              <motion.div
                key={ing.id}
                initial={{ opacity: 0, y: -60, scale: ing.position.scale * 0.5, rotate: ing.position.rotate - 20 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: ing.position.scale,
                  rotate: ing.position.rotate + j.dr,
                }}
                exit={{ opacity: 0, scale: ing.position.scale * 0.6, transition: { duration: 0.2 } }}
                transition={{ type: "spring", stiffness: 460, damping: 15, mass: 0.7 }}
                style={{
                  position: "absolute",
                  top: `${ing.position.top + j.dy}%`,
                  left: `${ing.position.left + j.dx}%`,
                  zIndex: ing.z,
                  translate: "-50% -50%",
                  filter: "drop-shadow(0 3px 4px rgba(20,20,20,0.28))",
                }}
              >
                {ing.layer ? (
                  <span className="block relative w-16 h-16">
                    <Image src={ing.layer} alt="" fill sizes="64px" className="object-contain" />
                  </span>
                ) : (
                  <span className="block text-4xl md:text-5xl select-none leading-none">
                    {ing.emoji}
                  </span>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Bol vide : indice */}
      {ingredients.length === 0 && (
        <div className="absolute inset-0 grid place-items-center">
          <p className="font-hand text-2xl text-ink/40 translate-y-6">
            Ton bowl t'attend…
          </p>
        </div>
      )}
    </div>
  );
}
