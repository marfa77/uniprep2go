import type { MockExamConfig } from "./types";
import { isMockPaywallEnabled } from "./mock-pass";

/** Demand-test SKU: timed practice now; email capture for the full bank — no Exam Pass / deck purchase. */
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

export const FULL_BANK_WAITLIST_CTA_LABEL = "Notify me when the full question bank opens";

export const FULL_BANK_WAITLIST_CTA_DESCRIPTION =
  "We are building a larger practice bank for this exam. Leave your email and we will notify you when the full timed question set goes live on UniPrep2Go. The 25-question sample stays free.";

export function fullBankWaitlistPricingNote(config: Pick<MockExamConfig, "questionCount" | "durationMinutes">) {
  return (
    `${config.questionCount} original practice questions are free now (${config.durationMinutes}-minute timed mock, unlimited retakes, topic report). ` +
    "There is no paid mock or deck on this page yet — join the waitlist for the full question bank."
  );
}