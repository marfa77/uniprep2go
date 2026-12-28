"use client";

import { useMemo, useRef } from "react";
import type { MockQuestionReview } from "@/lib/mock-exams/types";
import type { MockRunnerUiLocale } from "@/lib/mock-exams/runner-ui-locale";
import { getMockRunnerCopy } from "@/lib/mock-exams/mock-runner-copy";
import { getMockResultCopy } from "@/lib/mock-exams/mock-result-copy";
import {
  FREE_QUESTION_REVIEW_PREVIEW_COUNT,
  getQuestionReviewGateCopy,
  hasFullQuestionReviewAccess,
  isQuestionReviewExplanationUnlocked,
  lockedQuestionExplanationCount,
  pickPreviewUnlockedQuestionIds,
} from "@/lib/mock-exams/question-review-gate";
import type { ActivePostmockOffer } from "@/lib/postmock-offer/client";
import { isInternalStripeCheckoutHref } from "@/lib/stripe/checkout-href-client";
import { postStripeCheckoutAndRedirect } from "@/lib/stripe/start-checkout-client";
import { postPostmockOfferCheckout } from "@/lib/postmock-offer/client";
import { isActivePostmockOffer } from "@/lib/postmock-offer/results-exam-pass-cta";
import { trackClarityMockFunnelEvent } from "@/lib/clarity-mock";
import { trackMockEvent } from "./mock-analytics";
import { FormulaBlock } from "./formula-block";
import { MathContent } from "./math-content";
import { QuestionContent } from "./question-content";
import { POSTMOCK_OFFER_RESULTS_SECTION_ID } from "@/lib/postmock-offer/results-section-id";
import { resolveMockTopicDisplayLabel } from "@/lib/mock-exams/civic-mock-display-labels";

export { POSTMOCK_OFFER_RESULTS_SECTION_ID } from "@/lib/postmock-offer/results-section-id";

type MockQuestionReviewSectionProps = {
  mockSlug: string;
  deckSlug: string;
  locale: MockRunnerUiLocale;
  paywallEnabled: boolean;
  examPassUnlocked: boolean;
  sessionWasFree: boolean;
  questionReview: MockQuestionReview[];
  activePostmockOffer?: ActivePostmockOffer | null;
  attemptSeed?: string;
  mockPassCheckoutUrl?: string | null;
};

function QuestionReviewCard({
  item,
  index,
  mockSlug,
  runnerLocale,
  resultCopy,
  explanationUnlocked,
}: {
  item: MockQuestionReview;
  index: number;
  mockSlug: string;
  runnerLocale: MockRunnerUiLocale;
  resultCopy: ReturnType<typeof getMockResultCopy>;
  explanationUnlocked: boolean;
}) {
  const runnerCopy = getMockRunnerCopy(runnerLocale);

  return (
    <details
      className="rounded-2xl border border-[#18140f]/10 bg-[#f7f3ea] p-4"
      open={index < FREE_QUESTION_REVIEW_PREVIEW_COUNT && explanationUnlocked ? true : undefined}
    >
      <summary className="cursor-pointer text-sm font-semibold text-[#18140f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f3a5f]">
        Q{index + 1} · {resolveMockTopicDisplayLabel(mockSlug, item.topicId, item.topicLabel)} ·{" "}
        {item.isCorrect ? resultCopy.reviewCorrectTag : resultCopy.reviewIncorrectTag}
      </summary>
      <p className="mt-3 text-sm leading-7 text-[#4f493e]">
        <QuestionContent text={item.prompt} />
      </p>
      {item.formula ? (
        <div className="mt-3 overflow-x-auto rounded-xl border border-[#18140f]/10 bg-[#fffaf0] p-3 text-sm">
          <FormulaBlock text={item.formula} />
        </div>
      ) : null}
      {explanationUnlocked ? (
        <>
          <p className="mt-3 text-sm leading-7">
            <span className="font-medium">{resultCopy.reviewCorrectAnswerLabel}</span>{" "}
            <span className="font-semibold uppercase">{item.correctOptionId}.</span>{" "}
            <MathContent
              text={item.options.find((option) => option.id === item.correctOptionId)?.text ?? ""}
            />
          </p>
          {!item.isCorrect ? (
            <p className="mt-2 text-sm leading-7">
              <span className="font-medium">{resultCopy.reviewYourAnswerLabel}</span>{" "}
              {item.userOptionId ? (
                <>
                  <span className="font-semibold uppercase">{item.userOptionId}.</span>{" "}
                  <MathContent
                    text={item.options.find((option) => option.id === item.userOptionId)?.text ?? ""}
                  />
                </>
              ) : (
                resultCopy.reviewNoAnswer
              )}
            </p>
          ) : null}
          <div className="mt-4 space-y-3 border-t border-[#18140f]/10 pt-4">
            <div>
              <p className="text-sm font-medium text-[#18140f]">{runnerCopy.whyCorrect}</p>
              <p className="mt-1.5 text-sm leading-7 text-[#4f493e]">
                <MathContent text={item.explanation} />
              </p>
            </div>
            {item.distractorExplanation ? (
              <div>
                <p className="text-sm font-medium text-[#18140f]">{runnerCopy.whyWrong}</p>
                <p className="mt-1.5 text-sm leading-7 text-[#5f5749]">
                  <MathContent text={item.distractorExplanation} />
                </p>
              </div>
            ) : null}
          </div>
        </>
      ) : null}
    </details>
  );
}

