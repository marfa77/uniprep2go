import { describe, expect, it } from "vitest";
import { resolveDeckPriceForRender } from "@/lib/checkout-pricing";
import { getCatalogDeckBySlug } from "@/lib/decks";
import { buildDeckSeoDescription } from "@/lib/deck-seo";
import { buildDeckFacts, buildMockExamSkuFacts } from "@/lib/llm-docs";
import { buildDeckPageJsonLd } from "@/lib/product-jsonld";
import { FLANDERS_MO_DECK_SLUG, FLANDERS_MO_MOCK_SLUG } from "@/lib/flanders-mo-purchase-path";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import { scrubStandaloneDeckProductFraming } from "./exam-pass-deck-surface";

describe("exam pass deck surface", () => {
  it("scrubs standalone one-time .apkg framing for Flanders money copy", () => {
    const raw =
      "300 Dutch MO civics cards. $19 one-time .apkg, plus a 60-question Dutch diagnostic.";
    const out = scrubStandaloneDeckProductFraming(raw, FLANDERS_MO_DECK_SLUG);
    expect(out).not.toMatch(/\$19 one-time/i);
    expect(out).not.toMatch(/one-time \.apkg/i);
    expect(out).toContain("Exam Pass");
  });

  it("frames Flanders deck SEO, JSON-LD, and facts as Exam Pass", () => {
    const catalog = getCatalogDeckBySlug(FLANDERS_MO_DECK_SLUG);
    if (!catalog) throw new Error("missing flanders deck");
    const priced = resolveDeckPriceForRender(catalog);
    const description = buildDeckSeoDescription(catalog);
    expect(description).not.toMatch(/one-time —/i);
    expect(description).toContain("Exam Pass");

    const product = buildDeckPageJsonLd(priced)["@graph"].find((n) => n["@type"] === "Product");
    expect(product?.name).toContain("Exam Pass");
    expect((product as { description?: string })?.description).not.toMatch(/one-time ownable/i);

    const facts = buildDeckFacts(priced);
    expect(facts.type).toBe("exam_pass_sku");
    expect(facts.exam_pass).toMatchObject({ price_usd: 25 });
    expect(facts.direct_answer).toContain("Exam Pass");
    expect(facts.checkout_url).toContain("exam_pass");
  });

  it("serves mock SKU facts at the unified Exam Pass shape", () => {
    const config = getMockExamConfig(FLANDERS_MO_MOCK_SLUG);
    if (!config) throw new Error("missing flanders mock");
    const facts = buildMockExamSkuFacts(config);
    expect(facts.facts_json).toContain(`/api/facts/${FLANDERS_MO_MOCK_SLUG}`);
    expect(facts.price_usd).toBe(25);
    expect(facts.exam_pass.price_usd).toBe(25);
    expect(facts.description).not.toMatch(/\$19 \/ 300/i);
  });
});