/**
 * Weak / unindexed programmatic SKUs hidden after the 2026-12-19 GSC indexing audit.
 * Routes may stay live for fulfilment; they are removed from hubs, sitemap, and Google index.
 */
import civicCatalog from "@/data/gumroad/civic-anki-decks.json";

/** State real-estate Anki clones (0-impression / not indexed). CA/NY/FL mocks stay indexed; TX deck stays listed. */
export const GSC_HIDDEN_STATE_RE_DECK_SLUGS = [
  "fl-real-estate-anki-deck",
  "tx-real-estate-anki-deck",
  "ga-real-estate-anki-deck",
  "il-real-estate-anki-deck",
  "oh-real-estate-anki-deck",
  "pa-real-estate-anki-deck",
  "nc-real-estate-anki-deck",
  "va-real-estate-anki-deck",
  "wa-real-estate-anki-deck",
  "co-real-estate-anki-deck",
  "nj-real-estate-anki-deck",
  "ma-real-estate-anki-deck",
  "mi-real-estate-anki-deck",
] as const;

/** Live FR/BE companion decks — indexed; linked from money mocks. */
const GSC_INDEXABLE_PREP2GO_CIVIC_DECK_SLUGS = new Set([
  "naturalisation-francaise-anki-deck",
  "belgium-flanders-mo-anki-deck",
]);

/** Citizenship / civics decks that duplicate Prep2Go.study — hide deck URLs on UniPrep. */
export const GSC_HIDDEN_PREP2GO_CIVIC_DECK_SLUGS = [
  ...Object.keys(civicCatalog.products).filter(
    (slug) => !GSC_INDEXABLE_PREP2GO_CIVIC_DECK_SLUGS.has(slug),
  ),
  "dele-a2-ccse-spanish-citizenship-bundle",
] as const;

export const GSC_HIDDEN_NICHE_DECK_SLUGS = [
  "ccht-dialysis-anki-deck",
  "cat4-level-d-anki-deck-printable-pdf",
  "real-estate-appraiser-anki-deck",
  "veterinary-assistant-anki-deck",
] as const;

export const GSC_HIDDEN_WEAK_MOCK_SLUGS = [
  "funeral-service-arts-readiness-check",
  "ccht-dialysis-readiness-check",
  "danb-ice-readiness-check",
  "cdl-school-bus-readiness-check",
] as const;

/** Vertical hubs with crawled-not-indexed / 0-impression clusters (Dec 2026 audit). */
export const GSC_HIDDEN_WEAK_VERTICAL_HUB_IDS = [
  "transport",
  "ems",
  "health-admin",
  "beauty",
  "fitness",
  "imaging",
] as const;

const hiddenDeckSet = new Set<string>([
  ...GSC_HIDDEN_STATE_RE_DECK_SLUGS,
  ...GSC_HIDDEN_PREP2GO_CIVIC_DECK_SLUGS,
  ...GSC_HIDDEN_NICHE_DECK_SLUGS,
]);

const hiddenMockSet = new Set<string>(GSC_HIDDEN_WEAK_MOCK_SLUGS);
const hiddenVerticalSet = new Set<string>(GSC_HIDDEN_WEAK_VERTICAL_HUB_IDS);

export function isGscHiddenWeakDeckSlug(slug: string): boolean {
  return hiddenDeckSet.has(slug);
}

export function isGscHiddenWeakMockSlug(slug: string): boolean {
  return hiddenMockSet.has(slug);
}

export function isGscHiddenWeakVerticalHub(verticalId: string): boolean {
  return hiddenVerticalSet.has(verticalId);
}

export function listGscHiddenWeakDeckSlugs(): string[] {
  return [...hiddenDeckSet].sort();
}

export function listGscHiddenWeakMockSlugs(): string[] {
  return [...hiddenMockSet].sort();
}