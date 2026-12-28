import { attributionForStripeCheckoutBody } from "@/lib/attribution-client";
import { openStripeCheckout, type CheckoutStart } from "@/lib/stripe/embedded-checkout-client";
import type { PostmockOfferClientPayload } from "./create-after-grade";

export type ActivePostmockOffer = PostmockOfferClientPayload & {
  emailSent?: boolean;
};

export async function postPostmockOfferCheckout(
  token: string,
  input: { attemptSeed?: string; reclaim?: boolean },
): Promise<"closed" | "redirected"> {
  const body: Record<string, unknown> = {
    ...attributionForStripeCheckoutBody(),
  };
  if (input.reclaim) {
    body.accessMode = "reclaim";
  } else {
    const { getOrCreateVisitorId } = await import("@/lib/visitor-id");
    body.visitorId = getOrCreateVisitorId();
    if (input.attemptSeed) body.attemptSeed = input.attemptSeed;
  }
  return openStripeCheckout(async (embedded) => {
    const response = await fetch(`/api/postmock-offer/${encodeURIComponent(token)}/checkout`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...body, embedded }),
      credentials: "same-origin",
    });
    const data = (await response.json().catch(() => ({}))) as CheckoutStart & { message?: string };
    if (!response.ok || !(data.url || data.clientSecret)) {
      throw new Error(data.message ?? "Could not start checkout.");
    }
    return data;
  });
}

export async function postPostmockOfferEmail(
  token: string,
  email: string,
  input?: { attemptSeed?: string; reclaim?: boolean },
): Promise<void> {
  const body: Record<string, unknown> = { email };
  if (input?.reclaim) {
    body.accessMode = "reclaim";
  } else {
    const { getOrCreateVisitorId } = await import("@/lib/visitor-id");
    body.visitorId = getOrCreateVisitorId();
    if (input?.attemptSeed) body.attemptSeed = input.attemptSeed;
  }
  const response = await fetch(`/api/postmock-offer/${encodeURIComponent(token)}/email`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = (await response.json().catch(() => ({}))) as { ok?: boolean; message?: string };
  if (!response.ok || !data.ok) {
    throw new Error(data.message ?? "Could not send email.");
  }
}
