import { FREE_DIAGNOSTIC_QUESTIONS } from "./free-diagnostic";
import { MOCK_ACCESS_RULE, MOCK_PASS_OFFER, mockAccessRuleFor } from "./mock-pass";
import type { MockExamConfig } from "./types";

/** Public price label for timed mocks: short free diagnostic, then Mock Pass for full length. */
export const mockFreeAccessPriceLabel = `Free ${FREE_DIAGNOSTIC_QUESTIONS}-question diagnostic, then ${MOCK_PASS_OFFER}`;

/**
 * Hub / generic funnel copy: one free mock per visitor, then the $19 Mock Pass;
 * the linked Anki deck repairs weak topics.
 */
export const mockFreeAccessNotice = `${MOCK_ACCESS_RULE} Every attempt ends with a full topic report; drill weak topics with the linked Anki deck.`;

/** Deck-aware notice for mock pages, facts, and FAQs. */
export function mockFunnelNoticeForLinkedDeck(
  linkedDeck?: {
    status?: "available" | "planned";
    checkoutUrl?: string;
  } | null,
  config?: Pick<MockExamConfig, "questionCount" | "durationMinutes" | "freeQuestionCount">,
): string {
  const accessRule = config ? mockAccessRuleFor(config) : MOCK_ACCESS_RULE;
  if (linkedDeck?.status === "available" && linkedDeck.checkoutUrl) {
    return `${accessRule} After your score, buy the linked Anki deck on uniprep2go.study to drill weak topics with spaced repetition.`;
  }

  return `${accessRule} After your score, join the linked Anki deck waitlist for the .apkg when it ships.`;
}

/** @deprecated Prefer mockFunnelNoticeForLinkedDeck. */
export const mockPaidTransitionCtaLabel = "Open linked Anki deck";

/** @deprecated Prefer mockFunnelNoticeForLinkedDeck. */
export const mockPaidTransitionCtaDescription = mockFreeAccessNotice;
