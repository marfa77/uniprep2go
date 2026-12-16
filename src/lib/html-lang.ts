import { CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG } from "@/lib/mock-exams/civic-mock-ui-slugs";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import type { MockRunnerUiLocale } from "@/lib/mock-exams/runner-ui-locale-types";

/** BCP 47–style values for `<html lang>`. */
export type DocumentHtmlLang =
  | "en"
  | "fr"
  | "nl-BE"
  | "es"
  | "de"
  | "it"
  | "pt-PT"
  | "cs"
  | "pl"
  | "da"
  | "fi"
  | "nb"
  | "sv";

const LOCALE_TO_HTML_LANG: Record<MockRunnerUiLocale, DocumentHtmlLang> = {
  en: "en",
  fr: "fr",
  es: "es",
  de: "de",
  nl: "nl-BE",
  it: "it",
  pt: "pt-PT",
  cs: "cs",
  pl: "pl",
  da: "da",
  fi: "fi",
  nb: "nb",
  sv: "sv",
};

const HTML_LANG_BY_PATH = new Map<string, DocumentHtmlLang>();

function registerMockDeckPaths(slug: string, locale: MockRunnerUiLocale) {
  const lang = LOCALE_TO_HTML_LANG[locale];
  HTML_LANG_BY_PATH.set(`/mock-exams/${slug}`, lang);
  const config = getMockExamConfig(slug);
  if (config?.linkedDeckSlug) {
    HTML_LANG_BY_PATH.set(`/decks/${config.linkedDeckSlug}`, lang);
  }
}

for (const [slug, locale] of Object.entries(CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG)) {
  registerMockDeckPaths(slug, locale);
}

/** Document `<html lang>` for pathname (no query). */
export function htmlLangForPathname(pathname: string): DocumentHtmlLang {
  const path = pathname.split("?")[0]?.replace(/\/$/, "") || "/";
  return HTML_LANG_BY_PATH.get(path) ?? "en";
}