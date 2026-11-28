import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";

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
  const { items, isOpen, setIsOpen, updateQuantity, removeItem, clearBag, totals } = useBag();

  const handleReserve = () => {
    clearBag();
    setIsOpen(false);
    toast.success("Preview bag confirmed—no payment was charged.");
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent className="flex w-full flex-col border-border bg-card sm:max-w-md">
        <SheetHeader className="border-b border-border pb-4 text-left">
          <SheetTitle className="font-serif text-2xl font-light text-foreground">
            Shopping Bag ({totals.count})
          </SheetTitle>
          <SheetDescription className="text-xs text-muted-foreground">
            Saved in this browser. Preview checkout only—no real payment is processed.
          </SheetDescription>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
            <ShoppingBag className="size-8 text-muted-foreground" strokeWidth={1.25} />
            <p className="font-serif text-2xl font-light text-foreground">Your bag is empty</p>
            <p className="max-w-xs text-sm text-muted-foreground">
              Explore the Autumn Private Sales to reserve seasonal pieces.
            </p>
            <Button variant="editorial" size="editorial" asChild onClick={() => setIsOpen(false)}>
              <Link to="/sales">Browse Sales</Link>
            </Button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-border overflow-y-auto py-4">
              {items.map((item) => {
                const piece = AUTUMN_COLLECTION.find((entry) => entry.id === item.pieceId);
                if (!piece) return null;
                const itemColor = item.color ?? piece.colors[0]?.name ?? "Signature";
                return (
                  <li key={`${item.pieceId}-${item.size}-${itemColor}`} className="flex gap-4 py-4">
                    <img
                      src={piece.image}
                      alt={piece.name}
                      width={piece.width}
                      height={piece.height}
                      loading="lazy"
                      className="h-24 w-20 shrink-0 object-cover bg-surface-band"
                    />
                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-serif text-lg text-foreground">{piece.name}</p>
                          <p className="text-xs tracking-[0.14em] uppercase text-muted-foreground">
                            {itemColor} · Size {item.size}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.pieceId, item.size, itemColor)}
                          aria-label={`Remove ${piece.name} size ${item.size}`}
                          className="cursor-pointer p-1 text-muted-foreground transition-colors hover:text-foreground"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="inline-flex items-center border border-border">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.pieceId, item.size, itemColor, -1)}
                            aria-label={`Decrease quantity for ${piece.name}`}
                            className="cursor-pointer px-2.5 py-1 text-foreground hover:bg-accent"
                          >
                            <Minus className="size-3" />
                          </button>
                          <span className="min-w-7 text-center text-xs">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.pieceId, item.size, itemColor, 1)}
                            aria-label={`Increase quantity for ${piece.name}`}
                            className="cursor-pointer px-2.5 py-1 text-foreground hover:bg-accent"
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
                <span className="line-through">{formatEur(totals.originalSubtotal)}</span>
              </div>
              <div className="flex justify-between text-xs text-primary">
                <span>Autumn Sale Savings</span>
                <span>−{formatEur(totals.savings)}</span>
              </div>
              <div className="flex justify-between border-t border-border pt-3 font-serif text-xl text-foreground">
                <span>Subtotal</span>
                <span>{formatEur(totals.saleSubtotal)}</span>
              </div>
              <Button
                variant="editorial"
                size="editorial"
                className="mt-2 w-full"
                onClick={handleReserve}
              >
                Place Preview Order
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}