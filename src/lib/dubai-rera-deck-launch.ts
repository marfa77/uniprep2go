import type { CatalogAvailableDeck, Deck, TopicCoverage } from "@/lib/decks";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import { EXAM_PASS_PRICE_USD } from "@/lib/mock-exams/exam-pass-buyer";
import { stripeCheckoutStartPath } from "@/lib/stripe/checkout-start-path";
import {
  DUBAI_RERA_BROKER_DECK_SLUG,
  DUBAI_RERA_BROKER_MOCK_SLUG,
  dubaiReraCuratedBankItemCount,
  dubaiReraCuratedBankItemLabel,
} from "@/lib/dubai-rera-broker-premium";

function upgradeTopicCoverage(topicCoverage: TopicCoverage[], cardCount: number): TopicCoverage[] {
  const perTopic =
    topicCoverage.length > 0 ? Math.max(1, Math.round(cardCount / topicCoverage.length)) : 0;
  return topicCoverage.map((topic) => ({
    ...topic,
    cards: topic.cards === "Planned" ? String(perTopic) : topic.cards,
  }));
}

/**
 * Dubai deck: sell via Stripe Exam Pass (no Gumroad .apkg yet). Removes waitlist / planned copy.
 */
export function applyDubaiReraStripeExamPassLaunch(deck: Deck): Deck {
  if (deck.slug !== DUBAI_RERA_BROKER_DECK_SLUG || deck.status !== "planned") {
    return deck;
  }

  const mock = getMockExamConfig(DUBAI_RERA_BROKER_MOCK_SLUG);
  if (!mock || mock.status !== "live") return deck;

  const cardCount = dubaiReraCuratedBankItemCount();
  const cardLabel = dubaiReraCuratedBankItemLabel();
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
    apkgStatus: "pending",
    checkoutProvider: "Stripe",
    checkoutSeller: "PixID Studio",
    checkoutUrl: checkoutPath,
    title: `${deck.shortName} Anki Deck — ${cardLabel} Flashcards`,
    subtitle: `Anki deck for ${deck.shortName} candidates — ${cardLabel} cards aligned with the free practice test bank.`,
    directAnswer: `The ${deck.shortName} Anki Deck is a **${cardLabel}-card** UniPrep2Go .apkg from the same curated bank as the [Dubai broker practice test](${mockPath}). Purchase the **$${EXAM_PASS_PRICE_USD} Exam Pass** on Stripe for unlimited timed mocks, on-site review, and deck download when the .apkg is linked to your receipt — unofficial practice only, not DLD or RERA material.`,
    lastUpdated: "2027-01-02",
    facts: {
      cards: cardLabel,
      topics: deck.facts.topics,
      formulas: "Recall cards from the curated broker bank (maths, laws, forms, ethics)",
      examYear: "Current DLD exam cycle",
      delivery: `Stripe Exam Pass ($${EXAM_PASS_PRICE_USD} USD) — .apkg when available on your purchase`,
    },
    topicCoverage: upgradeTopicCoverage(deck.topicCoverage, cardCount),
    faqs: [
      {
        question: "How do I buy the Dubai broker deck?",
        answer: `Checkout is the **$${EXAM_PASS_PRICE_USD} Exam Pass** on Stripe — the same product as on the [practice test page](${mockPath}). It unlocks unlimited mocks and includes the Anki deck when the .apkg is ready for download.`,
      },
      {
        question: "Are these official DLD exam cards?",
        answer:
          "No. Cards are independent practice modelled on DLD's published Real Estate Brokerage Practice Guide style — not leaked or official exam content.",
      },
      {
        question: "What file format is delivered?",
        answer:
          "Anki-compatible .apkg through your Exam Pass purchase. Import in Anki desktop, then sync to mobile if you use AnkiWeb.",
      },
    ],
    importSteps: [
      {
        title: "Complete Stripe checkout",
        detail: `Buy the $${EXAM_PASS_PRICE_USD} Exam Pass from this page or the linked practice test.`,
      },
      {
        title: "Download the .apkg when ready",
        detail:
          "When the deck file is attached to your purchase, download it from your buyer account or the email receipt flow UniPrep2Go uses for Exam Pass SKUs.",
      },
      {
        title: "Import into Anki",
        detail: "File → Import in Anki desktop, select the .apkg, and confirm the deck appears in your list.",
      },
    ],
  };

  return launched;
}