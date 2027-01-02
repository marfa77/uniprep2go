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

/** Fixed guest-preview order (`preview-001` … `preview-025`). Keep in sync with `tmp/dubai-rera/apply-guest-tier.mjs`. */
export const DUBAI_GUEST_PREVIEW_BANK_ORDER = [
  "dubai-rera-broker-readiness-check-dld-licensing-001",
  "dubai-rera-broker-readiness-check-property-law-002",
  "dubai-rera-broker-readiness-check-property-law-028",
  "dubai-rera-broker-readiness-check-rental-ethics-039",
  "dubai-rera-broker-readiness-check-contracts-offplan-013",
  "dubai-rera-broker-readiness-check-guest-tier-009",
  "dubai-rera-broker-readiness-check-dld-licensing-002",
  "dubai-rera-broker-readiness-check-dld-licensing-003",
  "dubai-rera-broker-readiness-check-dld-licensing-004",
  "dubai-rera-broker-readiness-check-dld-licensing-005",
  "dubai-rera-broker-readiness-check-dld-licensing-006",
  "dubai-rera-broker-readiness-check-guest-tier-004",
  "dubai-rera-broker-readiness-check-property-law-003",
  "dubai-rera-broker-readiness-check-property-law-004",
  "dubai-rera-broker-readiness-check-property-law-005",
  "dubai-rera-broker-readiness-check-guest-tier-006",
  "dubai-rera-broker-readiness-check-guest-tier-007",
  "dubai-rera-broker-readiness-check-guest-tier-008",
  "dubai-rera-broker-readiness-check-contracts-offplan-001",
  "dubai-rera-broker-readiness-check-contracts-offplan-002",
  "dubai-rera-broker-readiness-check-guest-tier-001",
  "dubai-rera-broker-readiness-check-guest-tier-002",
  "dubai-rera-broker-readiness-check-guest-tier-003",
  "dubai-rera-broker-readiness-check-guest-tier-005",
  "dubai-rera-broker-readiness-check-guest-tier-010",
] as const;