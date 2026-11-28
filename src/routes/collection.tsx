import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { AUTUMN_COLLECTION, formatEur, type AutumnPiece } from "@/lib/collection";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export const Route = createFileRoute("/collection")({
  head: () => ({
    meta: [
      { title: "Autumn Collection — Maison Élan" },
      {
        name: "description",
        content: "Explore the four signature silhouettes of Maison Élan's Autumn 2026 Collection.",
      },
      { property: "og:title", content: "Autumn Collection — Maison Élan" },
      {
        property: "og:description",
        content: "Explore the four signature silhouettes of Maison Élan's Autumn 2026 Collection.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CollectionPage,
});

function CollectionPage() {
  const [activeLook, setActiveLook] = useState<AutumnPiece | null>(null);

  return (
    <div className="pb-24">
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-14 md:pt-24 md:pb-20">
        <div className="max-w-2xl">
          <p className="eyebrow-kicker text-bronze hero-rise">Lookbook · Autumn 2026</p>
          <h1
            className="mt-4 text-5xl font-light tracking-tight text-foreground sm:text-6xl md:text-7xl hero-rise"
            style={{ "--delay": "90ms" } as React.CSSProperties}
          >
            The Autumn Collection
          </h1>
          <p
            className="mt-6 text-base leading-relaxed text-muted-foreground hero-rise"
            style={{ "--delay": "180ms" } as React.CSSProperties}
          >
            Four sculptural looks tailored in Paris for cooling light—balancing double-faced
            cashmere, sunburst-pleated Lyon silk, and architectural Biella wool.
          </p>
        </div>
        <div className="editorial-rule mt-12 h-px w-full bg-border" />
      </section>

      <section className="mx-auto max-w-6xl space-y-24 px-6">
        {AUTUMN_COLLECTION.map((piece, index) => {
          const reversed = index % 2 === 1;
          return (
            <Reveal key={piece.id} delayMs={index * 70}>
              <article className="grid items-center gap-10 md:grid-cols-12 md:gap-14">
                <div
                  className={
                    reversed
                      ? "group overflow-hidden bg-surface-band md:order-2 md:col-span-7"
                      : "group overflow-hidden bg-surface-band md:col-span-7"
                  }
                >
                  <img
                    src={piece.image}
                    alt={`${piece.name} — ${piece.silhouette}`}
                    width={piece.width}
                    height={piece.height}
                    loading="lazy"
                    className="editorial-image aspect-[4/5] w-full object-cover"
                  />
                </div>

                <div
                  className={
                    reversed ? "space-y-6 md:order-1 md:col-span-5" : "space-y-6 md:col-span-5"
                  }
                >
                  <p className="eyebrow-kicker text-muted-foreground">
                    Look {piece.lookNumber} · {piece.category}
                  </p>
                  <h2 className="text-4xl font-light tracking-tight text-foreground md:text-5xl">
                    {piece.name}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">{piece.note}</p>

                  <dl className="space-y-3 border-t border-border pt-5 text-sm">
                    <div>
                      <dt className="eyebrow-kicker text-muted-foreground">Material</dt>
                      <dd className="mt-1 text-foreground">{piece.fabric}</dd>
                    </div>
                    <div>
                      <dt className="eyebrow-kicker text-muted-foreground">Cut</dt>
                      <dd className="mt-1 text-foreground">{piece.silhouette}</dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <Button
                      variant="editorialOutline"
                      size="editorial"
                      onClick={() => setActiveLook(piece)}
                    >
                      Atelier Notes
                    </Button>
                    <Button variant="link" asChild className="px-1 tracking-[0.16em] uppercase text-xs">
                      <Link to="/sales">
                        View in Sales <ArrowRight className="size-3.5" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </section>

      <Dialog open={activeLook !== null} onOpenChange={(open) => !open && setActiveLook(null)}>
        <DialogContent className="max-w-lg border-border bg-card">
          {activeLook && (
            <>
              <DialogHeader>
                <p className="eyebrow-kicker text-bronze">
                  Look {activeLook.lookNumber} · {activeLook.category}
                </p>
                <DialogTitle className="font-serif text-3xl font-light text-foreground">
                  {activeLook.name}
                </DialogTitle>
                <DialogDescription className="pt-2 text-sm leading-relaxed text-muted-foreground">
                  {activeLook.note}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 border-t border-border pt-4 text-sm">
                <p>
                  <span className="text-muted-foreground">Composition: </span>
                  <span className="text-foreground">{activeLook.fabric}</span>
                </p>
                <p>
                  <span className="text-muted-foreground">Silhouette: </span>
                  <span className="text-foreground">{activeLook.silhouette}</span>
                </p>
                <p>
                  <span className="text-muted-foreground">Autumn Sale Price: </span>
                  <span className="font-medium text-primary">
                    {formatEur(activeLook.salePrice)}
                  </span>{" "}
                  <span className="text-muted-foreground line-through">
                    {formatEur(activeLook.originalPrice)}
                  </span>
                </p>
              </div>
              <div className="pt-2">
                <Button variant="editorial" size="editorial" className="w-full" asChild>
                  <Link to="/sales" onClick={() => setActiveLook(null)}>
                    Shop Private Sales
                  </Link>
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}