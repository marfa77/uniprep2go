import { siteConfig } from "@/lib/site";
import { scrubExamPassBuyerSurface } from "@/lib/public-buy-surfaces";
import { isFrExamenCiviqueMockSlug } from "@/lib/fr-examen-civique-purchase-path";
import { buildFrExamenCiviqueMockFaqs } from "@/lib/fr-examen-civique-mock-surface";
import { getLocalizedCitizenshipExplainer } from "./citizenship-explainer-locale-data";
import { withCivicMockAccessDisclosure } from "./civic-mock-access-faq-locale";
import {
  buildCivicMockFaqTail,
  buildCivicMockSearchFaqs,
  deckIsBuyableForConfig,
} from "./civic-mock-search-faq-locale";
import { EXAM_PASS_PRICE_USD } from "./exam-pass-buyer";
import type { MockRunnerUiLocale } from "./runner-ui-locale-types";
import { buildMockExamFaqs } from "./seo";
import type { MockExamConfig } from "./types";

type Faq = { question: string; answer: string };

function normalizeFaqQuestionKey(question: string): string {
  const words = question
    .trim()
    .toLowerCase()
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .replace(/[^a-z0-9]+/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .sort();
  return words.join(" ");
}

function scrubFaq(faq: Faq): Faq {
  return {
    question: scrubExamPassBuyerSurface(faq.question),
    answer: scrubExamPassBuyerSurface(faq.answer.replaceAll(siteConfig.url, "uniprep2go.study")),
  };
}

export function buildCivicMockExamFaqs(
  config: MockExamConfig,
  locale: MockRunnerUiLocale,
): Faq[] {
  if (locale === "en") {
    return buildMockExamFaqs(config);
  }

  if (isFrExamenCiviqueMockSlug(config.slug) && locale === "fr") {
    return buildFrExamenCiviqueMockFaqs(config).map(scrubFaq);
  }

  const explainer = getLocalizedCitizenshipExplainer(config.slug, locale);
  if (!explainer) {
    return buildMockExamFaqs(config);
  }

  const deckIsBuyable = deckIsBuyableForConfig(config);
  const examFaqs = withCivicMockAccessDisclosure(
    [...explainer.examFaqs],
    locale,
    config,
  );
  const searchFaqs = buildCivicMockSearchFaqs(config, locale, explainer);
  const tailFaqs = buildCivicMockFaqTail(config, locale, explainer, deckIsBuyable);

  const faqs = [...examFaqs, ...searchFaqs, ...tailFaqs];
  const seen = new Set<string>();

  return faqs
    .filter((faq) => {
      const key = normalizeFaqQuestionKey(faq.question);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .map(scrubFaq);
}

/** User-visible JSON-LD Offer copy for Exam Pass on non–FR-civique civic mocks. */
export function civicJsonLdExamPassOfferDescription(
  config: MockExamConfig,
  locale: MockRunnerUiLocale,
): string {
  const faqs = buildCivicMockExamFaqs(config, locale);
  const examPassFaq = faqs.find((faq) => /Exam Pass|Qué es|Was ist|Czym|Co je|Mikä|Hvad er|Vad är/i.test(faq.question));
  if (examPassFaq?.answer) return examPassFaq.answer;
  return scrubExamPassBuyerSurface(
    `One-time $${EXAM_PASS_PRICE_USD} Exam Pass (lifetime for this exam).`,
  );
}