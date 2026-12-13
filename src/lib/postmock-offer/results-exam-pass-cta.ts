import type { ActivePostmockOffer } from "./client";
import {
  POSTMOCK_OFFER_DISCOUNTED_PRICE_USD,
  POSTMOCK_OFFER_LIST_PRICE_USD,
} from "./constants";
import { isFrExamenCiviqueMockSlug } from "@/lib/fr-examen-civique-purchase-path";

export function isActivePostmockOffer(
  offer: ActivePostmockOffer | null | undefined,
  nowMs = Date.now(),
): offer is ActivePostmockOffer {
  if (!offer?.token || !offer.expiresAt) return false;
  return Date.parse(offer.expiresAt) > nowMs;
}

/** Primary CTA on the exclusive post-mock offer card and matching results-screen buttons. */
export function postmockOfferPrimaryButtonLabel(mockSlug: string): string {
  const discounted = `$${POSTMOCK_OFFER_DISCOUNTED_PRICE_USD.toFixed(2)}`;
  if (isFrExamenCiviqueMockSlug(mockSlug)) {
    return `Débloquer Exam Pass — ${discounted} (25 % de réduction)`;
  }
  return `Unlock Exam Pass — ${discounted} (25% off)`;
}

/** Results-screen Exam Pass button copy when the 24h post-mock offer applies. */
export function postmockResultsExamPassButtonText(mockSlug: string): string {
  return postmockOfferPrimaryButtonLabel(mockSlug);
}

export function postmockResultsExamPassListPriceLabel(): string {
  return `$${POSTMOCK_OFFER_LIST_PRICE_USD}`;
}