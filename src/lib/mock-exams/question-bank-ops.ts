import { unstable_cache } from "next/cache";
import {
  logLiveQuestionBankFailure,
  type LiveQuestionBankFailureReason,
} from "./mock-bank-availability";
import { isMockExamRunnableFromQuestions } from "./question-bank-validation";
import {
  filterServeableMockQuestions,
  hasServeableMockBank,
  serveableBankStats,
} from "./serveable-mock-questions";
<<<<<<< HEAD
import {
  DUBAI_RERA_BROKER_MOCK_SLUG,
  DUBAI_RERA_PRODUCTION_GIT_BANK_FALLBACK,
} from "@/lib/dubai-rera-bank-meta";
=======
import { getMockExamConfig } from "./configs";
import { isFullBankWaitlistMock } from "./full-bank-waitlist";
>>>>>>> 28b18c99 (Gulf demand-test SKUs: quality bar, git bank serve, waitlist UX)
import { getQuestionBank } from "./question-bank";
import type { MockQuestion } from "./types";

/** Preview / local / per-SKU prod: serve bundled git JSON when ops bank is missing. */
function bundledGitFallbackEnabled(examSlug: string) {
  if (process.env.VERCEL_ENV === "preview" || process.env.MOCK_BANK_GIT_FALLBACK === "1") {
    return true;
  }
  if (
    process.env.VERCEL_ENV === "production" &&
    DUBAI_RERA_PRODUCTION_GIT_BANK_FALLBACK &&
    examSlug === DUBAI_RERA_BROKER_MOCK_SLUG
  ) {
    return true;
  }
  return false;
}

/** ISR / fetch revalidate for ops RPC reads (seconds). */
export const OPS_LIVE_BANK_REVALIDATE_SEC = 300;

export const OPS_LIVE_BANK_TAG = "ops-live-bank";

export function opsLiveBankSlugTag(examSlug: string) {
  return `ops-live-bank:${examSlug}`;
}

const CACHE_TTL_MS = 60 * 1000;
const cache = new Map<string, { expiresAt: number; questions: MockQuestion[] }>();
const liveCache = new Map<string, { expiresAt: number; questions: MockQuestion[] }>();

export type LiveQuestionBankResult =
  | { ok: true; questions: MockQuestion[] }
  | { ok: false; reason: LiveQuestionBankFailureReason; detail?: string };

function opsConfig() {
  const url = process.env.PREP2GO_SUPABASE_URL || process.env.SUPABASE_URL;
  const key =
    process.env.PREP2GO_SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    throw new Error(
      "Mock banks load from Prep2Go ops. Set PREP2GO_SUPABASE_URL and PREP2GO_SUPABASE_SERVICE_ROLE_KEY.",
    );
  }
  return { url: url.replace(/\/$/, ""), key };
}

function asQuestion(value: unknown): MockQuestion | null {
  if (!value || typeof value !== "object") return null;
  const row = value as Partial<MockQuestion>;
  if (!row.id || !row.examSlug || !row.prompt || !Array.isArray(row.options)) return null;
  return {
    id: row.id,
    examSlug: row.examSlug,
    topicId: row.topicId || "unknown",
    prompt: row.prompt,
    formula: row.formula,
    options: row.options,
    correctOptionId: row.correctOptionId || "",
    explanation: row.explanation || "",
    distractorExplanations: row.distractorExplanations || {},
    difficulty: row.difficulty === "easy" || row.difficulty === "hard" ? row.difficulty : "medium",
    sourceNote: row.sourceNote || "",
  };
}

async function fetchOpsQuestions(examSlug: string, rpc: string): Promise<MockQuestion[]> {
  const { url, key } = opsConfig();
  const response = await fetch(`${url}/rest/v1/rpc/${rpc}`, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      "X-Bank-Revision": "20261022",
    },
    body: JSON.stringify({ p_slug: examSlug }),
    next: { revalidate: OPS_LIVE_BANK_REVALIDATE_SEC },
  });
  const text = await response.text();
  if (!response.ok) {
    throw new Error(`${rpc} ${examSlug}: HTTP ${response.status} ${text.slice(0, 240)}`);
  }
  const parsed = JSON.parse(text) as unknown;
  if (!Array.isArray(parsed)) {
    throw new Error(`${rpc} ${examSlug}: expected a question array`);
  }
  return parsed.map(asQuestion).filter((question): question is MockQuestion => question !== null);
}

/** Warehouse read — every review_status. Used by audit/import, not the live site. */
export async function fetchQuestionBankFromOps(examSlug: string): Promise<MockQuestion[]> {
  return fetchOpsQuestions(examSlug, "ops_get_mock_bank");
}

/** Live site read — empty unless ops.mock_banks.review_status = ready. */
export async function fetchLiveQuestionBankFromOps(examSlug: string): Promise<MockQuestion[]> {
  return fetchOpsQuestions(examSlug, "ops_get_live_mock_bank");
}

export async function getQuestionBankFromOps(examSlug: string): Promise<MockQuestion[]> {
  const hit = cache.get(examSlug);
  if (hit && hit.expiresAt > Date.now()) {
    return hit.questions;
  }
  const questions = await fetchQuestionBankFromOps(examSlug);
  cache.set(examSlug, { expiresAt: Date.now() + CACHE_TTL_MS, questions });
  return questions;
}

