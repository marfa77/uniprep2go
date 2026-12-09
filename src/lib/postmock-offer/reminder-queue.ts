import { getRedisClient } from "@/lib/redis";
import { POSTMOCK_OFFER_REMINDER_LEAD_MS, POSTMOCK_OFFER_REMINDER_ZSET_KEY } from "./constants";

type DevMem = typeof globalThis & {
  __uniprep2goPostmockReminderDue?: Map<string, number>;
};

function memoryDue(): Map<string, number> {
  const g = globalThis as DevMem;
  if (!g.__uniprep2goPostmockReminderDue) g.__uniprep2goPostmockReminderDue = new Map();
  return g.__uniprep2goPostmockReminderDue;
}

export function resetPostmockOfferReminderMemoryForTests() {
  (globalThis as DevMem).__uniprep2goPostmockReminderDue = new Map();
}

export function postmockOfferReminderDueScore(expiresAtIso: string): number {
  return Date.parse(expiresAtIso) - POSTMOCK_OFFER_REMINDER_LEAD_MS;
}

export async function schedulePostmockOfferReminder(token: string, dueAtMs: number): Promise<void> {
  const client = getRedisClient();
  if (client) {
    try {
      await client.zadd(POSTMOCK_OFFER_REMINDER_ZSET_KEY, { score: dueAtMs, member: token });
      return;
    } catch (error) {
      console.error("[postmock-offer] reminder zadd failed", error);
      if (process.env.NODE_ENV === "production") return;
    }
  }
  memoryDue().set(token, dueAtMs);
}

export async function unschedulePostmockOfferReminder(token: string): Promise<void> {
  await claimPostmockOfferReminderFromQueue(token);
}

/** Returns true when this caller removed the token from the due queue (atomic claim). */
export async function claimPostmockOfferReminderFromQueue(token: string): Promise<boolean> {
  const client = getRedisClient();
  if (client) {
    try {
      const removed = await client.zrem(POSTMOCK_OFFER_REMINDER_ZSET_KEY, token);
      return Number(removed) > 0;
    } catch (error) {
      console.error("[postmock-offer] reminder zrem failed", error);
      if (process.env.NODE_ENV === "production") return false;
    }
  }
  return memoryDue().delete(token);
}

export async function listPostmockOfferReminderDueTokens(nowMs: number): Promise<string[]> {
  const client = getRedisClient();
  if (client) {
    try {
      const members = await client.zrange<string[]>(POSTMOCK_OFFER_REMINDER_ZSET_KEY, 0, nowMs, {
        byScore: true,
      });
      return members ?? [];
    } catch (error) {
      console.error("[postmock-offer] reminder zrange failed", error);
      if (process.env.NODE_ENV === "production") return [];
    }
  }
  const out: string[] = [];
  for (const [token, due] of memoryDue()) {
    if (due <= nowMs) out.push(token);
  }
  return out;
}