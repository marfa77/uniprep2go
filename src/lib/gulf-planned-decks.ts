import { gulfMockExamConfigs } from "./mock-exams/gulf-configs";
import { plannedDeckFromMock } from "./planned-deck-from-mock";
import type { PlannedDeck } from "./decks";

export const GULF_PLANNED_DECK_SLUGS = [
  "dha-registered-nurse-anki-deck",
  "scfhs-snle-anki-deck",
  "uae-cisi-financial-rules-anki-deck",
] as const;

export function isGulfPlannedDeckSlug(slug: string): boolean {
  return (GULF_PLANNED_DECK_SLUGS as readonly string[]).includes(slug);
}

const GULF_DECK_LAUNCH_FAQ_ANSWER =
  "The Anki deck is planned after the readiness-check bank stabilizes. There is no email signup on this page — retake the free timed mock anytime for practice and topic scores.";

export const gulfPlannedDecks: PlannedDeck[] = gulfMockExamConfigs.map((config) => {
  const base = plannedDeckFromMock(config, { preferExplainer: true });
  const mockPath = `/mock-exams/${config.slug}`;
  return {
    ...base,
    lastUpdated: "2027-01-02",
    directAnswer: base.directAnswer.replace(
      /request waitlist notification on this page\.?/i,
      `use the free ${config.shortTitle} readiness check at ${mockPath} until the deck ships.`,
    ),
    facts: {
      ...base.facts,
      delivery: "Planned .apkg — use the linked free timed mock on UniPrep2Go until checkout opens",
    },
    faqs: base.faqs.map((faq) =>
      faq.question === "When will the Anki deck launch?"
        ? { ...faq, answer: GULF_DECK_LAUNCH_FAQ_ANSWER }
        : faq,
    ),
  };
});