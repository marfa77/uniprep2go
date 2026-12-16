/**
 * Deterministic free tier: topic-weighted N serveable questions, same set every time (stable preview seed).
 */

/** Stable attempt seed so free questions and option order do not change between retakes. */
export function freePreviewAttemptSeed(examSlug: string): string {
  return `uniprep-free-first25:${examSlug}`;
}