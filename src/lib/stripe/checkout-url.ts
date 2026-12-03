import { getCatalogDeckBySlug } from "@/lib/decks";
import {
  publicBankPassCheckoutPath,
  publicDeckCheckoutPath,
  publicMockPassCheckoutPath,
} from "@/lib/public-buy-surfaces";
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

/** Checkout href for UI — always on-site Stripe (legacy Gumroad URLs are not exposed). */
export function resolveMockPassCheckoutUrl(returnPath?: string): string {
  return publicMockPassCheckoutPath(returnPath ?? "/mock-exams");
}

export function resolveBankPassCheckoutUrl(returnPath?: string): string {
  return publicBankPassCheckoutPath(returnPath ?? "/mock-exams");
}

export function resolveDeckCheckoutUrl(deckSlug: string, _legacyUrl: string, returnPath?: string): string {
  const deck = getCatalogDeckBySlug(deckSlug);
  if (!deck) {
    return stripeCheckoutStartPath({ kind: "deck", deckSlug, returnPath: returnPath ?? `/decks/${deckSlug}` });
  }
  if (deck.checkoutProvider === "App Store" || deck.checkoutProvider === "Lemon Squeezy") {
    return deck.checkoutUrl;
  }
  return publicDeckCheckoutPath({
    slug: deckSlug,
    checkoutUrl: deck.checkoutUrl,
    checkoutProvider: deck.checkoutProvider,
  });
}

export function isInternalStripeCheckoutHref(href: string): boolean {
  return href.startsWith("/api/stripe/checkout");
}