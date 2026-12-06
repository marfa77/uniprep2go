import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  buildDeckSeoMetaDescription,
  buildDeckSeoDescription,
  buildDeckSeoTitle,
} from "./deck-seo";
import { availableDecks, getCatalogDeckBySlug } from "./decks";
import { isCatalogKeyFileSku } from "./catalog-key";
import { examPassDeckSnippetLead } from "./exam-pass-deck-surface";
import { EXAM_PASS_PRICE_USD } from "./mock-exams/exam-pass-buyer";

const FORBIDDEN_PRODUCT_RE = /\$9\.99|\$5\b/;
const LEGACY_LIST_RE = /\$19\b|\$29\b|\$24\b|\$15\b|\$14\b/;

function sentences(text: string): string[] {
  return text.split(/(?<=[.!?])\s+/).filter(Boolean);
}

function assertCatalogKeyMetaPrices(text: string) {
  expect(text).not.toMatch(FORBIDDEN_PRODUCT_RE);
  for (const sentence of sentences(text)) {
  const allowLegacy =
      /Mock Pass|Bank Pass|unlimited attempts/i.test(sentence);
    if (!allowLegacy && LEGACY_LIST_RE.test(sentence)) {
      expect(sentence).toMatch(/\$23/);
    }
  }
  const productPrices = [...text.matchAll(/\$\d+(?:\.\d{2})?/g)].map((m) => m[0]);
  for (const price of productPrices) {
    const idx = text.indexOf(price);
    const window = text.slice(Math.max(0, idx - 80), idx + 120);
    if (/Kaplan|Schweser|FINRA fee|AEE|RICs|VetMedTeam|competitor/i.test(window)) {
      continue;
    }
    if (/\$159|\$395|\$129/.test(price)) continue;
    if (/Mock Pass|Bank Pass|unlimited attempts/i.test(window)) {
      if (price === "$19") continue;
    }
    if (
      price !== "$23" &&
      price !== "$0" &&
      !/^\$2[0-2]$/.test(price) &&
      price !== "$25" &&
      price !== "$50" &&
      price !== "$70" &&
      price !== "$72" &&
      price !== "$75" &&
      price !== "$80" &&
      price !== "$90" &&
      price !== "$100" &&
      price !== "$120" &&
      price !== "$125" &&
      price !== "$130" &&
      price !== "$150" &&
      price !== "$170" &&
      price !== "$200" &&
      price !== "$240" &&
      price !== "$250" &&
      price !== "$300" &&
      price !== "$346" &&
      price !== "$348" &&
      price !== "$444" &&
      price !== "$495"
    ) {
      // Card counts and exam stats often appear as $NNN — only flag small list-era product tokens.
      if (["$9.99", "$5", "$19", "$29", "$24", "$15", "$14"].includes(price)) {
        expect.fail(`Unexpected product price ${price} in: ${text.slice(0, 200)}…`);
      }
    }
  }
}

describe("deck meta prices with CATALOG_KEY=on", () => {
  beforeEach(() => {
    process.env.CATALOG_KEY = "on";
  });

  afterEach(() => {
    delete process.env.CATALOG_KEY;
  });

  it("uses $23 in SEO for every catalog-key file SKU", () => {
    for (const deck of availableDecks) {
      if (!isCatalogKeyFileSku(deck)) continue;
      const title = buildDeckSeoTitle(deck);
      const meta = buildDeckSeoMetaDescription(deck);
      const description = buildDeckSeoDescription(deck);
      for (const text of [title, meta, description]) {
        assertCatalogKeyMetaPrices(text);
        expect(text).not.toContain("$9.99");
      }
    }
  });

  it("exam-SKU decks lead with the Exam Pass price, never the retired catalog key or legacy list prices", () => {
    const examPass = `Exam Pass $${EXAM_PASS_PRICE_USD}`;
    for (const slug of ["nha-cpct-anki-deck", "abo-optician-anki-deck", "sie-exam-anki-deck"]) {
      const deck = getCatalogDeckBySlug(slug);
      expect(deck).toBeDefined();
      const meta = buildDeckSeoMetaDescription(deck!);
      const title = buildDeckSeoTitle(deck!);
      expect(meta + title).toContain(examPass);
      expect(meta + title).not.toContain("$23");
      expect(meta + title).not.toMatch(/\$9\.99/);
      expect(meta + title).not.toMatch(/\$19 one-time/);
      expect(meta + title).not.toMatch(/\$29 one-time/);
    }
  });

  it("keeps the deck's own description after the Exam Pass lead (lead must not crowd it out)", () => {
    for (const slug of ["nha-cpct-anki-deck", "abo-optician-anki-deck", "sie-exam-anki-deck"]) {
      const deck = getCatalogDeckBySlug(slug)!;
      const meta = buildDeckSeoMetaDescription(deck);
      const lead = examPassDeckSnippetLead(deck);
      expect(meta.startsWith(lead)).toBe(true);
      expect(meta.slice(lead.length).trim().split(/\s+/).length).toBeGreaterThanOrEqual(8);
    }
  });

  it("legacy file SKUs never show the retired $23 catalog-key price (storefront-hidden)", () => {
    for (const slug of ["cfa-level-1-pass-pack", "cfa-level-2-formula-reference-2026"]) {
      const deck = getCatalogDeckBySlug(slug);
      expect(deck).toBeDefined();
      const text = buildDeckSeoMetaDescription(deck!) + buildDeckSeoTitle(deck!);
      expect(text).not.toContain("$23");
      expect(text).not.toMatch(/\$9\.99/);
    }
  });

  it("does not duplicate the price in CFA L2 formula meta", () => {
    const deck = getCatalogDeckBySlug("cfa-level-2-formula-reference-2026");
    expect(deck).toBeDefined();
    const meta = buildDeckSeoMetaDescription(deck!);
    const priceHits = meta.match(/\$25/g) ?? [];
    expect(priceHits.length).toBeLessThanOrEqual(1);
  });

  it("never emits literal $9.99 in any deck meta field", () => {
    for (const deck of availableDecks) {
      if (deck.status !== "available") continue;
      const joined = [
        buildDeckSeoTitle(deck),
        buildDeckSeoMetaDescription(deck),
        buildDeckSeoDescription(deck),
      ].join("\n");
      expect(joined).not.toContain("$9.99");
    }
  });
});