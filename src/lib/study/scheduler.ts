/**
 * Two-button spaced repetition for the Telegram study Mini App.
 * Swipe right = "Know", swipe left = "Again". Pure functions, safe on client and server.
 */

/** [dueAt epoch minutes, interval days, reps, lapses] — compact for Telegram CloudStorage. */
export type CardState = [number, number, number, number];
export type Progress = Record<string, CardState>;
export type Grade = "know" | "again";

export const NEW_CARDS_PER_DAY = 15;
export const AGAIN_DELAY_MINUTES = 10;
export const MAX_INTERVAL_DAYS = 365;
export const MASTERED_INTERVAL_DAYS = 21;
/** Re-show a missed card this many cards later in the same session. */
export const AGAIN_REQUEUE_OFFSET = 4;

const MINUTES_PER_DAY = 24 * 60;

export function nowMinutes(date: Date = new Date()): number {
  return Math.floor(date.getTime() / 60000);
}

export function nextInterval(state: CardState | undefined): number {
  if (!state || state[2] === 0) return 1;
  const [, interval, , lapses] = state;
  if (interval < 1) return 1;
  // Fewer lapses → faster growth, like an ease factor that drops on each lapse.
  const factor = Math.max(1.5, 2.5 - lapses * 0.2);
  return Math.min(MAX_INTERVAL_DAYS, Math.max(interval + 1, Math.round(interval * factor)));
}

export function applyGrade(state: CardState | undefined, grade: Grade, now: number): CardState {
  const reps = (state?.[2] ?? 0) + 1;
  const lapses = state?.[3] ?? 0;
  if (grade === "again") {
    return [now + AGAIN_DELAY_MINUTES, 0, reps, state && state[2] > 0 ? lapses + 1 : lapses];
  }
  const interval = nextInterval(state);
  return [now + interval * MINUTES_PER_DAY, interval, reps, lapses];
}

export function isDue(state: CardState | undefined, now: number): boolean {
  return Boolean(state) && (state as CardState)[0] <= now;
}

export function isMastered(state: CardState | undefined): boolean {
  return Boolean(state) && (state as CardState)[1] >= MASTERED_INTERVAL_DAYS;
}

/** Due reviews first (most overdue first), then up to `newLimit` unseen cards in deck order. */
export function buildSession(
  cardIds: readonly string[],
  progress: Progress,
  now: number,
  newLimit: number = NEW_CARDS_PER_DAY,
): string[] {
  const due = cardIds
    .filter((id) => isDue(progress[id], now))
    .sort((a, b) => progress[a][0] - progress[b][0]);
  const fresh = cardIds.filter((id) => !progress[id]).slice(0, Math.max(0, newLimit));
  return [...due, ...fresh];
}

export type DeckStats = { due: number; fresh: number; learning: number; mastered: number; seen: number };

export function deckStats(cardIds: readonly string[], progress: Progress, now: number): DeckStats {
  let due = 0;
  let fresh = 0;
  let learning = 0;
  let mastered = 0;
  for (const id of cardIds) {
    const s = progress[id];
    if (!s) fresh++;
    else {
      if (s[0] <= now) due++;
      if (isMastered(s)) mastered++;
      else learning++;
    }
  }
  return { due, fresh, learning, mastered, seen: cardIds.length - fresh };
}

/** Split progress JSON into chunks under Telegram CloudStorage's 4096-char value limit. */
export function chunkProgress(progress: Progress, size = 4000): string[] {
  const json = JSON.stringify(progress);
  const chunks: string[] = [];
  for (let i = 0; i < json.length; i += size) chunks.push(json.slice(i, i + size));
  return chunks.length ? chunks : ["{}"];
}

export function joinProgress(chunks: readonly (string | null | undefined)[]): Progress {
  const json = chunks.filter((c): c is string => typeof c === "string").join("");
  if (!json) return {};
  try {
    const parsed = JSON.parse(json) as unknown;
    if (!parsed || typeof parsed !== "object") return {};
    const out: Progress = {};
    for (const [id, v] of Object.entries(parsed as Record<string, unknown>)) {
      if (Array.isArray(v) && v.length === 4 && v.every((n) => typeof n === "number")) out[id] = v as CardState;
    }
    return out;
  } catch {
    return {};
  }
}
