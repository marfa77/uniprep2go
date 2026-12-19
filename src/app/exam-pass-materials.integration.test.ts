import { unzipSync } from "fflate";
import { afterEach, describe, expect, it, vi } from "vitest";
import { GET as facts } from "./api/facts/[slug]/route";
import { GET as markdown } from "./[deckMarkdown]/route";
import { GET as download } from "./api/stripe/download/route";
import { buildStripeCheckoutSessionParams } from "@/lib/stripe/create-checkout";
import { getPricedDecks } from "@/lib/checkout-pricing";
import { EXAM_PASS_PRICE_USD } from "@/lib/mock-exams/exam-pass-buyer";
import { readCatalogSkuBytes } from "@/lib/catalog-key-file";
import { issueStripeDownloadToken } from "@/lib/stripe/download-token";
import { readStripePurchase } from "@/lib/stripe/fulfillment-store";

vi.mock("@/lib/catalog-key-file", async (original) => ({
  ...await original<typeof import("@/lib/catalog-key-file")>(),
  readCatalogSkuBytes: vi.fn(),
}));
vi.mock("@/lib/stripe/fulfillment-store", async (original) => ({
  ...await original<typeof import("@/lib/stripe/fulfillment-store")>(),
  readStripePurchase: vi.fn(),
}));

const origin = "https://uniprep2go.study";
const materials = [
  ["cfa-level-1-anki-deck", "cfa-level-1-formula-reference-2026"],
  ["cfa-level-2-anki-deck", "cfa-level-2-formula-reference-2026"],
  ["ptcb-pharmacy-technician-anki-deck", "ptcb-study-guide-2026"],
] as const;

async function downloadFor(slug: string, kind: "exam_pass" | "deck", purchasedSlug = slug) {
  const sessionId = `test_${slug}`;
  const token = await issueStripeDownloadToken({ sessionId, deckSlug: slug, email: null });
  vi.mocked(readStripePurchase).mockResolvedValue({
    sessionId, deckSlug: purchasedSlug, email: null, kind,
    paymentStatus: "paid", fulfilledAt: new Date().toISOString(),
  });
  return download(new Request(`${origin}/api/stripe/download?token=${token}`));
}

describe("Exam Pass materials", () => {
  afterEach(() => {
    vi.resetAllMocks();
    vi.unstubAllEnvs();
  });

  it.each(["stripe", undefined])("keeps storefront prices consistent for provider %s", async provider => {
    vi.stubEnv("PAYMENTS_PROVIDER", provider);
    const decks = (await getPricedDecks()).filter(deck => deck.checkoutProvider === "Stripe");
    expect(decks.length).toBeGreaterThan(0);
    expect(decks.filter(deck => deck.price.amount !== EXAM_PASS_PRICE_USD).map(deck => deck.slug)).toEqual([]);
    for (const { directAnswer, slug } of decks) {
      if (materials.some(([key]) => key === slug) || slug === "frm-part-1-anki-deck") {
        expect(directAnswer).not.toMatch(/\$(?:9\.99|14|19|23|24|29|38)\b/);
      }
    }
  });

  it.each(materials)("sells and delivers the matching two-file %s pass", async (slug, pdf) => {
    vi.stubEnv("STRIPE_PRICE_EXAM_PASS", "price_old");
    const res = await facts(new Request(`${origin}/api/facts/${pdf}`), {
      params: Promise.resolve({ slug: pdf }),
    });
    const data = await res.json();
    expect(data).toMatchObject({ slug, exam_pass: { included_pdf_slug: pdf, price_usd: 25 } });
    const query = new URL(data.checkout_url).searchParams;
    expect(query.get("kind")).toBe("exam_pass");
    expect(query.get("deckSlug")).toBe(slug);
    const doc = await markdown(new Request(`${origin}/${pdf}.md`), {
      params: Promise.resolve({ deckMarkdown: `${pdf}.md` }),
    });
    expect(await doc.text()).toContain(`included PDF: ${pdf}`);
    const params = buildStripeCheckoutSessionParams({
      kind: "exam_pass", examSlug: query.get("examSlug")!, deckSlug: slug,
      returnPath: `/decks/${slug}`, checkoutOrigin: origin,
    });
    expect(params.line_items?.[0].price_data).toMatchObject({
      currency: "usd", unit_amount: 2500,
      tax_behavior: "inclusive",
      product_data: { description: expect.stringContaining("companion PDF") },
    });
    expect(params.allow_promotion_codes).toBe(true);
    const deckBytes = new Uint8Array([1, 2, 3]);
    const pdfBytes = new Uint8Array([4, 5]);
    vi.mocked(readCatalogSkuBytes).mockImplementation(async (key, ext) =>
      key === slug && ext === "apkg" ? deckBytes : key === pdf && ext === "pdf" ? pdfBytes : null,
    );
    const response = await downloadFor(slug, "exam_pass");
    expect(response.headers.get("Content-Type")).toBe("application/zip");
    expect(unzipSync(new Uint8Array(await response.arrayBuffer()))).toEqual({
      [`${slug}.apkg`]: deckBytes, [`${pdf}.pdf`]: pdfBytes,
    });
  });

  it("never delivers an incomplete ZIP or a different exam's files", async () => {
    const [slug] = materials[0];
    expect((await downloadFor(slug, "exam_pass", materials[1][0])).status).toBe(404);
    expect(readCatalogSkuBytes).not.toHaveBeenCalled();
    vi.mocked(readCatalogSkuBytes).mockResolvedValueOnce(new Uint8Array([1])).mockResolvedValueOnce(null);
    expect((await downloadFor(slug, "exam_pass")).status).toBe(503);
  });

  it("preserves single-file downloads for legacy orders and unrelated passes", async () => {
    vi.mocked(readCatalogSkuBytes).mockResolvedValue(new Uint8Array([42]));
    for (const [slug, kind] of [[materials[0][0], "deck"], ["frm-part-1-anki-deck", "exam_pass"]] as const) {
      const response = await downloadFor(slug, kind);
      expect(response.headers.get("Content-Disposition")).toContain(`${slug}.apkg`);
    }
    expect(readCatalogSkuBytes).toHaveBeenCalledTimes(2);
  });
});
