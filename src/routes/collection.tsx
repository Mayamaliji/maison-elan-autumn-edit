
import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Search, X } from "lucide-react";

import {
  AUTUMN_COLLECTION,
  GARMENT_CATEGORIES,
  calculateDiscountPercent,
  formatEur,
  type AutumnPiece,
} from "@/lib/collection";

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
        content:
          "Discover all 30 signature pieces from Maison Élan Autumn 2026 Collection.",
      },
      { property: "og:title", content: "Autumn Collection — Maison Élan" },
      {
        property: "og:description",
        content: "Discover the Maison Élan Autumn 2026 Collection.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CollectionPage,
});

function CollectionPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [activeLook, setActiveLook] = useState<AutumnPiece | null>(null);
  const [selectedColors, setSelectedColors] = useState<Record<string, string>>({});

  const filteredCollection = useMemo(() => {
    return AUTUMN_COLLECTION.filter((piece) => {
      const matchesCategory =
        activeCategory === "All" || piece.category === activeCategory;

      const query = search.trim().toLowerCase();

      const matchesSearch =
        !query ||
        piece.name.toLowerCase().includes(query) ||
        piece.category.toLowerCase().includes(query) ||
        piece.fabric.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  return (
    <div className="pb-24">
      {/* HERO */}
      <section className="mx-auto max-w-7xl px-6 pt-16 pb-14 md:pt-24 md:pb-20">
        <div className="max-w-3xl">
          <p className="eyebrow-kicker text-bronze">
            Maison Élan · Autumn 2026
          </p>

          <h1 className="mt-5 text-5xl font-light tracking-tight text-foreground sm:text-6xl md:text-7xl">
            The Autumn Collection
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            Discover 30 carefully selected pieces celebrating Parisian
            elegance, timeless silhouettes and exceptional craftsmanship.
          </p>
        </div>

        <div className="editorial-rule mt-12 h-px w-full bg-border" />
      </section>

      {/* FILTERS */}
      <section className="mx-auto max-w-7xl px-6 pb-10">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="eyebrow-kicker text-bronze">
                The edit
              </p>
              <h2 className="mt-2 text-2xl font-light text-foreground">
                Explore the Collection
              </h2>
            </div>

            <p className="text-sm text-muted-foreground">
              {filteredCollection.length} pieces
            </p>
          </div>

          {/* SEARCH */}
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search the collection..."
              aria-label="Search products"
              className="h-12 w-full border border-border bg-background pl-11 pr-11 text-sm outline-none transition-colors focus:border-primary"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            )}
          </div>

          {/* CATEGORY BUTTONS */}
          <div className="flex flex-wrap gap-2">
            {GARMENT_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={`border px-4 py-2.5 text-xs tracking-[0.12em] uppercase transition-colors ${
                  activeCategory === category
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-muted-foreground hover:border-primary hover:text-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCT GRID */}
      <section className="mx-auto max-w-7xl px-6">
        {filteredCollection.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
            {filteredCollection.map((piece) => {
              const selectedColor =
                selectedColors[piece.id] ?? piece.colors[0]?.name;

              const discount = calculateDiscountPercent(
                piece.originalPrice,
                piece.salePrice
              );

              return (
                <article key={piece.id} className="group min-w-0">
                  {/* IMAGE */}
                  <button
                    type="button"
                    onClick={() => setActiveLook(piece)}
                    className="relative block w-full overflow-hidden bg-surface-band text-left"
                    aria-label={`View ${piece.name}`}
                  >
                    <img
                      src={piece.image}
                      alt={piece.name}
                      width={piece.width}
                      height={piece.height}
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />

                    {discount > 0 && (
                      <span className="absolute left-2 top-2 bg-primary px-2.5 py-1 text-[10px] tracking-wider text-primary-foreground sm:left-3 sm:top-3">
                        -{discount}%
                      </span>
                    )}

                    <span className="absolute bottom-3 right-3 bg-background/90 px-3 py-2 text-[10px] tracking-widest uppercase opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100">
                      Quick View
                    </span>
                  </button>

                  {/* PRODUCT INFORMATION */}
                  <div className="space-y-3 pt-4">
                    <p className="eyebrow-kicker text-muted-foreground">
                      {piece.category}
                    </p>

                    <button
                      type="button"
                      onClick={() => setActiveLook(piece)}
                      className="block text-left"
                    >
                      <h3 className="text-sm font-medium text-foreground transition-colors hover:text-primary sm:text-base">
                        {piece.name}
                      </h3>
                    </button>

                    {/* PRICES */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-medium text-primary">
                        {formatEur(piece.salePrice)}
                      </span>

                      <span className="text-xs text-muted-foreground line-through">
                        {formatEur(piece.originalPrice)}
                      </span>
                    </div>

                    {/* COLOR SWATCHES */}
                    <div className="flex flex-wrap items-center gap-2">
                      {piece.colors.map((color) => (
                        <button
                          key={color.name}
                          type="button"
                          title={color.name}
                          aria-label={`${piece.name}: ${color.name}`}
                          aria-pressed={selectedColor === color.name}
                          onClick={() =>
                            setSelectedColors((previous) => ({
                              ...previous,
                              [piece.id]: color.name,
                            }))
                          }
                          className={`size-5 rounded-full border-2 transition-all ${
                            selectedColor === color.name
                              ? "border-primary ring-1 ring-primary ring-offset-2"
                              : "border-border hover:scale-110"
                          }`}
                          style={{
                            backgroundColor: `var(${color.swatchVar}, #b5a18a)`,
                          }}
                        />
                      ))}

                      <span className="ml-1 text-[10px] text-muted-foreground">
                        {selectedColor}
                      </span>
                    </div>

                    {/* QUICK VIEW */}
                    <button
                      type="button"
                      onClick={() => setActiveLook(piece)}
                      className="flex items-center gap-2 pt-1 text-[10px] tracking-[0.15em] uppercase text-muted-foreground transition-colors hover:text-primary"
                    >
                      Discover piece
                      <ArrowRight className="size-3" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="py-24 text-center">
            <p className="font-serif text-2xl font-light text-foreground">
              No pieces found
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              Try another search or category.
            </p>

            <Button
              variant="editorialOutline"
              size="editorial"
              className="mt-6"
              onClick={() => {
                setSearch("");
                setActiveCategory("All");
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </section>

      {/* PRODUCT DETAILS */}
      <Dialog
        open={activeLook !== null}
        onOpenChange={(open) => !open && setActiveLook(null)}
      >
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto border-border bg-card">
          {activeLook && (
            <>
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="overflow-hidden bg-surface-band">
                  <img
                    src={activeLook.image}
                    alt={activeLook.name}
                    className="aspect-[4/5] w-full object-cover"
                  />
                </div>

                <div className="space-y-5">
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
                    <div>
                      <p className="eyebrow-kicker text-muted-foreground">
                        Material
                      </p>
                      <p className="mt-1 text-foreground">
                        {activeLook.fabric}
                      </p>
                    </div>

                    <div>
                      <p className="eyebrow-kicker text-muted-foreground">
                        Silhouette
                      </p>
                      <p className="mt-1 text-foreground">
                        {activeLook.silhouette}
                      </p>
                    </div>

                    <div>
                      <p className="eyebrow-kicker text-muted-foreground">
                        Available Sizes
                      </p>
                      <p className="mt-1 text-foreground">
                        {activeLook.sizes.join(" · ")}
                      </p>
                    </div>

                    <div>
                      <p className="eyebrow-kicker text-muted-foreground">
                        Available Colors
                      </p>
                      <p className="mt-1 text-foreground">
                        {activeLook.colors.map((color) => color.name).join(" · ")}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-border pt-4">
                    <p className="eyebrow-kicker text-muted-foreground">
                      Autumn Exclusive Price
                    </p>

                    <div className="mt-2 flex flex-wrap items-center gap-3">
                      <span className="text-xl font-medium text-primary">
                        {formatEur(activeLook.salePrice)}
                      </span>

                      <span className="text-sm text-muted-foreground line-through">
                        {formatEur(activeLook.originalPrice)}
                      </span>

                      <span className="text-xs text-primary">
                        Save {calculateDiscountPercent(
                          activeLook.originalPrice,
                          activeLook.salePrice
                        )}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-3 sm:flex-row">
                <Button
                  variant="editorial"
                  size="editorial"
                  className="flex-1"
                  asChild
                >
                  <Link to="/sales">
                    Shop Private Sales
                    <ArrowRight className="ml-2 size-4" />
                  </Link>
                </Button>

                <Button
                  variant="editorialOutline"
                  size="editorial"
                  onClick={() => setActiveLook(null)}
                >
                  Continue Exploring
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
