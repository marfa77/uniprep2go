import { createHash } from "crypto";
import type { StripeCheckoutKind } from "./config";

/** Stable fingerprint for Stripe Idempotency-Key header (params must match checkout create). */
export function stripeCheckoutIdempotencyKey(input: {
  kind: StripeCheckoutKind;
  deckSlug?: string;
  returnPath?: string;
  customerEmail?: string;
}): string {
  const payload = JSON.stringify({
    kind: input.kind,
    deckSlug: input.deckSlug ?? "",
    returnPath: input.returnPath ?? "/",
    customerEmail: input.customerEmail?.trim().toLowerCase() ?? "",
  });
  return createHash("sha256").update(payload).digest("hex").slice(0, 32);
}