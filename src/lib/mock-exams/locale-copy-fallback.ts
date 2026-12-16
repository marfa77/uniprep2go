import type { MockRunnerUiLocale } from "./runner-ui-locale-types";

/** Return locale-specific copy or English when missing (never throw). */
export function localeCopyOrEn<T>(locale: MockRunnerUiLocale, table: Partial<Record<MockRunnerUiLocale, T>>, en: T): T {
  return table[locale] ?? en;
}