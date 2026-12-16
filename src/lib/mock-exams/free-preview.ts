/**
 * Deterministic free tier: first N serveable questions in bank order, same set every time.
 */

/** Stable attempt seed so free questions and option order do not change between retakes. */
export function freePreviewAttemptSeed(examSlug: string): string {
  return `uniprep-free-first25:${examSlug}`;
}