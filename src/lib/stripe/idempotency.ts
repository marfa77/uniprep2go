import { createHash, randomBytes } from "crypto";
import type Stripe from "stripe";
import type { StripeCheckoutKind } from "./config";

export function newCheckoutAttemptNonce(): string {
  return randomBytes(16).toString("hex");
}

/** Fingerprint for Stripe Idempotency-Key — includes a per-attempt nonce so anonymous retries do not reuse one session for 24h. */
export function stripeCheckoutIdempotencyKey(input: {
  kind: StripeCheckoutKind;
  deckSlug?: string;
  examSlug?: string;
  returnPath?: string;
  customerEmail?: string;
  attemptNonce: string;
}): string {
  const payload = JSON.stringify({
    kind: input.kind,
    deckSlug: input.deckSlug ?? "",
    examSlug: input.examSlug ?? "",
    returnPath: input.returnPath ?? "/",
    customerEmail: input.customerEmail?.trim().toLowerCase() ?? "",
    attemptNonce: input.attemptNonce,
  });
  return createHash("sha256").update(payload).digest("hex").slice(0, 32);
}

export function isStripeIdempotencyError(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const stripeError = error as Stripe.errors.StripeError;
  return stripeError.type === "StripeIdempotencyError" || stripeError.code === "idempotency_key_in_use";
}