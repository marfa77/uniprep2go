import { afterEach, describe, expect, it } from "vitest";
import { resolveDeckPriceForRender } from "./checkout-pricing";
import { catalogAvailableDecks, getCatalogDeckBySlug } from "./decks";
import {
  CATALOG_KEY_CHECKOUT_URL,
  CATALOG_KEY_PRICE_USD,
  CATALOG_KEY_PRODUCT_ID,
  catalogKeyDownloadExtension,
  catalogKeyFileExtension,
  catalogKeyProductId,
  catalogSkuPath,
  isCatalogKeyEnabled,
  isCatalogKeyFileSku,
  offerCatalogKey,
} from "./catalog-key";
import { verifyCatalogKeyLicense } from "./catalog-key-license";
import { allowCatalogKeyAttempt, resetCatalogKeyRateLimit } from "./catalog-key-rate";
import { catalogKeyNeedsReverify, readCatalogKeySession, signCatalogKeySession } from "./catalog-key-token";
import {
  MOCK_PASS_CHECKOUT_URL,
  MOCK_PASS_PRICE_USD,
  MOCK_PASS_PRODUCT_ID,
} from "./mock-exams/mock-pass";

afterEach(() => {
  delete process.env.CATALOG_KEY;
  delete process.env.GUMROAD_CATALOG_KEY_PRODUCT_ID;
  delete process.env.CATALOG_KEY_ALLOW_TEST;
  resetCatalogKeyRateLimit();
});

function priced(slug: string) {
  const deck = getCatalogDeckBySlug(slug);
  expect(deck?.status).toBe("available");
  if (deck?.status !== "available") throw new Error(`${slug} is not for sale`);
  return resolveDeckPriceForRender(deck);
}

