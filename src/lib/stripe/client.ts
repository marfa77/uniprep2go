import Stripe from "stripe";
import { stripeSecretKey } from "./config";

let stripeSingleton: Stripe | null = null;

/** Managed Payments requires 2025-03-31.basil or newer (not 2025-02-24.acacia). */
export const STRIPE_API_VERSION = "2025-03-31.basil" as const;

export function getStripe(): Stripe {
  const key = stripeSecretKey();
  if (!key) {
    throw new Error("STRIPE_SECRET_KEY is not configured");
  }
  if (!stripeSingleton) {
    stripeSingleton = new Stripe(key, {
      // Runtime must be >= 2025-03-31.basil for Managed Payments; types pin the npm default.
      apiVersion: STRIPE_API_VERSION as Stripe.LatestApiVersion,
      typescript: true,
    });
  }
  return stripeSingleton;
}