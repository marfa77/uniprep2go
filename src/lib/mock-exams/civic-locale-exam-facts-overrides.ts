import overridesData from "@/data/civic-locale-exam-facts-overrides.json";
import type { ExamFactsProfile } from "@/lib/exam-facts";
import type { MockRunnerUiLocale } from "./runner-ui-locale-types";

export type CivicExamFactsLocaleOverride = {
  exam_facts?: Partial<ExamFactsProfile["exam_facts"]>;
  domain_weights?: Array<{ domain?: string; weight: string }>;
  high_yield_facts?: string[];
  whats_changed?: string[];
  candidate_qa?: Array<{ q: string; a: string }>;
};

type OverridesRoot = Partial<
  Record<string, Partial<Record<MockRunnerUiLocale, CivicExamFactsLocaleOverride>>>
>;

const BY_EXAM_KEY = overridesData as OverridesRoot;

/** Swiss FR/IT mocks use profile key swiss-citizenship but locale-specific override buckets. */
const MOCK_OVERRIDE_EXAM_KEY: Readonly<Record<string, string>> = {
  "naturalisation-suisse-readiness-check": "naturalisation-suisse",
  "naturalizzazione-svizzera-readiness-check": "naturalizzazione-svizzera",
  "swiss-citizenship-readiness-check": "swiss-citizenship",
};

export function civicExamFactsOverrideExamKey(
  mockSlug: string,
  profileExamKey: string,
): string {
  return MOCK_OVERRIDE_EXAM_KEY[mockSlug] ?? profileExamKey;
}

export function getCivicExamFactsOverrides(
  examKey: string,
  locale: MockRunnerUiLocale,
): CivicExamFactsLocaleOverride | null {
  return BY_EXAM_KEY[examKey]?.[locale] ?? null;
}