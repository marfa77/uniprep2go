import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { legacyCheckoutHost } from "@/lib/test-forbidden-checkout-host";
import { BankPassWall } from "./bank-carousel";

const noop = () => undefined;

describe("BankPassWall server props", () => {
  it("renders stripe checkout href when server passes stripe links", () => {
    const stripeUrl =
      "/api/stripe/checkout?kind=bank_pass&returnPath=%2Fmock-exams%2Fcfa-level-1-readiness-check%2Fcards";
    const html = renderToStaticMarkup(
      <BankPassWall
        bankPassCheckoutUrl={stripeUrl}
        busy={false}
        deckForSale
        deckSlug="cfa-level-1-anki-deck"
        error={null}
        examSlug="cfa-level-1-readiness-check"
        licenseKey=""
        onBack={noop}
        onLicenseKey={noop}
        onUnlock={noop}
        useStripeCheckout
      />,
    );
    expect(html).toContain("/api/stripe/checkout?kind=bank_pass");
    expect(html).not.toContain(legacyCheckoutHost());
  });
});