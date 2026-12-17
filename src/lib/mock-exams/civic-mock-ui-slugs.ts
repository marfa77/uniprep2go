import { isFlandersMoMockSlug } from "@/lib/flanders-mo-purchase-path";
import { isFrExamenCiviqueMockSlug } from "@/lib/fr-examen-civique-purchase-path";
import type { MockRunnerUiLocale } from "./runner-ui-locale-types";

/** Non-English civic mocks: runner + free-diagnostic results UI locale (slug → BCP 47–style code). */
export const CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG: Readonly<Record<string, MockRunnerUiLocale>> = {
  "ccse-espana-readiness-check": "es",
  "naturalisation-francaise-readiness-check": "fr",
  "luxembourg-vivre-ensemble-readiness-check": "fr",
  "belgium-wallonie-citoyennete-readiness-check": "fr",
  "naturalisation-suisse-readiness-check": "fr",
  "leben-in-deutschland-readiness-check": "de",
  "swiss-citizenship-readiness-check": "de",
  "belgium-flanders-mo-readiness-check": "nl",
  "naturalizzazione-svizzera-readiness-check": "it",
  "portugal-nacionalidade-readiness-check": "pt",
  "czech-citizenship-readiness-check": "cs",
  "polish-citizenship-readiness-check": "pl",
  "denmark-indfoedsretsproeven-readiness-check": "da",
  "finland-kansalaisuuskoe-readiness-check": "fi",
  "norway-statsborgerproven-readiness-check": "nb",
  "sweden-medborgarskapsprov-readiness-check": "sv",
};

export const CIVIC_MOCK_RUNNER_UI_SLUGS = Object.keys(
  CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG,
) as (keyof typeof CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG)[];

export function civicMockRunnerUiLocale(mockSlug: string): MockRunnerUiLocale | null {
  if (isFrExamenCiviqueMockSlug(mockSlug)) return "fr";
  return CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG[mockSlug] ?? null;
}

export function isCivicMockRunnerUiSlug(mockSlug: string): boolean {
  return civicMockRunnerUiLocale(mockSlug) !== null;
}

/** Runner + landing chrome locale for all 16 non-English civic mocks (incl. FR civique + Flanders MO). */
export function civicMockPageUiLocale(mockSlug: string): MockRunnerUiLocale | null {
  if (isFrExamenCiviqueMockSlug(mockSlug)) return "fr";
  if (isFlandersMoMockSlug(mockSlug)) return "nl";
  return civicMockRunnerUiLocale(mockSlug);
}

export function isNonEnglishCivicMockPage(mockSlug: string): boolean {
  return civicMockPageUiLocale(mockSlug) !== null;
}