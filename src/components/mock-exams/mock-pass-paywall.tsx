"use client";

import { useEffect, useId, useRef } from "react";
import { MOCK_PASS_OFFER, MOCK_PASS_PRICE_USD } from "@/lib/mock-exams/mock-pass-buyer";
import {
  mockPassCheckoutButtonLabel,
  oneTimeLifetimeAccessNote,
} from "@/lib/mock-exams/checkout-cta-labels";
import type { MockExamCheckoutLinks } from "@/lib/payments-client-checkout";
import type { FreeAttemptRecord } from "@/lib/mock-exams/free-attempt";
import { FREE_DIAGNOSTIC_QUESTIONS } from "@/lib/mock-exams/free-diagnostic";
import { mockSessionModeLabel } from "@/lib/mock-exams/session-mode";
import { trackMockEvent } from "./mock-analytics";
import { InternalStripeCheckoutCta } from "@/components/checkout/internal-stripe-checkout-cta";
import { isInternalStripeCheckoutHref } from "@/lib/stripe/checkout-url";
import { MockPassKeyForm } from "./mock-pass-key-form";

export { MockPassKeyForm } from "./mock-pass-key-form";

type MockPassPaywallProps = {
  mockSlug: string;
  deckSlug: string;
  /** Where the paywall is shown — landing start or results retake. */
  placement: "landing" | "retake";
  freeAttempt: FreeAttemptRecord | null;
  /** True when this browser already redeemed a key whose attempts are spent. */
  passExhausted: boolean;
  onRedeemed: (remaining: number) => void;
  /** Optional close control when rendered as a modal. */
  onClose?: () => void;
  questionCount?: number;
  freeQuestionCount?: number;
  bankCarouselHref?: string | null;
  /** Repair-plan topic names, when this browser already has a result. */
  bankTopicLine?: string | null;
  deckOffer?: { href: string; label: string } | null;
} & MockExamCheckoutLinks;

function formatFreeAttempt(record: FreeAttemptRecord | null) {
  if (!record) return null;
  const date = record.at ? new Date(record.at) : null;
  const when =
    date && !Number.isNaN(date.getTime())
      ? date.toLocaleDateString(undefined, { month: "short", day: "numeric" })
      : null;
  return `${mockSessionModeLabel(record.mode)} mode${when ? ` · ${when}` : ""}`;
}

