import { describe, expect, it } from "vitest";
import type { ActivePostmockOffer } from "./client";
import {
  isActivePostmockOffer,
  postmockResultsExamPassButtonText,
  postmockResultsExamPassListPriceLabel,
} from "./results-exam-pass-cta";

const sampleOffer: ActivePostmockOffer = {
  token: "tok_test",
  expiresAt: new Date(Date.now() + 60_000).toISOString(),
  listPriceUsd: 25,
  discountedPriceUsd: 18.75,
  heading: "h",
  body: "b",
  hasDeck: true,
};

describe("isActivePostmockOffer", () => {
  it("returns false for null and expired offers", () => {
    expect(isActivePostmockOffer(null)).toBe(false);
    const expired = { ...sampleOffer, expiresAt: new Date(Date.now() - 1_000).toISOString() };
    expect(isActivePostmockOffer(expired)).toBe(false);
  });

  it("returns true before expiresAt", () => {
    expect(isActivePostmockOffer(sampleOffer)).toBe(true);
  });
});

describe("postmockResultsExamPassButtonText", () => {
  it("swaps list price for discounted price on the standard label", () => {
    expect(postmockResultsExamPassButtonText("cfa-level-1-readiness-check")).toBe(
      "Unlock Exam Pass — $18.75 (25% off)",
    );
  });
});

describe("postmockResultsExamPassListPriceLabel", () => {
  it("returns struck-through list price", () => {
    expect(postmockResultsExamPassListPriceLabel()).toBe("$25");
  });
});