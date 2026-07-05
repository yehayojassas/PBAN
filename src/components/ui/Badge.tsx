import { cn } from "@/lib/cn";

type BadgeTone = "coral" | "grass" | "sun" | "ink" | "neutral";

const tones: Record<BadgeTone, string> = {
  coral: "bg-coral text-white",
  grass: "bg-grass text-white",
  sun: "bg-sun text-ink",
  ink: "bg-ink text-white",
  neutral: "bg-ink/8 text-ink",
};

type BadgeProps = {
  tone?: BadgeTone;
  className?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
};

/** Pastille (« Signatures », « Coup de cœur », tags). */
export function Badge({ tone = "coral", className, icon, children }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold font-round tracking-wide",
        tones[tone],
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}
