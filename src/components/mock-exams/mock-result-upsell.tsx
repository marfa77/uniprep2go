"use client";

import Link from "next/link";
import { ExamPassWhatsInside } from "@/components/exam-pass/exam-pass-whats-inside";
import { InternalStripeCheckoutCta } from "@/components/checkout/internal-stripe-checkout-cta";
import { examPassCheckoutButtonLabelForMock } from "@/lib/mock-exams/checkout-cta-labels";
import { isInternalStripeCheckoutHref } from "@/lib/stripe/checkout-href-client";
import type { ResultUpsell } from "@/lib/mock-exams/result-upsell";
import { getMockResultCopy } from "@/lib/mock-exams/mock-result-copy";
import type { MockRunnerUiLocale } from "@/lib/mock-exams/runner-ui-locale";
import type { ActivePostmockOffer } from "@/lib/postmock-offer/client";
import { isActivePostmockOffer } from "@/lib/postmock-offer/results-exam-pass-cta";
import type { LinkedDeckCheckout } from "./mock-report-handoff";
import { PostmockResultsExamPassCheckoutButton } from "./postmock-results-exam-pass-cta";
import { trackClarityMockCheckoutClickFromSource } from "@/lib/clarity-mock";
import { trackMockEvent } from "./mock-analytics";

const toneStyles: Record<ResultUpsell["tone"], string> = {
  pass: "border-[#1f3a5f]/25 bg-[#1f3a5f]/5 text-[#18140f]",
  risk: "border-[#8a6a1f]/30 bg-[#fff4d6] text-[#18140f]",
  fail: "border-[#7a2e2e]/20 bg-[#fff0f0] text-[#18140f]",
};

const toneEyebrow: Record<ResultUpsell["tone"], string> = {
  pass: "text-[#1f3a5f]",
  risk: "text-[#6b5418]",
  fail: "text-[#7a2e2e]",
};

export type PassPackCheckout = {
  deckSlug: string;
  checkoutUrl: string;
  ctaLabel: string;
};

type MockResultUpsellProps = {
  upsell: ResultUpsell;
  mockSlug: string;
  deckSlug: string;
  deckPageUrl: string;
  linkedCheckout: LinkedDeckCheckout | null;
  packCheckout?: PassPackCheckout | null;
  isFreeDiagnostic: boolean;
  startBusy: boolean;
  onMockCta: () => void;
  mockPassCheckoutUrl?: string | null;
  /** Active 24h post-mock offer — results-screen Exam Pass CTAs use the same discounted checkout. */
  activePostmockOffer?: ActivePostmockOffer | null;
  attemptSeed?: string;
  bankCarousel?: { href: string; unlocked: boolean; topicLine?: string } | null;
  fullQuestionCount?: number;
  deckCardCount?: number;
  includesAnkiDeck?: boolean;
  uiLocale?: MockRunnerUiLocale;
  hideExamPassWhatsInside?: boolean;
};

const primaryBtn =
  "inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#b5451b] px-5 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-[#8f3514] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b5451b] disabled:opacity-50 sm:text-base";
const ghostLink =
  "inline-flex min-h-10 items-center justify-center text-sm font-medium text-[#4f493e] underline decoration-[#18140f]/20 underline-offset-4 transition hover:text-[#18140f] hover:decoration-[#18140f]/50";

