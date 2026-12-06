import { resolveExamSkuFromDeckSlug } from "@/lib/exam-sku";
import type { TelegramWebAppUser } from "@/lib/telegram-webapp-auth";
import { examSlugForStudyDeck, studyManifestDecks } from "@/lib/study/deck-manifest";
import { telegramUserOwnsExamSlug } from "@/lib/study/telegram-bind-store";
import { STUDY_DECK_LOADERS } from "@/data/study/deck-loaders.generated";

export type StudyCard = {
  id: string;
  topic: string;
  front: string;
  back: string;
  formula?: string;
  example?: string;
  mistake?: string;
};

export type StudyDeck = { slug: string; title: string; cards: StudyCard[] };

export type StudyAccess = "full" | "preview";

export const DEFAULT_STUDY_DECK = studyManifestDecks()[0]?.slug ?? "cfa-level-1-anki-deck";

/** Cards per topic everyone can study without Exam Pass. */
export const PREVIEW_CARDS_PER_TOPIC = 3;

export function isStudyDeckSlug(slug: unknown): slug is string {
  return typeof slug === "string" && Object.hasOwn(STUDY_DECK_LOADERS, slug);
}

export function listStudyDeckSlugs(): string[] {
  return Object.keys(STUDY_DECK_LOADERS);
}

export async function loadStudyDeck(slug: string): Promise<StudyDeck | null> {
  if (!isStudyDeckSlug(slug)) return null;
  return STUDY_DECK_LOADERS[slug]();
}

/** First N cards of every topic, in deck order. */
export function previewCards(cards: readonly StudyCard[], perTopic = PREVIEW_CARDS_PER_TOPIC): StudyCard[] {
  const counts = new Map<string, number>();
  return cards.filter((c) => {
    const n = counts.get(c.topic) ?? 0;
    if (n >= perTopic) return false;
    counts.set(c.topic, n + 1);
    return true;
  });
}

function adminFullAccess(user: TelegramWebAppUser): boolean {
  if (process.env.STUDY_FULL_ACCESS?.trim() === "all") return true;
  const ids = (process.env.STUDY_FULL_ACCESS_TELEGRAM_IDS ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return ids.includes(String(user.id));
}

export async function hasFullAccess(user: TelegramWebAppUser, deckSlug: string): Promise<boolean> {
  if (adminFullAccess(user)) return true;
  const examSlug =
    examSlugForStudyDeck(deckSlug) ?? resolveExamSkuFromDeckSlug(deckSlug)?.examSlug ?? null;
  if (!examSlug) return false;
  return telegramUserOwnsExamSlug(user.id, examSlug);
}