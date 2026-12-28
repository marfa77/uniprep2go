import { isValidBuyerEmail, normalizeBuyerEmail } from "@/lib/buyer/normalize-email";
import { pickAttributionPayload, type AttributionFields } from "@/lib/attribution-fields";
import { resolveRequestOrigin } from "@/lib/stripe/checkout-origin";
import { checkoutStartPayload, createStripeCheckoutSession } from "@/lib/stripe/create-checkout";
import { isStripeConfigured, stripePublishableKey } from "@/lib/stripe/config";
import { isStripePayments } from "@/lib/payments-provider";
import {
  assertPostmockOfferAccess,
  markPostmockOfferEmailSent,
  postmockOfferIsValid,
  readPostmockOffer,
} from "./store";
import { sendPostmockOfferEmail } from "./email";
import { isPostmockOfferConfigured } from "./config";
import { isPostmockOfferEmailSuppressed } from "./email-suppression";
import type { PostmockOfferAccessMode } from "./store";

export async function loadValidPostmockOffer(token: string) {
  if (!isPostmockOfferConfigured()) return null;
  const record = await readPostmockOffer(token);
  return postmockOfferIsValid(record) ? record : null;
}

type OfferAccessInput = {
  visitorId?: string;
  attemptSeed?: string;
  accessMode?: PostmockOfferAccessMode;
};

export async function startPostmockOfferCheckout(input: {
  request: Request;
  token: string;
  visitorId?: string;
  attemptSeed?: string;
  accessMode?: PostmockOfferAccessMode;
  email?: string;
  attribution?: AttributionFields & { visitorId?: string };
  embedded?: boolean;
}) {
  if (!isStripePayments() || !isStripeConfigured() || !isPostmockOfferConfigured()) {
    return { ok: false as const, status: 503, message: "Checkout is not available." };
  }

  const record = await readPostmockOffer(input.token);
  if (!record || !postmockOfferIsValid(record)) {
    return { ok: false as const, status: 400, message: "This offer is no longer available." };
  }
  const access = assertPostmockOfferAccess(record, {
    visitorId: input.visitorId,
    attemptSeed: input.attemptSeed,
    accessMode: input.accessMode,
  });
  if (!access.ok) {
    return { ok: false as const, status: 400, message: "This offer is no longer available." };
  }

  const checkoutOrigin = resolveRequestOrigin(input.request);

  try {
    const session = await createStripeCheckoutSession({
      kind: "exam_pass",
      examSlug: record.examSlug,
      deckSlug: record.deckSlug,
      returnPath: `/mock-exams/${record.examSlug}`,
      customerEmail: input.email?.trim(),
      checkoutOrigin,
      attribution: input.attribution,
      postmockOfferToken: record.token,
      embedded: input.embedded === true && stripePublishableKey() !== null,
    });
    const start = checkoutStartPayload(session);
    if (!start) {
      return { ok: false as const, status: 502, message: "Stripe did not return a checkout URL." };
    }
    return { ok: true as const, ...start };
  } catch (error) {
    console.error("[postmock-offer/checkout] failed", error);
    return { ok: false as const, status: 500, message: "Could not start checkout." };
  }
}

export async function emailPostmockOffer(input: {
  request: Request;
  token: string;
  email: string;
} & OfferAccessInput) {
  if (!isPostmockOfferConfigured()) {
    return { ok: false as const, status: 404, message: "Offer not available." };
  }

  const normalized = normalizeBuyerEmail(input.email);
  if (!isValidBuyerEmail(input.email)) {
    return { ok: false as const, status: 400, message: "Enter a valid email." };
  }

  const record = await readPostmockOffer(input.token);
  if (!record || !postmockOfferIsValid(record)) {
    return { ok: false as const, status: 400, message: "This offer is no longer available." };
  }
  const access = assertPostmockOfferAccess(record, {
    visitorId: input.visitorId,
    attemptSeed: input.attemptSeed,
    accessMode: input.accessMode,
  });
  if (!access.ok) {
    return { ok: false as const, status: 400, message: "This offer is no longer available." };
  }
  if (await isPostmockOfferEmailSuppressed(normalized)) {
    return {
      ok: false as const,
      status: 403,
      message: "Offer emails are turned off for this address.",
    };
  }
  if (record.emailSentAt) {
    return { ok: false as const, status: 429, message: "We already sent this offer to your email." };
  }

  const sent = await sendPostmockOfferEmail({
    email: normalized,
    offer: record,
    origin: resolveRequestOrigin(input.request),
  });
  if (!sent) {
    return { ok: false as const, status: 503, message: "Could not send email right now." };
  }
  await markPostmockOfferEmailSent(record.token, normalized);
  return { ok: true as const };
}

export function parsePostmockOfferBody(body: unknown): OfferAccessInput & {
  email?: string;
  attribution: AttributionFields & { visitorId?: string };
} {
  const raw = body && typeof body === "object" && !Array.isArray(body) ? (body as Record<string, unknown>) : {};
  const visitorId = typeof raw.visitorId === "string" ? raw.visitorId.trim() : undefined;
  const attemptSeed = typeof raw.attemptSeed === "string" ? raw.attemptSeed.trim() : undefined;
  const email = typeof raw.email === "string" ? raw.email.trim() : undefined;
  const accessMode: PostmockOfferAccessMode | undefined =
    raw.accessMode === "reclaim" || raw.reclaim === true ? "reclaim" : undefined;
  return {
    visitorId,
    attemptSeed,
    accessMode,
    email,
    attribution: pickAttributionPayload({ ...raw, visitorId }),
  };
}