describe("catalog key", () => {
  it("stays off and leaves checkout prices alone", () => {
    expect(isCatalogKeyEnabled()).toBe(false);
    const deck = priced("cfa-level-1-anki-deck");
    expect(deck.checkoutUrl).not.toContain("uniprep-deck");
    expect(deck.price.amount).toBe(19);
  });

  it("sells decks, PDFs, Lemon decks and packs for one $25 key", () => {
    process.env.CATALOG_KEY = "on";
    for (const slug of [
      "cfa-level-1-anki-deck",
      "cfa-level-2-anki-deck",
      "cfa-level-1-formula-reference-2026",
      "ptcb-study-guide-2026",
      "portuguese-survival-anki-deck",
      "delf-prim-printable-french-flashcards",
      "cfa-level-1-pass-pack",
    ]) {
      const deck = priced(slug);
      expect(deck.price.amount).toBe(CATALOG_KEY_PRICE_USD);
      expect(deck.checkoutUrl).toContain("kind=catalog_key");
    }

    const pack = priced("cfa-level-1-pass-pack");
    expect(pack.directAnswer).not.toMatch(/save versus/);
    expect(pack.directAnswer).toMatch(/\$25 catalog key/);
    expect(pack.subtitle).not.toMatch(/\$29 vs \$38/);

    const app = getCatalogDeckBySlug("us-adaptation-english-prep2go-app");
    if (app?.status === "available") {
      const offered = resolveDeckPriceForRender(app);
      expect(offered.checkoutUrl).not.toBe(CATALOG_KEY_CHECKOUT_URL);
    }

    expect(MOCK_PASS_PRICE_USD).toBe(19);
    expect(MOCK_PASS_CHECKOUT_URL).toContain("uniprep-mock-pass");
    expect(catalogKeyFileExtension("PDF")).toBe("pdf");
    expect(catalogKeyFileExtension(".apkg")).toBe("apkg");
    expect(catalogKeyFileExtension(".apkg + PDF")).toBeNull();
    expect(catalogKeyDownloadExtension("delf-prim-printable-french-flashcards", "PDF")).toBe("zip");
    expect(catalogKeyDownloadExtension("cat4-level-d-anki-deck-printable-pdf", ".apkg")).toBe("zip");
    expect(catalogKeyDownloadExtension("commodity-trader-pack-bundle", ".apkg")).toBe("zip");
    expect(catalogSkuPath("cfa-level-1-anki-deck", "apkg")).toBe("skus/cfa-level-1-anki-deck.apkg");
    expect(catalogSkuPath("delf-prim-printable-french-flashcards", "zip")).toBe(
      "skus/delf-prim-printable-french-flashcards.zip",
    );
  });

  it("accepts a live catalog key and rejects a refund or a Mock Pass miss", async () => {
    process.env.GUMROAD_CATALOG_KEY_PRODUCT_ID = "prod_catalog";
    const fetchImpl = (async (_url: string, init?: RequestInit) => {
      const params = new URLSearchParams(String(init?.body));
      const key = params.get("license_key");
      const product = params.get("product_id");
      if (product !== "prod_catalog" || key === "MOCK-PASS") {
        return Response.json({ success: false });
      }
      if (key === "REFUNDED") {
        return Response.json({ success: true, purchase: { refunded: true, sale_id: "s1" } });
      }
      return Response.json({ success: true, purchase: { sale_id: "s2", test: false } });
    }) as typeof fetch;

    expect((await verifyCatalogKeyLicense("GOOD-KEY", fetchImpl)).ok).toBe(true);
    expect((await verifyCatalogKeyLicense("REFUNDED", fetchImpl)).ok).toBe(false);
    expect((await verifyCatalogKeyLicense("MOCK-PASS", fetchImpl)).ok).toBe(false);
  });

  it("rejects a test key in production", async () => {
    process.env.GUMROAD_CATALOG_KEY_PRODUCT_ID = "prod_catalog";
    const previous = process.env.NODE_ENV;
    process.env.NODE_ENV = "production";
    const fetchImpl = (async () =>
      Response.json({ success: true, purchase: { test: true, sale_id: "t" } })) as typeof fetch;
    try {
      expect((await verifyCatalogKeyLicense("TEST-KEY", fetchImpl)).ok).toBe(false);
      process.env.CATALOG_KEY_ALLOW_TEST = "on";
      expect((await verifyCatalogKeyLicense("TEST-KEY", fetchImpl)).ok).toBe(true);
    } finally {
      process.env.NODE_ENV = previous;
    }
  });

  it("round-trips the key in a signed cookie and asks Gumroad again after a day", () => {
    const token = signCatalogKeySession("GOOD-KEY", 1_000);
    expect(token).toBeTruthy();
    const session = readCatalogKeySession(token);
    expect(session).toEqual({ licenseKey: "GOOD-KEY", verifiedAt: 1_000 });
    expect(catalogKeyNeedsReverify(session!, 1_000 + 60 * 60)).toBe(false);
    expect(catalogKeyNeedsReverify(session!, 1_000 + 60 * 60 * 24)).toBe(true);
    expect(readCatalogKeySession(`${token}x`)).toBeNull();
  });

  it("stops a burst of key attempts", () => {
    for (let i = 0; i < 30; i += 1) {
      expect(allowCatalogKeyAttempt("1.2.3.4", 1_000)).toBe(true);
    }
    expect(allowCatalogKeyAttempt("1.2.3.4", 1_000)).toBe(false);
    expect(allowCatalogKeyAttempt("5.6.7.8", 1_000)).toBe(true);
    expect(allowCatalogKeyAttempt("1.2.3.4", 1_000 + 10 * 60 * 1000)).toBe(true);
  });

  it("turns on only for on, 1, and true", () => {
    expect(isCatalogKeyEnabled()).toBe(false);
    for (const value of ["on", "ON", "1", "true"]) {
      process.env.CATALOG_KEY = value;
      expect(isCatalogKeyEnabled()).toBe(true);
    }
    process.env.CATALOG_KEY = "yes";
    expect(isCatalogKeyEnabled()).toBe(false);
  });

  it("uses the catalog product id and never the Mock Pass id", async () => {
    expect(CATALOG_KEY_PRODUCT_ID).not.toBe(MOCK_PASS_PRODUCT_ID);
    expect(catalogKeyProductId()).toBe(CATALOG_KEY_PRODUCT_ID);
    const fetchImpl = (async (_url: string, init?: RequestInit) => {
      const params = new URLSearchParams(String(init?.body));
      expect(params.get("product_id")).toBe(CATALOG_KEY_PRODUCT_ID);
      expect(params.get("increment_uses_count")).toBe("false");
      expect(_url).toBe("https://api.gumroad.com/v2/licenses/verify");
      return Response.json({ success: true, purchase: { sale_id: "sale" } });
    }) as typeof fetch;
    expect((await verifyCatalogKeyLicense("GOOD-KEY", fetchImpl)).ok).toBe(true);
  });

  it("rejects an empty key, a huge key, a pending product, a chargeback, and an open dispute", async () => {
    expect((await verifyCatalogKeyLicense("  ", async () => Response.json({}))).ok).toBe(false);
    expect((await verifyCatalogKeyLicense("x".repeat(201), async () => Response.json({}))).ok).toBe(false);
    process.env.GUMROAD_CATALOG_KEY_PRODUCT_ID = "pending";
    expect((await verifyCatalogKeyLicense("GOOD-KEY", async () => Response.json({ success: true }))).ok).toBe(
      false,
    );
    delete process.env.GUMROAD_CATALOG_KEY_PRODUCT_ID;
    const fetchImpl = (async (_url: string, init?: RequestInit) => {
      const key = new URLSearchParams(String(init?.body)).get("license_key");
      if (key === "CHARGE") return Response.json({ success: true, purchase: { chargebacked: true } });
      if (key === "DISPUTE") return Response.json({ success: true, purchase: { disputed: true } });
      return Response.json({ success: true, purchase: { disputed: true, dispute_won: true, sale_id: "won" } });
    }) as typeof fetch;
    expect((await verifyCatalogKeyLicense("CHARGE", fetchImpl)).ok).toBe(false);
    expect((await verifyCatalogKeyLicense("DISPUTE", fetchImpl)).ok).toBe(false);
    expect((await verifyCatalogKeyLicense("WON", fetchImpl)).ok).toBe(true);
    expect(
      (await verifyCatalogKeyLicense("GOOD-KEY", (async () => {
        throw new Error("offline");
      }) as typeof fetch)).message,
    ).toMatch(/Could not reach Gumroad/);
  });

  it("refuses to sign a session in production when no secret is set", () => {
    const previousNode = process.env.NODE_ENV;
    const previousMock = process.env.MOCK_PASS_SECRET;
    const previousLearn = process.env.LEARN_ACCESS_SECRET;
    process.env.NODE_ENV = "production";
    delete process.env.MOCK_PASS_SECRET;
    delete process.env.LEARN_ACCESS_SECRET;
    try {
      expect(signCatalogKeySession("GOOD-KEY")).toBeNull();
    } finally {
      process.env.NODE_ENV = previousNode;
      if (previousMock === undefined) delete process.env.MOCK_PASS_SECRET;
      else process.env.MOCK_PASS_SECRET = previousMock;
      if (previousLearn === undefined) delete process.env.LEARN_ACCESS_SECRET;
      else process.env.LEARN_ACCESS_SECRET = previousLearn;
    }
  });

  it("keeps today's prices while the flag is off and moves every file SKU to $25 when it is on", () => {
    const off = {
      "cfa-level-1-anki-deck": 19,
      "cfa-level-2-anki-deck": 29,
      "cfa-level-1-formula-reference-2026": 19,
      "ptcb-study-guide-2026": 14,
      "portuguese-survival-anki-deck": 15,
      "nebosh-anki-deck": 9.99,
      "belgium-flanders-mo-anki-deck": 19,
      "cfa-level-1-pass-pack": 29,
      "ptcb-2026-pass-pack": 24,
    } as const;
    for (const [slug, amount] of Object.entries(off)) {
      const deck = priced(slug);
      expect(deck.price.amount).toBe(amount);
      expect(deck.checkoutUrl).not.toContain("uniprep-deck");
    }
    expect(getCatalogDeckBySlug("ciple-a2-european-portuguese-anki-deck")).toBeUndefined();

    process.env.CATALOG_KEY = "on";
    const pricedFileSlugs: string[] = [];
    for (const deck of catalogAvailableDecks) {
      if (!isCatalogKeyFileSku(deck)) continue;
      const offered = priced(deck.slug);
      expect(offered.price.amount).toBe(25);
      expect(offered.checkoutUrl).toContain("kind=catalog_key");
      expect(offered.facts.delivery).toBe("Instant download on uniprep2go.study after Stripe checkout");
      const extension = catalogKeyDownloadExtension(deck.slug, deck.format);
      if (deck.format === ".apkg + PDF") {
        expect(extension).toBeNull();
      } else {
        expect(extension).toBeTruthy();
        pricedFileSlugs.push(deck.slug);
        expect(catalogSkuPath(deck.slug, extension!)).toBe(`skus/${deck.slug}.${extension}`);
      }
      expect(offered.sampleCards.map((card) => card.imageUrl)).toEqual(
        deck.sampleCards.map((card) => card.imageUrl),
      );
    }
    expect(pricedFileSlugs.length).toBeGreaterThan(90);
    expect(offerCatalogKey(getCatalogDeckBySlug("cfa-level-1-anki-deck")!)?.price.amount).toBe(25);
    const app = getCatalogDeckBySlug("us-adaptation-english-prep2go-app");
    if (app?.status === "available") expect(offerCatalogKey(app)).toBeNull();
  });
});
