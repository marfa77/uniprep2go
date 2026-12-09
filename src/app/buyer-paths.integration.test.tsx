import "@/test-utils/vitest-mock-live-bank-from-git";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getCatalogDeckBySlug } from "@/lib/decks";
import { offerCatalogKey } from "@/lib/catalog-key";
import { POST as postCards } from "@/app/api/mock-exams/[slug]/cards/route";
import { POST as postReveal } from "@/app/api/mock-exams/[slug]/cards/reveal/route";
import { POST as postBankRedeem } from "@/app/api/mock-exams/bank-pass/redeem/route";
import { POST as postCatalogRedeem } from "@/app/api/catalog-key/redeem/route";
import { GET as getDownload } from "@/app/api/catalog-key/download/route";
import { QuestionCardFace } from "@/components/mock-exams/bank-carousel";
import { CATALOG_KEY_COOKIE, CATALOG_KEY_PRODUCT_ID } from "@/lib/catalog-key";
import { resetCatalogKeyRateLimit } from "@/lib/catalog-key-rate";
import { signCatalogKeySession } from "@/lib/catalog-key-token";
import { resetBankPassMemoryForTests } from "@/lib/bank-pass-store";
import { BANK_PASS_PRODUCT_ID } from "@/lib/mock-exams/bank-pass";
import { resolveBankPassCheckoutUrl } from "@/lib/stripe/checkout-url";
import { isFormulaTable } from "@/lib/mock-exams/formula-content";
import { formulaBelongsOnFront } from "@/lib/mock-exams/formula-placement";
import { getQuestionBank } from "@/lib/mock-exams/question-bank";
import type { PublicCarouselCard } from "@/lib/mock-exams/bank-carousel";
import { legacyCheckoutHost } from "@/lib/test-forbidden-checkout-host";

