import { cn } from "@/lib/cn";
import type { CouleurCarte } from "@/types";

type Tone = CouleurCarte | "creme" | "blanc" | "lime";

const tones: Record<Tone, string> = {
  vert: "bg-lime-soft",
  corail: "bg-coral-soft",
  jaune: "bg-sun-soft",
  lime: "bg-lime",
  creme: "bg-cream",
  blanc: "bg-paper",
};

type CardProps = {
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLDivElement>;

/** Carte très arrondie, base visuelle de la marque. */
export function Card({ tone = "blanc", className, children, ...rest }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-card)] p-6 shadow-[var(--shadow-soft)]",
        tones[tone],
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
