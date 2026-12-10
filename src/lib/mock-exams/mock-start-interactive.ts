import type { MockStartDecision } from "./mock-pass-buyer";
import { decideMockStart } from "./mock-pass-buyer";

/** Access + pass snapshot must be loaded before Start is interactive. */
export function isMockStartInteractiveReady(input: {
  accessHydrated: boolean;
  paywallEnabled: boolean;
  passLoaded: boolean;
}): boolean {
  if (!input.accessHydrated) return false;
  if (input.paywallEnabled && !input.passLoaded) return false;
  return true;
}

export function resolveMockStartDecision(input: {
  accessHydrated: boolean;
  paywallEnabled: boolean;
  passLoaded: boolean;
  freeAttemptUsed: boolean;
  remaining: number;
  hasPassSession?: boolean;
  granted?: number;
  examPassUnlocked?: boolean;
}): MockStartDecision | "pending" {
  if (!isMockStartInteractiveReady(input)) return "pending";
  return decideMockStart({
    paywallEnabled: input.paywallEnabled,
    freeAttemptUsed: input.freeAttemptUsed,
    remaining: input.remaining,
    hasPassSession: input.hasPassSession,
    granted: input.granted,
    examPassUnlocked: input.examPassUnlocked,
  });
}

export function shouldLockMockStart(input: {
  interactiveReady: boolean;
  startBusy: boolean;
  hasQuestionBank: boolean;
}): boolean {
  if (!input.hasQuestionBank) return true;
  if (!input.interactiveReady) return true;
  if (input.startBusy) return true;
  return false;
}