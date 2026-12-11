"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { InternalStripeCheckoutCta } from "@/components/checkout/internal-stripe-checkout-cta";
import { isInternalStripeCheckoutHref } from "@/lib/stripe/checkout-href-client";
import {
  extractCheckoutPriceSuffix,
  getMockRepairCheckoutCtaLabel,
} from "@/lib/mock-exams/mock-repair-cta-label";
import type { LinkedDeckCheckout } from "./mock-report-handoff";
import { trackMockEvent } from "./mock-analytics";
import { safeSessionGet, safeSessionSet } from "@/lib/safe-storage";

type MockMidSessionCtaProps = {
  mockSlug: string;
  deckSlug: string;
  linkedCheckout: LinkedDeckCheckout | null;
  answeredCount: number;
  questionCount: number;
};

/**
 * Mid-exam deck upsell (disabled during live sessions — offer stays on results only).
 * Kept for experiments; not mounted from `MockRunner` as of 2026-12-10.
 */
export function MockMidSessionCta({
  mockSlug,
  deckSlug,
  linkedCheckout,
  answeredCount,
  questionCount,
}: MockMidSessionCtaProps) {
  const [dismissed, setDismissed] = useState(false);
  const threshold = Math.min(5, Math.max(3, Math.ceil(questionCount * 0.12)));
  const eligible = questionCount >= 20 && answeredCount >= threshold && !dismissed;
  const dismissKey = `mock-mid-cta:${mockSlug}`;

  useEffect(() => {
    if (!eligible || typeof window === "undefined") {
      return;
    }
    if (safeSessionGet(dismissKey) === "1") {
      setDismissed(true);
    }
  }, [dismissKey, eligible]);

  if (!eligible || dismissed) {
    return null;
  }

  function dismiss() {
    setDismissed(true);
    safeSessionSet(dismissKey, "1");
  }

  const priceSuffix = linkedCheckout
    ? extractCheckoutPriceSuffix(linkedCheckout.ctaLabel)
    : "";
  const checkoutLabel = priceSuffix
    ? `Fix weak topics${priceSuffix}`
    : "Fix weak topics after this mock";

  return (
    <aside
      aria-label="Study resources"
      className="mt-5 rounded-2xl border border-[#1f3a5f]/20 bg-[#1f3a5f]/[0.04] p-4 sm:mt-6"
    >
      <p className="text-sm font-semibold text-[#18140f]">
        Already seeing weak spots? Fix them after this session.
      </p>
      <p className="mt-1.5 text-xs leading-5 text-[#5f5749]">
        Keep going for the full topic readiness report — or open the prep deck now and come back.
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {linkedCheckout?.checkoutUrl ? (
          isInternalStripeCheckoutHref(linkedCheckout.checkoutUrl) ? (
            <InternalStripeCheckoutCta
              checkoutPath={linkedCheckout.checkoutUrl}
              className="inline-flex min-h-10 items-center justify-center rounded-full bg-[#18140f] px-4 text-xs font-semibold text-[#fffaf0] transition hover:bg-[#1f3a5f]"
              onActivate={() => {
                trackMockEvent({
                  name: "mock_deck_cta_click",
                  deckSlug,
                  mockSlug,
                  source: `mock:${mockSlug}:mid_session:checkout`,
                });
              }}
            >
              {checkoutLabel}
            </InternalStripeCheckoutCta>
          ) : (
            <a
              className="inline-flex min-h-10 items-center justify-center rounded-full bg-[#18140f] px-4 text-xs font-semibold text-[#fffaf0] transition hover:bg-[#1f3a5f]"
              href={linkedCheckout.checkoutUrl}
              onClick={() => {
                trackMockEvent({
                  name: "mock_deck_cta_click",
                  deckSlug,
                  mockSlug,
                  source: `mock:${mockSlug}:mid_session:checkout`,
                });
              }}
              rel="noopener noreferrer"
              target="_blank"
            >
              {checkoutLabel}
            </a>
          )
        ) : (
          <Link
            className="inline-flex min-h-10 items-center justify-center rounded-full bg-[#18140f] px-4 text-xs font-semibold text-[#fffaf0] transition hover:bg-[#1f3a5f]"
            href={`/decks/${deckSlug}`}
            onClick={() => {
              trackMockEvent({
                name: "mock_deck_cta_click",
                deckSlug,
                mockSlug,
                source: `mock:${mockSlug}:mid_session:deck`,
              });
            }}
          >
            View exam prep
          </Link>
        )}
        <button
          className="inline-flex min-h-10 items-center rounded-full border border-[#18140f]/15 px-4 text-xs font-semibold text-[#5f5749] transition hover:border-[#18140f]/40 hover:text-[#18140f]"
          onClick={dismiss}
          type="button"
        >
          Keep practicing
        </button>
      </div>
    </aside>
  );
}