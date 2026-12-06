import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { getCatalogDeckBySlug } from "@/lib/decks";
import { getPricedDeckBySlug } from "@/lib/checkout-pricing";
import { offerCatalogKey } from "@/lib/catalog-key";
import { publicDeckCheckoutPath } from "@/lib/public-buy-surfaces";
import { BankPassWall } from "@/components/mock-exams/bank-carousel";
import { legacyCheckoutHost } from "@/lib/test-forbidden-checkout-host";

vi.mock("@/lib/exam-sku-access", () => ({
  snapshotExamSkuAccess: async () => ({
    examSlug: "series-7-readiness-check",
    examPassActive: false,
    mockUnlocked: false,
    bankUnlocked: false,
    deckPurchased: false,
    skuFullyOwned: false,
    showExamPassCheckout: true,
    partialLegacyNote: null,
  }),
}));

vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: () => undefined,
    set: () => undefined,
    delete: () => undefined,
  }),
}));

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
  delete process.env.PAYMENTS_PROVIDER;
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

  it("does not merchandise catalog-key checkout on storefront decks", () => {
    process.env.CATALOG_KEY = "on";
    const deck = getCatalogDeckBySlug("cfa-level-1-anki-deck");
    if (deck?.status !== "available") throw new Error("cfa deck missing");
    expect(offerCatalogKey(deck)).toBeNull();
    expect(publicDeckCheckoutPath(deck)).not.toContain("kind=catalog_key");
  });

  it("uses POST-style exam_pass checkout paths for Series 7", async () => {
    process.env.PAYMENTS_PROVIDER = "stripe";
    const deck = await getPricedDeckBySlug("series-7-anki-deck");
    expect(deck).toBeTruthy();
    const path = publicDeckCheckoutPath(deck!);
    expect(path).toContain("kind=exam_pass");
    expect(path).not.toContain(`${legacyCheckoutHost()}`);
    expect(path).not.toContain("kind=catalog_key");
  });
});