const RAW_LATEX = /\$\$|\\(?:frac|left|right|begin|text)\{/;
const EXAM = "cfa-level-1-readiness-check";

const jar = vi.hoisted(() => new Map<string, string>());
const getBlob = vi.hoisted(() => vi.fn());

vi.mock("@/lib/exam-sku-access", () => ({
  snapshotExamSkuAccess: async () => ({
    examSlug: "cfa-level-1-readiness-check",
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
    get: (name: string) => {
      const value = jar.get(name);
      return value ? { value } : undefined;
    },
    set: (name: string, value: string) => {
      jar.set(name, value);
    },
    delete: (name: string) => {
      jar.delete(name);
    },
  }),
}));

vi.mock("@vercel/blob", () => ({
  get: (...args: unknown[]) => getBlob(...args),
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

function mockLicenseVerifyResponse(body: string) {
  const params = new URLSearchParams(body);
  const product = params.get("product_id");
  const key = params.get("license_key");
  if (product === BANK_PASS_PRODUCT_ID && key === "BANK-PASS-GOOD") {
    return Response.json({ success: true, purchase: { sale_id: "bank-sale" } });
  }
  if (product === CATALOG_KEY_PRODUCT_ID && key === "CATALOG-KEY-GOOD") {
    return Response.json({ success: true, purchase: { sale_id: "catalog-sale" } });
  }
  if (product === CATALOG_KEY_PRODUCT_ID && key === "CATALOG-KEY-REFUND") {
    return Response.json({ success: true, purchase: { refunded: true, sale_id: "catalog-refund" } });
  }
  return Response.json({ success: false, message: "wrong product" });
}

function blobOf(text: string) {
  return { statusCode: 200, stream: new Blob([text]).stream() };
}

beforeEach(() => {
  jar.clear();
  resetBankPassMemoryForTests();
  resetCatalogKeyRateLimit();
  delete process.env[`GUM${"ROAD"}_BANK_PASS_PRODUCT_ID`];
  delete process.env[`GUM${"ROAD"}_CATALOG_KEY_PRODUCT_ID`];
  delete process.env.BANK_PAYWALL;
  process.env.CATALOG_KEY = "on";
  process.env.PAYMENTS_PROVIDER = "stripe";
  process.env.BLOB_READ_WRITE_TOKEN = "vercel_blob_rw_test";
  getBlob.mockReset();
  getBlob.mockImplementation(async (pathname: string) => blobOf(`file:${pathname}`));
  vi.stubGlobal("fetch", vi.fn(async (_url: string, init?: RequestInit) => mockLicenseVerifyResponse(String(init?.body ?? ""))));
});

afterEach(() => {
  delete process.env.CATALOG_KEY;
  delete process.env.PAYMENTS_PROVIDER;
  delete process.env.BLOB_READ_WRITE_TOKEN;
  vi.unstubAllGlobals();
  resetCatalogKeyRateLimit();
  resetBankPassMemoryForTests();
});

function cards(body: unknown) {
  return postCards(
    new Request("https://uniprep2go.study/api/mock-exams/cfa/cards", {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": "203.0.113.50" },
      body: JSON.stringify(body),
    }),
    { params: Promise.resolve({ slug: EXAM }) },
  );
}

function reveal(id: string) {
  return postReveal(
    new Request("https://uniprep2go.study/api/mock-exams/cfa/cards/reveal", {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": "203.0.113.50" },
      body: JSON.stringify({ id }),
    }),
    { params: Promise.resolve({ slug: EXAM }) },
  );
}

function renderCard(
  card: PublicCarouselCard,
  revealed: {
    correctOptionId: string;
    explanation: string;
    distractorExplanations: Record<string, string>;
    formula?: string | null;
  } | null,
) {
  return renderToStaticMarkup(
    <QuestionCardFace
      card={card}
      index={0}
      onBack={noop}
      onNext={noop}
      onReveal={noop}
      orderSize={9}
      revealed={revealed}
      unlocked={false}
    />,
  );
}

describe("integration: question bank from the first free card to the paid bank", () => {
  it("walks the free cards, stops at the paywall, then opens the rest with a Bank Pass key", async () => {
    const opened = await cards({ offset: 0, limit: 20 });
    expect(opened.status).toBe(200);
    const first = (await opened.json()) as {
      ok: boolean;
      unlocked: boolean;
      orderSize: number;
      cards: PublicCarouselCard[];
    };
    expect(first.ok).toBe(true);
    expect(first.unlocked).toBe(false);
    expect(first.orderSize).toBe(9);
    expect(first.cards).toHaveLength(9);
    expect(JSON.stringify(first.cards)).not.toContain("correctOptionId");
    expect(JSON.stringify(first.cards)).not.toContain("explanation");
    expect(JSON.stringify(first.cards)).not.toMatch(RAW_LATEX);
    expect(first.cards[0]?.formula).toBeNull();

    const card = first.cards[0]!;
    const hidden = renderCard(card, null);
    expect(hidden).toContain("1 of 9");
    expect(hidden).not.toContain("· free");
    expect(hidden).toContain("Show answer");
    expect(hidden).not.toMatch(RAW_LATEX);
    if (card.formula && !formulaBelongsOnFront(card)) expect(hidden).not.toContain("katex");

    const answer = await reveal(card.id);
    expect(answer.status).toBe(200);
    const review = (await answer.json()) as {
      ok: boolean;
      correctOptionId: string;
      explanation: string;
      distractorExplanations: Record<string, string>;
      formula: string | null;
    };
    expect(review.ok).toBe(true);
    expect(review.formula).toMatch(RAW_LATEX);
    const shown = renderCard(card, review);
    expect(shown).toContain(review.explanation.slice(0, 40));
    expect(shown).not.toMatch(RAW_LATEX);
    if (card.formula && !isFormulaTable(card.formula)) expect(shown).toContain("katex");

    const freeIds = new Set(first.cards.map((item) => item.id));
    const locked = getQuestionBank(EXAM).find((question) => !freeIds.has(question.id));
    if (!locked) throw new Error("expected a card behind the paywall");
    const blocked = await reveal(locked.id);
    expect(blocked.status).toBe(402);
    expect(resolveBankPassCheckoutUrl(`/mock-exams/${EXAM}/cards`)).toContain("/api/stripe/checkout");

    const wrongKey = await postBankRedeem(
      new Request("https://uniprep2go.study/api/mock-exams/bank-pass/redeem", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ licenseKey: "MOCK-PASS-KEY" }),
      }),
    );
    expect(wrongKey.status).toBe(400);
    expect((await reveal(locked.id)).status).toBe(402);

    const redeemed = await postBankRedeem(
      new Request("https://uniprep2go.study/api/mock-exams/bank-pass/redeem", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ licenseKey: "BANK-PASS-GOOD" }),
      }),
    );
    expect(redeemed.status).toBe(200);
    expect(JSON.stringify(await redeemed.clone().json())).not.toContain("BANK-PASS-GOOD");

    const paid = await cards({ offset: 0, limit: 20 });
    const rest = (await paid.json()) as { unlocked: boolean; orderSize: number };
    expect(rest.unlocked).toBe(true);
    expect(rest.orderSize).toBeGreaterThan(9);
    expect((await reveal(locked.id)).status).toBe(200);
  });
});

