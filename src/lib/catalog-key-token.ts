import { createHmac, timingSafeEqual } from "crypto";
import { CATALOG_KEY_REVERIFY_SEC } from "./catalog-key";

export type CatalogKeySession = {
  licenseKey: string;
  verifiedAt: number;
};

function secret(): string | null {
  const configured = process.env.MOCK_PASS_SECRET?.trim() || process.env.LEARN_ACCESS_SECRET?.trim();
  if (configured) return configured;
  if (process.env.NODE_ENV !== "production") return "dev-mock-pass-secret";
  return null;
}

export function isCatalogKeyUnlockReady(): boolean {
  return secret() !== null;
}

function timingSafeEqualHex(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  try {
    const left = Buffer.from(a, "hex");
    const right = Buffer.from(b, "hex");
    if (left.length !== right.length) return false;
    return timingSafeEqual(left, right);
  } catch {
    return false;
  }
}

/** HttpOnly cookie payload. The raw key stays out of Redis and out of logs. */
export function signCatalogKeySession(licenseKey: string, verifiedAt = Math.floor(Date.now() / 1000)): string | null {
  const key = secret();
  const trimmed = licenseKey.trim();
  if (!key || !trimmed) return null;
  const body = JSON.stringify({ k: trimmed, t: verifiedAt });
  const b64 = Buffer.from(body, "utf8").toString("base64url");
  const sig = createHmac("sha256", key).update(body).digest("hex");
  return `${b64}.${sig}`;
}

export function readCatalogKeySession(token: string | null | undefined): CatalogKeySession | null {
  if (!token) return null;
  const key = secret();
  if (!key) return null;
  const dot = token.indexOf(".");
  if (dot <= 0) return null;
  const b64 = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  if (!/^[a-f0-9]{64}$/i.test(sig)) return null;

  let body: string;
  try {
    body = Buffer.from(b64, "base64url").toString("utf8");
  } catch {
    return null;
  }
  const expected = createHmac("sha256", key).update(body).digest("hex");
  if (!timingSafeEqualHex(sig.toLowerCase(), expected)) return null;

  try {
    const payload = JSON.parse(body) as { k?: string; t?: number };
    const licenseKey = String(payload.k ?? "").trim();
    const verifiedAt = Number(payload.t);
    if (!licenseKey || licenseKey.length > 200 || !Number.isFinite(verifiedAt)) return null;
    return { licenseKey, verifiedAt };
  } catch {
    return null;
  }
}

export function catalogKeyNeedsReverify(session: CatalogKeySession, nowSec: number): boolean {
  return nowSec - session.verifiedAt >= CATALOG_KEY_REVERIFY_SEC;
}
