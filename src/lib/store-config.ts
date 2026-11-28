import { formatEur, type AutumnPiece, type BagItem } from "./collection";

/**
 * Configurable store WhatsApp phone number (international format, digits only).
 * Override via VITE_WHATSAPP_NUMBER environment variable or edit DEFAULT_WHATSAPP_NUMBER.
 */
export const DEFAULT_WHATSAPP_NUMBER = "33142685500";

export function normalizePhoneNumber(phone: string): string {
  return phone.replace(/\D/g, "");
}

export function getStoreWhatsappNumber(): string {
  const envPhone = import.meta.env["VITE_WHATSAPP_NUMBER"];
  if (typeof envPhone === "string" && normalizePhoneNumber(envPhone).length >= 7) {
    return normalizePhoneNumber(envPhone);
  }
  return normalizePhoneNumber(DEFAULT_WHATSAPP_NUMBER);
}

export function buildWhatsappBagOrderUrl(
  items: readonly BagItem[],
  catalog: readonly AutumnPiece[],
  totals: { originalSubtotal: number; saleSubtotal: number; savings: number },
  phoneNumber = getStoreWhatsappNumber(),
): string {
  const cleanPhone = normalizePhoneNumber(phoneNumber);
  const lines: string[] = [
    "Bonjour Maison Élan,",
    "I would like to place an order from the Autumn Collection 2026:",
    "",
  ];

  for (const item of items) {
    if (item.quantity <= 0) continue;
    const piece = catalog.find((entry) => entry.id === item.pieceId);
    if (!piece) continue;
    const lineTotal = formatEur(piece.salePrice * item.quantity);
    lines.push(
      `• ${piece.name} (Look ${piece.lookNumber}) — Color: ${item.color ?? piece.colors[0]?.name ?? "Signature"}, Size: ${item.size}, Qty: ${item.quantity} — ${lineTotal}`,
    );
  }

  lines.push("");
  lines.push(`Subtotal: ${formatEur(totals.saleSubtotal)}`);
  if (totals.savings > 0) {
    lines.push(`Autumn Sale Savings: −${formatEur(totals.savings)}`);
  }
  lines.push("");
  lines.push("Please confirm availability and delivery details. Merci.");

  const text = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${cleanPhone}?text=${text}`;
}

export function buildWhatsappProductOrderUrl(
  piece: AutumnPiece,
  options: { size: string; color: string; quantity: number },
  phoneNumber = getStoreWhatsappNumber(),
): string {
  const cleanPhone = normalizePhoneNumber(phoneNumber);
  const qty = Math.max(1, Math.min(20, Math.floor(options.quantity)));
  const total = formatEur(piece.salePrice * qty);
  const lines = [
    "Bonjour Maison Élan,",
    "I would like to reserve the following piece from the Autumn Collection 2026:",
    "",
    `• ${piece.name} (Look ${piece.lookNumber})`,
    `• Color: ${options.color}`,
    `• Size: ${options.size}`,
    `• Quantity: ${qty}`,
    `• Total: ${total}`,
    "",
    "Please confirm availability and delivery details. Merci.",
  ];
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function buildWhatsappConciergeUrl(
  message = "Bonjour Maison Élan, I would like assistance with the Autumn Collection 2026.",
  phoneNumber = getStoreWhatsappNumber(),
): string {
  const cleanPhone = normalizePhoneNumber(phoneNumber);
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}