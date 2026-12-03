import { isCatalogKeyCheckoutUrl, isCatalogKeyEnabled } from "@/lib/catalog-key";
import { getCatalogDeckBySlug, type CatalogAvailableDeck } from "@/lib/decks";
import { BANK_PASS_PRICE_USD } from "@/lib/mock-exams/bank-pass";
import { MOCK_PASS_PRICE_USD } from "@/lib/mock-exams/mock-pass";
import { absoluteUrl } from "@/lib/site";
import { stripeCheckoutStartPath } from "@/lib/stripe/checkout-start-path";

/** Site policy (2026-12-03): buyer-facing checkout is on-site Stripe only. */
export const PUBLIC_DECK_PRICE_USD = 23;

export function publicMockPassCheckoutPath(returnPath = "/mock-exams"): string {
  return stripeCheckoutStartPath({ kind: "mock_pass", returnPath });
}

export function publicBankPassCheckoutPath(returnPath = "/mock-exams"): string {
  return stripeCheckoutStartPath({ kind: "bank_pass", returnPath });
}

export function publicMockPassCheckoutUrl(returnPath = "/mock-exams"): string {
  return absoluteUrl(publicMockPassCheckoutPath(returnPath));
}

export function publicBankPassCheckoutUrl(returnPath = "/mock-exams"): string {
  return absoluteUrl(publicBankPassCheckoutPath(returnPath));
}

/** On-site Stripe checkout for a deck/PDF SKU (not App Store / Lemon). */
export function publicDeckCheckoutPath(deck: Pick<CatalogAvailableDeck, "slug" | "checkoutUrl" | "checkoutProvider">): string {
  if (deck.checkoutProvider === "App Store" || deck.checkoutProvider === "Lemon Squeezy") {
    return deck.checkoutUrl;
  }
  const returnPath = `/decks/${deck.slug}`;
  if (isCatalogKeyEnabled() && isCatalogKeyCheckoutUrl(deck.checkoutUrl)) {
    return stripeCheckoutStartPath({ kind: "catalog_key", deckSlug: deck.slug, returnPath });
  }
  return stripeCheckoutStartPath({ kind: "deck", deckSlug: deck.slug, returnPath });
}

export function publicDeckCheckoutUrl(deck: Pick<CatalogAvailableDeck, "slug" | "checkoutUrl" | "checkoutProvider">): string {
  const path = publicDeckCheckoutPath(deck);
  return path.startsWith("http") ? path : absoluteUrl(path);
}

export function publicDeckCheckoutBySlug(slug: string): string | null {
  const deck = getCatalogDeckBySlug(slug);
  if (!deck || deck.status !== "available" || !deck.checkoutUrl) return null;
  return publicDeckCheckoutUrl(deck);
}

export function publicMockPassScopeLine(): string {
  return "Any UniPrep2Go mock, Exam or Learn mode; one purchase works on any device";
}

export function publicSiteCheckoutFooterLine(): string {
  return `Stripe on uniprep2go.study — Mock Pass $${MOCK_PASS_PRICE_USD}, Bank Pass $${BANK_PASS_PRICE_USD}, decks $${PUBLIC_DECK_PRICE_USD}.`;
}

/** Scrub legacy third-party checkout phrasing in exported copy (not titles). */
export function scrubLegacyBuyCopy(text: string): string {
  return text
    .replace(/\bthrough Gumroad\b/gi, "via Stripe checkout on uniprep2go.study")
    .replace(/\bon Gumroad\b/gi, "on uniprep2go.study")
    .replace(/\bGumroad checkout\b/gi, "Stripe checkout")
    .replace(/https:\/\/pixidstudio\.gumroad\.com\/[^\s)\]"']+/gi, "uniprep2go.study checkout")
    .replace(/\bGumroad license key\b/gi, "order confirmation")
    .replace(/\bactivation key from Stripe checkout\b/gi, "secure card payment")
    .replace(/\bactivation key from checkout\b/gi, "secure card payment")
    .replace(/\bGumroad receipt\b/gi, "order confirmation")
    .replace(/\bGumroad\b/gi, "Stripe checkout on uniprep2go.study")
    .replace(/\bgumroad\.com\b/gi, "uniprep2go.study");
}