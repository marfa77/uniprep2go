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

  it("prefills and finds slugs from the full catalog", () => {
    const hit = findTeamCatalogSuggestion("ptcb-pharmacy-technician-mock");
    expect(hit?.kind).toBe("mock");
    expect(prefillExamsFieldFromSlug("ptcb-pharmacy-technician-mock")).toContain(
      "ptcb-pharmacy-technician-mock",
    );
  });

  it("attributes the first slug mentioned in free text", () => {
    const catalog = buildTeamQuoteCatalogSuggestions();
    expect(
      firstCatalogSlugInExamsText("ptcb-pharmacy-technician-mock and custom onboarding", catalog),
    ).toBe("ptcb-pharmacy-technician-mock");
  });
});