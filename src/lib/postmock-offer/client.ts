import { attributionForStripeCheckoutBody } from "@/lib/attribution-client";
import { waitForBeginCheckoutConversion } from "@/lib/gtag";
import type { PostmockOfferClientPayload } from "./create-after-grade";

export type ActivePostmockOffer = PostmockOfferClientPayload & {
  emailSent?: boolean;
};

export async function postPostmockOfferCheckout(token: string, input: { attemptSeed?: string }): Promise<string> {
  const { getOrCreateVisitorId } = await import("@/lib/visitor-id");
  const response = await fetch(`/api/postmock-offer/${encodeURIComponent(token)}/checkout`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      visitorId: getOrCreateVisitorId(),
      attemptSeed: input.attemptSeed,
      ...attributionForStripeCheckoutBody(),
    }),
    credentials: "same-origin",
  });
  const data = (await response.json().catch(() => ({}))) as { ok?: boolean; url?: string; message?: string };
  if (!response.ok || !data.url) {
    throw new Error(data.message ?? "Could not start checkout.");
  }
  await waitForBeginCheckoutConversion();
  return data.url;
}

export async function postPostmockOfferEmail(
  token: string,
  email: string,
  attemptSeed?: string,
): Promise<void> {
  const { getOrCreateVisitorId } = await import("@/lib/visitor-id");
  const response = await fetch(`/api/postmock-offer/${encodeURIComponent(token)}/email`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email,
      visitorId: getOrCreateVisitorId(),
      attemptSeed,
    }),
  });
  const data = (await response.json().catch(() => ({}))) as { ok?: boolean; message?: string };
  if (!response.ok || !data.ok) {
    throw new Error(data.message ?? "Could not send email.");
  }
}
