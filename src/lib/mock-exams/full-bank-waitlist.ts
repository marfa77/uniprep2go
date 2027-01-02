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

export const FULL_BANK_BUY_INLINE_NOTE =
  "The full question bank for this exam is in preparation. Meanwhile, the 25 free questions are open.";

export function fullBankWaitlistPricingNote(config: Pick<MockExamConfig, "questionCount" | "durationMinutes">) {
  return (
    `${config.questionCount} original practice questions are free now (${config.durationMinutes}-minute timed mock, unlimited retakes, topic report). ` +
    "Exam Pass for the full bank is shown for demand testing — checkout is not open yet; the free set stays unlimited."
  );
}