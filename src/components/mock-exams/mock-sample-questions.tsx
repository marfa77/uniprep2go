import type { MockExamConfig, MockQuestion } from "@/lib/mock-exams/types";
import { formulaBelongsOnFront } from "@/lib/mock-exams/formula-placement";
import { isFormulaTable, FormulaContent } from "@/lib/mock-exams/formula-content";
import { pickSellingSamples } from "@/lib/sample-pick";
import { TypesetFormula } from "./typeset-formula";

/** Matches the hand-picked sets in sample-pins.ts. */
export const SAMPLE_COUNT = 5;

type MockSampleQuestionsSectionProps = {
  config: MockExamConfig;
  questions: MockQuestion[];
  /** Optional niche-specific lead shown above the samples. */
  lead?: string;
  /** Optional heading. Defaults to the mock short title. */
  heading?: string;
  /** Reveal the correct option and explanation for the first N samples. */
  workedCount?: number;
  /** Pin explicit question IDs (landing coherence). */
  pinnedQuestionIds?: readonly string[];
  /** Localized « sample N » labels (1-based index). */
  sampleCardLabel?: (index: number) => string;
};

const TEMPLATE_RE =
  /fdic deposit insurance|remapped from sibling|matches this rule|does not match the correct definition|this concept (is identical|has no application|always eliminates)|not this fact|variant \d+ for item|réponse personnelle|placeholder/i;

/** Hard gate (<= 0 drops the item) + selling score: applied scenario, real reasoning, fair options. */
export function sampleScore(question: MockQuestion): number {
  const prompt = question.prompt.trim();
  const options = question.options.map((o) => o.text.trim());
  const correct = question.options.find((o) => o.id === question.correctOptionId)?.text.trim() ?? "";
  const allText = [prompt, ...options, question.explanation ?? ""].join(" ");

  if (prompt.length < 40 || prompt.length > 420) return 0;
  if (/\(drill\b/i.test(prompt)) return 0;
  if (/^(what is|what are|who is|define)\b/i.test(prompt) && prompt.length < 70) return 0;
  if (options.length < 3 || options.some((text) => text.length < 2) || !correct) return 0;
  if (new Set(options.map((text) => text.toLowerCase())).size !== options.length) return 0;
  if (/\b(all|none) of the above\b/i.test(options.join(" "))) return 0;
  if (TEMPLATE_RE.test(allText)) return 0;
  if ((question.explanation ?? "").trim().length < 40) return 0;

  let score = 50 + Math.min(prompt.length, 220) / 4;
  if (/\b(client|customer|candidate|patient|investor|representative|manager|technician|contractor|employee|owner)\b/i.test(prompt)) {
    score += 20;
  }
  if (/^(a|an|after|before|during|if|when|while)\b/i.test(prompt)) score += 10;
  if (/\b(not|except)\b/.test(prompt)) score -= 10;
  if (/^(on|for) the [^,]+(mock|readiness|exam)\b|select the best answer|as tested (on|in)\b|which statement correctly describes/i.test(prompt)) {
    score -= 45;
  }
  if (question.formula) score += 5;
  const longest = Math.max(...options.map((text) => text.length));
  const shortest = Math.min(...options.map((text) => text.length));
  if (correct.length === longest && longest > shortest * 1.6) score -= 15;
  score += options.filter((text) => text.length >= 24).length * 2;
  return score;
}

/** Quality-gated, seeded-random SSR samples for Google/LLM extraction (stable per bank content). */
export function pickMockSampleQuestions(
  questions: MockQuestion[],
  count = SAMPLE_COUNT,
  seed = "",
  pinnedIds?: readonly string[],
): MockQuestion[] {
  if (pinnedIds?.length) {
    const byId = new Map(questions.map((q) => [q.id, q]));
    const pinned = pinnedIds.map((id) => byId.get(id)).filter((q): q is MockQuestion => Boolean(q));
    if (pinned.length > 0) return pinned.slice(0, count);
  }
  return pickSellingSamples(questions, {
    count,
    seed: seed || questions[0]?.examSlug || "mock",
    score: sampleScore,
    text: (question) => question.prompt,
    topic: (question) => question.topicId,
  });
}

/**
 * Server-rendered sample questions, not the interactive runner. The first `workedCount` open to
 * the answer and its explanation.
 */
export function MockSampleQuestionsSection({
  config,
  questions,
  lead,
  heading,
  workedCount = 0,
  pinnedQuestionIds,
  sampleCardLabel,
}: MockSampleQuestionsSectionProps) {
  const samples = pickMockSampleQuestions(
    questions,
    SAMPLE_COUNT,
    config.slug,
    pinnedQuestionIds,
  );
  if (samples.length === 0) {
    return null;
  }

  return (
    <section
      className="mt-10"
      id="sample-questions"
      data-mock-sample
      aria-labelledby="sample-questions-heading"
    >
      <h2 id="sample-questions-heading" className="text-2xl font-semibold tracking-tight">
        {heading ?? `Sample ${config.shortTitle} practice questions`}
      </h2>
      <p className="mt-4 max-w-3xl text-base leading-8 text-[#4f493e]">
        {lead ??
          `Preview ${samples.length} original practice items from this free ${config.shortTitle} mock. Start the timed session above for the full ${config.questionCount}-question bank, scoring, and explanations.`}
      </p>
      <ol className="mt-6 space-y-6">
        {samples.map((question, index) => (
          <li
            key={question.id}
            className="border-t border-[#18140f]/10 pt-6 first:border-t-0 first:pt-0"
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#1f3a5f]">
              {sampleCardLabel ? sampleCardLabel(index + 1) : `Sample ${index + 1}`}
            </p>
            <p className="mt-2 text-base font-medium leading-7 text-[#18140f]">{question.prompt}</p>
            {question.formula && formulaBelongsOnFront(question) ? (
              isFormulaTable(question.formula) ? (
                <FormulaContent className="mt-2" text={question.formula} />
              ) : (
                <TypesetFormula text={question.formula} />
              )
            ) : null}
            <ul className="mt-3 space-y-1.5 text-sm leading-6 text-[#4f493e]">
              {question.options.map((option) => (
                <li key={option.id}>
                  <span className="font-medium text-[#18140f]">{option.id.toUpperCase()}.</span>{" "}
                  {option.text}
                </li>
              ))}
            </ul>
            {index < workedCount ? (
              <details className="mt-3 text-sm leading-6 text-[#18140f]">
                <summary className="inline-flex min-h-11 cursor-pointer items-center font-semibold text-navy underline underline-offset-4">
                  Show the answer
                </summary>
                {question.formula && !formulaBelongsOnFront(question) ? (
                  isFormulaTable(question.formula) ? (
                    <FormulaContent text={question.formula} />
                  ) : (
                    <TypesetFormula text={question.formula} />
                  )
                ) : null}
                <p>
                  <span className="font-medium">
                    Answer:{" "}
                    {(
                      question.options.find((option) => option.id === question.correctOptionId)?.id ??
                      question.correctOptionId
                    ).toUpperCase()}
                    .
                  </span>{" "}
                  {question.explanation}
                </p>
              </details>
            ) : null}
          </li>
        ))}
      </ol>
    </section>
  );
}
