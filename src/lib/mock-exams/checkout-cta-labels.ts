import { BANK_PASS_PRICE_USD } from "./bank-pass-buyer";
import { MOCK_PASS_PRICE_USD } from "./mock-pass-buyer";

export const mockPassCheckoutButtonLabel = `Get Mock Pass — $${MOCK_PASS_PRICE_USD} · lifetime`;
export const bankPassCheckoutButtonLabel = `Get Bank Pass — $${BANK_PASS_PRICE_USD} · lifetime`;

/** Primary deck buy button on money pages (Stripe catalog). */
export function deckCheckoutButtonLabel(priceLabel: string): string {
  const trimmed = priceLabel.trim();
  if (!trimmed) return "Get Deck";
  return `Get Deck — ${trimmed} · lifetime`;
}

/** Site chrome / header CTA when price is a compact USD string like $23. */
export function headerDeckCtaLabel(compactPrice: string): string {
  return `Get Deck — ${compactPrice} · lifetime`;
}

export const oneTimeLifetimeAccessNote = "One-time payment, lifetime access.";