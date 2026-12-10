import { isFrExamenCiviqueMockSlug } from "@/lib/fr-examen-civique-purchase-path";

/** Live mocks whose question bank and landing use French — runner chrome matches. */
const FRENCH_MOCK_RUNNER_SLUGS = new Set([
  "naturalisation-suisse-readiness-check",
  "belgium-wallonie-citoyennete-readiness-check",
  "luxembourg-vivre-ensemble-readiness-check",
]);

export type MockRunnerUiLocale = "en" | "fr";

export function mockRunnerUiLocale(mockSlug: string): MockRunnerUiLocale {
  if (isFrExamenCiviqueMockSlug(mockSlug)) return "fr";
  if (FRENCH_MOCK_RUNNER_SLUGS.has(mockSlug)) return "fr";
  return "en";
}