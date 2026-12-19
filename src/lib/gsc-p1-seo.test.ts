import { describe, expect, it } from "vitest";
import { getDeckBySlug } from "./decks";
import { buildDeckSeoMetaDescription, buildDeckSeoTitle } from "./deck-seo";
import { getMockExamConfig } from "./mock-exams/configs";
import { buildMockSeoDescription, buildMockSeoTitle } from "./mock-exams/seo";
import { SERP_TITLE_ABSOLUTE_MAX, fitMetaDescription, fitSeoTitle, SEO_META_DESCRIPTION_MAX } from "./seo";

const KEPT_PAGE_META: Array<{ path: string; title: string; description: string }> = [];

function recordPage(path: string, title: string, description: string) {
  KEPT_PAGE_META.push({ path, title, description });
  expect(title.length, `${path} title`).toBeLessThanOrEqual(SERP_TITLE_ABSOLUTE_MAX);
  expect(description.length, `${path} description`).toBeLessThanOrEqual(SEO_META_DESCRIPTION_MAX);
}

describe("GSC P1 kept-page SERP metadata (≤60 title, ≤160 description)", () => {
  it("static support pages", () => {
    recordPage(
      "/study-in-telegram",
      fitSeoTitle("Telegram Exam Pass flashcards | UniPrep2Go", SERP_TITLE_ABSOLUTE_MAX),
      fitMetaDescription(
        "Study Exam Pass flashcards in Telegram (@uniprep2go_bot): swipe to review, free preview per topic, then unlock the full deck with Exam Pass ($25 USD, lifetime per exam).",
      ),
    );
    recordPage(
      "/cfa-level-1-anki-deck-vs-curriculum",
      fitSeoTitle("CFA L1 Anki deck vs official curriculum", SERP_TITLE_ABSOLUTE_MAX),
      fitMetaDescription(
        "CFA Level 1 Anki deck vs official curriculum: 348-card spaced repetition for formulas and definitions vs full CFA Institute readings and practice — how to pair both before 2027 exams.",
      ),
    );
    recordPage(
      "/about",
      fitSeoTitle("About UniPrep2Go", 57),
      fitMetaDescription(
        "Independent exam-prep publisher: timed mocks mapped to official outlines, plus Anki decks and PDFs for weak-topic repair. Not FINRA, CFA Institute, GARP, PTCB, or state exam material.",
      ),
    );
    recordPage(
      "/mock-exams",
      fitSeoTitle("Free Mock Exams 2027 | SIE, CFA, FRM, ServSafe & More", SERP_TITLE_ABSOLUTE_MAX),
      fitMetaDescription(
        "Free timed mocks for SIE, CFA, FRM, ServSafe, PTCB, insurance, and real estate: 25-question start, then $25 Exam Pass for unlimited full attempts with topic scoring and explanations.",
      ),
    );
    recordPage(
      "/finance-anki-decks",
      fitSeoTitle("Finance Anki Decks 2027 | CFA, FRM, SIE, Series 7", SERP_TITLE_ABSOLUTE_MAX),
      fitMetaDescription(
        "Finance Anki decks for SIE, Series 7, CFA, FRM, CFP, and GMAT — each paired with a free timed mock (25 questions to start) and topic scoring before you buy flashcards.",
      ),
    );
  });

  it("priority mocks and decks", () => {
    const mockSlugs = [
      "cfa-level-1-readiness-check",
      "cfa-level-2-readiness-check",
      "frm-part-1-readiness-check",
      "gmat-focus-readiness-check",
      "nclex-rn-readiness-check",
      "series-63-readiness-check",
    ] as const;

    for (const slug of mockSlugs) {
      const config = getMockExamConfig(slug)!;
      const title = buildMockSeoTitle(config);
      const description = buildMockSeoDescription(config);
      recordPage(`/mock-exams/${slug}`, title, description);
    }

    const deckSlugs = [
      "servsafe-manager-complete-study-guide",
      "series-7-anki-deck",
      "pmp-anki-deck",
    ] as const;

    for (const slug of deckSlugs) {
      const deck = getDeckBySlug(slug)!;
      recordPage(`/decks/${slug}`, buildDeckSeoTitle(deck), buildDeckSeoMetaDescription(deck));
    }
  });

  it("records 14 kept URLs for PR table export", () => {
    expect(KEPT_PAGE_META.length).toBe(14);
  });
});