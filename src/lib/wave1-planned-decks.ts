import type { PlannedDeck } from "./decks";
import { wave1MockExamConfigs } from "./mock-exams/wave1-configs";
import { plannedDeckFromMock } from "./planned-deck-from-mock";

const plannedOverrides: Record<string, (deck: PlannedDeck) => PlannedDeck> = {
  "dubai-rera-broker-anki-deck": (deck) => ({
    ...deck,
    sampleCards: [],
    lastUpdated: "2027-01-02",
  }),
};

export const wave1PlannedDecks: PlannedDeck[] = wave1MockExamConfigs.map((config) => {
  const deck = plannedDeckFromMock(config);
  const slug = config.linkedDeckSlug;
  return slug && plannedOverrides[slug] ? plannedOverrides[slug](deck) : deck;
});