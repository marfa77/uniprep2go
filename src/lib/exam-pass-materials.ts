import { resolveInternalHref } from "./internal-redirects";
import { isLegacyStorefrontDeckSlug } from "./storefront-catalog";

/** Old PDF and pack URLs sell the same exam as their storefront redirect. */
export function storefrontDeckSlug(slug: string): string {
  if (!isLegacyStorefrontDeckSlug(slug)) return slug;
  return resolveInternalHref(`/decks/${slug}`).slice("/decks/".length);
}

const pdfByDeck = new Map(
  [
    "cfa-level-1-formula-reference-2026",
    "cfa-level-2-formula-reference-2026",
    "ptcb-study-guide-2026",
  ].map((pdf) => [storefrontDeckSlug(pdf), pdf] as const),
);

/** Never infer cross-exam access from a shared title or a slug prefix. */
export function examPassPdfSlug(deckSlug: string): string | null {
  return pdfByDeck.get(deckSlug) ?? null;
}
