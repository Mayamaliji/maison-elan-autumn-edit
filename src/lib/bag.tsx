import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { AUTUMN_COLLECTION, computeBagTotals, type BagItem, type GarmentSize } from "./collection";

const STORAGE_KEY = "maison-elan-bag-v1";

interface BagContextValue {
  items: BagItem[];
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  addItem: (pieceId: string, size: GarmentSize, color?: string, quantity?: number) => void;
  updateQuantity: (pieceId: string, size: GarmentSize, color: string, delta: number) => void;
  removeItem: (pieceId: string, size: GarmentSize, color: string) => void;
  clearBag: () => void;
  totals: ReturnType<typeof computeBagTotals>;
}

const BagContext = createContext<BagContextValue | null>(null);

function parseStoredBag(raw: string | null): BagItem[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const byId = new Map(AUTUMN_COLLECTION.map((p) => [p.id, p]));
    const restored: BagItem[] = [];

    for (const entry of parsed) {
      if (!entry || typeof entry !== "object") continue;
      const rec = entry as Record<string, unknown>;
      const pieceId = rec["pieceId"];
      const size = rec["size"];
      const quantity = rec["quantity"];
      if (typeof pieceId !== "string") continue;
      const piece = byId.get(pieceId);
      if (!piece) continue;
      if (typeof size !== "string" || !piece.sizes.includes(size as GarmentSize)) continue;
      if (typeof quantity !== "number" || !Number.isInteger(quantity) || quantity <= 0) continue;

      const rawColor = rec["color"];
      const validColor =
        typeof rawColor === "string" && piece.colors.some((c) => c.name === rawColor)
          ? rawColor
          : (piece.colors[0]?.name ?? "Signature");

      restored.push({
        pieceId,
        size: size as GarmentSize,
        color: validColor,
        quantity: Math.min(20, quantity),
      });
    }

    return restored;
  } catch {
    return [];
  }
}

export function BagProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<BagItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setItems(parseStoredBag(window.localStorage.getItem(STORAGE_KEY)));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const value = useMemo<BagContextValue>(() => {
    const addItem = (pieceId: string, size: GarmentSize, color?: string, quantity = 1) => {
      const piece = AUTUMN_COLLECTION.find((entry) => entry.id === pieceId);
      const resolvedColor = color ?? piece?.colors[0]?.name ?? "Signature";
      const safeQty = Math.max(1, Math.min(20, Math.floor(quantity)));
      setItems((prev) => {
        const existing = prev.find(
          (i) => i.pieceId === pieceId && i.size === size && i.color === resolvedColor,
        );
        if (existing) {
          return prev.map((i) =>
            i.pieceId === pieceId && i.size === size && i.color === resolvedColor
              ? { ...i, quantity: Math.min(20, i.quantity + safeQty) }
              : i,
          );
        }
        return [...prev, { pieceId, size, color: resolvedColor, quantity: safeQty }];
      });
    };

    const updateQuantity = (pieceId: string, size: GarmentSize, color: string, delta: number) => {
      setItems((prev) =>
        prev
          .map((i) =>
            i.pieceId === pieceId && i.size === size && i.color === color
              ? { ...i, quantity: Math.min(20, i.quantity + delta) }
              : i,
          )
          .filter((i) => i.quantity > 0),
      );
    };

    const removeItem = (pieceId: string, size: GarmentSize, color: string) => {
      setItems((prev) =>
        prev.filter((i) => !(i.pieceId === pieceId && i.size === size && i.color === color)),
      );
    };

    const clearBag = () => setItems([]);

    return {
      items,
      isOpen,
      setIsOpen,
      addItem,
      updateQuantity,
      removeItem,
      clearBag,
      totals: computeBagTotals(items),
    };
  }, [items, isOpen]);

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export function useBag() {
  const ctx = useContext(BagContext);
  if (!ctx) throw new Error("useBag must be used inside BagProvider");
  return ctx;
}