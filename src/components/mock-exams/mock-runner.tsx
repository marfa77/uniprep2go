"use client";

import { useEffect, useRef, useState } from "react";
import type { PublicMockQuestion } from "@/lib/mock-exams/public-question";
import type { MockExamConfig } from "@/lib/mock-exams/types";
import {
  canChangeLearnAnswer,
  learnOptionFeedback,
  type MockSessionMode,
} from "@/lib/mock-exams/session-mode";
import { formulaBelongsOnFront } from "@/lib/mock-exams/formula-placement";
import { FormulaBlock } from "./formula-block";
import { MathContent } from "./math-content";
import { QuestionContent } from "./question-content";
import { trackClarityMockFunnelEvent } from "@/lib/clarity-mock";
import { trackMockEvent } from "./mock-analytics";
import {
  formatMockClock,
  MockReviewSubmitBar,
  MockSessionChrome,
  MockStickyToolbar,
} from "./mock-session-chrome";
import { getMockRunnerCopy } from "@/lib/mock-exams/mock-runner-copy";
import { mockRunnerUiLocale } from "@/lib/mock-exams/runner-ui-locale";
import {
  mockTopicFallbackLabel,
  resolveMockTopicDisplayLabel,
} from "@/lib/mock-exams/civic-mock-display-labels";
import { mockExamToolbarCtaState } from "@/lib/mock-exams/mock-runner-cta";
import type { FreeAttemptDraft } from "@/lib/mock-exams/free-attempt";
import { DubaiReraPremiumStyles } from "@/components/dubai-rera/dubai-rera-premium-styles";
import { dubaiPremium, isDubaiReraBrokerMockSlug } from "@/lib/dubai-rera-broker-premium";

type QuestionReveal = {
  correctOptionId: string;
  explanation: string;
  distractorExplanation: string | null;
  formula: string | null;
  isCorrect: boolean;
};

type MockRunnerProps = {
  config: MockExamConfig;
  examSlug: string;
  attemptSeed: string;
  freeSession: boolean;
  questions: PublicMockQuestion[];
  mode?: MockSessionMode;
  practiceTitle?: string;
  initialDraft?: FreeAttemptDraft;
  onDraftChange?: (draft: FreeAttemptDraft) => void;
  onComplete: (input: {
    answers: Record<string, string>;
    elapsedSeconds: number;
    startedAt: string;
  }) => void;
  onExit: () => void;
  onRunnerPhaseChange?: (phase: "question" | "review") => void;
};

function learnOptionClass(tone: ReturnType<typeof learnOptionFeedback>, selected: boolean) {
  switch (tone) {
    case "correct":
      return "border-[#2f5d3a] bg-[#e7f3ea] text-[#1f3d28]";
    case "incorrect":
      return "border-[#7a2e2e] bg-[#fff0f0] text-[#5c2222]";
    default:
      return selected
        ? "border-[#1f3a5f] bg-[#1f3a5f]/5 text-[#18140f]"
        : "border-[#18140f]/10 bg-[#f7f3ea] hover:border-[#18140f]/25";
  }
}

function learnOptionPrefix(
  tone: ReturnType<typeof learnOptionFeedback>,
  copy: ReturnType<typeof getMockRunnerCopy>,
) {
  if (tone === "correct") return `${copy.correct} · `;
  if (tone === "incorrect") return copy.learnYourAnswerPrefix;
  return "";
}

const practiceShell =
  "mx-auto flex min-h-dvh w-full max-w-2xl flex-col border-t-4 border-navy bg-[#F8F5ED] font-sans text-ink antialiased";
const practiceLink =
  "py-1 text-sm font-semibold text-muted underline decoration-line underline-offset-4 hover:text-navy focus-visible:outline-navy";

