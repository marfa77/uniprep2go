import { createHash, createHmac, randomBytes, timingSafeEqual } from "crypto";
import { getRedisClient } from "@/lib/redis";
import { normalizeBuyerEmail } from "./normalize-email";

export const BUYER_MAGIC_LINK_TTL_SEC = 60 * 15;

export type BuyerMagicLinkGrant = {
  email: string;
  expiresAt: number;
};

type DevMem = typeof globalThis & {
  __uniprep2goBuyerMagic?: Map<string, BuyerMagicLinkGrant>;
};

function devStore(): Map<string, BuyerMagicLinkGrant> {
  const g = globalThis as DevMem;
  if (!g.__uniprep2goBuyerMagic) g.__uniprep2goBuyerMagic = new Map();
  return g.__uniprep2goBuyerMagic;
}

export function resetBuyerMagicLinkMemoryForTests() {
  (globalThis as DevMem).__uniprep2goBuyerMagic = new Map();
}

function tokenSecret(): string | null {
  const configured =
    process.env.STRIPE_DOWNLOAD_SECRET?.trim() ||
    process.env.MOCK_PASS_SECRET?.trim() ||
    process.env.LEARN_ACCESS_SECRET?.trim();
  if (configured) return configured;
  if (process.env.NODE_ENV !== "production") return "dev-buyer-magic-secret";
  return null;
}

export function isBuyerMagicLinkReady(): boolean {
  return tokenSecret() !== null;
}

function timingSafeEqualString(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  try {
    return timingSafeEqual(Buffer.from(a), Buffer.from(b));
  } catch {
    return false;
  }
}

export function hashBuyerMagicLinkToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

function grantKey(tokenHash: string) {
  return `buyer:magic:${tokenHash}`;
}

export function verifyBuyerMagicLinkTokenShape(token: string): boolean {
  const secret = tokenSecret();
  if (!secret || !token) return false;
  const dot = token.indexOf(".");
  if (dot <= 0) return false;
  const raw = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  const expected = createHmac("sha256", secret).update(raw).digest("base64url");
  return timingSafeEqualString(sig, expected);
}

export async function issueBuyerMagicLinkToken(email: string): Promise<string | null> {
  const secret = tokenSecret();
  if (!secret) return null;
  const normalized = normalizeBuyerEmail(email);
  if (!normalized) return null;

  const raw = randomBytes(24).toString("base64url");
  const sig = createHmac("sha256", secret).update(raw).digest("base64url");
  const token = `${raw}.${sig}`;
  const grant: BuyerMagicLinkGrant = {
    email: normalized,
    expiresAt: Math.floor(Date.now() / 1000) + BUYER_MAGIC_LINK_TTL_SEC,
  };
  const tokenHash = hashBuyerMagicLinkToken(token);

  const client = getRedisClient();
  if (client) {
    try {
      await client.set(grantKey(tokenHash), grant, { ex: BUYER_MAGIC_LINK_TTL_SEC });
      return token;
    } catch (error) {
      console.error("[buyer-magic] store failed", error);
      if (process.env.NODE_ENV === "production") return null;
    }
  } else if (process.env.NODE_ENV === "production") {
    return null;
  }
  devStore().set(tokenHash, grant);
  return token;
}

/**
 * Single-use: returns grant and removes it from the store.
 */
export async function consumeBuyerMagicLinkToken(token: string): Promise<BuyerMagicLinkGrant | null> {
  if (!verifyBuyerMagicLinkTokenShape(token)) return null;
  const now = Math.floor(Date.now() / 1000);
  const tokenHash = hashBuyerMagicLinkToken(token);

  const client = getRedisClient();
  if (client) {
    try {
      const grant = await client.get<BuyerMagicLinkGrant>(grantKey(tokenHash));
      if (!grant || grant.expiresAt < now) {
        await client.del(grantKey(tokenHash));
        return null;
      }
      await client.del(grantKey(tokenHash));
      return grant;
    } catch (error) {
      console.error("[buyer-magic] consume failed", error);
      return null;
    }
  }

  if (process.env.NODE_ENV === "production") {
    return null;
  }

  const grant = devStore().get(tokenHash);
  if (!grant || grant.expiresAt < now) {
    devStore().delete(tokenHash);
    return null;
  }
  devStore().delete(tokenHash);
  return grant;
}

/** Emailed URL — opens confirm page; scanners must not consume the token on GET. */
export function buyerMagicLinkUrl(token: string, siteUrl: string): string {
  const base = siteUrl.replace(/\/$/, "");
  return `${base}/login/confirm?token=${encodeURIComponent(token)}`;
}