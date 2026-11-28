import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { AUTUMN_COLLECTION } from "./collection";

const WISHLIST_STORAGE_KEY = "maison-elan-wishlist-v1";

interface WishlistContextValue {
  pieceIds: string[];
  count: number;
  isWishlisted: (pieceId: string) => boolean;
  toggleWishlist: (pieceId: string) => boolean;
  removeFromWishlist: (pieceId: string) => void;
  clearWishlist: () => void;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

function parseStoredWishlist(raw: string | null): string[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validIds = new Set(AUTUMN_COLLECTION.map((piece) => piece.id));
    const unique = new Set<string>();
    for (const entry of parsed) {
      if (typeof entry === "string" && validIds.has(entry)) {
        unique.add(entry);
      }
    }
    return Array.from(unique);
  } catch {
    return [];
  }
}

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [pieceIds, setPieceIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setPieceIds(parseStoredWishlist(window.localStorage.getItem(WISHLIST_STORAGE_KEY)));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(pieceIds));
  }, [pieceIds, hydrated]);

  const value = useMemo<WishlistContextValue>(() => {
    const idSet = new Set(pieceIds);

    const isWishlisted = (pieceId: string) => idSet.has(pieceId);

    const toggleWishlist = (pieceId: string) => {
      const currentlySaved = idSet.has(pieceId);
      setPieceIds((prev) =>
        prev.includes(pieceId) ? prev.filter((id) => id !== pieceId) : [...prev, pieceId],
      );
      return !currentlySaved;
    };

    const removeFromWishlist = (pieceId: string) => {
      setPieceIds((prev) => prev.filter((id) => id !== pieceId));
    };

    const clearWishlist = () => setPieceIds([]);

    return {
      pieceIds,
      count: pieceIds.length,
      isWishlisted,
      toggleWishlist,
      removeFromWishlist,
      clearWishlist,
    };
  }, [pieceIds]);

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used inside WishlistProvider");
  return ctx;
}