function practiceOptionClass(tone: ReturnType<typeof learnOptionFeedback>, selected: boolean) {
  const color = tone !== "neutral"
    ? learnOptionClass(tone, selected)
    : selected
      ? "border-navy bg-[#EDF1F6]"
      : "border-line bg-white enabled:hover:border-navy";
  return `flex min-h-[48px] w-full items-start gap-3 rounded-[4px] p-3 text-left text-[16px] leading-[1.35] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${
    selected ? "border-2 font-semibold" : "border"
  } ${color}`;
}

function dubaiPracticeOptionClass(tone: ReturnType<typeof learnOptionFeedback>, selected: boolean) {
  const color =
    tone !== "neutral"
      ? learnOptionClass(tone, selected)
      : selected
        ? "border-[#c9a962] bg-[#1a2230] text-[#f5edd8]"
        : "border-[#c9a962]/25 bg-[#101820] text-[#f2ebe0] enabled:hover:border-[#d4bc7a]/55";
  return `flex min-h-[48px] w-full items-start gap-3 rounded-[4px] p-3 text-left text-[16px] leading-[1.35] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a962] ${
    selected ? "border-2 font-semibold" : "border"
  } ${color}`;
}

export function MockRunner({
  config,
  examSlug,
  attemptSeed,
  freeSession,
  questions,
  mode = "exam",
  practiceTitle,
  initialDraft,
  onDraftChange,
  onComplete,
  onExit,
  onRunnerPhaseChange,
}: MockRunnerProps) {
  const isLearn = mode === "learn";
  const locale = mockRunnerUiLocale(examSlug);
  const practice = Boolean(practiceTitle) && locale === "en";
  const dubaiRunner = practice && isDubaiReraBrokerMockSlug(examSlug);
  const activePracticeShell = dubaiRunner ? dubaiPremium.runnerShell : practiceShell;
  const runnerCopy = getMockRunnerCopy(locale);
  const [currentIndex, setCurrentIndex] = useState(() => {
    const raw = initialDraft?.currentIndex;
    if (typeof raw !== "number" || !Number.isFinite(raw)) return 0;
    return Math.max(0, Math.min(Math.floor(raw), Math.max(questions.length - 1, 0)));
  });
  const [answers, setAnswers] = useState<Record<string, string>>(() => initialDraft?.answers ?? {});
  const [revealedByQuestion, setRevealedByQuestion] = useState<Record<string, boolean>>({});
  const [revealByQuestion, setRevealByQuestion] = useState<Record<string, QuestionReveal>>({});
  const [revealBusy, setRevealBusy] = useState(false);
  const [failedReveal, setFailedReveal] = useState<string | null>(null);
  const [reviewMode, setReviewMode] = useState(false);
  const [startedAt] = useState(
    () => initialDraft?.startedAt ?? new Date().toISOString(),
  );
  const [elapsedSeconds, setElapsedSeconds] = useState(() =>
    typeof initialDraft?.elapsedSeconds === "number" && Number.isFinite(initialDraft.elapsedSeconds)
      ? Math.max(0, Math.floor(initialDraft.elapsedSeconds))
      : 0,
  );
  const submittedRef = useRef(false);
  const sessionAnchorRef = useRef<HTMLDivElement>(null);
  const [answeredCount, setAnsweredCount] = useState(() =>
    Object.keys(initialDraft?.answers ?? {}).filter((id) => initialDraft?.answers?.[id]).length,
  );

  const durationSeconds = config.durationMinutes * 60;
  const currentQuestion = questions[currentIndex];
  const rawTopicLabel = config.topics.find((topic) => topic.id === currentQuestion?.topicId)?.label;
  const topicLabel = currentQuestion?.topicId
    ? resolveMockTopicDisplayLabel(
        examSlug,
        currentQuestion.topicId,
        rawTopicLabel ?? mockTopicFallbackLabel(examSlug),
      )
    : mockTopicFallbackLabel(examSlug);
  const currentRevealed = currentQuestion
    ? Boolean(revealedByQuestion[currentQuestion.id])
    : false;
  const selectedOptionId = currentQuestion ? (answers[currentQuestion.id] ?? null) : null;

  function scrollSessionIntoView() {
    const node = sessionAnchorRef.current;
    if (!node) {
      return;
    }
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const narrow = window.matchMedia("(max-width: 640px)").matches;
    node.scrollIntoView({
      behavior: reduceMotion || narrow ? "auto" : "smooth",
      block: "start",
    });
  }

  useEffect(() => {
    onRunnerPhaseChange?.(reviewMode ? "review" : "question");
  }, [onRunnerPhaseChange, reviewMode]);

  // Keep the question card in view — never jump to the page hero above the runner.
  useEffect(() => {
    if (reviewMode) {
      return;
    }
    scrollSessionIntoView();
  }, [currentIndex, reviewMode]);

  useEffect(() => {
    if (!onDraftChange) return;
    const timer = window.setTimeout(() => {
      onDraftChange({
        answers,
        currentIndex,
        elapsedSeconds,
        startedAt,
      });
    }, 400);
    return () => window.clearTimeout(timer);
  }, [answers, currentIndex, elapsedSeconds, onDraftChange, startedAt]);

  useEffect(() => {
    if (isLearn) {
      const timer = window.setInterval(() => {
        setElapsedSeconds((value) => value + 1);
      }, 1000);
      return () => window.clearInterval(timer);
    }

    const timer = window.setInterval(() => {
      setElapsedSeconds((value) => {
        const nextValue = Math.min(durationSeconds, value + 1);
        if (nextValue >= durationSeconds && !submittedRef.current) {
          submittedRef.current = true;
          onComplete({ answers, elapsedSeconds: durationSeconds, startedAt });
        }
        return nextValue;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [answers, durationSeconds, isLearn, onComplete, startedAt]);

  async function selectAnswer(optionId: string) {
    if (!currentQuestion || reviewMode) {
      return;
    }

    if (isLearn && !canChangeLearnAnswer(currentRevealed)) {
      return;
    }

    const questionId = currentQuestion.id;
    const hadAnswer = Boolean(answers[questionId]);

    setAnswers((previous) => ({ ...previous, [questionId]: optionId }));
    if (!hadAnswer) setAnsweredCount((count) => count + 1);

    if (isLearn) {
      setFailedReveal(null);
      setRevealBusy(true);
      try {
        const res = await fetch(`/api/mock-exams/${examSlug}/session/reveal`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            attemptSeed,
            free: freeSession,
            questionId: currentQuestion.id,
            optionId,
          }),
        });
        const data = (await res.json().catch(() => ({}))) as QuestionReveal & { ok?: boolean };
        if (!res.ok || data.ok === false || !data.correctOptionId) {
          setFailedReveal(questionId);
          return;
        }
        setRevealByQuestion(previous => ({ ...previous, [questionId]: data }));
      } catch {
        setFailedReveal(questionId);
        return;
      } finally {
        setRevealBusy(false);
      }
      setRevealedByQuestion((previous) => ({
        ...previous,
        [currentQuestion.id]: true,
      }));
    }

    const analyticsPayload = {
      name: "mock_question_answered" as const,
      deckSlug: config.linkedDeckSlug,
      mockSlug: config.slug,
      source: `mock:${config.slug}:${mode}:q:${questionId}`,
    };
    if (typeof queueMicrotask === "function") {
      queueMicrotask(() => trackMockEvent(analyticsPayload));
    } else {
      window.setTimeout(() => trackMockEvent(analyticsPayload), 0);
    }
  }

  function submitExam(fromConfirm = false) {
    if (submittedRef.current) {
      return;
    }
    if (fromConfirm) {
      trackMockEvent({
        name: "mock_submit_confirmed",
        deckSlug: config.linkedDeckSlug,
        mockSlug: config.slug,
        source: `mock:${config.slug}:${mode}:submit_confirm`,
      });
    }
    submittedRef.current = true;
    trackClarityMockFunnelEvent("mock_submitted");
    onComplete({ answers, elapsedSeconds, startedAt });
  }

  function openReview() {
    trackMockEvent({
      name: "mock_review_opened",
      deckSlug: config.linkedDeckSlug,
      mockSlug: config.slug,
      source: `mock:${config.slug}:${mode}:review`,
    });
    setReviewMode(true);
  }

  function goPrevious() {
    setCurrentIndex((value) => Math.max(0, value - 1));
  }

  function goNext() {
    setCurrentIndex((value) => Math.min(questions.length - 1, value + 1));
  }

  const isLast = currentIndex >= questions.length - 1;
  const learnPrimary = isLast ? () => submitExam() : goNext;
  const { promoteSeeResults: seeResultsPrimary } = mockExamToolbarCtaState({
    currentIndex,
    questionCount: questions.length,
    answeredCount,
  });

  if (reviewMode && !isLearn) {
    return (
      <div ref={sessionAnchorRef} className={practice ? activePracticeShell : "flex min-h-full flex-col"}>
        <div className="flex-1 px-3 py-4 sm:px-6 sm:py-8">
          <div className="rounded-2xl border border-[#18140f]/10 bg-[#fffaf0] p-4 sm:rounded-3xl sm:p-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#1f3a5f]">
              {runnerCopy.reviewEyebrow}
            </p>
            <h2 className={`mt-2 text-2xl font-semibold tracking-tight ${practice ? "font-sans! font-semibold!" : ""}`}>
              {runnerCopy.reviewTitle}
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#4f493e]">
              {runnerCopy.reviewLead(runnerCopy.seeMyResults)}
            </p>
            <p className="mt-2 text-sm tabular-nums text-[#5f5749]">
              {runnerCopy.reviewProgress(
                answeredCount,
                questions.length,
                formatMockClock(elapsedSeconds),
              )}
            </p>
            {elapsedSeconds >= durationSeconds ? (
              <p className="mt-3 rounded-2xl border border-[#7a2e2e]/20 bg-[#fff0f0] p-3 text-sm leading-7 text-[#7a2e2e]">
                {runnerCopy.timeUp}
              </p>
            ) : null}
            <p className="mt-4 text-xs font-medium uppercase tracking-[0.12em] text-[#5f5749]">
              {runnerCopy.jumpToQuestion}
            </p>
            <ul className="mt-2 divide-y divide-[#18140f]/10 rounded-2xl border border-[#18140f]/10">
              {questions.map((question, index) => {
                const selected = answers[question.id];
                const rawTopic =
                  config.topics.find((item) => item.id === question.topicId)?.label ?? question.topicId;
                const topic = resolveMockTopicDisplayLabel(examSlug, question.topicId, rawTopic);

                return (
                  <li key={question.id}>
                    <button
                      className="flex min-h-14 w-full items-center justify-between gap-4 px-4 py-3 text-left transition hover:bg-[#f7f3ea] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1f3a5f]"
                      onClick={() => {
                        setCurrentIndex(index);
                        setReviewMode(false);
                      }}
                      type="button"
                    >
                      <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#1f3a5f]">
                        Q{index + 1} · {topic}
                      </p>
                      <span
                        className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                          selected
                            ? "bg-[#1f3a5f]/10 text-[#1f3a5f]"
                            : "bg-[#18140f]/5 text-[#7a6e5a]"
                        }`}
                      >
                        {selected ? runnerCopy.answeredTag : runnerCopy.blankTag}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        <MockReviewSubmitBar
          answeredCount={answeredCount}
          copy={runnerCopy}
          onContinueExam={() => setReviewMode(false)}
          onSubmit={() => submitExam(true)}
          questionCount={questions.length}
        />
      </div>
    );
  }

  if (!currentQuestion) {
    return null;
  }

  const reveal = currentQuestion ? revealByQuestion[currentQuestion.id] : undefined;
  const distractorExplanation =
    isLearn && currentRevealed && reveal?.distractorExplanation ? reveal.distractorExplanation : null;
  const isCorrect = isLearn && currentRevealed && Boolean(reveal?.isCorrect);
  const correctOption =
    isLearn && currentRevealed && reveal?.correctOptionId
      ? currentQuestion.options.find((option) => option.id === reveal.correctOptionId)
      : null;
  const remaining = Math.max(0, durationSeconds - elapsedSeconds);
  const reviewPrimary = !isLearn && seeResultsPrimary;

  const question = (
      <div className={practice ? "[overflow-wrap:anywhere]" : "rounded-2xl border border-[#18140f]/10 bg-[#fffaf0] p-3 sm:rounded-3xl sm:p-8"}>
        {practice ? (
          <p
            className={
              dubaiRunner
                ? "mb-2 text-[12px] font-semibold tracking-wide text-[#d4cdc3]"
                : "mb-2 text-[12px] font-semibold tracking-wide text-muted"
            }
          >
            {topicLabel === "Ethical and Professional Standards" ? "Ethics" : topicLabel} · {isLearn ? runnerCopy.learnBadge : runnerCopy.examBadge} mode
          </p>
        ) : null}
        <div className={practice ? "text-[17px] font-semibold leading-[1.35]" : "text-[1.0625rem] font-semibold leading-[1.4] text-[#18140f] sm:text-xl sm:leading-8"}>
          <QuestionContent text={currentQuestion.prompt} />
        </div>
        {formulaBelongsOnFront(currentQuestion) ? (
          <div className="mt-4 overflow-x-auto rounded-2xl border border-[#18140f]/10 bg-[#f7f3ea] p-4 text-base">
            <FormulaBlock text={currentQuestion.formula!} />
          </div>
        ) : null}
        <div
          aria-label={runnerCopy.answerChoicesLabel}
          className={practice ? "mt-4 flex flex-col gap-2" : "mt-3 space-y-2 sm:mt-6 sm:space-y-3"}
          role="radiogroup"
        >
          {currentQuestion.options.map((option) => {
            const selected = selectedOptionId === option.id;
            const tone = isLearn
              ? learnOptionFeedback({
                  optionId: option.id,
                  correctOptionId: reveal?.correctOptionId ?? "",
                  selectedOptionId,
                  revealed: currentRevealed && Boolean(reveal?.correctOptionId),
                })
              : "neutral";
            const prefix =
              isLearn && currentRevealed ? learnOptionPrefix(tone, runnerCopy) : "";

            return (
              <button
                key={option.id}
                aria-checked={selected}
                className={
                  practice
                    ? dubaiRunner
                      ? dubaiPracticeOptionClass(tone, selected)
                      : practiceOptionClass(tone, selected)
                    : `flex min-h-[48px] w-full touch-manipulation items-center rounded-xl border px-3 py-3 text-left text-[0.9375rem] leading-[1.35] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f3a5f] active:scale-[0.99] active:bg-[#f7f3ea] sm:min-h-12 sm:rounded-2xl sm:px-4 sm:py-4 sm:text-sm sm:leading-7 ${
                        isLearn
                          ? learnOptionClass(tone, selected)
                          : selected
                            ? "border-navy bg-white text-ink"
                            : "border-line bg-white hover:border-navy"
                      } ${isLearn && currentRevealed ? "cursor-default" : ""}`
                }
                disabled={(isLearn && currentRevealed) || revealBusy}
                onClick={() => void selectAnswer(option.id)}
                role="radio"
                style={{ touchAction: "manipulation" }}
                type="button"
              >
                <span className={practice
                  ? `pointer-events-none mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-[4px] border text-[13px] font-semibold uppercase ${
                      selected ? "border-navy bg-navy text-white" : "border-line bg-[#F8F5ED] text-ink"
                    }`
                  : "pointer-events-none mr-2 inline-flex h-6 w-6 shrink-0 sm:mr-3 sm:h-7 sm:w-7 items-center justify-center border border-current/30 text-xs font-semibold uppercase"}>
                  {option.id}
                </span>
                <span className="pointer-events-none min-w-0 flex-1">
                  {prefix ? <span className="font-semibold">{prefix}</span> : null}
                  <MathContent text={option.text} />
                </span>
              </button>
            );
          })}
        </div>

        {failedReveal === currentQuestion.id && practice ? (
          <p role="alert" className="mt-3 text-sm text-[#7a2e2e]">Could not check your answer. Select it again to retry.</p>
        ) : null}
        {isLearn && currentRevealed ? (
          <div
            aria-live="polite"
            className={`mt-5 space-y-3 rounded-2xl border p-4 text-sm leading-6 sm:mt-6 sm:space-y-4 sm:p-5 sm:leading-7 ${
              isCorrect
                ? "border-[#2f5d3a]/30 bg-[#e7f3ea] text-[#1f3d28]"
                : "border-[#7a2e2e]/25 bg-[#fff0f0] text-[#5c2222]"
            }`}
            role="status"
          >
            <p className="text-base font-semibold">
              {isCorrect ? runnerCopy.correct : runnerCopy.incorrect}
            </p>
            {!isCorrect && correctOption ? (
              <p className="text-[#4f493e]">
                <span className="font-medium text-[#18140f]">{runnerCopy.correctAnswer}</span>{" "}
                <span className="font-semibold uppercase">{correctOption.id}.</span>{" "}
                <MathContent text={correctOption.text} />
              </p>
            ) : null}
            {reveal?.formula && !formulaBelongsOnFront(currentQuestion) ? (
              <FormulaBlock text={reveal.formula} />
            ) : null}
            {reveal?.explanation && (
              <div>
                <p className="font-medium text-[#18140f]">{runnerCopy.whyCorrect}</p>
                <p className="mt-1.5 text-[#4f493e]">
                  <MathContent text={reveal.explanation} />
                </p>
              </div>
            )}
            {distractorExplanation ? (
              <div>
                <p className="font-medium text-[#18140f]">{runnerCopy.whyWrong}</p>
                <p className="mt-1.5 text-[#5f5749]">
                  <MathContent text={distractorExplanation} />
                </p>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
  );

  if (practice) {
    const practiceHeaderClass = dubaiRunner
      ? "sticky top-0 z-10 border-b border-[#c9a962]/20 bg-[#080c12]/95 pt-[env(safe-area-inset-top)] backdrop-blur-sm"
      : "sticky top-0 z-10 bg-[#F8F5ED] pt-[env(safe-area-inset-top)]";
    const practiceFooterClass = dubaiRunner
      ? "sticky bottom-0 z-10 border-t border-[#c9a962]/20 bg-[#080c12]/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
      : "sticky bottom-0 z-10 border-t border-line bg-[#F8F5ED] px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]";
    const activePracticeLink = dubaiRunner
      ? "py-1 text-sm font-semibold text-[#f0dca8] underline decoration-[#c9a962]/50 underline-offset-4 hover:text-[#f5edd8] focus-visible:outline-[#c9a962]"
      : practiceLink;
    const progressTrackClass = dubaiRunner ? "h-[2px] bg-[#1a2230]" : "h-[2px] bg-line";
    const progressFillClass = dubaiRunner ? "h-full bg-[#c9a962]" : "h-full bg-navy";
    const primaryCtaClass = dubaiRunner
      ? "flex h-11 w-full items-center justify-center rounded-[6px] border border-[#c9a962]/40 bg-gradient-to-b from-[#c9a962]/30 to-[#6d5520]/40 text-[16px] font-semibold text-[#f5edd8] transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a962] active:opacity-90 disabled:opacity-40"
      : "flex h-11 w-full items-center justify-center rounded-[6px] bg-navy text-[16px] font-semibold text-white transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy active:opacity-90 disabled:opacity-40";

    return (
      <>
        {dubaiRunner ? <DubaiReraPremiumStyles /> : null}
        <div
          ref={sessionAnchorRef}
          className={activePracticeShell}
          data-dubai-premium={dubaiRunner ? "" : undefined}
        >
        <header className={practiceHeaderClass}>
          <div className="flex h-11 items-center justify-between gap-3 px-4">
            <div className="flex min-w-0 items-center gap-2.5">
              <button
                aria-label="Close exam"
                className={`-ml-1.5 flex size-8 shrink-0 items-center justify-center transition-colors focus-visible:outline ${
                  dubaiRunner ? "text-[#e0d6c8] hover:text-[#f5edd8] focus-visible:outline-[#c9a962]" : "hover:text-navy focus-visible:outline-navy"
                }`}
                onClick={onExit}
                type="button"
              >
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.7">
                  <path d="M5 5l10 10M15 5L5 15" />
                </svg>
              </button>
              <span className="truncate text-[15px] font-semibold tracking-tight">{practiceTitle}</span>
            </div>
            <div className="flex shrink-0 items-center gap-3 text-[13px] tabular-nums">
              <span
                className={
                  dubaiRunner ? "font-semibold text-[#d4cdc3]" : "font-semibold text-muted"
                }
              >
                {currentIndex + 1} / {questions.length}
              </span>
              {isLearn ? (
                <span className="font-medium">{answeredCount} answered</span>
              ) : (
                <span
                  className={`font-mono font-medium ${remaining <= durationSeconds * 0.1 ? "text-[#7a2e2e]" : ""}`}
                  title={runnerCopy.timeRemainingTitle}
                >
                  {formatMockClock(remaining)}
                </span>
              )}
            </div>
          </div>
          <div
            aria-label={runnerCopy.questionPosition(currentIndex + 1, questions.length)}
            aria-valuemax={questions.length}
            aria-valuemin={0}
            aria-valuenow={currentIndex + 1}
            className={progressTrackClass}
            role="progressbar"
          >
            <div className={progressFillClass} style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }} />
          </div>
        </header>
        <div className="flex-1 px-4 pt-3.5 pb-4">
          {question}
          {currentIndex > 0 || !isLearn ? (
            <div className="mt-3.5 flex justify-center gap-5">
              {currentIndex > 0 ? (
                <button className={activePracticeLink} onClick={goPrevious} type="button">{runnerCopy.previous}</button>
              ) : null}
              {!isLearn && !reviewPrimary ? (
                <button className={activePracticeLink} onClick={openReview} type="button">Review &amp; finish</button>
              ) : null}
              {reviewPrimary && !isLast ? (
                <button className={activePracticeLink} onClick={goNext} type="button">Next question →</button>
              ) : null}
            </div>
          ) : null}
        </div>
        <div className={practiceFooterClass}>
          <button
            className={primaryCtaClass}
            disabled={isLearn && !currentRevealed}
            onClick={isLearn ? learnPrimary : reviewPrimary ? openReview : goNext}
            type="button"
          >
            {reviewPrimary ? "Review & finish" : isLearn && isLast ? runnerCopy.seeReport : "Next question →"}
          </button>
        </div>
      </div>
      </>
    );
  }

  return (
    <div ref={sessionAnchorRef} className="flex min-h-full flex-col scroll-mt-0">
      <MockSessionChrome
        answeredCount={answeredCount}
        copy={runnerCopy}
        durationSeconds={durationSeconds}
        elapsedSeconds={elapsedSeconds}
        mode={mode}
        questionCount={questions.length}
        questionIndex={currentIndex}
        shortTitle={config.shortTitle}
        topicLabel={topicLabel}
      />
      <div className="flex-1 px-3 py-2 sm:px-6 sm:py-6">{question}</div>

      <MockStickyToolbar
        copy={runnerCopy}
        examNextDisabled={isLast}
        examSeeResultsPrimary={seeResultsPrimary}
        learnPrimaryDisabled={isLearn ? !currentRevealed : false}
        learnPrimaryLabel={isLearn && isLast ? runnerCopy.seeReport : runnerCopy.next}
        mode={mode}
        onExamNext={goNext}
        onExamSeeResults={isLearn ? undefined : openReview}
        onExit={onExit}
        onLearnPrimary={learnPrimary}
        onPrevious={goPrevious}
        previousDisabled={currentIndex === 0}
      />
    </div>
  );
}
