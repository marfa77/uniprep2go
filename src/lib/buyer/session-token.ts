import { createHmac, timingSafeEqual } from "crypto";
import { normalizeBuyerEmail } from "./normalize-email";

export const BUYER_SESSION_COOKIE = "uniprep_buyer_session";
export const BUYER_SESSION_MAX_AGE_SEC = 60 * 60 * 24 * 30;

function secret(): string | null {
  const configured =
    process.env.STRIPE_DOWNLOAD_SECRET?.trim() ||
    process.env.MOCK_PASS_SECRET?.trim() ||
    process.env.LEARN_ACCESS_SECRET?.trim();
  if (configured) return configured;
  if (process.env.NODE_ENV !== "production") return "dev-buyer-magic-secret";
  return null;
}

export function isBuyerSessionReady(): boolean {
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

function signBody(body: string): string | null {
  const key = secret();
  if (!key) return null;
  const signature = createHmac("sha256", key).update(body).digest("hex");
  return `${Buffer.from(body, "utf8").toString("base64url")}.${signature}`;
}

export function verifyBuyerSession(
  token: string | null | undefined,
): { email: string } | null {
  const body = readBody(token);
  if (!body) return null;
  try {
    const payload = JSON.parse(body) as { kind?: string; email?: string };
    if (payload.kind !== "buyer" || typeof payload.email !== "string") return null;
    const email = normalizeBuyerEmail(payload.email);
    if (!email || !email.includes("@")) return null;
    return { email };
  } catch {
    return null;
  }
}

export function signBuyerSession(email: string): string | null {
  const normalized = normalizeBuyerEmail(email);
  if (!normalized) return null;
  return signBody(
    JSON.stringify({
      kind: "buyer",
      email: normalized,
      i: Math.floor(Date.now() / 1000),
    }),
  );
}