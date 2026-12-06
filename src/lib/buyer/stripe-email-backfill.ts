import { getStripe } from "@/lib/stripe/client";
import { isStripeConfigured } from "@/lib/stripe/config";
import { fulfillCheckoutSession, isCheckoutSessionPaid } from "@/lib/stripe/fulfillment";
import { normalizeBuyerEmail } from "./normalize-email";

const BACKFILL_LIMIT = 25;

function escapeStripeSearchEmail(email: string): string {
  return email.replace(/'/g, "\\'");
}

/**
 * Best-effort: index purchases fulfilled before email indexing existed.
 * Uses Stripe Checkout Session search when the API key is configured.
 */
export async function backfillStripePurchasesForEmail(email: string): Promise<void> {
  if (!isStripeConfigured()) return;
  const normalized = normalizeBuyerEmail(email);
  if (!normalized) return;

  try {
    const stripe = getStripe();
    const query = `customer_details.email:'${escapeStripeSearchEmail(normalized)}' AND status:'complete'`;
    const search = (
      stripe.checkout.sessions as unknown as {
        search?: (args: { query: string; limit: number }) => Promise<{ data: import("stripe").Stripe.Checkout.Session[] }>;
      }
    ).search;
    if (!search) return;
    const result = await search({
      query,
      limit: BACKFILL_LIMIT,
    });

    for (const session of result.data) {
      if (!isCheckoutSessionPaid(session)) continue;
      await fulfillCheckoutSession(session);
    }
  } catch (error) {
    console.warn("[buyer] stripe email backfill skipped", error);
  }
}