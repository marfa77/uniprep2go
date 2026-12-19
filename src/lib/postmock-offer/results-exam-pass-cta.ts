import type { ActivePostmockOffer } from "./client";
import type { MockStartDecision } from "@/lib/mock-exams/mock-pass-buyer";
import { formatExamPassListPriceDisplay } from "@/lib/exam-pass-checkout-pricing";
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

/** A free retake is still available, but it must not replace the purchase path. */
export function resultsExamPassCheckout(
  nextStart: MockStartDecision | "pending",
  hasActiveOffer: boolean,
  checkoutUrl: string,
): string | null {
  if (hasActiveOffer || (nextStart !== "free" && nextStart !== "paywall")) return null;
  return checkoutUrl;
}

/** Results-screen Exam Pass button copy when the 24h post-mock offer applies. */
export function postmockResultsExamPassButtonText(mockSlug: string): string {
  return postmockOfferPrimaryButtonLabel(mockSlug);
}

export function postmockResultsExamPassListPriceLabel(mockSlug?: string): string {
  if (mockSlug) {
    return formatExamPassListPriceDisplay({ examSlug: mockSlug });
  }
  return `$${POSTMOCK_OFFER_LIST_PRICE_USD}`;
}