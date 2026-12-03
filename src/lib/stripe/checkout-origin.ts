import type Stripe from "stripe";
import { stripePublicSiteUrl } from "./config";

/** Origin of the deployment handling this request (preview or production). */
export function resolveRequestOrigin(request: Request): string {
  const proto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() || "https";
  const host =
    request.headers.get("x-forwarded-host")?.split(",")[0]?.trim() ||
    request.headers.get("host")?.split(",")[0]?.trim();
  if (host) {
    return `${proto}://${host}`.replace(/\/$/, "");
  }
  return stripePublicSiteUrl();
}

export function checkoutOriginFromSession(session: { metadata?: Stripe.Metadata | null }): string | null {
  const raw = session.metadata?.checkout_origin?.trim();
  if (!raw) return null;
  return raw.startsWith("http") ? raw.replace(/\/$/, "") : null;
}