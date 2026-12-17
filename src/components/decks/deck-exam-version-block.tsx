import type { ReactNode } from "react";
import type { DeckExamVersionModel } from "@/lib/deck-exam-version";
import type { CivicDeckExamVersionChrome } from "@/lib/mock-exams/civic-deck-exam-version-locale";

type DeckExamVersionBlockProps = {
  model: DeckExamVersionModel;
  chrome?: CivicDeckExamVersionChrome;
};

export function DeckExamVersionBlock({ model, chrome }: DeckExamVersionBlockProps) {
  const labels = chrome ?? {
    kicker: "Exam version & sources",
    heading: (examName: string) => `${examName} — what this product is (and isn't)`,
    examVersion: "Exam version",
    officialSource: "Official source",
    lastReviewed: "Last reviewed",
    whatThisCovers: "What this covers",
    passRule: "Pass rule",
    doesNotReplace: "Does not replace",
    currentOutline: "Current official outline",
    independentStudy: "Independent study aid — not official exam material.",
  };

  const rows: { term: string; detail: ReactNode }[] = [
    { term: labels.examVersion, detail: model.version },
    {
      term: labels.officialSource,
      detail: (
        <a
          className="font-medium text-[#1f3a5f] underline decoration-[#1f3a5f]/30 underline-offset-2 hover:decoration-[#1f3a5f]"
          href={model.sourceUrl}
          rel="noopener noreferrer"
          target="_blank"
        >
          {model.sourceLabel}
        </a>
      ),
    },
    { term: labels.lastReviewed, detail: model.lastReviewed },
    { term: labels.whatThisCovers, detail: model.covers },
    ...(model.passRule ? [{ term: labels.passRule, detail: model.passRule }] : []),
    { term: labels.doesNotReplace, detail: model.doesNotReplace },
  ];

  return (
    <section
      aria-labelledby="deck-exam-version-heading"
      className="mt-8 rounded-3xl border border-[#1f3a5f]/15 bg-[#fffaf0] p-5 sm:p-6"
    >
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#1f3a5f]">
        {labels.kicker}
      </p>
      <h2
        className="mt-2 text-lg font-semibold tracking-tight text-[#18140f] sm:text-xl"
        id="deck-exam-version-heading"
      >
        {labels.heading(model.examName)}
      </h2>
      <dl className="mt-4 space-y-3 text-sm leading-6">
        {rows.map(({ term, detail }) => (
          <div
            key={term}
            className="grid gap-1 border-t border-[#1f3a5f]/10 pt-3 first:border-t-0 first:pt-0 sm:grid-cols-[minmax(9rem,11rem)_1fr] sm:gap-4"
          >
            <dt className="font-medium text-[#1f3a5f]">{term}</dt>
            <dd className="text-[#4f493e]">{detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
