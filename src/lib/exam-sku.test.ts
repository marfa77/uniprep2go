import { describe, expect, it } from "vitest";
import {
  FLANDERS_MO_DECK_SLUG,
  FLANDERS_MO_MOCK_SLUG,
} from "@/lib/flanders-mo-purchase-path";
import {
  listExamSkusWithDecks,
  listExamSkusWithoutDecks,
  resolveExamSkuFromDeckSlug,
  resolveExamSkuFromMockSlug,
} from "@/lib/exam-sku";

describe("exam sku resolution", () => {
  it("resolves Flanders mock + deck pair", () => {
    const sku = resolveExamSkuFromMockSlug(FLANDERS_MO_MOCK_SLUG);
    expect(sku?.examSlug).toBe(FLANDERS_MO_MOCK_SLUG);
    expect(sku?.deckSlug).toBe(FLANDERS_MO_DECK_SLUG);
    expect(sku?.hasDeck).toBe(true);
    expect(sku?.productTitle).toContain("Exam Pass");
  });

  it("resolves from deck slug via linked mock", () => {
    const sku = resolveExamSkuFromDeckSlug(FLANDERS_MO_DECK_SLUG);
    expect(sku?.examSlug).toBe(FLANDERS_MO_MOCK_SLUG);
  });

  it("resolves standalone trader deck without a linked mock", () => {
    const sku = resolveExamSkuFromDeckSlug("bench-energy-metal-trader-anki-deck");
    expect(sku?.examSlug).toBe("bench-energy-metal-trader-anki-deck");
    expect(sku?.mockSlug).toBeNull();
    expect(sku?.deckSlug).toBe("bench-energy-metal-trader-anki-deck");
    expect(sku?.hasDeck).toBe(true);
    expect(sku?.productTitle).toContain("Exam Pass");
  });

  it("lists with/without decks without overlap on mock slugs", () => {
    const withDecks = new Set(listExamSkusWithDecks().map((s) => s.examSlug));
    const without = listExamSkusWithoutDecks();
    for (const sku of without) {
      expect(withDecks.has(sku.examSlug)).toBe(false);
      expect(sku.hasDeck).toBe(false);
    }
  });
});