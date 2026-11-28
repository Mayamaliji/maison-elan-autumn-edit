import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import atelierCraft from "@/assets/atelier-craft.jpg";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "The Maison — Maison Élan" },
      {
        name: "description",
        content: "Discover the Parisian atelier heritage and natural fabrics behind Maison Élan.",
      },
      { property: "og:title", content: "The Maison — Maison Élan" },
      {
        property: "og:description",
        content: "Discover the Parisian atelier heritage and natural fabrics behind Maison Élan.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const PILLARS = [
  {
    title: "Mongolian Cashmere",
    detail: "Combed from winter underfleece and woven double-faced so coats drape without lining.",
  },
  {
    title: "Lyon Raw Silk",
    detail: "Small-batch pleated mousseline dyed to capture autumn bordeaux and shadow.",
  },
  {
    title: "Biella Herringbone",
    detail: "High-twist Italian virgin wool spun for architectural shoulders and fluid trousers.",
  },
] as const;

function AboutPage() {
  return (
    <div className="pb-24">
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-14 md:pt-24">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow-kicker text-bronze hero-rise">Paris · Since 1998</p>
            <h1
              className="mt-4 text-5xl font-light tracking-tight text-foreground sm:text-6xl md:text-7xl hero-rise"
              style={{ "--delay": "90ms" } as React.CSSProperties}
            >
              Tailored for Quiet Permanence
            </h1>
          </div>
          <p
            className="text-base leading-relaxed text-muted-foreground md:col-span-5 hero-rise"
            style={{ "--delay": "180ms" } as React.CSSProperties}
          >
            Founded on Rue du Faubourg Saint-Honoré, Maison Élan designs measured autumn wardrobes
            cut by hand in small numbered editions.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="overflow-hidden bg-surface-band">
            <img
              src={atelierCraft}
              alt="Maison Élan Parisian atelier worktable with cashmere bolts, burgundy silk, and brass tailor shears"
              width={1280}
              height={896}
              loading="lazy"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="eyebrow-kicker text-muted-foreground">Our Philosophy</p>
            <h2 className="mt-3 text-4xl font-light text-foreground">
              Fewer garments, enduring line.
            </h2>
          </Reveal>
          <Reveal delayMs={100} className="space-y-6 text-base leading-relaxed text-muted-foreground md:col-span-8">
            <p>
              Every Maison Élan Autumn Collection begins with bolts of undyed cloth draped directly
              on wooden forms before a single pattern is drawn on paper. Our cutters work with
              natural fibers that soften with every season rather than chase fleeting trends.
            </p>
            <p>
              From hand-basted coat lapels to sunburst pleats pressed one panel at a time, each
              garment carries the quiet discipline of Parisian tailoring.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-surface-band py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <p className="eyebrow-kicker text-bronze">Autumn Provenance</p>
            <h2 className="mt-3 text-4xl font-light text-foreground md:text-5xl">
              Noble Materials
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-10 border-t border-border pt-10 md:grid-cols-3">
            {PILLARS.map((pillar, index) => (
              <Reveal key={pillar.title} delayMs={index * 90}>
                <h3 className="text-2xl font-normal text-foreground">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {pillar.detail}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pt-20">
        <Reveal className="flex flex-col items-start justify-between gap-8 border-t border-border pt-12 md:flex-row md:items-center">
          <div>
            <p className="eyebrow-kicker text-muted-foreground">Paris Salon</p>
            <h2 className="mt-2 text-3xl font-light text-foreground md:text-4xl">
              24 Rue du Faubourg Saint-Honoré, 75008 Paris
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Private fittings Tuesday through Saturday, 10:00 – 19:00.
            </p>
          </div>
          <Button variant="editorial" size="editorial" asChild>
            <Link to="/collection">
              Explore Autumn Collection <ArrowRight className="size-4" />
            </Link>
          </Button>
        </Reveal>
      </section>
    </div>
  );
}