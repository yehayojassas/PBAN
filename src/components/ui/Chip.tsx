import { cn } from "@/lib/cn";

type ChipProps = {
  className?: string;
  /** Callback de retrait : si fourni, une croix cliquable apparaît. */
  onRemove?: () => void;
  children: React.ReactNode;
};

/** Chip retirable (récap live des ingrédients choisis). */
export function Chip({ className, onRemove, children }: ChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-paper border border-ink/10 pl-3 pr-2 py-1 text-sm font-medium text-ink shadow-sm",
        className,
      )}
    >
      {children}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label="Retirer"
          className="grid place-items-center h-5 w-5 rounded-full bg-ink/8 text-ink hover:bg-coral hover:text-white transition-colors"
        >
          <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
            <path
              d="M1 1l8 8M9 1l-8 8"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>
      )}
    </span>
  );
}
