import type { TelegramWebAppUser } from "@/lib/telegram-webapp-auth";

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

/** Decks available in the Mini App. Add a slug here after running scripts/build-study-deck.mjs. */
const DECK_LOADERS: Record<string, () => Promise<StudyDeck>> = {
  "cfa-level-1-anki-deck": async () =>
    (await import("@/data/study/cfa-level-1-anki-deck.json")).default as StudyDeck,
};

export const DEFAULT_STUDY_DECK = "cfa-level-1-anki-deck";

/** Cards per topic everyone can study before purchase access is wired. */
export const PREVIEW_CARDS_PER_TOPIC = 3;

export function isStudyDeckSlug(slug: unknown): slug is string {
  return typeof slug === "string" && Object.hasOwn(DECK_LOADERS, slug);
}

export function listStudyDeckSlugs(): string[] {
  return Object.keys(DECK_LOADERS);
}

export async function loadStudyDeck(slug: string): Promise<StudyDeck | null> {
  if (!isStudyDeckSlug(slug)) return null;
  return DECK_LOADERS[slug]();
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

/**
 * Purchase check — TODO: replace with real buyer authorization (license key / Stripe / Gumroad link).
 * Until then full access is granted only by env:
 *   STUDY_FULL_ACCESS=all                 → everyone (staging / demo)
 *   STUDY_FULL_ACCESS_TELEGRAM_IDS=1,2,3  → listed Telegram user ids
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars -- slug is for the real purchase check
export async function hasFullAccess(user: TelegramWebAppUser, _slug: string): Promise<boolean> {
  if (process.env.STUDY_FULL_ACCESS?.trim() === "all") return true;
  const ids = (process.env.STUDY_FULL_ACCESS_TELEGRAM_IDS ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return ids.includes(String(user.id));
}
