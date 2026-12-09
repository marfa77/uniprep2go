import { getRedisClient } from "@/lib/redis";
import { POSTMOCK_OFFER_REDIS_TTL_SEC } from "./constants";
import { markPostmockOfferReminded, readPostmockOffer, writePostmockOffer } from "./store";
import { claimPostmockOfferReminderFromQueue } from "./reminder-queue";

export const POSTMOCK_OFFER_REMINDER_CLAIM_PREFIX = "postmock:offer:reminder-claim:";

type DevMem = typeof globalThis & {
  __uniprep2goPostmockReminderClaims?: Set<string>;
};

function memoryClaims(): Set<string> {
  const g = globalThis as DevMem;
  if (!g.__uniprep2goPostmockReminderClaims) g.__uniprep2goPostmockReminderClaims = new Set();
  return g.__uniprep2goPostmockReminderClaims;
}

export function resetPostmockOfferReminderClaimMemoryForTests() {
  (globalThis as DevMem).__uniprep2goPostmockReminderClaims = new Set();
}

async function tryAcquireReminderClaim(token: string): Promise<boolean> {
  const client = getRedisClient();
  if (client) {
    try {
      const created = await client.set(`${POSTMOCK_OFFER_REMINDER_CLAIM_PREFIX}${token}`, "1", {
        nx: true,
        ex: POSTMOCK_OFFER_REDIS_TTL_SEC,
      });
      return Boolean(created);
    } catch (error) {
      console.error("[postmock-offer] reminder claim nx failed", error);
      if (process.env.NODE_ENV === "production") return false;
    }
  }
  const claims = memoryClaims();
  if (claims.has(token)) return false;
  claims.add(token);
  return true;
}

/**
 * Atomically take this token off the reminder queue and reserve the one send slot (SET NX + remindedAt).
 */
export async function tryClaimPostmockOfferReminderSend(token: string): Promise<boolean> {
  const removed = await claimPostmockOfferReminderFromQueue(token);
  if (!removed) return false;

  const acquired = await tryAcquireReminderClaim(token);
  if (!acquired) return false;

  const marked = await markPostmockOfferReminded(token);
  if (!marked) {
    await releasePostmockOfferReminderClaim(token);
    return false;
  }
  return true;
}

export async function releasePostmockOfferReminderClaim(token: string): Promise<void> {
  const client = getRedisClient();
  if (client) {
    try {
      await client.del(`${POSTMOCK_OFFER_REMINDER_CLAIM_PREFIX}${token}`);
    } catch {
      /* non-fatal */
    }
    return;
  }
  memoryClaims().delete(token);
}

export async function rollbackPostmockOfferReminderAfterFailedSend(token: string): Promise<void> {
  const record = await readPostmockOffer(token);
  if (record?.remindedAt) {
    await writePostmockOffer({ ...record, remindedAt: null });
  }
  await releasePostmockOfferReminderClaim(token);
}