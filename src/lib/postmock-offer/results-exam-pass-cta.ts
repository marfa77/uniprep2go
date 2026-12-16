import type { ActivePostmockOffer } from "./client";
import { POSTMOCK_OFFER_LIST_PRICE_USD } from "./constants";
import { postmockOfferPrimaryButtonLabel } from "@/lib/mock-exams/postmock-offer-labels";

export function isActivePostmockOffer(
  offer: ActivePostmockOffer | null | undefined,
  nowMs = Date.now(),
): offer is ActivePostmockOffer {
  if (!offer?.token || !offer.expiresAt) return false;
  return Date.parse(offer.expiresAt) > nowMs;
}

export { postmockOfferPrimaryButtonLabel } from "@/lib/mock-exams/postmock-offer-labels";

/** Results-screen Exam Pass button copy when the 24h post-mock offer applies. */
export function postmockResultsExamPassButtonText(mockSlug: string): string {
  return postmockOfferPrimaryButtonLabel(mockSlug);
}

export function postmockResultsExamPassListPriceLabel(): string {
  return `$${POSTMOCK_OFFER_LIST_PRICE_USD}`;
}