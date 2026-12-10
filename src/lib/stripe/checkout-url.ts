import { getCatalogDeckBySlug } from "@/lib/decks";
import {
  publicBankPassCheckoutPath,
  publicDeckCheckoutPath,
  publicMockPassCheckoutPath,
} from "@/lib/public-buy-surfaces";
import { parseStripeCheckoutStartPath } from "./parse-checkout-start";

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

export function isInternalStripeCheckoutHref(href: string): boolean {
  return parseStripeCheckoutStartPath(decodeStripeCheckoutHrefEntities(href.trim())) !== null;
}

/** Decode HTML entities that leak into checkout hrefs from escaped markup (breaks query parsing). */
export function decodeStripeCheckoutHrefEntities(href: string): string {
  return href
    .replace(/&amp;/gi, "&")
    .replace(/&#0*38;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#0*39;/gi, "'");
}

/** Relative checkout path for client POST (catalog may expose absolute URLs). */
export function normalizeInternalStripeCheckoutHref(href: string): string | null {
  const trimmed = decodeStripeCheckoutHrefEntities(href.trim());
  const pathAndQuery = (() => {
    if (trimmed.startsWith("/api/stripe/checkout")) return trimmed;
    try {
      const url = new URL(trimmed);
      if (!url.pathname.startsWith("/api/stripe/checkout")) return null;
      return `${url.pathname}${url.search}`;
    } catch {
      return null;
    }
  })();
  if (!pathAndQuery || !parseStripeCheckoutStartPath(pathAndQuery)) {
    return null;
  }
  return pathAndQuery;
}