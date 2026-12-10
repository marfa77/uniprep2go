import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  assertPostmockOfferAccess,
  buildPostmockOfferRecord,
  markPostmockOfferUsed,
  postmockOfferIsValid,
  readPostmockOffer,
  resetPostmockOfferMemoryForTests,
  writePostmockOffer,
} from "./store";

describe("postmock offer store", () => {
  const fixedNow = new Date("2026-12-09T12:00:00.000Z");

  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(fixedNow);
  });

  afterEach(() => {
    vi.useRealTimers();
    resetPostmockOfferMemoryForTests();
  });

  it("creates valid offers and marks them used", async () => {
    const record = buildPostmockOfferRecord({
      visitorId: "vis_test",
      attemptSeed: "seed_1",
      examSlug: "cfa-level-1-readiness-check",
      deckSlug: "cfa-level-1-anki-deck",
      heading: "Heading",
      body: "Body",
      hasDeck: true,
      now: fixedNow,
    });

    await writePostmockOffer(record);
    const loaded = await readPostmockOffer(record.token);
    expect(postmockOfferIsValid(loaded)).toBe(true);
    expect(assertPostmockOfferAccess(loaded!, { visitorId: "vis_test" }).ok).toBe(true);
    expect(assertPostmockOfferAccess(loaded!, { visitorId: "other" }).ok).toBe(false);
    expect(
      assertPostmockOfferAccess(loaded!, { visitorId: "other", accessMode: "reclaim" }).ok,
    ).toBe(true);

    await markPostmockOfferUsed(record.token);
    const used = await readPostmockOffer(record.token);
    expect(postmockOfferIsValid(used)).toBe(false);
  });
});