import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { legacyCheckoutHost } from "@/lib/test-forbidden-checkout-host";
import { MockPassPaywall } from "./mock-pass-paywall";

function hrefs(html: string) {
  return [...html.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);
}

const noop = () => undefined;

describe("MockPassPaywall server props", () => {
  it("uses a POST checkout button instead of a crawlable stripe href", () => {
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
    expect(hrefs(html).some((value) => value.includes("/api/stripe/checkout"))).toBe(false);
    expect(html).not.toContain(legacyCheckoutHost());
    expect(html).toContain("Have a key?");
    expect(html).toContain("Get Exam Pass — $25 · lifetime");
    expect(html).not.toContain("Stripe checkout");
  });

});