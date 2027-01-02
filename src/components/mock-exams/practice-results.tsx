"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { InternalStripeCheckoutCta } from "@/components/checkout/internal-stripe-checkout-cta";
import { trackClarityMockCheckoutClickFromSource } from "@/lib/clarity-mock";
import { examPassPdfSlug } from "@/lib/exam-pass-materials";
import { examPassCheckoutButtonLabelForMock } from "@/lib/mock-exams/checkout-cta-labels";
import type { MockExamConfig, MockReport } from "@/lib/mock-exams/types";
import { EXAM_PASS_REFUND_SHORT } from "@/lib/storefront-catalog";
import { isInternalStripeCheckoutHref } from "@/lib/stripe/checkout-href-client";
import { isDeckLoadedInStudyBot } from "@/lib/study/study-bot-manifest";
import { trackMockEvent } from "./mock-analytics";
import { QuestionContent } from "./question-content";
import { DubaiReraPremiumStyles } from "@/components/dubai-rera/dubai-rera-premium-styles";

const FormulaBlock = dynamic(() => import("./formula-block").then((mod) => mod.FormulaBlock));

type PracticeResultsProps = {
  config: MockExamConfig;
  title: string;
  report: MockReport;
  checkoutUrl: string;
  cardCount?: number;
  hasDeck: boolean;
  onRetake: () => void;
  startBusy: boolean;
  startError: string | null;
  premiumDark?: boolean;
};

const checkoutClass =
  "mt-6 flex h-[52px] w-full items-center justify-center rounded-[6px] bg-navy text-[15px] font-semibold text-white transition-opacity hover:opacity-95 active:opacity-90 focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 focus-visible:ring-offset-[#f8f5ed] disabled:opacity-50";

