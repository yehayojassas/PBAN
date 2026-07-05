"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "./Logo";
import { cn } from "@/lib/cn";
import { useAppStore, selectNbArticles } from "@/store/useAppStore";

const navLinks = [
  { href: "/", label: "Restaurants" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const hydrated = useAppStore((s) => s.hydrated);
  const restaurantSlug = useAppStore((s) => s.restaurantSlug);
  const nbArticles = useAppStore(selectNbArticles);
  const panierHref = restaurantSlug ? `/${restaurantSlug}/panier` : "/";

  return (
    <header className="sticky top-0 z-50 bg-cream/85 backdrop-blur-md border-b border-ink/5">
      <div className="container-app flex items-center justify-between h-16">
        <Logo />

        {/* Nav desktop */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium font-round transition-colors",
                  active ? "bg-ink text-white" : "text-ink hover:bg-ink/5",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {/* Panier */}
          <Link
            href={panierHref}
            aria-label={`Panier${hydrated && nbArticles > 0 ? ` (${nbArticles} article${nbArticles > 1 ? "s" : ""})` : ""}`}
            className="relative grid place-items-center h-10 w-10 rounded-full bg-ink text-white hover:bg-ink-soft transition-colors"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6 8h12l-1 11H7L6 8zM9 8V6a3 3 0 016 0v2"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {hydrated && nbArticles > 0 && (
              <span className="absolute -top-1 -right-1 grid place-items-center h-5 min-w-5 px-1 rounded-full bg-coral text-white text-[11px] font-bold">
                {nbArticles}
              </span>
            )}
          </Link>

          {/* Burger mobile */}
          <button
            type="button"
            className="md:hidden grid place-items-center h-10 w-10 rounded-full hover:bg-ink/5"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
              {open ? (
                <path
                  d="M5 5l14 14M19 5L5 19"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Menu mobile déroulant */}
      {open && (
        <nav className="md:hidden border-t border-ink/5 bg-cream">
          <div className="container-app flex flex-col py-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="px-2 py-3 rounded-xl font-round font-medium text-ink hover:bg-ink/5"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
