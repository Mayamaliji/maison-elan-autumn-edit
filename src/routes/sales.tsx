import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";
import { toast } from "sonner";

import {
  AUTUMN_COLLECTION,
  GARMENT_CATEGORIES,
  calculateDiscountPercent,
  formatEur,
  type GarmentCategory,
  type GarmentSize,
} from "@/lib/collection";
import { useBag } from "@/lib/bag";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/sales")({
  head: () => ({
    meta: [
      { title: "Autumn Private Sales — Maison Élan" },
      {
        name: "description",
        content: "Seasonal privileges up to 35% off Maison Élan's Autumn 2026 wardrobe.",
      },
      { property: "og:title", content: "Autumn Private Sales — Maison Élan" },
      {
        property: "og:description",
        content: "Seasonal privileges up to 35% off Maison Élan's Autumn 2026 wardrobe.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SalesPage,
});

function SalesPage() {
  const { addItem, setIsOpen } = useBag();
  const [selectedCategory, setSelectedCategory] = useState<"All" | GarmentCategory>("All");
  const [sizesByPiece, setSizesByPiece] = useState<Record<string, GarmentSize>>({});

  const visiblePieces =
    selectedCategory === "All"
      ? AUTUMN_COLLECTION
      : AUTUMN_COLLECTION.filter((piece) => piece.category === selectedCategory);

  const getSelectedSize = (pieceId: string): GarmentSize => sizesByPiece[pieceId] ?? "S";

  const handleAdd = (pieceId: string, name: string) => {
    const size = getSelectedSize(pieceId);
    addItem(pieceId, size);
    toast.success(`${name} (${size}) added to your bag`);
    setIsOpen(true);
  };

  return (
    <div className="pb-24">
      <section className="bg-surface-band">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <p className="eyebrow-kicker text-primary hero-rise">Seasonal Privileges · Up to 35% Off</p>
          <h1
            className="mt-4 text-5xl font-light tracking-tight text-foreground sm:text-6xl md:text-7xl hero-rise"
            style={{ "--delay": "90ms" } as React.CSSProperties}
          >
            Autumn Private Sales
          </h1>
          <p
            className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground hero-rise"
            style={{ "--delay": "180ms" } as React.CSSProperties}
          >
            Limited archive reductions across the Autumn Collection. Select your size below to
            reserve pieces in your shopping bag.
          </p>

          <div
            role="tablist"
            aria-label="Filter sale pieces by category"
            className="mt-10 flex flex-wrap gap-2"
          >
            {GARMENT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "cursor-pointer border px-4 py-2 text-xs tracking-[0.18em] uppercase transition-colors",
                    active
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-background/70 text-foreground hover:border-foreground",
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pt-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:gap-12">
          {visiblePieces.map((piece, index) => {
            const discount = calculateDiscountPercent(piece.originalPrice, piece.salePrice);
            const currentSize = getSelectedSize(piece.id);

            return (
              <Reveal key={piece.id} delayMs={index * 80}>
                <article className="group flex h-full flex-col border border-border bg-card">
                  <div className="relative overflow-hidden bg-surface-band">
                    <img
                      src={piece.image}
                      alt={piece.name}
                      width={piece.width}
                      height={piece.height}
                      loading="lazy"
                      className="editorial-image aspect-[4/5] w-full object-cover"
                    />
                    <span className="absolute top-4 left-4 bg-sale px-3 py-1 text-[11px] font-medium tracking-[0.18em] uppercase text-sale-foreground">
                      −{discount}%
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="eyebrow-kicker text-muted-foreground">
                        Look {piece.lookNumber} · {piece.category}
                      </p>
                      <h2 className="mt-2 text-3xl font-light text-foreground">{piece.name}</h2>
                      <p className="mt-2 text-sm text-muted-foreground">{piece.fabric}</p>
                    </div>

                    <div className="mt-6 space-y-5 border-t border-border pt-5">
                      <div className="flex items-baseline gap-3">
                        <span className="font-serif text-2xl font-medium text-primary">
                          {formatEur(piece.salePrice)}
                        </span>
                        <span className="text-sm text-muted-foreground line-through">
                          {formatEur(piece.originalPrice)}
                        </span>
                      </div>

                      <div>
                        <p className="mb-2 text-[11px] tracking-[0.18em] uppercase text-muted-foreground">
                          Size
                        </p>
                        <div className="grid grid-cols-4 gap-2">
                          {piece.sizes.map((size) => (
                            <button
                              key={size}
                              type="button"
                              onClick={() =>
                                setSizesByPiece((prev) => ({ ...prev, [piece.id]: size }))
                              }
                              aria-pressed={currentSize === size}
                              className={cn(
                                "h-9 cursor-pointer border text-xs tracking-[0.14em] transition-colors",
                                currentSize === size
                                  ? "border-foreground bg-foreground text-background"
                                  : "border-border bg-background text-foreground hover:border-foreground",
                              )}
                            >
                              {size}
                            </button>
                          ))}
                        </div>
                      </div>

                      <Button
                        variant="editorial"
                        size="editorial"
                        className="w-full"
                        onClick={() => handleAdd(piece.id, piece.name)}
                      >
                        <ShoppingBag className="size-4" />
                        Add to Bag
                      </Button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}