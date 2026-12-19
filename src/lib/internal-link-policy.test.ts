import { describe, expect, it } from "vitest";
import { getBlogClusterMoneyLinks } from "./blog/cluster-money-links";
import { storefrontAvailableDecks, getDeckBySlug } from "./decks";
import {
  getFamilyHubLinkForDeck,
  getFamilyHubLinkForMock,
  getRelatedForDeck,
  getRelatedForMock,
} from "./exam-families";
import { getHubIntro, HUB_PATHS, type HubPath } from "./hub-intros";
import {
  GSC_HIDDEN_WEAK_VERTICAL_HUB_IDS,
  isGscHiddenWeakDeckSlug,
  isGscHiddenWeakMockSlug,
  listGscHiddenWeakDeckSlugs,
} from "./gsc-hidden-skus";
import {
  EMPTY_MOCK_VERTICAL_HUB_PATHS,
  isInternalHrefLinkableFromIndexableSurface,
  isNonRoutableMockVerticalHubPath,
} from "./internal-link-policy";
import { mockVerticalHubHref } from "./mock-vertical-hub";
import { getVerticalSummaries } from "./mock-exams/hub-clusters";
import { getAllMockExams } from "./mock-exams/configs";
import { isMockVerticalHubRoutable } from "./mock-vertical-hub";
import { shouldIndexDeck, shouldIndexMockExam } from "./seo";

const INTERNAL_MARKDOWN_LINK = /\[([^\]]+)\]\((\/[^)\s]+)\)/g;

function collectMarkdownInternalLinks(markdown: string): string[] {
  const hrefs: string[] = [];
  for (const match of markdown.matchAll(INTERNAL_MARKDOWN_LINK)) {
    if (match[2]) {
      hrefs.push(match[2]);
    }
  }
  return hrefs;
}

function routableHubPaths(): HubPath[] {
  return HUB_PATHS.filter((path) => {
    if (path === "/mock-exams" || path === "/decks" || path.includes("anki-decks")) {
      return true;
    }
    if (path.startsWith("/mock-exams/v/")) {
      const id = path.replace("/mock-exams/v/", "");
      return isMockVerticalHubRoutable(id);
    }
    return true;
  });
}

describe("internal link policy (Ahrefs PR #178 regression)", () => {
  it("treats seven non-routable vertical hub paths (6 hidden + social-work)", () => {
    const expected = [
      ...GSC_HIDDEN_WEAK_VERTICAL_HUB_IDS.map((id) => `/mock-exams/v/${id}`),
      ...EMPTY_MOCK_VERTICAL_HUB_PATHS,
    ];
    expect(expected).toHaveLength(7);
    for (const path of expected) {
      expect(isNonRoutableMockVerticalHubPath(path), path).toBe(true);
      expect(mockVerticalHubHref(path.replace("/mock-exams/v/", "")), path).toBe("/mock-exams");
    }
  });

  it("emits no indexable-surface links to hidden vertical hubs or hidden weak SKUs", () => {
    const hrefs: string[] = [];

    for (const vertical of getVerticalSummaries()) {
      hrefs.push(vertical.href);
    }

    for (const mock of getAllMockExams()) {
      if (!shouldIndexMockExam(mock.slug)) {
        continue;
      }
      hrefs.push(mockVerticalHubHref(mock.verticalId));
      const hub = getFamilyHubLinkForMock(mock.slug);
      if (hub) {
        hrefs.push(hub.href);
      }
      for (const link of getRelatedForMock(mock.slug)) {
        hrefs.push(link.href);
      }
    }

    for (const deck of storefrontAvailableDecks) {
      if (!shouldIndexDeck(deck)) {
        continue;
      }
      const hub = getFamilyHubLinkForDeck(deck.slug);
      if (hub) {
        hrefs.push(hub.href);
      }
      for (const link of getRelatedForDeck(deck.slug)) {
        hrefs.push(link.href);
      }
    }

    for (const path of routableHubPaths()) {
      const intro = getHubIntro(path).intro;
      hrefs.push(...collectMarkdownInternalLinks(intro));
    }

  for (const slug of ["cdl-hazmat-endorsement-state-fingerprinting-background-check"]) {
      for (const link of getBlogClusterMoneyLinks(slug)) {
        hrefs.push(link.href);
      }
    }

    for (const href of hrefs) {
      expect(isInternalHrefLinkableFromIndexableSurface(href), href).toBe(true);
      if (href.startsWith("/mock-exams/v/")) {
        const id = href.slice("/mock-exams/v/".length);
        expect(GSC_HIDDEN_WEAK_VERTICAL_HUB_IDS as readonly string[], href).not.toContain(id);
        expect(isMockVerticalHubRoutable(id), href).toBe(true);
      }
      if (href.startsWith("/mock-exams/")) {
        const mockSlug = href.replace("/mock-exams/", "").split("/")[0];
        if (mockSlug && mockSlug !== "v") {
          expect(isGscHiddenWeakMockSlug(mockSlug), href).toBe(false);
        }
      }
      if (href.startsWith("/decks/")) {
        const deckSlug = href.replace("/decks/", "").split("/")[0];
        expect(isGscHiddenWeakDeckSlug(deckSlug), href).toBe(false);
      }
    }
  });

  it("keeps hidden deck slugs out of indexed deck related peers", () => {
    for (const slug of listGscHiddenWeakDeckSlugs()) {
      const deck = getDeckBySlug(slug);
      if (!deck) {
        continue;
      }
      for (const indexed of storefrontAvailableDecks.filter((d) => shouldIndexDeck(d))) {
        const related = getRelatedForDeck(indexed.slug);
        const targets = related.map((l) => l.href);
        expect(targets, `${indexed.slug} → ${slug}`).not.toContain(`/decks/${slug}`);
      }
    }
  });
});