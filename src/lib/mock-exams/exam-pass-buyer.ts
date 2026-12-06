/**
 * Exam Pass — one lifetime purchase per exam SKU ($25 USD, 2026-12-06).
 * Client-safe constants only.
 */

export const EXAM_PASS_PRICE_USD = 25;

export const EXAM_PASS_GENERIC_LABEL = "Exam Pass";

/** Short buyer-facing offer line (per exam SKU). */
export const EXAM_PASS_OFFER = `$${EXAM_PASS_PRICE_USD} Exam Pass (lifetime, this exam)`;

/** Buyer-facing checkout button (exam name lives in the Stripe line item, not on the button). */
export const EXAM_PASS_CHECKOUT_BUTTON = `Get Exam Pass — $${EXAM_PASS_PRICE_USD} · lifetime`;

export const EXAM_PASS_SCOPE_LINE =
  "One-time payment · lifetime access · full mocks, on-site question flips, and the Anki deck when this exam includes one";

/** Append when this exam's deck is loaded in @uniprep2go_bot. */
export const EXAM_PASS_TELEGRAM_FLASHCARDS_LINE =
  "Telegram flashcards are included for this exam (study inside @uniprep2go_bot after checkout).";

export const EXAM_PASS_ACCESS_RULE =
  `Each live UniPrep2Go exam SKU has one $${EXAM_PASS_PRICE_USD} Exam Pass (lifetime, secure card payment on uniprep2go.study). ` +
  "It unlocks unlimited full-length mocks and readiness checks for that exam, on-site flip mode for its question bank, and a downloadable Anki deck when the SKU ships one.";