async function readLiveOpsBank(examSlug: string): Promise<MockQuestion[]> {
  const questions = await fetchLiveQuestionBankFromOps(examSlug);
  return questions;
}

async function readCachedLiveOpsBank(examSlug: string): Promise<MockQuestion[]> {
  return unstable_cache(
    async () => readLiveOpsBank(examSlug),
    ["live-mock-bank-v2", "v2", examSlug],
    {
      revalidate: OPS_LIVE_BANK_REVALIDATE_SEC,
      tags: [OPS_LIVE_BANK_TAG, opsLiveBankSlugTag(examSlug)],
    },
  )();
}

function finalizeLiveQuestions(examSlug: string, raw: MockQuestion[]): LiveQuestionBankResult {
  if (raw.length === 0) {
    return { ok: false, reason: "not_ready" };
  }
  const serveable = filterServeableMockQuestions(raw);
  const stats = serveableBankStats(examSlug, raw);
  if (!stats?.canFillFree) {
    return {
      ok: false,
      reason: "insufficient_serveable",
      detail: stats
        ? `clean=${stats.cleanCount}, need free>=${stats.freeRequired}`
        : "unknown slug",
    };
  }
  if (!isMockExamRunnableFromQuestions(examSlug, serveable)) {
    return { ok: false, reason: "not_runnable" };
  }
  if (!hasServeableMockBank(examSlug, serveable)) {
    return { ok: false, reason: "insufficient_serveable" };
  }
  return { ok: true, questions: serveable };
}

<<<<<<< HEAD
function bundledGitFallback(examSlug: string): LiveQuestionBankResult | null {
  if (!bundledGitFallbackEnabled(examSlug)) return null;
  const git = getQuestionBank(examSlug);
  if (git.length === 0) return null;
  const gitResult = finalizeLiveQuestions(examSlug, git);
  return gitResult.ok ? gitResult : null;
}

/** Live ops bank when ready; preview/local may use bundled git JSON when ops is empty or unreachable. */
=======
/** Demand-test mocks ship in git until ops `ready`; serve bundled bank when configured. */
function loadFullBankWaitlistGitBank(examSlug: string): LiveQuestionBankResult | null {
  const config = getMockExamConfig(examSlug);
  if (!isFullBankWaitlistMock(config)) {
    return null;
  }
  const raw = getQuestionBank(examSlug);
  if (raw.length === 0) {
    return null;
  }
  const result = finalizeLiveQuestions(examSlug, raw);
  return result.ok ? result : null;
}

/** Supabase-only live bank — no git JSON fallback. */
>>>>>>> 28b18c99 (Gulf demand-test SKUs: quality bar, git bank serve, waitlist UX)
export async function loadLiveQuestionBank(examSlug: string): Promise<LiveQuestionBankResult> {
  let raw: MockQuestion[] = [];
  try {
    try {
      raw = await readCachedLiveOpsBank(examSlug);
    } catch {
      raw = await readLiveOpsBank(examSlug);
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
<<<<<<< HEAD
    const git = bundledGitFallback(examSlug);
    if (git) return git;
=======
    const git = loadFullBankWaitlistGitBank(examSlug);
    if (git) {
      return git;
    }
>>>>>>> 28b18c99 (Gulf demand-test SKUs: quality bar, git bank serve, waitlist UX)
    if (/PREP2GO_SUPABASE|SUPABASE_SERVICE_ROLE/.test(message)) {
      return { ok: false, reason: "missing_credentials", detail: message };
    }
    return { ok: false, reason: "rpc_error", detail: message };
  }

<<<<<<< HEAD
  let result = finalizeLiveQuestions(examSlug, raw);
  if (!result.ok) {
    const git = bundledGitFallback(examSlug);
    if (git) return git;
    logLiveQuestionBankFailure(examSlug, result.reason, result.detail);
=======
  const result = finalizeLiveQuestions(examSlug, raw);
  if (result.ok) {
    return result;
>>>>>>> 28b18c99 (Gulf demand-test SKUs: quality bar, git bank serve, waitlist UX)
  }
  const git = loadFullBankWaitlistGitBank(examSlug);
  if (git) {
    return git;
  }
  logLiveQuestionBankFailure(examSlug, result.reason, result.detail);
  return result;
}

/**
 * Ready ops questions only; empty when Supabase bank is missing or not runnable.
 * Prefer `loadLiveQuestionBank` when the caller needs a failure reason.
 */
export async function getLiveQuestionBank(examSlug: string): Promise<MockQuestion[]> {
  const hit = liveCache.get(examSlug);
  if (hit && hit.expiresAt > Date.now()) {
    return hit.questions;
  }
  const result = await loadLiveQuestionBank(examSlug);
  const questions = result.ok ? result.questions : [];
  liveCache.set(examSlug, { expiresAt: Date.now() + CACHE_TTL_MS, questions });
  return questions;
}

export function clearQuestionBankOpsCache() {
  cache.clear();
  liveCache.clear();
}