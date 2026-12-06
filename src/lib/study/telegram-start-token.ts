import { randomBytes } from "node:crypto";
import { getRedisClient } from "@/lib/redis";

export type TelegramStartTokenPayload = {
  examSlug: string;
  licenseHash: string;
  deckSlug: string | null;
  saleId: string | null;
};

const TOKEN_TTL_SECONDS = 60 * 60 * 24 * 7;
const TOKEN_PREFIX = "study:start:";

type DevMem = typeof globalThis & {
  __uniprep2goTelegramStartToken?: Map<string, TelegramStartTokenPayload>;
};

function memoryStore(): Map<string, TelegramStartTokenPayload> {
  const g = globalThis as DevMem;
  if (!g.__uniprep2goTelegramStartToken) g.__uniprep2goTelegramStartToken = new Map();
  return g.__uniprep2goTelegramStartToken;
}

export function resetTelegramStartTokenMemoryForTests() {
  (globalThis as DevMem).__uniprep2goTelegramStartToken = new Map();
}

function tokenKey(token: string) {
  return `${TOKEN_PREFIX}${token}`;
}

export function createTelegramStartTokenValue(): string {
  return randomBytes(18).toString("base64url");
}

export async function storeTelegramStartToken(
  token: string,
  payload: TelegramStartTokenPayload,
): Promise<void> {
  const client = getRedisClient();
  if (client) {
    try {
      await client.set(tokenKey(token), payload, { ex: TOKEN_TTL_SECONDS });
      return;
    } catch (error) {
      console.error("[study/start-token] redis set failed", error);
      if (process.env.NODE_ENV === "production") throw new Error("TELEGRAM_START_TOKEN_STORE_UNAVAILABLE");
    }
  }
  memoryStore().set(token, payload);
}

/** Single-use: deletes the token when consumed successfully. */
export async function consumeTelegramStartToken(token: string): Promise<TelegramStartTokenPayload | null> {
  const trimmed = token.trim();
  if (!trimmed || trimmed.length > 128) return null;

  const client = getRedisClient();
  if (client) {
    try {
      const key = tokenKey(trimmed);
      const payload = await client.get<TelegramStartTokenPayload>(key);
      if (!payload) return null;
      await client.del(key);
      return payload;
    } catch (error) {
      console.error("[study/start-token] redis consume failed", error);
      if (process.env.NODE_ENV === "production") return null;
    }
  }
  const payload = memoryStore().get(trimmed) ?? null;
  if (payload) memoryStore().delete(trimmed);
  return payload;
}

export const TELEGRAM_BOT_USERNAME = "uniprep2go_bot";

export function telegramStudyStartUrl(token: string): string {
  return `https://t.me/${TELEGRAM_BOT_USERNAME}?start=${encodeURIComponent(token)}`;
}