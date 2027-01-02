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
  if (deck.slug !== DUBAI_RERA_BROKER_DECK_SLUG) {
    return deck;
  }

  const mock = getMockExamConfig(DUBAI_RERA_BROKER_MOCK_SLUG);
  if (!mock || mock.status !== "live") return deck;

  const bankLabel = dubaiReraCuratedBankItemLabel();
  const mockPath = `/mock-exams/${DUBAI_RERA_BROKER_MOCK_SLUG}`;
  const returnPath = `/decks/${DUBAI_RERA_BROKER_DECK_SLUG}`;
  const checkoutPath = stripeCheckoutStartPath({
    kind: "exam_pass",
    examSlug: DUBAI_RERA_BROKER_MOCK_SLUG,
    deckSlug: DUBAI_RERA_BROKER_DECK_SLUG,
    returnPath,
  });

  const { apkgStatus: _dropApkg, importSteps: _dropSteps, ...deckRest } = deck;

  const launched: CatalogAvailableDeck = {
    ...deckRest,
    status: "available",
    format: "App",
    checkoutProvider: "Stripe",
    checkoutSeller: "PixID Studio",
    checkoutUrl: checkoutPath,
    title: `${deck.shortName} — Exam Pass & practice tests`,
    subtitle: `Unlimited timed Dubai broker mocks from a ${bankLabel}-item practice bank. Exam Pass on Stripe; no separate file download.`,
    directAnswer: `This page sells the $${EXAM_PASS_PRICE_USD} Exam Pass for the Dubai broker practice test at uniprep2go.study${mockPath}: unlimited full-length mocks, on-site question review, and topic scoring from a ${bankLabel}-item curated bank. No Anki .apkg or other download is sold here yet. Unofficial practice; not DLD or RERA material.`,
    lastUpdated: "2027-01-02",
    facts: {
      cards: `${bankLabel}-item practice bank (mock)`,
      topics: deck.facts.topics,
      formulas: "Covered inside timed mocks — not a separate flashcard file",
      examYear: "Current DLD exam cycle",
      delivery: `Stripe Exam Pass ($${EXAM_PASS_PRICE_USD} USD, lifetime) — mocks and on-site review`,
    },
    topicCoverage: deck.topicCoverage.map((topic) => ({
      ...topic,
      cards: "Same four mock topics — see practice test",
    })),
    faqs: [
      {
        question: "How do I buy unlimited Dubai broker practice tests?",
        answer: `Use Exam Pass checkout on this page or the practice test landing at uniprep2go.study${mockPath}. Price is $${EXAM_PASS_PRICE_USD} USD on Stripe for lifetime access to full mocks and reports.`,
      },
      {
        question: "Is there an Anki .apkg download?",
        answer:
          "Not yet. This SKU is Exam Pass for timed practice tests and on-site review only. We do not list a separate Anki file until one is ready to deliver.",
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