import { afterEach, describe, expect, it } from "vitest";
import { resolveDeckPriceForRender } from "./checkout-pricing";
import { getCatalogDeckBySlug } from "./decks";
import {
  CATALOG_KEY_CHECKOUT_URL,
  CATALOG_KEY_PRICE_USD,
  catalogKeyFileExtension,
  catalogSkuPath,
  isCatalogKeyEnabled,
} from "./catalog-key";
import { verifyCatalogKeyLicense } from "./catalog-key-license";
import { allowCatalogKeyAttempt, resetCatalogKeyRateLimit } from "./catalog-key-rate";
import { catalogKeyNeedsReverify, readCatalogKeySession, signCatalogKeySession } from "./catalog-key-token";
import { MOCK_PASS_CHECKOUT_URL, MOCK_PASS_PRICE_USD } from "./mock-exams/mock-pass";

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

  it("sells decks, PDFs, Lemon decks and packs for one $23 key", () => {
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
      expect(deck.checkoutUrl).toBe(CATALOG_KEY_CHECKOUT_URL);
    }

    const pack = priced("cfa-level-1-pass-pack");
    expect(pack.directAnswer).not.toMatch(/save versus/);
    expect(pack.directAnswer).toMatch(/\$23 catalog key/);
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
    expect(catalogSkuPath("cfa-level-1-anki-deck", "apkg")).toBe("skus/cfa-level-1-anki-deck.apkg");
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
  });
});
