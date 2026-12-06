import { indexStripePurchaseByEmail } from "@/lib/buyer/purchases-by-email";
import type { StripeCheckoutKind } from "./config";
import { getRedisClient } from "@/lib/redis";

export type StripePurchaseRecord = {
  sessionId: string;
  kind: StripeCheckoutKind;
  email: string | null;
  deckSlug: string | null;
  examSlug?: string | null;
  paymentStatus: string;
  fulfilledAt: string;
  activationKey?: string | null;
  checkoutOrigin?: string | null;
};

type DevMem = typeof globalThis & {
  __uniprep2goStripePurchases?: Map<string, StripePurchaseRecord>;
};

function devStore(): Map<string, StripePurchaseRecord> {
  const g = globalThis as DevMem;
  if (!g.__uniprep2goStripePurchases) {
    g.__uniprep2goStripePurchases = new Map();
  }
  return g.__uniprep2goStripePurchases;
}

export function resetStripePurchaseMemoryForTests() {
  (globalThis as DevMem).__uniprep2goStripePurchases = new Map();
}

function purchaseKey(sessionId: string) {
  return `stripe:purchase:${sessionId}`;
}

/** Returns true when this session was already fulfilled (idempotent skip). */
export async function readStripePurchase(sessionId: string): Promise<StripePurchaseRecord | null> {
  const client = getRedisClient();
  if (client) {
    try {
      return (await client.get<StripePurchaseRecord>(purchaseKey(sessionId))) ?? null;
    } catch (error) {
      console.error("[stripe] purchase read failed", error);
    }
  }
  return devStore().get(sessionId) ?? null;
}

/**
 * Records fulfillment once per checkout session.
 * @returns created — false if the session was already fulfilled
 */
export async function writeStripePurchase(record: StripePurchaseRecord): Promise<{ created: boolean }> {
  const client = getRedisClient();
  if (client) {
    try {
      const created = await client.set(purchaseKey(record.sessionId), record, { nx: true });
      if (!created) {
        const existing = await client.get<StripePurchaseRecord>(purchaseKey(record.sessionId));
        if (existing) {
          await client.set(purchaseKey(record.sessionId), { ...existing, ...record });
        }
      }
      const out = { created: Boolean(created) };
      await indexStripePurchaseByEmail(record.sessionId, record.email);
      return out;
    } catch (error) {
      console.error("[stripe] purchase write failed", error);
      if (process.env.NODE_ENV === "production") {
        throw error;
      }
    }
  }

  const store = devStore();
  const exists = store.has(record.sessionId);
  if (!exists) {
    store.set(record.sessionId, record);
  } else {
    store.set(record.sessionId, { ...store.get(record.sessionId)!, ...record });
  }
  const result = { created: !exists };
  await indexStripePurchaseByEmail(record.sessionId, record.email);
  return result;
}

/** Legacy internal catalog reference — prefer activationKey on the purchase record. */
export function stripeCatalogLicenseKey(sessionId: string): string {
  return `stripe:${sessionId}`;
}

export function isStripeCatalogLicenseKey(licenseKey: string): boolean {
  return licenseKey.trim().startsWith("stripe:");
}