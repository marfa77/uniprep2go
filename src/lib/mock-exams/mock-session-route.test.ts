import "@/test-utils/vitest-mock-live-bank-from-git";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST as postQuestions } from "@/app/api/mock-exams/[slug]/session/questions/route";
import { POST as postGrade } from "@/app/api/mock-exams/[slug]/session/grade/route";
import { POST as postReveal } from "@/app/api/mock-exams/[slug]/session/reveal/route";
import { MOCK_ATTEMPT_GRANT_COOKIE, signMockAttemptGrant } from "@/lib/mock-attempt-grant";

const SLUG = "cfa-level-1-readiness-check";
const jar = vi.hoisted(() => new Map<string, string>());

vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: (name: string) => {
      const value = jar.get(name);
      return value ? { value } : undefined;
    },
    set: (name: string, value: string) => {
      jar.set(name, value);
    },
    delete: (name: string) => {
      jar.delete(name);
    },
  }),
}));

vi.mock("@/lib/exam-sku-access", () => ({
  snapshotExamSkuAccess: async () => ({
    examSlug: SLUG,
    examPassActive: false,
    mockUnlocked: false,
    bankUnlocked: false,
    deckPurchased: false,
    skuFullyOwned: false,
    showExamPassCheckout: true,
    partialLegacyNote: null,
  }),
}));

describe("mock session API", () => {
  beforeEach(() => {
    jar.clear();
  });

  it("returns public questions without answer fields when grant is valid", async () => {
    const grant = signMockAttemptGrant(SLUG, true);
    jar.set(MOCK_ATTEMPT_GRANT_COOKIE, grant!);
    const attemptSeed = `test_${Date.now()}`;

    const res = await postQuestions(
      new Request("https://uniprep2go.study/api", {
        method: "POST",
        body: JSON.stringify({ attemptSeed, free: true }),
      }),
      { params: Promise.resolve({ slug: SLUG }) },
    );
    const data = (await res.json()) as { ok?: boolean; questions?: unknown[] };
    expect(res.ok).toBe(true);
    expect(data.ok).toBe(true);
    expect(data.questions?.length).toBeGreaterThan(0);
    const packed = JSON.stringify(data.questions);
    expect(packed).not.toContain("correctOptionId");
    expect(packed).not.toContain("distractorExplanations");
  });

  it("grades on the server and returns a report", async () => {
    const grant = signMockAttemptGrant(SLUG, true);
    jar.set(MOCK_ATTEMPT_GRANT_COOKIE, grant!);
    const attemptSeed = `grade_${Date.now()}`;

    const qRes = await postQuestions(
      new Request("https://uniprep2go.study/api", {
        method: "POST",
        body: JSON.stringify({ attemptSeed, free: true }),
      }),
      { params: Promise.resolve({ slug: SLUG }) },
    );
    const qData = (await qRes.json()) as {
      questions?: { id: string; options: { id: string }[] }[];
    };
    const first = qData.questions?.[0];
    expect(first).toBeTruthy();

    const gRes = await postGrade(
      new Request("https://uniprep2go.study/api", {
        method: "POST",
        body: JSON.stringify({
          attemptSeed,
          free: true,
          answers: { [first!.id]: first!.options[0]!.id },
          elapsedSeconds: 30,
          startedAt: new Date().toISOString(),
          completedAt: new Date().toISOString(),
        }),
      }),
      { params: Promise.resolve({ slug: SLUG }) },
    );
    const gData = (await gRes.json()) as { ok?: boolean; report?: { questionReview?: unknown[] } };
    expect(gRes.ok).toBe(true);
    expect(gData.ok).toBe(true);
    expect(gData.report?.questionReview?.length).toBeGreaterThan(0);
  });

  it("reveals learn-mode feedback only after answer post", async () => {
    const grant = signMockAttemptGrant(SLUG, true);
    jar.set(MOCK_ATTEMPT_GRANT_COOKIE, grant!);
    const attemptSeed = `reveal_${Date.now()}`;

    const qRes = await postQuestions(
      new Request("https://uniprep2go.study/api", {
        method: "POST",
        body: JSON.stringify({ attemptSeed, free: true }),
      }),
      { params: Promise.resolve({ slug: SLUG }) },
    );
    const qData = (await qRes.json()) as {
      questions?: { id: string; options: { id: string }[] }[];
    };
    const first = qData.questions?.[0]!;
    const rRes = await postReveal(
      new Request("https://uniprep2go.study/api", {
        method: "POST",
        body: JSON.stringify({
          attemptSeed,
          free: true,
          questionId: first.id,
          optionId: first.options[0]!.id,
        }),
      }),
      { params: Promise.resolve({ slug: SLUG }) },
    );
    const rData = (await rRes.json()) as { ok?: boolean; correctOptionId?: string; explanation?: string };
    expect(rRes.ok).toBe(true);
    expect(rData.correctOptionId).toBeTruthy();
    expect((rData.explanation ?? "").length).toBeGreaterThan(10);
  });
});