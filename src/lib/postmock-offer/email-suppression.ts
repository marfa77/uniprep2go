import { getRedisClient } from "@/lib/redis";
import { normalizeBuyerEmail } from "@/lib/buyer/normalize-email";
import { POSTMOCK_OFFER_SUPPRESS_PREFIX } from "./constants";

type DevMem = typeof globalThis & {
  __uniprep2goPostmockSuppress?: Set<string>;
};

function suppressMemory(): Set<string> {
  const g = globalThis as DevMem;
  if (!g.__uniprep2goPostmockSuppress) g.__uniprep2goPostmockSuppress = new Set();
  return g.__uniprep2goPostmockSuppress;
}

export function resetPostmockOfferSuppressionMemoryForTests() {
  (globalThis as DevMem).__uniprep2goPostmockSuppress = new Set();
}

function suppressKey(normalizedEmail: string): string {
  return `${POSTMOCK_OFFER_SUPPRESS_PREFIX}${normalizedEmail}`;
}

export async function suppressPostmockOfferEmailsForAddress(email: string): Promise<void> {
  const normalized = normalizeBuyerEmail(email);
  if (!normalized) return;
  const client = getRedisClient();
  if (client) {
    try {
      await client.set(suppressKey(normalized), { suppressedAt: new Date().toISOString() });
      return;
    } catch (error) {
      console.error("[postmock-offer] suppress write failed", error);
      if (process.env.NODE_ENV === "production") throw error;
    }
  }
  suppressMemory().add(normalized);
}

export async function isPostmockOfferEmailSuppressed(email: string): Promise<boolean> {
  const normalized = normalizeBuyerEmail(email);
  if (!normalized) return false;
  const client = getRedisClient();
  if (client) {
    try {
      const v = await client.get(suppressKey(normalized));
      return v != null;
    } catch (error) {
      console.error("[postmock-offer] suppress read failed", error);
      if (process.env.NODE_ENV === "production") return false;
    }
  }
  return suppressMemory().has(normalized);
}