/** Belgium Flanders MO — Google Ads purchase-path copy (shared mock + deck). */

import { civicExamPassListPriceLabel } from "@/lib/mock-exams/civic-exam-pass-price-label";
import type { MockRunnerUiLocale } from "@/lib/mock-exams/runner-ui-locale-types";

export const FLANDERS_MO_MOCK_SLUG = "belgium-flanders-mo-readiness-check";
export const FLANDERS_MO_DECK_SLUG = "belgium-flanders-mo-anki-deck";

export const FLANDERS_MO_INTEGRATION_LABEL = "Integration & inburgering";

export const FLANDERS_MO_MOCK_EYEBROW =
  "Flemish integration (inburgering) · Maatschappelijke oriëntatie (MO) · unofficial practice test";

export const FLANDERS_MO_NL_HERO_LINE =
  "Oefentest maatschappelijke oriëntatie (inburgering Vlaanderen): 25 gratis vragen in het Nederlands, zonder account.";

export const FLANDERS_MO_EN_HERO_LINE =
  "Free 25-question practice test. Questions are in Dutch. No account.";

export const FLANDERS_MO_LANGUAGE_NOTE =
  "Practice questions are in Dutch. The official MO test can be taken in a language you understand; this practice is for Dutch-language readiness.";

function flandersMoExamPassPrice(): string {
  return civicExamPassListPriceLabel(FLANDERS_MO_MOCK_SLUG, "nl");
}

export function buildFlandersMoHeroPassLine(input: {
  questionCount: number;
  durationMinutes: number;
  deckCardCount: number;
}): string {
  return `Free: 25 questions · 19 min · topic report. Exam Pass ${flandersMoExamPassPrice()} · lifetime: full ${input.questionCount}-question ${input.durationMinutes}-min mocks, ${input.deckCardCount} browser flashcards + on-site flips, and .apkg download. Unofficial.`;
}

/** @deprecated Prefer buildFlandersMoHeroPassLine from live mock + deck data. */
export const FLANDERS_MO_HERO_PASS_LINE = buildFlandersMoHeroPassLine({
  questionCount: 60,
  durationMinutes: 45,
  deckCardCount: 300,
});

export const FLANDERS_MO_CHECKOUT_CURRENCY_NOTE =
  "Pay in EUR at checkout (Bancontact or card). Prices are tax-inclusive.";

export const FLANDERS_MO_UNOFFICIAL_NOTE =
  "Unofficial practice — not affiliated with Agentschap Integratie & Inburgering (AgII).";

export function buildFlandersMoMockPassIncludes(questionCount: number): string {
  return `Exam Pass unlocks the full ${questionCount}-question timed mock, unlimited retakes for Flanders MO, all 300 on-site flips in your phone browser, browser flashcard study on uniprep2go.study, and the Dutch .apkg download.`;
}

/** @deprecated Prefer buildFlandersMoMockPassIncludes from mock config questionCount. */
export const FLANDERS_MO_MOCK_PASS_INCLUDES = buildFlandersMoMockPassIncludes(60);

export const FLANDERS_MO_TRUST_STRIP =
  "Unofficial practice. Our 60-question, 45-minute mock covers the themes of the AgII MO goals; it is shorter and faster than the official test (41 questions, up to 120 minutes). Questions are original UniPrep2Go study aids.";

export const FLANDERS_MO_OFFICIAL_PASS_RULE =
  "Official pass rule (test after the course): at least 70% on the whole test and at least 80% on values-and-norms questions; the final MO result counts the test 60% and class evaluation 40% (Reglement cursus en test MO, valid from 1 May 2026).";

export const FLANDERS_MO_DECK_EXAM_CYCLE = "Flemish inburgering — MO (course + test)";

export const FLANDERS_MO_DECK_DELIVERY_LINE = `Exam Pass ${flandersMoExamPassPrice()} · lifetime · study 300 Dutch flashcards in your phone browser (no paid Anki iOS app) + .apkg download + full timed mock`;

export const FLANDERS_MO_DECK_FACTS_DELIVERY =
  "Browser flashcards + .apkg download on uniprep2go.study after Exam Pass checkout (EUR TTC)";

export const FLANDERS_MO_DECK_POST_SAMPLES_LINE =
  "Exam Pass unlocks all 300 browser flashcards on your phone, the full Dutch mock, on-site question flips, and the optional Anki .apkg file — no paid AnkiMobile app required.";

export const FLANDERS_MO_DECK_HOW_IT_WORKS_PASS =
  "Study weak MO themes in your phone browser on uniprep2go.study, download the .apkg if you use Anki desktop or AnkiDroid, and run unlimited full-length timed mocks.";

export const FLANDERS_MO_WHATS_INSIDE = {
  browserFlashcards: (cardCount: number) =>
    `Study all ${cardCount.toLocaleString("en-US")} Dutch civics flashcards in your phone browser on uniprep2go.study — no paid Anki iOS app`,
  mockFlips: "On-site question flips for the full 300-question bank",
  anki: (cardCount: number) =>
    `Anki .apkg download included (${cardCount.toLocaleString("en-US")} cards) for desktop or AnkiDroid`,
  telegram: "Optional Telegram study in @uniprep2go_bot",
} as const;

export const FLANDERS_MO_WHATS_INSIDE_NL = {
  browserFlashcards: (cardCount: number) =>
    `Bestudeer alle ${cardCount.toLocaleString("nl-BE")} Nederlandse maatschappijleer-flashcards in de browser op je telefoon op uniprep2go.study — geen betaalde Anki iOS-app`,
  mockFlips: "Vraagkaarten op de site voor de volledige bank van 300 vragen",
  anki: (cardCount: number) =>
    `Anki .apkg-download inbegrepen (${cardCount.toLocaleString("nl-BE")} kaarten) voor desktop of AnkiDroid`,
  telegram: "Optioneel studeren via Telegram in @uniprep2go_bot",
} as const;

export type FlandersMoWhatsInsideCopy = {
  browserFlashcards: (cardCount: number) => string;
  mockFlips: string;
  anki: (cardCount: number) => string;
  telegram: string;
};

export function flandersMoWhatsInsideCopy(
  locale?: MockRunnerUiLocale | null,
): FlandersMoWhatsInsideCopy {
  return locale === "nl" ? FLANDERS_MO_WHATS_INSIDE_NL : FLANDERS_MO_WHATS_INSIDE;
}

export function isFlandersMoMockSlug(slug: string): boolean {
  return slug === FLANDERS_MO_MOCK_SLUG;
}

export function isFlandersMoDeckSlug(slug: string): boolean {
  return slug === FLANDERS_MO_DECK_SLUG;
}