import type { MockExamConfig } from "./types";
import { isMockPaywallEnabled } from "./mock-pass";

/** Demand-test SKU: free timed sample now; full bank purchase UI is demand-signal only (no checkout). */
export function isFullBankWaitlistMock(
  config: Pick<MockExamConfig, "fullBankWaitlist"> | null | undefined,
): boolean {
  return config?.fullBankWaitlist === true;
}

export function isMockPaywallEnabledForConfig(
  config: Pick<MockExamConfig, "fullBankWaitlist"> | null | undefined,
): boolean {
  if (isFullBankWaitlistMock(config)) return false;
  return isMockPaywallEnabled();
}

/** @deprecated Demand-test buy CTA no longer shows post-click copy — analytics only. */
export const FULL_BANK_BUY_INLINE_NOTE = "";

export function fullBankWaitlistPricingNote(config: Pick<MockExamConfig, "questionCount" | "durationMinutes">) {
  return (
    `${config.questionCount} original practice questions on this page only — ${config.durationMinutes}-minute timed mock, unlimited retakes, and a topic report. No paid checkout or separate question bank is sold on this exam yet.`
  );
}