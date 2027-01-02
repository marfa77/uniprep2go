import { gulfMockExamConfigs } from "./mock-exams/gulf-configs";
import { plannedDeckFromMock } from "./planned-deck-from-mock";
import type { PlannedDeck } from "./decks";

export const gulfPlannedDecks: PlannedDeck[] = gulfMockExamConfigs.map((config) =>
  plannedDeckFromMock(config, { preferExplainer: true }),
);