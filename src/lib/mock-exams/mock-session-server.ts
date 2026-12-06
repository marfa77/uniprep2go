import { getMockExamConfig } from "./configs";
import { freeDiagnosticConfig } from "./free-diagnostic";
import { getLiveQuestionBank } from "./question-bank-ops";
import { isMockExamRunnableFromQuestions } from "./question-bank";
import { buildMockReport, selectSessionQuestions, shuffleQuestions } from "./scoring";
import { toPublicMockQuestion, type PublicMockQuestion } from "./public-question";
import type { MockAttemptInput, MockExamConfig, MockQuestion, MockReport } from "./types";
import { snapshotExamSkuAccess } from "@/lib/exam-sku-access";
import { isMockPaywallEnabled } from "./mock-pass";
import { verifyMockAttemptGrant } from "@/lib/mock-attempt-grant";

export async function loadMockSessionBank(slug: string) {
  const config = getMockExamConfig(slug);
  if (!config || config.status === "coming_soon") return null;
  const questions = await getLiveQuestionBank(slug);
  if (!isMockExamRunnableFromQuestions(slug, questions)) return null;
  return { config, questions };
}

function sessionConfig(config: MockExamConfig, free: boolean): MockExamConfig {
  return free ? freeDiagnosticConfig(config) : config;
}

export function buildSessionQuestionSet(
  questions: MockQuestion[],
  config: MockExamConfig,
  attemptSeed: string,
  free: boolean,
): MockQuestion[] {
  const cfg = sessionConfig(config, free);
  const selected = selectSessionQuestions(questions, cfg, attemptSeed);
  return shuffleQuestions(selected, attemptSeed);
}

export function toPublicSessionQuestions(questions: MockQuestion[]): PublicMockQuestion[] {
  return questions.map(toPublicMockQuestion);
}

export async function canLoadPaidMockSession(
  slug: string,
  grantToken: string | undefined,
): Promise<boolean> {
  if (!isMockPaywallEnabled()) return true;
  const access = await snapshotExamSkuAccess(slug);
  if (access.examPassActive || access.mockUnlocked) return true;
  return verifyMockAttemptGrant(grantToken, slug, false);
}

export async function canLoadFreeMockSession(
  slug: string,
  grantToken: string | undefined,
): Promise<boolean> {
  if (!isMockPaywallEnabled()) return true;
  return verifyMockAttemptGrant(grantToken, slug, true);
}

export async function gradeMockSession(input: {
  slug: string;
  attemptSeed: string;
  free: boolean;
  attempt: Omit<MockAttemptInput, "examSlug">;
}): Promise<{ ok: true; report: MockReport; graded: MockQuestion[] } | { ok: false; status: number; message: string }> {
  const source = await loadMockSessionBank(input.slug);
  if (!source) {
    return { ok: false, status: 404, message: "This exam has no question bank yet." };
  }
  const graded = buildSessionQuestionSet(
    source.questions,
    source.config,
    input.attemptSeed,
    input.free,
  );
  const cfg = sessionConfig(source.config, input.free);
  const report = buildMockReport(
    cfg,
    {
      examSlug: input.slug,
      attemptSeed: input.attemptSeed,
      answers: input.attempt.answers,
      elapsedSeconds: input.attempt.elapsedSeconds,
      startedAt: input.attempt.startedAt,
      completedAt: input.attempt.completedAt,
    },
    graded,
  );
  return { ok: true, report, graded };
}

export function revealMockAnswer(
  questions: MockQuestion[],
  questionId: string,
  optionId: string,
) {
  const question = questions.find((item) => item.id === questionId);
  if (!question) return null;
  const distractorExplanation = question.distractorExplanations[optionId] ?? null;
  return {
    correctOptionId: question.correctOptionId,
    explanation: question.explanation,
    distractorExplanations: question.distractorExplanations,
    distractorExplanation:
      optionId !== question.correctOptionId ? distractorExplanation : null,
    formula: question.formula?.trim() || null,
    isCorrect: optionId === question.correctOptionId,
  };
}