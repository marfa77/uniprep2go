import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { getAllMockExams, getMockExamConfig } from "@/lib/mock-exams/configs";
import { needsMathRendering } from "@/lib/mock-exams/question-content";
import { formulaBelongsOnFront } from "@/lib/mock-exams/formula-placement";
import { isFormulaTable } from "@/lib/mock-exams/formula-content";
import { toPublicCard } from "@/lib/mock-exams/bank-carousel";
import { getQuestionBankForExam } from "@/lib/mock-exams/question-bank";
import type { MockQuestion } from "@/lib/mock-exams/types";
import { QuestionCardFace } from "./bank-carousel";
import { FormulaBlock } from "./formula-block";
import { MockSampleQuestionsSection } from "./mock-sample-questions";

const RAW_LATEX = /\$\$|\\(?:frac|left|right|begin|text)\{/;

const noop = () => undefined;

function face(question: MockQuestion, topicLabel: string, revealed: boolean) {
  const card = toPublicCard(
    {
      id: question.id,
      topicId: question.topicId,
      prompt: question.prompt,
      formula: question.formula,
      options: question.options,
      correctOptionId: question.correctOptionId,
      explanation: question.explanation,
      distractorExplanations: question.distractorExplanations,
    },
    [{ id: question.topicId, label: topicLabel }],
    { topicIndex: 1, topicCount: 9 },
  );
  return renderToStaticMarkup(
    <QuestionCardFace
      card={card}
      index={0}
      onBack={noop}
      onNext={noop}
      onReveal={noop}
      orderSize={9}
      revealed={
        revealed
          ? {
              correctOptionId: question.correctOptionId,
              explanation: question.explanation,
              distractorExplanations: question.distractorExplanations,
              formula: question.formula,
            }
          : null
      }
      unlocked={false}
    />,
  );
}

describe("formula on the card the buyer sees", () => {
  it("does not print the compounding formula before the answer", () => {
    const { questions } = getQuestionBankForExam("cfa-level-1-readiness-check");
    const item = questions.find((question) => question.id === "cfa-level-1-readiness-check-quant-001");
    if (!item) throw new Error("missing compounding item");

    const hidden = face(item, "Quantitative Methods", false);
    expect(hidden).toContain("1 of 9 · 1 of 9 in this topic");
    expect(hidden).not.toContain("· free");
    expect(hidden).toContain("$10,000");
    expect(hidden).toContain("Show answer");
    expect(hidden).not.toContain("katex");
    expect(hidden).not.toMatch(RAW_LATEX);

    const shown = face(item, "Quantitative Methods", true);
    expect(shown).toContain("katex");
    expect(shown).toContain(item.explanation.slice(0, 40));
    expect(shown).not.toMatch(RAW_LATEX);

    const exam = renderToStaticMarkup(<FormulaBlock text={item.formula ?? ""} />);
    expect(exam).toContain("katex");
    expect(exam).not.toMatch(RAW_LATEX);
  });

  it("typesets a formula that belongs on the face instead of printing the source", () => {
    const item: MockQuestion = {
      id: "short-formula",
      examSlug: "cfa-level-1-readiness-check",
      topicId: "quant",
      prompt: "Which expression is the future value?",
      formula: "$$FV = PV(1+r)$$",
      options: [
        { id: "a", text: "$11,800" },
        { id: "b", text: "$11,910" },
        { id: "c", text: "$11,967" },
        { id: "d", text: "$11,972" },
      ],
      correctOptionId: "c",
      explanation: "The expression compounds the present value once.",
      distractorExplanations: {},
      difficulty: "easy",
    };
    expect(formulaBelongsOnFront(item)).toBe(true);
    const hidden = face(item, "Quantitative Methods", false);
    expect(hidden).toContain("katex");
    expect(hidden).not.toMatch(RAW_LATEX);
  });

  it("keeps raw latex off every live card face and out of the public samples", () => {
    const leaks: string[] = [];
    for (const config of getAllMockExams()) {
      const { questions } = getQuestionBankForExam(config.slug);
      const topicLabel = new Map(config.topics.map((topic) => [topic.id, topic.label]));
      for (const question of questions) {
        if (!question.formula?.trim()) continue;
        const label = topicLabel.get(question.topicId) ?? question.topicId;
        const hidden = face(question, label, false);
        if (RAW_LATEX.test(hidden)) leaks.push(`${question.id} face source`);
        const onFront = formulaBelongsOnFront(question);
        if (!onFront && hidden.includes("katex")) leaks.push(`${question.id} formula before the answer`);
        if (onFront && !isFormulaTable(question.formula) && !hidden.includes("katex")) {
          leaks.push(`${question.id} face not typeset`);
        }
        const shown = face(question, label, true);
        if (RAW_LATEX.test(shown)) leaks.push(`${question.id} review source`);
        if (!isFormulaTable(question.formula) && !shown.includes("katex")) {
          leaks.push(`${question.id} review not typeset`);
        }
        const exam = renderToStaticMarkup(<FormulaBlock text={question.formula} />);
        if (RAW_LATEX.test(exam)) leaks.push(`${question.id} exam source`);
        if (needsMathRendering(question.formula) && !isFormulaTable(question.formula) && !exam.includes("katex")) {
          leaks.push(`${question.id} exam not typeset`);
        }
      }
    }
    expect(leaks).toEqual([]);

    const config = getMockExamConfig("cfa-level-1-readiness-check");
    const { questions } = getQuestionBankForExam("cfa-level-1-readiness-check");
    const item = questions.find((question) => question.id === "cfa-level-1-readiness-check-quant-001");
    if (!config || !item) throw new Error("missing cfa sample");
    const samples = renderToStaticMarkup(
      <MockSampleQuestionsSection config={config} questions={[item]} workedCount={1} />,
    );
    expect(samples).toContain(item.prompt);
    expect(samples).not.toMatch(RAW_LATEX);
    expect(samples).toContain("katex");
  });
});
