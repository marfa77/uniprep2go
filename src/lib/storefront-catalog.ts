import {
  isGscHiddenWeakDeckSlug,
} from "./gsc-hidden-skus";

/**
 * SKUs that remain purchasable by direct URL / fulfilment but are hidden from
 * catalog cards, home, hubs, sitemap, and internal merchandising (Exam Pass only).
 */
export const LEGACY_STOREFRONT_DECK_SLUGS = [
  "cfa-level-1-pass-pack",
  "ptcb-2026-pass-pack",
  "cfa-level-1-formula-reference-2026",
  "cfa-level-2-formula-reference-2026",
  "ptcb-study-guide-2026",
] as const;

export type LegacyStorefrontDeckSlug = (typeof LEGACY_STOREFRONT_DECK_SLUGS)[number];

const legacySet = new Set<string>(LEGACY_STOREFRONT_DECK_SLUGS);

export function isLegacyStorefrontDeckSlug(slug: string): slug is LegacyStorefrontDeckSlug {
  return legacySet.has(slug);
}

/** Listed on /decks, home catalog strips, and hub counts. */
export function isStorefrontListedDeck(slug: string): boolean {
  return !isLegacyStorefrontDeckSlug(slug) && !isGscHiddenWeakDeckSlug(slug);
}

/** Catalog-wide key checkout is off the storefront; direct checkout links still work. */
export function isCatalogKeyStorefrontEnabled(): boolean {
  return false;
}

/** Near buy CTA and What's inside list. */
export const EXAM_PASS_REFUND_SHORT = "14-day refund if unused";

export const EXAM_PASS_REFUND_LINE = `${EXAM_PASS_REFUND_SHORT} (Anki deck not downloaded and no full mock started — email support@uniprep2go.study with your checkout receipt email).`;