import { BANK_PASS_PRICE_USD } from "./bank-pass-buyer";
import { MOCK_PASS_PRICE_USD } from "./mock-pass-buyer";

export const mockPassCheckoutButtonLabel = `Get Mock Pass — $${MOCK_PASS_PRICE_USD} · lifetime`;
export const bankPassCheckoutButtonLabel = `Get Bank Pass — $${BANK_PASS_PRICE_USD} · lifetime`;

/** Primary deck buy button on money pages (Stripe catalog). */
export function deckCheckoutButtonLabel(priceLabel: string): string {
  const trimmed = priceLabel.trim();
  return trimmed ? `Get the deck — ${trimmed}` : "Get the deck";
}

export const oneTimeLifetimeAccessNote = "One-time payment, lifetime access.";