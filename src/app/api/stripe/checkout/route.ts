import { NextResponse } from "next/server";
import { isStripePayments } from "@/lib/payments-provider";
import { applyStripeApiRobotsHeaders, stripeApiJson } from "@/lib/stripe/api-robots";
import { resolveRequestOrigin } from "@/lib/stripe/checkout-origin";
import { isStripeConfigured, type StripeCheckoutKind } from "@/lib/stripe/config";
import { pickAttributionPayload } from "@/lib/attribution-fields";
import { createStripeCheckoutSession } from "@/lib/stripe/create-checkout";
import { parseCheckoutKind } from "@/lib/stripe/fulfillment";
import {
  resolveExamSkuFromDeckSlug,
  resolveExamSkuFromExamSlug,
} from "@/lib/exam-sku";
import {
  parseStripeCheckoutStartPath,
  stripeCheckoutFallbackPath,
} from "@/lib/stripe/parse-checkout-start";
import {
  STRIPE_PENDING_CHECKOUT_SESSION_COOKIE,
  STRIPE_PENDING_CHECKOUT_SESSION_MAX_AGE,
} from "@/lib/stripe/session-cookie";

export const dynamic = "force-dynamic";

function badRequest(message: string, reason?: string) {
  if (reason) {
    console.warn("[stripe/checkout] rejected", { reason, message });
  }
  return stripeApiJson({ ok: false, message, ...(reason ? { reason } : {}) }, { status: 400 });
}

/** GET must not create Stripe sessions (crawlers were opening ~140/day). Send users back to the product page. */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const parsed = parseStripeCheckoutStartPath(`${url.pathname}${url.search}`);
  const fallbackPath = parsed ? stripeCheckoutFallbackPath(parsed) : "/mock-exams";

  const origin = resolveRequestOrigin(request);
  const redirect = NextResponse.redirect(new URL(fallbackPath, origin), 303);
  applyStripeApiRobotsHeaders(redirect.headers);
  return redirect;
}

/** POST creates a Checkout session after a real click (JSON body from the site UI). */
export async function POST(request: Request) {
  if (!isStripePayments()) {
    return stripeApiJson({ ok: false, message: "Stripe checkout is not enabled." }, { status: 404 });
  }
  if (!isStripeConfigured()) {
    return stripeApiJson({ ok: false, message: "Stripe is not configured." }, { status: 503 });
  }

  const body = (await request.json().catch(() => ({}))) as {
    kind?: unknown;
    deckSlug?: unknown;
    examSlug?: unknown;
    returnPath?: unknown;
    email?: unknown;
    visitorId?: unknown;
    utmSource?: unknown;
    utmMedium?: unknown;
    utmCampaign?: unknown;
    utmTerm?: unknown;
    utmContent?: unknown;
    gclid?: unknown;
  };
  const kind = parseCheckoutKind(body.kind);
  if (!kind) return badRequest("Missing or invalid checkout kind.");

  const deckSlug = typeof body.deckSlug === "string" ? body.deckSlug.trim() : undefined;
  const examSlug = typeof body.examSlug === "string" ? body.examSlug.trim() : undefined;
  const returnPath = typeof body.returnPath === "string" ? body.returnPath.trim() : undefined;
  const customerEmail = typeof body.email === "string" ? body.email.trim() : undefined;

  if ((kind === "deck" || kind === "catalog_key") && !deckSlug) {
    return badRequest("deckSlug is required for deck checkout.");
  }
  if (kind === "exam_pass" && !examSlug && !deckSlug) {
    return badRequest(
      "examSlug or deckSlug is required for Exam Pass checkout.",
      "exam_pass_missing_slug",
    );
  }
  if (kind === "exam_pass") {
    const sku =
      (examSlug ? resolveExamSkuFromExamSlug(examSlug) : null) ??
      (deckSlug ? resolveExamSkuFromDeckSlug(deckSlug) : null);
    if (!sku) {
      return badRequest(
        "This exam is not available for Exam Pass checkout.",
        "exam_pass_unknown_sku",
      );
    }
  }

  try {
    const checkoutOrigin = resolveRequestOrigin(request);
    const attribution = pickAttributionPayload(body);
    const visitorId =
      typeof body.visitorId === "string" && body.visitorId.trim() ? body.visitorId.trim() : undefined;

    const session = await createStripeCheckoutSession({
      kind: kind as StripeCheckoutKind,
      deckSlug,
      examSlug,
      returnPath,
      customerEmail,
      checkoutOrigin,
      attribution: { ...attribution, visitorId },
    });
    if (!session.url) {
      return stripeApiJson({ ok: false, message: "Stripe did not return a checkout URL." }, { status: 502 });
    }

    const json = stripeApiJson({ ok: true, url: session.url, sessionId: session.id });
    try {
      json.headers.append(
        "Set-Cookie",
        `${STRIPE_PENDING_CHECKOUT_SESSION_COOKIE}=${encodeURIComponent(session.id)}; Path=/; Max-Age=${STRIPE_PENDING_CHECKOUT_SESSION_MAX_AGE}; HttpOnly; SameSite=Lax${process.env.NODE_ENV === "production" ? "; Secure" : ""}`,
      );
    } catch {
      /* non-fatal */
    }
    return json;
  } catch (error) {
    console.error("[stripe/checkout] post failed", error);
    return stripeApiJson({ ok: false, message: "Could not start checkout." }, { status: 500 });
  }
}