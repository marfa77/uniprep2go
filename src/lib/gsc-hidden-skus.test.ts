import { describe, expect, it } from "vitest";
import { storefrontAvailableDecks } from "./decks";
import { getGoogleSitemapDeckSlugs, getGoogleSitemapMockSlugs, getGoogleSitemapVerticalPaths } from "./google-sitemap-allowlist";
import { buildMockSearchIndex } from "./mock-exams/search-index";
import {
  GSC_HIDDEN_NICHE_DECK_SLUGS,
  GSC_HIDDEN_PREP2GO_CIVIC_DECK_SLUGS,
  GSC_HIDDEN_STATE_RE_DECK_SLUGS,
  GSC_HIDDEN_WEAK_MOCK_SLUGS,
  GSC_HIDDEN_WEAK_VERTICAL_HUB_IDS,
  isGscHiddenWeakDeckSlug,
  isGscHiddenWeakMockSlug,
  listGscHiddenWeakDeckSlugs,
} from "./gsc-hidden-skus";
import { shouldIndexDeck, shouldIndexMockExam } from "./seo";
import { isStorefrontListedDeck } from "./storefront-catalog";

describe("GSC hidden weak SKUs (2026-12-19 audit)", () => {
  it("lists the expected hide counts", () => {
    const decks = listGscHiddenWeakDeckSlugs();
    expect(GSC_HIDDEN_STATE_RE_DECK_SLUGS.length).toBe(13);
    expect(GSC_HIDDEN_PREP2GO_CIVIC_DECK_SLUGS.length).toBeGreaterThanOrEqual(19);
    expect(GSC_HIDDEN_NICHE_DECK_SLUGS.length).toBe(4);
    expect(GSC_HIDDEN_WEAK_MOCK_SLUGS.length).toBe(4);
    expect(GSC_HIDDEN_WEAK_VERTICAL_HUB_IDS.length).toBe(10);
    expect(decks.length).toBe(
      GSC_HIDDEN_STATE_RE_DECK_SLUGS.length +
        GSC_HIDDEN_PREP2GO_CIVIC_DECK_SLUGS.length +
        GSC_HIDDEN_NICHE_DECK_SLUGS.length,
    );
  });

  it("indexes live France and Belgium Flanders civic companion decks", () => {
    expect(isGscHiddenWeakDeckSlug("naturalisation-francaise-anki-deck")).toBe(false);
    expect(isGscHiddenWeakDeckSlug("belgium-flanders-mo-anki-deck")).toBe(false);
  });

  it("keeps California real-estate and Series 7 decks visible", () => {
    expect(isGscHiddenWeakDeckSlug("california-real-estate-exam-anki-deck")).toBe(false);
    expect(isGscHiddenWeakDeckSlug("series-7-anki-deck")).toBe(false);
    expect(isGscHiddenWeakMockSlug("california-real-estate-readiness-check")).toBe(false);
    expect(isGscHiddenWeakMockSlug("tx-real-estate-readiness-check")).toBe(false);
  });

  it("excludes hidden SKUs from storefront, index gates, sitemap, search, and vertical hubs", () => {
    for (const slug of listGscHiddenWeakDeckSlugs()) {
      expect(isStorefrontListedDeck(slug), slug).toBe(false);
      expect(
        storefrontAvailableDecks.some((deck) => deck.slug === slug),
        slug,
      ).toBe(false);
      expect(shouldIndexDeck({ status: "available", slug }), slug).toBe(false);
      expect(getGoogleSitemapDeckSlugs(), slug).not.toContain(slug);
    }

    for (const slug of GSC_HIDDEN_WEAK_MOCK_SLUGS) {
      expect(shouldIndexMockExam(slug), slug).toBe(false);
      expect(getGoogleSitemapMockSlugs(), slug).not.toContain(slug);
      expect(buildMockSearchIndex().some((item) => item.slug === slug), slug).toBe(false);
    }

    for (const verticalId of GSC_HIDDEN_WEAK_VERTICAL_HUB_IDS) {
      expect(
        getGoogleSitemapVerticalPaths().some((path) => path.endsWith(`/mock-exams/v/${verticalId}`)),
      ).toBe(false);
    }
  });
});