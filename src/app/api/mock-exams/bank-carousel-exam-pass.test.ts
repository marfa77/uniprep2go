import "@/test-utils/vitest-mock-live-bank-from-git";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST as postCards } from "@/app/api/mock-exams/[slug]/cards/route";
import { POST as postReveal } from "@/app/api/mock-exams/[slug]/cards/reveal/route";
import { EXAM_PASS_COOKIE, signExamPassSession } from "@/lib/exam-pass-token";
import { hashExamPassKey, rememberExamPass, resetExamPassMemoryForTests } from "@/lib/exam-pass-store";
import { FREE_CAROUSEL_CARDS } from "@/lib/mock-exams/bank-pass";
import { getQuestionBank } from "@/lib/mock-exams/question-bank";
import { FLANDERS_MO_MOCK_SLUG } from "@/lib/flanders-mo-purchase-path";

const CFa_EXAM = "cfa-level-1-readiness-check";
const IP = "203.0.113.91";
const LICENSE = "uniprep-exam-test-flanders-carousel";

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

beforeEach(() => {
  jar.clear();
  resetExamPassMemoryForTests();
});

afterEach(() => {
  resetExamPassMemoryForTests();
});

async function seedExamPass(examSlug: string) {
  const licenseHash = hashExamPassKey(LICENSE);
  await rememberExamPass({
    licenseHash,
    examSlug,
    deckSlug: null,
    email: "buyer@example.com",
    saleId: "cs_test",
  });
  const signed = signExamPassSession({ [examSlug]: licenseHash });
  expect(signed).toBeTruthy();
  jar.set(EXAM_PASS_COOKIE, signed!);
}

function open(slug: string) {
  return postCards(
    new Request("https://uniprep2go.study/api/mock-exams/x/cards", {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": IP },
      body: JSON.stringify({ offset: 0, limit: 20 }),
    }),
    { params: Promise.resolve({ slug }) },
  );
}

function reveal(slug: string, id: string) {
  return postReveal(
    new Request("https://uniprep2go.study/api/mock-exams/x/cards/reveal", {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": IP },
      body: JSON.stringify({ id }),
    }),
    { params: Promise.resolve({ slug }) },
  );
}

describe("Exam Pass unlocks on-site question bank carousel", () => {
  it("keeps Flanders MO buyers on preview without a cookie", async () => {
    const response = await open(FLANDERS_MO_MOCK_SLUG);
    expect(response.status).toBe(200);
    const body = (await response.json()) as { unlocked: boolean; orderSize: number };
    expect(body.unlocked).toBe(false);
    expect(body.orderSize).toBe(FREE_CAROUSEL_CARDS);
  });

  it("unlocks full Flanders MO cards and reveal with an Exam Pass cookie", async () => {
    await seedExamPass(FLANDERS_MO_MOCK_SLUG);

    const response = await open(FLANDERS_MO_MOCK_SLUG);
    expect(response.status).toBe(200);
    const body = (await response.json()) as { unlocked: boolean; orderSize: number };
    expect(body.unlocked).toBe(true);
    expect(body.orderSize).toBeGreaterThan(FREE_CAROUSEL_CARDS);

    const bank = getQuestionBank(FLANDERS_MO_MOCK_SLUG);
    const lockedCandidate = bank.find((q) => q.id.length > 0);
    if (!lockedCandidate) throw new Error("expected bank items");

    expect((await reveal(FLANDERS_MO_MOCK_SLUG, lockedCandidate.id)).status).toBe(200);
  });

  it("does not unlock CFA when the Exam Pass cookie is for another exam", async () => {
    await seedExamPass(FLANDERS_MO_MOCK_SLUG);

    const response = await open(CFa_EXAM);
    const body = (await response.json()) as { unlocked: boolean; orderSize: number };
    expect(body.unlocked).toBe(false);
    expect(body.orderSize).toBe(FREE_CAROUSEL_CARDS);

    const bank = getQuestionBank(CFa_EXAM);
    const freeOpen = await open(CFa_EXAM);
    const freeBody = (await freeOpen.json()) as { cards: Array<{ id: string }> };
    const freeIds = new Set(freeBody.cards.map((c) => c.id));
    const locked = bank.find((q) => !freeIds.has(q.id));
    if (!locked) throw new Error("expected paywalled card");
    expect((await reveal(CFa_EXAM, locked.id)).status).toBe(402);
  });
});