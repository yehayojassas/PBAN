import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

/**
 * Logo Planet Bowl (image officielle).
 * `onDark` : rend le logo en blanc pour les fonds sombres (footer).
 */
export function Logo({
  className,
  onDark = false,
}: {
  className?: string;
  onDark?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label="Planet Bowl — accueil"
      className={cn("inline-flex items-center", className)}
    >
      <Image
        src="/logo.png"
        alt="Planet Bowl"
        width={407}
        height={71}
        priority
        className={cn("h-8 w-auto", onDark && "brightness-0 invert")}
      />
    </Link>
  );
}
