import { finalizeMockExamConfig } from "./taxonomy";
import type { MockExamConfig, MockExamConfigDraft, MockTopic } from "./types";

export const NICHE_DISCLAIMER =
  "This is an independent readiness diagnostic from UniPrep2Go. It is not official exam-board material and does not award certification or guarantee a passing score.";

/** Compact niche mock: 60 scored items (4 × 15). Paid retakes need unique bank ≥120 (min 90). */
export const NICHE_TOPIC_QUESTIONS = 15;
export const NICHE_SESSION_QUESTIONS = NICHE_TOPIC_QUESTIONS * 4;

export function fourNicheTopics(
  topics: Array<{ id: string; label: string }>,
  targetPercent = 70,
  perTopic = NICHE_TOPIC_QUESTIONS,
): MockTopic[] {
  return topics.map((topic) => ({
    ...topic,
    questionCount: perTopic,
    weightPercent: 25,
    targetPercent,
  }));
}

export function nicheReadinessConfig(
  partial: Omit<
    MockExamConfigDraft,
    "accessMode" | "passRule" | "disclaimer" | "lastUpdated" | "status"
  > & {
    status?: MockExamConfig["status"];
    passPercent?: number;
    lastUpdated?: string;
  },
): MockExamConfig {
  const { passPercent = 70, status = "live", lastUpdated = "2026-07-16", ...rest } = partial;
  return finalizeMockExamConfig({
    ...rest,
    accessMode: "free_demand_test",
    status,
    disclaimer: NICHE_DISCLAIMER,
    lastUpdated,
    passRule: {
      type: "readiness_check",
      passPercent,
      borderlinePercent: passPercent - 5,
      verdictLabels: {
        pass: "READINESS PASS",
        noPass: "NO PASS",
        borderline: "BORDERLINE RISK",
      },
    },
  });
}

/** GCC demand-test: 25Q live mock; visible Exam Pass records `full_bank_buy_click` only (no checkout). */
export const GULF_DEMAND_TEST_QUESTIONS = 25;
export const GULF_DEMAND_TEST_MINUTES = 30;

export function gulfDemandTestConfig(
  partial: Omit<
    MockExamConfigDraft,
    "accessMode" | "passRule" | "disclaimer" | "lastUpdated" | "status" | "questionCount" | "durationMinutes"
  > & {
    passPercent?: number;
    lastUpdated?: string;
    questionCount?: number;
    durationMinutes?: number;
    disclaimer: string;
  },
): MockExamConfig {
  const {
    passPercent = 70,
    lastUpdated = "2026-01-02",
    questionCount = GULF_DEMAND_TEST_QUESTIONS,
    durationMinutes = GULF_DEMAND_TEST_MINUTES,
    ...rest
  } = partial;
  return finalizeMockExamConfig({
    ...rest,
    accessMode: "free_demand_test",
    status: "live",
    fullBankWaitlist: true,
    questionCount,
    durationMinutes,
    freeQuestionCount: questionCount,
    disclaimer: rest.disclaimer,
    lastUpdated,
    passRule: {
      type: "readiness_check",
      passPercent,
      borderlinePercent: Math.max(0, passPercent - 5),
      verdictLabels: {
        pass: "READINESS PASS",
        noPass: "NO PASS",
        borderline: "BORDERLINE RISK",
      },
    },
  });
}

/** Bankless waitlist niche — indexed SEO guide + notify CTA until the bank ships. */
export function nicheWaitlistConfig(
  partial: Omit<
    MockExamConfigDraft,
    "accessMode" | "passRule" | "disclaimer" | "lastUpdated" | "status"
  > & {
    passPercent?: number;
    lastUpdated?: string;
  },
): MockExamConfig {
  const { passPercent = 70, lastUpdated = "2026-07-16", ...rest } = partial;
  return finalizeMockExamConfig({
    ...rest,
    accessMode: "coming_soon",
    status: "coming_soon",
    disclaimer: NICHE_DISCLAIMER,
    lastUpdated,
    passRule: {
      type: "readiness_check",
      passPercent,
      borderlinePercent: passPercent - 5,
      verdictLabels: {
        pass: "READINESS PASS",
        noPass: "NO PASS",
        borderline: "BORDERLINE RISK",
      },
    },
  });
}
