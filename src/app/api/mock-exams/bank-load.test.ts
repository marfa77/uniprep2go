import "@/test-utils/vitest-mock-live-bank-from-git";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST as postCards } from "@/app/api/mock-exams/[slug]/cards/route";
import { POST as postReveal } from "@/app/api/mock-exams/[slug]/cards/reveal/route";
import { resetBankPassMemoryForTests } from "@/lib/bank-pass-store";
import { getQuestionBank } from "@/lib/mock-exams/question-bank";
import { FREE_CAROUSEL_CARDS } from "@/lib/mock-exams/bank-pass";

const RAW_LATEX = /\$\$|\\(?:frac|left|right|begin|text)\{/;
const EXAM = "cfa-level-1-readiness-check";
const IP = "203.0.113.80";
const BURST = 40;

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

const TOPICS = ["ethics", "quant", "equity", "fixed-income", "portfolio", "fra", "economics", "derivatives"];

beforeEach(() => {
  jar.clear();
  resetBankPassMemoryForTests();
  delete process.env.BANK_PAYWALL;
});

afterEach(() => {
  resetBankPassMemoryForTests();
});

function open(topicIds: string[]) {
  return postCards(
    new Request("https://uniprep2go.study/api/mock-exams/cfa/cards", {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": IP },
      body: JSON.stringify({ offset: 0, limit: 20, topicIds }),
    }),
    { params: Promise.resolve({ slug: EXAM }) },
  );
}

function reveal(id: string) {
  return postReveal(
    new Request("https://uniprep2go.study/api/mock-exams/cfa/cards/reveal", {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": IP },
      body: JSON.stringify({ id }),
    }),
    { params: Promise.resolve({ slug: EXAM }) },
  );
}

describe("question bank under a burst", () => {
  it("gives one visitor a single free set when 40 opens arrive together", async () => {
    const started = performance.now();
    const responses = await Promise.all(
      Array.from({ length: BURST }, (_, index) => open([TOPICS[index % TOPICS.length]!, TOPICS[(index + 3) % TOPICS.length]!])),
    );
    const elapsed = performance.now() - started;
    expect(elapsed).toBeLessThan(15_000);
    expect(responses).toHaveLength(BURST);

    const signatures = new Set<string>();
    for (const response of responses) {
      expect(response.status).toBe(200);
      const body = (await response.json()) as {
        unlocked: boolean;
        orderSize: number;
        cards: Array<{ id: string; formula: string | null }>;
      };
      expect(body.unlocked).toBe(false);
      expect(body.orderSize).toBe(FREE_CAROUSEL_CARDS);
      expect(body.cards).toHaveLength(FREE_CAROUSEL_CARDS);
      const packed = JSON.stringify(body.cards);
      expect(packed).not.toContain("correctOptionId");
      expect(packed).not.toContain("explanation");
      expect(packed).not.toMatch(RAW_LATEX);
      signatures.add(body.cards.map((card) => card.id).join("|"));
    }
    expect(signatures.size).toBe(1);

    const freeIds = [...signatures][0]!.split("|");
    const locked = getQuestionBank(EXAM).find((question) => !freeIds.includes(question.id));
    if (!locked) throw new Error("expected a card outside the free set");

    const revealed = await Promise.all(freeIds.map((id) => reveal(id)));
    for (const response of revealed) expect(response.status).toBe(200);

    const blocked = await Promise.all(Array.from({ length: BURST }, () => reveal(locked.id)));
    expect(blocked.every((response) => response.status === 402)).toBe(true);
    for (const response of blocked) {
      expect(JSON.stringify(await response.json())).not.toContain("explanation");
    }
  });
});