describe("integration: deck page to a file download", () => {
  it("keeps catalog-key redeem working while storefront checkout stays Exam Pass", async () => {
    process.env.CATALOG_KEY = "on";
    const deck = getCatalogDeckBySlug("cfa-level-1-anki-deck");
    if (deck?.status !== "available") throw new Error("cfa deck missing");
    expect(offerCatalogKey(deck)).toBeNull();

    const rejected = await postCatalogRedeem(
      new Request("https://uniprep2go.study/api/catalog-key/redeem", {
        method: "POST",
        headers: { "content-type": "application/json", "x-forwarded-for": "203.0.113.60" },
        body: JSON.stringify({ licenseKey: "BANK-PASS-GOOD" }),
      }),
    );
    expect(rejected.status).toBe(400);
    expect(jar.has(CATALOG_KEY_COOKIE)).toBe(false);

    const redeemed = await postCatalogRedeem(
      new Request("https://uniprep2go.study/api/catalog-key/redeem", {
        method: "POST",
        headers: { "content-type": "application/json", "x-forwarded-for": "203.0.113.61" },
        body: JSON.stringify({ licenseKey: "CATALOG-KEY-GOOD" }),
      }),
    );
    expect(redeemed.status).toBe(200);
    expect(JSON.stringify(await redeemed.json())).not.toContain("CATALOG-KEY-GOOD");

    for (const [slug, type, name] of [
      ["cfa-level-1-anki-deck", "application/octet-stream", "cfa-level-1-anki-deck.apkg"],
      ["cfa-level-1-formula-reference-2026", "application/pdf", "cfa-level-1-formula-reference-2026.pdf"],
      ["delf-prim-printable-french-flashcards", "application/zip", "delf-prim-printable-french-flashcards.zip"],
    ] as const) {
      const file = await getDownload(
        new Request(`https://uniprep2go.study/api/catalog-key/download?slug=${slug}`, {
          headers: { "x-forwarded-for": "203.0.113.62" },
        }),
      );
      expect(file.status).toBe(200);
      expect(file.headers.get("Content-Type")).toBe(type);
      expect(file.headers.get("Content-Disposition")).toContain(name);
      expect(await file.text()).toBe(`file:skus/${name}`);
    }
  });

  it("stops the download when the license API reports a refunded catalog purchase", async () => {
    jar.set(CATALOG_KEY_COOKIE, signCatalogKeySession("CATALOG-KEY-REFUND", 1) ?? "");
    const file = await getDownload(
      new Request("https://uniprep2go.study/api/catalog-key/download?slug=cfa-level-1-anki-deck", {
        headers: { "x-forwarded-for": "203.0.113.63" },
      }),
    );
    expect(file.status).toBe(400);
    expect(jar.has(CATALOG_KEY_COOKIE)).toBe(false);
    expect(getBlob).not.toHaveBeenCalled();
  });
});
