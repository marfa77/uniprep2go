import { EXAM_PASS_GENERIC_LABEL } from "./exam-pass-buyer";
import { hasCuratedPreview } from "./free-preview";
import type { MockExamConfig } from "./types";

/**
 * A fixed sample is free with unlimited retakes; Exam Pass unlocks the full session.
 *
 * Timer rule (all mocks): FREE_DIAGNOSTIC_QUESTIONS = 25 when the full session is longer.
 * `freeDiagnosticMinutes` scales linearly from the full mock pace:
 *   round(fullMinutes × freeCount / fullCount), floor 10 minutes.
 * Example: 60Q / 45min → 19 min; 40Q / 45min → 28 min; 75Q / 105min → 35 min.
 * France examen civique uses the same formula (25Q / 40Q / 45min → 28 min).
 */
export const FREE_DIAGNOSTIC_QUESTIONS = 25;

type FreeCountConfig = Pick<MockExamConfig, "questionCount" | "freeQuestionCount">;

/** Free tier is always 25 questions (capped to full session length when shorter). */
export function resolveFreeQuestionCount(config: FreeCountConfig): number {
  return Math.min(FREE_DIAGNOSTIC_QUESTIONS, config.questionCount);
}

export function hasShortFreeDiagnostic(config: FreeCountConfig) {
  return resolveFreeQuestionCount(config) !== config.questionCount;
}

export function freeDiagnosticMinutes(
  config: Pick<MockExamConfig, "questionCount" | "durationMinutes" | "freeQuestionCount">,
) {
  const freeCount = resolveFreeQuestionCount(config);
  if (!hasShortFreeDiagnostic(config)) return config.durationMinutes;
  return Math.max(
    10,
    Math.round((config.durationMinutes * freeCount) / config.questionCount),
  );
}

/** Single source for the free first attempt; every template, API and llms line reads these. */
export function freeSessionFacts(
  config: Pick<MockExamConfig, "questionCount" | "durationMinutes" | "freeQuestionCount">,
) {
  return {
    freeQuestionCount: resolveFreeQuestionCount(config),
    freeDurationMinutes: freeDiagnosticMinutes(config),
  };
}

/** Catalog/markdown line: free diagnostic, then full mock on Exam Pass. */
export function freeVersionLine(config: FreeCountConfig & { durationMinutes: number; slug?: string }) {
  const { freeQuestionCount, freeDurationMinutes } = freeSessionFacts(config);
  if (config.slug && hasCuratedPreview(config.slug)) {
    return `fixed ${freeQuestionCount}-question practice sample / ${freeDurationMinutes} minutes (unlimited free retakes, no signup); full ${config.questionCount}-question mock and answer review on ${EXAM_PASS_GENERIC_LABEL}`;
  }
  return hasShortFreeDiagnostic(config)
    ? `first ${freeQuestionCount} questions free across all topics / ${freeDurationMinutes}-minute diagnostic (unlimited retakes, no signup); full ${config.questionCount}-question mock, readiness score, and error explanations on ${EXAM_PASS_GENERIC_LABEL}`
    : `first ${freeQuestionCount} questions free across all topics / ${freeDurationMinutes}-minute mock (unlimited retakes, no signup)`;
}

/** Card/stat line for hubs and catalog cards. */
export function freeMockStatLine(config: Pick<MockExamConfig, "questionCount" | "durationMinutes" | "freeQuestionCount">) {
  const { freeQuestionCount, freeDurationMinutes } = freeSessionFacts(config);
  return hasShortFreeDiagnostic(config)
    ? `First ${freeQuestionCount} questions free · unlimited retakes · ${freeDurationMinutes} min · full ${config.questionCount}Q on ${EXAM_PASS_GENERIC_LABEL}`
    : `First ${freeQuestionCount} questions free · unlimited retakes · ${freeDurationMinutes} min`;
}

/** "Free 25-question diagnostic · full 60Q timed mock" — short note for cross-link cards. */
export function freeMockLinkNote(config: Pick<MockExamConfig, "questionCount" | "durationMinutes" | "freeQuestionCount">) {
  const { freeQuestionCount } = freeSessionFacts(config);
  return hasShortFreeDiagnostic(config)
    ? `Free ${freeQuestionCount}-question diagnostic · full ${config.questionCount}Q timed mock`
    : `Free ${config.questionCount}-question timed mock`;
}

