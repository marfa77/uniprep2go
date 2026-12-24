/**
 * Decks that were announced but will not ship. The exam is sold as an Exam Pass without a deck,
 * so nothing may link to the deck page or offer a waitlist for it.
 *
 * Imported by `next.config.ts` (redirects), so keep this file free of `@/` aliases.
 */
export const DROPPED_DECK_REDIRECTS: Record<string, string> = {
  "danb-ice-anki-deck": "/mock-exams/danb-ice-readiness-check",
};

export function isDroppedDeckSlug(slug: string): boolean {
  return Object.hasOwn(DROPPED_DECK_REDIRECTS, slug);
}
