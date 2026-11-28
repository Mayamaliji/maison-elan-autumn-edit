
import lookCoat from "@/assets/look-coat.jpg";
import lookDress from "@/assets/look-dress.jpg";
import lookBlazer from "@/assets/look-blazer.jpg";
import lookKnit from "@/assets/look-knit.jpg";

export type GarmentCategory =
  | "Outerwear"
  | "Evening"
  | "Tailoring"
  | "Knitwear"
  | "Bags"
  | "Accessories"
  | "Shoes";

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
  "Bags",
  "Accessories",
  "Shoes",
];

const sizes: readonly GarmentSize[] = ["XS", "S", "M", "L"];

const camel = [{ name: "Camel", swatchVar: "--swatch-camel" }, { name: "Noir", swatchVar: "--swatch-noir" }];
const bordeaux = [{ name: "Bordeaux", swatchVar: "--swatch-bordeaux" }, { name: "Noir", swatchVar: "--swatch-noir" }];
const neutral = [{ name: "Écru", swatchVar: "--swatch-ecru" }, { name: "Taupe", swatchVar: "--swatch-taupe" }];
const charcoal = [{ name: "Charcoal", swatchVar: "--swatch-charcoal" }, { name: "Espresso", swatchVar: "--swatch-espresso" }];

function product(
  id: string,
  name: string,
  category: GarmentCategory,
  originalPrice: number,
  salePrice: number,
  fabric: string,
  silhouette: string,
  note: string,
  image: string,
  colors: readonly GarmentColor[],
): AutumnPiece {
  return {
    id,
    lookNumber: String(AUTUMN_COLLECTION.length + 1).padStart(2, "0"),
    name,
    category,
    originalPrice,
    salePrice,
    fabric,
    silhouette,
    note,
    sizes,
    colors,
    image,
    width: 896,
    height: 1152,
  };
}

