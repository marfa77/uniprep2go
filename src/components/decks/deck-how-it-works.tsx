import Link from "next/link";
import type { ReactNode } from "react";
import { freeDiagnosticLinkText } from "@/lib/mock-exams/free-diagnostic";

type DeckHowItWorksProps = {
  deckShortName: string;
  mockSlug: string;
  freeQuestionCount: number;
  hasDeck: boolean;
  /** Overrides the default Exam Pass step body when set. */
  examPassStepBody?: string;
  /** Optional small report layout preview. */
  children?: ReactNode;
};

/** One block replacing the old report preview and practice-mock promo. */
export function DeckHowItWorks({
  deckShortName,
  mockSlug,
  freeQuestionCount,
  hasDeck,
  examPassStepBody,
  children,
}: DeckHowItWorksProps) {
  const steps = [
    {
      title: `Free ${freeQuestionCount}-question diagnostic`,
      body: `Take it in the browser, no signup. It checks what you know for ${deckShortName}; it is not a copy of the official exam.`,
    },
    {
      title: "Topic report",
      body: "Every topic is scored against the readiness target, weakest first, with a review of each answer.",
    },
    {
      title: "Exam Pass",
      body:
        examPassStepBody ??
        (hasDeck
          ? "Drill the weak topics in Anki or in the Telegram bot, and run unlimited full-length timed mocks to check progress."
          : "Run unlimited full-length timed mocks and flip through the question bank on the weak topics."),
    },
  ];

  return (
    <section className="mt-12" id="how-it-works">
      <h2 className="text-2xl font-semibold tracking-tight">How it works</h2>
      <ol className="mt-4 grid gap-3 sm:grid-cols-3">
        {steps.map((step, index) => (
          <li
            className="rounded-2xl border border-[#18140f]/10 bg-[#fffaf0] p-4"
            data-dubai-light-surface=""
            key={step.title}
          >
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#1f3a5f]">Step {index + 1}</p>
            <p className="mt-1 font-semibold">{step.title}</p>
            <p className="mt-2 text-sm leading-6 text-[#4f493e]">{step.body}</p>
          </li>
        ))}
      </ol>
      {children}
      <p className="mt-4 text-sm">
        <Link
          className="font-medium text-[#1f3a5f] underline underline-offset-4"
          href={`/mock-exams/${mockSlug}`}
        >
          {freeDiagnosticLinkText(freeQuestionCount)}
        </Link>
      </p>
    </section>
  );
}
