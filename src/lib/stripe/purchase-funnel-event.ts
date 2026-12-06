import type Stripe from "stripe";
import { createFunnelEvent, type FunnelEvent } from "@/lib/analytics";
import { attributionFromStripeMetadata } from "@/lib/attribution-fields";
import { recordFunnelEvent } from "@/lib/funnel-store";
import { getRedisClient } from "@/lib/redis";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import type { StripeCheckoutKind } from "./config";
import { parseCheckoutKind } from "./fulfillment";

function deckSlugFromReturnPath(returnPath: string | undefined): string | undefined {
  const path = returnPath?.trim();
  if (!path) return undefined;
  const mockMatch = path.match(/^\/mock-exams\/([^/?#]+)/);
  if (mockMatch?.[1]) {
    return getMockExamConfig(mockMatch[1])?.linkedDeckSlug;
  }
  const deckMatch = path.match(/^\/decks\/([^/?#]+)/);
  return deckMatch?.[1];
}

const LOGGED_PURCHASE_KEY = (sessionId: string) => `funnel:purchase:logged:${sessionId}`;
const LOGGED_PURCHASE_TTL = 60 * 60 * 24 * 90;

type GlobalPurchaseDedup = typeof globalThis & {
  __uniprep2goLoggedPurchases?: Set<string>;
};

function memoryDedup(): Set<string> {
  const g = globalThis as GlobalPurchaseDedup;
  if (!g.__uniprep2goLoggedPurchases) g.__uniprep2goLoggedPurchases = new Set();
  return g.__uniprep2goLoggedPurchases;
}

async function claimPurchaseLog(sessionId: string): Promise<boolean> {
  const client = getRedisClient();
  if (!client) {
    const set = memoryDedup();
    if (set.has(sessionId)) return false;
    set.add(sessionId);
    return true;
  }
  try {
    const result = await client.set(LOGGED_PURCHASE_KEY(sessionId), "1", {
      nx: true,
      ex: LOGGED_PURCHASE_TTL,
    });
    return result === "OK";
  } catch (error) {
    console.error("[purchase_funnel] dedup failed", error);
    return true;
  }
}

export function buildPurchaseFunnelEvent(session: Stripe.Checkout.Session): FunnelEvent | null {
  const metadata = session.metadata ?? {};
  const kind = parseCheckoutKind(metadata.kind) as StripeCheckoutKind | null;
  if (!kind) return null;

  const deckSlug =
    metadata.deck_slug?.trim() ||
    deckSlugFromReturnPath(metadata.return_path) ||
    (kind === "catalog_key" ? "catalog-key" : "unknown-product");

  const attribution = attributionFromStripeMetadata(metadata);

  return createFunnelEvent({
    name: "purchase",
    deckSlug,
    visitorId: attribution.visitorId,
    utmSource: attribution.utmSource,
    utmMedium: attribution.utmMedium,
    utmCampaign: attribution.utmCampaign,
    utmTerm: attribution.utmTerm,
    utmContent: attribution.utmContent,
    gclid: attribution.gclid,
    source: `stripe:${kind}`,
    path: metadata.return_path?.trim() || undefined,
    stripeSessionId: session.id,
    purchaseAmountCents: typeof session.amount_total === "number" ? session.amount_total : undefined,
    purchaseCurrency: session.currency?.toUpperCase() || undefined,
    productKind: kind,
    internal: true,
  });
}

export async function recordPurchaseFunnelEvent(session: Stripe.Checkout.Session) {
  const event = buildPurchaseFunnelEvent(session);
  if (!event) return { recorded: false as const, reason: "missing_kind" };

  const claimed = await claimPurchaseLog(session.id);
  if (!claimed) return { recorded: false as const, reason: "duplicate" };

  await recordFunnelEvent(event);
  console.info("[purchase_funnel]", JSON.stringify(event));
  return { recorded: true as const, event };
}