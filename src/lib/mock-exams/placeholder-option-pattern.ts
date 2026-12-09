/** MCQ distractor filler inserted by `scripts/postprocess-civic-mcq-options.py` when the pool runs dry. */
export const PLACEHOLDER_OPTION_TEXT_RE = /Not this fact|variant \d+ for item/i;

export function optionTextHasPlaceholder(text: string): boolean {
  return PLACEHOLDER_OPTION_TEXT_RE.test(text);
}

export function countQuestionsWithPlaceholderOptions(
  questions: Array<{ id: string; options: Array<{ text: string }> }>,
): { questionIds: string[]; count: number } {
  const questionIds: string[] = [];
  for (const question of questions) {
    if (question.options.some((option) => optionTextHasPlaceholder(option.text))) {
      questionIds.push(question.id);
    }
  }
  return { questionIds, count: questionIds.length };
}