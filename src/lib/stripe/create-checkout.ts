import type Stripe from "stripe";
import { getStripe } from "./client";
import {
  stripeCheckoutCancelUrl,
  stripeCheckoutSuccessUrl,
  stripePriceIdForKind,
  stripeUnitAmountCents,
  type StripeCheckoutKind,
} from "./config";
import { stripeCheckoutIdempotencyKey } from "./idempotency";

export async function createStripeCheckoutSession(input: {
  kind: StripeCheckoutKind;
  deckSlug?: string;
  returnPath?: string;
  customerEmail?: string;
}): Promise<Stripe.Checkout.Session> {
  const stripe = getStripe();
  const priceId = stripePriceIdForKind(input.kind);
  const returnPath = input.returnPath?.startsWith("/") ? input.returnPath : `/${input.returnPath ?? "/"}`;

  const metadata: Record<string, string> = { kind: input.kind };
  if (input.deckSlug) metadata.deck_slug = input.deckSlug;
  metadata.return_path = returnPath;

  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = priceId
    ? [{ price: priceId, quantity: 1 }]
    : [
        {
          price_data: {
            currency: "usd",
            unit_amount: stripeUnitAmountCents(input.kind),
            product_data: {
              name:
                input.kind === "mock_pass"
                  ? "UniPrep2Go Mock Pass"
                  : input.kind === "catalog_key"
                    ? "UniPrep2Go catalog — all decks & PDFs"
                    : `UniPrep2Go deck: ${input.deckSlug ?? "download"}`,
            },
          },
          quantity: 1,
        },
      ];

  const idempotencyKey = stripeCheckoutIdempotencyKey({
    kind: input.kind,
    deckSlug: input.deckSlug,
    returnPath,
    customerEmail: input.customerEmail,
  });

  return stripe.checkout.sessions.create(
    {
      mode: "payment",
      line_items: lineItems,
      success_url: stripeCheckoutSuccessUrl(),
      cancel_url: stripeCheckoutCancelUrl(returnPath),
      allow_promotion_codes: true,
      customer_email: input.customerEmail,
      metadata,
      payment_intent_data: {
        metadata,
      },
    },
    { idempotencyKey },
  );
}