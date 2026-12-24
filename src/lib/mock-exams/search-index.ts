import { isGscHiddenWeakMockSlug } from "../gsc-hidden-skus";
import { shouldIndexMockExam } from "../seo";
import { getAllMockExams } from "./configs";
import { getFamilyLabel, getVerticalDefinition } from "./taxonomy";
import type { MockSearchIndexItem } from "./search-match";
import type { MockExamConfig } from "./types";

export function toMockSearchIndexItem(mock: MockExamConfig): MockSearchIndexItem {
  const vertical = getVerticalDefinition(mock.verticalId);
  return {
    slug: mock.slug,
    title: mock.title,
    shortTitle: mock.shortTitle,
    status: mock.status,
    questionCount: mock.questionCount,
    durationMinutes: mock.durationMinutes,
    passPercent: mock.passRule.passPercent,
    examBody: mock.examBody,
    verticalId: mock.verticalId,
    verticalLabel: vertical?.label ?? mock.verticalId,
    familyId: mock.familyId,
    familyLabel: getFamilyLabel(mock.familyId),
    searchAliases: mock.searchAliases ?? [],
    href: `/mock-exams/${mock.slug}`,
  };
}

/**
 * Static catalog index for client search on `/mock-exams?q=`.
 * Fine through ~200–500 mocks. Past ~500 (or if payload/LCP hurts),
 * replace the hub client filter with a small server route that filters
 * this same shape — no Algolia required until facets/typos demand it.
 */
export function buildMockSearchIndex(): MockSearchIndexItem[] {
  return getAllMockExams()
    .filter((mock) => shouldIndexMockExam(mock.slug) && !isGscHiddenWeakMockSlug(mock.slug))
    .map(toMockSearchIndexItem);
}
