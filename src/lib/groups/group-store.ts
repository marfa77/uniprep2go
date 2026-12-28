import "server-only";
import { randomBytes } from "crypto";
import { hashExamPassKey, rememberExamPass } from "@/lib/exam-pass-store";
import { resolveExamSkuFromExamSlug } from "@/lib/exam-sku";
import { getRedisClient } from "@/lib/redis";

/** A school or employer whose learners share prepaid seats. */
export type Group = {
  id: string;
  name: string;
  examSlugs: string[];
  seats: number;
  /** Learners join with this at /join/CODE. */
  code: string;
  /** The organizer opens /groups/KEY. Anyone with the key can read the report. */
  reportKey: string;
  open: boolean;
  createdAt: string;
};

export type GroupLearner = { id: string; name: string; joinedAt: string };

export type GroupResult = {
  learnerId: string;
  examSlug: string;
  score: number;
  passed: boolean;
  certificateId: string | null;
  at: string;
};

export type GroupReport = { group: Group; learners: GroupLearner[]; results: GroupResult[] };

const CODE_ALPHABET = "23456789ABCDEFGHJKMNPQRSTVWXYZ";
const groupKey = (id: string) => `group:${id}`;
const codeKey = (code: string) => `group:code:${code}`;
const reportIndexKey = (key: string) => `group:report:${key}`;
const seatCountKey = (id: string) => `group:${id}:seats`;
const learnersKey = (id: string) => `group:${id}:learners`;
const resultsKey = (id: string) => `group:${id}:results`;
const seatKey = (licenseHash: string) => `group:seat:${licenseHash}`;
const ALL_GROUPS_KEY = "group:all";

// Local development and tests run without Redis.
type Memory = { values: Map<string, unknown>; lists: Map<string, unknown[]>; counters: Map<string, number> };
const holder = globalThis as typeof globalThis & { __uniprep2goGroups?: Memory };
const memory = () => (holder.__uniprep2goGroups ??= { values: new Map(), lists: new Map(), counters: new Map() });

async function getValue<T>(key: string): Promise<T | null> {
  const client = getRedisClient();
  if (client) return (await client.get<T>(key)) ?? null;
  return (memory().values.get(key) as T | undefined) ?? null;
}

async function setValue(key: string, value: unknown): Promise<void> {
  const client = getRedisClient();
  if (client) await client.set(key, value);
  else memory().values.set(key, value);
}

async function append(key: string, value: unknown): Promise<void> {
  const client = getRedisClient();
  if (client) {
    await client.rpush(key, value);
    return;
  }
  memory().lists.set(key, [...(memory().lists.get(key) ?? []), value]);
}

async function readList<T>(key: string): Promise<T[]> {
  const client = getRedisClient();
  if (client) return client.lrange<T>(key, 0, -1);
  return (memory().lists.get(key) as T[] | undefined) ?? [];
}

async function add(key: string, amount: number): Promise<number> {
  const client = getRedisClient();
  if (client) return client.incrby(key, amount);
  const next = (memory().counters.get(key) ?? 0) + amount;
  memory().counters.set(key, next);
  return next;
}

function randomCode(): string {
  const chars = Array.from(randomBytes(8), (byte) => CODE_ALPHABET[byte % CODE_ALPHABET.length]).join("");
  return `${chars.slice(0, 4)}-${chars.slice(4)}`;
}

export function normalizeJoinCode(value: string): string | null {
  const chars = value.toUpperCase().replace(/[^A-Z0-9]/g, "");
  return chars.length === 8 ? `${chars.slice(0, 4)}-${chars.slice(4)}` : null;
}

export async function createGroup(input: { name: string; examSlugs: string[]; seats: number }): Promise<Group> {
  const group: Group = {
    id: randomBytes(9).toString("base64url"),
    name: input.name,
    examSlugs: input.examSlugs,
    seats: input.seats,
    code: randomCode(),
    reportKey: randomBytes(18).toString("base64url"),
    open: true,
    createdAt: new Date().toISOString(),
  };
  await setValue(groupKey(group.id), group);
  await setValue(codeKey(group.code), group.id);
  await setValue(reportIndexKey(group.reportKey), group.id);
  await append(ALL_GROUPS_KEY, group.id);
  return group;
}

export async function updateGroup(id: string, change: Partial<Pick<Group, "open" | "seats">>): Promise<void> {
  const group = await getValue<Group>(groupKey(id));
  if (group) await setValue(groupKey(id), { ...group, ...change });
}

export async function listGroups(): Promise<Array<{ group: Group; learnerCount: number }>> {
  const ids = await readList<string>(ALL_GROUPS_KEY);
  const rows = await Promise.all(ids.map(async (id) => {
    const group = await getValue<Group>(groupKey(id));
    return group ? { group, learnerCount: (await readList(learnersKey(id))).length } : null;
  }));
  return rows.filter((row) => row !== null).reverse();
}

export async function findGroupByCode(code: string): Promise<Group | null> {
  const id = await getValue<string>(codeKey(code));
  return id ? getValue<Group>(groupKey(id)) : null;
}

export async function readGroupReport(reportKey: string): Promise<GroupReport | null> {
  const id = await getValue<string>(reportIndexKey(reportKey));
  const group = id ? await getValue<Group>(groupKey(id)) : null;
  if (!group) return null;
  const [learners, results] = await Promise.all([
    readList<GroupLearner>(learnersKey(group.id)),
    readList<GroupResult>(resultsKey(group.id)),
  ]);
  return { group, learners, results };
}

/** Takes one seat and returns an Exam Pass for each exam of the group. */
export async function joinGroup(code: string, name: string): Promise<
  { ok: true; group: Group; passes: Record<string, string> } | { ok: false; reason: "not_found" | "closed" | "full" }
> {
  const group = await findGroupByCode(code);
  if (!group) return { ok: false, reason: "not_found" };
  if (!group.open) return { ok: false, reason: "closed" };
  if ((await add(seatCountKey(group.id), 1)) > group.seats) {
    await add(seatCountKey(group.id), -1);
    return { ok: false, reason: "full" };
  }
  const learner: GroupLearner = { id: randomBytes(9).toString("base64url"), name, joinedAt: new Date().toISOString() };
  const passes: Record<string, string> = {};
  try {
    for (const examSlug of group.examSlugs) {
      const licenseHash = hashExamPassKey(`group:${group.id}:${learner.id}:${examSlug}:${randomBytes(12).toString("hex")}`);
      await rememberExamPass({
        licenseHash,
        examSlug,
        deckSlug: resolveExamSkuFromExamSlug(examSlug)?.deckSlug ?? null,
        email: null,
        saleId: `group:${group.id}`,
      });
      await setValue(seatKey(licenseHash), { groupId: group.id, learnerId: learner.id });
      passes[examSlug] = licenseHash;
    }
    await append(learnersKey(group.id), learner);
  } catch (error) {
    await add(seatCountKey(group.id), -1);
    throw error;
  }
  return { ok: true, group, passes };
}

/** The group this browser's pass came from, if any. */
export async function findSeat(licenseHash: string | undefined): Promise<{ groupId: string; learnerId: string } | null> {
  return licenseHash ? getValue(seatKey(licenseHash)) : null;
}

/** Adds a graded complete test to the organizer's report when the pass came from a group. */
export async function recordGroupResult(licenseHash: string | undefined, result: Omit<GroupResult, "learnerId" | "at">) {
  const seat = await findSeat(licenseHash);
  if (!seat) return;
  await append(resultsKey(seat.groupId), { ...result, learnerId: seat.learnerId, at: new Date().toISOString() });
}
