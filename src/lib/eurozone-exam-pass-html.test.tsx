import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import gumroadCivic from "@/data/gumroad/civic-anki-decks.json";
import DeckPage from "@/app/decks/[slug]/page";
import MockExamPage from "@/app/mock-exams/[slug]/page";
import { EUROZONE_EXAM_PASS_EXAM_SLUGS } from "@/lib/exam-pass-checkout-pricing";
import { stripScriptsFromHtml } from "@/lib/eurozone-exam-pass-page-copy";

vi.mock("next/image", () => ({
  default: ({ alt, src }: { alt?: string; src?: string }) => <img alt={alt ?? ""} src={src ?? ""} />,
}));
vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("not found");
  },
  usePathname: () => "/",
  useRouter: () => ({ push: () => undefined, prefetch: () => undefined }),
  useSearchParams: () => new URLSearchParams(),
}));
vi.mock("next/headers", () => ({
  cookies: () =>
    Promise.resolve({
      get: () => undefined,
    }),
}));
vi.mock("@/lib/exam-sku-access", () => ({
  snapshotExamSkuAccess: async () => ({ examPassActive: false }),
}));
vi.mock("@/components/site-header", () => ({
  SiteHeader: ({ cta }: { cta?: { href: string; label: string } }) => (
    <header id="site-header-mock">
      {cta ? (
        <a href={cta.href} id="header-cta">
          {cta.label}
        </a>
      ) : null}
    </header>
  ),
}));
vi.mock("@/lib/use-analytics-consent-state", () => ({
  useAnalyticsConsentState: () => ({
    storedConsent: null,
    analyticsGranted: false,
    scriptsAllowed: true,
  }),
}));
vi.mock("@/lib/mock-exams/client-access", () => ({
  fetchClientProductAccess: async () => ({
    loaded: true,
    paywallEnabled: true,
    mockPassRemaining: 0,
    mockPassGranted: 0,
    mockPassHasSession: false,
    bankPassUnlocked: false,
    examPassUnlocked: false,
    skuFullyOwned: false,
    showExamPassCheckout: true,
    partialLegacyNote: null,
  }),
  notifyProductAccessRefresh: () => undefined,
  PRODUCT_ACCESS_REFRESH_EVENT: "product-access-refresh",
  mockPassIsActive: () => false,
}));

const EUROZONE_DECK_SLUGS = [
  ...new Set(
    Object.entries(gumroadCivic.products)
      .filter(([, product]) => product.mockSlug && EUROZONE_EXAM_PASS_EXAM_SLUGS.has(product.mockSlug))
      .map(([slug]) => slug),
  ),
];

function assertNoUsdExamPassLeaks(html: string, label: string) {
  const visible = stripScriptsFromHtml(html);
  expect(visible, `${label} visible HTML`).not.toContain("$25");
  expect(visible, `${label} visible HTML`).not.toMatch(/25\s+\$/);
  expect(html, `${label} full HTML (incl. RSC)`).not.toContain("$25");
  expect(html, `${label} full HTML (incl. RSC)`).not.toMatch(/25\s+\$/);
}

describe("eurozone Exam Pass pages — no $25 / 25 $ in rendered HTML", () => {
  it.each(EUROZONE_DECK_SLUGS)("deck /decks/%s", async (deckSlug) => {
    const element = await DeckPage({ params: Promise.resolve({ slug: deckSlug }) });
    const html = renderToStaticMarkup(element);
    assertNoUsdExamPassLeaks(html, `deck ${deckSlug}`);
  });

  it.each([...EUROZONE_EXAM_PASS_EXAM_SLUGS])("mock /mock-exams/%s", async (mockSlug) => {
    const element = await MockExamPage({ params: Promise.resolve({ slug: mockSlug }) });
    const html = renderToStaticMarkup(element);
    assertNoUsdExamPassLeaks(html, `mock ${mockSlug}`);
  });
});