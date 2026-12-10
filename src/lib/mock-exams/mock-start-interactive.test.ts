import { describe, expect, it } from "vitest";
import {
  isMockStartInteractiveReady,
  resolveMockStartDecision,
  shouldLockMockStart,
} from "./mock-start-interactive";

describe("mock start interactive readiness", () => {
  it("waits for access hydration and pass snapshot when paywall is on", () => {
    expect(
      isMockStartInteractiveReady({
        accessHydrated: false,
        paywallEnabled: true,
        passLoaded: false,
      }),
    ).toBe(false);
    expect(
      isMockStartInteractiveReady({
        accessHydrated: true,
        paywallEnabled: true,
        passLoaded: false,
      }),
    ).toBe(false);
    expect(
      isMockStartInteractiveReady({
        accessHydrated: true,
        paywallEnabled: true,
        passLoaded: true,
      }),
    ).toBe(true);
  });

  it("returns pending until pass status is ready", () => {
    expect(
      resolveMockStartDecision({
        accessHydrated: true,
        paywallEnabled: true,
        passLoaded: false,
        freeAttemptUsed: false,
        remaining: 0,
      }),
    ).toBe("pending");
  });

  it("locks Start while interactive UI is not ready or busy", () => {
    expect(
      shouldLockMockStart({
        interactiveReady: false,
        startBusy: false,
        hasQuestionBank: true,
      }),
    ).toBe(true);
    expect(
      shouldLockMockStart({
        interactiveReady: true,
        startBusy: true,
        hasQuestionBank: true,
      }),
    ).toBe(true);
    expect(
      shouldLockMockStart({
        interactiveReady: true,
        startBusy: false,
        hasQuestionBank: true,
      }),
    ).toBe(false);
  });
});