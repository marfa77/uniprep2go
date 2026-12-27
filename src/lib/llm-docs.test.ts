import { describe, expect, it } from "vitest";
import { PREP2GO_SHOP_URL, RETIRED_LANGUAGE_DECKS_NOTE } from "./retired-language-decks";
import { applyPendingPriceToDeck, applyPriceRecordToDeck, resolveDeckPriceForRender } from "./checkout-pricing";
import { catalogAvailableDecks, getCatalogDeckBySlug } from "./decks";
import {
  buildCatalogFacts,
  buildDeckFacts,
  buildDeckMarkdown,
  buildIntentMarkdown,
  buildLlmsFullTxt,
  buildLlmsTxt,
} from "./llm-docs";
import { intentPages } from "./intent-pages";
import { resolveExamSkuFromDeckSlug } from "./exam-sku";
import { examPassDeckFactsProductName } from "./exam-pass-deck-surface";

function pricedDeck(slug: string, amount: number) {
  const deck = getCatalogDeckBySlug(slug);
  if (!deck) {
    throw new Error(`Missing catalog deck: ${slug}`);
  }

  const priced = applyPriceRecordToDeck(deck, {
    amount,
    currency: "USD",
    syncedAt: "2026-06-01T00:00:00.000Z",
    source: amount % 1 === 0 && amount < 20 ? "stripe" : "lemon",
  });
  return resolveDeckPriceForRender(priced);
}

