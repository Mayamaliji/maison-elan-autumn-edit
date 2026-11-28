import { describe, expect, it } from "vitest";

import {
  AUTUMN_COLLECTION,
  calculateDiscountPercent,
  computeBagTotals,
} from "@/lib/collection";

describe("Maison Élan Autumn Collection sales rules", () => {
  it("calculates percentage discount accurately for sale pieces", () => {
    expect(calculateDiscountPercent(1280, 896)).toBe(30);
    expect(calculateDiscountPercent(940, 611)).toBe(35);
    expect(calculateDiscountPercent(100, 120)).toBe(0);
  });

  it("computes bag totals and savings across multiple pieces and quantities", () => {
    const totals = computeBagTotals([
      { pieceId: "manteau-vendome", size: "S", quantity: 1 },
      { pieceId: "robe-bordeaux", size: "M", quantity: 2 },
    ]);

    expect(totals.count).toBe(3);
    expect(totals.originalSubtotal).toBe(1280 + 940 * 2);
    expect(totals.saleSubtotal).toBe(896 + 611 * 2);
    expect(totals.savings).toBe(384 + 329 * 2);
  });

  it("ignores invalid quantities and unknown pieces in bag calculations", () => {
    const totals = computeBagTotals([
      { pieceId: "unknown-piece", size: "S", quantity: 2 },
      { pieceId: "manteau-vendome", size: "M", quantity: 0 },
    ]);

    expect(totals).toEqual({ count: 0, originalSubtotal: 0, saleSubtotal: 0, savings: 0 });
    expect(AUTUMN_COLLECTION).toHaveLength(4);
  });
});