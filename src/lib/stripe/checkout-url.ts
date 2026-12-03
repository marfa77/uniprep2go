import { isCatalogKeyCheckoutUrl, isCatalogKeyEnabled } from "@/lib/catalog-key";
import { getCatalogDeckBySlug } from "@/lib/decks";
import { isStripePayments } from "@/lib/payments-provider";
import { BANK_PASS_CHECKOUT_URL } from "@/lib/mock-exams/bank-pass";
import { MOCK_PASS_CHECKOUT_URL } from "@/lib/mock-exams/mock-pass";
import type { StripeCheckoutKind } from "./config";

export function stripeCheckoutStartPath(input: {
  kind: StripeCheckoutKind;
  deckSlug?: string;
  returnPath?: string;
}): string {
  const params = new URLSearchParams({ kind: input.kind });
  if (input.deckSlug) params.set("deckSlug", input.deckSlug);
  if (input.returnPath) params.set("returnPath", input.returnPath);
  return `/api/stripe/checkout?${params.toString()}`;
}

/** Checkout href for UI: Stripe starts on-site; Gumroad stays external. */
export function resolveMockPassCheckoutUrl(returnPath?: string): string {
  if (!isStripePayments()) return MOCK_PASS_CHECKOUT_URL;
  return stripeCheckoutStartPath({ kind: "mock_pass", returnPath: returnPath ?? "/mock-exams" });
}

export function resolveBankPassCheckoutUrl(returnPath?: string): string {
  if (!isStripePayments()) return BANK_PASS_CHECKOUT_URL;
  return stripeCheckoutStartPath({ kind: "bank_pass", returnPath: returnPath ?? "/mock-exams" });
}

export function resolveDeckCheckoutUrl(deckSlug: string, gumroadUrl: string, returnPath?: string): string {
  if (!isStripePayments()) return gumroadUrl;
  const deck = getCatalogDeckBySlug(deckSlug);
  const path = returnPath ?? `/decks/${deckSlug}`;
  if (isCatalogKeyEnabled() && deck && isCatalogKeyCheckoutUrl(gumroadUrl)) {
    return stripeCheckoutStartPath({ kind: "catalog_key", deckSlug, returnPath: path });
  }
  return stripeCheckoutStartPath({ kind: "deck", deckSlug, returnPath: path });
}

export function isInternalStripeCheckoutHref(href: string): boolean {
  return href.startsWith("/api/stripe/checkout");
}