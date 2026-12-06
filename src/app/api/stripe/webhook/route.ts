import Stripe from "stripe";
import { getStripe } from "@/lib/stripe/client";
import { stripeWebhookSecret } from "@/lib/stripe/config";
import { fulfillCheckoutSession } from "@/lib/stripe/fulfillment";
import { recordPurchaseFunnelEvent } from "@/lib/stripe/purchase-funnel-event";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const secret = stripeWebhookSecret();
  if (!secret) {
    return Response.json({ ok: false, error: "webhook_not_configured" }, { status: 503 });
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return Response.json({ ok: false, error: "missing_signature" }, { status: 400 });
  }

  const body = await request.text();
  let event: Stripe.Event;
  try {
    event = getStripe().webhooks.constructEvent(body, signature, secret);
  } catch (error) {
    console.error("[stripe/webhook] signature failed", error);
    return Response.json({ ok: false, error: "invalid_signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    let sessionFull = session;
    if (!session.payment_status) {
      try {
        sessionFull = await getStripe().checkout.sessions.retrieve(session.id);
      } catch (error) {
        console.error("[stripe/webhook] session retrieve failed", error);
      }
    }
    const result = await fulfillCheckoutSession(sessionFull);
    if (!result.ok) {
      console.warn("[stripe/webhook] fulfill skipped", session.id, result.reason);
    }
    try {
      await recordPurchaseFunnelEvent(sessionFull);
    } catch (error) {
      console.error("[stripe/webhook] purchase funnel log failed", error);
    }
    return Response.json({
      ok: true,
      received: true,
      sessionId: session.id,
      fulfilled: result.ok,
      alreadyFulfilled: result.ok ? result.alreadyFulfilled : undefined,
    });
  }

  return Response.json({ ok: true, received: true, ignored: event.type });
}