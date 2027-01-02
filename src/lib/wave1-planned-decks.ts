import type { PlannedDeck } from "./decks";
import { wave1MockExamConfigs } from "./mock-exams/wave1-configs";
import { plannedDeckFromMock } from "./planned-deck-from-mock";

const DUBAI_SAMPLE_CARDS = [
  {
    question:
      "A candidate completes broker training at a DLD-accredited institute and wants to sit the profession assessment. Which Dubai government body actually conducts the Real Estate Brokerage Exam?",
    answer: "Dubai Land Department (DLD)",
    imageUrl: "",
  },
  {
    question:
      "A buyer and seller sign a private sale agreement but do not register at DLD. Under Law No. 7 of 2006, what regulatory point should the broker stress?",
    answer:
      "An unregistered disposition lacks the legal effect of registration in the Property Register",
    imageUrl: "",
  },
  {
    question:
      "On renewal, current annual rent is AED 88,000 and the RERA Rental Index average for similar units is AED 100,000 (12% below the average). Under Executive Council Decree No. 43 of 2013, what is the maximum permitted rent increase percentage?",
    answer: "Up to 5% of the current rent",
    imageUrl: "",
  },
] as const;

const plannedOverrides: Record<string, (deck: PlannedDeck) => PlannedDeck> = {
  "dubai-rera-broker-anki-deck": (deck) => ({
    ...deck,
    sampleCards: [...DUBAI_SAMPLE_CARDS],
    lastUpdated: "2027-01-02",
  }),
};

export const wave1PlannedDecks: PlannedDeck[] = wave1MockExamConfigs.map((config) => {
  const deck = plannedDeckFromMock(config);
  const slug = config.linkedDeckSlug;
  return slug && plannedOverrides[slug] ? plannedOverrides[slug](deck) : deck;
});