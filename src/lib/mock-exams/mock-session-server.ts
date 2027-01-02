import { getMockExamConfig } from "./configs";
import { freeDiagnosticConfig } from "./free-diagnostic";
import { MOCK_PRACTICE_UNAVAILABLE_MESSAGE } from "./mock-bank-availability";
import { getLiveQuestionBank } from "./question-bank-ops";
import {
  filterServeableMockQuestions,
  hasServeableMockBank,
  requiredSessionQuestionCount,
} from "./serveable-mock-questions";
import { freePreviewAttemptSeed, hasCuratedPreview } from "./free-preview";
import { getCuratedPreview } from "./curated-previews.server";
import {
  buildMockReport,
  selectBalancedFreePreviewQuestions,
  selectSessionQuestions,
  shuffleQuestions,
  shuffleSessionOptionsOnly,
} from "./scoring";
import { toPublicMockQuestion, type PublicMockQuestion } from "./public-question";
import type { MockAttemptInput, MockExamConfig, MockQuestion, MockReport } from "./types";
import { snapshotExamSkuAccess } from "@/lib/exam-sku-access";
import { isFullBankWaitlistMock } from "./full-bank-waitlist";
import { isMockPaywallEnabled } from "./mock-pass";
import { verifyMockAttemptGrant } from "@/lib/mock-attempt-grant";

export { MOCK_PRACTICE_UNAVAILABLE_MESSAGE };

export async function loadMockSessionBank(slug: string) {
  const config = getMockExamConfig(slug);
  if (!config || config.status === "coming_soon") return null;
  const questions = await getLiveQuestionBank(slug);
  if (!hasServeableMockBank(slug, questions)) return null;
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
  const target = requiredSessionQuestionCount(config, free);

  if (free) {
    const { slug } = config;
    const curated = hasCuratedPreview(slug) && attemptSeed === freePreviewAttemptSeed(slug);
    const legacyFreeSeed = `uniprep-free-first25:${slug}`;
    const legacyResume = hasCuratedPreview(slug) && attemptSeed === legacyFreeSeed;

    if (curated) {
      const preview = filterServeableMockQuestions(getCuratedPreview(slug)).slice(0, target);
      if (preview.length < target) {
        console.warn(
          `[mock-session] ${config.slug} free: serving ${preview.length}/${target} questions (serveability-filtered bank)`,
        );
      }
      return shuffleSessionOptionsOnly(preview, freePreviewAttemptSeed(slug, true));
    }

    const bank = filterServeableMockQuestions(questions);
    const preview = legacyResume
      ? bank.slice(0, target)
      : selectBalancedFreePreviewQuestions(bank, config, target);
    if (preview.length < target) {
      console.warn(
        `[mock-session] ${config.slug} free: serving ${preview.length}/${target} questions (serveability-filtered bank)`,
      );
    }
    return shuffleSessionOptionsOnly(preview, freePreviewAttemptSeed(slug, false));
  }

  const bank = filterServeableMockQuestions(questions);
  const cfg = sessionConfig(config, false);
  const cappedConfig: MockExamConfig =
    bank.length < cfg.questionCount
      ? { ...cfg, questionCount: Math.min(cfg.questionCount, bank.length) }
      : cfg;
  let selected = selectSessionQuestions(bank, cappedConfig, attemptSeed);
  if (selected.length < target) {
    const selectedIds = new Set(selected.map((question) => question.id));
    const remainder = bank.filter((question) => !selectedIds.has(question.id));
    const random = (() => {
      let h = 0;
      for (let i = 0; i < attemptSeed.length; i += 1) h = (Math.imul(31, h) + attemptSeed.charCodeAt(i)) | 0;
      return () => {
        h = (Math.imul(h, 1103515245) + 12345) | 0;
        return (h >>> 0) / 4294967296;
      };
    })();
    while (selected.length < target && remainder.length > 0) {
      const index = Math.floor(random() * remainder.length);
      selected.push(remainder.splice(index, 1)[0]!);
    }
  }
  if (selected.length > target) {
    selected = selected.slice(0, target);
  }
  if (selected.length < target) {
    console.warn(
      `[mock-session] ${config.slug} full: serving ${selected.length}/${target} questions (serveability-filtered bank)`,
    );
  }
  return shuffleQuestions(selected, attemptSeed);
}

export function toPublicSessionQuestions(questions: MockQuestion[]): PublicMockQuestion[] {
  return questions.map(toPublicMockQuestion);
}

export async function canLoadPaidMockSession(
  slug: string,
  grantToken: string | undefined,
): Promise<boolean> {
  const config = getMockExamConfig(slug);
  if (isFullBankWaitlistMock(config)) return true;
  if (!isMockPaywallEnabled()) return true;
  const access = await snapshotExamSkuAccess(slug);
  if (access.examPassActive || access.mockUnlocked) return true;
  return verifyMockAttemptGrant(grantToken, slug, false);
}

export async function canLoadFreeMockSession(
  slug: string,
  grantToken: string | undefined,
): Promise<boolean> {
  const config = getMockExamConfig(slug);
  if (isFullBankWaitlistMock(config)) return true;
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
    return {
      ok: false,
      status: 503,
      message: MOCK_PRACTICE_UNAVAILABLE_MESSAGE,
    };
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