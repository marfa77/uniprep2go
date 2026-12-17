import { describe, expect, it } from "vitest";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import { buildMockExamPageJsonLd } from "@/lib/mock-exams/llm";
import { buildMockExamFaqs } from "@/lib/mock-exams/seo";
import { buildCivicMockExamFaqs } from "@/lib/mock-exams/civic-mock-faq";
import {
  CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG,
  civicMockPageUiLocale,
} from "@/lib/mock-exams/civic-mock-ui-slugs";
import { getLocalizedCitizenshipExplainer } from "@/lib/mock-exams/citizenship-explainer-locale-data";
import { isFrExamenCiviqueMockSlug } from "@/lib/fr-examen-civique-purchase-path";

/** Minimum visible FAQ counts observed on production JSON-LD (2026-12). */
const PROD_MIN_FAQ_COUNT: Readonly<Partial<Record<string, number>>> = {
  "ccse-espana-readiness-check": 17,
  "belgium-flanders-mo-readiness-check": 18,
  "denmark-indfoedsretsproeven-readiness-check": 18,
};

const FORBIDDEN_FAQ_PATTERNS = [
  /\bmock\b/i,
  /\bSKU\b/,
  /\bSession\b/,
  /This is an independent/i,
  /Questions sourced/i,
] as const;

function faqPageFromJsonLd(config: ReturnType<typeof getMockExamConfig>) {
  if (!config) return null;
  const graph = buildMockExamPageJsonLd(config)["@graph"];
  return graph.find((node) => node["@type"] === "FAQPage") as
    | { mainEntity?: Array<{ name: string; acceptedAnswer?: { text: string } }> }
    | undefined;
}

describe("civic localized FAQs", () => {
  it.each(Object.entries(CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG))(
    "%s keeps prod-scale FAQ count and matches JSON-LD",
    (slug, locale) => {
      const config = getMockExamConfig(slug);
      expect(config).toBeTruthy();
      const uiFaqs = buildCivicMockExamFaqs(config!, locale);
      const englishFaqs = buildMockExamFaqs(config!);
      const prodMin = PROD_MIN_FAQ_COUNT[slug] ?? englishFaqs.length;

      expect(uiFaqs.length).toBeGreaterThanOrEqual(prodMin);
      if (!isFrExamenCiviqueMockSlug(slug)) {
        expect(uiFaqs.length).toBeGreaterThanOrEqual(10);
      }

      const jsonLdFaq = faqPageFromJsonLd(config);
      expect(jsonLdFaq?.mainEntity?.length).toBe(uiFaqs.length);

      const blob = uiFaqs
        .map((f) => `${f.question} ${f.answer}`)
        .join("\n")
        .replace(/\bhttps?:\/\/\S+/gi, "")
        .replace(/uniprep2go\.study\/\S+/gi, "");

      for (const pattern of FORBIDDEN_FAQ_PATTERNS) {
        expect(blob, `forbidden ${pattern} on ${slug}`).not.toMatch(pattern);
      }

      if (!isFrExamenCiviqueMockSlug(slug)) {
        const explainer = getLocalizedCitizenshipExplainer(slug, locale);
        expect(explainer?.disclaimer.length).toBeGreaterThan(20);
        expect(explainer?.questionSourceNote.length).toBeGreaterThan(20);
        expect(explainer!.examFaqs.length).toBeGreaterThanOrEqual(5);
      }
    },
  );

  it("CCSE topic blurbs stay exam-specific (not generic template)", () => {
    const explainer = getLocalizedCitizenshipExplainer("ccse-espana-readiness-check", "es");
    expect(explainer).toBeTruthy();
    const constitution = explainer!.topicBlurbs.find((t) => t.id === "constitution");
    expect(constitution?.blurb).toMatch(/Constitución|Cortes|CCSE/i);
    expect(constitution?.blurb).not.toMatch(/^Preguntas de práctica sobre/i);
  });

  it("Polish free-offer JSON-LD does not use w cenie for diagnostic", () => {
    const config = getMockExamConfig("polish-citizenship-readiness-check")!;
    const locale = civicMockPageUiLocale(config.slug)!;
    const graph = buildMockExamPageJsonLd(config)["@graph"];
    const quiz = graph.find((n) => n["@type"] === "Quiz") as {
      offers?: Array<{ price: number; description?: string }>;
    };
    const freeOffer = quiz.offers?.find((o) => o.price === 0);
    expect(freeOffer?.description?.toLowerCase()).not.toContain("w cenie");
    const faqs = buildCivicMockExamFaqs(config, locale);
    expect(faqs.length).toBeGreaterThanOrEqual(buildMockExamFaqs(config).length - 1);
  });
});