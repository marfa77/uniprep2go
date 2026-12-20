import {
  examPassChargesInEuro,
  formatExamPassListPriceDisplay,
  formatExamPassListPriceWithTaxHint,
} from "@/lib/exam-pass-checkout-pricing";
import type { MockRunnerUiLocale } from "./runner-ui-locale-types";

/** Buyer-facing list price with FR/NL TTC hints on eurozone civic mocks. */
export function civicExamPassListPriceLabel(
  examSlug: string,
  locale: MockRunnerUiLocale,
): string {
  if (!examPassChargesInEuro({ examSlug })) {
    return formatExamPassListPriceDisplay({ examSlug });
  }
  return formatExamPassListPriceWithTaxHint({ examSlug, locale });
}