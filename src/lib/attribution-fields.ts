import type { FirstTouchAttribution } from "./traffic-attribution";

/** Fields attached to funnel events and Stripe Checkout metadata (Google Ads test). */
export type AttributionFields = {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
  gclid?: string;
};

export function attributionFromFirstTouch(touch: FirstTouchAttribution): AttributionFields {
  return {
    utmSource: touch.utmSource,
    utmMedium: touch.utmMedium,
    utmCampaign: touch.utmCampaign,
    utmTerm: touch.utmTerm,
    utmContent: touch.utmContent,
    gclid: touch.gclid,
  };
}

export function pickAttributionPayload(input: Record<string, unknown>): AttributionFields {
  const get = (camel: keyof AttributionFields, snake: string) => {
    const fromCamel = input[camel];
    if (typeof fromCamel === "string" && fromCamel.trim()) return fromCamel.trim();
    const fromSnake = input[snake];
    if (typeof fromSnake === "string" && fromSnake.trim()) return fromSnake.trim();
    return undefined;
  };

  return {
    utmSource: get("utmSource", "utm_source"),
    utmMedium: get("utmMedium", "utm_medium"),
    utmCampaign: get("utmCampaign", "utm_campaign"),
    utmTerm: get("utmTerm", "utm_term"),
    utmContent: get("utmContent", "utm_content"),
    gclid: get("gclid", "gclid"),
  };
}

const STRIPE_META_MAX = 500;

function trimMetaValue(value: string) {
  const trimmed = value.trim();
  return trimmed.length <= STRIPE_META_MAX ? trimmed : trimmed.slice(0, STRIPE_META_MAX);
}

/** Stripe Checkout Session + PaymentIntent metadata keys (snake_case). */
export function attributionStripeMetadata(
  fields: AttributionFields & { visitorId?: string },
): Record<string, string> {
  const out: Record<string, string> = {};
  if (fields.visitorId) out.visitor_id = trimMetaValue(fields.visitorId);
  if (fields.utmSource) out.utm_source = trimMetaValue(fields.utmSource);
  if (fields.utmMedium) out.utm_medium = trimMetaValue(fields.utmMedium);
  if (fields.utmCampaign) out.utm_campaign = trimMetaValue(fields.utmCampaign);
  if (fields.utmTerm) out.utm_term = trimMetaValue(fields.utmTerm);
  if (fields.utmContent) out.utm_content = trimMetaValue(fields.utmContent);
  if (fields.gclid) out.gclid = trimMetaValue(fields.gclid);
  return out;
}

export function attributionFromStripeMetadata(
  metadata: Record<string, string> | null | undefined,
): AttributionFields & { visitorId?: string } {
  if (!metadata) return {};
  return {
    visitorId: metadata.visitor_id?.trim() || undefined,
    utmSource: metadata.utm_source?.trim() || undefined,
    utmMedium: metadata.utm_medium?.trim() || undefined,
    utmCampaign: metadata.utm_campaign?.trim() || undefined,
    utmTerm: metadata.utm_term?.trim() || undefined,
    utmContent: metadata.utm_content?.trim() || undefined,
    gclid: metadata.gclid?.trim() || undefined,
  };
}