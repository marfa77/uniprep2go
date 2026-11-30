import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { getCatalogDeckBySlug, getDeckBySlug } from "./decks";
import {
  buildDeckSeoDescription,
  buildDeckSeoHeadline,
  buildDeckSeoTitle,
  buildDeckSearchFaqs,
  buildDeckSeoMetaDescription,
} from "./deck-seo";

describe("deck SEO magnets", () => {
  beforeEach(() => {
    delete process.env.CATALOG_KEY;
  });

  afterEach(() => {
    delete process.env.CATALOG_KEY;
  });

  it("keeps acronyms and proper nouns cased in the default deck meta", () => {
    const pack = buildDeckSeoMetaDescription(getDeckBySlug("cfa-level-1-pass-pack")!);
    expect(pack).toContain("$29 one-time");
    expect(pack).toContain("Anki");
    expect(pack).toContain("CFA Level 1");
    expect(pack).not.toMatch(/\b(anki|pdf|cfa level)\b/);
    const ptcb = buildDeckSeoMetaDescription(getDeckBySlug("ptcb-2026-pass-pack")!);
    expect(ptcb).toContain("$24 one-time");
    expect(ptcb).toContain("PTCE");
    expect(ptcb).toContain("DSCSA");
    const uscis = buildDeckSeoMetaDescription(getDeckBySlug("us-citizenship-anki-deck")!);
    expect(uscis).toContain("USCIS");
    expect(uscis).not.toContain(". .apkg");
  });

  it("prefixes deck meta description with catalog list price when title omits dollar", () => {
    const deck = getCatalogDeckBySlug("nebosh-anki-deck");
    expect(deck).toBeDefined();
    const description = buildDeckSeoDescription(deck!);
    expect(description.slice(0, 24)).toMatch(/\$\d/);
  });

  it("does not duplicate 2026 in PTCB pass pack SEO title", () => {
    const deck = getCatalogDeckBySlug("ptcb-2026-pass-pack");
    expect(deck).toBeDefined();
    expect(buildDeckSeoTitle(deck!)).not.toMatch(/2026 PTCB 2026/);
  });

  it("pairs the FRM deck with the free mock in title and headline", () => {
    const deck = getDeckBySlug("frm-part-1-anki-deck");
    expect(deck).toBeDefined();

    expect(buildDeckSeoTitle(deck!)).toContain("FRM Part 1 Anki Deck");
    expect(buildDeckSeoTitle(deck!)).toContain("Free Mock");

    expect(buildDeckSeoHeadline(deck!)).toContain("Free Timed Mock");
    expect(buildDeckSeoDescription(deck!)).toContain("timed mock");
    expect(buildDeckSeoDescription(deck!)).toContain("Not GARP material");
  });

  it("does not double the unit in civics deck titles", () => {
    const deck = getDeckBySlug("us-citizenship-anki-deck");
    expect(deck).toBeDefined();
    expect(buildDeckSeoTitle(deck!)).toBe("U.S. Citizenship Exam Prep | 128 Flashcards");
  });

  it("uses the live 250-card California DRE count, not the retired 400", () => {
    const deck = getDeckBySlug("california-real-estate-exam-anki-deck");
    expect(deck?.facts.cards).toBe("250");
    expect(buildDeckSeoTitle(deck!)).toContain("250");
    expect(buildDeckSeoTitle(deck!)).not.toContain("400");
    expect(buildDeckSeoHeadline(deck!)).toContain("250");
    expect(buildDeckSeoDescription(deck!)).toContain("250");
  });

  it("frames SIE as exam prep with free mock", () => {
    const deck = getDeckBySlug("sie-exam-anki-deck");
    expect(buildDeckSeoTitle(deck!)).toContain("SIE");
    expect(buildDeckSeoTitle(deck!)).toContain("Mock");
  });

  it("adds search FAQs with practice test question when a mock is linked", () => {
    const deck = getDeckBySlug("frm-part-1-anki-deck");
    const faqs = buildDeckSearchFaqs(deck!);

    expect(faqs.some((faq) => faq.question.includes("practice test"))).toBe(true);
    expect(faqs.some((faq) => faq.question.includes("flashcards"))).toBe(true);
  });

  it("uses exam prep framing for language decks without anki-first titles", () => {
    const deck = getDeckBySlug("leben-in-deutschland-anki-deck");
    expect(buildDeckSeoTitle(deck!)).toContain("Exam Prep");
    expect(buildDeckSeoTitle(deck!)).not.toContain("UniPrep2Go");
  });

  it("drops the year from CFA Level 2 formula sheet title", () => {
    const deck = getDeckBySlug("cfa-level-2-formula-reference-2026");
    expect(deck).toBeDefined();
    expect(buildDeckSeoTitle(deck!)).toBe(
      "CFA Level 2 Formula Sheet — 281 Formulas, Free Preview",
    );
    expect(buildDeckSeoHeadline(deck!)).toContain("Free Preview");
    expect(buildDeckSeoHeadline(deck!)).not.toMatch(/2026/);
  });

  it("uses a stable CAT4 exam prep description and keywords", () => {
    const deck = getDeckBySlug("cat4-level-d-anki-deck-printable-pdf");
    expect(deck).toBeDefined();
    expect(buildDeckSeoTitle(deck!)).toContain("CAT4 Level D Exam Prep");
    expect(buildDeckSeoDescription(deck!)).toContain("49-page printable PDF");
    expect(buildDeckSeoDescription(deck!)).toContain("GL Assessment");
    expect(buildDeckSeoDescription(deck!)).toContain("spatial");
  });
});
