import {
  FR_EXAMEN_CIVIQUE_CHECKOUT_BUTTON,
  isFrExamenCiviqueMockSlug,
} from "@/lib/fr-examen-civique-purchase-path";
import { EXAM_PASS_CHECKOUT_BUTTON, EXAM_PASS_PRICE_USD } from "./exam-pass-buyer";

export const examPassCheckoutButtonLabel = EXAM_PASS_CHECKOUT_BUTTON;

export function examPassCheckoutButtonLabelForMock(mockSlug: string): string {
  return isFrExamenCiviqueMockSlug(mockSlug)
    ? FR_EXAMEN_CIVIQUE_CHECKOUT_BUTTON
    : examPassCheckoutButtonLabel;
}

/** @deprecated Use examPassCheckoutButtonLabel */
export const mockPassCheckoutButtonLabel = examPassCheckoutButtonLabel;

/** @deprecated Use examPassCheckoutButtonLabel */
export const bankPassCheckoutButtonLabel = examPassCheckoutButtonLabel;

/** Primary buy button on money pages (Stripe Exam Pass). */
export function deckCheckoutButtonLabel(_priceLabel?: string): string {
  return examPassCheckoutButtonLabel;
}

/** Site chrome / header CTA when price is a compact USD string like $23. */
export function headerDeckCtaLabel(_compactPrice?: string): string {
  return examPassCheckoutButtonLabel;
}

export function formatExamPassPriceLabel(): string {
  return `$${EXAM_PASS_PRICE_USD}`;
}

export const oneTimeLifetimeAccessNote = "One-time payment, lifetime access.";