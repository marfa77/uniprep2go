export const STRIPE_PENDING_CHECKOUT_SESSION_COOKIE = "uniprep_stripe_cs";
export const STRIPE_PENDING_CHECKOUT_SESSION_MAX_AGE = 60 * 60 * 2;

const PLACEHOLDER_VALUES = new Set([
  "{CHECKOUT_SESSION_ID}",
  "%7BCHECKOUT_SESSION_ID%7D",
  "",
]);

/** Stripe may return the literal placeholder on some $0 / promo completions. */
export function isPlaceholderCheckoutSessionId(value: string | undefined | null): boolean {
  if (value == null) return true;
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (PLACEHOLDER_VALUES.has(trimmed)) return true;
  if (trimmed.includes("CHECKOUT_SESSION_ID")) return true;
  return !trimmed.startsWith("cs_");
}

export function resolveCheckoutSessionId(
  querySessionId: string | undefined,
  cookieSessionId: string | undefined,
): string {
  if (!isPlaceholderCheckoutSessionId(querySessionId)) {
    return querySessionId!.trim();
  }
  if (cookieSessionId && !isPlaceholderCheckoutSessionId(cookieSessionId)) {
    return cookieSessionId.trim();
  }
  return querySessionId?.trim() ?? "";
}