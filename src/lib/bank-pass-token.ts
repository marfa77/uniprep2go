import { createHmac, timingSafeEqual } from "crypto";

export const BANK_PASS_COOKIE = "uniprep_bank_pass";
export const BANK_PREVIEW_COOKIE = "uniprep_bank_preview";
export const BANK_PASS_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

function secret(): string | null {
  const configured = process.env.MOCK_PASS_SECRET?.trim() || process.env.LEARN_ACCESS_SECRET?.trim();
  if (configured) return configured;
  if (process.env.NODE_ENV !== "production") return "dev-mock-pass-secret";
  return null;
}

export function isBankPassUnlockReady(): boolean {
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

function signBody(body: string): string | null {
  const key = secret();
  if (!key) return null;
  const signature = createHmac("sha256", key).update(body).digest("hex");
  return `${Buffer.from(body, "utf8").toString("base64url")}.${signature}`;
}

function readBody(token: string | null | undefined): string | null {
  if (!token) return null;
  const key = secret();
  if (!key) return null;
  const dot = token.indexOf(".");
  if (dot <= 0) return null;
  const encoded = token.slice(0, dot);
  const signature = token.slice(dot + 1);
  if (!/^[a-f0-9]{64}$/i.test(signature)) return null;
  let body: string;
  try {
    body = Buffer.from(encoded, "base64url").toString("utf8");
  } catch {
    return null;
  }
  const expected = createHmac("sha256", key).update(body).digest("hex");
  if (!timingSafeEqualHex(signature.toLowerCase(), expected)) return null;
  return body;
}

export function signBankPassSession(licenseHash: string): string | null {
  if (!licenseHash) return null;
  return signBody(JSON.stringify({ kind: "bank-pass", h: licenseHash, i: Math.floor(Date.now() / 1000) }));
}

export function verifyBankPassSession(token: string | null | undefined): { licenseHash: string } | null {
  const body = readBody(token);
  if (!body) return null;
  try {
    const payload = JSON.parse(body) as { kind?: string; h?: string };
    if (payload.kind !== "bank-pass") return null;
    const licenseHash = String(payload.h ?? "").trim().toLowerCase();
    return /^[a-f0-9]{64}$/.test(licenseHash) ? { licenseHash } : null;
  } catch {
    return null;
  }
}

export function signBankPreview(slug: string, ids: string[]): string | null {
  if (!slug || ids.length === 0) return null;
  return signBody(JSON.stringify({ kind: "bank-preview", s: slug, ids }));
}

export function verifyBankPreview(token: string | null | undefined, slug: string): string[] | null {
  const body = readBody(token);
  if (!body) return null;
  try {
    const payload = JSON.parse(body) as { kind?: string; s?: string; ids?: unknown };
    if (payload.kind !== "bank-preview" || payload.s !== slug || !Array.isArray(payload.ids)) return null;
    const ids = payload.ids.filter((id): id is string => typeof id === "string" && id.length > 0);
    return ids.length > 0 ? ids : null;
  } catch {
    return null;
  }
}
