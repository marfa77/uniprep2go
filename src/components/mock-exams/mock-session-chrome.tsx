"use client";

import type { MockSessionMode } from "@/lib/mock-exams/session-mode";
import type { MockRunnerCopy } from "@/lib/mock-exams/mock-runner-copy";
import { getMockRunnerCopy } from "@/lib/mock-exams/mock-runner-copy";

export function formatMockClock(totalSeconds: number) {
  const safe = Math.max(0, totalSeconds);
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

type MockProgressBarProps = {
  current: number;
  total: number;
  label: string;
};

export function MockProgressBar({ current, total, label }: MockProgressBarProps) {
  const percent = total > 0 ? Math.min(100, Math.round((current / total) * 100)) : 0;

  return (
    <div
      aria-label={label}
      aria-valuemax={total}
      aria-valuemin={0}
      aria-valuenow={current}
      className="h-1 overflow-hidden rounded-full bg-[#18140f]/10 sm:h-2.5"
      role="progressbar"
    >
      <div
        className="h-full bg-[#1f3a5f] motion-safe:transition-[width] motion-safe:duration-200 motion-safe:ease-out"
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}

type MockSessionChromeProps = {
  mode: MockSessionMode;
  shortTitle: string;
  questionIndex: number;
  questionCount: number;
  topicLabel: string;
  answeredCount: number;
  elapsedSeconds: number;
  durationSeconds: number;
  copy?: MockRunnerCopy;
};

export function MockSessionChrome({
  mode,
  shortTitle,
  questionIndex,
  questionCount,
  topicLabel,
  answeredCount,
  elapsedSeconds,
  durationSeconds,
  copy = getMockRunnerCopy("en"),
}: MockSessionChromeProps) {
  const isLearn = mode === "learn";
  const remaining = Math.max(0, durationSeconds - elapsedSeconds);
  const urgent = !isLearn && durationSeconds > 0 && remaining / durationSeconds <= 0.1;
  const progressCurrent = isLearn ? questionIndex + 1 : answeredCount;
  const progressLabel = isLearn
    ? copy.questionPosition(questionIndex + 1, questionCount)
    : copy.answeredProgress(answeredCount, questionCount);

  return (
    <div className="sticky top-0 z-20 border-b border-line bg-paper px-3 py-2 pt-[max(0.5rem,env(safe-area-inset-top))] sm:px-6 sm:py-4 sm:pt-[max(1rem,env(safe-area-inset-top))]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center border border-line bg-white px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-navy sm:px-3 sm:text-xs">
              {isLearn ? copy.learnBadge : copy.examBadge}
            </span>
            <span className="truncate font-mono text-[11px] uppercase tracking-[0.18em] text-[#5f5749] sm:text-xs sm:tracking-[0.2em]">
              {shortTitle}
            </span>
          </div>
          <p className="mt-1 text-xs font-medium leading-5 text-[#18140f] sm:mt-2 sm:text-sm sm:leading-6">
            Q{questionIndex + 1}/{questionCount}
            <span className="font-normal text-[#5f5749]">
              {" · "}
              <span className="line-clamp-1 sm:inline">{topicLabel}</span>
            </span>
          </p>
          {!isLearn ? (
            <p className="mt-0.5 text-xs font-semibold tabular-nums text-navy sm:text-sm">
              {copy.answeredProgress(answeredCount, questionCount)}
            </p>
          ) : null}
        </div>
        <div
          className={`shrink-0 rounded-full border px-3 py-1 font-mono text-xs tabular-nums sm:px-4 sm:py-2 sm:text-sm ${
            urgent
              ? "border-[#7a2e2e]/40 bg-[#fff0f0] text-[#7a2e2e]"
              : "border-[#18140f]/15 bg-[#fffaf0] text-[#18140f]"
          }`}
          title={isLearn ? undefined : copy.timeRemainingTitle}
        >
          {isLearn ? `${answeredCount}/${questionCount}` : formatMockClock(remaining)}
        </div>
      </div>
      <div className="mt-1.5 sm:mt-3">
        <MockProgressBar current={progressCurrent} label={progressLabel} total={questionCount} />
      </div>
    </div>
  );
}

type MockStickyToolbarProps = {
  copy?: MockRunnerCopy;
  onExit: () => void;
  onPrevious: () => void;
  previousDisabled: boolean;
  mode: MockSessionMode;
  /** Learn: single primary (next or see report). Exam: see results vs next hierarchy. */
  learnPrimaryLabel: string;
  learnPrimaryDisabled?: boolean;
  onLearnPrimary: () => void;
  onExamNext?: () => void;
  examNextDisabled?: boolean;
  onExamSeeResults?: () => void;
  examSeeResultsPrimary?: boolean;
};

type MockReviewSubmitBarProps = {
  copy?: MockRunnerCopy;
  answeredCount: number;
  questionCount: number;
  onSubmit: () => void;
  onContinueExam: () => void;
};

const stickyBarShellClass =
  "sticky bottom-0 z-[55] border-t border-line bg-paper px-3 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:px-6 sm:py-4 sm:pb-[max(1rem,env(safe-area-inset-bottom))] [html[data-mock-session]_&]:z-[55]";

const navButtonClass =
  "inline-flex min-h-11 items-center justify-center rounded-md border border-line bg-white px-3 text-sm font-semibold text-ink transition hover:border-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:opacity-40 sm:min-h-12 sm:px-5";

const primaryButtonClass =
  "inline-flex min-h-11 flex-1 items-center justify-center whitespace-nowrap rounded-md bg-navy px-3 text-sm font-semibold text-white transition hover:bg-navy-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:opacity-40 sm:min-h-12 sm:w-auto sm:flex-none sm:px-6";

const secondaryButtonClass =
  "inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-md border border-line bg-transparent px-3 text-sm font-semibold text-[#5f5749] transition hover:border-navy hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:opacity-40 sm:min-h-12 sm:px-5";

export function MockStickyToolbar({
  copy = getMockRunnerCopy("en"),
  onExit,
  onPrevious,
  previousDisabled,
  mode,
  learnPrimaryLabel,
  learnPrimaryDisabled,
  onLearnPrimary,
  onExamNext,
  examNextDisabled,
  onExamSeeResults,
  examSeeResultsPrimary = false,
}: MockStickyToolbarProps) {
  const isLearn = mode === "learn";

  return (
    <div className={stickyBarShellClass}>
      <div className="flex items-center gap-2 sm:justify-between sm:gap-3">
        <button
          className="min-h-10 shrink-0 rounded-full px-1 text-sm font-medium text-[#5f5749] underline-offset-4 transition hover:text-[#18140f] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f3a5f] sm:min-h-12 sm:px-4"
          onClick={onExit}
          type="button"
        >
          {copy.exit}
        </button>

        <div className="flex min-w-0 flex-1 gap-2 sm:flex-none sm:flex-wrap sm:items-center sm:justify-end">
          <button
            className={navButtonClass}
            disabled={previousDisabled}
            onClick={onPrevious}
            type="button"
          >
            {copy.previous}
          </button>
          {isLearn ? (
            <button
              className={primaryButtonClass}
              disabled={learnPrimaryDisabled}
              onClick={onLearnPrimary}
              type="button"
            >
              {learnPrimaryLabel}
            </button>
          ) : examSeeResultsPrimary && onExamSeeResults ? (
            <>
              <button className={primaryButtonClass} onClick={onExamSeeResults} type="button">
                {copy.seeResults}
              </button>
              {onExamNext && !examNextDisabled ? (
                <button
                  className={secondaryButtonClass}
                  onClick={onExamNext}
                  type="button"
                >
                  {copy.next}
                </button>
              ) : null}
            </>
          ) : (
            <>
              {onExamNext ? (
                <button
                  className={primaryButtonClass}
                  disabled={examNextDisabled}
                  onClick={onExamNext}
                  type="button"
                >
                  {copy.next}
                </button>
              ) : null}
              {onExamSeeResults ? (
                <button className={secondaryButtonClass} onClick={onExamSeeResults} type="button">
                  {copy.seeResults}
                </button>
              ) : null}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/** Sticky one-tap submit during review — keeps results CTA visible on long mobile scroll lists. */
export function MockReviewSubmitBar({
  copy = getMockRunnerCopy("en"),
  answeredCount,
  questionCount,
  onSubmit,
  onContinueExam,
}: MockReviewSubmitBarProps) {
  return (
    <div className={stickyBarShellClass}>
      <p className="mb-2 text-center text-xs tabular-nums text-[#5f5749] sm:text-sm">
        {copy.reviewBarSummary(answeredCount, questionCount)}
      </p>
      <button className={primaryButtonClass + " w-full"} onClick={onSubmit} type="button">
        {copy.seeMyResults}
      </button>
      <button
        className="mt-2 flex min-h-10 w-full items-center justify-center text-sm font-medium text-[#5f5749] underline-offset-4 transition hover:text-[#18140f] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f3a5f]"
        onClick={onContinueExam}
        type="button"
      >
        {copy.continueExam}
      </button>
    </div>
  );
}