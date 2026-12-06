import { storefrontAvailableDecks } from "./decks";
import { getAllMockExams } from "./mock-exams/configs";
import { isPrep2GoAppDeckSlug } from "./prep2go-app-decks";
import { shouldIndexMockExam } from "./seo";

/** Deck count for homepage/SEO — same surface as /api/facts `catalog_size` (priced catalog, no app-only guides). */
export function getHomeCatalogCounts() {
  const indexedMockCount = getAllMockExams().filter((mock) =>
    shouldIndexMockExam(mock.slug),
  ).length;
  const availableDeckCount = storefrontAvailableDecks.filter(
    (deck) => !isPrep2GoAppDeckSlug(deck.slug),
  ).length;
  return { indexedMockCount, availableDeckCount };
}

/** One mock count for catalog copy (indexed SEO mocks — same number in body + LLM strips). */
export function getPublicMockCatalogCount(): number {
  return getAllMockExams().filter((mock) => shouldIndexMockExam(mock.slug)).length;
}

export function getMockCatalogCounts() {
  const all = getAllMockExams();
  const indexedMockCount = all.filter((mock) => shouldIndexMockExam(mock.slug)).length;
  return {
    totalMockCount: all.length,
    indexedMockCount,
    publicMockCount: indexedMockCount,
  };
}