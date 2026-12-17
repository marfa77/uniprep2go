import aboutSeoData from "@/data/civic-locale-about-seo.json";
import type { MockRunnerUiLocale } from "./runner-ui-locale-types";
import { CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG } from "./civic-mock-ui-slugs";

export type CivicLocaleAboutSeo = {
  whatIs: string;
  officialFormat?: string;
  administeredBy?: string;
  howToPrepare: string;
  mockAboutIntro: string;
  verifyCertifier: string;
};

const BY_SLUG = aboutSeoData as Readonly<Record<string, CivicLocaleAboutSeo>>;

export function getCivicLocaleAboutSeo(
  slug: string,
  locale: MockRunnerUiLocale,
): CivicLocaleAboutSeo | null {
  if (CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG[slug] !== locale) return null;
  return BY_SLUG[slug] ?? null;
}