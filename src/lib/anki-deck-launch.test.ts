import { describe, expect, it } from "vitest";
import series65Bank from "@/data/mock-exams/series-65-readiness-check.json";
import {
  applyAnkiDeckLaunch,
  buildGumroadCheckoutUrl,
  estimateAnkiDeckCardCount,
  isBuildingAnkiDeckSlug,
  isLaunchableAnkiDeckSlug,
} from "./anki-deck-launch";
import { getCatalogDeckBySlug, getDeckBySlug } from "./decks";
import { getMockExamConfig } from "./mock-exams/configs";
import { buildLinkedDeckRepairUrl } from "./mock-exams/scoring";

describe("anki-deck-launch", () => {
  it("recognizes building deck slugs from gumroad catalog", () => {
    expect(isBuildingAnkiDeckSlug("hvac-epa-608-anki-deck")).toBe(true);
    expect(isBuildingAnkiDeckSlug("cfa-level-1-anki-deck")).toBe(false);
  });

  it("does not launch planned decks that only have permalink stubs", () => {
    expect(isLaunchableAnkiDeckSlug("series-65-anki-deck")).toBe(true);
    const stubOnly = applyAnkiDeckLaunch({
      slug: "zz-stub-only-anki-deck",
      category: "professional",
      status: "planned",
      title: "Stub",
      shortName: "Stub",
      subtitle: "A planned deck",
      directAnswer: "Planned",
      lastUpdated: "2026-08-06",
      audience: "Test",
      format: ".apkg",
      facts: {
        cards: "Planned",
        topics: "Test",
        formulas: "Planned",
        examYear: "Current",
        delivery: "Planned",
      },
      topicCoverage: [],
      sampleCards: [],
      faqs: [],
    });
    expect(stubOnly.status).toBe("planned");
  });

  it("launches money, force-launch, and apkg-ready wave SKUs; keeps stub-only planned", () => {
    expect(isLaunchableAnkiDeckSlug("series-65-anki-deck")).toBe(true);
    expect(isLaunchableAnkiDeckSlug("ace-cpt-anki-deck")).toBe(true);
    expect(isLaunchableAnkiDeckSlug("fl-real-estate-anki-deck")).toBe(true);
    expect(isLaunchableAnkiDeckSlug("dele-a2-ccse-spanish-citizenship-bundle")).toBe(true);
    expect(isLaunchableAnkiDeckSlug("cdl-general-knowledge-anki-deck")).toBe(false);
    expect(isLaunchableAnkiDeckSlug("ct-real-estate-anki-deck")).toBe(false);

    const money = getCatalogDeckBySlug("series-65-anki-deck");
    expect(money?.status).toBe("available");
    expect(money?.checkoutUrl).toContain("gumroad.com/l/series-65-anki-deck");
    expect(money?.facts.cards).toBe(String(series65Bank.length));
    expect(money?.sampleCards.length).toBeGreaterThanOrEqual(3);
    expect(money?.sampleCards[0]?.question.length).toBeGreaterThan(20);

    const ace = getCatalogDeckBySlug("ace-cpt-anki-deck");
    expect(ace?.status).toBe("available");
    expect(ace?.facts.cards).toBe("300");
    expect(ace?.checkoutUrl).toContain("gumroad.com/l/ace-cpt-anki-deck");
    expect(ace?.lastUpdated).toBe("2026-08-13");
    expect(ace?.sampleCards).toHaveLength(3);
    expect(ace?.sampleCards[0]?.imageUrl).toBe("/samples/ace-cpt-anki-deck-sample-1.webp");
    expect(ace?.sampleCards.map((card) => card.question)).toEqual([
      "Midway through a session, client Rachel reports right-knee pain of 6/10 during squats. She slipped on ice two days ago, and the knee looks swollen. What should trainer Ben do?",
      "During a submaximal talk test, the trainer raises treadmill workload each minute while the client recites a short passage. At which point is the first ventilatory threshold (VT1) identified?",
      "Right after a hard bike sprint interval, a client wants to stop pedaling and sit down at once. Why should the trainer have them keep pedaling easily for a few minutes?",
    ]);
    expect(ace?.sampleCards.map((card) => card.imageUrl)).toEqual([
      "/samples/ace-cpt-anki-deck-sample-1.webp",
      "/samples/ace-cpt-anki-deck-sample-2.webp",
      "/samples/ace-cpt-anki-deck-sample-3.webp",
    ]);
    expect(new Set(ace?.sampleCards.map((card) => card.answer)).size).toBe(3);

    expect(isLaunchableAnkiDeckSlug("luxembourg-vivre-ensemble-anki-deck")).toBe(true);
    const lux = getCatalogDeckBySlug("luxembourg-vivre-ensemble-anki-deck");
    expect(lux?.status).toBe("available");
    expect(lux?.facts.cards).toBe("478");
    expect(lux?.checkoutUrl).toContain("gumroad.com/l/luxembourg-vivre-ensemble-anki-deck");
    expect(lux?.lastUpdated).toBe("2026-09-27");
    expect(lux?.sampleCards).toHaveLength(6);
    expect(lux?.sampleCards[0]?.imageUrl).toBe(
      "/samples/luxembourg-vivre-ensemble-anki-deck-sample-fr-1.webp",
    );
    expect(lux?.sampleCards[3]?.imageUrl).toBe(
      "/samples/luxembourg-vivre-ensemble-anki-deck-sample-1.webp",
    );
    expect(lux?.sampleCards[0]?.question).toContain("Conseil d’État");
    expect(lux?.sampleCards[3]?.question).toContain("Council of State");
    const luxFaqQuestions = lux?.faqs.map((faq) => faq.question) ?? [];
    expect(new Set(luxFaqQuestions).size).toBe(luxFaqQuestions.length);
    expect(lux?.faqs.some((faq) => /60-question/.test(faq.answer))).toBe(false);

    const stateRe = getCatalogDeckBySlug("fl-real-estate-anki-deck");
    expect(stateRe?.status).toBe("available");
    expect(stateRe?.checkoutUrl).toContain("gumroad.com/l/fl-real-estate-anki-deck");
    expect(stateRe?.apkgStatus).toBe("ready");

    const noApkgYet = getDeckBySlug("ct-real-estate-anki-deck");
    expect(noApkgYet?.status).toBe("planned");
  });

  it("estimates wave deck card counts from mock bank size", () => {
    expect(estimateAnkiDeckCardCount("series-65-anki-deck")).toBe(series65Bank.length);
  });

  it("retires the duplicate L&H mock in favour of the canonical readiness check", () => {
    expect(getMockExamConfig("life-health-insurance-readiness-check")).toBeUndefined();
    expect(getMockExamConfig("life-and-health-insurance-readiness-check")?.linkedDeckSlug).toBe(
      "life-and-health-insurance-exam-anki-deck",
    );
  });

  it("builds deck repair URLs with weak topic ids", () => {
    expect(
      buildLinkedDeckRepairUrl("series-65-anki-deck", [
        {
          topicId: "ethics",
          topicLabel: "Laws & ethics",
          scorePercent: 40,
          targetPercent: 70,
          action: "Drill",
        },
      ]),
    ).toBe("/decks/series-65-anki-deck?topics=ethics#repair");
  });

  it("builds gumroad checkout urls from permalink", () => {
    expect(buildGumroadCheckoutUrl("hvac-epa-608-anki-deck")).toBe(
      "https://pixidstudio.gumroad.com/l/hvac-epa-608-anki-deck?wanted=true",
    );
  });

  it("estimates card count from linked mock topics", () => {
    expect(estimateAnkiDeckCardCount("hvac-epa-608-anki-deck")).toBe(200);
    expect(estimateAnkiDeckCardCount("leed-green-associate-anki-deck")).toBe(220);
  });

  it("launches planned building decks as available with ready apkg when uploaded", () => {
    const launched = applyAnkiDeckLaunch({
      slug: "leed-green-associate-anki-deck",
      category: "professional",
      status: "planned",
      title: "LEED Green Associate Anki Deck",
      shortName: "LEED GA",
      subtitle: "A planned spaced-repetition deck for LEED GA.",
      directAnswer: "Planned product.",
      lastUpdated: "2026-06-02",
      audience: "LEED candidates.",
      format: ".apkg",
      coverImage: "/covers/leed-green-associate-anki-deck.webp",
      facts: {
        cards: "Planned",
        topics: "LEED topics",
        formulas: "Planned",
        examYear: "Current",
        delivery: "Planned",
      },
      topicCoverage: [{ name: "Core", examWeight: "25 questions", cards: "Planned" }],
      sampleCards: [],
      faqs: [],
    });

    expect(launched.status).toBe("available");
    if (launched.status === "available") {
      expect(launched.apkgStatus).toBe("ready");
      expect(launched.checkoutUrl).toContain("leed-green-associate-anki-deck");
      expect(launched.checkoutProvider).toBe("Gumroad");
      expect(launched.facts.cards).toBe("220");
      expect(launched.facts.delivery).toContain("instant download");
      expect(launched.importSteps?.length).toBeGreaterThan(0);
    }
  });

  it("exposes launched EPA deck in catalog with checkout and ready apkg", () => {
    const epa = getCatalogDeckBySlug("hvac-epa-608-anki-deck");
    expect(epa).toBeDefined();
    expect(epa?.status).toBe("available");
    expect(epa?.apkgStatus).toBe("ready");
    expect(epa?.checkoutUrl).toContain("gumroad.com/l/hvac-epa-608-anki-deck");
    expect(epa?.coverImage).toBe("/covers/hvac-epa-608-anki-deck.webp");
    expect(epa?.sampleCards).toHaveLength(3);
    expect(epa?.sampleCards.map((card) => card.imageUrl)).toEqual([
      "/samples/hvac-epa-608-anki-deck-sample-1.webp",
      "/samples/hvac-epa-608-anki-deck-sample-2.webp",
      "/samples/hvac-epa-608-anki-deck-sample-3.webp",
    ]);
  });

  it("exposes launched BMS deck in catalog with checkout and ready apkg", () => {
    const bms = getCatalogDeckBySlug("bms-building-automation-anki-deck");
    expect(bms).toBeDefined();
    expect(bms?.status).toBe("available");
    expect(bms?.apkgStatus).toBe("ready");
    expect(bms?.checkoutUrl).toContain("gumroad.com/l/bms-building-automation-anki-deck");
    expect(bms?.sampleCards).toHaveLength(3);
    expect(bms?.sampleCards.map((card) => card.imageUrl)).toEqual([
      "/samples/bms-building-automation-anki-deck-sample-1.webp",
      "/samples/bms-building-automation-anki-deck-sample-2.webp",
      "/samples/bms-building-automation-anki-deck-sample-3.webp",
    ]);
  });

  it("exposes launched ASHRAE deck with sample card screenshots", () => {
    const ashrae = getCatalogDeckBySlug("ashrae-certifications-anki-deck");
    expect(ashrae).toBeDefined();
    expect(ashrae?.status).toBe("available");
    expect(ashrae?.apkgStatus).toBe("ready");
    expect(ashrae?.checkoutUrl).toContain("gumroad.com/l/ashrae-certifications-anki-deck");
    expect(ashrae?.sampleCards).toHaveLength(3);
    expect(ashrae?.sampleCards.map((card) => card.imageUrl)).toEqual([
      "/samples/ashrae-certifications-anki-deck-sample-1.webp",
      "/samples/ashrae-certifications-anki-deck-sample-2.webp",
      "/samples/ashrae-certifications-anki-deck-sample-3.webp",
    ]);
  });

  it("exposes launched CDCP deck with sample card screenshots", () => {
    const cdcp = getCatalogDeckBySlug("cdcp-anki-deck");
    expect(cdcp).toBeDefined();
    expect(cdcp?.status).toBe("available");
    expect(cdcp?.apkgStatus).toBe("ready");
    expect(cdcp?.checkoutUrl).toContain("gumroad.com/l/cdcp-anki-deck");
    expect(cdcp?.sampleCards).toHaveLength(3);
    expect(cdcp?.sampleCards.map((card) => card.imageUrl)).toEqual([
      "/samples/cdcp-anki-deck-sample-1.webp",
      "/samples/cdcp-anki-deck-sample-2.webp",
      "/samples/cdcp-anki-deck-sample-3.webp",
    ]);
  });

  it("exposes launched CEM deck with sample card screenshots", () => {
    const cem = getCatalogDeckBySlug("cem-anki-deck");
    expect(cem).toBeDefined();
    expect(cem?.status).toBe("available");
    expect(cem?.apkgStatus).toBe("ready");
    expect(cem?.checkoutUrl).toContain("gumroad.com/l/cem-anki-deck");
    expect(cem?.sampleCards).toHaveLength(3);
    expect(cem?.sampleCards.map((card) => card.imageUrl)).toEqual([
      "/samples/cem-anki-deck-sample-1.webp",
      "/samples/cem-anki-deck-sample-2.webp",
      "/samples/cem-anki-deck-sample-3.webp",
    ]);
  });

  it("exposes launched CFPS deck with sample card screenshots", () => {
    const cfps = getCatalogDeckBySlug("cfps-anki-deck");
    expect(cfps).toBeDefined();
    expect(cfps?.status).toBe("available");
    expect(cfps?.apkgStatus).toBe("ready");
    expect(cfps?.checkoutUrl).toContain("gumroad.com/l/cfps-anki-deck");
    expect(cfps?.sampleCards).toHaveLength(3);
    expect(cfps?.sampleCards.map((card) => card.imageUrl)).toEqual([
      "/samples/cfps-anki-deck-sample-1.webp",
      "/samples/cfps-anki-deck-sample-2.webp",
      "/samples/cfps-anki-deck-sample-3.webp",
    ]);
  });

  it("exposes launched LEED AP BD+C deck with sample card screenshots", () => {
    const leedAp = getCatalogDeckBySlug("leed-ap-bd-c-anki-deck");
    expect(leedAp).toBeDefined();
    expect(leedAp?.status).toBe("available");
    expect(leedAp?.apkgStatus).toBe("ready");
    expect(leedAp?.checkoutUrl).toContain("gumroad.com/l/leed-ap-bd-c-anki-deck");
    expect(leedAp?.sampleCards).toHaveLength(3);
    expect(leedAp?.sampleCards.map((card) => card.imageUrl)).toEqual([
      "/samples/leed-ap-bd-c-anki-deck-sample-1.webp",
      "/samples/leed-ap-bd-c-anki-deck-sample-2.webp",
      "/samples/leed-ap-bd-c-anki-deck-sample-3.webp",
    ]);
  });

  it("exposes launched LEED GA deck with sample card screenshots", () => {
    const leedGa = getCatalogDeckBySlug("leed-green-associate-anki-deck");
    expect(leedGa).toBeDefined();
    expect(leedGa?.status).toBe("available");
    expect(leedGa?.apkgStatus).toBe("ready");
    expect(leedGa?.checkoutUrl).toContain("gumroad.com/l/leed-green-associate-anki-deck");
    expect(leedGa?.sampleCards).toHaveLength(3);
    expect(leedGa?.sampleCards.map((card) => card.imageUrl)).toEqual([
      "/samples/leed-green-associate-anki-deck-sample-1.webp",
      "/samples/leed-green-associate-anki-deck-sample-2.webp",
      "/samples/leed-green-associate-anki-deck-sample-3.webp",
    ]);
  });

  it("exposes launched MRICS deck with sample card screenshots", () => {
    const mrics = getCatalogDeckBySlug("mrics-anki-deck");
    expect(mrics).toBeDefined();
    expect(mrics?.status).toBe("available");
    expect(mrics?.apkgStatus).toBe("ready");
    expect(mrics?.checkoutUrl).toContain("gumroad.com/l/mrics-anki-deck");
    expect(mrics?.sampleCards).toHaveLength(3);
    expect(mrics?.sampleCards.map((card) => card.imageUrl)).toEqual([
      "/samples/mrics-anki-deck-sample-1.webp",
      "/samples/mrics-anki-deck-sample-2.webp",
      "/samples/mrics-anki-deck-sample-3.webp",
    ]);
  });

  it("exposes launched MRICS QS deck with sample card screenshots", () => {
    const mricsQs = getCatalogDeckBySlug("mrics-quantity-surveying-anki-deck");
    expect(mricsQs).toBeDefined();
    expect(mricsQs?.status).toBe("available");
    expect(mricsQs?.apkgStatus).toBe("ready");
    expect(mricsQs?.checkoutUrl).toContain("gumroad.com/l/mrics-quantity-surveying-anki-deck");
    expect(mricsQs?.sampleCards).toHaveLength(3);
    expect(mricsQs?.sampleCards.map((card) => card.imageUrl)).toEqual([
      "/samples/mrics-quantity-surveying-anki-deck-sample-1.webp",
      "/samples/mrics-quantity-surveying-anki-deck-sample-2.webp",
      "/samples/mrics-quantity-surveying-anki-deck-sample-3.webp",
    ]);
  });

  it("exposes launched NEBOSH deck with sample card screenshots", () => {
    const nebosh = getCatalogDeckBySlug("nebosh-anki-deck");
    expect(nebosh).toBeDefined();
    expect(nebosh?.status).toBe("available");
    expect(nebosh?.apkgStatus).toBe("ready");
    expect(nebosh?.checkoutUrl).toContain("gumroad.com/l/nebosh-anki-deck");
    expect(nebosh?.sampleCards).toHaveLength(3);
    expect(nebosh?.sampleCards.map((card) => card.imageUrl)).toEqual([
      "/samples/nebosh-anki-deck-sample-1.webp",
      "/samples/nebosh-anki-deck-sample-2.webp",
      "/samples/nebosh-anki-deck-sample-3.webp",
    ]);
  });

  it("exposes launched WELL AP deck with sample card screenshots", () => {
    const wellAp = getCatalogDeckBySlug("well-ap-anki-deck");
    expect(wellAp).toBeDefined();
    expect(wellAp?.status).toBe("available");
    expect(wellAp?.apkgStatus).toBe("ready");
    expect(wellAp?.checkoutUrl).toContain("gumroad.com/l/well-ap-anki-deck");
    expect(wellAp?.sampleCards).toHaveLength(3);
    expect(wellAp?.sampleCards.map((card) => card.imageUrl)).toEqual([
      "/samples/well-ap-anki-deck-sample-1.webp",
      "/samples/well-ap-anki-deck-sample-2.webp",
      "/samples/well-ap-anki-deck-sample-3.webp",
    ]);
  });

  it("exposes launched GMAT Focus deck with sample card screenshots", () => {
    const gmat = getCatalogDeckBySlug("gmat-focus-anki-deck");
    expect(gmat).toBeDefined();
    expect(gmat?.status).toBe("available");
    expect(gmat?.sampleCards).toHaveLength(3);
    expect(gmat?.sampleCards.map((card) => card.imageUrl)).toEqual([
      "/samples/gmat-focus-anki-deck-sample-1.webp",
      "/samples/gmat-focus-anki-deck-sample-2.webp",
      "/samples/gmat-focus-anki-deck-sample-3.webp",
    ]);
    expect(gmat?.faqs.some((faq) => /200/i.test(faq.answer))).toBe(true);
    expect(gmat?.directAnswer).toMatch(/live UniPrep2Go/i);
    expect(gmat?.directAnswer).not.toMatch(/not yet available/i);
    expect(gmat?.facts.delivery).toMatch(/Gumroad/i);
  });

  it("exposes launched Digital SAT deck as a live Gumroad product, not waitlist copy", () => {
    const sat = getCatalogDeckBySlug("sat-anki-deck");
    expect(sat).toBeDefined();
    expect(sat?.status).toBe("available");
    expect(sat?.apkgStatus).toBe("ready");
    expect(sat?.title).toBe("Digital SAT Anki Deck — 160 Flashcards");
    expect(sat?.checkoutUrl).toContain("gumroad.com/l/sat-anki-deck");
    expect(sat?.directAnswer).toMatch(/live UniPrep2Go/i);
    expect(sat?.directAnswer).not.toMatch(/not yet available|planned UniPrep2Go/i);
    expect(sat?.facts.delivery).toMatch(/instant download/i);
    expect(sat?.lastUpdated).toBe("2026-10-04");
    expect(sat?.faqs.some((faq) => /160/i.test(faq.answer))).toBe(true);
    expect(sat?.sampleCards).toHaveLength(3);
  });


  it("exposes launched PMP deck with sample card screenshots", () => {
    const pmp = getCatalogDeckBySlug("pmp-anki-deck");
    expect(pmp).toBeDefined();
    expect(pmp?.status).toBe("available");
    expect(pmp?.apkgStatus).toBe("ready");
    expect(pmp?.title).toBe("PMP Anki Deck — 346 Flashcards");
    expect(pmp?.checkoutUrl).toContain("gumroad.com/l/pmp-anki-deck");
    expect(pmp?.sampleCards).toHaveLength(3);
    expect(pmp?.sampleCards.map((card) => card.imageUrl)).toEqual([
      "/samples/pmp-anki-deck-sample-1.webp",
      "/samples/pmp-anki-deck-sample-2.webp",
      "/samples/pmp-anki-deck-sample-3.webp",
    ]);
    expect(pmp?.faqs.some((faq) => /346/i.test(faq.answer))).toBe(true);
  });

  it("launches all building deck slugs into catalog", () => {
    const slugs = [
      "hvac-epa-608-anki-deck",
      "bms-building-automation-anki-deck",
      "leed-green-associate-anki-deck",
      "mrics-anki-deck",
      "gmat-focus-anki-deck",
      "sat-anki-deck",
      "pmp-anki-deck",
    ];

    for (const slug of slugs) {
      const deck = getCatalogDeckBySlug(slug);
      expect(deck, slug).toBeDefined();
      expect(deck?.checkoutUrl, slug).toMatch(/gumroad\.com\/l\//);
    }
  });
});
