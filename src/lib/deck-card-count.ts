import waveDeckSpecs from "@/data/wave-deck-specs.json";
import { getCatalogDeckBySlug } from "@/lib/decks";
import { getAllMockExams, getMockExamConfig } from "@/lib/mock-exams/configs";

type WaveSpecRow = { cardCount?: number; mockSlug?: string; deckSlug?: string };

const waveByDeck = waveDeckSpecs as Record<string, WaveSpecRow>;

/** Unique card count from wave spec, linked mock `ankiDeckCardCount`, or catalog `facts.cards`. */
export function resolveDeckCardCount(deckSlug: string): number | null {
  const spec = waveByDeck[deckSlug];
  if (typeof spec?.cardCount === "number" && spec.cardCount > 0) {
    return spec.cardCount;
  }

  const mockSlug = spec?.mockSlug ?? getAllMockExams().find((m) => m.linkedDeckSlug === deckSlug)?.slug;
  const config = mockSlug ? getMockExamConfig(mockSlug) : null;
  if (typeof config?.ankiDeckCardCount === "number" && config.ankiDeckCardCount > 0) {
    return config.ankiDeckCardCount;
  }

  const deck = getCatalogDeckBySlug(deckSlug);
  const parsed = deck?.facts?.cards?.match(/^(\d+)/)?.[1];
  if (parsed) {
    const n = Number(parsed);
    if (Number.isFinite(n) && n > 0) return n;
  }
  return null;
}

export function formatDeckCardCountLabel(deckSlug: string, languageHint?: string): string | null {
  const n = resolveDeckCardCount(deckSlug);
  if (!n) return null;
  return languageHint ? `${n} ${languageHint} cards` : `${n} cards`;
}