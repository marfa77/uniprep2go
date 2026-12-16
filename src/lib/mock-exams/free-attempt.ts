import type { MockSessionMode } from "./session-mode";
import { FREE_ATTEMPT_IP_TTL_SECONDS } from "./free-attempt-ip";

export const FREE_MOCK_STORAGE_KEY = "uniprep2go:mock:freeAttempt";

export type FreeAttemptDraft = {
  answers?: Record<string, string>;
  currentIndex?: number;
  elapsedSeconds?: number;
  startedAt?: string;
};

export type FreeAttemptRecord = {
  slug: string;
  mode: MockSessionMode;
  at: string;
  completed?: boolean;
  attemptSeed?: string;
  draft?: FreeAttemptDraft;
};

type StorageLike = Pick<Storage, "getItem" | "setItem">;

export function readFreeAttempt(storage: StorageLike | null | undefined): FreeAttemptRecord | null {
  if (!storage) return null;
  try {
    const raw = storage.getItem(FREE_MOCK_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<FreeAttemptRecord>;
    return {
      slug: typeof parsed.slug === "string" ? parsed.slug : "unknown",
      mode: parsed.mode === "learn" ? "learn" : "exam",
      at: typeof parsed.at === "string" ? parsed.at : "",
      completed: parsed.completed === true ? true : parsed.completed === false ? false : undefined,
      attemptSeed: typeof parsed.attemptSeed === "string" ? parsed.attemptSeed : undefined,
      draft:
        parsed.draft && typeof parsed.draft === "object" && !Array.isArray(parsed.draft)
          ? (parsed.draft as FreeAttemptDraft)
          : undefined,
    };
  } catch {
    return { slug: "unknown", mode: "exam", at: "" };
  }
}

export function writeFreeAttempt(
  storage: StorageLike | null | undefined,
  record: FreeAttemptRecord,
): void {
  if (!storage) return;
  try {
    storage.setItem(FREE_MOCK_STORAGE_KEY, JSON.stringify(record));
  } catch {
    // Storage disabled (private mode quotas) — the attempt simply is not remembered.
  }
}

/** True when a free diagnostic was completed in this browser (does not block retakes). */
export function isFreeAttemptConsumed(record: FreeAttemptRecord | null | undefined): boolean {
  return record?.completed === true;
}

export function freeAttemptInProgress(
  record: FreeAttemptRecord | null | undefined,
  mockSlug: string,
): boolean {
  if (!record || record.slug !== mockSlug) return false;
  if (record.completed === true) return false;
  const started = Date.parse(record.at);
  if (!Number.isFinite(started)) return false;
  const ageMs = Date.now() - started;
  return ageMs <= FREE_ATTEMPT_IP_TTL_SECONDS * 1000;
}

export function markFreeAttemptStarted(
  storage: StorageLike | null | undefined,
  record: FreeAttemptRecord,
): void {
  writeFreeAttempt(storage, { ...record, completed: false });
}

export function markFreeAttemptCompleted(
  storage: StorageLike | null | undefined,
  record: FreeAttemptRecord,
): void {
  writeFreeAttempt(storage, { ...record, completed: true });
}

/** @deprecated Prefer markFreeAttemptStarted / markFreeAttemptCompleted. */
export function markFreeAttemptUsed(
  storage: StorageLike | null | undefined,
  record: FreeAttemptRecord,
): void {
  markFreeAttemptCompleted(storage, record);
}

export { getLocalStorage as browserStorage } from "@/lib/safe-storage";