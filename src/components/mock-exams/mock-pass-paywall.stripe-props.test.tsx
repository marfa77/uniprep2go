import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { legacyCheckoutHost } from "@/lib/test-forbidden-checkout-host";
import { MockPassPaywall } from "./mock-pass-paywall";

const noop = () => undefined;

describe("MockPassPaywall server props", () => {
  it("renders stripe checkout href when server passes stripe links", () => {
    const stripeUrl =
      "/api/stripe/checkout?kind=mock_pass&returnPath=%2Fmock-exams%2Fcfa-level-1-readiness-check";
    const html = renderToStaticMarkup(
      <MockPassPaywall
        bankCarouselHref={null}
        deckSlug="cfa-level-1-anki-deck"
        freeAttempt={null}
        mockPassCheckoutUrl={stripeUrl}
        mockSlug="cfa-level-1-readiness-check"
        onRedeemed={noop}
        passExhausted={false}
        placement="landing"
        useStripeCheckout
      />,
    );
    expect(html).toContain("/api/stripe/checkout?kind=mock_pass");
    expect(html).not.toContain(legacyCheckoutHost());
    expect(html).toContain("Have a key?");
    expect(html).toContain("Get Mock Pass — $19 · lifetime");
    expect(html).not.toContain("Stripe checkout");
  });

});