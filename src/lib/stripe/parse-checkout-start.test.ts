import { describe, expect, it } from "vitest";
import { parseStripeCheckoutStartPath, stripeCheckoutFallbackPath } from "./parse-checkout-start";

describe("parseStripeCheckoutStartPath", () => {
  it("parses mock_pass checkout paths", () => {
    expect(
      parseStripeCheckoutStartPath("/api/stripe/checkout?kind=mock_pass&returnPath=%2Fmock-exams%2Fx"),
    ).toEqual({ kind: "mock_pass", returnPath: "/mock-exams/x" });
  });

  it("parses absolute on-site exam_pass checkout URLs", () => {
    expect(
      parseStripeCheckoutStartPath(
        "https://uniprep2go.study/api/stripe/checkout?kind=exam_pass&deckSlug=series-7-anki-deck&examSlug=series-7-readiness-check&returnPath=%2Fdecks%2Fseries-7-anki-deck",
      ),
    ).toEqual({
      kind: "exam_pass",
      deckSlug: "series-7-anki-deck",
      examSlug: "series-7-readiness-check",
      returnPath: "/decks/series-7-anki-deck",
    });
  });

  it("requires deckSlug for deck checkout", () => {
    expect(parseStripeCheckoutStartPath("/api/stripe/checkout?kind=deck")).toBeNull();
    expect(
      parseStripeCheckoutStartPath("/api/stripe/checkout?kind=deck&deckSlug=sie-exam-anki-deck"),
    ).toEqual({ kind: "deck", deckSlug: "sie-exam-anki-deck" });
  });

  it("falls back to deck or mock index", () => {
    expect(stripeCheckoutFallbackPath({ kind: "deck", deckSlug: "a" })).toBe("/decks/a");
    expect(stripeCheckoutFallbackPath({ kind: "mock_pass", returnPath: "/mock-exams/foo" })).toBe(
      "/mock-exams/foo",
    );
    expect(stripeCheckoutFallbackPath({ kind: "bank_pass" })).toBe("/mock-exams");
  });
});