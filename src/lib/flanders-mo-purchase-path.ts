/** Belgium Flanders MO — Google Ads purchase-path copy (shared mock + deck). */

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

export function buildFlandersMoHeroPassLine(input: {
  questionCount: number;
  durationMinutes: number;
  deckCardCount: number;
}): string {
  return `Free: 25 questions · 19 min · topic report. Exam Pass $25 · lifetime: full ${input.questionCount}-question ${input.durationMinutes}-min mocks, on-site question flips, and the ${input.deckCardCount}-card Dutch Anki deck. Unofficial.`;
}

/** @deprecated Prefer buildFlandersMoHeroPassLine from live mock + deck data. */
export const FLANDERS_MO_HERO_PASS_LINE =
  "Free: 25 questions · 19 min · topic report. Exam Pass $25 · lifetime: full 60-question 45-min mocks, on-site question flips, and the Dutch Anki deck when included. Unofficial.";

export const FLANDERS_MO_CHECKOUT_CURRENCY_NOTE =
  "Pay in EUR or USD at checkout (Bancontact or card).";

export const FLANDERS_MO_UNOFFICIAL_NOTE =
  "Unofficial practice — not affiliated with Agentschap Integratie & Inburgering (AgII).";

export function buildFlandersMoMockPassIncludes(questionCount: number): string {
  return `Exam Pass unlocks the full ${questionCount}-question timed mock, unlimited retakes for Flanders MO, on-site question flips, and the Dutch Anki deck download.`;
}

/** @deprecated Prefer buildFlandersMoMockPassIncludes from mock config questionCount. */
export const FLANDERS_MO_MOCK_PASS_INCLUDES = buildFlandersMoMockPassIncludes(60);

export const FLANDERS_MO_TRUST_STRIP =
  "Unofficial practice. Our 60-question, 45-minute mock covers the themes of the AgII MO goals; it is shorter and faster than the official test (41 questions, up to 120 minutes). Questions are original UniPrep2Go study aids.";

export const FLANDERS_MO_OFFICIAL_PASS_RULE =
  "Official pass rule (test after the course): at least 70% on the whole test and at least 80% on values-and-norms questions; the final MO result counts the test 60% and class evaluation 40% (Reglement cursus en test MO, valid from 1 May 2026).";

export const FLANDERS_MO_DECK_EXAM_CYCLE = "Flemish inburgering — MO (course + test)";

export const FLANDERS_MO_DECK_DELIVERY_LINE =
  "One-time purchase · .apkg for Anki (desktop, AnkiMobile, AnkiDroid) · instant download after payment · lifetime access";

export function isFlandersMoMockSlug(slug: string): boolean {
  return slug === FLANDERS_MO_MOCK_SLUG;
}

export function isFlandersMoDeckSlug(slug: string): boolean {
  return slug === FLANDERS_MO_DECK_SLUG;
}