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
  // 24 Dec 2026: no Google impressions in 90 days and almost only shared text.
  "surgical",
  "veterinary",
  "education",
  "nutrition",
] as const;

/** Deck pages with no Google impressions in 90 days (24 Dec 2026). Still on sale, only noindex. */
export const GSC_NOINDEX_DECK_SLUGS: ReadonlySet<string> = new Set([
  "cscs-nsca-anki-deck",
  "bench-energy-coal-trader-anki-deck",
  "ar-real-estate-anki-deck",
  "ny-real-estate-anki-deck",
  "medical-scribe-anki-deck",
  "ak-real-estate-anki-deck",
  "six-sigma-green-belt-anki-deck",
  "al-real-estate-anki-deck",
  "parapro-anki-deck",
  "nha-cpct-anki-deck",
]);

/**
 * Guides that stay in Google and in our own lists. The other guides had no impressions in 90 days
 * (24 Dec 2026): their pages still open by link, but are noindex and unlisted.
 */
export const LISTED_BLOG_SLUGS: ReadonlySet<string> = new Set([
  "mrics-apc-vs-assocrics-pathway-cost",
  "exam-prep-tools-comparison-uniprep2go",
  "cdl-hazmat-endorsement-state-fingerprinting-background-check",
  "well-ap-vs-fitwel-certification-2026",
  "cfa-level-1-vs-frm-part-1-which-to-choose",
  "anki-vs-quizlet-professional-exam-prep",
  "servsafe-manager-florida-requirements-2026",
  "belgium-citizenship-test-flanders-vs-wallonia",
  "luxembourg-vivre-ensemble-test-format-pass",
  "finra-options-questions-read-without-getting-tricked",
  "florida-food-manager-certification-dbpr-rules",
  "finra-sie-exam-prep-why-people-fail",
  "cdl-general-knowledge-test-50-questions-what-to-expect",
  // Published on 23 Nov 2026, about rules that change in January 2027: too new to judge.
  "finra-exam-retake-waiting-period-2027",
  "nbrc-tmc-to-rt-exam-2027",
]);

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