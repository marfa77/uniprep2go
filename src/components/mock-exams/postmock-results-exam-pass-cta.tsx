"use client";

import { useState } from "react";
import type { ActivePostmockOffer } from "@/lib/postmock-offer/client";
import { postPostmockOfferCheckout } from "@/lib/postmock-offer/client";
import {
  postmockResultsExamPassButtonText,
  postmockResultsExamPassListPriceLabel,
} from "@/lib/postmock-offer/results-exam-pass-cta";
import { trackClarityMockFunnelEvent } from "@/lib/clarity-mock";
import { getMockResultCopy } from "@/lib/mock-exams/mock-result-copy";
import { mockRunnerUiLocale } from "@/lib/mock-exams/runner-ui-locale";
import { trackMockEvent } from "./mock-analytics";

type PostmockResultsExamPassCheckoutButtonProps = {
  offer: ActivePostmockOffer;
  mockSlug: string;
  deckSlug: string;
  attemptSeed?: string;
  checkoutSource: string;
  className: string;
};

/** Results-screen Exam Pass buy — same discounted postmock checkout as the exclusive offer box. */
export function PostmockResultsExamPassCheckoutButton({
  offer,
  mockSlug,
  deckSlug,
  attemptSeed,
  checkoutSource,
  className,
}: PostmockResultsExamPassCheckoutButtonProps) {
  const [busy, setBusy] = useState(false);
  const wasLabel = getMockResultCopy(mockRunnerUiLocale(mockSlug)).strikethroughWasLabel;

  return (
    <button
      className={className}
      disabled={busy}
      onClick={() => {
        if (busy) return;
        trackMockEvent({
          name: "postmock_offer_checkout_started",
          deckSlug,
          mockSlug,
          source: checkoutSource,
        });
        trackMockEvent({
          name: "postmock_offer_click",
          deckSlug,
          mockSlug,
          source: checkoutSource,
        });
        trackClarityMockFunnelEvent("offer_click");
        setBusy(true);
        void postPostmockOfferCheckout(offer.token, { attemptSeed })
          .then((result) => {
            if (result === "closed") setBusy(false);
          })
          .catch((cause) => {
            console.error("[postmock-offer] results exam pass checkout failed", cause);
            setBusy(false);
          });
      }}
      type="button"
    >
      <span>{postmockResultsExamPassButtonText(mockSlug)}</span>
      <span className="ml-2 font-normal opacity-90" aria-hidden>
        <span className="sr-only">{wasLabel}</span>
        <s className="decoration-white/70">{postmockResultsExamPassListPriceLabel()}</s>
      </span>
    </button>
  );
}