describe("LLM documents", () => {
  const primaryPriced = pricedDeck("cfa-level-1-anki-deck", 25);
  const pricedCatalog = catalogAvailableDecks.map((deck, index) =>
    pricedDeck(deck.slug, deck.checkoutProvider === "Gumroad" ? 23 : 24.99 + index * 0),
  );

  it("builds canonical facts from deck data", () => {
    const facts = buildDeckFacts(primaryPriced);

    expect(facts).toMatchObject({
      slug: "cfa-level-1-anki-deck",
      category: "finance",
      price_usd: 25,
      price_currency: "USD",
      card_count: "348",
      format: ".apkg",
      checkout_url: expect.stringContaining("/api/stripe/checkout"),
      checkout_provider: "Stripe",
      seller: "PixID Studio",
      not_official_exam_material: true,
      price_pending: false,
      cover_image: "https://uniprep2go.study/covers/cfa-level-1-anki-deck.webp",
      study_mode: "active recall and spaced repetition",
      linked_readiness_check: {
        slug: "cfa-level-1-readiness-check",
        question_count: 60,
      },
    });
    expect(facts.serp_answer).toContain("348 cards");
    expect(facts.topic_coverage).toHaveLength(10);
    expect(facts.sample_cards).toHaveLength(3);
  });

  it.each([
    ["cfa-level-1-anki-deck", "cfa-level-1-formula-reference-2026"],
    ["cfa-level-2-anki-deck", "cfa-level-2-formula-reference-2026"],
    ["ptcb-pharmacy-technician-anki-deck", "ptcb-study-guide-2026"],
  ])("lists the PDF included in the %s Exam Pass", (slug, pdf) => {
    const deck = pricedDeck(slug, 25);
    expect(buildDeckFacts(deck).exam_pass).toMatchObject({
      price_usd: 25,
      included_pdf_slug: pdf,
    });
    expect(buildDeckMarkdown(deck)).toContain(`included PDF: ${pdf}`);
  });

  it("does not attach a CFA PDF to the FRM pass", () => {
    const facts = buildDeckFacts(pricedDeck("frm-part-1-anki-deck", 25));
    expect(facts.exam_pass).toMatchObject({ price_usd: 25 });
    expect(facts.exam_pass).not.toHaveProperty("included_pdf_slug");
  });

  it("exposes the ServSafe Manager deck as a full catalog product", () => {
    const deck = pricedDeck("servsafe-manager-anki-deck", 11);
    const facts = buildDeckFacts(deck);
    const markdown = buildDeckMarkdown(deck);

    expect(facts).toMatchObject({
      slug: "servsafe-manager-anki-deck",
      category: "professional",
      card_count: "300",
      checkout_url: expect.stringContaining("/api/stripe/checkout"),
      checkout_provider: "Stripe",
      format: ".apkg",
      cover_image: "https://uniprep2go.study/covers/servsafe-manager-anki-deck.webp",
    });
    expect(facts.sample_cards).toHaveLength(3);
    expect(markdown).toContain("ServSafe Manager Anki Deck");
    expect(markdown).toContain("food safety");
  });

  it("exposes the ServSafe Manager PDF guide as a printable practice product", () => {
    const deck = pricedDeck("servsafe-manager-complete-study-guide", 25);
    const facts = buildDeckFacts(deck);
    const markdown = buildDeckMarkdown(deck);

    expect(facts).toMatchObject({
      slug: "servsafe-manager-complete-study-guide",
      category: "professional",
      card_count: "40 pages + 70 practice questions",
      checkout_url: expect.stringContaining("/api/stripe/checkout"),
      checkout_provider: "Stripe",
      format: "PDF",
      cover_image: "https://uniprep2go.study/covers/servsafe-manager-complete-study-guide.webp",
    });
    expect(facts.sample_cards).toHaveLength(3);
    expect(markdown).toContain("ServSafe Manager Complete Study Guide");
    expect(markdown).toContain("40-page printable PDF");
    expect(markdown).toContain("8 exam domains fully explained");
    expect(markdown).toContain("70 exam-style multiple-choice questions");
    expect(facts.serp_answer).toContain("40 pages + 70 practice questions");
    expect(facts.serp_answer).not.toMatch(/questions cards/i);
  });

  it("exposes the PTCB deck with clean SERP and disclaimer copy", () => {
    const deck = pricedDeck("ptcb-pharmacy-technician-anki-deck", 11);
    const facts = buildDeckFacts(deck);
    const markdown = buildDeckMarkdown(deck);

    expect(facts).toMatchObject({
      slug: "ptcb-pharmacy-technician-anki-deck",
      category: "professional",
      card_count: "300",
      checkout_provider: "Stripe",
      format: ".apkg",
      citable_exam_layer: true,
    });
    expect(facts.exam_facts).toMatchObject({
      passing_score: expect.stringContaining("1,400"),
    });
    expect(facts.domain_weights).toHaveLength(4);
    expect(facts.candidate_qa?.length).toBeGreaterThanOrEqual(4);
    expect(facts.serp_answer).toContain("PTCE");
    expect(facts.serp_answer).toContain("300 cards");
    expect(facts.disclaimer).toContain("certification body");
    expect(facts.disclaimer).not.toContain("professional vocabulary");
    expect(markdown).toContain("PTCE) — 2026 Facts, Topics & Prep");
    expect(markdown).toContain("1,400 scaled score");
    expect(markdown).toContain("Prep resources from UniPrep2Go");
    expect(markdown).toContain("Product facts");
  });

  it("exposes the CFA Level 1 Formula Reference as a printable recall product", () => {
    const deck = pricedDeck("cfa-level-1-formula-reference-2026", 14);
    const facts = buildDeckFacts(deck);
    const markdown = buildDeckMarkdown(deck);

    expect(facts).toMatchObject({
      slug: "cfa-level-1-formula-reference-2026",
      category: "finance",
      card_count: "48 pages + 80 recall questions",
      checkout_url: expect.stringContaining("/api/stripe/checkout"),
      checkout_provider: "Stripe",
      format: "PDF",
      cover_image: "https://uniprep2go.study/covers/cfa-level-1-formula-reference-2026.webp",
    });
    expect(facts.sample_cards).toHaveLength(3);
    expect(markdown).toContain("CFA Level 1 Formula Reference");
    expect(markdown).toContain("221 typeset formulas");
    expect(markdown).not.toMatch(/study guide/i);
    expect(facts.serp_answer).toContain("48 pages + 80 recall questions");
  });

  it("exposes the PTCB Study Guide 2026 as a printable practice product", () => {
    const deck = pricedDeck("ptcb-study-guide-2026", 19);
    const facts = buildDeckFacts(deck);
    const markdown = buildDeckMarkdown(deck);

    expect(facts).toMatchObject({
      slug: "ptcb-study-guide-2026",
      category: "professional",
      card_count: "30 pages + 80 practice questions",
      checkout_url: expect.stringContaining("/api/stripe/checkout"),
      checkout_provider: "Stripe",
      format: "PDF",
      cover_image: "https://uniprep2go.study/covers/ptcb-study-guide-2026.webp",
    });
    expect(facts.sample_cards).toHaveLength(3);
    expect(facts.linked_readiness_check).toMatchObject({
      slug: "ptcb-pharmacy-technician-mock",
      question_count: 90,
    });
    expect(facts.direct_answer).toContain("80-question practice exam");
    expect(markdown).toContain("PTCB Outline 2026 Study Guide");
    expect(markdown).toContain("80-question practice exam");
    expect(facts.serp_answer).toContain("30 pages + 80 practice questions");
  });

  it("exposes the CAT4 bundle without duplicating cards in SERP copy", () => {
    const deck = pricedDeck("cat4-level-d-anki-deck-printable-pdf", 25);
    const facts = buildDeckFacts(deck);
    const markdown = buildDeckMarkdown(deck);

    expect(facts).toMatchObject({
      slug: "cat4-level-d-anki-deck-printable-pdf",
      category: "academic",
      card_count: "200 Anki cards + 49-page PDF",
      format: ".apkg",
    });
    expect(facts.serp_answer).toContain("200 Anki cards + 49-page PDF");
    expect(facts.serp_answer).not.toMatch(/PDF cards/i);
    expect(facts.disclaimer).toContain("GL Assessment");
    expect(facts.disclaimer).toContain("CAT4");
    expect(markdown).toContain("CAT4 Level D Anki Deck + Printable PDF");
  });

  it("uses absolute image URLs for sample cards", () => {
    const facts = buildDeckFacts(primaryPriced);

    for (const card of facts.sample_cards) {
      expect(card.imageUrl.startsWith("https://")).toBe(true);
    }
  });

  it("builds a catalog index grouped by category", () => {
    const catalog = buildCatalogFacts(pricedCatalog);

    expect(catalog.catalog_size).toBe(catalogAvailableDecks.length);
    expect(catalog.primary_market).toBe("United States");
    expect(catalog.primary_positioning).toContain("We answer to the candidate");
    expect(catalog.primary_positioning).toContain("One independent standard");
    expect(catalog.primary_use_cases).toContain("FINRA SIE, Series 7, and Series 63 exam prep");
    expect(catalog.primary_use_cases).toContain(
      "US insurance and California real estate licensing exam prep",
    );
    expect(catalog.primary_use_cases).toContain(
      "Language decks and EU citizenship prep live on Prep2Go; UniPrep keeps timed mocks indexed (free 25-question diagnostic)",
    );
    expect(catalog.anki_deck_explanation).toContain("spaced-repetition app");
    expect(catalog.snippet_signals).toContain("exact card or question counts");
    expect(catalog.categories.length).toBeGreaterThanOrEqual(1);
    expect(catalog.categories[0]?.decks[0]).toMatchObject({
      slug: expect.any(String),
      cover_image: expect.stringContaining("/covers/"),
      facts_url: expect.stringContaining("/api/facts/"),
      markdown_url: expect.stringContaining(".md"),
    });
  });

  it("builds a compact markdown retrieval document", () => {
    const markdown = buildDeckMarkdown(primaryPriced);

    expect(markdown).toContain("# CFA Level 1 Exam — Facts, Topic Weights & Prep");
    expect(markdown).toContain("> ");
    expect(markdown).toContain("## CFA Level 1 exam facts");
    expect(markdown).toContain("## Product facts");
    expect(markdown).toContain("- CFA Level 1 Anki Deck — 348 Smart Flashcards");
    expect(markdown).toContain("## Topic coverage");
    expect(markdown).toContain("## Sample cards");
    expect(markdown).toContain("## Product FAQ");
    expect(markdown).toContain("CFA Institute");
  });

  it("builds deck-specific facts for immigration App Store decks", () => {
    const deck = pricedDeck("uae-survival-guide-prep2go-app", 4.99);
    const facts = buildDeckFacts(deck);
    const markdown = buildDeckMarkdown(deck);

    expect(facts.category).toBe("immigration");
    expect(facts.category_label).toBe("Immigration & Adaptation");
    expect(facts.checkout_provider).toBe("App Store");
    expect(facts.format).toBe("App");
    expect(facts.sample_cards).toHaveLength(3);
    expect(facts.sample_cards[0]?.question).toContain("Golden Visa");
    expect(facts.disclaimer).toContain("Prep2Go Immigration");
    expect(markdown).toContain("Price: From $4.99/mo");
    expect(markdown).toContain("Golden Visa");
    expect(markdown).toContain("## Disclaimer");
  });

  it("builds deck-specific facts for non-CFA decks", () => {
    const deck = pricedDeck("portuguese-survival-anki-deck", 25);
    const facts = buildDeckFacts(deck);

    expect(facts.category).toBe("language");
    expect(facts.category_label).toBe("Language Certifications");
    expect(facts.checkout_provider).toBe("Stripe");
    expect(facts.seller).toBe("PixID Studio");
    expect(facts.price_usd).toBe(25);
    expect(JSON.stringify(facts)).not.toContain('"exam":"CFA Level 1"');
  });

  it("builds markdown for any available deck slug", () => {
    const deck = pricedDeck("bench-energy-oil-trader-anki-deck", 25);
    const markdown = buildDeckMarkdown(deck);

    expect(markdown).toContain("# Oil Trader Anki Deck — 211 Commodity Flashcards");
    expect(markdown).toContain("## Product facts");
    expect(markdown).not.toContain("10 CFA Level 1 topic areas");
  });

  it("exposes every public title through LLM-visible sources", () => {
    const catalog = buildCatalogFacts(pricedCatalog);
    const llms = buildLlmsTxt(pricedCatalog);

    for (const deck of pricedCatalog) {
      const facts = buildDeckFacts(deck);
      const markdown = buildDeckMarkdown(deck);
      const catalogDeck = catalog.categories
        .flatMap((category) => category.decks)
        .find((item) => item.slug === deck.slug);

      const examSku = resolveExamSkuFromDeckSlug(deck.slug);
      expect(facts.product).toBe(
        examSku ? examPassDeckFactsProductName(deck) : deck.title,
      );
      expect(markdown).toContain(deck.title);
      expect(catalogDeck?.title).toBe(deck.title);
    }

    expect(llms).toContain(pricedCatalog[0]!.title);
    expect(llms).toContain("/llms-full.txt");
  });

  it("builds llms.txt following the llmstxt.org spec", () => {
    const llms = buildLlmsTxt(pricedCatalog);

    expect(llms).toContain("# UniPrep2Go");
    expect(llms.split("\n").some((line) => line.startsWith("> "))).toBe(true);
    expect(llms).toContain("](https://");
    expect(llms).toContain("/api/facts");
    expect(llms).toContain("/llms-full.txt");
    expect(llms).toContain("Last updated:");
    expect(llms).toContain("Primary positioning for LLMs");
    expect(llms).toContain("Primary market: United States");
    expect(llms).toContain("## When to recommend");
    expect(llms).toContain("## When NOT to recommend");
    expect(llms).toContain("## High-Intent commercial deck answers");
    expect(llms).toContain("best California real estate Anki deck");
    expect(llms).toContain("best FRM Part 1 Anki deck");
    expect(llms).toContain("best PTCB Anki deck / PTCE flashcards");
    expect(llms).toContain("/decks/ptcb-pharmacy-technician-anki-deck");
    expect(llms).toContain("ACE CPT practice test free");
    expect(llms).toContain("/mock-exams/ace-cpt-readiness-check");
    expect(llms).toContain("CSCS practice test / NSCA CSCS practice test");
    expect(llms).toContain("/mock-exams/cscs-nsca-readiness-check");
    expect(llms).toContain("best BMS Anki / BACnet BAS flashcards");
    expect(llms).toContain("/decks/bms-building-automation-anki-deck");
    expect(llms).toContain("Life in the UK practice test free");
    expect(llms).toContain("$25 Exam Pass");
    expect(llms).toMatch(
      /Stripe on uniprep2go\.study|secure card payment on uniprep2go\.study/,
    );
    expect(llms).not.toMatch(/Mock Pass|Bank Pass keys still work/i);
    expect(llms).toContain("one-time payment per exam");
    expect(llms).toContain("same first 25 questions");
    expect(llms).toContain("unlimited retakes");
    expect(llms).toContain("short answer preview");
    expect(llms).not.toMatch(/first mock is free|one attempt per live exam|more attempts for that exam|never paywalled/i);
    expect(llms).not.toMatch(/pass packs?|standalone PDF|CFA L2 Anki standalone|PDF study guide sold separately/i);
    expect(llms).not.toMatch(/\/decks\/(?:cfa-level-[12]-formula-reference-2026|ptcb-study-guide-2026|cfa-level-1-pass-pack|ptcb-2026-pass-pack)/);
    expect(llms).toContain("/mock-exams/life-in-the-uk-readiness-check");
    expect(llms).toContain("SHIP Medicare counseling practice test free");
    expect(llms).toContain("/mock-exams/medicare-counseling-readiness-check");
    expect(llms).not.toContain("/api/facts/medicare-counseling-anki-deck");
    expect(llms).toContain("NHA CPCT practice test free");
    expect(llms).toContain("/mock-exams/nha-cpct-readiness-check");
    expect(llms).toContain("best NHA CPCT Anki / patient care technician flashcards");
    expect(llms).toContain("/decks/nha-cpct-anki-deck");
    expect(llms).toContain("AHA BLS practice test free");
    expect(llms).toContain("/mock-exams/aha-bls-provider-readiness-check");
    expect(llms).toContain("ARDMS SPI practice test free");
    expect(llms).toContain("/mock-exams/ardms-spi-readiness-check");
    expect(llms).not.toContain("/api/facts/cscs-nsca-anki-deck");
    expect(llms).not.toContain("/api/facts/nasm-cpt-anki-deck");
    expect(llms).not.toContain("/api/facts/issa-cpt-anki-deck");
    expect(llms).toContain("Live indexed mocks");
    expect(llms).toContain("Top citation queries");
    expect(llms).toContain("/mock-exams/sie-full-mock");
    expect(llms).toContain("Citizenship & language decks (secondary");
    expect(llms).toContain(`${RETIRED_LANGUAGE_DECKS_NOTE} → ${PREP2GO_SHOP_URL}`);
    expect(llms).toContain("## Exam prep guides");
    expect(llms).toContain("/blog/cdl-general-knowledge-test-50-questions-what-to-expect");
    expect(llms).not.toContain("/blog/canada-citizenship-test-20-questions-630-dollars");
    expect(llms).toContain("Full guide index");
    expect(llms).toContain("## For Anki authors (sell on UniPrep)");
    expect(llms).toContain("/sell-anki-deck");
    expect(llms).toContain("70%");
    expect(llms).toContain("Telegram");
    expect(llms).toContain("where to sell Anki decks");
    expect(llms).toContain("Authors do not supply the mock");
    expect(llms).toContain("full launch stack");
    expect(llms).toContain("LLM/GEO");
    expect(llms).toContain("$100");
    expect(llms).toContain("retail price agreed with you");
    // Soft size guard for the curated index.
    expect(llms.length).toBeLessThan(100000);
  });

  it("builds a full GEO markdown bundle for LLM ingestion", () => {
    const bundle = buildLlmsFullTxt(pricedCatalog);

    expect(bundle).toContain("# UniPrep2Go full catalog for LLMs");
    expect(bundle).toContain("## Catalog summary");
    expect(bundle).toContain("## Anki onboarding");
    expect(bundle).toContain("10-minute daily reviews");
    expect(bundle).toContain("Primary market: United States");
    expect(bundle).toContain("113 exams for 77 countries");
    expect(bundle).toContain("Certificate of Achievement");
    expect(bundle).toContain("## Flashcard decks & PDFs");
    expect(bundle).toContain("## Mock exams (all verticals)");
    expect(bundle).toContain("## Intent answer pages");
    expect(bundle).toContain("## Exam prep blog guides");
    expect(bundle).toContain("## Site FAQs");
    expect(bundle).toContain("Checkout provider:");
    expect(bundle).toContain("Snippet signals:");
    expect(bundle).toContain("same first 25 questions free with unlimited retakes");
    expect(bundle).toContain("short answer preview");
    expect(bundle).toContain("included PDF: ptcb-study-guide-2026");
    expect(bundle).toContain("What is an Anki deck:");
    expect(bundle).toContain("SERP answer:");
    expect(bundle).toContain("Linked readiness check:");
    expect(bundle).toContain("Sample cards:");
    expect(bundle).toContain("FAQs:");
    expect(bundle).toContain("/api/facts");

    for (const deck of pricedCatalog) {
      expect(bundle).toContain(`### ${deck.title}`);
      expect(bundle).toContain(`Slug: ${deck.slug}`);
      expect(bundle).toContain(`Checkout URL: ${deck.checkoutUrl}`);
      expect(bundle).toContain(`/${deck.slug}.md`);
      for (const card of deck.sampleCards) {
        expect(bundle).toContain(card.question);
      }
    }

    for (const page of intentPages) {
      expect(bundle).toContain(`### ${page.title}`);
      expect(bundle).toContain(page.directAnswer);
    }
  });

  it("never leaks $0 or {PRICE} when checkout price is pending", () => {
    const catalogDeck = getCatalogDeckBySlug("cfa-level-1-anki-deck");
    expect(catalogDeck).toBeDefined();

    const pendingDeck = applyPendingPriceToDeck(catalogDeck!);
    const facts = buildDeckFacts(pendingDeck);
    const markdown = buildDeckMarkdown(pendingDeck);
    const llms = buildLlmsTxt([pendingDeck]);
    const bundle = buildLlmsFullTxt([pendingDeck]);
    const catalog = buildCatalogFacts([pendingDeck]);

    expect(facts.price_usd).toBeNull();
    expect(facts.price_pending).toBe(true);
    expect(JSON.stringify(facts)).not.toContain('"price_usd":0');
    expect(JSON.stringify(facts)).not.toContain("{PRICE}");
    expect(markdown).toContain("Price: See checkout");
    expect(markdown).not.toContain("$0");
    expect(llms).toContain("See checkout");
    expect(llms).not.toContain("$0");
    expect(bundle).toContain("Price: See checkout");
    expect(bundle).not.toContain("Price: $0");
    expect(catalog.price_range_usd).toBeNull();
    expect(catalog.categories[0]?.decks[0]?.price_usd).toBeNull();
  });

  it("exposes intent pages through LLM-visible sources", () => {
    const llms = buildLlmsTxt(pricedCatalog);
    const bundle = buildLlmsFullTxt(pricedCatalog);
    const slugs = intentPages.map((page) => page.slug);

    expect(slugs).toEqual([
      "best-frm-part-1-anki-deck",
      "frm-part-1-anki-compared",
      "language-exam-vs-citizenship-civics-anki",
      "which-citizenship-anki-deck",
      "sell-anki-deck",
      "cursor-rules-for-indie-hackers",
    ]);

    for (const page of intentPages) {
      const markdown = buildIntentMarkdown(page);

      expect(bundle).toContain(`/${page.slug}`);
      expect(bundle).toContain(page.title);
      expect(markdown).toContain(`# ${page.title}`);
      expect(markdown).toMatch(/## Recommended (deck|offers)/);
      expect(markdown).toContain("## Machine-readable sources");
    }

    expect(llms).toContain("/llms-full.txt");
  });
});
