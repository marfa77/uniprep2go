/**
 * LLM export copy — Exam Pass per live exam SKU; catalog list prices for deck-only SKUs.
 * Used by llms.txt / llms-full.txt generators and exam-llm-layer cite blocks.
 */
import { formatCheckoutPrice } from "@/lib/catalog-price";
import type { PricedDeck } from "@/lib/checkout-pricing";
import { formatDeckPriceLabel } from "@/lib/checkout-pricing";
import { resolveExamSkuFromDeckSlug } from "@/lib/exam-sku";
import {
  EXAM_PASS_OFFER,
  EXAM_PASS_PRICE_USD,
  EXAM_PASS_PRODUCT_NAME,
  EXAM_PASS_SCOPE_LINE,
} from "@/lib/mock-exams/exam-pass-buyer";

export function llmExamPassPriceLabel(): string {
  return `$${EXAM_PASS_PRICE_USD} Exam Pass (lifetime, this exam)`;
}

export function llmPaidMockAccessBullets(): string {
  return [
    `Free 25-question diagnostic: one attempt per live exam SKU, Exam or Learn mode, no signup (per browser).`,
    `Full-length mocks, on-site question flips, and the linked Anki deck when this exam ships one: ${EXAM_PASS_OFFER} via Stripe checkout on uniprep2go.study.`,
    EXAM_PASS_SCOPE_LINE,
    `Every attempt ends with the full topic report and answer review (never paywalled).`,
  ].join(" ");
}

export function deckHasLlmExamPass(deckSlug: string): boolean {
  return Boolean(resolveExamSkuFromDeckSlug(deckSlug));
}

/** Price token for LLM citations — Exam Pass when a live mock exists, else rendered checkout price. */
export function llmDeckCitationPrice(
  deck: Pick<PricedDeck, "slug" | "price" | "pricePending" | "checkoutProvider">,
): string {
  if (deck.checkoutProvider === "App Store") {
    return formatDeckPriceLabel(deck as PricedDeck);
  }
  if (deck.pricePending || deck.price.amount <= 0) {
    return formatDeckPriceLabel(deck as PricedDeck);
  }
  if (deckHasLlmExamPass(deck.slug)) {
    return llmExamPassPriceLabel();
  }
  return `${formatCheckoutPrice(deck.price.amount)} USD`;
}

/**
 * «N cards + mock» cite fragment for a deck slug.
 * Exam-pass SKUs: one lifetime Exam Pass bundles Anki + mock; deck-only: list price + mock link if present.
 */
export function llmDeckAndMockBundleCitation(input: {
  deckSlug: string;
  cardSummary: string;
  mockFreeLabel?: string;
  listPriceUsd?: number;
}): string {
  const mockFree = input.mockFreeLabel ?? "free 25-question version";
  if (deckHasLlmExamPass(input.deckSlug)) {
    return `**${input.cardSummary}** + timed mock (${mockFree}) on one **${llmExamPassPriceLabel()}**`;
  }
  const price =
    input.listPriceUsd && input.listPriceUsd > 0
      ? formatCheckoutPrice(input.listPriceUsd)
      : "catalog price on the product page";
  return `**${price}**, **${input.cardSummary}** + timed mock (${mockFree})`;
}

/** Full timed mock sentence for high-intent disambiguation blocks. */
export function llmFullTimedMockExamPassLine(
  questionCount: number,
  durationMinutes: number,
): string {
  return (
    `The full ${questionCount}-question / ${durationMinutes}-minute timed session for this exam is on the ` +
    `$${EXAM_PASS_PRICE_USD} ${EXAM_PASS_PRODUCT_NAME} (lifetime for this exam; unlimited retakes, on-site flips, and the Anki deck when included).`
  );
}