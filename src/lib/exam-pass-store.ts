import { createHash } from "crypto";
import { getRedisClient } from "@/lib/redis";

export type ExamPassMeta = {
  examSlug: string;
  deckSlug: string | null;
  email: string | null;
  saleId: string | null;
  redeemedAt: string;
};

type DevMem = typeof globalThis & {
  __uniprep2goExamPass?: Map<string, ExamPassMeta>;
};

function passStore(): Map<string, ExamPassMeta> {
  const g = globalThis as DevMem;
  if (!g.__uniprep2goExamPass) g.__uniprep2goExamPass = new Map();
  return g.__uniprep2goExamPass;
}

export function resetExamPassMemoryForTests() {
  (globalThis as DevMem).__uniprep2goExamPass = new Map();
}

function metaKey(licenseHash: string) {
  return `exampass:meta:${licenseHash}`;
}

export function hashExamPassKey(licenseKey: string): string {
  return createHash("sha256").update(licenseKey.trim().toLowerCase()).digest("hex");
}

export async function examPassIsActive(licenseHash: string, examSlug: string): Promise<boolean> {
  const meta = await readExamPassMeta(licenseHash);
  return Boolean(meta && meta.examSlug === examSlug);
}

export async function readExamPassMeta(licenseHash: string): Promise<ExamPassMeta | null> {
  const client = getRedisClient();
  if (client) {
    try {
      return (await client.get<ExamPassMeta>(metaKey(licenseHash))) ?? null;
    } catch (error) {
      console.error("[exam-pass] redis get failed", error);
      if (process.env.NODE_ENV === "production") return null;
    }
  }
  return passStore().get(licenseHash) ?? null;
}

export async function rememberExamPass(params: {
  licenseHash: string;
  examSlug: string;
  deckSlug: string | null;
  email: string | null;
  saleId: string | null;
}): Promise<{ alreadyRedeemed: boolean }> {
  const meta: ExamPassMeta = {
    examSlug: params.examSlug,
    deckSlug: params.deckSlug,
    email: params.email,
    saleId: params.saleId,
    redeemedAt: new Date().toISOString(),
  };
  const client = getRedisClient();
  if (client) {
    try {
      const existing = await client.get(metaKey(params.licenseHash));
      await client.set(metaKey(params.licenseHash), meta);
      return { alreadyRedeemed: existing !== null && existing !== undefined };
    } catch (error) {
      console.error("[exam-pass] redis redeem failed", error);
      if (process.env.NODE_ENV === "production") {
        throw new Error("EXAM_PASS_STORE_UNAVAILABLE");
      }
    }
  }
  const store = passStore();
  const alreadyRedeemed = store.has(params.licenseHash);
  store.set(params.licenseHash, meta);
  return { alreadyRedeemed };
}