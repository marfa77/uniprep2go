import { describe, expect, it } from "vitest";
import {
  buildTeamQuoteCatalogSuggestions,
  firstCatalogSlugInExamsText,
  findTeamCatalogSuggestion,
  prefillExamsFieldFromSlug,
} from "./catalog-autocomplete";

describe("team catalog autocomplete", () => {
  it("includes mocks and decks beyond the B2B featured set", () => {
    const catalog = buildTeamQuoteCatalogSuggestions();
    expect(catalog.length).toBeGreaterThan(50);
    expect(catalog.some((row) => row.slug === "ptcb-pharmacy-technician-mock")).toBe(true);
    expect(catalog.some((row) => row.slug === "cfa-level-1-anki-deck")).toBe(true);
  });

  it("labels products in plain language without exposing slugs in display text", () => {
    const hit = findTeamCatalogSuggestion("ptcb-pharmacy-technician-mock");
    expect(hit?.kind).toBe("mock");
    expect(hit?.productLabel).toBe("Practice test");
    const prefill = prefillExamsFieldFromSlug("ptcb-pharmacy-technician-mock");
    expect(prefill.length).toBeGreaterThan(0);
    expect(prefill).not.toContain("ptcb-pharmacy-technician-mock");
    expect(prefill).not.toMatch(/\(MOCK\)|\(DECK\)/i);
  });

  it("prefers hidden slugs for attribution, then label matches in free text", () => {
    const catalog = buildTeamQuoteCatalogSuggestions();
    const ptcb = catalog.find((row) => row.slug === "ptcb-pharmacy-technician-mock");
    expect(ptcb).toBeDefined();
    expect(
      firstCatalogSlugInExamsText("custom only", ["ptcb-pharmacy-technician-mock"], catalog),
    ).toBe("ptcb-pharmacy-technician-mock");
    expect(
      firstCatalogSlugInExamsText(`${ptcb!.label} and onboarding`, [], catalog),
    ).toBe("ptcb-pharmacy-technician-mock");
  });
});