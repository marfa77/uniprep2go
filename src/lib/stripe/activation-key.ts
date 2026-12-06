import { randomBytes } from "crypto";
import { getRedisClient } from "@/lib/redis";
import type { StripeCheckoutKind } from "./config";
import { readStripePurchase } from "./fulfillment-store";

export type ActivationKeyPrefix = "MOCK" | "CAT" | "BANK" | "EXAM";

type DevMem = typeof globalThis & {
  __uniprep2goStripeActivation?: Map<string, { sessionId: string; kind: StripeCheckoutKind }>;
};

function devStore() {
  const g = globalThis as DevMem;
  if (!g.__uniprep2goStripeActivation) g.__uniprep2goStripeActivation = new Map();
  return g.__uniprep2goStripeActivation;
}

export function resetStripeActivationMemoryForTests() {
  (globalThis as DevMem).__uniprep2goStripeActivation = new Map();
}

function activationLookupKey(licenseKey: string) {
  return `stripe:activation:${licenseKey.trim().toLowerCase()}`;
}

export function formatStripeActivationKey(prefix: ActivationKeyPrefix): string {
  const a = randomBytes(3).toString("hex").toUpperCase();
  const b = randomBytes(3).toString("hex").toUpperCase();
  return `UNIPREP-${prefix}-${a}-${b}`;
}

export async function storeStripeActivationKey(input: {
  licenseKey: string;
  sessionId: string;
  kind: Extract<StripeCheckoutKind, "mock_pass" | "bank_pass" | "catalog_key" | "exam_pass">;
}): Promise<void> {
  const payload = { sessionId: input.sessionId, kind: input.kind };
  const client = getRedisClient();
  if (client) {
    try {
      await client.set(activationLookupKey(input.licenseKey), payload);
    } catch (error) {
      console.error("[stripe] activation store failed", error);
    }
  }
  devStore().set(input.licenseKey.trim().toLowerCase(), payload);
}

export async function resolveStripeActivationKey(licenseKey: string): Promise<{
  sessionId: string;
  kind: StripeCheckoutKind;
} | null> {
  const normalized = licenseKey.trim().toLowerCase();
  const client = getRedisClient();
  if (client) {
    try {
      const hit = await client.get<{ sessionId: string; kind: StripeCheckoutKind }>(activationLookupKey(licenseKey));
      if (hit?.sessionId) return hit;
    } catch (error) {
      console.error("[stripe] activation lookup failed", error);
    }
  }
  const dev = devStore().get(normalized);
  return dev ?? null;
}

/** True when this key belongs to a fulfilled Stripe purchase of the given kind. */
export async function isValidStripeActivationKey(
  licenseKey: string,
  kind: "mock_pass" | "bank_pass" | "catalog_key" | "exam_pass",
): Promise<boolean> {
  const resolved = await resolveStripeActivationKey(licenseKey);
  if (!resolved || resolved.kind !== kind) return false;
  const purchase = await readStripePurchase(resolved.sessionId);
  return Boolean(purchase && purchase.kind === kind);
}