import { StripeCheckoutComplete } from "@/components/checkout/stripe-checkout-complete";

type PageProps = {
  searchParams: Promise<{ session_id?: string }>;
};

export default async function CheckoutCompletePage({ searchParams }: PageProps) {
  const params = await searchParams;
  const sessionId = params.session_id?.trim() ?? "";

  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      {!sessionId ? (
        <p className="text-sm text-[#4f493e]">Missing checkout session. Return to the product page and try again.</p>
      ) : (
        <StripeCheckoutComplete sessionId={sessionId} />
      )}
    </main>
  );
}