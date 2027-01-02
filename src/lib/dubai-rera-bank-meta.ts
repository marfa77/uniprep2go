/**
 * Client-safe Dubai RERA metadata — no question-bank JSON imports.
 * Keep `DUBAI_RERA_CURATED_BANK_ITEM_COUNT` in sync with
 * `src/data/mock-exams/dubai-rera-broker-readiness-check.json` (see dubai-rera-bank-meta.test.ts).
 */

export const DUBAI_RERA_BROKER_MOCK_SLUG = "dubai-rera-broker-readiness-check";
export const DUBAI_RERA_BROKER_DECK_SLUG = "dubai-rera-broker-anki-deck";

/** Live ops bank is not ready yet — serve bundled git JSON in production for this SKU only. */
export const DUBAI_RERA_PRODUCTION_GIT_BANK_FALLBACK = true;

export const DUBAI_RERA_CURATED_BANK_ITEM_COUNT = 265;

export function dubaiReraCuratedBankItemLabel(): string {
  return String(DUBAI_RERA_CURATED_BANK_ITEM_COUNT);
}