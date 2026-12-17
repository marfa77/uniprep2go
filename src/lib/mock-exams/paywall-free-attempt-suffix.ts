import type { MockRunnerUiLocale } from "./runner-ui-locale-types";
import { localeCopyOrEn } from "./locale-copy-fallback";

const FORMAT: Partial<Record<MockRunnerUiLocale, (label: string) => string>> = {
  fr: (label) => ` (départ gratuit : ${label})`,
  es: (label) => ` (muestra gratuita: ${label})`,
  de: (label) => ` (kostenlose Probe: ${label})`,
  nl: (label) => ` (gratis start: ${label})`,
  it: (label) => ` (anteprima gratuita: ${label})`,
  pt: (label) => ` (amostra gratuita: ${label})`,
  cs: (label) => ` (bezplatná ukázka: ${label})`,
  pl: (label) => ` (darmowa próbka: ${label})`,
  da: (label) => ` (gratis prøve: ${label})`,
  fi: (label) => ` (ilmainen näyte: ${label})`,
  nb: (label) => ` (gratis prøve: ${label})`,
  sv: (label) => ` (gratis prov: ${label})`,
};

export function paywallFreeAttemptSuffix(
  locale: MockRunnerUiLocale,
  freeAttemptLabel: string | null,
): string {
  if (!freeAttemptLabel) return "";
  const format = localeCopyOrEn(locale, FORMAT, (label) => ` (free sample: ${label})`);
  return format(freeAttemptLabel);
}