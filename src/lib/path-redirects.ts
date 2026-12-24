// Plain data only: this file ships to the browser.

/**
 * Permanent internal paths from `next.config.ts` / `vercel.json`.
 * Use when emitting crawlable `<a href>` so auditors do not hit redirect chains.
 */
export const PATH_REDIRECTS: Readonly<Record<string, string>> = {
  "/pricing": "/decks",
  "/decks/cfa-level-1-pass-pack": "/decks/cfa-level-1-anki-deck",
  "/decks/cfa-level-1-formula-reference-2026": "/decks/cfa-level-1-anki-deck",
  "/decks/cfa-level-2-formula-reference-2026": "/decks/cfa-level-2-anki-deck",
  "/decks/ptcb-2026-pass-pack": "/decks/ptcb-pharmacy-technician-anki-deck",
  "/decks/ptcb-study-guide-2026": "/decks/ptcb-pharmacy-technician-anki-deck",
  "/decks/ptcb-anki-deck": "/decks/ptcb-pharmacy-technician-anki-deck",
  "/decks/nha-excpt-anki-deck": "/decks/pharmacy-technician-excpt-anki-deck",
  "/decks/vtne-anki-deck": "/decks/veterinary-technician-vtne-anki-deck",
  "/mock-exams/life-health-insurance-readiness-check":
    "/mock-exams/life-and-health-insurance-readiness-check",
  "/mock-exams/nha-excpt-readiness-check":
    "/mock-exams/pharmacy-technician-excpt-readiness-check",
  "/mock-exams/vtne-readiness-check":
    "/mock-exams/veterinary-technician-vtne-readiness-check",
};
