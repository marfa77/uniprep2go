import { createHash } from "crypto";
import { getRedisClient } from "@/lib/redis";
import { normalizeBuyerEmail } from "./normalize-email";

const WINDOW_SEC = 60 * 60;
const MAX_PER_EMAIL = 5;
const MAX_PER_IP = 30;

type DevMem = typeof globalThis & {
  __uniprep2goBuyerMagicRl?: Map<string, { count: number; expiresAt: number }>;
};

function devRl(): Map<string, { count: number; expiresAt: number }> {
  const g = globalThis as DevMem;
  if (!g.__uniprep2goBuyerMagicRl) g.__uniprep2goBuyerMagicRl = new Map();
  return g.__uniprep2goBuyerMagicRl;
}

export function resetBuyerMagicRateLimitMemoryForTests() {
  (globalThis as DevMem).__uniprep2goBuyerMagicRl = new Map();
}

function rlKey(kind: "email" | "ip", value: string) {
  const digest = createHash("sha256").update(`${kind}:${value}`).digest("hex");
  return `buyer:magic:rl:${digest}`;
}

async function incrementRl(key: string, max: number): Promise<"ok" | "limited"> {
  const client = getRedisClient();
  if (client) {
    try {
      const count = await client.incr(key);
      if (count === 1) {
        await client.expire(key, WINDOW_SEC);
      }
      return count > max ? "limited" : "ok";
    } catch (error) {
      console.error("[buyer-magic] rate limit failed", error);
      return "ok";
    }
  }

  const now = Math.floor(Date.now() / 1000);
  const store = devRl();
  const existing = store.get(key);
  if (!existing || existing.expiresAt < now) {
    store.set(key, { count: 1, expiresAt: now + WINDOW_SEC });
    return "ok";
  }
  existing.count += 1;
  return existing.count > max ? "limited" : "ok";
}

export async function checkBuyerMagicLinkRateLimit(input: {
  email: string;
  ip: string | null;
}): Promise<"ok" | "limited"> {
  const normalized = normalizeBuyerEmail(input.email);
  const emailStatus = await incrementRl(rlKey("email", normalized), MAX_PER_EMAIL);
  if (emailStatus === "limited") return "limited";

  const ip = input.ip?.trim();
  if (!ip) return "ok";
  return incrementRl(rlKey("ip", ip), MAX_PER_IP);
}