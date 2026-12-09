import { createHmac, timingSafeEqual } from "node:crypto";
import { normalizeBuyerEmail } from "@/lib/buyer/normalize-email";

function unsubSecret(): string | null {
  const configured =
    process.env.POSTMOCK_OFFER_UNSUB_SECRET?.trim() ||
    process.env.STRIPE_DOWNLOAD_SECRET?.trim() ||
    process.env.MOCK_PASS_SECRET?.trim();
  if (configured) return configured;
  if (process.env.NODE_ENV !== "production") return "dev-postmock-offer-unsub";
  return null;
}

function timingSafeEqualString(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  try {
    return timingSafeEqual(Buffer.from(a), Buffer.from(b));
  } catch {
    return false;
  }
}

export function createPostmockOfferUnsubscribeToken(email: string): string | null {
  const secret = unsubSecret();
  const normalized = normalizeBuyerEmail(email);
  if (!secret || !normalized) return null;
  const sig = createHmac("sha256", secret).update(normalized).digest("base64url");
  return `${Buffer.from(normalized, "utf8").toString("base64url")}.${sig}`;
}

export function verifyPostmockOfferUnsubscribeToken(token: string): string | null {
  const secret = unsubSecret();
  if (!secret) return null;
  const trimmed = token.trim();
  const dot = trimmed.indexOf(".");
  if (dot <= 0) return null;
  const emailB64 = trimmed.slice(0, dot);
  const sig = trimmed.slice(dot + 1);
  let normalized: string;
  try {
    normalized = Buffer.from(emailB64, "base64url").toString("utf8");
  } catch {
    return null;
  }
  if (normalizeBuyerEmail(normalized) !== normalized) return null;
  const expected = createHmac("sha256", secret).update(normalized).digest("base64url");
  if (!timingSafeEqualString(sig, expected)) return null;
  return normalized;
}