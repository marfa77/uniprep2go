import { createHash } from "crypto";
import { isBankPaywallEnabled } from "@/lib/mock-exams/bank-pass";
import { getRedisClient } from "@/lib/redis";

export type BankPassMeta = {
  email: string | null;
  saleId: string | null;
  redeemedAt: string;
};

type DevMem = typeof globalThis & {
  __uniprep2goBankPass?: Map<string, BankPassMeta>;
  __uniprep2goBankPreview?: Map<string, string[]>;
};

function passStore(): Map<string, BankPassMeta> {
  const g = globalThis as DevMem;
  if (!g.__uniprep2goBankPass) g.__uniprep2goBankPass = new Map();
  return g.__uniprep2goBankPass;
}

function previewStore(): Map<string, string[]> {
  const g = globalThis as DevMem;
  if (!g.__uniprep2goBankPreview) g.__uniprep2goBankPreview = new Map();
  return g.__uniprep2goBankPreview;
}

export function resetBankPassMemoryForTests() {
  (globalThis as DevMem).__uniprep2goBankPass = new Map();
  (globalThis as DevMem).__uniprep2goBankPreview = new Map();
}

const metaKey = (hash: string) => `bankpass:meta:${hash}`;

export function hashBankPassKey(licenseKey: string): string {
  return createHash("sha256").update(licenseKey.trim().toLowerCase()).digest("hex");
}

export function unlimitedBankPassHashes(): Set<string> {
  const raw = process.env.BANK_PASS_UNLIMITED_KEYS ?? "";
  return new Set(
    raw
      .split(",")
      .map((key) => key.trim())
      .filter((key) => key.length >= 12)
      .map(hashBankPassKey),
  );
}

export async function bankPassIsActive(licenseHash: string): Promise<boolean> {
  if (!isBankPaywallEnabled()) return true;
  if (unlimitedBankPassHashes().has(licenseHash)) return true;
  const client = getRedisClient();
  if (client) {
    try {
      const meta = await client.get<BankPassMeta>(metaKey(licenseHash));
      return Boolean(meta);
    } catch (error) {
      console.error("[bank-pass] redis get failed", error);
      if (process.env.NODE_ENV === "production") return false;
    }
  }
  return passStore().has(licenseHash);
}

export async function rememberBankPass(params: {
  licenseHash: string;
  email: string | null;
  saleId: string | null;
}): Promise<{ alreadyRedeemed: boolean }> {
  const meta: BankPassMeta = {
    email: params.email,
    saleId: params.saleId,
    redeemedAt: new Date().toISOString(),
  };
  const client = getRedisClient();
  if (client) {
    try {
      const existing = await client.get(metaKey(params.licenseHash));
      await client.set(metaKey(params.licenseHash), meta);
      return { alreadyRedeemed: existing !== null && existing !== undefined };
    } catch (error) {
      console.error("[bank-pass] redis redeem failed", error);
      if (process.env.NODE_ENV === "production") {
        throw new Error("BANK_PASS_STORE_UNAVAILABLE");
      }
    }
  }
  const store = passStore();
  const alreadyRedeemed = store.has(params.licenseHash);
  store.set(params.licenseHash, meta);
  return { alreadyRedeemed };
}

const PREVIEW_TTL_SECONDS = 60 * 60 * 24;

export function bankPreviewRedisKey(ipHash: string, slug: string) {
  return `bankpreview:ip:v1:${ipHash}:${slug}`;
}

export function hashPreviewIp(ip: string) {
  return createHash("sha256").update(ip).digest("hex");
}

export async function readFrozenPreview(ip: string | null, slug: string): Promise<string[] | null> {
  if (!ip) return null;
  const key = bankPreviewRedisKey(hashPreviewIp(ip), slug);
  const client = getRedisClient();
  if (client) {
    try {
      const value = await client.get<string[]>(key);
      return Array.isArray(value) && value.length > 0 ? value.filter((id) => typeof id === "string") : null;
    } catch (error) {
      console.error("[bank-preview] redis read failed", error);
      return null;
    }
  }
  return previewStore().get(key) ?? null;
}

export async function refreshFrozenPreview(ip: string | null, slug: string, ids: string[]): Promise<void> {
  if (!ip || ids.length === 0) return;
  const key = bankPreviewRedisKey(hashPreviewIp(ip), slug);
  const client = getRedisClient();
  if (client) {
    try {
      await client.set(key, ids, { ex: PREVIEW_TTL_SECONDS });
      return;
    } catch (error) {
      console.error("[bank-preview] redis refresh failed", error);
    }
  }
  previewStore().set(key, ids);
}

export async function writeFrozenPreview(ip: string | null, slug: string, ids: string[]): Promise<void> {
  await refreshFrozenPreview(ip, slug, ids);
}

/** First set for this visitor wins. Later calls in the same burst get that set, not their own. */
export async function claimFrozenPreview(ip: string | null, slug: string, ids: string[]): Promise<string[]> {
  if (!ip || ids.length === 0) return ids;
  const key = bankPreviewRedisKey(hashPreviewIp(ip), slug);
  const client = getRedisClient();
  if (client) {
    try {
      const created = await client.set(key, ids, { nx: true, ex: PREVIEW_TTL_SECONDS });
      if (created) return ids;
      const winner = await client.get<string[]>(key);
      if (Array.isArray(winner) && winner.length > 0) {
        return winner.filter((id) => typeof id === "string");
      }
    } catch (error) {
      console.error("[bank-preview] redis write failed", error);
    }
  }
  const store = previewStore();
  const existing = store.get(key);
  if (existing && existing.length > 0) return existing;
  store.set(key, ids);
  return ids;
}
