export const MOCK_RUNNER_UI_LOCALES = [
  "en",
  "fr",
  "es",
  "de",
  "nl",
  "it",
  "pt",
  "cs",
  "pl",
  "da",
  "fi",
  "nb",
  "sv",
] as const;

export type MockRunnerUiLocale = (typeof MOCK_RUNNER_UI_LOCALES)[number];

/** Locales with translated runner / results chrome (not English). */
export function isNonEnglishRunnerUiLocale(
  locale: MockRunnerUiLocale,
): locale is Exclude<MockRunnerUiLocale, "en"> {
  return locale !== "en";
}