function TopicScores({ topics, className }: { topics: MockReport["topicResults"]; className: string }) {
  return (
    <ul className={`space-y-3 text-sm leading-snug ${className}`}>
      {topics.map((topic) => (
        <li key={topic.topicId}>
          <div className="flex items-baseline justify-between gap-4">
            <span>{topic.label}</span>
            <span className="font-mono whitespace-nowrap">
              {topic.correct} of {topic.total}
            </span>
          </div>
          <div aria-hidden className="mt-1.5 h-1 overflow-hidden rounded-full bg-line">
            <div className="h-full rounded-full bg-navy" style={{ width: `${(topic.correct / topic.total) * 100}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function PracticeResults({
  config,
  title,
  report,
  checkoutUrl,
  cardCount,
  hasDeck,
  onRetake,
  startBusy,
  startError,
  premiumDark = false,
}: PracticeResultsProps) {
  const shellClass = premiumDark
    ? "mx-auto min-h-dvh w-full max-w-2xl border-t-4 border-[#c9a962]/40 bg-[#0f141c] font-sans text-[#f2ebe0] antialiased"
    : "mx-auto min-h-dvh w-full max-w-2xl border-t-4 border-navy bg-[#f8f5ed] font-sans text-ink antialiased";
  const { slug: mockSlug, linkedDeckSlug: deckSlug } = config;
  const { correctCount, totalCount, scorePercent, questionReview } = report;
  const skipped = questionReview.filter((item) => item.userOptionId === null).length;
  const missed = totalCount - correctCount - skipped;
  const topics = report.topicResults.filter((topic) => topic.total > 0);
  const topicLabel = topics.length === 1 ? topics[0].label : null;
  const singleTopic = topicLabel === "Ethical and Professional Standards" ? "Ethics" : topicLabel;
  const scope = singleTopic
    ? `${singleTopic} only`
    : topics.length > 0 && topics.length < config.topics.length
      ? `${topics.length} of ${config.topics.length} topics`
      : "This sample only";

  const weakestFirst = [...topics].sort((a, b) => a.correct / a.total - b.correct / b.total);
  // Four rows keep the offer close to the first screen; longer lists fold.
  const shownTopics = weakestFirst.length <= 4 ? weakestFirst : weakestFirst.slice(0, 3);
  const foldedTopics = weakestFirst.slice(shownTopics.length);

  // Free reports retain the question rows but redact locked explanations.
  const available = questionReview.filter((item) => item.explanation.trim() && item.prompt.trim());
  const preview =
    available.find((item) => !item.isCorrect && item.userOptionId !== null) ??
    available.find((item) => item.userOptionId === null) ??
    available[0];
  const pdf = hasDeck && examPassPdfSlug(deckSlug);
  const kit = [
    pdf && (pdf.includes("formula-reference") ? "Formula reference PDF" : "Study guide PDF"),
    isDeckLoadedInStudyBot(deckSlug) && "Study in Telegram",
  ].filter(Boolean);
  const checkoutLabel = examPassCheckoutButtonLabelForMock(mockSlug);

  function trackCheckout() {
    const source = `mock_result:${mockSlug}:upsell:exam_pass`;
    trackMockEvent({
      name: "mock_pass_checkout_click",
      deckSlug,
      mockSlug,
      source,
      destinationUrl: checkoutUrl,
    });
    trackClarityMockCheckoutClickFromSource(source);
  }

  return (
  <>
    {premiumDark ? <DubaiReraPremiumStyles /> : null}
    <div className={shellClass} data-dubai-premium={premiumDark ? "" : undefined}>
      <header
        className={
          premiumDark
            ? "flex items-center justify-between gap-4 border-b border-[#c9a962]/20 px-5 py-3.5"
            : "flex items-center justify-between gap-4 border-b border-line px-5 py-3.5"
        }
      >
        <Link
          className={
            premiumDark
              ? "font-serif text-lg font-semibold tracking-tight text-[#f5edd8]"
              : "font-serif text-lg font-bold tracking-tight"
          }
          href="/"
        >
          UniPrep2Go
        </Link>
        <span className={`text-right text-sm font-medium ${premiumDark ? "text-[#d4cdc3]" : "text-muted"}`}>
          {title}
        </span>
      </header>

      <div className="flex flex-col px-5 pt-6 pb-[max(2.5rem,env(safe-area-inset-bottom))]">
        <section aria-labelledby="mock-results-heading">
          <p className="font-mono text-[11px] font-medium tracking-[0.08em] text-muted uppercase">
            Free practice{singleTopic ? ` · ${singleTopic}` : ""}
          </p>
          <h1
            className="mt-1.5 font-serif! text-[28px]! leading-[1.18]! font-bold! tracking-tight!"
            id="mock-results-heading"
            tabIndex={-1}
          >
            <span className="font-mono font-semibold">{correctCount}</span> of{" "}
            <span className="font-mono font-semibold">{totalCount}</span> correct
          </h1>
          <div
            aria-label={`${scorePercent} percent correct`}
            aria-valuemax={100}
            aria-valuemin={0}
            aria-valuenow={scorePercent}
            className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-line"
            role="progressbar"
          >
            <div className="h-full rounded-full bg-navy" style={{ width: `${scorePercent}%` }} />
          </div>
          <p className="mt-2.5 text-[13.5px] leading-snug text-muted">
            {missed > 0 ? <><span className="font-mono">{missed}</span> missed · </> : null}
            {skipped > 0 ? <><span className="font-mono">{skipped}</span> skipped · </> : null}
            {scope}. This is not a pass prediction.
          </p>
        </section>

        {topics.length > 1 ? (
          <section aria-labelledby="topics-heading" className="mt-6">
            <h2 className="text-[15px]! leading-snug! font-semibold!" id="topics-heading">
              {correctCount === totalCount ? "Your topics" : "Your topics, weakest first"}
            </h2>
            <TopicScores className="mt-3" topics={shownTopics} />
            {foldedTopics.length > 0 ? (
              <details className="mt-3 text-sm">
                <summary className="cursor-pointer font-medium text-navy">
                  {foldedTopics.length} more topics
                </summary>
                <TopicScores className="mt-3" topics={foldedTopics} />
              </details>
            ) : null}
          </section>
        ) : null}

        {preview ? (
          <details className="group mt-5 rounded-[6px] border border-line bg-white p-4">
            <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <span className="flex items-center justify-between text-[11px] font-semibold tracking-[0.04em] text-muted uppercase">
                {preview.isCorrect
                  ? "One answer you got right"
                  : preview.userOptionId === null
                    ? "One skipped question"
                    : "One mistake to review"}
                <svg className="group-open:rotate-180" width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </span>
              <QuestionContent
                className="mt-1.5 line-clamp-2 text-[15px] leading-snug font-semibold group-open:line-clamp-none group-open:overflow-x-auto"
                text={preview.prompt}
              />
              <QuestionContent
                className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-muted group-open:line-clamp-none group-open:overflow-x-auto"
                text={preview.explanation}
              />
            </summary>
            {preview.formula ? (
              <FormulaBlock className="mt-1.5 block overflow-x-auto text-sm" text={preview.formula} />
            ) : null}
            {preview.options.filter(o => o.id === preview.correctOptionId || o.id === preview.userOptionId).map(o => (
              <div className="mt-2 text-sm" key={o.id}>
                <strong>{o.id === preview.correctOptionId ? "Correct answer: " : "Your answer: "}</strong>
                <QuestionContent text={o.text} />
              </div>
            ))}
          </details>
        ) : null}

        <hr className="my-6 border-t border-line" />
        <section aria-labelledby="pass-heading" className="flex flex-col">
          <h2 className="font-serif! text-[22px]! leading-tight! font-bold! tracking-tight!" id="pass-heading">
            {config.topics.length > 1 ? `Practice all ${config.topics.length} topics` : "Practice the full question bank"}
          </h2>
          <p className="mt-1 text-sm font-medium text-muted">{title} Exam Pass</p>
          <ul className="mt-4 space-y-2.5 text-[14.5px] leading-snug [&>li]:flex [&>li]:items-start [&>li]:gap-2.5 [&>li]:before:font-bold [&>li]:before:text-navy [&>li]:before:content-['•']">
            <li>Explanations for every answer on full mocks</li>
            <li>
              <span>
                Unlimited <span className="font-mono">{config.questionCount}</span>-question mocks ·{" "}
                <span className="font-mono">{config.durationMinutes}</span> minutes
              </span>
            </li>
            <li>
              <span>
                Full question bank
                {hasDeck && (cardCount
                  ? <> and <span className="font-mono">{cardCount.toLocaleString("en-US")}</span> Anki cards</>
                  : " and an Anki deck")}
              </span>
            </li>
            <li>Certificate with your name when you pass a full mock</li>
            {kit.length > 0 && <li>{kit.join(" · ")}</li>}
          </ul>

          {isInternalStripeCheckoutHref(checkoutUrl) ? (
            <InternalStripeCheckoutCta
              checkoutPath={checkoutUrl}
              className={checkoutClass}
              disabled={startBusy}
              onActivate={trackCheckout}
            >
              {checkoutLabel}
            </InternalStripeCheckoutCta>
          ) : (
            <a className={checkoutClass} href={checkoutUrl} onClick={trackCheckout} rel="noopener" target="_blank">
              {checkoutLabel}
            </a>
          )}
          <div className="mt-3 space-y-0.5 text-center text-[12.5px] text-muted">
            <p>One payment · Lifetime access to {title}</p>
            <p>{EXAM_PASS_REFUND_SHORT}</p>
          </div>
          <div className="mt-5 text-center">
            <button
              className="text-[13.5px] font-medium text-navy underline decoration-line underline-offset-4 transition-colors hover:decoration-navy disabled:opacity-50"
              disabled={startBusy}
              onClick={onRetake}
              type="button"
            >
              {startBusy ? "Starting…" : `Retry the same ${totalCount} for free`}
            </button>
            {startError ? <p className="mt-2 text-sm text-[#7a2e2e]" role="alert">{startError}</p> : null}
          </div>
        </section>
      </div>
    </div>
  </>
  );
}
