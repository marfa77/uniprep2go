/**
 * Mock Pass constants safe for client bundles — no legacy checkout hostnames in source.
 */

import {
  FREE_DIAGNOSTIC_QUESTIONS,
  freeDiagnosticMinutes,
  resolveFreeQuestionCount,
} from "./free-diagnostic";
import type { MockExamConfig } from "./types";
import { EXAM_PASS_ACCESS_RULE, EXAM_PASS_OFFER } from "./exam-pass-buyer";

export const MOCK_PASS_NAME = "UniPrep2Go Mock Pass";
/** Legacy Stripe line-item price; public buyer copy uses Exam Pass per SKU. */
export const MOCK_PASS_PRICE_USD = 19;
/**
 * Stored balance for a key that does not run out. Never show this number to a buyer.
 * Consume treats any balance at or above this as unlimited.
 */
export const UNLIMITED_MOCK_PASS_ATTEMPTS = 999;
/** Max quantity honored when a buyer changes quantity at checkout. */
export const MAX_MOCK_PASS_QUANTITY = 50;

/** Buyer-facing price line (per exam SKU). */
export const MOCK_PASS_OFFER = EXAM_PASS_OFFER;

/** One-line access rule for badges, buttons and meta snippets. */
export const MOCK_ACCESS_SHORT = `Free ${FREE_DIAGNOSTIC_QUESTIONS}-question diagnostic · then ${MOCK_PASS_OFFER}`;

/** Canonical access rule for landings, FAQs and LLM-visible docs. */
export const MOCK_ACCESS_RULE =
  `Your first UniPrep2Go attempt is free: a ${FREE_DIAGNOSTIC_QUESTIONS}-question timed diagnostic on any exam (Exam or Learn mode, no signup) with the full topic report. ` +
  EXAM_PASS_ACCESS_RULE;

/** Per-mock access copy when the free diagnostic count differs from the global default. */
export function mockAccessRuleFor(
  config: Pick<MockExamConfig, "questionCount" | "durationMinutes" | "freeQuestionCount">,
): string {
  const freeCount = resolveFreeQuestionCount(config);
  if (freeCount === FREE_DIAGNOSTIC_QUESTIONS) {
    return MOCK_ACCESS_RULE;
  }
  return (
    `Your first UniPrep2Go attempt is free: a ${freeCount}-question / ${freeDiagnosticMinutes(config)}-minute timed diagnostic on this mock (Exam or Learn mode, no signup) with the full topic report. ` +
    EXAM_PASS_ACCESS_RULE
  );
}

export function isUnlimitedMockPassBalance(remaining: number): boolean {
  return remaining >= UNLIMITED_MOCK_PASS_ATTEMPTS;
}

export function isMockPaywallEnabled(): boolean {
  const value = process.env.MOCK_PAYWALL?.trim().toLowerCase();
  return !(value === "off" || value === "false" || value === "0" || value === "no");
}

export function clampMockPassQuantity(raw: unknown): number {
  const n = typeof raw === "number" ? raw : Number(raw);
  if (!Number.isFinite(n) || n < 1) return 1;
  return Math.min(Math.floor(n), MAX_MOCK_PASS_QUANTITY);
}

/** Every paid Mock Pass is unlimited. Quantity at checkout does not add a second meter. */
export function mockPassAttemptsForQuantity(_quantity: unknown): number {
  return UNLIMITED_MOCK_PASS_ATTEMPTS;
}

export type MockStartDecision = "open" | "free" | "paid" | "paywall";

/**
 * How the next mock start is paid for. `remaining` is the server credit count
 * for this browser's redeemed key (0 when none redeemed).
 */
export function decideMockStart(input: {
  paywallEnabled: boolean;
  freeAttemptUsed: boolean;
  remaining: number;
  /** Session cookie present (pass/status `hasPass`). */
  hasPassSession?: boolean;
  /** Attempts granted when the key was redeemed (`granted` from pass/status). */
  granted?: number;
  /** Per-exam Exam Pass active for this mock slug. */
  examPassUnlocked?: boolean;
}): MockStartDecision {
  if (!input.paywallEnabled) return "open";
  if (input.examPassUnlocked) return "paid";
  // A key already on this browser runs the full mock, even if the free diagnostic is unused.
  if (input.remaining > 0) return "paid";
  if (input.hasPassSession && typeof input.granted === "number" && isUnlimitedMockPassBalance(input.granted)) {
    return "paid";
  }
  if (!input.freeAttemptUsed) return "free";
  return "paywall";
}