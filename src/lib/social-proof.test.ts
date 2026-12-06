import { describe, expect, it } from "vitest";
import {
  formatCompactDeckPurchases,
  formatCompactMockStarts,
  socialProofFloor,
  withSocialProofFloor,
} from "./social-proof";
import { publicMockStartCount } from "./mock-exams/mock-start-count";
import { publicDeckPurchaseCount } from "./deck-purchase-count";

describe("social-proof (real counts only)", () => {
  it("does not apply marketing floors", () => {
    expect(socialProofFloor("mockStarts", "ptcb-pharmacy-technician-mock")).toBe(0);
    expect(withSocialProofFloor("mockStarts", "any-slug", 2)).toBe(2);
    expect(withSocialProofFloor("mockStarts", "any-slug", 0)).toBe(0);
  });

  it("hides mock/deck counts below publish minimum", () => {
    expect(publicMockStartCount(0, "sie-full-mock")).toBeNull();
    expect(publicMockStartCount(2, "sie-full-mock")).toBeNull();
    expect(publicMockStartCount(3, "sie-full-mock")).toBe(3);
    expect(publicDeckPurchaseCount("medical-scribe-anki-deck")).toBeNull();
    expect(publicDeckPurchaseCount("medical-scribe-anki-deck", 4)).toBe(4);
  });

  it("formats compact homepage tile labels", () => {
    expect(formatCompactMockStarts(337)).toBe("337 started");
    expect(formatCompactDeckPurchases(85)).toBe("85 purchased");
  });
});