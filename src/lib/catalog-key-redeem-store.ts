import { createHash } from "crypto";
import { getRedisClient } from "@/lib/redis";

/** Records one meta row per distinct Catalog Key so the admin dashboard can count redemptions. */
export type CatalogKeyRedeemMeta = {
  redeemedAt: string;
  saleId: string | null;
  email: string | null;
};

export const CATALOG_KEY_META_PREFIX = "catalogkey:meta:";

type DevMem = typeof globalThis & { __uniprep2goCatalogKeyRedeemed?: Map<string, CatalogKeyRedeemMeta> };

export function catalogKeyRedeemMemory(): Map<string, CatalogKeyRedeemMeta> {
  const g = globalThis as DevMem;
  if (!g.__uniprep2goCatalogKeyRedeemed) g.__uniprep2goCatalogKeyRedeemed = new Map();
  return g.__uniprep2goCatalogKeyRedeemed;
}

export function resetCatalogKeyRedeemMemoryForTests() {
  (globalThis as DevMem).__uniprep2goCatalogKeyRedeemed = new Map();
}

export function hashCatalogKey(licenseKey: string): string {
  return createHash("sha256").update(licenseKey.trim().toLowerCase()).digest("hex");
}

export const catalogKeyMetaKey = (hash: string) => `${CATALOG_KEY_META_PREFIX}${hash}`;

/** Best effort and never throws: redeeming a key must not fail because stats could not be written. */
export async function recordCatalogKeyRedemption(
  licenseKey: string,
  details: { saleId?: string | null; email?: string | null } = {},
): Promise<void> {
  try {
    const hash = hashCatalogKey(licenseKey);
    const meta: CatalogKeyRedeemMeta = {
      redeemedAt: new Date().toISOString(),
      saleId: details.saleId ?? null,
      email: details.email ?? null,
    };
    const client = getRedisClient();
    if (client) {
      await client.set(catalogKeyMetaKey(hash), meta, { nx: true });
      return;
    }
    const store = catalogKeyRedeemMemory();
    if (!store.has(hash)) store.set(hash, meta);
  } catch (error) {
    console.error("[catalog-key] redeem record failed", error instanceof Error ? error.message : "error");
  }
}
