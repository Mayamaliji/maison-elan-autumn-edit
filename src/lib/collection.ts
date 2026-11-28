import lookCoat from "@/assets/look-coat.jpg";
import lookDress from "@/assets/look-dress.jpg";
import lookBlazer from "@/assets/look-blazer.jpg";
import lookKnit from "@/assets/look-knit.jpg";

export type GarmentCategory = "Outerwear" | "Evening" | "Tailoring" | "Knitwear";
export type GarmentSize = "XS" | "S" | "M" | "L";

export interface GarmentColor {
  name: string;
  swatchVar: string;
}

export interface AutumnPiece {
  id: string;
  lookNumber: string;
  name: string;
  category: GarmentCategory;
  originalPrice: number;
  salePrice: number;
  fabric: string;
  silhouette: string;
  note: string;
  sizes: readonly GarmentSize[];
  colors: readonly GarmentColor[];
  image: string;
  width: number;
  height: number;
}

export interface BagItem {
  pieceId: string;
  size: GarmentSize;
  color?: string;
  quantity: number;
}

export const GARMENT_CATEGORIES: readonly ("All" | GarmentCategory)[] = [
  "All",
  "Outerwear",
  "Evening",
  "Tailoring",
  "Knitwear",
];

export const AUTUMN_COLLECTION: readonly AutumnPiece[] = [
  {
    id: "manteau-vendome",
    lookNumber: "01",
    name: "Manteau Vendôme",
    category: "Outerwear",
    originalPrice: 1280,
    salePrice: 896,
    fabric: "Double-faced Mongolian cashmere & virgin wool",
    silhouette: "Long double-breasted architectural overcoat with peaked lapel",
    note: "Hand-finished blind seams cut to skim the ankle in crisp autumn wind.",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Camel", swatchVar: "--swatch-camel" },
      { name: "Noir", swatchVar: "--swatch-noir" },
    ],
    image: lookCoat,
    width: 896,
    height: 1152,
  },
  {
    id: "robe-bordeaux",
    lookNumber: "02",
    name: "Robe Soirée Bordeaux",
    category: "Evening",
    originalPrice: 940,
    salePrice: 611,
    fabric: "Sunburst-pleated Lyon silk mousseline",
    silhouette: "Draped cowl bodice with sculpted waist and fluid midi skirt",
    note: "Dyed in small vats to capture the depth of late-harvest wine under evening light.",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Bordeaux", swatchVar: "--swatch-bordeaux" },
      { name: "Noir", swatchVar: "--swatch-noir" },
    ],
    image: lookDress,
    width: 896,
    height: 1152,
  },
  {
    id: "tailleur-haussmann",
    lookNumber: "03",
    name: "Tailleur Haussmann",
    category: "Tailoring",
    originalPrice: 1120,
    salePrice: 784,
    fabric: "Biella charcoal herringbone virgin wool",
    silhouette: "Belted single-breasted jacket paired with pleated wide-leg trouser",
    note: "Structured shoulder line softened by a fluid floor-grazing trouser drape.",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Charcoal", swatchVar: "--swatch-charcoal" },
      { name: "Espresso", swatchVar: "--swatch-espresso" },
    ],
    image: lookBlazer,
    width: 896,
    height: 1152,
  },
  {
    id: "maille-palais",
    lookNumber: "04",
    name: "Ensemble Maille Palais",
    category: "Knitwear",
    originalPrice: 780,
    salePrice: 546,
    fabric: "Oatmeal cashmere-merino rib & supple lambskin leather",
    silhouette: "Chunky funnel-neck sweater balanced by a knife-pleated espresso skirt",
    note: "Contrasts cloud-soft knitwear against architectural pleated leather.",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Écru", swatchVar: "--swatch-ecru" },
      { name: "Taupe", swatchVar: "--swatch-taupe" },
    ],
    image: lookKnit,
    width: 896,
    height: 1152,
  },
];

export function calculateDiscountPercent(originalPrice: number, salePrice: number): number {
  if (originalPrice <= 0 || salePrice >= originalPrice) return 0;
  return Math.round(((originalPrice - salePrice) / originalPrice) * 100);
}

export function formatEur(amount: number): string {
  return new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function computeBagTotals(items: readonly BagItem[], catalog = AUTUMN_COLLECTION) {
  let count = 0;
  let originalSubtotal = 0;
  let saleSubtotal = 0;

  for (const item of items) {
    if (item.quantity <= 0) continue;
    const piece = catalog.find((entry) => entry.id === item.pieceId);
    if (!piece) continue;
    count += item.quantity;
    originalSubtotal += piece.originalPrice * item.quantity;
    saleSubtotal += piece.salePrice * item.quantity;
  }

  return {
    count,
    originalSubtotal,
    saleSubtotal,
    savings: Math.max(0, originalSubtotal - saleSubtotal),
  };
}