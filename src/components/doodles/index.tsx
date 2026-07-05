/**
 * Doodles dessinés main, en SVG inline (léger, colorable via `currentColor`).
 * Utilisés pour les soulignés pinceau, flèches courbes, étincelles, cœurs…
 */
import { cn } from "@/lib/cn";

type DoodleProps = {
  className?: string;
  "aria-hidden"?: boolean;
};

/** Trait de pinceau pour souligner un mot. */
export function BrushUnderline({ className }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 200 24"
      fill="none"
      className={cn("w-full h-auto", className)}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M4 14C40 6 78 5 120 9c24 2 50 4 74 2-30 6-70 9-108 8-20-.5-42-1-78 1"
        fill="currentColor"
      />
    </svg>
  );
}

/** Surlignage « pinceau » plein (bloc), pour poser un mot en négatif dessus. */
export function BrushHighlight({ className }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 200 60"
      fill="none"
      className={cn("h-auto", className)}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M6 18c30-9 70-11 120-8 26 1.5 52 3 68 6 8 1.5 6 20-2 24-28 6-70 9-120 8-24-.5-48-1-66-3-10-1.2-12-31 0-27z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Flèche courbe (pointe vers la droite/bas). */
export function CurvyArrow({ className }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 80 60"
      fill="none"
      className={cn("h-auto", className)}
      aria-hidden="true"
    >
      <path
        d="M6 8c22 4 44 16 50 40"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M44 46l14 4 4-14"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Étincelle / éclat à 4 branches. */
export function Sparkle({ className }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={cn("h-auto", className)}
      aria-hidden="true"
    >
      <path
        d="M12 2c1 5 4 8 9 10-5 2-8 5-9 10-1-5-4-8-9-10 5-2 8-5 9-10z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Petit cœur plein. */
export function Heart({ className }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={cn("h-auto", className)}
      aria-hidden="true"
    >
      <path
        d="M12 21C6 16.5 3 13 3 9.2 3 6.3 5.3 4 8.1 4c1.7 0 3.2.8 3.9 2.1C12.7 4.8 14.2 4 15.9 4 18.7 4 21 6.3 21 9.2c0 3.8-3 7.3-9 11.8z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Étoile favori (contour ou plein selon `filled`). */
export function Star({
  className,
  filled = true,
}: DoodleProps & { filled?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      className={cn("h-auto", className)}
      aria-hidden="true"
    >
      <path
        d="M12 3l2.6 5.6 6.1.8-4.5 4.2 1.2 6L12 17.8 6.6 19.6l1.2-6L3.3 9.4l6.1-.8L12 3z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Petite feuille (fraîcheur / végétal). */
export function Leaf({ className }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={cn("h-auto", className)}
      aria-hidden="true"
    >
      <path
        d="M4 20C4 11 11 4 20 4c0 9-7 16-16 16z"
        fill="currentColor"
      />
      <path
        d="M8 16C11 12 15 9 19 7"
        stroke="var(--color-cream)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
