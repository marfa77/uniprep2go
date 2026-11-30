// Server-only: counts license-key redemptions stored in Redis (the "payment" signal).
import { unlimitedBankPassHashes } from "@/lib/bank-pass-store";
import { CATALOG_KEY_META_PREFIX, catalogKeyRedeemMemory } from "@/lib/catalog-key-redeem-store";
import { isUnlimitedMockPassHash } from "@/lib/gumroad-mock-pass-license";
import { getRedisClient } from "@/lib/redis";
import { maskEmail, type Redemption, type RedemptionProduct } from "@/lib/admin-stats-shared";

type Meta = { redeemedAt?: string; email?: string | null } | null;

export type ScanClient = {
  scan: (cursor: string | number, options: { match: string; count: number }) => Promise<[string | number, string[]]>;
  mget: <T>(...keys: string[]) => Promise<T[]>;
};

const SCAN_COUNT = 500;
const MAX_SCAN_ROUNDS = 200;
const MGET_CHUNK = 200;

/** Follows the SCAN cursor until it returns to 0 (bounded). */
export async function scanAllKeys(client: Pick<ScanClient, "scan">, match: string): Promise<string[]> {
  const found = new Set<string>();
  let cursor: string | number = 0;
  for (let round = 0; round < MAX_SCAN_ROUNDS; round += 1) {
    const [next, keys] = await client.scan(cursor, { match, count: SCAN_COUNT });
    for (const key of keys) found.add(key);
    cursor = next;
    if (String(cursor) === "0") break;
  }
  return [...found];
}

async function collectProduct(
  client: ScanClient,
  product: RedemptionProduct,
  prefix: string,
  isExcluded: (hash: string) => boolean,
): Promise<Redemption[]> {
  const keys = (await scanAllKeys(client, `${prefix}*`)).filter((key) => !isExcluded(key.slice(prefix.length)));
  const out: Redemption[] = [];
  for (let i = 0; i < keys.length; i += MGET_CHUNK) {
    const chunk = keys.slice(i, i + MGET_CHUNK);
    const metas = await client.mget<Meta>(...chunk);
    for (const meta of metas) {
      const redeemedAt = meta?.redeemedAt;
      if (!redeemedAt || Number.isNaN(Date.parse(redeemedAt))) continue;
      out.push({ product, redeemedAt, email: maskEmail(meta?.email) });
    }
  }
  return out;
}

export type RedemptionsResult = { ok: boolean; message?: string; redemptions: Redemption[] };

export async function collectRedemptions(
  client: ScanClient,
  excluded: { mock: (hash: string) => boolean; bank: (hash: string) => boolean },
): Promise<Redemption[]> {
  const [mock, bank, catalog] = await Promise.all([
    collectProduct(client, "mock_pass", "mockpass:meta:", excluded.mock),
    collectProduct(client, "bank_pass", "bankpass:meta:", excluded.bank),
    collectProduct(client, "catalog_key", CATALOG_KEY_META_PREFIX, () => false),
  ]);
  return [...mock, ...bank, ...catalog];
}

export async function getRedemptions(): Promise<RedemptionsResult> {
  const client = getRedisClient();
  if (!client) {
    // Memory mode: only the catalog key has an in-memory record that is readable from here.
    const redemptions: Redemption[] = [...catalogKeyRedeemMemory().values()].map((meta) => ({
      product: "catalog_key",
      redeemedAt: meta.redeemedAt,
      email: maskEmail(meta.email),
    }));
    return { ok: false, message: "Redis is not configured, so Mock Pass and Bank Pass redemptions are unavailable.", redemptions };
  }
  try {
    const bankExcluded = unlimitedBankPassHashes();
    const redemptions = await collectRedemptions(client as unknown as ScanClient, {
      mock: isUnlimitedMockPassHash,
      bank: (hash) => bankExcluded.has(hash),
    });
    return { ok: true, redemptions };
  } catch (error) {
    console.error("[admin_stats] redemptions read failed", error);
    return { ok: false, message: "Could not read redemptions from Redis.", redemptions: [] };
  }
}
