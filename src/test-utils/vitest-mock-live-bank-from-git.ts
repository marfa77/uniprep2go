/**
 * Vitest-only: route tests seed live banks from git JSON (no Supabase).
 * Import this module before route handlers in integration tests.
 */
import { vi } from "vitest";

vi.mock("@/lib/mock-exams/question-bank-ops", async () => {
  const { getQuestionBank } = await import("@/lib/mock-exams/question-bank");
  const { filterServeableMockQuestions } = await import("@/lib/mock-exams/serveable-mock-questions");
  const { isMockExamRunnableFromQuestions } = await import("@/lib/mock-exams/question-bank-validation");

  async function getLiveQuestionBank(slug: string) {
    return filterServeableMockQuestions(getQuestionBank(slug));
  }

  async function loadLiveQuestionBank(slug: string) {
    const questions = await getLiveQuestionBank(slug);
    if (!questions.length || !isMockExamRunnableFromQuestions(slug, questions)) {
      return { ok: false as const, reason: "not_runnable" as const };
    }
    return { ok: true as const, questions };
  }

  return {
    getLiveQuestionBank,
    loadLiveQuestionBank,
    clearQuestionBankOpsCache: () => {},
    fetchLiveQuestionBankFromOps: async () => [],
    fetchQuestionBankFromOps: async () => [],
    getQuestionBankFromOps: async () => [],
  };
});