/** Result screen: score, gaps, one Exam Pass CTA + what's inside (no separate deck SKU line). */
export function MockResultUpsell({
  upsell,
  mockSlug,
  deckSlug,
  deckPageUrl,
  linkedCheckout,
  packCheckout = null,
  isFreeDiagnostic,
  startBusy,
  onMockCta,
  mockPassCheckoutUrl = null,
  activePostmockOffer = null,
  attemptSeed,
  bankCarousel = null,
  fullQuestionCount,
  deckCardCount,
  includesAnkiDeck = true,
  uiLocale = "en",
  hideExamPassWhatsInside = false,
}: MockResultUpsellProps) {
  const resultCopy = getMockResultCopy(uiLocale);
  const postmockOfferLive = isActivePostmockOffer(activePostmockOffer);

  function renderMockCta(className: string) {
    if (postmockOfferLive && activePostmockOffer) {
      return (
        <PostmockResultsExamPassCheckoutButton
          attemptSeed={attemptSeed}
          checkoutSource={`postmock_offer:${mockSlug}:results:upsell:checkout`}
          className={className}
          deckSlug={deckSlug}
          mockSlug={mockSlug}
          offer={activePostmockOffer}
        />
      );
    }
    if (mockPassCheckoutUrl) {
      const onActivate = () => {
        const source = `mock_result:${mockSlug}:upsell:exam_pass`;
        trackMockEvent({
          name: "mock_pass_checkout_click",
          deckSlug,
          mockSlug,
          source,
          destinationUrl: mockPassCheckoutUrl,
        });
        trackClarityMockCheckoutClickFromSource(source);
      };
      if (isInternalStripeCheckoutHref(mockPassCheckoutUrl)) {
        return (
          <InternalStripeCheckoutCta
            checkoutPath={mockPassCheckoutUrl}
            className={className}
            onActivate={onActivate}
          >
            {examPassCheckoutButtonLabelForMock(mockSlug)}
          </InternalStripeCheckoutCta>
        );
      }
      return (
        <a className={className} href={mockPassCheckoutUrl} onClick={onActivate} rel="noopener" target="_blank">
          {examPassCheckoutButtonLabelForMock(mockSlug)}
        </a>
      );
    }
    return (
      <button className={className} disabled={startBusy} onClick={onMockCta} type="button">
        {startBusy ? resultCopy.startingMock : upsell.mockCtaLabel}
      </button>
    );
  }

  return (
    <section
      aria-label={resultCopy.resultSectionAria}
      className={`rounded-2xl border p-5 sm:rounded-3xl sm:p-8 ${toneStyles[upsell.tone]}`}
    >
      <p className={`font-mono text-xs uppercase tracking-[0.24em] ${toneEyebrow[upsell.tone]}`}>
        {isFreeDiagnostic ? resultCopy.resultEyebrowFree : resultCopy.resultEyebrowFull}
      </p>
      <h2
        className="mt-3 text-2xl font-semibold tracking-tight text-balance sm:text-3xl"
        id="mock-results-heading"
        tabIndex={-1}
      >
        {upsell.headline}
      </h2>
      {upsell.sampleNote ? (
        <p className="mt-2 max-w-3xl text-sm leading-6 text-[#5f5749]">{upsell.sampleNote}</p>
      ) : null}
      <p className="mt-4 max-w-3xl text-base leading-7">{upsell.reality}</p>
      <p className="mt-3 max-w-3xl text-base font-semibold leading-7">{upsell.misses}</p>
      <p className="mt-3 max-w-3xl text-base leading-7">
        {hideExamPassWhatsInside || !bankCarousel
          ? upsell.close
          : resultCopy.bankCarouselLead}
      </p>

      <div className="mt-6 space-y-4">
        {renderMockCta(primaryBtn)}
        {hideExamPassWhatsInside ? null : (
          <ExamPassWhatsInside
            cardCount={deckCardCount}
            deckSlug={deckSlug}
            includesAnkiDeck={includesAnkiDeck}
            locale={uiLocale !== "en" ? uiLocale : undefined}
            mockSlug={mockSlug}
            questionCount={fullQuestionCount}
          />
        )}
        {bankCarousel ? (
          <Link className={ghostLink} href={bankCarousel.href}>
            {bankCarousel.unlocked ? resultCopy.continueBank : resultCopy.previewBank}
          </Link>
        ) : null}
        {packCheckout && upsell.packCtaLabel ? (
          <Link className={ghostLink} href={packCheckout.checkoutUrl}>
            {upsell.packCtaLabel}
          </Link>
        ) : linkedCheckout ? (
          <Link
            className={ghostLink}
            href={deckPageUrl}
            onClick={() =>
              trackMockEvent({
                name: "mock_deck_cta_click",
                deckSlug,
                mockSlug,
                source: `mock_result:${mockSlug}:upsell:deck_details`,
                destinationUrl: deckPageUrl,
              })
            }
          >
            {resultCopy.seeDeckDetails}
          </Link>
        ) : null}
      </div>
    </section>
  );
}