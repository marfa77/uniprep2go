import type { StripeCheckoutKind } from "./config";

/** Build on-site Stripe checkout href — leaf helper (no deck catalog imports). */
export function stripeCheckoutStartPath(input: {
  kind: StripeCheckoutKind;
  deckSlug?: string;
  examSlug?: string;
  returnPath?: string;
}): string {
  const params = new URLSearchParams({ kind: input.kind });
  if (input.deckSlug) params.set("deckSlug", input.deckSlug);
  if (input.examSlug) params.set("examSlug", input.examSlug);
  if (input.returnPath) params.set("returnPath", input.returnPath);
  return `/api/stripe/checkout?${params.toString()}`;
}