/**
 * Buyer-facing copy when a deck is sold via Exam Pass (live linked mock), not as a standalone file SKU.
 */
import type { CatalogAvailableDeck } from "@/lib/decks";
import { formatDeckContentLabel } from "@/lib/decks";
import type { PricedDeck } from "@/lib/checkout-pricing";
import { resolveExamSkuFromDeckSlug } from "@/lib/exam-sku";
import { examPassPdfSlug } from "@/lib/exam-pass-materials";
import type { ExamSku } from "@/lib/exam-sku";
import {
  EXAM_PASS_OFFER,
  EXAM_PASS_PRICE_USD,
  EXAM_PASS_PRODUCT_NAME,
  EXAM_PASS_SCOPE_LINE,
} from "@/lib/mock-exams/exam-pass-buyer";
import { publicExamPassCheckoutUrl } from "@/lib/public-buy-surfaces";
import { scrubExamPassBuyerSurface } from "@/lib/public-buy-surfaces";

type DeckCopyDeck = Pick<
  CatalogAvailableDeck,
  "slug" | "shortName" | "title" | "format" | "facts" | "directAnswer"
>;

export function deckHasExamPassSurface(deckSlug: string): boolean {
  return Boolean(resolveExamSkuFromDeckSlug(deckSlug));
}

export function examPassDeckCheckoutUrl(deckSlug: string): string | null {
  return publicExamPassCheckoutUrl({ deckSlug, returnPath: `/decks/${deckSlug}` });
}

function deckExamSku(deckSlug: string): ExamSku | null {
  return resolveExamSkuFromDeckSlug(deckSlug);
}

/** Meta description lead — not a standalone one-time .apkg price. */
export function examPassDeckSnippetLead(deck: Pick<DeckCopyDeck, "slug" | "format">): string {
  const format =
    deck.format === "PDF" ? "PDF" : deck.format.startsWith(".") ? deck.format : ".apkg";
  const sku = deckExamSku(deck.slug);
  // Short on purpose: a long lead crowds the deck's own description out of the 155-char meta.
  if (sku && !sku.mockSlug) {
    return `Exam Pass $${EXAM_PASS_PRICE_USD} lifetime (includes this ${format}) —`;
  }
  return `Exam Pass $${EXAM_PASS_PRICE_USD} lifetime (full mocks + this ${format}) —`;
}

export function examPassDeckJsonLdProductName(deck: Pick<DeckCopyDeck, "shortName">): string {
  return `${EXAM_PASS_PRODUCT_NAME} — ${deck.shortName}`;
}

export function examPassDeckJsonLdDescription(deck: DeckCopyDeck): string {
  const content = formatDeckContentLabel(deck as CatalogAvailableDeck);
  const sku = deckExamSku(deck.slug);
  if (sku && !sku.mockSlug) {
    return (
      `${EXAM_PASS_OFFER} for ${deck.shortName}: downloadable ${content} (${deck.facts.cards}). ` +
      `One-time $${EXAM_PASS_PRICE_USD} lifetime access on uniprep2go.study. Not official exam material.`
    );
  }
  return (
    `${EXAM_PASS_OFFER} for ${deck.shortName}: unlimited full-length mocks and readiness checks for this exam, ` +
    `on-site flip mode for its question bank, and the downloadable ${content} (${deck.facts.cards} cards). ` +
    `${EXAM_PASS_SCOPE_LINE}. Not official exam material.`
  );
}

export function examPassDeckFactsProductName(deck: Pick<DeckCopyDeck, "shortName">): string {
  return examPassDeckJsonLdProductName(deck);
}

