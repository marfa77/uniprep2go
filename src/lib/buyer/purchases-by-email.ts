import { getRedisClient } from "@/lib/redis";
import {
  readStripePurchase,
  type StripePurchaseRecord,
} from "@/lib/stripe/fulfillment-store";
import { normalizeBuyerEmail } from "./normalize-email";

type DevMem = typeof globalThis & {
  __uniprep2goEmailPurchaseIndex?: Map<string, Set<string>>;
};

function devIndex(): Map<string, Set<string>> {
  const g = globalThis as DevMem;
  if (!g.__uniprep2goEmailPurchaseIndex) g.__uniprep2goEmailPurchaseIndex = new Map();
  return g.__uniprep2goEmailPurchaseIndex;
}

export function resetBuyerPurchaseIndexMemoryForTests() {
  (globalThis as DevMem).__uniprep2goEmailPurchaseIndex = new Map();
}

function emailIndexKey(normalizedEmail: string) {
  return `stripe:purchases:by-email:${normalizedEmail}`;
}

export async function indexStripePurchaseByEmail(
  sessionId: string,
  email: string | null | undefined,
): Promise<void> {
  if (!email?.trim()) return;
  const normalized = normalizeBuyerEmail(email);
  if (!normalized) return;

  const client = getRedisClient();
  if (client) {
    try {
      await client.sadd(emailIndexKey(normalized), sessionId);
    } catch (error) {
      console.error("[buyer] email index sadd failed", error);
    }
    return;
  }

  const store = devIndex();
  if (!store.has(normalized)) store.set(normalized, new Set());
  store.get(normalized)!.add(sessionId);
}

export async function listStripePurchasesByEmail(email: string): Promise<StripePurchaseRecord[]> {
  const normalized = normalizeBuyerEmail(email);
  if (!normalized) return [];

  let sessionIds: string[] = [];
  const client = getRedisClient();
  if (client) {
    try {
      const members = await client.smembers(emailIndexKey(normalized));
      sessionIds = Array.isArray(members) ? (members as string[]) : [];
    } catch (error) {
      console.error("[buyer] email index read failed", error);
    }
  } else {
    sessionIds = [...(devIndex().get(normalized) ?? [])];
  }

  const records = (
    await Promise.all(sessionIds.map((id) => readStripePurchase(id)))
  ).filter((r): r is StripePurchaseRecord => Boolean(r));

  return records.sort(
    (a, b) => new Date(b.fulfilledAt).getTime() - new Date(a.fulfilledAt).getTime(),
  );
}

export function purchaseEmailMatchesBuyer(
  purchase: StripePurchaseRecord,
  buyerEmail: string,
): boolean {
  const normalized = normalizeBuyerEmail(buyerEmail);
  const purchaseEmail = purchase.email ? normalizeBuyerEmail(purchase.email) : "";
  return Boolean(purchaseEmail && purchaseEmail === normalized);
}