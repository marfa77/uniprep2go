import { describe, expect, it } from "vitest";
import { auditAllLiveGitMockBanksForPlaceholderOptions } from "./placeholder-option-guard";
import { optionTextHasPlaceholder } from "./placeholder-option-pattern";

describe("live git mock banks — placeholder option guard", () => {
  it("rejects postprocess filler text pattern", () => {
    expect(optionTextHasPlaceholder("(Not this fact.) variant 2 for item -003")).toBe(true);
    expect(optionTextHasPlaceholder("Liberté / Égalité / Fraternité")).toBe(false);
  });

  it("matches declared placeholder debt registry (no surprise fillers on non-civic banks)", () => {
    const violations = auditAllLiveGitMockBanksForPlaceholderOptions();
    expect(violations).toEqual([]);
  });
});