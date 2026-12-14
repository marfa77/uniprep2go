import { describe, expect, it } from "vitest";
import { resolveInternalHref } from "@/lib/internal-redirects";

describe("resolveInternalHref", () => {
  it("rewrites legacy deck and mock paths to their live targets", () => {
    expect(resolveInternalHref("/decks/cfa-level-1-formula-reference-2026")).toBe(
      "/decks/cfa-level-1-anki-deck",
    );
    expect(resolveInternalHref("/mock-exams/vtne-readiness-check")).toBe(
      "/mock-exams/veterinary-technician-vtne-readiness-check",
    );
    expect(resolveInternalHref("/pricing")).toBe("/decks");
  });

  it("leaves canonical paths unchanged", () => {
    expect(resolveInternalHref("/decks/cfa-level-1-anki-deck")).toBe(
      "/decks/cfa-level-1-anki-deck",
    );
  });
});