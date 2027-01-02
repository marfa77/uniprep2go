import { describe, expect, it } from "vitest";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import { certificateExamTitle } from "@/lib/certificates/certificate-exam";
import { renderCertificatePng } from "@/lib/certificates/certificate-image";
import { getCatalogDeckBySlug } from "@/lib/decks";
import { resolveExamSkuFromMockSlug } from "@/lib/exam-sku";
import { buildMockExamFacts } from "@/lib/mock-exams/llm";
import { buildDeckSeoMetaDescription } from "@/lib/deck-seo";
import { shouldIndexDeck } from "@/lib/seo";
import {
  DUBAI_RERA_CURATED_BANK_ITEM_COUNT,
  DUBAI_RERA_BROKER_DECK_SLUG,
  DUBAI_RERA_BROKER_MOCK_SLUG,
} from "@/lib/dubai-rera-bank-meta";
import {
  DUBAI_CERTIFICATE_DISCLAIMER,
  isDubaiReraBrokerDeckSlug,
  isDubaiReraBrokerMockSlug,
  usesDubaiReraBrokerPremiumChrome,
} from "./dubai-rera-broker-premium";

describe("dubai stripe exam pass deck catalog", () => {
  it("launches study hub with Exam Pass only — no apkg promise", () => {
    const deck = getCatalogDeckBySlug(DUBAI_RERA_BROKER_DECK_SLUG);
    expect(deck?.status).toBe("available");
    expect(deck && "checkoutUrl" in deck && deck.checkoutUrl).toContain("kind=exam_pass");
    expect(deck?.directAnswer.toLowerCase()).not.toContain("waitlist");
    expect(deck?.directAnswer.toLowerCase()).toContain("not");
    expect(deck?.facts.cards).toContain(String(DUBAI_RERA_CURATED_BANK_ITEM_COUNT));
    expect(deck?.topicCoverage.every((t) => t.cards !== "66" && t.cards !== "67")).toBe(true);
    expect(deck?.importSteps).toBeUndefined();
    expect(deck?.format).toBe("App");
    const meta = buildDeckSeoMetaDescription(deck!);
    expect(meta.toLowerCase()).not.toContain(".apkg");
    expect(meta.toLowerCase()).not.toMatch(/downloadable anki/);
    expect(shouldIndexDeck(deck!)).toBe(true);
    const sku = resolveExamSkuFromMockSlug(DUBAI_RERA_BROKER_MOCK_SLUG);
    expect(sku?.hasDeck).toBe(false);
    const config = getMockExamConfig(DUBAI_RERA_BROKER_MOCK_SLUG)!;
    expect(config.ankiDeckCardCount).toBe(DUBAI_RERA_CURATED_BANK_ITEM_COUNT);
    const facts = buildMockExamFacts(config);
    expect(facts.pricing_note.toLowerCase()).not.toContain("delivers the .apkg");
    expect(facts.pricing_note.toLowerCase()).toContain("no anki");
  });
});

describe("dubai premium chrome slugs", () => {
  it("matches only the Dubai broker SKU pair", () => {
    expect(isDubaiReraBrokerMockSlug(DUBAI_RERA_BROKER_MOCK_SLUG)).toBe(true);
    expect(isDubaiReraBrokerDeckSlug(DUBAI_RERA_BROKER_DECK_SLUG)).toBe(true);
    expect(usesDubaiReraBrokerPremiumChrome(DUBAI_RERA_BROKER_MOCK_SLUG)).toBe(true);
    expect(usesDubaiReraBrokerPremiumChrome("fl-real-estate-readiness-check")).toBe(false);
  });
});

describe("dubai gulf completion certificate", () => {
  it("uses the practice programme title and mandated disclaimer text", async () => {
    const config = getMockExamConfig(DUBAI_RERA_BROKER_MOCK_SLUG)!;
    const title = certificateExamTitle(config);
    expect(title).toContain("DLD / RERA");
    expect(title).toContain("Practice Programme");
    expect(title.toLowerCase()).not.toContain("official");
    expect(title.toLowerCase()).not.toContain("rera certified");

    const png = await renderCertificatePng({
      id: "SAMPLE",
      name: "Aisha Al Mansoori",
      examSlug: DUBAI_RERA_BROKER_MOCK_SLUG,
      examTitle: title,
      score: 82,
      correct: 49,
      total: 60,
      issuedAt: "2026-01-02T12:00:00.000Z",
    });
    expect(png.byteLength).toBeGreaterThan(10_000);
    expect(DUBAI_CERTIFICATE_DISCLAIMER.toLowerCase()).not.toMatch(/\brera certified\b/);
    expect(DUBAI_CERTIFICATE_DISCLAIMER).toContain("Dubai Land Department");
  });
});