import { getCatalogDeckBySlug } from "@/lib/decks";
import {
  publicBankPassCheckoutPath,
  publicDeckCheckoutPath,
  publicMockPassCheckoutPath,
} from "@/lib/public-buy-surfaces";

export {
  decodeStripeCheckoutHrefEntities,
  isInternalStripeCheckoutHref,
  normalizeInternalStripeCheckoutHref,
} from "./checkout-href-client";

export { stripeCheckoutStartPath } from "./checkout-start-path";
import { stripeCheckoutStartPath } from "./checkout-start-path";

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
