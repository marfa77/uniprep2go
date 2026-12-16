import { afterEach, describe, expect, it, vi } from "vitest";
import { decideMockStart } from "./mock-pass-buyer";
import {
  FREE_MOCK_STORAGE_KEY,
  freeAttemptInProgress,
  isFreeAttemptConsumed,
  markFreeAttemptCompleted,
  markFreeAttemptStarted,
  readFreeAttempt,
} from "./free-attempt";

describe("free attempt consumption", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("does not block retakes after completion or expiry", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-07T12:00:00Z"));
    const record = {
      slug: "belgium-flanders-mo-readiness-check",
      mode: "exam" as const,
      at: "2026-12-07T11:30:00Z",
      completed: false,
      attemptSeed: "seed-1",
    };
    expect(isFreeAttemptConsumed(record)).toBe(false);
    expect(freeAttemptInProgress(record, "belgium-flanders-mo-readiness-check")).toBe(true);
    expect(
      decideMockStart({
        paywallEnabled: true,
        freeAttemptUsed: isFreeAttemptConsumed(record),
        remaining: 0,
      }),
    ).toBe("free");

    vi.setSystemTime(new Date("2026-12-08T12:01:00Z"));
    expect(isFreeAttemptConsumed(record)).toBe(false);
    expect(freeAttemptInProgress(record, "belgium-flanders-mo-readiness-check")).toBe(false);
    expect(
      decideMockStart({
        paywallEnabled: true,
        freeAttemptUsed: isFreeAttemptConsumed(record),
        remaining: 0,
      }),
    ).toBe("free");
  });

  it("marks completion without blocking future free starts", () => {
    const record = {
      slug: "belgium-flanders-mo-readiness-check",
      mode: "exam" as const,
      at: "2026-12-07T10:00:00Z",
      completed: true,
    };
    expect(isFreeAttemptConsumed(record)).toBe(true);
    expect(
      decideMockStart({
        paywallEnabled: true,
        freeAttemptUsed: isFreeAttemptConsumed(record),
        remaining: 0,
      }),
    ).toBe("free");
  });

  it("keeps unlimited access for exam pass holders", () => {
    expect(
      decideMockStart({
        paywallEnabled: true,
        freeAttemptUsed: true,
        remaining: 0,
        examPassUnlocked: true,
      }),
    ).toBe("paid");
  });

  it("persists started vs completed in browser storage", () => {
    const data = new Map<string, string>();
    const storage = {
      getItem: (key: string) => data.get(key) ?? null,
      setItem: (key: string, value: string) => void data.set(key, value),
    };
    markFreeAttemptStarted(storage, {
      slug: "series-63-readiness-check",
      mode: "exam",
      at: "2026-12-07T10:00:00Z",
      completed: false,
      attemptSeed: "abc",
    });
    expect(readFreeAttempt(storage)?.completed).toBe(false);
    markFreeAttemptCompleted(storage, {
      slug: "series-63-readiness-check",
      mode: "exam",
      at: "2026-12-07T10:00:00Z",
      completed: true,
      attemptSeed: "abc",
    });
    expect(readFreeAttempt(storage)?.completed).toBe(true);
    expect(data.get(FREE_MOCK_STORAGE_KEY)).toContain('"completed":true');
  });
});