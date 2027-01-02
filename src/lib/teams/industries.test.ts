import { describe, expect, it } from "vitest";
import { buildTeamIndustries, resolveTeamQuoteExamSlug, teamQuoteExamOptions } from "./industries";

describe("team industries", () => {
  it("includes broker-dealer and commodity examples with live exam SKUs", () => {
    const industries = buildTeamIndustries();
    const broker = industries.find((row) => row.id === "broker-dealer");
    expect(broker?.exams.map((e) => e.examSlug)).toContain("sie-full-mock");

    const commodity = industries.find((row) => row.id === "commodity");
    expect(commodity?.exams.some((e) => e.examSlug === "bench-energy-metal-trader-anki-deck")).toBe(
      true,
    );
  });

  it("resolves exam query params for mocks and standalone decks", () => {
    expect(resolveTeamQuoteExamSlug("cfa-level-1-readiness-check")).toBe(
      "cfa-level-1-readiness-check",
    );
    expect(resolveTeamQuoteExamSlug("bench-energy-oil-trader-anki-deck")).toBe(
      "bench-energy-oil-trader-anki-deck",
    );
    expect(resolveTeamQuoteExamSlug("not-a-real-sku")).toBeNull();
  });

  it("deduplicates quote form options", () => {
    const slugs = teamQuoteExamOptions().map((row) => row.examSlug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(slugs.length).toBeGreaterThan(10);
  });
});