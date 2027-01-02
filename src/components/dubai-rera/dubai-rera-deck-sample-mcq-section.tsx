"use client";

import Link from "next/link";
import { useState } from "react";
import type { MockQuestion } from "@/lib/mock-exams/types";
import { btnPrimary, btnFocus, cx } from "@/lib/ui-button-classes";

type DubaiReraDeckSampleMcqSectionProps = {
  questions: MockQuestion[];
  mockHref: string;
  freeQuestionCount: number;
};

function McqCard({ question, index }: { question: MockQuestion; index: number }) {
  const [revealed, setRevealed] = useState(false);
  const correct = question.options.find((o) => o.id === question.correctOptionId);

  return (
    <li className="rounded-2xl border border-[#c9a962]/30 bg-[#101820]/90 p-5 sm:p-6">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#d4bc7a]">Sample {index + 1}</p>
      <p className="mt-3 text-base font-medium leading-7 text-[#f2ebe0]">{question.prompt}</p>
      <ul className="mt-4 space-y-2" role="list">
        {question.options.map((option) => {
          const isCorrect = revealed && option.id === question.correctOptionId;
          return (
            <li key={option.id}>
              <button
                className={cx(
                  "w-full rounded-xl border px-4 py-3 text-left text-sm leading-6 transition",
                  btnFocus,
                  revealed
                    ? isCorrect
                      ? "border-[#3d6b4a] bg-[#1a2e22] text-[#e8f5ec]"
                      : "border-[#c9a962]/15 bg-[#0c1016] text-[#c9bfb0]"
                    : "border-[#c9a962]/25 bg-[#0c1016] text-[#e0d6c8] hover:border-[#c9a962]/50",
                )}
                disabled={revealed}
                onClick={() => setRevealed(true)}
                type="button"
              >
                <span className="font-semibold text-[#e8d49a]">{option.id.toUpperCase()}.</span> {option.text}
              </button>
            </li>
          );
        })}
      </ul>
      {revealed ? (
        <div className="mt-4 rounded-xl border border-[#c9a962]/20 bg-[#0f141c] p-4 text-sm leading-7 text-[#e0d6c8]">
          <p>
            <span className="font-semibold text-[#f0dca8]">Correct: {correct?.id.toUpperCase()}.</span>{" "}
            {correct?.text}
          </p>
          {question.explanation ? (
            <p className="mt-2 text-[#c9bfb0]">{question.explanation}</p>
          ) : null}
        </div>
      ) : (
        <p className="mt-3 text-sm text-[#c9bfb0]">
          Tap an option to see the scored answer and explanation — same multiple-choice format as the DLD broker
          practice test on this site (not free-text typing).
        </p>
      )}
    </li>
  );
}

export function DubaiReraDeckSampleMcqSection({
  questions,
  mockHref,
  freeQuestionCount,
}: DubaiReraDeckSampleMcqSectionProps) {
  if (questions.length === 0) return null;

  return (
    <section className="mt-12" data-dubai-mcq-samples id="sample-questions">
      <h2 className="font-serif text-2xl tracking-tight text-[#f0dca8]">Sample practice questions</h2>
      <p className="mt-3 max-w-3xl text-base leading-7 text-[#e0d6c8]">
        Multiple-choice items from the curated bank — the same A–D format as the official-style timed mock on
        UniPrep2Go. The DLD broker exam is not a typed-answer test; you select one option per question.
      </p>
      <ol className="mt-6 space-y-5">
        {questions.map((question, index) => (
          <McqCard index={index} key={question.id} question={question} />
        ))}
      </ol>
      <div className="mt-8">
        <Link className={cx(btnPrimary, "inline-flex")} href={mockHref}>
          Start the free {freeQuestionCount}-question test
        </Link>
      </div>
    </section>
  );
}