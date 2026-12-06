import { attributionForStripeCheckoutBody } from "@/lib/attribution-client";
import { waitForBeginCheckoutConversion } from "@/lib/gtag";
import { normalizeInternalStripeCheckoutHref } from "./checkout-url";
import { parseStripeCheckoutStartPath } from "./parse-checkout-start";

export async function postStripeCheckoutAndRedirect(checkoutPath: string): Promise<void> {
  const normalized = normalizeInternalStripeCheckoutHref(checkoutPath) ?? checkoutPath;
  const parsed = parseStripeCheckoutStartPath(normalized);
  if (!parsed) {
    throw new Error("Invalid Stripe checkout path.");
  }

  const response = await fetch("/api/stripe/checkout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...parsed,
      ...attributionForStripeCheckoutBody(),
    }),
    credentials: "same-origin",
  });

  const data = (await response.json().catch(() => ({}))) as {
    ok?: boolean;
    url?: string;
    message?: string;
  };

  if (!response.ok || !data.url) {
    throw new Error(data.message ?? "Could not start checkout.");
  }

  await waitForBeginCheckoutConversion();
  window.location.assign(data.url);
}