import {
  DUBAI_CERTIFICATE_EXAM_TITLE,
  DUBAI_RERA_BROKER_MOCK_SLUG,
} from "@/lib/dubai-rera-broker-premium";
import { getMockSeoProfile } from "@/lib/mock-exams/seo";
import type { MockExamConfig } from "@/lib/mock-exams/types";

const SMALL_WORDS = new Set(["a", "and", "at", "for", "in", "of", "on", "or", "the", "to"]);

/** "AAPC CPC Practice Test": the certificate must always name a practice test, never the exam itself. */
export function certificateExamTitle(config: MockExamConfig): string {
  if (config.slug === DUBAI_RERA_BROKER_MOCK_SLUG) {
    return DUBAI_CERTIFICATE_EXAM_TITLE;
  }
  const exam = getMockSeoProfile(config).practiceTestLabel
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/\s+(practice (test|exam|questions)|mock( exam| test)?|harjoitustesti)\b.*$/i, "")
    .replace(/^test d['’]entraînement\s+/i, "")
    .trim()
    .replace(/(^|\s)(\p{Ll}[\p{L}-]*)/gu, (match, space: string, word: string) =>
      space && SMALL_WORDS.has(word) ? match : space + word[0]!.toUpperCase() + word.slice(1),
    );
  return `${exam} Practice Test`;
}
