import { examPassChargesInEuro } from "@/lib/exam-pass-checkout-pricing";
import { mockQuestionPhrase } from "@/lib/mock-exams/free-diagnostic";
import { scrubEurozoneExamPassUsdLeaks } from "@/lib/eurozone-exam-pass-page-copy";
import { withCatalogProductPrices } from "./catalog-price";
import type { Deck } from "./decks";
import { positioningOverrides } from "./deck-money-page-content";
import { getDeckLinkedMock } from "./deck-seo";

export type DeckPositioningAlternative = {
  type: string;
  cards: string;
  tradeoffs: string[];
};

export type DeckPositioning = {
  alternatives: [DeckPositioningAlternative, DeckPositioningAlternative];
  ourEdge: string[];
  summaryProse: string;
};

const DEFAULT_COMMUNITY: DeckPositioningAlternative = {
  type: "Free community decks",
  cards: "1,000–3,000",
  tradeoffs: [
    "Unknown accuracy and mixed exam cycles in one download",
    "Cards not weighted to the official topics",
    "No linked practice test to show what to drill next",
  ],
};

const DEFAULT_MEGA: DeckPositioningAlternative = {
  type: "Budget mega-packs",
  cards: "1,000+",
  tradeoffs: [
    "Too many cards to review each day",
    "Weak alignment to exam topic weights",
    "No one checks the cards before release",
  ],
};

function examCycleLabel(deck: Deck): string {
  const year = deck.facts.examYear;
  if (/2026/i.test(year)) return "2026";
  if (/current/i.test(year)) return "current";
  return year.replace(/ preparation cycle$/i, "").trim();
}

function contentUnit(deck: Deck): string {
  if (deck.format === "PDF") return "pages and practice items";
  if (deck.format === "App") return "study modules";
  return "flashcards";
}

function buildDefaultSummary(deck: Deck, cardLabel: string): string {
  const mock = getDeckLinkedMock(deck.slug);
  const mockNote = mock
    ? ` Start with the ${mockQuestionPhrase(mock.questionCount, `${deck.shortName} practice test`)}, then drill weak rows from the table.`
    : "";

  return `${cardLabel} for ${deck.shortName} matches the ${examCycleLabel(deck)} ${deck.facts.topics.toLowerCase()} in the coverage table — sized for daily review, not maximum download size.${mockNote}`;
}

/** Comparison block for money pages — generic alternative categories only. */
export function buildDeckPositioning(
  deck: Deck,
  overrides?: Partial<Pick<DeckPositioning, "ourEdge" | "summaryProse">>,
): DeckPositioning {
  const mock = getDeckLinkedMock(deck.slug);
  const cycle = examCycleLabel(deck);
  const cardLabel =
    /practice questions/i.test(deck.facts.cards)
      ? deck.facts.cards
      : deck.format === "PDF"
        ? deck.facts.cards
        : `${deck.facts.cards} cards`;

  const defaultEdge = [
    `Every ${contentUnit(deck).replace(/s$/, "")} checked against a scripted item bank before release`,
    `${cycle} ${deck.shortName} scope only — see the topic table for weights and counts`,
    `Coverage follows ${deck.facts.topics.toLowerCase()}`,
    mock
      ? `Linked free ${deck.shortName} practice test highlights weak topics before you buy`
      : `Sample ${contentUnit(deck)} and topic matrix on this page — verifiable before checkout`,
  ];

  return {
    alternatives: [DEFAULT_COMMUNITY, DEFAULT_MEGA],
    ourEdge: overrides?.ourEdge ?? defaultEdge,
    summaryProse: overrides?.summaryProse ?? buildDefaultSummary(deck, cardLabel),
  };
}

export function getDeckPositioning(deck: Deck): DeckPositioning {
  const positioning = buildDeckPositioning(deck, positioningOverrides[deck.slug]);
  const fill = (text: string) => withCatalogProductPrices(text, deck.slug);
  const scrub = (text: string) =>
    examPassChargesInEuro({ deckSlug: deck.slug })
      ? scrubEurozoneExamPassUsdLeaks(text, { deckSlug: deck.slug })
      : text;
  return {
    ...positioning,
    ourEdge: positioning.ourEdge.map((edge) => scrub(fill(edge))),
    summaryProse: scrub(fill(positioning.summaryProse)),
  };
}