/** LLM/doc template: "75-question / 105 min timed mock (free 25-question / 35-min version)". */
export function mockLengthPhrase(config: Pick<MockExamConfig, "questionCount" | "durationMinutes" | "freeQuestionCount">) {
  const { freeQuestionCount } = freeSessionFacts(config);
  return hasShortFreeDiagnostic(config)
    ? `${config.questionCount}-question / ${config.durationMinutes} min timed mock (free ${freeQuestionCount}-question / ${freeDiagnosticMinutes(config)}-min version)`
    : `free ${config.questionCount}-question / ${config.durationMinutes} min timed mock`;
}

/** Short form: "60Q mock (free 25-question version)". */
export function mockLengthShort(config: Pick<MockExamConfig, "questionCount" | "freeQuestionCount">) {
  const freeCount = resolveFreeQuestionCount(config);
  return hasShortFreeDiagnostic(config)
    ? `${config.questionCount}Q mock (free ${freeCount}-question version)`
    : `free ${config.questionCount}-question mock`;
}

/** Short clause for meta/FAQ copy: what the free first attempt is on this mock. */
export function freeAccessClause(
  config: FreeCountConfig & { durationMinutes: number; slug?: string },
) {
  const freeCount = resolveFreeQuestionCount(config);
  if (config.slug && hasCuratedPreview(config.slug)) {
    return `same ${freeCount} practice questions free, unlimited retakes`;
  }
  return hasShortFreeDiagnostic(config)
    ? `${freeCount} questions free across all topics, unlimited retakes`
    : `${freeCount} questions free across all topics, unlimited retakes`;
}

/** "free 60-question practice test" is no longer true past 25 Q: "60-question practice test (free 25-question version)". */
export function mockQuestionPhrase(
  questionCount: number,
  noun: string,
  freeQuestionCount?: number,
) {
  const freeCount = freeQuestionCount ?? FREE_DIAGNOSTIC_QUESTIONS;
  return hasShortFreeDiagnostic({ questionCount, freeQuestionCount: freeQuestionCount ?? undefined })
    ? `${questionCount}-question ${noun} (free ${freeCount}-question version)`
    : `free ${questionCount}-question ${noun}`;
}

/** Button copy for the free entry point of a mock. */
export function freeMockStartLabel(
  questionCount: number,
  noun = "practice test",
  freeQuestionCount?: number,
) {
  const freeCount = freeQuestionCount ?? FREE_DIAGNOSTIC_QUESTIONS;
  return hasShortFreeDiagnostic({ questionCount, freeQuestionCount: freeQuestionCount ?? undefined })
    ? `free ${freeCount}-question diagnostic`
    : `free ${questionCount}-question ${noun}`;
}

/** Largest-remainder split of `total` across weights; every weight > 0 gets at least 1 when possible. */
export function allocateByWeight(weights: number[], total: number): number[] {
  const sum = weights.reduce((acc, weight) => acc + weight, 0);
  if (sum <= 0) return weights.map(() => 0);
  const positive = weights.filter((weight) => weight > 0).length;
  const floorOne = positive <= total;
  const raw = weights.map((weight) => (weight * total) / sum);
  const counts = raw.map((value, index) =>
    Math.max(floorOne && weights[index]! > 0 ? 1 : 0, Math.floor(value)),
  );
  let left = total - counts.reduce((acc, count) => acc + count, 0);
  const order = raw
    .map((value, index) => ({ index, rest: value - Math.floor(value) }))
    .sort((a, b) => b.rest - a.rest);
  for (let step = 0; left > 0; step += 1) {
    counts[order[step % order.length]!.index]! += 1;
    left -= 1;
  }
  for (let step = 0; left < 0; step += 1) {
    const index = counts.indexOf(Math.max(...counts));
    counts[index]! -= 1;
    left += 1;
  }
  return counts;
}

/**
 * Session config for the free attempt: topic quotas scaled to blueprint weights,
 * at the per-mock free question count and matching pace.
 */
export function freeDiagnosticConfig(config: MockExamConfig): MockExamConfig {
  if (!hasShortFreeDiagnostic(config)) return config;

  const freeCount = resolveFreeQuestionCount(config);
  const counted = config.topics.every((topic) => typeof topic.questionCount === "number");
  const topics = counted
    ? (() => {
        const counts = allocateByWeight(
          config.topics.map((topic) => topic.questionCount ?? 0),
          freeCount,
        );
        return config.topics.map((topic, index) => ({ ...topic, questionCount: counts[index]! }));
      })()
    : config.topics;

  return {
    ...config,
    questionCount: freeCount,
    durationMinutes: freeDiagnosticMinutes(config),
    topics,
  };
}
/** Text link under buy buttons: "Not ready? Take the free 25-question diagnostic →". */
export function freeDiagnosticLinkText(freeQuestionCount: number): string {
  return `Not ready? Take the free ${freeQuestionCount}-question diagnostic →`;
}