export const AUTUMN_COLLECTION: readonly AutumnPiece[] = [
  {
    id: "manteau-vendome",
    lookNumber: "01",
    name: "Manteau Vendôme",
    category: "Outerwear",
    originalPrice: 1280,
    salePrice: 896,
    fabric: "Double-faced Mongolian cashmere & virgin wool",
    silhouette: "Long double-breasted architectural overcoat",
    note: "Hand-finished blind seams cut to skim the ankle.",
    sizes,
    colors: camel,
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
    silhouette: "Draped cowl bodice with fluid midi skirt",
    note: "A beautiful evening silhouette inspired by late-harvest wine.",
    sizes,
    colors: bordeaux,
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
    silhouette: "Belted jacket with wide-leg trousers",
    note: "Structured tailoring with a fluid trouser drape.",
    sizes,
    colors: charcoal,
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
    fabric: "Cashmere-merino rib and lambskin",
    silhouette: "Funnel-neck sweater with pleated skirt",
    note: "Cloud-soft knitwear meets architectural leather.",
    sizes,
    colors: neutral,
    image: lookKnit,
    width: 896,
    height: 1152,
  },

  product("manteau-rivoli", "Manteau Rivoli", "Outerwear", 990, 693, "Soft virgin wool", "Relaxed long coat", "An effortless Parisian winter layer.", lookCoat, camel),
  product("trench-louvre", "Trench Louvre", "Outerwear", 850, 595, "Cotton gabardine", "Double-breasted trench", "A timeless silhouette for changing seasons.", lookCoat, neutral),
  product("cape-montmartre", "Cape Montmartre", "Outerwear", 760, 532, "Wool cashmere blend", "Sculptural cape", "A dramatic layer with a refined finish.", lookCoat, charcoal),
  product("manteau-opera", "Manteau Opéra", "Outerwear", 1150, 805, "Italian brushed wool", "Belted wrap coat", "Elegant proportions and soft structure.", lookCoat, bordeaux),
  product("robe-lumiere", "Robe Lumière", "Evening", 720, 504, "Silk satin", "Fluid evening dress", "Soft movement for special evenings.", lookDress, neutral),
  product("robe-etoile", "Robe Étoile", "Evening", 890, 623, "Silk chiffon", "Pleated midi dress", "A graceful silhouette with delicate movement.", lookDress, bordeaux),
  product("robe-minuit", "Robe Minuit", "Evening", 1050, 735, "Silk velvet", "Sculpted evening gown", "A statement piece in deep evening tones.", lookDress, charcoal),
  product("robe-jardin", "Robe Jardin", "Evening", 680, 476, "Silk crepe", "Draped midi dress", "Understated elegance for every occasion.", lookDress, camel),
  product("blazer-saint-germain", "Blazer Saint-Germain", "Tailoring", 690, 483, "Italian wool", "Single-breasted blazer", "Clean lines and precise tailoring.", lookBlazer, charcoal),
  product("pantalon-monceau", "Pantalon Monceau", "Tailoring", 390, 273, "Wool twill", "High-waisted wide-leg trousers", "A versatile foundation for modern dressing.", lookBlazer, neutral),
  product("ensemble-marais", "Ensemble Marais", "Tailoring", 980, 686, "Textured wool", "Modern two-piece suit", "A considered take on everyday tailoring.", lookBlazer, camel),
  product("veste-etoile", "Veste Étoile", "Tailoring", 620, 434, "Herringbone wool", "Cropped tailored jacket", "A refined jacket with architectural shape.", lookBlazer, bordeaux),
  product("pull-camille", "Pull Camille", "Knitwear", 420, 294, "Cashmere merino", "Relaxed ribbed sweater", "Soft texture for cooler mornings.", lookKnit, neutral),
  product("cardigan-amelie", "Cardigan Amélie", "Knitwear", 480, 336, "Pure cashmere", "Button-front cardigan", "An elegant wardrobe essential.", lookKnit, camel),
  product("maille-louise", "Maille Louise", "Knitwear", 360, 252, "Merino wool", "Fine-knit fitted top", "Lightweight knitwear with a graceful fit.", lookKnit, bordeaux),
  product("pull-vendome", "Pull Vendôme", "Knitwear", 510, 357, "Brushed alpaca", "Oversized knit sweater", "A cozy statement in soft proportions.", lookKnit, charcoal),
  product("sac-rive-gauche", "Sac Rive Gauche", "Bags", 590, 413, "Grained calf leather", "Structured shoulder bag", "A refined companion from day to evening.", lookBlazer, charcoal),
  product("sac-petit-palais", "Sac Petit Palais", "Bags", 460, 322, "Smooth leather", "Mini top-handle bag", "Compact form with timeless appeal.", lookDress, bordeaux),
  product("sac-montmartre", "Sac Montmartre", "Bags", 720, 504, "Suede leather", "Soft leather tote", "An everyday silhouette with quiet elegance.", lookCoat, camel),
  product("ceinture-paris", "Ceinture Paris", "Accessories", 180, 126, "Italian leather", "Slim leather belt", "A subtle finishing touch.", lookBlazer, camel),
  product("echarpe-hiver", "Écharpe Hiver", "Accessories", 240, 168, "Cashmere wool", "Fringed winter scarf", "An exceptionally soft seasonal layer.", lookKnit, neutral),
  product("foulard-soie", "Foulard Soie", "Accessories", 160, 112, "Printed silk", "Square silk scarf", "A delicate accent in rich seasonal tones.", lookDress, bordeaux),
  product("bottines-rue", "Bottines Rue", "Shoes", 640, 448, "Suede leather", "Ankle boots", "A versatile silhouette for autumn days.", lookCoat, charcoal),
  product("escarpins-louvre", "Escarpins Louvre", "Shoes", 520, 364, "Smooth calf leather", "Classic pointed heels", "Elegant lines for evening dressing.", lookDress, bordeaux),
  product("mocassins-saint", "Mocassins Saint-Honoré", "Shoes", 470, 329, "Polished leather", "Leather loafers", "A refined everyday essential.", lookBlazer, camel),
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
