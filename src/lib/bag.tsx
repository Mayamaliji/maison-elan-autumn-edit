import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { AUTUMN_COLLECTION, computeBagTotals, type BagItem, type GarmentSize } from "./collection";

const STORAGE_KEY = "maison-elan-bag-v1";

interface BagContextValue {
  items: BagItem[];
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  addItem: (pieceId: string, size: GarmentSize) => void;
  updateQuantity: (pieceId: string, size: GarmentSize, delta: number) => void;
  removeItem: (pieceId: string, size: GarmentSize) => void;
  clearBag: () => void;
  totals: ReturnType<typeof computeBagTotals>;
}

const BagContext = createContext<BagContextValue | null>(null);

function parseStoredBag(raw: string | null): BagItem[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validSizes = new Set<string>(["XS", "S", "M", "L"]);
    const validIds = new Set(AUTUMN_COLLECTION.map((p) => p.id));
    return parsed.filter((entry): entry is BagItem => {
      if (!entry || typeof entry !== "object") return false;
      const rec = entry as Record<string, unknown>;
      return (
        typeof rec["pieceId"] === "string" &&
        validIds.has(rec["pieceId"]) &&
        typeof rec["size"] === "string" &&
        validSizes.has(rec["size"]) &&
        typeof rec["quantity"] === "number" &&
        Number.isInteger(rec["quantity"]) &&
        rec["quantity"] > 0 &&
        rec["quantity"] <= 20
      );
    });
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
    const addItem = (pieceId: string, size: GarmentSize) => {
      setItems((prev) => {
        const existing = prev.find((i) => i.pieceId === pieceId && i.size === size);
        if (existing) {
          return prev.map((i) =>
            i.pieceId === pieceId && i.size === size
              ? { ...i, quantity: Math.min(20, i.quantity + 1) }
              : i,
          );
        }
        return [...prev, { pieceId, size, quantity: 1 }];
      });
    };

    const updateQuantity = (pieceId: string, size: GarmentSize, delta: number) => {
      setItems((prev) =>
        prev
          .map((i) =>
            i.pieceId === pieceId && i.size === size
              ? { ...i, quantity: Math.min(20, i.quantity + delta) }
              : i,
          )
          .filter((i) => i.quantity > 0),
      );
    };

    const removeItem = (pieceId: string, size: GarmentSize) => {
      setItems((prev) => prev.filter((i) => !(i.pieceId === pieceId && i.size === size)));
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