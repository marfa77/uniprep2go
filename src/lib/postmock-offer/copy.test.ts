import { describe, expect, it } from "vitest";
import { buildPostmockOfferCopy } from "./copy";

describe("buildPostmockOfferCopy", () => {
  it("uses passed copy with decks when the mock passed", () => {
    const copy = buildPostmockOfferCopy({
      report: { verdict: "PASS", scorePercent: 82, passThresholdPercent: 70 },
      examShortName: "CFA Level 1",
      hasDeck: true,
    });
    expect(copy.heading).toBe("Nice work — you passed this mock.");
    expect(copy.body).toContain("CFA Level 1 Exam Pass");
    expect(copy.body).toContain("flashcard decks");
    expect(copy.body).toContain("You've earned a personal 25% discount");
    expect(copy.body).not.toContain("full error explanations");
    expect(copy.body).not.toMatch(/thank-you|thank you|gift/i);
  });

  it("omits decks when the SKU has no deck", () => {
    const copy = buildPostmockOfferCopy({
      report: { verdict: "READINESS PASS", scorePercent: 90, passThresholdPercent: 70 },
      examShortName: "EPA 608",
      hasDeck: false,
    });
    expect(copy.body).toContain("unlimited full mocks");
    expect(copy.body).not.toContain("flashcard deck");
  });

  it("uses gap heading when below pass threshold", () => {
    const copy = buildPostmockOfferCopy({
      report: { verdict: "NO PASS", scorePercent: 62, passThresholdPercent: 70 },
      examShortName: "Series 7",
      hasDeck: true,
    });
    expect(copy.heading).toBe("You finished the mock — you are 8% away from a pass.");
    expect(copy.heading).not.toMatch(/thanks|thank-you|gift/i);
    expect(copy.body).toContain("Now you know exactly what to work on");
  });

  it("falls back when there is no positive gap", () => {
    const copy = buildPostmockOfferCopy({
      report: { verdict: "NO PASS", scorePercent: 70, passThresholdPercent: 70 },
      examShortName: "PTCB",
      hasDeck: true,
    });
    expect(copy.heading).toBe("Not a pass yet");
  });
});