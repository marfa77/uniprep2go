/**
 * Deck-only Exam Pass SKUs (no live linked mock). Entitlement key = deck slug.
 * Checkout uses the same `exam_pass` Stripe path as mock-linked exams ($25 lifetime).
 */
export const STANDALONE_EXAM_PASS_DECK_SLUGS = [
  "bench-energy-metal-trader-anki-deck",
  "bench-energy-oil-trader-anki-deck",
  "bench-energy-coal-trader-anki-deck",
  "commodity-trader-pack-bundle",
  "cat4-level-d-anki-deck-printable-pdf",
  "delf-prim-printable-french-flashcards",
  "ib-biology-sl-anki-deck",
  "servsafe-manager-complete-study-guide",
  "portuguese-survival-anki-deck",
] as const;

export type StandaloneExamPassDeckSlug = (typeof STANDALONE_EXAM_PASS_DECK_SLUGS)[number];

const STANDALONE_SET = new Set<string>(STANDALONE_EXAM_PASS_DECK_SLUGS);

export function isStandaloneExamPassDeckSlug(slug: string): slug is StandaloneExamPassDeckSlug {
  return STANDALONE_SET.has(slug);
}