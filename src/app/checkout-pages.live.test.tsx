import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import DeckPage from "@/app/decks/[slug]/page";
import { BankPassWall } from "@/components/mock-exams/bank-carousel";
import { legacyCheckoutHost } from "@/lib/test-forbidden-checkout-host";

vi.mock("next/image", () => ({
  default: ({ alt, src }: { alt?: string; src?: string }) => <img alt={alt ?? ""} src={src ?? ""} />,
}));

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("not found");
  },
  usePathname: () => "/",
  useRouter: () => ({ push: () => undefined }),
  useSearchParams: () => new URLSearchParams(),
}));

const noop = () => undefined;

function hrefs(html: string) {
  return [...html.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);
}

afterEach(() => {
  delete process.env.CATALOG_KEY;
});

describe("live checkout pages", () => {
  it("the Bank Pass button does not expose a crawlable GET checkout href", async () => {
    const stripeHref = "/api/stripe/checkout?kind=bank_pass&returnPath=%2Fmock-exams%2Fcfa-level-1-readiness-check%2Fcards";
    const html = renderToStaticMarkup(
      <BankPassWall
        bankPassCheckoutUrl={stripeHref}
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
    expect(html).not.toContain(legacyCheckoutHost());
  });

  it("the catalog key button on the deck page avoids crawlable GET checkout hrefs", async () => {
    process.env.CATALOG_KEY = "on";
    const html = renderToStaticMarkup(
      await DeckPage({ params: Promise.resolve({ slug: "cfa-level-1-anki-deck" }) }),
    );
    expect(hrefs(html).some((value) => value.includes("kind=catalog_key"))).toBe(false);
    expect(html).not.toContain(legacyCheckoutHost());
  });
});
