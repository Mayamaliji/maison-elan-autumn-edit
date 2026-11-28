
import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ShoppingBag, Heart } from "lucide-react";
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
import { useWishlist } from "@/lib/wishlist";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/sales")({
  head: () => ({
    meta: [
      { title: "Autumn Private Sales — Maison Élan" },
      {
        name: "description",
        content:
          "Seasonal privileges up to 35% off Maison Élan's Autumn 2026 wardrobe.",
      },
      { property: "og:title", content: "Autumn Private Sales — Maison Élan" },
      {
        property: "og:description",
        content:
          "Seasonal privileges up to 35% off Maison Élan's Autumn 2026 wardrobe.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SalesPage,
});

function SalesPage() {
  const { addItem, setIsOpen } = useBag();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const [selectedCategory, setSelectedCategory] =
    useState<"All" | GarmentCategory>("All");

  const [sizesByPiece, setSizesByPiece] =
    useState<Record<string, GarmentSize>>({});

  const [colorsByPiece, setColorsByPiece] =
    useState<Record<string, string>>({});

  const visiblePieces =
    selectedCategory === "All"
      ? AUTUMN_COLLECTION
      : AUTUMN_COLLECTION.filter(
          (piece) => piece.category === selectedCategory
        );

  const getSelectedSize = (pieceId: string): GarmentSize =>
    sizesByPiece[pieceId] ?? "S";

  const getSelectedColor = (pieceId: string): string => {
    const piece = AUTUMN_COLLECTION.find((p) => p.id === pieceId);
    return (
      colorsByPiece[pieceId] ??
      piece?.colors[0]?.name ??
      "Signature"
    );
  };

  const handleAdd = (pieceId: string, name: string) => {
    const size = getSelectedSize(pieceId);
    const color = getSelectedColor(pieceId);

    addItem(pieceId, size, color);

    toast.success(`${name} · ${color} · ${size} added to your bag`);

    setIsOpen(true);
  };

  const handleWishlist = (pieceId: string, name: string) => {
    const added = toggleWishlist(pieceId);

    if (added) {
      toast.success(`${name} added to your wishlist`);
    } else {
      toast.info(`${name} removed from your wishlist`);
    }
  };

  return (
    <div className="pb-24">
      {/* HERO */}
      <section className="bg-surface-band">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <p className="eyebrow-kicker text-primary">
            Seasonal Privileges · Up to 35% Off
          </p>

          <h1
            className="mt-4 text-5xl font-light tracking-tight text-foreground sm:text-6xl md:text-7xl"
          >
            Autumn Private Sales
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
            Limited archive reductions across the Autumn Collection.
            Select your size and preferred color to reserve pieces
            in your shopping bag.
          </p>

          {/* CATEGORY FILTERS */}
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
                      : "border-border bg-background/70 text-foreground hover:border-foreground"
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="mx-auto max-w-7xl px-6 pt-14">
        <div className="mb-8 flex items-center justify-between">
          <p className="eyebrow-kicker text-muted-foreground">
            {visiblePieces.length} Pieces
          </p>

          <p className="text-xs tracking-wider uppercase text-muted-foreground">
            Autumn 2026
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-7 lg:grid-cols-3">
          {visiblePieces.map((piece, index) => {
            const discount = calculateDiscountPercent(
              piece.originalPrice,
              piece.salePrice
            );

            const currentSize = getSelectedSize(piece.id);
            const currentColor = getSelectedColor(piece.id);
            const saved = isWishlisted(piece.id);

            return (
              <Reveal key={piece.id} delayMs={index * 50}>
                <article className="group flex h-full flex-col border border-border bg-card">
                  {/* IMAGE */}
                  <div className="relative overflow-hidden bg-surface-band">
                    <img
                      src={piece.image}
                      alt={piece.name}
                      width={piece.width}
                      height={piece.height}
                      loading="lazy"
                      className="editorial-image aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />

                    <span className="absolute left-2 top-2 bg-sale px-2 py-1 text-[10px] font-medium tracking-wider uppercase text-sale-foreground sm:left-4 sm:top-4 sm:px-3 sm:py-1">
                      −{discount}%
                    </span>

                    {/* WISHLIST */}
                    <button
                      type="button"
                      onClick={() =>
                        handleWishlist(piece.id, piece.name)
                      }
                      aria-label={
                        saved
                          ? `Remove ${piece.name} from wishlist`
                          : `Add ${piece.name} to wishlist`
                      }
                      aria-pressed={saved}
                      className="absolute right-2 top-2 flex size-9 items-center justify-center rounded-full border border-border/50 bg-background/90 transition-colors hover:bg-background sm:right-4 sm:top-4 sm:size-10"
                    >
                      <Heart
                        className={cn(
                          "size-4 transition-colors",
                          saved
                            ? "fill-primary text-primary"
                            : "text-foreground"
                        )}
                      />
                    </button>
                  </div>

                  {/* INFORMATION */}
                  <div className="flex flex-1 flex-col p-3 sm:p-6">
                    <div>
                      <p className="eyebrow-kicker text-muted-foreground">
                        Look {piece.lookNumber} · {piece.category}
                      </p>

                      <h2 className="mt-2 text-lg font-light text-foreground sm:text-2xl">
                        {piece.name}
                      </h2>

                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        {piece.fabric}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-baseline gap-2 border-t border-border pt-4">
                      <span className="font-serif text-lg font-medium text-primary sm:text-2xl">
                        {formatEur(piece.salePrice)}
                      </span>

                      <span className="text-xs text-muted-foreground line-through sm:text-sm">
                        {formatEur(piece.originalPrice)}
                      </span>
                    </div>

                    {/* COLORS */}
                    <div className="mt-5">
                      <p className="mb-3 text-[10px] tracking-[0.18em] uppercase text-muted-foreground">
                        Color · {currentColor}
                      </p>

                      <div className="flex flex-wrap gap-3">
                        {piece.colors.map((color) => (
                          <button
                            key={color.name}
                            type="button"
                            title={color.name}
                            aria-label={`${piece.name} in ${color.name}`}
                            aria-pressed={currentColor === color.name}
                            onClick={() =>
                              setColorsByPiece((prev) => ({
                                ...prev,
                                [piece.id]: color.name,
                              }))
                            }
                            className={cn(
                              "size-6 rounded-full border-2 transition-all",
                              currentColor === color.name
                                ? "border-primary ring-1 ring-primary ring-offset-2"
                                : "border-border hover:scale-110"
                            )}
                            style={{
                              backgroundColor: `var(${color.swatchVar}, #b5a18a)`,
                            }}
                          />
                        ))}
                      </div>
                    </div>

                    {/* SIZES */}
                    <div className="mt-5">
                      <p className="mb-2 text-[10px] tracking-[0.18em] uppercase text-muted-foreground">
                        Size
                      </p>

                      <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
                        {piece.sizes.map((size) => (
                          <button
                            key={size}
                            type="button"
                            onClick={() =>
                              setSizesByPiece((prev) => ({
                                ...prev,
                                [piece.id]: size,
                              }))
                            }
                            aria-pressed={currentSize === size}
                            className={cn(
                              "h-9 border text-xs tracking-wider transition-colors",
                              currentSize === size
                                ? "border-foreground bg-foreground text-background"
                                : "border-border bg-background text-foreground hover:border-foreground"
                            )}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* ADD TO BAG */}
                    <Button
                      variant="editorial"
                      size="editorial"
                      className="mt-6 w-full"
                      onClick={() => handleAdd(piece.id, piece.name)}
                    >
                      <ShoppingBag className="size-4" />
                      Add to Bag
                    </Button>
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
