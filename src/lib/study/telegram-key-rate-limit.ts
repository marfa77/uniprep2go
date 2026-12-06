import { getRedisClient } from "@/lib/redis";

const WINDOW_SECONDS = 60 * 15;
const MAX_ATTEMPTS = 8;

type DevMem = typeof globalThis & {
  __uniprep2goStudyKeyAttempts?: Map<string, { count: number; resetAt: number }>;
};

function memoryStore(): Map<string, { count: number; resetAt: number }> {
  const g = globalThis as DevMem;
  if (!g.__uniprep2goStudyKeyAttempts) g.__uniprep2goStudyKeyAttempts = new Map();
  return g.__uniprep2goStudyKeyAttempts;
}

export function resetTelegramKeyRateLimitMemoryForTests() {
  (globalThis as DevMem).__uniprep2goStudyKeyAttempts = new Map();
}

function keyFor(telegramUserId: number | string) {
  return `study:key-attempt:${String(telegramUserId)}`;
}

export async function studyKeyAttemptAllowed(telegramUserId: number | string): Promise<boolean> {
  const client = getRedisClient();
  if (client) {
    try {
      const key = keyFor(telegramUserId);
      const count = await client.incr(key);
      if (count === 1) await client.expire(key, WINDOW_SECONDS);
      return count <= MAX_ATTEMPTS;
    } catch (error) {
      console.error("[study/key-rate] redis incr failed", error);
      if (process.env.NODE_ENV === "production") return false;
    }
  }
  const now = Date.now();
  const uid = String(telegramUserId);
  const row = memoryStore().get(uid);
  if (!row || row.resetAt <= now) {
    memoryStore().set(uid, { count: 1, resetAt: now + WINDOW_SECONDS * 1000 });
    return true;
  }
  row.count += 1;
  return row.count <= MAX_ATTEMPTS;
}