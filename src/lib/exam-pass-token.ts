import { createHmac, timingSafeEqual } from "crypto";

export const EXAM_PASS_COOKIE = "uniprep_exam_pass";
export const EXAM_PASS_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

function secret(): string | null {
  const configured =
    process.env.MOCK_PASS_SECRET?.trim() || process.env.LEARN_ACCESS_SECRET?.trim();
  if (configured) return configured;
  if (process.env.NODE_ENV !== "production") return "dev-mock-pass-secret";
  return null;
}

export function isExamPassUnlockReady(): boolean {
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

export type ExamPassSessionEntries = Record<string, string>;

export function verifyExamPassSession(
  token: string | null | undefined,
): { entries: ExamPassSessionEntries } | null {
  const body = readBody(token);
  if (!body) return null;
  try {
    const payload = JSON.parse(body) as { kind?: string; e?: ExamPassSessionEntries };
    if (payload.kind !== "exam-pass" || !payload.e || typeof payload.e !== "object") return null;
    const entries: ExamPassSessionEntries = {};
    for (const [slug, hash] of Object.entries(payload.e)) {
      const examSlug = slug.trim();
      const licenseHash = String(hash ?? "")
        .trim()
        .toLowerCase();
      if (!examSlug || !/^[a-f0-9]{64}$/.test(licenseHash)) continue;
      entries[examSlug] = licenseHash;
    }
    return Object.keys(entries).length > 0 ? { entries } : null;
  } catch {
    return null;
  }
}

export function signExamPassSession(entries: ExamPassSessionEntries): string | null {
  if (Object.keys(entries).length === 0) return null;
  return signBody(
    JSON.stringify({
      kind: "exam-pass",
      e: entries,
      i: Math.floor(Date.now() / 1000),
    }),
  );
}

export function mergeExamPassSession(
  existingToken: string | null | undefined,
  examSlug: string,
  licenseHash: string,
): string | null {
  const current = verifyExamPassSession(existingToken)?.entries ?? {};
  return signExamPassSession({ ...current, [examSlug]: licenseHash });
}