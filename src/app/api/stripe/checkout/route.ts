import { cookies } from "next/headers";
import { isStripePayments } from "@/lib/payments-provider";
import { resolveRequestOrigin } from "@/lib/stripe/checkout-origin";
import { isStripeConfigured, type StripeCheckoutKind } from "@/lib/stripe/config";
import { createStripeCheckoutSession } from "@/lib/stripe/create-checkout";
import { parseCheckoutKind } from "@/lib/stripe/fulfillment";
import {
  STRIPE_PENDING_CHECKOUT_SESSION_COOKIE,
  STRIPE_PENDING_CHECKOUT_SESSION_MAX_AGE,
} from "@/lib/stripe/session-cookie";

async function rememberPendingCheckoutSession(sessionId: string) {
  const jar = await cookies();
  jar.set(STRIPE_PENDING_CHECKOUT_SESSION_COOKIE, sessionId, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: STRIPE_PENDING_CHECKOUT_SESSION_MAX_AGE,
  });
}

export const dynamic = "force-dynamic";

function badRequest(message: string) {
  return Response.json({ ok: false, message }, { status: 400 });
}

/** GET redirects the browser to Stripe Checkout (linked from deck/mock CTAs). */
export async function GET(request: Request) {
  if (!isStripePayments()) {
    return Response.json({ ok: false, message: "Stripe checkout is not enabled." }, { status: 404 });
  }
  if (!isStripeConfigured()) {
    return Response.json({ ok: false, message: "Stripe is not configured." }, { status: 503 });
  }

  const url = new URL(request.url);
  const kind = parseCheckoutKind(url.searchParams.get("kind"));
  if (!kind) {
    return badRequest("Missing or invalid checkout kind.");
  }

  const deckSlug = url.searchParams.get("deckSlug")?.trim() || undefined;
  const returnPath = url.searchParams.get("returnPath")?.trim() || undefined;
  const customerEmail = url.searchParams.get("email")?.trim() || undefined;

  if ((kind === "deck" || kind === "catalog_key") && !deckSlug) {
    return badRequest("deckSlug is required for deck checkout.");
  }

  try {
    const checkoutOrigin = resolveRequestOrigin(request);
    const session = await createStripeCheckoutSession({
      kind: kind as StripeCheckoutKind,
      deckSlug,
      returnPath,
      customerEmail,
      checkoutOrigin,
    });
    if (!session.url) {
      return Response.json({ ok: false, message: "Stripe did not return a checkout URL." }, { status: 502 });
    }
    await rememberPendingCheckoutSession(session.id);
    return Response.redirect(session.url, 303);
  } catch (error) {
    console.error("[stripe/checkout] create failed", error);
    return Response.json({ ok: false, message: "Could not start checkout." }, { status: 500 });
  }
}

/** POST returns JSON { url } for programmatic starts. */
export async function POST(request: Request) {
  if (!isStripePayments()) {
    return Response.json({ ok: false, message: "Stripe checkout is not enabled." }, { status: 404 });
  }
  if (!isStripeConfigured()) {
    return Response.json({ ok: false, message: "Stripe is not configured." }, { status: 503 });
  }

  const body = (await request.json().catch(() => ({}))) as {
    kind?: unknown;
    deckSlug?: unknown;
    returnPath?: unknown;
    email?: unknown;
  };
  const kind = parseCheckoutKind(body.kind);
  if (!kind) return badRequest("Missing or invalid checkout kind.");

  const deckSlug = typeof body.deckSlug === "string" ? body.deckSlug.trim() : undefined;
  const returnPath = typeof body.returnPath === "string" ? body.returnPath.trim() : undefined;
  const customerEmail = typeof body.email === "string" ? body.email.trim() : undefined;

  if ((kind === "deck" || kind === "catalog_key") && !deckSlug) {
    return badRequest("deckSlug is required for deck checkout.");
  }

  try {
    const checkoutOrigin = resolveRequestOrigin(request);
    const session = await createStripeCheckoutSession({
      kind: kind as StripeCheckoutKind,
      deckSlug,
      returnPath,
      customerEmail,
      checkoutOrigin,
    });
    await rememberPendingCheckoutSession(session.id);
    return Response.json({ ok: true, url: session.url, sessionId: session.id });
  } catch (error) {
    console.error("[stripe/checkout] post failed", error);
    return Response.json({ ok: false, message: "Could not start checkout." }, { status: 500 });
  }
}