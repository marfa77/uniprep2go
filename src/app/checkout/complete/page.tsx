import { cookies } from "next/headers";
import { StripeCheckoutComplete } from "@/components/checkout/stripe-checkout-complete";
import {
  STRIPE_PENDING_CHECKOUT_SESSION_COOKIE,
  isPlaceholderCheckoutSessionId,
  resolveCheckoutSessionId,
} from "@/lib/stripe/session-cookie";

type PageProps = {
  searchParams: Promise<{ session_id?: string }>;
};

export default async function CheckoutCompletePage({ searchParams }: PageProps) {
  const params = await searchParams;
  const jar = await cookies();
  const sessionId = resolveCheckoutSessionId(
    params.session_id,
    jar.get(STRIPE_PENDING_CHECKOUT_SESSION_COOKIE)?.value,
  );

  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      {!sessionId || isPlaceholderCheckoutSessionId(sessionId) ? (
        <p className="text-sm text-[#4f493e]">
          Missing checkout session. If you just paid with a promo code, open the product page and start checkout again,
          or use the order link from email when available.
        </p>
      ) : (
        <StripeCheckoutComplete sessionId={sessionId} />
      )}
    </main>
  );
}