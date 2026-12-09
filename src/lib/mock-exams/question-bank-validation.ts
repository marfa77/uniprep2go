import { getMockExamConfig } from "./configs";
import type { MockQuestion } from "./types";

export function getQuestionBankForExamFromQuestions(
  examSlug: string,
  questions: MockQuestion[],
) {
  const config = getMockExamConfig(examSlug);

  if (!config) {
    return { config: null, questions: [] as MockQuestion[], errors: ["Unknown mock exam slug"] };
  }

  return {
    config,
    questions,
    errors: validateQuestionBank(config.slug, config.questionCount, questions, config.topics),
  };
}

export function validateQuestionBank(
  examSlug: string,
  expectedCount: number,
  questions: MockQuestion[],
  topics: Array<{ id: string; questionCount?: number }>,
) {
  const errors: string[] = [];

  if (questions.length === 0) {
    errors.push(`No questions loaded for ${examSlug}`);
    return errors;
  }

  const hasTopicQuotas = topics.some((topic) => typeof topic.questionCount === "number");

  if (questions.length < expectedCount) {
    errors.push(`Expected at least ${expectedCount} questions, found ${questions.length}`);
  } else if (
    questions.length !== expectedCount &&
    getMockExamConfig(examSlug)?.status === "live" &&
    !hasTopicQuotas
  ) {
    errors.push(`Expected ${expectedCount} questions, found ${questions.length}`);
  }

  for (const question of questions) {
    if (question.examSlug !== examSlug) {
      errors.push(`Question ${question.id} has mismatched examSlug`);
    }

    const optionIds = new Set(question.options.map((option) => option.id));

    if (!optionIds.has(question.correctOptionId)) {
      errors.push(`Question ${question.id} correctOptionId not in options`);
    }

    if (!question.explanation.trim()) {
      errors.push(`Question ${question.id} missing explanation`);
    }

    for (const option of question.options) {
      if (option.id !== question.correctOptionId && !question.distractorExplanations[option.id]) {
        errors.push(`Question ${question.id} missing distractor explanation for ${option.id}`);
      }
    }
  }

  for (const topic of topics) {
    if (typeof topic.questionCount !== "number") {
      continue;
    }

    const topicCount = questions.filter((question) => question.topicId === topic.id).length;

    if (topicCount < topic.questionCount) {
      errors.push(
        `Topic ${topic.id} expected at least ${topic.questionCount} questions, found ${topicCount}`,
      );
    }
  }

  return errors;
}

export function isMockExamRunnableFromQuestions(examSlug: string, questions: MockQuestion[]) {
  const { config, errors } = getQuestionBankForExamFromQuestions(examSlug, questions);

  if (!config || config.status === "coming_soon") {
    return false;
  }

  return questions.length >= config.questionCount && errors.length === 0;
}