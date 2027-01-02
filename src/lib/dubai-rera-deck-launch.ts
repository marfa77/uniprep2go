import type { CatalogAvailableDeck, Deck } from "@/lib/decks";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import { EXAM_PASS_PRICE_USD } from "@/lib/mock-exams/exam-pass-buyer";
import { stripeCheckoutStartPath } from "@/lib/stripe/checkout-start-path";
import {
  DUBAI_RERA_BROKER_DECK_SLUG,
  DUBAI_RERA_BROKER_MOCK_SLUG,
  dubaiReraCuratedBankItemLabel,
} from "@/lib/dubai-rera-bank-meta";

/**
 * Dubai study-hub page: Stripe Exam Pass for timed mocks (no downloadable .apkg yet).
 */
export function applyDubaiReraStripeExamPassLaunch(deck: Deck): Deck {
  if (deck.slug !== DUBAI_RERA_BROKER_DECK_SLUG || deck.status !== "planned") {
    return deck;
  }

  const mock = getMockExamConfig(DUBAI_RERA_BROKER_MOCK_SLUG);
  if (!mock || mock.status !== "live") return deck;

  const bankLabel = dubaiReraCuratedBankItemLabel();
  const topicPracticeBlurbs: Record<string, string> = {
    "DLD / RERA licensing & broker card":
      "Accreditation, broker card, Trakheesi, and DLD renewal steps.",
    "Dubai property law & registration":
      "Ownership types, DLD registration, and broker duties on title transfers.",
    "Contracts, forms & off-plan / escrow":
      "Forms A–F, escrow accounts, and off-plan marketing rules.",
    "Tenancy, Ejari, ethics & real estate maths":
      "Ejari registration, tenancy disputes, commission ethics, and guide-style maths.",
  };
  const mockPath = `/mock-exams/${DUBAI_RERA_BROKER_MOCK_SLUG}`;
  const returnPath = `/decks/${DUBAI_RERA_BROKER_DECK_SLUG}`;
  const checkoutPath = stripeCheckoutStartPath({
    kind: "exam_pass",
    examSlug: DUBAI_RERA_BROKER_MOCK_SLUG,
    deckSlug: DUBAI_RERA_BROKER_DECK_SLUG,
    returnPath,
  });

  const launched: CatalogAvailableDeck = {
    ...deck,
    status: "available",
    checkoutProvider: "Stripe",
    checkoutSeller: "PixID Studio",
    checkoutUrl: checkoutPath,
    title: `${deck.shortName} — Exam Pass & practice tests`,
    subtitle: `${bankLabel} practice questions with a free diagnostic and unlimited timed mocks via Exam Pass.`,
    directAnswer: `Exam Pass ($${EXAM_PASS_PRICE_USD} USD, lifetime) unlocks full-length Dubai broker readiness mocks at uniprep2go.study${mockPath}, topic scoring, and explanations drawn from ${bankLabel} practice questions. Start with the free diagnostic on the mock page. Unofficial practice; not affiliated with DLD or RERA.`,
    lastUpdated: "2027-01-02",
    facts: {
      cards: `${bankLabel} practice questions`,
      topics: deck.facts.topics,
      formulas: "Covered inside timed mocks — not a separate flashcard file",
      examYear: "Current DLD exam cycle",
      delivery: `Stripe Exam Pass ($${EXAM_PASS_PRICE_USD} USD, lifetime)`,
    },
    topicCoverage: deck.topicCoverage.map((topic) => ({
      ...topic,
      examWeight: "25%",
      cards: topicPracticeBlurbs[topic.name] ?? topic.cards,
    })),
    faqs: [
      {
        question: "How do I buy unlimited Dubai broker practice tests?",
        answer: `Use Exam Pass checkout on this page or the practice test landing at uniprep2go.study${mockPath}. Price is $${EXAM_PASS_PRICE_USD} USD on Stripe for lifetime access to full mocks and reports.`,
      },
      {
        question: "How do I review questions between mocks?",
        answer:
          "Exam Pass includes on-site question review and the flip view on the practice test page. Drill weak topics after each topic report, then retake a full timed mock.",
      },
      {
        question: "Are these official DLD exam questions?",
        answer:
          "No. They are UniPrep2Go practice items modelled on DLD guide themes — not official exam papers.",
      },
    ],
    importSteps: undefined,
  };

  return launched;
}