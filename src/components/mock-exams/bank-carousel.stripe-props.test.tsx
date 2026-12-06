import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { bankPassCheckoutButtonLabel } from "@/lib/mock-exams/checkout-cta-labels";
import { legacyCheckoutHost } from "@/lib/test-forbidden-checkout-host";
import { BankPassWall } from "./bank-carousel";

function hrefs(html: string) {
  return [...html.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);
}

const noop = () => undefined;

describe("BankPassWall server props", () => {
  it("uses a POST checkout button instead of a crawlable stripe href", () => {
    const stripeUrl =
      "/api/stripe/checkout?kind=exam_pass&examSlug=cfa-level-1-readiness-check&returnPath=%2Fmock-exams%2Fcfa-level-1-readiness-check%2Fcards";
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
    expect(hrefs(html).some((value) => value.includes("/api/stripe/checkout"))).toBe(false);
    expect(html).toContain(bankPassCheckoutButtonLabel);
    expect(html).not.toContain(legacyCheckoutHost());
  });
});