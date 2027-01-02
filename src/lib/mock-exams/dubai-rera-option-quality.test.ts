import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import guestPreview from "@/data/mock-exams/free-preview/dubai-rera-broker-readiness-check.json";
import dubaiBank from "@/data/mock-exams/dubai-rera-broker-readiness-check.json";
import type { MockQuestion } from "./types";

const DASH_RATIONALE = /\s[—–]\s/;
const TRUNC_ELLIPSIS = /…/;

function median(values: number[]) {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  const raw = sorted.length % 2 ? sorted[mid]! : (sorted[mid - 1]! + sorted[mid]!) / 2;
  return Math.max(24, raw);
}

function auditOptionShape(questions: MockQuestion[]) {
  const bad: string[] = [];
  for (const q of questions) {
    const lengths = q.options.map((o) => o.text.length);
    const med = median(lengths) || 1;
    for (const o of q.options) {
      if (DASH_RATIONALE.test(o.text)) bad.push(`${q.id}:${o.id}:dash-rationale`);
      if (TRUNC_ELLIPSIS.test(o.text)) bad.push(`${q.id}:${o.id}:ellipsis`);
      if (o.text.length > med * 2.5) bad.push(`${q.id}:${o.id}:length>${med * 2.5}`);
    }
  }
  return bad;
}

describe("dubai-rera option quality", () => {
  it("full bank passes option-shape gates", () => {
    const bad = auditOptionShape(dubaiBank as MockQuestion[]);
    expect(bad, bad.slice(0, 8).join("\n")).toEqual([]);
  });

  it("guest preview (25) passes option-shape gates", () => {
    const bad = auditOptionShape(guestPreview as MockQuestion[]);
    expect(bad, bad.join("\n")).toEqual([]);
  });

  it("guest preview: correct option is never the longest", () => {
    const bad: string[] = [];
    for (const q of guestPreview as MockQuestion[]) {
      const correct = q.options.find((o) => o.id === q.correctOptionId);
      if (!correct) continue;
      const maxLen = Math.max(...q.options.map((o) => o.text.length));
      if (correct.text.length >= maxLen) bad.push(q.id);
    }
    expect(bad, bad.join(", ")).toEqual([]);
  });

  it("guest preview explanations cite a supporting source", () => {
    for (const q of guestPreview as MockQuestion[]) {
      expect(q.explanation ?? "", q.id).toMatch(/Source:/i);
    }
  });

  it("curated guest manifest is 25 items with balanced keys", () => {
    expect(guestPreview).toHaveLength(25);
    const keys = { a: 0, b: 0, c: 0, d: 0 };
    for (const q of guestPreview as MockQuestion[]) {
      keys[q.correctOptionId as keyof typeof keys] += 1;
    }
    expect(keys.a).toBeGreaterThanOrEqual(5);
    expect(keys.d).toBeGreaterThanOrEqual(5);
  });
});