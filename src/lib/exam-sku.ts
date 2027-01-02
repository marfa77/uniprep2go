import { getCatalogDeckBySlug } from "@/lib/decks";
import { getAllMockExams, getMockExamConfig } from "@/lib/mock-exams/configs";
import type { MockExamConfig } from "@/lib/mock-exams/types";
import { isCatalogKeyFileSku } from "@/lib/catalog-key";
import {
  isStandaloneExamPassDeckSlug,
  STANDALONE_EXAM_PASS_DECK_SLUGS,
} from "@/lib/standalone-exam-pass-decks";

export type ExamSku = {
  /** Canonical key for entitlements and checkout metadata (live mock slug when present). */
  examSlug: string;
  mockSlug: string | null;
  deckSlug: string | null;
  /** Short title for product naming, e.g. "Belgium Flanders MO Exam Pass". */
  productTitle: string;
  hasDeck: boolean;
};

/** Deck slugs that sell Exam Pass on a study-hub page but do not bundle a downloadable file yet. */
const EXAM_PASS_ONLY_STUDY_HUB_DECK_SLUGS = new Set(["dubai-rera-broker-anki-deck"]);

export function isExamPassOnlyStudyHubDeck(slug: string): boolean {
  return EXAM_PASS_ONLY_STUDY_HUB_DECK_SLUGS.has(slug);
}

function deckIsPurchasable(slug: string | null): slug is string {
  if (!slug) return false;
  if (EXAM_PASS_ONLY_STUDY_HUB_DECK_SLUGS.has(slug)) return false;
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

function buildStandaloneDeckExamSku(deckSlug: string): ExamSku | null {
  if (!isStandaloneExamPassDeckSlug(deckSlug) || !deckIsPurchasable(deckSlug)) {
    return null;
  }
  const deck = getCatalogDeckBySlug(deckSlug);
  const shortTitle = deck?.shortName?.trim() || deck?.title?.trim() || deckSlug;
  return {
    examSlug: deckSlug,
    mockSlug: null,
    deckSlug,
    productTitle: examPassProductName(shortTitle),
    hasDeck: true,
  };
}

/** Resolve by mock slug or standalone deck entitlement slug. */
export function resolveExamSkuFromExamSlug(examSlug: string): ExamSku | null {
  return (
    resolveExamSkuFromMockSlug(examSlug) ?? buildStandaloneDeckExamSku(examSlug)
  );
}

export function resolveExamSkuFromDeckSlug(deckSlug: string): ExamSku | null {
  const mockSlug = getMockSlugForDeckSlug(deckSlug);
  if (mockSlug) {
    return resolveExamSkuFromMockSlug(mockSlug);
  }
  return buildStandaloneDeckExamSku(deckSlug);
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
  const fromMocks = getAllMockExams()
    .filter((config) => config.status === "live")
    .map((config) => buildExamSku(config));
  const standalone = STANDALONE_EXAM_PASS_DECK_SLUGS.map((slug) =>
    buildStandaloneDeckExamSku(slug),
  ).filter((sku): sku is ExamSku => sku !== null);
  return [...fromMocks, ...standalone];
}

export function listExamSkusWithDecks(): ExamSku[] {
  return listLiveExamSkus().filter((sku) => sku.hasDeck);
}

export function listExamSkusWithoutDecks(): ExamSku[] {
  return listLiveExamSkus().filter((sku) => !sku.hasDeck);
}