export function MockPassPaywall({
  mockSlug,
  deckSlug,
  placement,
  freeAttempt,
  passExhausted,
  onRedeemed,
  onClose,
  questionCount,
  freeQuestionCount = FREE_DIAGNOSTIC_QUESTIONS,
  bankCarouselHref = null,
  bankTopicLine = null,
  deckOffer = null,
  mockPassCheckoutUrl,
  useStripeCheckout,
}: MockPassPaywallProps) {
  const titleId = useId();
  useEffect(() => {
    trackMockEvent({
      name: "mock_paywall_view",
      deckSlug,
      mockSlug,
      source: `mock:${mockSlug}:paywall:${placement}:${passExhausted ? "exhausted" : "free_used"}`,
    });
  }, [deckSlug, mockSlug, passExhausted, placement]);

  const freeAttemptLabel = formatFreeAttempt(freeAttempt);

  return (
    <section
      aria-labelledby={titleId}
      className="space-y-5 rounded-2xl border border-[#1f3a5f]/20 bg-[#f7f3ea] p-4 sm:p-6"
      id="mock-pass"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#1f3a5f]">Next step</p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#18140f]" id={titleId}>
            {passExhausted
              ? `All attempts on your Mock Pass are used`
              : `Your free ${freeQuestionCount} questions are used`}
          </h3>
          <p className="mt-2 text-sm leading-6 text-[#4f493e]">
            {passExhausted
              ? `Paste the same key again to switch it to unlimited access, or get ${MOCK_PASS_OFFER}.`
              : `Get the Mock Pass for the full ${
                  questionCount ?? 60
                }-question mock and unlimited retakes on this and every UniPrep2Go mock${
                  freeAttemptLabel ? ` (your free start: ${freeAttemptLabel})` : ""
                }.`}
          </p>
        </div>
        {onClose ? (
          <button
            aria-label="Close"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#18140f]/15 text-lg leading-none text-[#4f493e] transition hover:border-[#18140f] hover:text-[#18140f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f3a5f]"
            onClick={onClose}
            type="button"
          >
            ×
          </button>
        ) : null}
      </div>

      <div className="space-y-3">
        {isInternalStripeCheckoutHref(mockPassCheckoutUrl) ? (
          <InternalStripeCheckoutCta
            checkoutPath={mockPassCheckoutUrl}
            className="flex min-h-14 w-full items-center justify-center rounded-2xl bg-[#18140f] px-5 py-3 text-base font-semibold text-[#fffaf0] transition hover:bg-[#1f3a5f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f3a5f]"
            onActivate={() =>
              trackMockEvent({
                name: "mock_pass_checkout_click",
                deckSlug,
                mockSlug,
                source: `mock:${mockSlug}:pass:checkout:${placement}`,
                destinationUrl: mockPassCheckoutUrl,
              })
            }
          >
            {mockPassCheckoutButtonLabel}
          </InternalStripeCheckoutCta>
        ) : (
          <a
            className="flex min-h-14 w-full items-center justify-center rounded-2xl bg-[#18140f] px-5 py-3 text-base font-semibold text-[#fffaf0] transition hover:bg-[#1f3a5f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f3a5f]"
            href={mockPassCheckoutUrl}
            rel="noopener noreferrer"
            target="_blank"
            onClick={() =>
              trackMockEvent({
                name: "mock_pass_checkout_click",
                deckSlug,
                mockSlug,
                source: `mock:${mockSlug}:pass:checkout:${placement}`,
                destinationUrl: mockPassCheckoutUrl,
              })
            }
          >
            {mockPassCheckoutButtonLabel}
          </a>
        )}

        <p className="text-sm leading-6 text-[#4f493e]">
          Mock Pass: full-length timed mocks, unlimited retakes, and answer review after each attempt
          on any UniPrep2Go mock.
        </p>
        <p className="text-xs leading-5 text-[#5f5749]">{oneTimeLifetimeAccessNote}</p>
        <MockPassKeyForm
          deckSlug={deckSlug}
          mockSlug={mockSlug}
          onRedeemed={onRedeemed}
          placement={placement}
          summaryClassName="text-xs font-medium text-[#5f5749]"
          useStripeCheckout={useStripeCheckout}
        />

        {bankCarouselHref ? (
          <div className="space-y-2 border-t border-[#18140f]/10 pt-4">
            <a
              className="inline-flex min-h-11 items-center text-sm font-medium text-[#1f3a5f] underline decoration-[#1f3a5f]/30 underline-offset-4 hover:decoration-[#1f3a5f]"
              href={bankCarouselHref}
            >
              Study as flashcards (free preview)
            </a>
            {bankTopicLine ? (
              <p className="text-sm leading-6 text-[#4f493e]">{bankTopicLine}.</p>
            ) : null}
          </div>
        ) : null}

        {deckOffer ? (
          <InternalStripeCheckoutCta
            checkoutPath={deckOffer.href}
            className="block text-center text-sm font-medium text-[#4f493e] underline decoration-[#18140f]/20 underline-offset-4 hover:text-[#18140f]"
            variant="inline-link"
          >
            {deckOffer.label}
          </InternalStripeCheckoutCta>
        ) : null}
      </div>
    </section>
  );
}

/** Full-screen dialog: opens when Start is clicked and the free diagnostic (or pass) is spent. */
export function MockPassPaywallModal({
  onClose,
  ...props
}: MockPassPaywallProps & { onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const closeButton = panelRef.current?.querySelector<HTMLElement>('button[aria-label="Close"]');
    closeButton?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-[#18140f]/45 p-0 sm:items-center sm:p-6">
      <button
        aria-label="Dismiss Mock Pass"
        className="absolute inset-0 cursor-default"
        onClick={onClose}
        type="button"
      />
      <div
        aria-modal="true"
        className="relative z-10 max-h-[min(92vh,48rem)] w-full max-w-lg overflow-y-auto rounded-t-3xl shadow-2xl sm:rounded-3xl"
        ref={panelRef}
        role="dialog"
      >
        <MockPassPaywall {...props} onClose={onClose} />
      </div>
    </div>
  );
}