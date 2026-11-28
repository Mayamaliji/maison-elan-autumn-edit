
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { AUTUMN_COLLECTION, formatEur } from "@/lib/collection";
import { useBag } from "@/lib/bag";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

export function BagDrawer() {
  const {
    items,
    isOpen,
    setIsOpen,
    updateQuantity,
    removeItem,
    totals,
  } = useBag();

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent className="flex w-full flex-col border-border bg-card sm:max-w-md">
        <SheetHeader className="border-b border-border pb-4 text-left">
          <SheetTitle className="font-serif text-2xl font-light text-foreground">
            Shopping Bag ({totals.count})
          </SheetTitle>
          <SheetDescription className="text-xs text-muted-foreground">
            Your selected Maison Élan pieces.
          </SheetDescription>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
            <ShoppingBag className="size-8 text-muted-foreground" strokeWidth={1.25} />

            <p className="font-serif text-2xl font-light text-foreground">
              Your bag is empty
            </p>

            <p className="max-w-xs text-sm text-muted-foreground">
              Discover our Autumn Collection and find your next signature piece.
            </p>

            <Button
              variant="editorial"
              size="editorial"
              asChild
              onClick={() => setIsOpen(false)}
            >
              <Link to="/sales">Explore Collection</Link>
            </Button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-border overflow-y-auto py-4">
              {items.map((item) => {
                const piece = AUTUMN_COLLECTION.find(
                  (entry) => entry.id === item.pieceId
                );

                if (!piece) return null;

                const itemColor = item.color ?? piece.colors[0]?.name ?? "Signature";

                return (
                  <li
                    key={`${item.pieceId}-${item.size}-${itemColor}`}
                    className="flex gap-4 py-4"
                  >
                    <img
                      src={piece.image}
                      alt={piece.name}
                      width={piece.width}
                      height={piece.height}
                      loading="lazy"
                      className="h-24 w-20 shrink-0 bg-surface-band object-cover"
                    />

                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-serif text-lg text-foreground">
                            {piece.name}
                          </p>

                          <p className="text-xs tracking-[0.14em] uppercase text-muted-foreground">
                            {itemColor} · Size {item.size}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            removeItem(item.pieceId, item.size, itemColor)
                          }
                          aria-label={`Remove ${piece.name}`}
                          className="cursor-pointer p-1 text-muted-foreground hover:text-foreground"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="inline-flex items-center border border-border">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.pieceId, item.size, itemColor, -1)
                            }
                            aria-label="Decrease quantity"
                            className="cursor-pointer px-2.5 py-1 hover:bg-accent"
                          >
                            <Minus className="size-3" />
                          </button>

                          <span className="min-w-7 text-center text-xs">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.pieceId, item.size, itemColor, 1)
                            }
                            aria-label="Increase quantity"
                            className="cursor-pointer px-2.5 py-1 hover:bg-accent"
                          >
                            <Plus className="size-3" />
                          </button>
                        </div>

                        <p className="text-sm font-medium text-primary">
                          {formatEur(piece.salePrice * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="space-y-3 border-t border-border pt-4">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Original Value</span>
                <span className="line-through">
                  {formatEur(totals.originalSubtotal)}
                </span>
              </div>

              <div className="flex justify-between text-xs text-primary">
                <span>Autumn Sale Savings</span>
                <span>−{formatEur(totals.savings)}</span>
              </div>

              <div className="flex justify-between border-t border-border pt-3 font-serif text-xl text-foreground">
                <span>Subtotal</span>
                <span>{formatEur(totals.saleSubtotal)}</span>
              </div>

              <p className="text-xs text-muted-foreground">
                Shipping costs will be calculated during checkout.
              </p>

              <Button
                variant="editorial"
                size="editorial"
                className="mt-2 w-full"
                asChild
              >
                <Link
                  to="/checkout"
                  onClick={() => setIsOpen(false)}
                >
                  Proceed to Checkout
                </Link>
              </Button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="w-full py-2 text-xs tracking-[0.16em] uppercase text-muted-foreground hover:text-foreground"
              >
                Continue Shopping
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
