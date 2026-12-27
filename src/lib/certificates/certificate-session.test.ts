import "@/test-utils/vitest-mock-live-bank-from-git";
import { beforeEach, expect, it, vi } from "vitest";
import { POST as postName } from "@/app/api/certificates/[id]/route";
import { POST as postGrade } from "@/app/api/mock-exams/[slug]/session/grade/route";
import { POST as postReveal } from "@/app/api/mock-exams/[slug]/session/reveal/route";
import { MOCK_ATTEMPT_GRANT_COOKIE, signMockAttemptGrant } from "@/lib/mock-attempt-grant";
import { buildSessionQuestionSet, loadMockSessionBank } from "@/lib/mock-exams/mock-session-server";
import type { CertificateClaim } from "./certificate";

const SLUG = "cfa-level-1-readiness-check";
const jar = vi.hoisted(() => new Map<string, string>());

vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: (name: string) => (jar.has(name) ? { value: jar.get(name)! } : undefined),
    set: (name: string, value: string) => jar.set(name, value),
    delete: (name: string) => jar.delete(name),
  }),
}));

vi.mock("@/lib/exam-sku-access", () => ({
  snapshotExamSkuAccess: async () => ({ examSlug: SLUG, examPassActive: true, mockUnlocked: true }),
}));

const post = (body: unknown) => new Request("https://uniprep2go.study/api", { method: "POST", body: JSON.stringify(body) });
const params = { params: Promise.resolve({ slug: SLUG }) };

async function correctAnswers(seed: string, free: boolean) {
  const source = (await loadMockSessionBank(SLUG))!;
  const questions = buildSessionQuestionSet(source.questions, source.config, seed, free);
  return Object.fromEntries(questions.map((question) => [question.id, question.correctOptionId]));
}

async function grade(attemptSeed: string, free: boolean, answers: Record<string, string>) {
  jar.set(MOCK_ATTEMPT_GRANT_COOKIE, signMockAttemptGrant(SLUG, free)!);
  const response = await postGrade(post({ attemptSeed, free, answers, elapsedSeconds: 60 }), params);
  return (await response.json()) as { ok: boolean; certificate: CertificateClaim | null };
}

beforeEach(() => jar.clear());

it("gives a paid passed test a certificate that its holder can name", async () => {
  const { ok, certificate } = await grade("paid-pass", false, await correctAnswers("paid-pass", false));
  expect(ok).toBe(true);
  const named = await postName(post({ key: certificate!.key, name: "Maria Gonzalez" }), {
    params: Promise.resolve({ id: certificate!.id }),
  });
  expect(await named.json()).toMatchObject({
    ok: true, certificate: { name: "Maria Gonzalez", score: 100, examTitle: "CFA Level 1 Practice Test" },
  });
});

it("gives none for the free sample, a failed test or a Learn attempt", async () => {
  expect((await grade("free", true, await correctAnswers("free", true))).certificate).toBeNull();
  expect((await grade("failed", false, {})).certificate).toBeNull();

  const answers = await correctAnswers("learn", false);
  const [questionId, optionId] = Object.entries(answers)[0]!;
  jar.set(MOCK_ATTEMPT_GRANT_COOKIE, signMockAttemptGrant(SLUG, false)!);
  expect((await postReveal(post({ attemptSeed: "learn", free: false, questionId, optionId }), params)).status).toBe(200);
  expect((await grade("learn", false, answers)).certificate).toBeNull();
});
