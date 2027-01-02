import { mockQuestionPhrase } from "@/lib/mock-exams/free-diagnostic";
import type { Deck, DeckFaq } from "./decks";
import { getDeckSeoProfile } from "./deck-seo";
import { getDeckPracticeMock } from "./deck-funnel";
import { buildMockSeoTitle } from "./mock-exams/seo";
import { absoluteUrl } from "./site";
import { getDeckShortPitch, getDeckLongDescription, formatExamFocusedContent } from "./deck-page-copy";
import { getDeckPositioning } from "./deck-positioning";
import { getDeckUniqueContent } from "./deck-money-page-content";
import { getExamFactsProfileForDeck } from "./exam-facts";
import { scrubEurozoneExamFactsProfile } from "./eurozone-exam-pass-page-copy";
import { withMockAccessDisclosure } from "./mock-exams/mock-access-faq";
import {
  isFrExamenCiviqueDeckSlug,
} from "@/lib/fr-examen-civique-purchase-path";
import { buildFrExamenCiviqueDeckFaqs } from "@/lib/fr-examen-civique-deck-surface";
import { isDubaiReraBrokerDeckSlug } from "@/lib/dubai-rera-broker-premium";

function normalizeQuestion(question: string): string {
  return question
    .toLowerCase()
    .replace(/[?.,!]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function dedupeFaqHeadings(faqs: DeckFaq[]): DeckFaq[] {
  const seen = new Set<string>();
  const merged: DeckFaq[] = [];
  for (const faq of faqs) {
    const key = normalizeQuestion(faq.question);
    if (seen.has(key)) continue;
    seen.add(key);
    merged.push(faq);
  }
  return merged;
}

const PRODUCT_QUESTION_PATTERNS = [
  /file format|what format|delivered|download|import|ankidroid|ankimobile|refund|official|endorsed|affiliated|included in|how do buyers|access/,
];

function isProductFaq(faq: DeckFaq): boolean {
  return PRODUCT_QUESTION_PATTERNS.some((pattern) => pattern.test(faq.question));
}

function deckFactStudyClause(cardsLabel: string): string {
  if (/practice questions/i.test(cardsLabel)) {
    return `drill with this deck's ${cardsLabel}`;
  }
  return `drill those sections with this deck's ${cardsLabel}`;
}

function buildExamFaqs(deck: Deck): DeckFaq[] {
  const profile = getDeckSeoProfile(deck);
  const mock = getDeckPracticeMock(deck.slug);
  const pageUrl = absoluteUrl(`/decks/${deck.slug}`);

  const hasCoverageTable = deck.topicCoverage.length > 0;
  const faqs: DeckFaq[] = [
    {
      question: `What should I study first for ${deck.shortName}?`,
      answer: mock
        ? `Take the ${mockQuestionPhrase(mock.questionCount, `${deck.shortName} practice test`)} on UniPrep2Go, note weak topic scores, then ${deckFactStudyClause(deck.facts.cards)}. ${profile.intro}`
        : hasCoverageTable
          ? isDubaiReraBrokerDeckSlug(deck.slug)
            ? `Use the topic coverage table on this page, take the linked practice test, then revisit weak topics using ${deck.facts.cards}. ${profile.intro}`
            : `Use the topic coverage table on this page to match ${deck.facts.topics.toLowerCase()}, then review ${deck.facts.cards} items daily. ${profile.intro}`
          : `Focus daily reviews on ${deck.facts.topics.toLowerCase()}, then rotate ${deck.facts.cards} items with spaced repetition. ${profile.intro}`,
    },
  ];

  if (mock) {
    const mockUrl = absoluteUrl(`/mock-exams/${mock.slug}`);
    faqs.push({
      question: `Is there a free ${deck.shortName} practice test?`,
      answer: isDubaiReraBrokerDeckSlug(deck.slug)
        ? `Yes. Start with the free 25-question diagnostic on ${mockUrl}, then unlock full ${mock.questionCount}-question timed runs with Exam Pass. Topic scoring and explanations stay on the practice test page.`
        : `Yes — ${buildMockSeoTitle(mock)} at ${mockUrl}. The ${deck.shortName} mock has ${mock.questionCount} timed questions, topic scoring, and a study plan that uses this deck.`,
    });
  } else if (deck.slug === "ptcb-study-guide-2026") {
    faqs.push({
      question: "Is this updated for the January 2026 PTCE?",
      answer:
        "Yes. Chapter sizes follow the 2026 domain weights — Federal Requirements at 18.75% with DSCSA, and compounding/alligation removed. The 80-question practice exam is distributed 28/15/19/18 by domain. Take the 90-question online PTCB mock (free 25-question version) for timed domain scoring before or after the PDF exam.",
    });
  } else if (deck.slug === "cfa-level-1-formula-reference-2026") {
    faqs.push({
      question: "Does this pair with the CFA Level 1 Anki deck?",
      answer:
        "Yes, as two different tools. The PDF is a lookup sheet: 221 formulas in tables with when to use each and the exam trap, all 22 Standards, plus an 80-question recall drill. The 348-card Anki deck is separate practice weighted to the 2026 topic ranges, with a short case or calculation on every front and a worked example and common mistake on every back. Use the PDF to look things up and Anki for daily recall on your phone.",
    });
  } else {
    faqs.push({
      question: `How is this ${deck.shortName} deck organized?`,
      answer: hasCoverageTable
        ? `See the coverage table at ${pageUrl}: ${deck.facts.topics}. Theme rows show how the bank is grouped for daily drilling.`
        : `Cards are grouped around ${deck.facts.topics} for daily drilling — confirm your pathway requirements with official sources.`,
    });
  }

  faqs.push({
    question: `Is this official ${deck.shortName} exam material?`,
    answer:
      deck.faqs.find((f) => /official|endorsed|affiliated/i.test(f.question))?.answer ??
      "No. This is an independent UniPrep2Go study aid and is not affiliated with or endorsed by the exam provider.",
  });

  return faqs.slice(0, 3);
}

/** Single FAQ block: candidate Q&A from exam layer + product/delivery (deduped). */
export function buildMergedDeckFaqs(deck: Deck): DeckFaq[] {
  if (isFrExamenCiviqueDeckSlug(deck.slug)) {
    return buildFrExamenCiviqueDeckFaqs(deck);
  }
  const examProfile = getExamFactsProfileForDeck(deck.slug);
  const candidateFaqs: DeckFaq[] =
    examProfile?.candidate_qa.map((item) => ({
      question: item.q,
      answer: item.a,
    })) ?? [];

  const examFaqs =
    isDubaiReraBrokerDeckSlug(deck.slug)
      ? buildExamFaqs(deck)
      : candidateFaqs.length > 0
        ? candidateFaqs
        : buildExamFaqs(deck);
  const examQuestions = new Set(examFaqs.map((f) => normalizeQuestion(f.question)));

  const productFaqs = deck.faqs.filter((faq) => {
    if (examQuestions.has(normalizeQuestion(faq.question))) return false;
    if (/who is this|does the deck replace|how do I prepare/i.test(faq.question)) return false;
    // Keep competitive GEO FAQs ("best …", free practice test, price anchor) visible on the page.
    if (/what is the best|is there a free .+ practice test|schweser/i.test(faq.question)) return true;
    // Keep FINRA/NASAA retake-wait facts (AEO; digest 2026-10-29).
    if (/retake|waiting period/i.test(faq.question)) return true;
    // Keep pathway / exam-identity honesty FAQs (e.g. language deck vs civics exam).
    if (/which .+ pathways|indfødsrets|civics test|is this the /i.test(faq.question)) return true;
    return isProductFaq(faq);
  });

  const merged = [...examFaqs];
  for (const faq of productFaqs) {
    if (merged.length >= 8) break;
    if (merged.some((m) => normalizeQuestion(m.question) === normalizeQuestion(faq.question))) {
      continue;
    }
    merged.push(faq);
  }

  if (merged.length < 6 && deck.format === ".apkg") {
    const importFaq = deck.faqs.find((f) => /import/i.test(f.question));
    if (importFaq && !merged.some((m) => normalizeQuestion(m.question) === normalizeQuestion(importFaq.question))) {
      merged.push(importFaq);
    }
  }

  const mockSlug = getDeckPracticeMock(deck.slug)?.slug;
  return withMockAccessDisclosure(dedupeFaqHeadings(merged).slice(0, 8), mockSlug);
}

/** Merged FAQs with the answers as the page prints them: exam questions come from the exam-facts block, as written. */
export function visibleDeckFaqs(deck: Deck): DeckFaq[] {
  const examFacts = getExamFactsProfileForDeck(deck.slug);
  const profile = examFacts ? scrubEurozoneExamFactsProfile(examFacts, deck.slug) : null;
  const shown = new Map(
    (profile?.candidate_qa ?? []).map((item) => [item.q.trim().toLowerCase(), item.a]),
  );
  if (isDubaiReraBrokerDeckSlug(deck.slug)) {
    return buildMergedDeckFaqs(deck);
  }
  return buildMergedDeckFaqs(deck).map((faq) => {
    const override = shown.get(faq.question.trim().toLowerCase());
    return {
      question: faq.question,
      answer: override ?? faq.answer,
    };
  });
}

/** Plain text export for boilerplate CI (visible page copy only). */
export function collectDeckPageVisibleText(deck: Deck): string {
  const positioning = getDeckPositioning(deck);
  const unique = getDeckUniqueContent(deck);
  const faqs = buildMergedDeckFaqs(deck);

  const parts = [
    getDeckShortPitch(deck),
    deck.audience,
    getDeckLongDescription(deck),
    deck.facts.topics,
    formatExamFocusedContent(deck),
    positioning.summaryProse,
    ...positioning.ourEdge,
    ...positioning.alternatives.flatMap((a) => [a.type, ...a.tradeoffs]),
    unique
      ? unique
          .replace(/^###\s+/gm, "")
          .replace(/<!--[\s\S]*?-->/g, "")
          .replace(/\*\*/g, "")
      : "",
    ...faqs.map((f) => `${f.question} ${f.answer}`),
  ];

  return parts.filter(Boolean).join("\n");
}
