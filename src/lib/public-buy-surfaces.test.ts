import { describe, expect, it } from "vitest";
import { scrubLegacyPublicOfferPrices } from "./public-buy-surfaces";

describe("scrubLegacyPublicOfferPrices", () => {
  it("rewrites Mock Pass and deck list prices to Exam Pass $25", () => {
    const input =
      "Mock Pass $19 · $23 / 300-card Anki · **$19** · 348-card Anki ($19) · for $23";
    const out = scrubLegacyPublicOfferPrices(input);
    expect(out).not.toMatch(/\$19/);
    expect(out).not.toMatch(/\$23/);
    expect(out).toContain("$25");
    expect(out).toContain("Exam Pass");
  });

  it("keeps unrelated dollar amounts like exam fees", () => {
    const input = "FINRA fee $395 · scaled pass 1,400 · pack $29";
    const out = scrubLegacyPublicOfferPrices(input);
    expect(out).toContain("$395");
    expect(out).toContain("$29");
  });
});