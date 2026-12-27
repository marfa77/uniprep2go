import "server-only";
import { createHash, randomBytes, timingSafeEqual } from "crypto";
import { getRedisClient } from "@/lib/redis";
import { formatCertificateId, type Certificate, type CertificateClaim } from "./certificate";

type StoredCertificate = Certificate & { keyHash: string };

const ATTEMPT_TTL_SECONDS = 60 * 60 * 24 * 30;

// Local development and tests run without Redis.
const memory = globalThis as typeof globalThis & { __uniprep2goCertificates?: Map<string, unknown> };
const devStore = () => (memory.__uniprep2goCertificates ??= new Map<string, unknown>());

const sha256 = (value: string) => createHash("sha256").update(value).digest("hex");
const certificateKey = (id: string) => `certificate:${id}`;

async function setIfAbsent(key: string, value: unknown, ttlSeconds?: number): Promise<boolean> {
  const client = getRedisClient();
  if (client) {
    const result = ttlSeconds
      ? await client.set(key, value, { nx: true, ex: ttlSeconds })
      : await client.set(key, value, { nx: true });
    return result === "OK";
  }
  if (devStore().has(key)) return false;
  devStore().set(key, value);
  return true;
}

/**
 * True once per attempt. Checking an answer (Learn mode) or grading shows the key,
 * so an attempt that was already claimed can no longer earn a certificate.
 */
export async function claimAttempt(examSlug: string, attemptSeed: string): Promise<boolean> {
  return setIfAbsent(`certificate:attempt:${sha256(`${examSlug}:${attemptSeed}`)}`, 1, ATTEMPT_TTL_SECONDS);
}

export async function createCertificate(details: Omit<Certificate, "id" | "name">): Promise<CertificateClaim> {
  const key = randomBytes(24).toString("base64url");
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const id = formatCertificateId(randomBytes(8));
    const stored: StoredCertificate = { ...details, id, name: "", keyHash: sha256(key) };
    if (await setIfAbsent(certificateKey(id), stored)) return { id, key };
  }
  throw new Error("No free certificate number");
}

async function readStored(id: string): Promise<StoredCertificate | null> {
  const client = getRedisClient();
  if (client) return (await client.get<StoredCertificate>(certificateKey(id))) ?? null;
  return (devStore().get(certificateKey(id)) as StoredCertificate | undefined) ?? null;
}

function toPublic(stored: StoredCertificate): Certificate {
  const { id, name, examSlug, examTitle, score, correct, total, issuedAt } = stored;
  return { id, name, examSlug, examTitle, score, correct, total, issuedAt };
}

export async function readCertificate(id: string): Promise<Certificate | null> {
  const stored = await readStored(id);
  return stored ? toPublic(stored) : null;
}

/** Null when the certificate does not exist or the key is not the holder's. */
export async function nameCertificate(id: string, key: string, name: string): Promise<Certificate | null> {
  const stored = await readStored(id);
  if (!stored || !timingSafeEqual(Buffer.from(stored.keyHash, "hex"), Buffer.from(sha256(key), "hex"))) return null;
  const updated: StoredCertificate = { ...stored, name };
  const client = getRedisClient();
  if (client) await client.set(certificateKey(id), updated);
  else devStore().set(certificateKey(id), updated);
  return toPublic(updated);
}
