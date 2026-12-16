import type { MockQuestionReview, MockReport } from "./types";
import type { MockRunnerUiLocale } from "./runner-ui-locale";

export const FREE_QUESTION_REVIEW_PREVIEW_COUNT = 3;

export function hasFullMockReportAccess(input: {
  paywallEnabled: boolean;
  examPassUnlocked: boolean;
  /** True when this attempt used the free preview session (not a paid / pass session). */
  sessionWasFree: boolean;
}): boolean {
  if (!input.paywallEnabled) return true;
  if (input.examPassUnlocked) return true;
  if (!input.sessionWasFree) return true;
  return false;
}

export function hasFullQuestionReviewAccess(input: {
  paywallEnabled: boolean;
  examPassUnlocked: boolean;
  /** True when this attempt used the free diagnostic session (not a paid / pass session). */
  sessionWasFree: boolean;
}): boolean {
  return hasFullMockReportAccess(input);
}

/** Incorrect items first, then correct — preview shows teaching value immediately. */
export function orderQuestionReviewForPreview(
  review: readonly MockQuestionReview[],
): MockQuestionReview[] {
  const incorrect = review.filter((item) => !item.isCorrect);
  const correct = review.filter((item) => item.isCorrect);
  return [...incorrect, ...correct];
}

export function pickPreviewUnlockedQuestionIds(
  review: readonly MockQuestionReview[],
  limit = FREE_QUESTION_REVIEW_PREVIEW_COUNT,
): Set<string> {
  const ordered = orderQuestionReviewForPreview(review);
  return new Set(ordered.slice(0, limit).map((item) => item.questionId));
}

export function lockedQuestionExplanationCount(
  total: number,
  unlockedCount: number,
): number {
  return Math.max(0, total - unlockedCount);
}

const GATE_COPY = {
  en: {
    paidIncludesFullExplanations:
      "Paid tests & Exam Pass include full error explanations for every question.",
    lockedCount: (count: number) =>
      `${count} more error explanation${count === 1 ? "" : "s"} locked`,
    unlockCta: "Unlock all explanations",
    unlockLead:
      "See why every answer was right or wrong — the same teaching notes included with Exam Pass.",
  },
  fr: {
    paidIncludesFullExplanations:
      "Les tests payants et l'Exam Pass incluent les corrections détaillées de toutes les erreurs.",
    lockedCount: (count: number) =>
      `${count} correction${count === 1 ? "" : "s"} supplémentaire${count === 1 ? "" : "s"} verrouillée${count === 1 ? "" : "s"}`,
    unlockCta: "Débloquer toutes les explications",
    unlockLead:
      "Comprenez chaque bonne ou mauvaise réponse — les mêmes explications détaillées qu'avec l'Exam Pass.",
  },
} as const;

export type QuestionReviewGateCopy = (typeof GATE_COPY)[MockRunnerUiLocale];

export function getQuestionReviewGateCopy(locale: MockRunnerUiLocale): QuestionReviewGateCopy {
  return GATE_COPY[locale];
}

function redactReviewItem(item: MockQuestionReview): MockQuestionReview {
  return {
    ...item,
    explanation: "",
    distractorExplanation: null,
  };
}

/** Server: readiness verdict notes and repair plan require Exam Pass on free sessions. */
export function gateMockReportReadiness(
  report: MockReport,
  fullAccess: boolean,
): MockReport {
  if (fullAccess) return report;
  return {
    ...report,
    verdictExplanation: "",
    repairPlan: [],
    pacing: {
      ...report.pacing,
      pacingNote: "",
    },
  };
}

/** Server + client: strip explanations beyond the free preview for unpaid free attempts. */
export function gateMockReportQuestionReview(
  report: MockReport,
  fullAccess: boolean,
): MockReport {
  if (fullAccess || report.questionReview.length <= FREE_QUESTION_REVIEW_PREVIEW_COUNT) {
    return report;
  }
  const unlockedIds = pickPreviewUnlockedQuestionIds(report.questionReview);
  return {
    ...report,
    questionReview: report.questionReview.map((item) =>
      unlockedIds.has(item.questionId) ? item : redactReviewItem(item),
    ),
  };
}

export function isQuestionReviewExplanationUnlocked(
  item: MockQuestionReview,
  unlockedIds: Set<string>,
  fullAccess: boolean,
): boolean {
  if (fullAccess) return true;
  return unlockedIds.has(item.questionId);
}