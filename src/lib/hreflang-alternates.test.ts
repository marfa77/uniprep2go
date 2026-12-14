import { describe, expect, it } from "vitest";
import { hreflangAlternates } from "@/lib/hreflang-alternates";

describe("hreflangAlternates", () => {
  it("includes x-default pointing at the canonical path", () => {
    expect(hreflangAlternates("nl-BE", "/mock-exams/belgium-flanders-mo-readiness-check")).toEqual({
      "nl-BE": "/mock-exams/belgium-flanders-mo-readiness-check",
      "x-default": "/mock-exams/belgium-flanders-mo-readiness-check",
    });
  });
});