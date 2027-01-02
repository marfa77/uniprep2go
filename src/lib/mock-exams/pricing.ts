import { isExamPassOnlyStudyHubDeck } from "@/lib/exam-sku";
import { FREE_DIAGNOSTIC_QUESTIONS } from "./free-diagnostic";
import { EXAM_PASS_ACCESS_RULE, EXAM_PASS_OFFER, EXAM_PASS_PRICE_USD } from "./exam-pass-buyer";
import type { MockExamConfig } from "./types";

/** Public price label for timed mocks: first questions free, then Exam Pass for full length. */
export const mockFreeAccessPriceLabel = `First ${FREE_DIAGNOSTIC_QUESTIONS} questions free · unlimited retakes · Exam Pass $${EXAM_PASS_PRICE_USD} · lifetime`;

/**
 * Hub / generic funnel copy: first 25 questions free with unlimited retakes, then Exam Pass per SKU.
 */
export const mockFreeAccessNotice = `${EXAM_PASS_ACCESS_RULE} Every attempt ends with a full topic report; drill weak topics with spaced repetition when a deck is included.`;

/** Deck-aware notice for mock pages, facts, and FAQs. */
export function mockFunnelNoticeForLinkedDeck(
  linkedDeck?: {
    status?: "available" | "planned";
    checkoutUrl?: string;
  } | null,
  config?: Pick<MockExamConfig, "questionCount" | "durationMinutes" | "freeQuestionCount">,
  linkedDeckSlug?: string | null,
): string {
  const accessRule = config
    ? mockAccessRuleFor(config)
    : EXAM_PASS_ACCESS_RULE;
  if (linkedDeckSlug && isExamPassOnlyStudyHubDeck(linkedDeckSlug)) {
    return `${accessRule} The linked study hub sells Exam Pass for timed mocks and on-site review only — no Anki .apkg download yet.`;
  }
  if (linkedDeck?.status === "available" && linkedDeck.checkoutUrl) {
    return `${accessRule} When this exam includes an Anki deck, the same Exam Pass delivers the .apkg download.`;
  }

  return `${accessRule} This exam has no downloadable deck — the pass covers mocks and on-site question flips only.`;
}

/** Per-mock access copy when the free diagnostic count differs from the global default. */
export function mockAccessRuleFor(
  config: Pick<MockExamConfig, "questionCount" | "durationMinutes" | "freeQuestionCount">,
): string {
  if (!config.freeQuestionCount || config.freeQuestionCount === FREE_DIAGNOSTIC_QUESTIONS) {
    return EXAM_PASS_ACCESS_RULE;
  }
  return (
    `The first ${config.freeQuestionCount} questions of this mock are free across all topics (Exam or Learn mode, no signup) with unlimited retakes and topic scores on that sample. ` +
    `Full-length mocks, readiness score, error explanations, and bank flips run on one $${EXAM_PASS_PRICE_USD} Exam Pass (${EXAM_PASS_OFFER}).`
  );
}

/** @deprecated Prefer mockFunnelNoticeForLinkedDeck. */
export const mockPaidTransitionCtaLabel = "Get Exam Pass";

/** @deprecated Prefer mockFunnelNoticeForLinkedDeck. */
export const mockPaidTransitionCtaDescription = mockFreeAccessNotice;