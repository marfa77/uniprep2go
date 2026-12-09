import { randomBytes } from "node:crypto";
import { getRedisClient } from "@/lib/redis";
import { normalizeBuyerEmail } from "@/lib/buyer/normalize-email";
import {
  POSTMOCK_OFFER_DURATION_MS,
  POSTMOCK_OFFER_REDIS_PREFIX,
  POSTMOCK_OFFER_REDIS_TTL_SEC,
} from "./constants";
import { indexPostmockOfferForEmail } from "./email-index";
import {
  postmockOfferReminderDueScore,
  schedulePostmockOfferReminder,
  unschedulePostmockOfferReminder,
} from "./reminder-queue";

export type PostmockOfferRecord = {
  token: string;
  visitorId: string;
  attemptSeed: string;
  examSlug: string;
  deckSlug: string;
  createdAt: string;
  expiresAt: string;
  usedAt: string | null;
  emailSentAt: string | null;
  /** Set when the user uses “Email me this offer”. */
  offerEmail: string | null;
  remindedAt: string | null;
  heading: string;
  body: string;
  hasDeck: boolean;
};

type DevMem = typeof globalThis & {
  __uniprep2goPostmockOffers?: Map<string, PostmockOfferRecord>;
};

function memoryStore(): Map<string, PostmockOfferRecord> {
  const g = globalThis as DevMem;
  if (!g.__uniprep2goPostmockOffers) g.__uniprep2goPostmockOffers = new Map();
  return g.__uniprep2goPostmockOffers;
}

export function resetPostmockOfferMemoryForTests() {
  (globalThis as DevMem).__uniprep2goPostmockOffers = new Map();
}

function offerKey(token: string) {
  return `${POSTMOCK_OFFER_REDIS_PREFIX}${token}`;
}

function normalizeLoadedRecord(raw: PostmockOfferRecord): PostmockOfferRecord {
  return {
    ...raw,
    offerEmail: raw.offerEmail ?? null,
    remindedAt: raw.remindedAt ?? null,
  };
}

export function createPostmockOfferTokenValue(): string {
  return randomBytes(18).toString("base64url");
}

function isExpired(record: PostmockOfferRecord, now = Date.now()): boolean {
  return Date.parse(record.expiresAt) <= now;
}

export function postmockOfferIsValid(
  record: PostmockOfferRecord | null,
  now = Date.now(),
): record is PostmockOfferRecord {
  if (!record) return false;
  if (record.usedAt) return false;
  return !isExpired(record, now);
}

export async function writePostmockOffer(record: PostmockOfferRecord): Promise<void> {
  const client = getRedisClient();
  if (client) {
    try {
      await client.set(offerKey(record.token), record, { ex: POSTMOCK_OFFER_REDIS_TTL_SEC });
      return;
    } catch (error) {
      console.error("[postmock-offer] redis write failed", error);
      if (process.env.NODE_ENV === "production") {
        throw new Error("POSTMOCK_OFFER_STORE_UNAVAILABLE");
      }
    }
  }
  memoryStore().set(record.token, record);
}

export async function readPostmockOffer(token: string): Promise<PostmockOfferRecord | null> {
  const trimmed = token.trim();
  if (!trimmed || trimmed.length > 128) return null;
  const client = getRedisClient();
  if (client) {
    try {
      const raw = await client.get<PostmockOfferRecord>(offerKey(trimmed));
      return raw ? normalizeLoadedRecord(raw) : null;
    } catch (error) {
      console.error("[postmock-offer] redis read failed", error);
      if (process.env.NODE_ENV === "production") return null;
    }
  }
  const mem = memoryStore().get(trimmed);
  return mem ? normalizeLoadedRecord(mem) : null;
}

export async function markPostmockOfferUsed(token: string): Promise<boolean> {
  const record = await readPostmockOffer(token);
  if (!record || record.usedAt) return false;
  const next: PostmockOfferRecord = { ...record, usedAt: new Date().toISOString() };
  await writePostmockOffer(next);
  await unschedulePostmockOfferReminder(token);
  return true;
}

export async function markPostmockOfferEmailSent(token: string, email: string): Promise<boolean> {
  const record = await readPostmockOffer(token);
  if (!record || record.emailSentAt) return false;
  const normalized = normalizeBuyerEmail(email);
  if (!normalized) return false;
  const next: PostmockOfferRecord = {
    ...record,
    emailSentAt: new Date().toISOString(),
    offerEmail: normalized,
  };
  await writePostmockOffer(next);
  await indexPostmockOfferForEmail(normalized, record.token);
  await schedulePostmockOfferReminder(
    record.token,
    postmockOfferReminderDueScore(record.expiresAt),
  );
  return true;
}

export async function markPostmockOfferReminded(token: string): Promise<boolean> {
  const record = await readPostmockOffer(token);
  if (!record || record.remindedAt) return false;
  const next: PostmockOfferRecord = { ...record, remindedAt: new Date().toISOString() };
  await writePostmockOffer(next);
  return true;
}

export function buildPostmockOfferRecord(input: {
  visitorId: string;
  attemptSeed: string;
  examSlug: string;
  deckSlug: string;
  heading: string;
  body: string;
  hasDeck: boolean;
  now?: Date;
}): PostmockOfferRecord {
  const now = input.now ?? new Date();
  const expiresAt = new Date(now.getTime() + POSTMOCK_OFFER_DURATION_MS);
  return {
    token: createPostmockOfferTokenValue(),
    visitorId: input.visitorId.trim(),
    attemptSeed: input.attemptSeed.trim(),
    examSlug: input.examSlug.trim(),
    deckSlug: input.deckSlug.trim(),
    createdAt: now.toISOString(),
    expiresAt: expiresAt.toISOString(),
    usedAt: null,
    emailSentAt: null,
    offerEmail: null,
    remindedAt: null,
    heading: input.heading,
    body: input.body,
    hasDeck: input.hasDeck,
  };
}

export type PostmockOfferAccessMode = "session" | "reclaim";

export function assertPostmockOfferAccess(
  record: PostmockOfferRecord,
  input: { visitorId?: string; attemptSeed?: string; accessMode?: PostmockOfferAccessMode },
): { ok: true } | { ok: false; reason: string } {
  if (!postmockOfferIsValid(record)) {
    return { ok: false, reason: "expired_or_used" };
  }
  if (input.accessMode === "reclaim") {
    return { ok: true };
  }
  const visitorId = input.visitorId?.trim();
  if (visitorId && visitorId !== record.visitorId) {
    return { ok: false, reason: "visitor_mismatch" };
  }
  const attemptSeed = input.attemptSeed?.trim();
  if (attemptSeed && attemptSeed !== record.attemptSeed) {
    return { ok: false, reason: "attempt_mismatch" };
  }
  return { ok: true };
}