import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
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
    expect(html).not.toContain("gumroad.com");
    expect(html).toContain("Have an activation key?");
  });

  it("renders gumroad href when server passes gumroad links", () => {
    const gumroad = "https://pixidstudio.gumroad.com/l/uniprep-mock-pass?wanted=true";
    const html = renderToStaticMarkup(
      <MockPassPaywall
        bankCarouselHref={null}
        deckSlug="cfa-level-1-anki-deck"
        freeAttempt={null}
        mockPassCheckoutUrl={gumroad}
        mockSlug="cfa-level-1-readiness-check"
        onRedeemed={noop}
        passExhausted={false}
        placement="landing"
        useStripeCheckout={false}
      />,
    );
    expect(html).toContain(gumroad);
  });
});