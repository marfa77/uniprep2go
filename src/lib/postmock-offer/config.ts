export function postmockStripeCouponId(): string | null {
  const id = process.env.STRIPE_POSTMOCK_COUPON_ID?.trim();
  return id || null;
}

/** Offer UI + server creation only when the Stripe coupon is configured. */
export function isPostmockOfferConfigured(): boolean {
  return Boolean(postmockStripeCouponId());
}