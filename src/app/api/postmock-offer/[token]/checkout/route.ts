import { applyStripeApiRobotsHeaders, stripeApiJson } from "@/lib/stripe/api-robots";
import {
  parsePostmockOfferBody,
  startPostmockOfferCheckout,
} from "@/lib/postmock-offer/server-handlers";
import {
  STRIPE_PENDING_CHECKOUT_SESSION_COOKIE,
  STRIPE_PENDING_CHECKOUT_SESSION_MAX_AGE,
} from "@/lib/stripe/session-cookie";

export const dynamic = "force-dynamic";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ token: string }> },
) {
  const { token } = await params;
  const raw = (await request.json().catch(() => ({}))) as { embedded?: unknown };
  const body = parsePostmockOfferBody(raw);
  const result = await startPostmockOfferCheckout({
    request,
    token,
    visitorId: body.visitorId,
    attemptSeed: body.attemptSeed,
    accessMode: body.accessMode,
    email: body.email,
    attribution: body.attribution,
    embedded: raw?.embedded === true,
  });
  if (!result.ok) {
    return stripeApiJson({ ok: false, message: result.message }, { status: result.status });
  }
  const json = stripeApiJson(result);
  try {
    json.headers.append(
      "Set-Cookie",
      `${STRIPE_PENDING_CHECKOUT_SESSION_COOKIE}=${encodeURIComponent(result.sessionId)}; Path=/; Max-Age=${STRIPE_PENDING_CHECKOUT_SESSION_MAX_AGE}; HttpOnly; SameSite=Lax${process.env.NODE_ENV === "production" ? "; Secure" : ""}`,
    );
  } catch {
    /* non-fatal */
  }
  applyStripeApiRobotsHeaders(json.headers);
  return json;
}