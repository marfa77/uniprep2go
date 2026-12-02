import { createHmac, randomBytes, timingSafeEqual } from "crypto";
import { getRedisClient } from "@/lib/redis";

export const STRIPE_DOWNLOAD_TTL_SEC = 60 * 15;

export type StripeDownloadGrant = {
  sessionId: string;
  deckSlug: string;
  email: string | null;
  expiresAt: number;
};

type DevMem = typeof globalThis & {
  __uniprep2goStripeDownloads?: Map<string, StripeDownloadGrant>;
};

function devStore(): Map<string, StripeDownloadGrant> {
  const g = globalThis as DevMem;
  if (!g.__uniprep2goStripeDownloads) {
    g.__uniprep2goStripeDownloads = new Map();
  }
  return g.__uniprep2goStripeDownloads;
}

export function resetStripeDownloadMemoryForTests() {
  (globalThis as DevMem).__uniprep2goStripeDownloads = new Map();
}

function tokenSecret(): string | null {
  const configured =
    process.env.STRIPE_DOWNLOAD_SECRET?.trim() ||
    process.env.MOCK_PASS_SECRET?.trim() ||
    process.env.LEARN_ACCESS_SECRET?.trim();
  if (configured) return configured;
  if (process.env.NODE_ENV !== "production") return "dev-stripe-download-secret";
  return null;
}

function tokenKey(token: string) {
  return `stripe:dl:${token}`;
}

export async function issueStripeDownloadToken(input: {
  sessionId: string;
  deckSlug: string;
  email: string | null;
}): Promise<string | null> {
  const secret = tokenSecret();
  if (!secret) return null;
  const raw = randomBytes(24).toString("base64url");
  const sig = createHmac("sha256", secret).update(raw).digest("base64url");
  const token = `${raw}.${sig}`;
  const grant: StripeDownloadGrant = {
    sessionId: input.sessionId,
    deckSlug: input.deckSlug,
    email: input.email,
    expiresAt: Math.floor(Date.now() / 1000) + STRIPE_DOWNLOAD_TTL_SEC,
  };

  const client = getRedisClient();
  if (client) {
    try {
      await client.set(tokenKey(token), grant, { ex: STRIPE_DOWNLOAD_TTL_SEC });
      return token;
    } catch (error) {
      console.error("[stripe] download token store failed", error);
    }
  }
  devStore().set(token, grant);
  return token;
}

function timingSafeEqualString(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  try {
    return timingSafeEqual(Buffer.from(a), Buffer.from(b));
  } catch {
    return false;
  }
}

export function verifyStripeDownloadTokenShape(token: string): boolean {
  const secret = tokenSecret();
  if (!secret || !token) return false;
  const dot = token.indexOf(".");
  if (dot <= 0) return false;
  const raw = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  const expected = createHmac("sha256", secret).update(raw).digest("base64url");
  return timingSafeEqualString(sig, expected);
}

export async function readStripeDownloadGrant(token: string): Promise<StripeDownloadGrant | null> {
  if (!verifyStripeDownloadTokenShape(token)) return null;
  const now = Math.floor(Date.now() / 1000);

  const client = getRedisClient();
  if (client) {
    try {
      const grant = await client.get<StripeDownloadGrant>(tokenKey(token));
      if (!grant || grant.expiresAt < now) return null;
      return grant;
    } catch (error) {
      console.error("[stripe] download token read failed", error);
    }
  }

  const grant = devStore().get(token);
  if (!grant || grant.expiresAt < now) return null;
  return grant;
}

export function stripeDownloadUrl(token: string, siteUrl: string): string {
  return `${siteUrl.replace(/\/$/, "")}/api/stripe/download?token=${encodeURIComponent(token)}`;
}