import type { Deck, DeckStatus } from "./decks";
import { scrubLegacyBuyCopy } from "./public-buy-surfaces";

/** Minimal linked-deck ref for client components — never wire full catalog rows (legacy checkout URLs). */
export type PublicLinkedDeckRef = {
  slug: string;
  shortName: string;
  status: DeckStatus;
};

export function toPublicLinkedDeckRef(deck: Pick<Deck, "slug" | "shortName" | "status"> | null | undefined):
  | PublicLinkedDeckRef
  | undefined {
  if (!deck) return undefined;
  return { slug: deck.slug, shortName: deck.shortName, status: deck.status };
}

const GUMROAD_HOST_RE = /(?:https?:\/\/)?(?:pixidstudio\.)?gumroad\.com[^\s"')\]>]*/gi;

/** Remove legacy checkout hostnames and wording from buyer-visible strings (HTML, RSC, JSON-LD). */
export function scrubBuyerVisibleText(text: string): string {
  if (!text) return text;
  let out = scrubLegacyBuyCopy(text);
  out = out.replace(GUMROAD_HOST_RE, "uniprep2go.study checkout");
  out = out.replace(/\bgumroad_license\b/gi, "stripe_checkout");
  out = out.replace(/\bgumroad\b/gi, "Stripe checkout");
  return out;
}

export function scrubCheckoutUrlForBuyer(url: string | undefined): string | undefined {
  if (!url) return url;
  if (/gumroad\.com/i.test(url)) return undefined;
  return url;
}

type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };

/** Deep-scrub strings before they reach HTML, RSC flight data, or JSON-LD. */
export function deepScrubBuyerPayload<T>(value: T, depth = 0): T {
  if (depth > 24) return value;
  if (typeof value === "string") {
    return scrubBuyerVisibleText(value) as T;
  }
  if (Array.isArray(value)) {
    return value.map((item) => deepScrubBuyerPayload(item, depth + 1)) as T;
  }
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
      if (key === "checkoutUrl" && typeof entry === "string") {
        const cleaned = scrubCheckoutUrlForBuyer(entry);
        if (cleaned) out[key] = cleaned;
        continue;
      }
      if (key === "gumroadProductId") continue;
      if (key === "priceSource" && entry === "gumroad") {
        out[key] = "stripe";
        continue;
      }
      if (key === "source" && entry === "gumroad") {
        out[key] = "stripe";
        continue;
      }
      if (key === "accessMode" && entry === "gumroad_license") {
        out[key] = "paid_activation_key";
        continue;
      }
      out[key] = deepScrubBuyerPayload(entry, depth + 1);
    }
    return out as T;
  }
  return value;
}