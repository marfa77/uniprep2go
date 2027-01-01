import { examPassCheckoutButtonLabelForContext } from "@/lib/eurozone-exam-pass-page-copy";
import { EXAM_PASS_CHECKOUT_BUTTON, EXAM_PASS_PRICE_USD } from "./exam-pass-buyer";
import { examPassCheckoutLabelForLocale } from "./mock-result-copy";
import { mockRunnerUiLocale } from "./runner-ui-locale";

export const examPassCheckoutButtonLabel = EXAM_PASS_CHECKOUT_BUTTON;

export function examPassCheckoutButtonLabelForMock(mockSlug: string): string {
  return examPassCheckoutLabelForLocale(mockRunnerUiLocale(mockSlug), mockSlug);
}

/** @deprecated Use examPassCheckoutButtonLabel */
export const mockPassCheckoutButtonLabel = examPassCheckoutButtonLabel;

/** @deprecated Use examPassCheckoutButtonLabel */
export const bankPassCheckoutButtonLabel = examPassCheckoutButtonLabel;

/** Primary buy button on money pages (Stripe Exam Pass). */
export function deckCheckoutButtonLabel(_priceLabel?: string, deckSlug?: string): string {
  return examPassCheckoutButtonLabelForContext({ deckSlug });
}

/** Site chrome / header CTA when price is a compact USD string like $23. */
export function headerDeckCtaLabel(_compactPrice?: string, deckSlug?: string): string {
  return examPassCheckoutButtonLabelForContext({ deckSlug });
}

export function formatExamPassPriceLabel(): string {
  return `$${EXAM_PASS_PRICE_USD}`;
}

export const oneTimeLifetimeAccessNote = "One-time payment, lifetime access.";