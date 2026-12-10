/** Exam-mode toolbar: Next is primary until the last question or every item is answered. */
export function mockExamToolbarCtaState(input: {
  currentIndex: number;
  questionCount: number;
  answeredCount: number;
}): { promoteSeeResults: boolean } {
  const isLastQuestion = input.currentIndex >= Math.max(input.questionCount - 1, 0);
  const allAnswered =
    input.questionCount > 0 && input.answeredCount >= input.questionCount;
  return { promoteSeeResults: isLastQuestion || allAnswered };
}