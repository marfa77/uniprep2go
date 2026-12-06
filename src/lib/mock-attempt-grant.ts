import { createHmac, timingSafeEqual } from "crypto";

export const MOCK_ATTEMPT_GRANT_COOKIE = "uniprep_mock_attempt_grant";
export const MOCK_ATTEMPT_GRANT_MAX_AGE = 60 * 60 * 4;

function secret(): string | null {
  const configured =
    process.env.MOCK_PASS_SECRET?.trim() || process.env.LEARN_ACCESS_SECRET?.trim();
  if (configured) return configured;
  if (process.env.NODE_ENV !== "production") {
    return "dev-mock-pass-secret";
  }
  return null;
}

function timingSafeEqualHex(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  try {
    const ba = Buffer.from(a, "hex");
    const bb = Buffer.from(b, "hex");
    if (ba.length !== bb.length) return false;
    return timingSafeEqual(ba, bb);
  } catch {
    return false;
  }
}

export type MockAttemptGrantPayload = {
  slug: string;
  free: boolean;
  i: number;
};

export function signMockAttemptGrant(slug: string, free: boolean): string | null {
  const key = secret();
  if (!key || !slug) return null;
  const body = JSON.stringify({
    slug,
    free,
    i: Math.floor(Date.now() / 1000),
  } satisfies MockAttemptGrantPayload);
  const b64 = Buffer.from(body, "utf8").toString("base64url");
  const sig = createHmac("sha256", key).update(body).digest("hex");
  return `${b64}.${sig}`;
}

export function verifyMockAttemptGrant(
  token: string | undefined,
  slug: string,
  free: boolean,
): boolean {
  if (!token || !slug) return false;
  const key = secret();
  if (!key) return false;
  const dot = token.lastIndexOf(".");
  if (dot <= 0) return false;
  const b64 = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  let body: string;
  try {
    body = Buffer.from(b64, "base64url").toString("utf8");
  } catch {
    return false;
  }
  const expected = createHmac("sha256", key).update(body).digest("hex");
  if (!timingSafeEqualHex(sig, expected)) return false;
  let parsed: MockAttemptGrantPayload;
  try {
    parsed = JSON.parse(body) as MockAttemptGrantPayload;
  } catch {
    return false;
  }
  if (parsed.slug !== slug || parsed.free !== free) return false;
  const age = Math.floor(Date.now() / 1000) - (parsed.i ?? 0);
  return age >= 0 && age <= MOCK_ATTEMPT_GRANT_MAX_AGE;
}