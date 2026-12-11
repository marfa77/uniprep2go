import type { StripeCheckoutKind } from "./config";

/** Client-safe: parse Stripe checkout `kind` query param without pulling server fulfillment. */
export function parseCheckoutKind(raw: unknown): StripeCheckoutKind | null {
  const value = typeof raw === "string" ? raw.trim() : "";
  if (
    value === "exam_pass" ||
    value === "mock_pass" ||
    value === "bank_pass" ||
    value === "deck" ||
    value === "catalog_key"
  ) {
    return value;
  }
  return null;
}