/**
 * Git JSON banks bundled into the Next.js app (`getQuestionBank`).
 * Production mocks prefer Prep2Go ops (`ops_get_live_mock_bank`) when `review_status = ready`;
 * these files are the runnable fallback and local/CI source of truth for imports.
 */

import { existsSync } from "node:fs";
import { join } from "node:path";
import { mockExamConfigs } from "./configs";
import { getQuestionBank } from "./question-bank";

export type LiveGitMockBankRef = {
  slug: string;
  /** On-disk JSON (may differ from slug when the bank is remapped in `question-bank.ts`). */
  gitPath: string;
  questionCount: number;
};

/** Bundled JSON path overrides — must match `src/lib/mock-exams/question-bank.ts`. */
const GIT_MOCK_BANK_FILE_BY_SLUG: Record<string, string> = {
  "sie-quick-diagnostic": "src/data/mock-exams/sie-full-mock.json",
};

function resolveGitMockBankPath(slug: string): string {
  return GIT_MOCK_BANK_FILE_BY_SLUG[slug] ?? `src/data/mock-exams/${slug}.json`;
}

/** Live / preview mocks that ship a non-empty git JSON bank (or SIE diagnostic remap). */
export function listLiveGitMockBankRefs(): LiveGitMockBankRef[] {
  const refs: LiveGitMockBankRef[] = [];
  for (const config of mockExamConfigs) {
    if (config.status !== "live" && config.status !== "preview") continue;
    const questions = getQuestionBank(config.slug);
    if (questions.length === 0) continue;
    const gitPath = resolveGitMockBankPath(config.slug);
    if (!existsSync(join(process.cwd(), gitPath))) {
      continue;
    }
    refs.push({
      slug: config.slug,
      gitPath,
      questionCount: questions.length,
    });
  }
  return refs.sort((a, b) => a.slug.localeCompare(b.slug));
}