import { describe, expect, it } from "vitest";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import {
  buildMockAnswerBlock,
  buildMockExamFaqs,
  buildMockSeoDescription,
  buildMockSeoPageCopy,
  buildMockSeoTitle,
} from "@/lib/mock-exams/seo";
import { getDeckBySlug } from "@/lib/decks";
import { buildDeckSeoHeadline, buildDeckSeoMetaDescription } from "@/lib/deck-seo";
import { buildMergedDeckFaqs } from "@/lib/deck-faq";
import { pickMockSampleQuestions } from "@/components/mock-exams/mock-sample-questions";
import frBank from "@/data/mock-exams/naturalisation-francaise-readiness-check.json";
import type { MockQuestion } from "@/lib/mock-exams/types";
import { FR_EXAMEN_CIVIQUE_SAMPLE_QUESTION_IDS } from "@/lib/fr-examen-civique-purchase-path";
import { isMockExamRunnable } from "@/lib/mock-exams/question-bank";
import { shouldIndexMockExam } from "@/lib/seo";
import { buildMockExamPageJsonLd } from "@/lib/mock-exams/llm";
import { htmlLangForPathname } from "@/lib/html-lang";

describe("French examen civique surfaces", () => {
  const mock = getMockExamConfig("naturalisation-francaise-readiness-check");
  const deck = getDeckBySlug("naturalisation-francaise-anki-deck");

  it("loads a runnable git bank for the live mock slug", () => {
    expect(isMockExamRunnable("naturalisation-francaise-readiness-check")).toBe(true);
    expect(shouldIndexMockExam("naturalisation-francaise-readiness-check")).toBe(true);
  });

  it("uses French document lang and JSON-LD on FR money URLs", () => {
    expect(htmlLangForPathname("/mock-exams/naturalisation-francaise-readiness-check")).toBe("fr");
    expect(htmlLangForPathname("/decks/naturalisation-francaise-anki-deck")).toBe("fr");
    expect(htmlLangForPathname("/mock-exams/belgium-flanders-mo-readiness-check")).toBe("nl-BE");
    expect(htmlLangForPathname("/decks/belgium-flanders-mo-anki-deck")).toBe("nl-BE");
    expect(mock).toBeDefined();
    const ld = JSON.stringify(buildMockExamPageJsonLd(mock!));
    expect(ld).toMatch(/fr-FR/);
    expect(ld).not.toMatch(/Stripe checkout/i);
    expect(ld).toMatch(/paiement sécurisé/i);
  });

  it("uses official 40/45/80 mock config", () => {
    expect(mock?.questionCount).toBe(40);
    expect(mock?.durationMinutes).toBe(45);
    expect(mock?.passRule.passPercent).toBe(80);
    expect(mock?.topics).toHaveLength(5);
  });

  it("exposes French SEO and FAQs on the mock", () => {
    expect(mock).toBeDefined();
    const title = buildMockSeoTitle(mock!);
    expect(title).toMatch(/examen civique/i);
    expect(title).not.toMatch(/60 Questions/i);
    const desc = buildMockSeoDescription(mock!);
    expect(desc).toMatch(/40/);
    expect(desc).not.toMatch(/entretien/i);
    const faqs = buildMockExamFaqs(mock!);
    expect(faqs.some((f) => f.question.includes("format officiel"))).toBe(true);
    expect(faqs.join(" ")).not.toMatch(/Gumroad|Stripe checkout/i);
    const copy = buildMockSeoPageCopy(mock!);
    expect(copy.headline).toMatch(/examen civique/i);
    const block = buildMockAnswerBlock(mock!);
    expect(block).toMatch(/25/);
    expect(block).toMatch(/à vie|25 \$/i);
  });

  it("pins coherent landing samples", () => {
    expect(mock).toBeDefined();
    const bank = frBank as unknown as MockQuestion[];
    const samples = pickMockSampleQuestions(
      bank,
      5,
      mock!.slug,
      FR_EXAMEN_CIVIQUE_SAMPLE_QUESTION_IDS,
    );
    expect(samples).toHaveLength(5);
    for (const q of samples) {
      const key = q.options.find((o) => o.id === q.correctOptionId)?.text ?? "";
      expect(key.length).toBeGreaterThan(10);
      expect(q.options.every((o) => o.text.length > 5)).toBe(true);
    }
  });

  it("exposes French deck meta and FAQs", () => {
    expect(deck).toBeDefined();
    const headline = buildDeckSeoHeadline(deck!);
    expect(headline).toMatch(/examen civique/i);
    const meta = buildDeckSeoMetaDescription(deck!);
    expect(meta).toMatch(/25/);
    expect(meta).not.toMatch(/Gumroad/i);
    const faqs = buildMergedDeckFaqs(deck!);
    expect(faqs[0]?.question).toMatch(/Exam Pass|examen civique/i);
  });
});