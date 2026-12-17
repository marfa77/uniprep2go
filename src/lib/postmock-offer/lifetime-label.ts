import type { MockRunnerUiLocale } from "@/lib/mock-exams/runner-ui-locale-types";
import { localeCopyOrEn } from "@/lib/mock-exams/locale-copy-fallback";

const LIFETIME: Partial<Record<MockRunnerUiLocale, string>> = {
  fr: "à vie",
  es: "de por vida",
  de: "lebenslang",
  nl: "levenslang",
  it: "a vita",
  pt: "vitalício",
  cs: "navždy",
  pl: "na zawsze",
  da: "livstid",
  fi: "elinikäinen",
  nb: "livstid",
  sv: "livstid",
};

export function postmockOfferLifetimeLabel(locale: MockRunnerUiLocale): string {
  return localeCopyOrEn(locale, LIFETIME, "lifetime");
}