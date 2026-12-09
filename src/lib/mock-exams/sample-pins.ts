/**
 * Hand-picked landing samples for mocks where the automatic picker repeats a
 * passage or skips a domain. IDs must exist in the live ops bank; missing IDs
 * are skipped and the picker falls back to automatic selection if none match.
 */
export const MOCK_SAMPLE_QUESTION_PINS: Readonly<Record<string, readonly string[]>> = {
  // One per domain plus a second classroom-application item, including math,
  // instead of two near-identical sea-turtle paragraph items.
  "parapro-readiness-check": [
    "parapro-readiness-check-reading-050",
    "parapro-readiness-check-writing-037",
    "parapro-readiness-check-math-008",
    "parapro-readiness-check-application-002",
    "parapro-readiness-check-application-009",
  ],
};

export function getPinnedSampleQuestionIds(slug: string): readonly string[] | undefined {
  return MOCK_SAMPLE_QUESTION_PINS[slug];
}
