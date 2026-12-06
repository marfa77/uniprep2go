import manifest from "@/data/study/manifest.json";
import { resolveExamSkuFromDeckSlug } from "@/lib/exam-sku";

export type StudyDeckManifestEntry = {
  slug: string;
  title: string;
  cardCount: number;
  examSlug: string;
};

export type StudyDeckManifest = {
  generatedAt: string | null;
  decks: StudyDeckManifestEntry[];
};

const parsed = manifest as StudyDeckManifest;

export function studyManifestDecks(): StudyDeckManifestEntry[] {
  return parsed.decks;
}

export function isDeckLoadedInStudyBot(deckSlug: string | null | undefined): boolean {
  if (!deckSlug) return false;
  return parsed.decks.some((d) => d.slug === deckSlug);
}

export function studyDeckManifestEntry(deckSlug: string): StudyDeckManifestEntry | null {
  return parsed.decks.find((d) => d.slug === deckSlug) ?? null;
}

export function examSlugForStudyDeck(deckSlug: string): string | null {
  return studyDeckManifestEntry(deckSlug)?.examSlug ?? resolveExamSkuFromDeckSlug(deckSlug)?.examSlug ?? null;
}

export function deckSlugForExamSlugInBot(examSlug: string): string | null {
  return parsed.decks.find((d) => d.examSlug === examSlug)?.slug ?? null;
}