import type Stripe from "stripe";
import { getStripe } from "./client";
import { stripePriceIdForKind, stripeUnitAmountCents, type StripeCheckoutKind } from "./config";
import { formatDeckCardCountLabel } from "@/lib/deck-card-count";
import { resolveExamSkuFromDeckSlug, resolveExamSkuFromMockSlug } from "@/lib/exam-sku";
import { isFlandersMoDeckSlug } from "@/lib/flanders-mo-purchase-path";
import { attributionStripeMetadata, type AttributionFields } from "@/lib/attribution-fields";
import {
  isStripeIdempotencyError,
  newCheckoutAttemptNonce,
  stripeCheckoutIdempotencyKey,
} from "./idempotency";

/** Display name on Checkout line items when `price_data` is used (dev / missing Price IDs). */
export function stripeCheckoutProductDisplayName(
  kind: StripeCheckoutKind,
  deckSlug?: string,
  examSlug?: string,
): string {
  if (kind === "exam_pass") {
    const sku =
      (examSlug ? resolveExamSkuFromMockSlug(examSlug) : null) ??
      (deckSlug ? resolveExamSkuFromDeckSlug(deckSlug) : null);
    return sku?.productTitle ?? "UniPrep2Go Exam Pass";
  }
  if (kind === "mock_pass") {
    return "UniPrep2Go Mock Pass — unlimited full-length mocks (legacy)";
  }
  if (kind === "bank_pass") {
    return "UniPrep2Go Bank Pass (legacy)";
  }
  if (kind === "catalog_key") {
    return "UniPrep2Go catalog — all decks & PDFs";
  }
  if (deckSlug && isFlandersMoDeckSlug(deckSlug)) {
    const cards = formatDeckCardCountLabel(deckSlug, "Dutch") ?? "Anki";
    return `Belgium Flanders MO — ${cards} flashcards (.apkg)`;
  }
  return `UniPrep2Go deck: ${deckSlug ?? "download"}`;
}

/** Avoid `//` when returnPath is missing (was `/${"/"}`). */
export function normalizeCheckoutReturnPath(returnPath?: string): string {
  const raw = returnPath?.trim();
  if (!raw || raw === "/") return "/";
  return raw.startsWith("/") ? raw : `/${raw}`;
}

/** Builds Stripe Checkout session params (Price ID when configured, else inline price_data). */
export function buildStripeCheckoutSessionParams(input: {
  kind: StripeCheckoutKind;
  deckSlug?: string;
  examSlug?: string;
  returnPath: string;
  customerEmail?: string;
  checkoutOrigin: string;
  attribution?: AttributionFields & { visitorId?: string };
}): Stripe.Checkout.SessionCreateParams {
  const origin = input.checkoutOrigin.replace(/\/$/, "");
  const cancelPath = normalizeCheckoutReturnPath(input.returnPath);
  const metadata: Record<string, string> = {
    kind: input.kind,
    return_path: input.returnPath,
    checkout_origin: origin,
    ...attributionStripeMetadata(input.attribution ?? {}),
  };
  if (input.deckSlug) metadata.deck_slug = input.deckSlug;
  if (input.examSlug) metadata.exam_slug = input.examSlug;

  const priceId = stripePriceIdForKind(input.kind);
  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = priceId
    ? [{ price: priceId, quantity: 1 }]
    : [
        {
          price_data: {
            currency: "usd",
            unit_amount: stripeUnitAmountCents(input.kind),
            product_data: {
              name: stripeCheckoutProductDisplayName(input.kind, input.deckSlug, input.examSlug),
            },
          },
          quantity: 1,
        },
      ];

  return {
    mode: "payment",
    line_items: lineItems,
    success_url: `${origin}/checkout/complete?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}${cancelPath}`,
    allow_promotion_codes: true,
    customer_email: input.customerEmail,
    metadata,
    payment_intent_data: {
      metadata,
    },
  };
}

async function createSessionOnce(
  params: Stripe.Checkout.SessionCreateParams,
  requestOptions?: Stripe.RequestOptions,
): Promise<Stripe.Checkout.Session> {
  const stripe = getStripe();
  const session = await stripe.checkout.sessions.create(params, requestOptions);
  if (!session.url && session.status === "complete") {
    throw new Error("checkout_session_already_paid_without_url");
  }
  return session;
}

export async function createStripeCheckoutSession(input: {
  kind: StripeCheckoutKind;
  deckSlug?: string;
  examSlug?: string;
  returnPath?: string;
  customerEmail?: string;
  checkoutOrigin: string;
  attribution?: AttributionFields & { visitorId?: string };
}): Promise<Stripe.Checkout.Session> {
  const returnPath = normalizeCheckoutReturnPath(input.returnPath);
  const params = buildStripeCheckoutSessionParams({ ...input, returnPath });
  const attemptNonce = newCheckoutAttemptNonce();
  const idempotencyKey = stripeCheckoutIdempotencyKey({
    kind: input.kind,
    deckSlug: input.deckSlug,
    examSlug: input.examSlug,
    returnPath,
    customerEmail: input.customerEmail,
    attemptNonce,
  });

  try {
    return await createSessionOnce(params, { idempotencyKey });
  } catch (error) {
    if (isStripeIdempotencyError(error)) {
      console.warn("[stripe/checkout] idempotency conflict — retrying without idempotency key");
      return createSessionOnce(params);
    }
    throw error;
  }
}