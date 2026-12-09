import { PLACEHOLDER_OPTION_DEBT_BY_SLUG } from "./placeholder-option-debt";
import { countQuestionsWithPlaceholderOptions } from "./placeholder-option-pattern";
import { listLiveGitMockBankRefs } from "./live-mock-bank-git-fallback";
import { getQuestionBank } from "./question-bank";
import type { MockQuestion } from "./types";

export type PlaceholderGuardViolation = {
  slug: string;
  kind: "unexpected-placeholder" | "stale-debt-registry" | "undeclared-debt";
  detail: string;
};

export function auditLiveGitMockBanksForPlaceholderOptions(
  banks: Array<{ slug: string; questions: MockQuestion[] }>,
): PlaceholderGuardViolation[] {
  const violations: PlaceholderGuardViolation[] = [];
  for (const { slug, questions } of banks) {
    const { count, questionIds } = countQuestionsWithPlaceholderOptions(questions);
    const debt = PLACEHOLDER_OPTION_DEBT_BY_SLUG[slug];
    if (debt === undefined) {
      if (count > 0) {
        violations.push({
          slug,
          kind: "unexpected-placeholder",
          detail: `${count} question(s) with placeholder options (e.g. ${questionIds[0] ?? "?"})`,
        });
      }
      continue;
    }
    if (count !== debt) {
      violations.push({
        slug,
        kind: "stale-debt-registry",
        detail: `registry expects ${debt} placeholder question(s), bank has ${count}`,
      });
    }
  }
  for (const slug of Object.keys(PLACEHOLDER_OPTION_DEBT_BY_SLUG)) {
    if (!banks.some((b) => b.slug === slug)) {
      violations.push({
        slug,
        kind: "undeclared-debt",
        detail: "listed in PLACEHOLDER_OPTION_DEBT_BY_SLUG but not a live git mock bank",
      });
    }
  }
  return violations;
}

export function auditAllLiveGitMockBanksForPlaceholderOptions(): PlaceholderGuardViolation[] {
  const banks = listLiveGitMockBankRefs().map((ref) => ({
    slug: ref.slug,
    questions: getQuestionBank(ref.slug),
  }));
  return auditLiveGitMockBanksForPlaceholderOptions(banks);
}