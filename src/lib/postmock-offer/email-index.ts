import { getRedisClient } from "@/lib/redis";
import { normalizeBuyerEmail } from "@/lib/buyer/normalize-email";
import { POSTMOCK_OFFER_EMAIL_INDEX_PREFIX, POSTMOCK_OFFER_REDIS_TTL_SEC } from "./constants";

type DevMem = typeof globalThis & {
  __uniprep2goPostmockEmailIndex?: Map<string, Set<string>>;
};

function memoryIndex(): Map<string, Set<string>> {
  const g = globalThis as DevMem;
  if (!g.__uniprep2goPostmockEmailIndex) g.__uniprep2goPostmockEmailIndex = new Map();
  return g.__uniprep2goPostmockEmailIndex;
}

export function resetPostmockOfferEmailIndexMemoryForTests() {
  (globalThis as DevMem).__uniprep2goPostmockEmailIndex = new Map();
}

function indexKey(email: string): string {
  return `${POSTMOCK_OFFER_EMAIL_INDEX_PREFIX}${normalizeBuyerEmail(email)}`;
}

export async function indexPostmockOfferForEmail(email: string, token: string): Promise<void> {
  const normalized = normalizeBuyerEmail(email);
  if (!normalized) return;
  const client = getRedisClient();
  if (client) {
    try {
      const key = indexKey(normalized);
      await client.sadd(key, token);
      await client.expire(key, POSTMOCK_OFFER_REDIS_TTL_SEC);
      return;
    } catch (error) {
      console.error("[postmock-offer] email index sadd failed", error);
      if (process.env.NODE_ENV === "production") return;
    }
  }
  const map = memoryIndex();
  if (!map.has(normalized)) map.set(normalized, new Set());
  map.get(normalized)!.add(token);
}

export async function listPostmockOfferTokensForEmail(email: string): Promise<string[]> {
  const normalized = normalizeBuyerEmail(email);
  if (!normalized) return [];
  const client = getRedisClient();
  if (client) {
    try {
      const members = await client.smembers<string[]>(indexKey(normalized));
      return members ?? [];
    } catch (error) {
      console.error("[postmock-offer] email index smembers failed", error);
      if (process.env.NODE_ENV === "production") return [];
    }
  }
  return [...(memoryIndex().get(normalized) ?? [])];
}