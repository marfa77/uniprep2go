import { getCatalogDeckBySlug, getDeckBySlug } from "@/lib/decks";
import { getAllMockExams, getMockExamConfig } from "@/lib/mock-exams/configs";
import type { MockExamConfig } from "@/lib/mock-exams/types";
import { isCatalogKeyFileSku } from "@/lib/catalog-key";

export type ExamSku = {
  /** Canonical key for entitlements and checkout metadata (live mock slug when present). */
  examSlug: string;
  mockSlug: string | null;
  deckSlug: string | null;
  /** Short title for product naming, e.g. "Belgium Flanders MO Exam Pass". */
  productTitle: string;
  hasDeck: boolean;
};

function deckIsPurchasable(slug: string | null): slug is string {
  if (!slug) return false;
  const deck = getCatalogDeckBySlug(slug);
  if (!deck || deck.status !== "available" || !deck.checkoutUrl) return false;
  if (deck.checkoutProvider === "App Store" || deck.checkoutProvider === "Lemon Squeezy") return false;
  return isCatalogKeyFileSku(deck);
}

export function examPassProductName(shortOrFullTitle: string): string {
  const base = shortOrFullTitle.trim();
  if (!base) return EXAM_PASS_GENERIC_FALLBACK;
  if (/\bexam pass$/i.test(base)) return base;
  return `${base} Exam Pass`;
}

const EXAM_PASS_GENERIC_FALLBACK = "UniPrep2Go Exam Pass";

export function getMockSlugForDeckSlug(deckSlug: string): string | null {
  const live = getAllMockExams().find(
    (config) => config.linkedDeckSlug === deckSlug && config.status === "live",
  );
  return live?.slug ?? null;
}

export function resolveExamSkuFromMockSlug(mockSlug: string): ExamSku | null {
  const config = getMockExamConfig(mockSlug);
  if (!config || config.status !== "live") return null;
  return buildExamSku(config);
}

export function resolveExamSkuFromDeckSlug(deckSlug: string): ExamSku | null {
  const mockSlug = getMockSlugForDeckSlug(deckSlug);
  if (mockSlug) {
    return resolveExamSkuFromMockSlug(mockSlug);
  }
  const deck = getCatalogDeckBySlug(deckSlug);
  if (!deck || deck.status !== "available") return null;
  const deckMeta = getDeckBySlug(deckSlug);
  const hasDeck = deckIsPurchasable(deckSlug);
  return {
    examSlug: deckSlug,
    mockSlug: null,
    deckSlug: hasDeck ? deckSlug : null,
    productTitle: examPassProductName(deckMeta?.shortName || deck.title),
    hasDeck,
  };
}

function buildExamSku(config: MockExamConfig): ExamSku {
  const deckSlug = deckIsPurchasable(config.linkedDeckSlug) ? config.linkedDeckSlug : null;
  return {
    examSlug: config.slug,
    mockSlug: config.slug,
    deckSlug,
    productTitle: examPassProductName(config.shortTitle || config.title),
    hasDeck: Boolean(deckSlug),
  };
}

/** All live exam SKUs for docs and admin reporting. */
export function listLiveExamSkus(): ExamSku[] {
  return getAllMockExams()
    .filter((config) => config.status === "live")
    .map((config) => buildExamSku(config));
}

export function listExamSkusWithDecks(): ExamSku[] {
  return listLiveExamSkus().filter((sku) => sku.hasDeck);
}

export function listExamSkusWithoutDecks(): ExamSku[] {
  return listLiveExamSkus().filter((sku) => !sku.hasDeck);
}