import type { ActivePostmockOffer } from "./client";
import {
  POSTMOCK_OFFER_DISCOUNTED_PRICE_USD,
  POSTMOCK_OFFER_LIST_PRICE_USD,
} from "./constants";
import { examPassCheckoutButtonLabelForMock } from "@/lib/mock-exams/checkout-cta-labels";

export function isActivePostmockOffer(
  offer: ActivePostmockOffer | null | undefined,
  nowMs = Date.now(),
): offer is ActivePostmockOffer {
  if (!offer?.token || !offer.expiresAt) return false;
  return Date.parse(offer.expiresAt) > nowMs;
}

/** Results-screen Exam Pass button copy when the 24h post-mock offer applies. */
export function postmockResultsExamPassButtonText(mockSlug: string): string {
  const base = examPassCheckoutButtonLabelForMock(mockSlug);
  const discounted = `$${POSTMOCK_OFFER_DISCOUNTED_PRICE_USD.toFixed(2)}`;
  if (base.includes(`$${POSTMOCK_OFFER_LIST_PRICE_USD}`)) {
    return base.replace(`$${POSTMOCK_OFFER_LIST_PRICE_USD}`, discounted);
  }
  return `Get Exam Pass — ${discounted} · lifetime`;
}

export function postmockResultsExamPassListPriceLabel(): string {
  return `$${POSTMOCK_OFFER_LIST_PRICE_USD}`;
}