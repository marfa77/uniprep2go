import { getMockExamConfig } from "./configs";
import { resolveFreeQuestionCount } from "./free-diagnostic";
import { optionTextHasPlaceholder } from "./placeholder-option-pattern";
import type { MockExamConfig, MockQuestion } from "./types";

const PERSONAL_RESPONSE_RE =
  /réponse personnelle|personal answer|personal response|valorisez toute participation/i;

const OPEN_INTERVIEW_PROMPT_RE =
  /^(participez-vous|avez-vous|faites-vous|êtes-vous impliqué|are you involved|do you participate)/i;

export type ServeabilitySkipReason = "placeholder-option" | "personal-interview";

export function questionSkipServeabilityReason(question: MockQuestion): ServeabilitySkipReason | null {
  if (question.options.some((option) => optionTextHasPlaceholder(option.text))) {
    return "placeholder-option";
  }
  const blob = [
    question.prompt,
    ...question.options.map((o) => o.text),
    question.explanation,
    ...Object.values(question.distractorExplanations ?? {}),
  ].join("\n");
  if (PERSONAL_RESPONSE_RE.test(blob)) {
    return "personal-interview";
  }
  if (OPEN_INTERVIEW_PROMPT_RE.test(question.prompt.trim())) {
    return "personal-interview";
  }
  return null;
}

export function isServeableMockQuestion(question: MockQuestion): boolean {
  return questionSkipServeabilityReason(question) === null;
}

export function filterServeableMockQuestions(questions: MockQuestion[]): MockQuestion[] {
  return questions.filter(isServeableMockQuestion);
}

/** Enough structure to run a timed session from a filtered bank (topic quotas may shrink). */
export function hasServeableMockBank(slug: string, questions: MockQuestion[]): boolean {
  const config = getMockExamConfig(slug);
  if (!config || config.status === "coming_soon") return false;
  if (questions.length === 0) return false;
  return questions.every(
    (question) =>
      question.options.length >= 2 &&
      question.options.some((option) => option.id === question.correctOptionId) &&
      Boolean(question.prompt.trim()),
  );
}

export function requiredSessionQuestionCount(config: MockExamConfig, free: boolean): number {
  return free ? resolveFreeQuestionCount(config) : config.questionCount;
}

export type ServeableBankStats = {
  slug: string;
  rawCount: number;
  cleanCount: number;
  freeRequired: number;
  fullRequired: number;
  canFillFree: boolean;
  canFillFull: boolean;
};

export function serveableBankStats(slug: string, raw: MockQuestion[]): ServeableBankStats | null {
  const config = getMockExamConfig(slug);
  if (!config) return null;
  const clean = filterServeableMockQuestions(raw);
  const freeRequired = resolveFreeQuestionCount(config);
  const fullRequired = config.questionCount;
  return {
    slug,
    rawCount: raw.length,
    cleanCount: clean.length,
    freeRequired,
    fullRequired,
    canFillFree: clean.length >= freeRequired,
    canFillFull: clean.length >= fullRequired,
  };
}