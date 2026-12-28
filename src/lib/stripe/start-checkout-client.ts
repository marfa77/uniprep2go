import { attributionForStripeCheckoutBody } from "@/lib/attribution-client";
import { normalizeInternalStripeCheckoutHref } from "./checkout-href-client";
import { openStripeCheckout, type CheckoutStart } from "./embedded-checkout-client";
import { parseStripeCheckoutStartPath } from "./parse-checkout-start";

export async function postStripeCheckoutAndRedirect(checkoutPath: string): Promise<"closed" | "redirected"> {
  const normalized = normalizeInternalStripeCheckoutHref(checkoutPath) ?? checkoutPath;
  const parsed = parseStripeCheckoutStartPath(normalized);
  if (!parsed) {
    throw new Error("Invalid Stripe checkout path.");
  }

  return openStripeCheckout(async (embedded): Promise<CheckoutStart> => {
    const response = await fetch("/api/stripe/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...parsed,
        ...attributionForStripeCheckoutBody(),
        embedded,
      }),
      credentials: "same-origin",
    });

    const data = (await response.json().catch(() => ({}))) as {
      ok?: boolean;
      url?: string;
      clientSecret?: string;
      publishableKey?: string;
      message?: string;
    };

    if (!response.ok || !(data.url || data.clientSecret)) {
      const reason =
        typeof (data as { reason?: string }).reason === "string" ? (data as { reason: string }).reason : null;
      const message = data.message ?? "Could not start checkout.";
      const err = new Error(message) as Error & { status?: number; reason?: string };
      err.status = response.status;
      if (reason) err.reason = reason;
      throw err;
    }

    return data;
  });
}
