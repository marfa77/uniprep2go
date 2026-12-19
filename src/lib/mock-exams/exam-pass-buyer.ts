/**
 * Exam Pass — one lifetime purchase per exam SKU ($25 USD, 2026-12-06).
 * Client-safe constants only.
 */

import { siteConfig } from "../site";
import {
  EXAM_PASS_LIST_MAJOR,
  formatExamPassListPriceDisplay,
  formatExamPassPostmockPriceDisplay,
} from "../exam-pass-checkout-pricing";
import { hasCuratedPreview } from "./free-preview";
import type { MockExamConfig } from "./types";

export const EXAM_PASS_PRICE_USD = EXAM_PASS_LIST_MAJOR;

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

/** Buyer-facing product name in FAQs, schema, and meta. */
export const EXAM_PASS_PRODUCT_NAME = `${siteConfig.name} Exam Pass`;

export function examPassFullMockRunsLine(
  config: Pick<MockExamConfig, "questionCount" | "durationMinutes">,
): string {
  return (
    `The full ${config.questionCount}-question / ${config.durationMinutes}-minute mock for this exam runs on the ` +
    `$${EXAM_PASS_PRICE_USD} ${EXAM_PASS_PRODUCT_NAME} (${EXAM_PASS_OFFER}; unlimited retakes for this exam, on-site question flips, and the Anki deck when this SKU includes one).`
  );
}

export function examPassWhatYouGetFaqAnswer(
  config: Pick<MockExamConfig, "questionCount" | "shortTitle">,
): string {
  return (
    `${EXAM_PASS_PRODUCT_NAME} for this exam: one-time $${EXAM_PASS_PRICE_USD} on uniprep2go.study (secure card payment, lifetime for ${config.shortTitle}). ` +
    `Unlimited full timed ${config.questionCount}-question sessions in Exam or Learn mode for this exam, on-site flip mode for its question bank, and the downloadable Anki deck when this SKU ships one. ` +
    "No subscription — every attempt includes the full topic report and answer review."
  );
}

export function examPassFreePracticeYesWithDiagnostic(
  config: Pick<MockExamConfig, "questionCount" | "durationMinutes" | "passRule"> & { slug?: string },
  freeCount: number,
  freeMinutes: number,
): string {
  if (config.slug && hasCuratedPreview(config.slug)) {
    return `Yes — try a fixed set of ${freeCount} questions across all topics in ${freeMinutes} minutes, with unlimited free retakes, topic scores and a short answer preview. No signup required. ${examPassFullMockRunsLine(config)}`;
  }
  return (
    `Yes — the first ${freeCount} questions are free on every mock, in fixed bank order: a ${freeMinutes}-minute timed sample with unlimited retakes, topic scores, and a short answer preview. ` +
    `No signup, Exam or Learn mode. ${EXAM_PASS_PRODUCT_NAME} adds the full ${config.questionCount}-question mock, readiness score, and complete error explanations. ${examPassFullMockRunsLine(config)}`
  );
}

export function examPassFreePracticeYesFullMock(
  config: Pick<MockExamConfig, "questionCount" | "durationMinutes" | "passRule">,
): string {
  return (
    `Yes — the first ${config.questionCount} questions are free on this mock in fixed bank order (${config.durationMinutes} minutes) with unlimited retakes, topic scoring, and a short answer preview. ` +
    `Exam or Learn mode, no signup. The $${EXAM_PASS_PRICE_USD} ${EXAM_PASS_PRODUCT_NAME} unlocks readiness score and full error explanations when you need them.`
  );
}

export function examPassAnswerBlockTail(
  config: Pick<MockExamConfig, "questionCount" | "durationMinutes">,
): string {
  return (
    `The full mock is ${config.questionCount} questions / ${config.durationMinutes} minutes on the ` +
    `$${EXAM_PASS_PRICE_USD} ${EXAM_PASS_PRODUCT_NAME} (lifetime for this exam; unlimited retakes, on-site flips, and the Anki deck when included).`
  );
}

export function examPassListPriceForMock(mockSlug: string): string {
  return formatExamPassListPriceDisplay({ examSlug: mockSlug });
}

export function examPassPostmockPriceForMock(mockSlug: string): string {
  return formatExamPassPostmockPriceDisplay({ examSlug: mockSlug });
}