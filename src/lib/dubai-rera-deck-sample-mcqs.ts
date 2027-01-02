import { getCuratedPreview } from "@/lib/mock-exams/curated-previews.server";
import { MOCK_SAMPLE_QUESTION_PINS } from "@/lib/mock-exams/sample-pins";
import type { MockQuestion } from "@/lib/mock-exams/types";
import {
  DUBAI_GUEST_PREVIEW_BANK_ORDER,
  DUBAI_RERA_BROKER_MOCK_SLUG,
} from "@/lib/dubai-rera-bank-meta";

/** First four landing pins — verified guest-preview bank rows. */
export const DUBAI_DECK_SAMPLE_QUESTION_IDS =
  MOCK_SAMPLE_QUESTION_PINS[DUBAI_RERA_BROKER_MOCK_SLUG]!.slice(0, 4);

export function getDubaiDeckSampleMcqs(): MockQuestion[] {
  const preview = getCuratedPreview(DUBAI_RERA_BROKER_MOCK_SLUG);
  return DUBAI_DECK_SAMPLE_QUESTION_IDS.map((bankId) => {
    const idx = DUBAI_GUEST_PREVIEW_BANK_ORDER.indexOf(
      bankId as (typeof DUBAI_GUEST_PREVIEW_BANK_ORDER)[number],
    );
    return idx >= 0 ? preview[idx] : undefined;
  }).filter((q): q is MockQuestion => Boolean(q));
}