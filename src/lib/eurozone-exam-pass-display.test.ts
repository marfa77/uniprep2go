import { describe, expect, it } from "vitest";
import gumroadCivic from "@/data/gumroad/civic-anki-decks.json";
import { getCatalogDeckBySlug } from "@/lib/decks";
import { resolveDeckPriceForRender } from "@/lib/checkout-pricing";
import { buildDeckPageJsonLd } from "@/lib/product-jsonld";
import { buildFrExamenCiviqueDeckPageJsonLd, buildFrExamenCiviqueMockPageJsonLd } from "@/lib/fr-examen-civique-jsonld";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import { buildMockExamPageJsonLd } from "@/lib/mock-exams/llm";
import { examPassCheckoutLabelForLocale } from "@/lib/mock-exams/mock-result-copy";
import { civicMockRunnerUiLocale } from "@/lib/mock-exams/civic-mock-ui-slugs";
import { EUROZONE_EXAM_PASS_EXAM_SLUGS, examPassJsonLdPrice } from "@/lib/exam-pass-checkout-pricing";
import { isFrExamenCiviqueMockSlug } from "@/lib/fr-examen-civique-purchase-path";

const EUROZONE_DECK_SLUGS = [
  ...new Set(
    Object.entries(gumroadCivic.products)
      .filter(([, product]) => product.mockSlug && EUROZONE_EXAM_PASS_EXAM_SLUGS.has(product.mockSlug))
      .map(([slug]) => slug),
  ),
];

function paidOffersFromMockJsonLd(slug: string) {
  const config = getMockExamConfig(slug);
  if (!config) return [];
  const jsonLd = isFrExamenCiviqueMockSlug(slug)
    ? buildFrExamenCiviqueMockPageJsonLd(config)
    : buildMockExamPageJsonLd(config, []);
  const quiz = jsonLd["@graph"].find((node) => node["@type"] === "LearningResource");
  const offers = (quiz as { offers?: Array<{ price?: number; priceCurrency?: string }> })?.offers ?? [];
  return offers.filter((offer) => typeof offer.price === "number" && offer.price > 0);
}

function productOfferFromDeckJsonLd(deckSlug: string) {
  const catalog = getCatalogDeckBySlug(deckSlug);
  if (!catalog || catalog.status !== "available") return null;
  const priced = resolveDeckPriceForRender(catalog);
  const jsonLd = deckSlug === "naturalisation-francaise-anki-deck"
    ? buildFrExamenCiviqueDeckPageJsonLd(priced)
    : buildDeckPageJsonLd(priced);
  const product = jsonLd["@graph"].find((node) => node["@type"] === "Product") as
    | { offers?: { price?: number; priceCurrency?: string } }
    | undefined;
  return product?.offers ?? null;
}

describe("eurozone Exam Pass buyer display matches EUR checkout", () => {
  it.each([...EUROZONE_EXAM_PASS_EXAM_SLUGS])("mock %s — no $25 in checkout CTA or paid JSON-LD", (mockSlug) => {
    const locale = civicMockRunnerUiLocale(mockSlug) ?? "en";
    const cta = examPassCheckoutLabelForLocale(locale, mockSlug);
    expect(cta, "checkout CTA").not.toMatch(/\$25/);
    expect(cta).toMatch(/€|EUR/i);

    const schema = examPassJsonLdPrice({ examSlug: mockSlug });
    expect(schema.priceCurrency).toBe("EUR");
    expect(schema.price).toBe(25);

    for (const offer of paidOffersFromMockJsonLd(mockSlug)) {
      expect(offer.priceCurrency).toBe("EUR");
      expect(offer.price).toBe(25);
    }
  });

  it.each(EUROZONE_DECK_SLUGS)("deck %s — priced in EUR without $25 USD leak", (deckSlug) => {
    const catalog = getCatalogDeckBySlug(deckSlug);
    expect(catalog?.status).toBe("available");
    const priced = resolveDeckPriceForRender(catalog!);
    expect(priced.price.currency).toBe("EUR");
    expect(priced.price.amount).toBe(25);
    expect(priced.directAnswer).not.toMatch(/\$25(\s+USD)?/);
    expect(JSON.stringify(priced)).not.toContain("$25 USD");

    const offer = productOfferFromDeckJsonLd(deckSlug);
    expect(offer?.priceCurrency).toBe("EUR");
    expect(offer?.price).toBe(25);
  });
});