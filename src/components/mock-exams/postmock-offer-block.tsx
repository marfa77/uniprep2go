"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { trackClarityMockFunnelEvent } from "@/lib/clarity-mock";
import { trackMockEvent } from "./mock-analytics";
import type { ActivePostmockOffer } from "@/lib/postmock-offer/client";
import { postPostmockOfferCheckout, postPostmockOfferEmail } from "@/lib/postmock-offer/client";
import { POSTMOCK_OFFER_COPY } from "@/lib/postmock-offer/copy";
import {
  POSTMOCK_OFFER_DISCOUNTED_PRICE_USD,
  POSTMOCK_OFFER_LIST_PRICE_USD,
} from "@/lib/postmock-offer/constants";
import { observePostmockOfferVisibility } from "@/lib/postmock-offer/visibility-tracking";
import { mockRunnerUiLocale } from "@/lib/mock-exams/runner-ui-locale";
import { getQuestionReviewGateCopy } from "@/lib/mock-exams/question-review-gate";
import { POSTMOCK_OFFER_RESULTS_SECTION_ID } from "@/lib/postmock-offer/results-section-id";

const postmockOfferViewSeen = new Set<string>();

function formatCountdown(msLeft: number): string {
  if (msLeft <= 0) return "00:00:00";
  const totalSec = Math.floor(msLeft / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

const ghostLink =
  "inline-flex min-h-10 items-center justify-center text-sm font-medium text-[#4f493e] underline decoration-[#18140f]/20 underline-offset-4 transition hover:text-[#18140f] hover:decoration-[#18140f]/50";

type PostMockOfferBlockProps = {
  offer: ActivePostmockOffer;
  mockSlug: string;
  deckSlug: string;
  attemptSeed?: string;
  prefilledEmail?: string | null;
  placement: "results" | "reclaim";
};

export function PostMockOfferBlock({
  offer,
  mockSlug,
  deckSlug,
  attemptSeed,
  prefilledEmail,
  placement,
}: PostMockOfferBlockProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [now, setNow] = useState(() => Date.now());
  const [checkoutBusy, setCheckoutBusy] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [email, setEmail] = useState(prefilledEmail?.trim() ?? "");
  const [emailBusy, setEmailBusy] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [emailSent, setEmailSent] = useState(Boolean(offer.emailSent));
  const [emailOpen, setEmailOpen] = useState(Boolean(prefilledEmail?.trim()));

  const msLeft = useMemo(() => Date.parse(offer.expiresAt) - now, [offer.expiresAt, now]);
  const expired = msLeft <= 0;

  const listPrice =
    offer.listPriceUsd === POSTMOCK_OFFER_LIST_PRICE_USD
      ? POSTMOCK_OFFER_LIST_PRICE_USD
      : offer.listPriceUsd;
  const discountLabel = `$${POSTMOCK_OFFER_DISCOUNTED_PRICE_USD.toFixed(2)} lifetime`;
  const explanationsLine = getQuestionReviewGateCopy(mockRunnerUiLocale(mockSlug)).paidIncludesFullExplanations;

  const offerVisibilityKey = `${offer.token}:${placement}`;

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    return observePostmockOfferVisibility(
      node,
      offerVisibilityKey,
      {
        onMounted: () => {
          trackMockEvent({
            name: "postmock_offer_mounted",
            deckSlug,
            mockSlug,
            source: `postmock_offer:${mockSlug}:${placement}:mount`,
          });
        },
        onVisible: () => {
          trackMockEvent({
            name: "postmock_offer_view",
            deckSlug,
            mockSlug,
            source: `postmock_offer:${mockSlug}:${placement}`,
          });
          trackClarityMockFunnelEvent("offer_shown");
        },
      },
      postmockOfferViewSeen,
    );
  }, [deckSlug, mockSlug, offerVisibilityKey, placement]);

  async function onCheckout() {
    if (checkoutBusy || expired) return;
    trackMockEvent({
      name: "postmock_offer_checkout_started",
      deckSlug,
      mockSlug,
      source: `postmock_offer:${mockSlug}:${placement}:checkout`,
    });
    trackMockEvent({
      name: "postmock_offer_click",
      deckSlug,
      mockSlug,
      source: `postmock_offer:${mockSlug}:${placement}:checkout`,
    });
    trackClarityMockFunnelEvent("offer_click");
    setCheckoutBusy(true);
    setCheckoutError(null);
    try {
      const url = await postPostmockOfferCheckout(offer.token, {
        attemptSeed,
        reclaim: placement === "reclaim",
      });
      window.location.assign(url);
    } catch (cause) {
      console.error("[postmock-offer] checkout failed", cause);
      setCheckoutBusy(false);
      setCheckoutError("Checkout could not start — try again in a moment.");
    }
  }

  async function onSendEmail(event: React.FormEvent) {
    event.preventDefault();
    if (emailBusy || expired || emailSent) return;
    trackClarityMockFunnelEvent("offer_email_requested");
    setEmailBusy(true);
    setEmailError(null);
    try {
      await postPostmockOfferEmail(offer.token, email, {
        attemptSeed,
        reclaim: placement === "reclaim",
      });
      setEmailSent(true);
      trackMockEvent({
        name: "postmock_offer_email_sent",
        deckSlug,
        mockSlug,
        source: `postmock_offer:${mockSlug}:${placement}:email`,
      });
    } catch (cause) {
      console.error("[postmock-offer] email failed", cause);
      setEmailError(cause instanceof Error ? cause.message : "Could not send email.");
    } finally {
      setEmailBusy(false);
    }
  }

  if (expired) return null;

  return (
    <section
      ref={sectionRef}
      id={placement === "results" ? POSTMOCK_OFFER_RESULTS_SECTION_ID : undefined}
      aria-label="24-hour Exam Pass offer"
      className="rounded-2xl border-2 border-[#b5451b] bg-[#fff8f3] p-5 shadow-[0_8px_30px_rgba(181,69,27,0.12)] sm:rounded-3xl sm:p-7"
    >
      <p className="inline-flex w-fit items-center rounded-full border border-[#b5451b]/35 bg-[#b5451b]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#8f3514]">
        {POSTMOCK_OFFER_COPY.exclusiveBadge}
      </p>
      <h2 className="mt-3 text-2xl font-semibold tracking-tight text-balance text-[#18140f] sm:text-3xl">
        {offer.heading}
      </h2>
      <p className="mt-4 max-w-3xl text-base leading-7 text-[#18140f]">{offer.body}</p>
      <p className="mt-3 max-w-3xl text-sm font-semibold leading-6 text-[#18140f]">{explanationsLine}</p>

      <p className="mt-5 font-mono text-sm font-semibold tabular-nums tracking-wide text-[#b5451b] sm:text-base">
        {POSTMOCK_OFFER_COPY.countdownPrefix}{" "}
        <span className="text-lg text-[#18140f] sm:text-xl">{formatCountdown(msLeft)}</span>
      </p>
      <p className="mt-2 text-xs leading-5 text-[#5f5749] sm:text-sm">{POSTMOCK_OFFER_COPY.exclusivityNote}</p>

      <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <button
          className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full bg-[#18140f] px-5 text-center text-base font-semibold text-white shadow-sm transition hover:bg-[#2d2923] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18140f] disabled:opacity-50 sm:min-w-[12rem] sm:flex-none"
          disabled={checkoutBusy}
          onClick={() => void onCheckout()}
          type="button"
        >
          {discountLabel}
        </button>
        <p className="text-center text-base font-medium text-[#5f5749] sm:text-left">
          <span className="sr-only">Was </span>
          <span aria-hidden className="line-through decoration-[#7a2e2e]/60">
            ${listPrice}
          </span>
        </p>
      </div>
      {checkoutError ? (
        <p className="mt-2 text-sm text-[#7a2e2e]" role="alert">
          {checkoutError}
        </p>
      ) : null}

      <div className="mt-4">
        {emailSent ? (
          <p className="text-sm text-[#1f3a5f]">Check your inbox — one email per offer.</p>
        ) : emailOpen ? (
          <form className="space-y-2" onSubmit={(e) => void onSendEmail(e)}>
            <label className="sr-only" htmlFor={`postmock-email-${offer.token}`}>
              Email
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                autoComplete="email"
                className="min-h-11 flex-1 rounded-xl border border-[#d8d0c4] bg-white px-3 text-sm text-[#18140f] shadow-inner focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f3a5f]"
                disabled={emailBusy}
                id={`postmock-email-${offer.token}`}
                name="email"
                placeholder="you@example.com"
                required
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
              <button
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#18140f]/20 bg-white px-5 text-sm font-semibold text-[#18140f] transition hover:bg-[#f5f1ea] disabled:opacity-50"
                disabled={emailBusy}
                type="submit"
              >
                {emailBusy ? "Sending…" : "Send"}
              </button>
            </div>
            {emailError ? (
              <p className="text-sm text-[#7a2e2e]" role="alert">
                {emailError}
              </p>
            ) : null}
          </form>
        ) : (
          <button
            className={ghostLink}
            onClick={() => setEmailOpen(true)}
            type="button"
          >
            {POSTMOCK_OFFER_COPY.emailLinkLabel}
          </button>
        )}
      </div>
    </section>
  );
}