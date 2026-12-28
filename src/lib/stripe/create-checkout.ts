import type Stripe from "stripe";
import { getStripe } from "./client";
import {
  STRIPE_INLINE_PRICE_PRODUCT_TAX_CODE,
  stripePriceIdForKind,
  stripePublishableKey,
  stripeUnitAmountCents,
  type StripeCheckoutKind,
} from "./config";
import type { ExamSku } from "@/lib/exam-sku";
import { examPassPdfSlug } from "@/lib/exam-pass-materials";
import { formatDeckCardCountLabel } from "@/lib/deck-card-count";
import {
  resolveExamSkuFromDeckSlug,
  resolveExamSkuFromExamSlug,
} from "@/lib/exam-sku";
import { isFlandersMoDeckSlug } from "@/lib/flanders-mo-purchase-path";
import { getDeckBySlug } from "@/lib/decks";
import { attributionStripeMetadata, type AttributionFields } from "@/lib/attribution-fields";
import {
  isStripeIdempotencyError,
  newCheckoutAttemptNonce,
  stripeCheckoutIdempotencyKey,
} from "./idempotency";
import { stripeExamPassUnitAmountCents } from "@/lib/exam-pass-checkout-pricing";

function resolveExamSkuForCheckout(deckSlug?: string, examSlug?: string): ExamSku | null {
  return (
    (examSlug ? resolveExamSkuFromExamSlug(examSlug) : null) ??
    (deckSlug ? resolveExamSkuFromDeckSlug(deckSlug) : null)
  );
}

/** Stripe Checkout line item title for Exam Pass (inline price_data). */
export function stripeExamPassLineItemName(deckSlug?: string, examSlug?: string): string {
  const sku = resolveExamSkuForCheckout(deckSlug, examSlug);
  const short =
    sku?.productTitle.replace(/\s+Exam Pass$/i, "").trim() ||
    sku?.productTitle.trim() ||
    "This exam";
  return `Exam Pass — ${short} (lifetime)`;
}

/** Stripe Checkout line item description for Exam Pass (inline price_data). */
export function stripeExamPassLineItemDescription(deckSlug?: string, examSlug?: string): string {
  const sku = resolveExamSkuForCheckout(deckSlug, examSlug);
  const parts = [
    "Lifetime access for this exam on uniprep2go.study:",
    "unlimited full-length timed mocks and readiness checks,",
    "on-site question-bank flip mode,",
  ];
  if (sku?.deckSlug && examPassPdfSlug(sku.deckSlug)) {
    parts.push("and a ZIP download with the Anki deck (.apkg) and companion PDF.");
  } else if (sku?.hasDeck) {
    parts.push("downloadable Anki deck (.apkg) when included for this SKU.");
  } else {
    parts.push("mock and flip access (no separate deck file on this SKU).");
  }
  return parts.join(" ");
}

/** Display name on Checkout line items when `price_data` is used (dev / missing Price IDs). */
export function stripeCheckoutProductDisplayName(
  kind: StripeCheckoutKind,
  deckSlug?: string,
  examSlug?: string,
): string {
  if (kind === "exam_pass") {
    return stripeExamPassLineItemName(deckSlug, examSlug);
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
  const deck = deckSlug ? getDeckBySlug(deckSlug) : undefined;
  if (deck) {
    return `${deck.title} (${deck.format} download)`;
  }
  return `UniPrep2Go deck: ${deckSlug ?? "download"}`;
}

function stripeInlinePriceProductData(input: {
  kind: StripeCheckoutKind;
  deckSlug?: string;
  examSlug?: string;
}): Stripe.Checkout.SessionCreateParams.LineItem.PriceData.ProductData {
  if (input.kind === "exam_pass") {
    return {
      name: stripeExamPassLineItemName(input.deckSlug, input.examSlug),
      description: stripeExamPassLineItemDescription(input.deckSlug, input.examSlug),
      tax_code: STRIPE_INLINE_PRICE_PRODUCT_TAX_CODE,
    };
  }
  return {
    name: stripeCheckoutProductDisplayName(input.kind, input.deckSlug, input.examSlug),
    tax_code: STRIPE_INLINE_PRICE_PRODUCT_TAX_CODE,
  };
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
  postmockOfferToken?: string;
  embedded?: boolean;
}): Stripe.Checkout.SessionCreateParams {
  const origin = input.checkoutOrigin.replace(/\/$/, "");
  const completeUrl = `${origin}/checkout/complete?session_id={CHECKOUT_SESSION_ID}`;
  const cancelPath = normalizeCheckoutReturnPath(input.returnPath);
  const metadata: Record<string, string> = {
    kind: input.kind,
    return_path: input.returnPath,
    checkout_origin: origin,
    ...attributionStripeMetadata(input.attribution ?? {}),
  };
  if (input.deckSlug) metadata.deck_slug = input.deckSlug;
  if (input.examSlug) metadata.exam_slug = input.examSlug;
  if (input.postmockOfferToken) metadata.postmock_offer_token = input.postmockOfferToken;

  const postmockInlinePrice =
    input.kind === "exam_pass" && Boolean(input.postmockOfferToken);

  const priceId = stripePriceIdForKind(input.kind);
  const inlineAmount =
    input.kind === "exam_pass"
      ? stripeExamPassUnitAmountCents({
          kind: "exam_pass",
          examSlug: input.examSlug,
          deckSlug: input.deckSlug,
          postmockOffer: postmockInlinePrice,
        })
      : { currency: "usd" as const, unitAmount: stripeUnitAmountCents(input.kind) };

  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = priceId
    ? [{ price: priceId, quantity: 1 }]
    : [
        {
          price_data: {
            currency: inlineAmount.currency,
            unit_amount: inlineAmount.unitAmount,
            tax_behavior: "inclusive",
            product_data: stripeInlinePriceProductData({
              kind: input.kind,
              deckSlug: input.deckSlug,
              examSlug: input.examSlug,
            }),
          },
          quantity: 1,
        },
      ];

  return {
    mode: "payment",
    line_items: lineItems,
    // "embedded" is the name of this mode in our pinned API version.
    ...(input.embedded
      ? { ui_mode: "embedded" as const, return_url: completeUrl }
      : { success_url: completeUrl, cancel_url: `${origin}${cancelPath}` }),
    allow_promotion_codes: input.kind !== "exam_pass" || !postmockInlinePrice,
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
  postmockOfferToken?: string;
  /** Pay in a window over our page. Needs a publishable key. */
  embedded?: boolean;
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
    if (input.embedded) {
      console.error("[stripe/checkout] embedded session failed, using the hosted page", error);
      return createStripeCheckoutSession({ ...input, embedded: false });
    }
    throw error;
  }
}

/** The part of a session the browser needs to open it. Null when Stripe returned neither way in. */
export function checkoutStartPayload(session: Stripe.Checkout.Session) {
  const publishableKey = stripePublishableKey();
  if (session.client_secret && publishableKey) {
    return { clientSecret: session.client_secret, publishableKey, sessionId: session.id };
  }
  return session.url ? { url: session.url, sessionId: session.id } : null;
}