export function MockQuestionReviewSection({
  mockSlug,
  deckSlug,
  locale,
  paywallEnabled,
  examPassUnlocked,
  sessionWasFree,
  questionReview,
  activePostmockOffer = null,
  attemptSeed,
  mockPassCheckoutUrl = null,
}: MockQuestionReviewSectionProps) {
  const highlightRef = useRef<HTMLDivElement>(null);
  const gateCopy = getQuestionReviewGateCopy(locale);
  const resultCopy = getMockResultCopy(locale);
  const fullAccess = hasFullQuestionReviewAccess({
    paywallEnabled,
    examPassUnlocked,
    sessionWasFree,
  });
  const unlockedIds = useMemo(
    () => pickPreviewUnlockedQuestionIds(questionReview),
    [questionReview],
  );
  const visibleReview = fullAccess
    ? questionReview
    : questionReview.filter((item) => unlockedIds.has(item.questionId));
  const lockedCount = lockedQuestionExplanationCount(
    questionReview.length,
    fullAccess ? questionReview.length : unlockedIds.size,
  );
  const postmockLive = isActivePostmockOffer(activePostmockOffer);

  async function onUnlockClick() {
    trackMockEvent({
      name: "postmock_unlock_review_click",
      deckSlug,
      mockSlug,
      source: `mock:${mockSlug}:results:review_unlock`,
    });
    trackClarityMockFunnelEvent("offer_click");

    if (postmockLive && activePostmockOffer) {
      trackMockEvent({
        name: "postmock_offer_checkout_started",
        deckSlug,
        mockSlug,
        source: `postmock_offer:${mockSlug}:results:review_unlock:checkout`,
      });
      trackMockEvent({
        name: "postmock_offer_click",
        deckSlug,
        mockSlug,
        source: `postmock_offer:${mockSlug}:results:review_unlock:checkout`,
      });
      try {
        await postPostmockOfferCheckout(activePostmockOffer.token, { attemptSeed });
      } catch (cause) {
        console.error("[mock-question-review] postmock checkout failed", cause);
      }
      return;
    }

    if (mockPassCheckoutUrl) {
      trackMockEvent({
        name: "mock_pass_checkout_click",
        deckSlug,
        mockSlug,
        source: `mock_result:${mockSlug}:review_unlock:exam_pass`,
        destinationUrl: mockPassCheckoutUrl,
      });
      if (isInternalStripeCheckoutHref(mockPassCheckoutUrl)) {
        // Opening this address directly only leads back to the exam page.
        await postStripeCheckoutAndRedirect(mockPassCheckoutUrl).catch((cause) =>
          console.error("[mock-question-review] checkout failed", cause),
        );
      } else {
        window.location.assign(mockPassCheckoutUrl);
      }
      return;
    }

    const offerEl = document.getElementById(POSTMOCK_OFFER_RESULTS_SECTION_ID);
    if (offerEl) {
      offerEl.scrollIntoView({ behavior: "smooth", block: "center" });
      highlightRef.current?.classList.add("ring-2", "ring-[#b5451b]", "ring-offset-2");
      window.setTimeout(() => {
        highlightRef.current?.classList.remove("ring-2", "ring-[#b5451b]", "ring-offset-2");
      }, 2400);
    }
  }

  return (
    <section
      aria-label={resultCopy.questionReviewHeading}
      className="rounded-3xl border border-[#18140f]/10 bg-[#fffaf0] p-6 sm:p-8"
    >
      <h3 className="text-2xl font-semibold tracking-tight">{resultCopy.questionReviewHeading}</h3>
      {!fullAccess ? (
        <p className="mt-3 text-sm font-medium leading-6 text-[#18140f]">
          {gateCopy.paidIncludesFullExplanations}
        </p>
      ) : null}
      <div className="mt-6 space-y-4">
        {visibleReview.map((item) => {
          const index = questionReview.findIndex((row) => row.questionId === item.questionId);
          return (
            <QuestionReviewCard
              key={item.questionId}
              explanationUnlocked={isQuestionReviewExplanationUnlocked(item, unlockedIds, fullAccess)}
              index={index}
              item={item}
              mockSlug={mockSlug}
              resultCopy={resultCopy}
              runnerLocale={locale}
            />
          );
        })}
      </div>
      {!fullAccess && lockedCount > 0 ? (
        <div
          ref={highlightRef}
          className="mt-6 rounded-2xl border-2 border-[#18140f] bg-[#18140f] p-5 text-[#fffaf0] transition-shadow sm:p-6"
        >
          <p
            className={`font-mono text-xs tracking-[0.2em] text-[#f5d0c0] ${locale === "en" ? "uppercase" : ""}`}
          >
            {gateCopy.lockedCount(lockedCount)}
          </p>
          <p className="mt-3 text-base font-semibold leading-7">{gateCopy.paidIncludesFullExplanations}</p>
          <p className="mt-2 text-sm leading-6 text-[#f5e6dc]">{gateCopy.unlockLead}</p>
          <button
            className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#b5451b] px-5 text-center text-base font-semibold text-white shadow-sm transition hover:bg-[#d45626] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
            onClick={() => void onUnlockClick()}
            type="button"
          >
            {gateCopy.unlockCta}
          </button>
        </div>
      ) : null}
    </section>
  );
}