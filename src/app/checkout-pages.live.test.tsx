import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import DeckPage from "@/app/decks/[slug]/page";
import { BankPassWall } from "@/components/mock-exams/bank-carousel";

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

async function checkout(url: string) {
  const response = await fetch(url, { redirect: "manual" });
  return { status: response.status, location: response.headers.get("location") ?? "" };
}

afterEach(() => {
  delete process.env.CATALOG_KEY;
});

describe("live checkout pages", () => {
  it("the Bank Pass button opens a $19 Gumroad checkout", async () => {
    const html = renderToStaticMarkup(
      <BankPassWall
        bankPassCheckoutUrl="https://pixidstudio.gumroad.com/l/uniprep-bank-pass?wanted=true"
        busy={false}
        deckForSale
        deckSlug="cfa-level-1-anki-deck"
        error={null}
        examSlug="cfa-level-1-readiness-check"
        licenseKey=""
        onBack={noop}
        onLicenseKey={noop}
        onUnlock={noop}
        useStripeCheckout={false}
      />,
    );
    const href = hrefs(html).find((value) => value.includes("gumroad.com"));
    if (!href) throw new Error("paywall has no checkout link");
    const page = await checkout(href);
    expect(page.status).toBe(302);
    expect(page.location).toContain("id=uniprep-bank-pass");
    expect(page.location).toContain("price=1900");
  });

  it("the catalog key button on the deck page opens a $23 Gumroad checkout", async () => {
    process.env.CATALOG_KEY = "on";
    const html = renderToStaticMarkup(
      await DeckPage({ params: Promise.resolve({ slug: "cfa-level-1-anki-deck" }) }),
    );
    const href = hrefs(html).find((value) => value.includes("uniprep-deck"));
    if (!href) throw new Error("deck page has no catalog checkout link");
    const page = await checkout(href);
    expect(page.status).toBe(302);
    expect(page.location).toContain("id=uniprep-deck");
    expect(page.location).toContain("price=2300");
  });
});
