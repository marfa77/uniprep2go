import { formulaBelongsOnFront } from "./formula-placement";
import type { MockQuestion, MockQuestionOption } from "./types";

/** Client-safe question payload — no key or explanations until server reveal/grade. */
export type PublicMockQuestion = {
  id: string;
  examSlug: string;
  topicId: string;
  prompt: string;
  formula?: string;
  options: MockQuestionOption[];
  difficulty: MockQuestion["difficulty"];
  sourceNote: string;
};

export function toPublicMockQuestion(question: MockQuestion): PublicMockQuestion {
  const formula =
    question.formula?.trim() && formulaBelongsOnFront(question) ? question.formula : undefined;
  return {
    id: question.id,
    examSlug: question.examSlug,
    topicId: question.topicId,
    prompt: question.prompt,
    ...(formula ? { formula } : {}),
    options: question.options.map((option) => ({ id: option.id, text: option.text })),
    difficulty: question.difficulty,
    sourceNote: question.sourceNote,
  };
}

export function stripMockQuestionSecrets(question: MockQuestion): PublicMockQuestion {
  return toPublicMockQuestion(question);
}