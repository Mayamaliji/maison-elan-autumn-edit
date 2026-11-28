import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, ShoppingBag, X } from "lucide-react";

import { useBag } from "@/lib/bag";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/collection", label: "Collection" },
  { to: "/sales", label: "Sales" },
  { to: "/about", label: "About" },
] as const;

export function SiteHeader() {
  const { totals, setIsOpen } = useBag();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-6">
        <Link
          to="/"
          className="font-serif text-2xl font-medium tracking-[0.18em] uppercase text-foreground"
        >
          Maison Élan
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeProps={{ className: "text-primary" }}
              inactiveProps={{ className: "text-foreground/75 hover:text-foreground" }}
              className="text-xs tracking-[0.22em] uppercase transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label={`Open shopping bag (${totals.count} items)`}
            className="inline-flex cursor-pointer items-center gap-2 px-2 py-1.5 text-xs tracking-[0.18em] uppercase text-foreground transition-colors hover:text-primary"
          >
            <ShoppingBag className="size-4" strokeWidth={1.5} />
            <span className="hidden sm:inline">Bag</span>
            <span>({totals.count})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="cursor-pointer p-1.5 text-foreground md:hidden"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-border bg-background px-6 py-5 md:hidden"
        >
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  activeProps={{ className: "text-primary" }}
                  inactiveProps={{ className: "text-foreground" }}
                  className="block text-xs tracking-[0.22em] uppercase"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface-dark text-surface-dark-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-14 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-serif text-2xl tracking-[0.2em] uppercase">Maison Élan</p>
          <p className="mt-2 text-xs tracking-[0.14em] uppercase opacity-70">
            Autumn Collection · Paris
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-7">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-xs tracking-[0.2em] uppercase opacity-75 transition-opacity hover:opacity-100"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
