import type { CSSProperties } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import heroAutumn from "@/assets/hero-autumn.jpg";
import atelierCraft from "@/assets/atelier-craft.jpg";
import { AUTUMN_COLLECTION, calculateDiscountPercent, formatEur } from "@/lib/collection";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maison Élan — Autumn Collection 2026" },
      {
        name: "description",
        content: "Parisian luxury fashion house: discover the Autumn 2026 Collection, Private Sales up to 35% off, and our atelier story.",
      },
      { property: "og:title", content: "Maison Élan — Autumn Collection 2026" },
      {
        property: "og:description",
        content: "Parisian luxury fashion house: discover the Autumn 2026 Collection, Private Sales up to 35% off, and our atelier story.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const MARQUEE_PHRASES = [
  "Maison Élan · Paris",
  "Autumn Collection 2026",
  "Private Sales up to 35% Off",
  "Double-Faced Cashmere & Lyon Silk",
] as const;

function Index() {
  return (
    <div>
      <section className="relative flex min-h-[88vh] items-end overflow-hidden bg-surface-dark">
        <img
          src={heroAutumn}
          alt="Maison Élan Autumn Collection campaign in golden Parisian light"
          width={1600}
          height={1024}
          className="hero-animate-img absolute inset-0 h-full w-full object-cover object-[72%_center] md:object-center"
        />
        <div className="hero-scrim absolute inset-0" aria-hidden="true" />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
          <p className="eyebrow-kicker text-hero-ink/85 hero-rise">Autumn Collection 2026</p>
          <h1
            className="mt-4 max-w-2xl text-6xl leading-[0.96] font-light tracking-tight text-hero-ink sm:text-7xl lg:text-8xl hero-rise"
            style={{ "--delay": "110ms" } as CSSProperties}
          >
            Silence in Silk &amp; Wool
          </h1>
          <p
            className="mt-6 max-w-md text-base leading-relaxed text-hero-ink/85 hero-rise"
            style={{ "--delay": "220ms" } as CSSProperties}
          >
            Sculpted Parisian coats, bordeaux silk, and architectural knitwear—now open for Autumn
            Private Sales.
          </p>
          <div
            className="mt-9 flex flex-wrap gap-4 hero-rise"
            style={{ "--delay": "330ms" } as CSSProperties}
          >
            <Button variant="hero" size="editorial" asChild>
              <Link to="/collection">Explore Collection</Link>
            </Button>
            <Button variant="heroOutline" size="editorial" asChild>
              <Link to="/sales">Private Sales</Link>
            </Button>
          </div>
        </div>
      </section>

      <div
        aria-label="Seasonal announcement"
        className="overflow-hidden border-b border-border bg-surface-dark py-3.5 text-surface-dark-foreground"
      >
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center gap-10 pr-10">
              {MARQUEE_PHRASES.map((phrase) => (
                <span key={`${dup}-${phrase}`} className="text-[11px] tracking-[0.26em] uppercase opacity-80">
                  {phrase}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="text-4xl font-light tracking-tight text-foreground md:text-5xl">
              Autumn Silhouettes
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
              Four defining pieces cut for movement between sunlit limestone courtyards and dusk
              salons.
            </p>
          </div>
          <Button variant="editorialOutline" size="editorial" asChild>
            <Link to="/collection">
              View Full Lookbook <ArrowRight className="size-4" />
            </Link>
          </Button>
        </Reveal>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {AUTUMN_COLLECTION.map((piece, index) => {
            const discount = calculateDiscountPercent(piece.originalPrice, piece.salePrice);
            return (
              <Reveal key={piece.id} delayMs={index * 90}>
                <Link to="/sales" className="group block">
                  <div className="relative overflow-hidden bg-surface-band">
                    <img
                      src={piece.image}
                      alt={piece.name}
                      width={piece.width}
                      height={piece.height}
                      loading="lazy"
                      className="editorial-image aspect-[3/4] w-full object-cover"
                    />
                    <span className="absolute top-3 left-3 bg-sale px-2.5 py-1 text-[10px] font-medium tracking-[0.18em] uppercase text-sale-foreground">
                      −{discount}%
                    </span>
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-2">
                    <h3 className="text-xl font-normal text-foreground">{piece.name}</h3>
                    <span className="text-xs tracking-[0.16em] uppercase text-muted-foreground">
                      {piece.lookNumber}
                    </span>
                  </div>
                  <div className="mt-1 flex items-baseline gap-2.5 text-sm">
                    <span className="font-medium text-primary">{formatEur(piece.salePrice)}</span>
                    <span className="text-muted-foreground line-through">
                      {formatEur(piece.originalPrice)}
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="bg-surface-band py-20 md:py-24">
        <Reveal className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="text-4xl font-light tracking-tight text-foreground md:text-5xl">
              Autumn Private Sales — Up to 35% Off
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Seasonal reductions on our cashmere overcoats, pleated silk dresses, and tailored wool
              suiting while editions remain.
            </p>
          </div>
          <Button variant="editorial" size="editorial" asChild>
            <Link to="/sales">
              Enter Private Sales <ArrowRight className="size-4" />
            </Link>
          </Button>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="grid items-center gap-12 md:grid-cols-12">
          <Reveal className="group overflow-hidden bg-surface-band md:col-span-7">
            <img
              src={atelierCraft}
              alt="Maison Élan Parisian atelier with draped camel cashmere and burgundy silk"
              width={1280}
              height={896}
              loading="lazy"
              className="editorial-image aspect-[16/11] w-full object-cover"
            />
          </Reveal>
          <Reveal delayMs={120} className="space-y-5 md:col-span-5">
            <h2 className="text-4xl font-light tracking-tight text-foreground md:text-5xl">
              Inside the Paris Atelier
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Since 1998, every garment begins draped by hand in our Faubourg Saint-Honoré workroom,
              joining Mongolian cashmere, Lyon silk, and Italian wool.
            </p>
            <div className="pt-2">
              <Button variant="editorialOutline" size="editorial" asChild>
                <Link to="/about">
                  Read the Story <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
