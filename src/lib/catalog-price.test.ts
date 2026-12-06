import { afterEach, describe, expect, it } from "vitest";
import {
  applyCatalogKeyFilePrices,
  fillProductPriceMentions,
  formatCatalogListPrice,
  getCatalogListPriceUsd,
  PREMIUM_CATALOG_SLUGS,
  PREMIUM_CATALOG_USD,
  premiumCatalogPriceLine,
  withCatalogProductPrices,
} from "./catalog-price";
import catalogListPrices from "@/data/catalog-list-prices.json";

describe("catalog-price", () => {
  afterEach(() => {
    delete process.env.CATALOG_KEY;
  });
  it("uses Gumroad default $9.99 from catalog-list-prices.json", () => {
    expect(getCatalogListPriceUsd()).toBe(9.99);
    expect(formatCatalogListPrice()).toBe("$9.99");
  });

  it("honors slug overrides (delf-prim → $25 Exam Pass)", () => {
    expect(getCatalogListPriceUsd("delf-prim-printable-french-flashcards")).toBe(25);
  });

  it("fills {PRICE} and legacy UniPrep product prices", () => {
    expect(fillProductPriceMentions("Buy for {PRICE}", "$9.99")).toBe("Buy for $9.99");
    expect(withCatalogProductPrices("Pairs with the $9 Anki · $11 · $16 · $39 leftover")).toBe(
      "Pairs with the $9.99 Anki · $9.99 · $9.99 · $9.99 leftover",
    );
  });

  it("does not double the currency when the label is already $9.99 USD", () => {
    expect(fillProductPriceMentions("for {PRICE} through Gumroad", "$9.99 USD")).toBe(
      "for $9.99 USD through Gumroad",
    );
    expect(fillProductPriceMentions("was $9.99, now {PRICE}", "$19")).toBe("was $19, now $19");
  });

  it("does not rewrite exam-math decimals like $16.80", () => {
    expect(withCatalogProductPrices("Honey $16.80 and tins $10.00")).toBe(
      "Honey $16.80 and tins $10.00",
    );
  });

  it("does not rewrite already-correct $9.99 on default Gumroad SKUs", () => {
    expect(withCatalogProductPrices("Live $9.99 / 120-card Anki")).toBe(
      "Live $9.99 / 120-card Anki",
    );
  });

  it("prices the nine premium Anki and PDF products at $19, plus Flanders MO", () => {
    expect(PREMIUM_CATALOG_SLUGS).toHaveLength(9);
    for (const slug of PREMIUM_CATALOG_SLUGS) {
      expect(getCatalogListPriceUsd(slug)).toBe(PREMIUM_CATALOG_USD);
    }
    const atPremium = Object.entries(catalogListPrices.overrides)
      .filter(([, price]) => price === PREMIUM_CATALOG_USD)
      .map(([slug]) => slug)
      .sort();
    expect(atPremium).toEqual(
      [...PREMIUM_CATALOG_SLUGS, "belgium-flanders-mo-anki-deck"].sort(),
    );
    expect(getCatalogListPriceUsd("belgium-flanders-mo-anki-deck")).toBe(19);
    expect(formatCatalogListPrice("belgium-flanders-mo-anki-deck")).toBe("$19");
    expect(premiumCatalogPriceLine()).toContain("$25 Exam Pass");
    expect(premiumCatalogPriceLine()).toContain("CFA Level 2");
    expect(getCatalogListPriceUsd("cfa-level-2-anki-deck")).toBe(29);
    expect(getCatalogListPriceUsd("cfa-level-1-anki-deck")).toBe(19);
    expect(
      withCatalogProductPrices("Kaplan Schweser flashcards are $159", "cfa-level-2-anki-deck"),
    ).toBe("Kaplan Schweser flashcards are $159");
  });

  it("rewrites $9.99 when the slug override is higher (money raise)", () => {
    expect(withCatalogProductPrices("Then the $9.99 / 300-card SIE Anki", "sie-exam-anki-deck")).toBe(
      "Then the $19 / 300-card SIE Anki",
    );
    expect(getCatalogListPriceUsd("ptcb-study-guide-2026")).toBe(14);
    expect(formatCatalogListPrice("ptcb-study-guide-2026")).toBe("$14");
  });

  it("moves file prices to $25 while the catalog key is on and leaves legacy pass copy", () => {
    process.env.CATALOG_KEY = "on";
    expect(withCatalogProductPrices("CFA Level 1 Anki Deck 2027 — 348 Cards, $19 | UniPrep2Go")).toBe(
      "CFA Level 1 Anki Deck 2027 — 348 Cards, $25 | UniPrep2Go",
    );
    expect(withCatalogProductPrices("then drill the $9.99 / 300-card Anki")).toBe(
      "then drill the $25 / 300-card Anki",
    );
    expect(withCatalogProductPrices("Spent $19,200 and tins $16.80")).toBe(
      "Spent $19,200 and tins $16.80",
    );
    expect(withCatalogProductPrices("The file is $19.")).toBe("The file is $25.");
    expect(withCatalogProductPrices("formula sheet ($19, 221 formulas)")).toBe(
      "formula sheet ($25, 221 formulas)",
    );
    expect(withCatalogProductPrices("Packs are $14–$29 (Pass Pack $29, guide $24)")).toBe(
      "Packs are $25 (Pass Pack $25, guide $25)",
    );
    expect(applyCatalogKeyFilePrices("Full mocks are $19 for unlimited attempts. The deck is $19.")).toBe(
      "Full mocks are $19 for unlimited attempts. The deck is $25.",
    );
    expect(applyCatalogKeyFilePrices("Bank Pass is $19. The formula PDF is $19.")).toBe(
      "Bank Pass is $19. The formula PDF is $25.",
    );
  });

  it("does not rewrite live money/pack prices in multi-SKU LLM blobs", () => {
    const blob =
      "CFA Anki $19 · Pass Pack $29 vs $38 · PTCB pack $24 vs $33 · guide $14";
    expect(withCatalogProductPrices(blob)).toBe(blob);
    expect(getCatalogListPriceUsd("cfa-level-1-pass-pack")).toBe(29);
    expect(getCatalogListPriceUsd("ptcb-2026-pass-pack")).toBe(24);
  });
});