/** Rewrite standalone deck/APKG purchase phrasing into Exam Pass framing. */
export function scrubStandaloneDeckProductFraming(text: string, deckSlug?: string): string {
  if (!text?.trim()) return text;
  const p = String(EXAM_PASS_PRICE_USD);
  let out = scrubExamPassBuyerSurface(text);

  const passLine = `Exam Pass $${p} lifetime for this exam`;
  const passIncludesAnki = `Exam Pass $${p} for this exam (includes the Anki deck, full mocks, and on-site flips)`;

  out = out.replace(
    /\$25\s+one-time(?:\s+ownable)?(?:\s+\.apkg)?/gi,
    passLine,
  );
  out = out.replace(/\$25\s*\/\s*(\d[\d,]*)/gi, passIncludesAnki);
  out = out.replace(
    /\$(?:19|23|24|29)\s+one-time(?:\s+ownable)?(?:\s+(?:for both languages|\.apkg))?/gi,
    passLine,
  );
  out = out.replace(/\$(?:19|23)\s*\/\s*(\d[\d,]*)/gi, passIncludesAnki);
  out = out.replace(/\bone-time ownable \.apkg\b/gi, "included in the Exam Pass for this exam");
  out = out.replace(
    /\b(?:Delivered|Sold|Download)(?:ed)?\s+for\s+\$\d+(?:\.\d{2})?\s+through\s+Gumroad\b/gi,
    `Unlocked with the $${p} Exam Pass (secure checkout)`,
  );
  out = out.replace(
    /\bvia\s+(?:Stripe\s+checkout|Exam Pass checkout)\s+on\s+uniprep2go\.study(?:\s+on\s+uniprep2go\.study)?\b/gi,
    "via secure checkout",
  );
  out = out.replace(/\bStripe checkout on uniprep2go\.study\b/gi, "secure checkout");
  out = out.replace(/\bInstant \.apkg download after Stripe checkout\b/gi, "Instant .apkg download after secure checkout");
  out = out.replace(
    /unlock the full (\d+-question )?timed readiness check via Mock Pass/gi,
    `unlock the full $1timed readiness check on the $${p} Exam Pass for this exam`,
  );
  out = out.replace(/\bvia Mock Pass\b/gi, `on the $${p} Exam Pass for this exam`);
  out = out.replace(/\blifetime \.apkg\b/gi, "lifetime Exam Pass (includes the .apkg when this exam ships one)");
  out = out.replace(
    /\b(\d[\d,]*(?:-card)?[^($\n]{0,40})\(\$(?:19|23|25)\)/gi,
    `$1(Exam Pass $${p})`,
  );

  if (deckSlug && deckHasExamPassSurface(deckSlug)) {
    out = out.replace(
      new RegExp(`\\$${p}\\s+one-time`, "gi"),
      `Exam Pass $${p} lifetime for this exam`,
    );
  }

  return out
    .replace(/\bon uniprep2go\.study(?:\s+on uniprep2go\.study)+/gi, "on uniprep2go.study")
  ;
}

export function applyExamPassDeckBuyerCopy(deck: PricedDeck): PricedDeck {
  if (!deckHasExamPassSurface(deck.slug)) return deck;

  const checkout = examPassDeckCheckoutUrl(deck.slug);
  const answer = scrubStandaloneDeckProductFraming(deck.directAnswer, deck.slug);
  const includedPdf = examPassPdfSlug(deck.slug);
  const directAnswer = includedPdf
    ? `${answer} The Exam Pass includes both the Anki deck and the companion PDF in one ZIP download.`
    : /\bExam Pass\b/i.test(answer) ? answer : `${answer} This file is included in the Exam Pass.`;
  const delivery = scrubStandaloneDeckProductFraming(deck.facts.delivery ?? "", deck.slug);

  return {
    ...deck,
    ...(checkout ? { checkoutUrl: checkout } : {}),
    directAnswer,
    facts: {
      ...deck.facts,
      delivery: delivery || deck.facts.delivery,
    },
    faqs: deck.faqs.map((faq) => ({
      ...faq,
      answer: scrubStandaloneDeckProductFraming(faq.answer, deck.slug),
    })),
  };
}