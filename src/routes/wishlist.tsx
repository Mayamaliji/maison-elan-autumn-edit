
import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { AUTUMN_COLLECTION, formatEur } from "@/lib/collection";
import { useWishlist } from "@/lib/wishlist";
import { useBag } from "@/lib/bag";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/wishlist")({
  head: () => ({
    meta: [
      { title: "My Wishlist — Maison Élan" },
      {
        name: "description",
        content: "Your saved Maison Élan pieces.",
      },
    ],
  }),
  component: WishlistPage,
});

function WishlistPage() {
  const { pieceIds, removeFromWishlist, clearWishlist } = useWishlist();
  const { addItem, setIsOpen } = useBag();

  const pieces = AUTUMN_COLLECTION.filter((piece) =>
    pieceIds.includes(piece.id)
  );

  const handleAdd = (pieceId: string, name: string) => {
    const piece = AUTUMN_COLLECTION.find((item) => item.id === pieceId);
    if (!piece) return;

    addItem(piece.id, "S", piece.colors[0]?.name);
    toast.success(`${name} added to your bag`);
    setIsOpen(true);
  };

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 pb-24 pt-16">
      <div className="flex flex-wrap items-end justify-between gap-5 border-b border-border pb-8">
        <div>
          <p className="eyebrow-kicker text-bronze">Maison Élan</p>
          <h1 className="mt-4 text-5xl font-light tracking-tight">
            My Wishlist
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Your personally curated selection of Maison Élan pieces.
          </p>
        </div>

        {pieces.length > 0 && (
          <button
            type="button"
            onClick={() => {
              clearWishlist();
              toast.success("Wishlist cleared");
            }}
            className="text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground"
          >
            Clear Wishlist
          </button>
        )}
      </div>

      {pieces.length === 0 ? (
        <div className="flex flex-col items-center py-28 text-center">
          <Heart className="mb-6 size-10 text-muted-foreground" />
          <h2 className="text-3xl font-light">Your wishlist is empty</h2>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            Save the pieces you love and return to them whenever you wish.
          </p>

          <Button asChild variant="editorial" size="editorial" className="mt-8">
            <Link to="/sales">Explore Collection</Link>
          </Button>
        </div>
      ) : (
        <>
          <p className="py-8 text-xs tracking-widest uppercase text-muted-foreground">
            {pieces.length} Saved Pieces
          </p>

          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {pieces.map((piece) => (
              <article
                key={piece.id}
                className="flex flex-col border border-border bg-card"
              >
                <div className="relative overflow-hidden bg-surface-band">
                  <img
                    src={piece.image}
                    alt={piece.name}
                    width={piece.width}
                    height={piece.height}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover"
                  />

                  <button
                    type="button"
                    aria-label={`Remove ${piece.name}`}
                    onClick={() => {
                      removeFromWishlist(piece.id);
                      toast.success("Removed from wishlist");
                    }}
                    className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-background"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <p className="eyebrow-kicker text-muted-foreground">
                    {piece.category}
                  </p>

                  <h2 className="mt-2 text-xl font-light">
                    {piece.name}
                  </h2>

                  <p className="mt-3 font-serif text-lg text-primary">
                    {formatEur(piece.salePrice)}
                  </p>

                  <Button
                    variant="editorial"
                    size="editorial"
                    className="mt-5 w-full"
                    onClick={() => handleAdd(piece.id, piece.name)}
                  >
                    <ShoppingBag className="size-4" />
                    Add to Bag
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </main>
  );
}
