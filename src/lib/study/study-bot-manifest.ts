import manifest from "@/data/study/manifest.json";

export type StudyBotManifestEntry = {
  slug: string;
  title: string;
  cardCount: number;
  examSlug: string;
};

type StudyBotManifest = {
  generatedAt: string | null;
  decks: StudyBotManifestEntry[];
};

const parsed = manifest as StudyBotManifest;

/** Deck slugs shipped in @uniprep2go_bot — manifest only (safe for client UI). */
export function isDeckLoadedInStudyBot(deckSlug: string | null | undefined): boolean {
  if (!deckSlug) return false;
  return parsed.decks.some((d) => d.slug === deckSlug);
}