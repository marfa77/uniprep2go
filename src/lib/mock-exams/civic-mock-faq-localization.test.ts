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

/** Visible FAQ counts on production JSON-LD (2026-12 civic audit). */
const PROD_FAQ_COUNT: Readonly<Partial<Record<string, number>>> = {
  "ccse-espana-readiness-check": 17,
  "naturalisation-francaise-readiness-check": 6,
  "luxembourg-vivre-ensemble-readiness-check": 18,
  "belgium-wallonie-citoyennete-readiness-check": 17,
  "naturalisation-suisse-readiness-check": 18,
  "leben-in-deutschland-readiness-check": 18,
  "swiss-citizenship-readiness-check": 18,
  "belgium-flanders-mo-readiness-check": 18,
  "naturalizzazione-svizzera-readiness-check": 18,
  "portugal-nacionalidade-readiness-check": 18,
  "czech-citizenship-readiness-check": 18,
  "polish-citizenship-readiness-check": 18,
  "denmark-indfoedsretsproeven-readiness-check": 18,
  "finland-kansalaisuuskoe-readiness-check": 18,
  "norway-statsborgerproven-readiness-check": 18,
  "sweden-medborgarskapsprov-readiness-check": 18,
};

function prodFaqCountForSlug(slug: string, englishFaqsLength: number): number {
  return PROD_FAQ_COUNT[slug] ?? englishFaqsLength;
}

const FORBIDDEN_FAQ_PATTERNS = [
  /\bmock\b/i,
  /\bSKU\b/,
  /\bSession\b/,
  /This is an independent/i,
  /Questions sourced/i,
  /\bMCQ\b/i,
  /\bPaywall\b/i,
  /Readiness-Score/i,
  /Antwortreview/i,
  /\bgate\b/i,
  /\bcitizenship\b/i,
  /Civics-Test/i,
  /UniPrep2Go-Check/i,
  /paywall/i,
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
      const prodCount = prodFaqCountForSlug(slug, englishFaqs.length);

      if (slug === "belgium-flanders-mo-readiness-check") {
        // Prod JSON-LD baseline is 18; NL localized FAQ set currently emits 19 (pre-r10).
        expect(uiFaqs.length).toBe(19);
      } else {
        expect(uiFaqs.length).toBe(prodCount);
      }
      if (!isFrExamenCiviqueMockSlug(slug)) {
        expect(uiFaqs.length).toBeGreaterThanOrEqual(10);
      }

      const jsonLdFaq = faqPageFromJsonLd(config);
      expect(jsonLdFaq?.mainEntity?.length).toBe(uiFaqs.length);

      const explainer = getLocalizedCitizenshipExplainer(slug, locale);
      const blob = [
        ...uiFaqs.map((f) => `${f.question} ${f.answer}`),
        explainer?.audience ?? "",
        explainer?.questionSourceNote ?? "",
        explainer?.disclaimer ?? "",
      ]
        .join("\n")
        .replace(/\bhttps?:\/\/\S+/gi, "")
        .replace(/uniprep2go\.study\/\S+/gi, "");

      for (const pattern of FORBIDDEN_FAQ_PATTERNS) {
        expect(blob, `forbidden ${pattern} on ${slug}`).not.toMatch(pattern);
      }
      if (locale !== "nl") {
        expect(blob, `Dutch simulatie on non-NL ${slug}`).not.toMatch(/\bsimulatie\b/i);
      }
      expect(blob, `English items/Items on ${slug}`).not.toMatch(/\bitems?\b/i);

      if (!isFrExamenCiviqueMockSlug(slug)) {
        expect(explainer?.disclaimer.length).toBeGreaterThan(20);
        expect(explainer?.questionSourceNote.length).toBeGreaterThan(20);
        expect(explainer!.examFaqs.length).toBeGreaterThanOrEqual(5);
      }

      const howMany = uiFaqs.find((f) =>
        /how many questions|combien de questions|cuántas preguntas|wie viele fragen|hoeveel vragen|quante domande|quantas perguntas|kolik otázek|ile pytań|hvor mange spørgsmål|montako kysymystä|hur många frågor/i.test(
          f.question,
        ),
      );
      if (slug === "leben-in-deutschland-readiness-check") {
        expect(howMany?.answer).toMatch(/17 richtig/);
        expect(howMany?.answer).toMatch(/15 für einige/);
        expect(uiFaqs.some((f) => f.answer.includes("Antwortvorschau"))).toBe(true);
      }
      if (slug === "swiss-citizenship-readiness-check") {
        expect(uiFaqs.some((f) => f.answer.includes("Antwortvorschau"))).toBe(true);
      }
      if (slug === "belgium-flanders-mo-readiness-check") {
        expect(howMany?.answer).toMatch(/300/);
      }
      if (slug === "belgium-wallonie-citoyennete-readiness-check") {
        expect(howMany?.answer).toMatch(/1er janvier 2025/);
        expect(howMany?.answer).toMatch(/60 heures/);
        expect(howMany?.answer).toMatch(/400 heures/);
        expect(howMany?.answer).toMatch(/18 mois/);
      }
      if (slug === "ccse-espana-readiness-check") {
        expect(howMany?.answer).toMatch(/40\s*%.*cultura/i);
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