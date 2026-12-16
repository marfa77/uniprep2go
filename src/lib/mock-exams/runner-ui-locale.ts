import { civicMockRunnerUiLocale } from "./civic-mock-ui-slugs";

export type { MockRunnerUiLocale } from "./runner-ui-locale-types";
export { MOCK_RUNNER_UI_LOCALES, isNonEnglishRunnerUiLocale } from "./runner-ui-locale-types";

export function mockRunnerUiLocale(mockSlug: string): import("./runner-ui-locale-types").MockRunnerUiLocale {
  return civicMockRunnerUiLocale(mockSlug) ?? "en";
}