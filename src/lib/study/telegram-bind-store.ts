import { getRedisClient } from "@/lib/redis";

export type TelegramExamBind = {
  examSlug: string;
  licenseHash: string | null;
  saleId: string | null;
  email: string | null;
  boundAt: string;
};

type DevMem = typeof globalThis & {
  __uniprep2goTelegramStudyBind?: Map<string, Map<string, TelegramExamBind>>;
};

const BIND_TTL_SECONDS = 60 * 60 * 24 * 365 * 10;

function memoryStore(): Map<string, Map<string, TelegramExamBind>> {
  const g = globalThis as DevMem;
  if (!g.__uniprep2goTelegramStudyBind) g.__uniprep2goTelegramStudyBind = new Map();
  return g.__uniprep2goTelegramStudyBind;
}

export function resetTelegramStudyBindMemoryForTests() {
  (globalThis as DevMem).__uniprep2goTelegramStudyBind = new Map();
}

function userKey(telegramUserId: number | string) {
  return `study:telegram:${String(telegramUserId)}:binds`;
}

export async function readTelegramExamBind(
  telegramUserId: number | string,
  examSlug: string,
): Promise<TelegramExamBind | null> {
  const client = getRedisClient();
  if (client) {
    try {
      const raw = await client.hget<TelegramExamBind>(userKey(telegramUserId), examSlug);
      return raw ?? null;
    } catch (error) {
      console.error("[study/telegram-bind] redis hget failed", error);
      if (process.env.NODE_ENV === "production") return null;
    }
  }
  return memoryStore().get(String(telegramUserId))?.get(examSlug) ?? null;
}

export async function listTelegramExamBinds(telegramUserId: number | string): Promise<TelegramExamBind[]> {
  const client = getRedisClient();
  if (client) {
    try {
      const all = await client.hgetall(userKey(telegramUserId));
      if (!all || typeof all !== "object") return [];
      return Object.values(all as Record<string, TelegramExamBind>);
    } catch (error) {
      console.error("[study/telegram-bind] redis hgetall failed", error);
      if (process.env.NODE_ENV === "production") return [];
    }
  }
  const map = memoryStore().get(String(telegramUserId));
  return map ? [...map.values()] : [];
}

export async function telegramUserOwnsExamSlug(
  telegramUserId: number | string,
  examSlug: string,
): Promise<boolean> {
  return Boolean(await readTelegramExamBind(telegramUserId, examSlug));
}

export async function bindTelegramExamPass(input: {
  telegramUserId: number | string;
  examSlug: string;
  licenseHash?: string | null;
  saleId?: string | null;
  email?: string | null;
}): Promise<void> {
  const bind: TelegramExamBind = {
    examSlug: input.examSlug,
    licenseHash: input.licenseHash ?? null,
    saleId: input.saleId ?? null,
    email: input.email ?? null,
    boundAt: new Date().toISOString(),
  };
  const client = getRedisClient();
  if (client) {
    try {
      const key = userKey(input.telegramUserId);
      await client.hset(key, { [input.examSlug]: bind });
      await client.expire(key, BIND_TTL_SECONDS);
      return;
    } catch (error) {
      console.error("[study/telegram-bind] redis hset failed", error);
      if (process.env.NODE_ENV === "production") throw new Error("TELEGRAM_BIND_STORE_UNAVAILABLE");
    }
  }
  const uid = String(input.telegramUserId);
  const store = memoryStore();
  if (!store.has(uid)) store.set(uid, new Map());
  store.get(uid)!.set(input.examSlug, bind);
}