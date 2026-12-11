"use client";

import { InternalStripeCheckoutCta } from "@/components/checkout/internal-stripe-checkout-cta";
import { trackClarityMockCheckoutClickFromSource } from "@/lib/clarity-mock";
import { isInternalStripeCheckoutHref } from "@/lib/stripe/checkout-href-client";
import { trackFunnelEvent } from "@/components/funnel-tracker";

export function TrackedCheckoutLink({
  children,
  className,
  deckSlug,
  href,
  source,
}: Readonly<{
  children: React.ReactNode;
  className: string;
  deckSlug: string;
  href: string;
  source: string;
}>) {
  const stripeInternal = isInternalStripeCheckoutHref(href);
  if (stripeInternal) {
    return (
      <InternalStripeCheckoutCta
        checkoutPath={href}
        className={className}
        onActivate={() => {
          trackFunnelEvent({ name: "checkout_intent", deckSlug, source });
          trackFunnelEvent({ name: "checkout_click", deckSlug, source, destinationUrl: href });
          trackClarityMockCheckoutClickFromSource(source);
        }}
      >
        {children}
      </InternalStripeCheckoutCta>
    );
  }
  return (
    <a
      className={className}
      href={href}
      onClick={() => {
        trackFunnelEvent({ name: "checkout_intent", deckSlug, source });
        trackFunnelEvent({ name: "checkout_click", deckSlug, source, destinationUrl: href });
        trackClarityMockCheckoutClickFromSource(source);
      }}
      rel="noopener noreferrer"
      target="_blank"
    >
      {children}
    </a>
  );
}