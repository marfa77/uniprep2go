"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ExamPassCheckoutCta,
  examPassAccessLabel,
  type ExamPassAccessUi,
} from "@/components/checkout/exam-pass-access-cta";
import { InternalStripeCheckoutCta } from "@/components/checkout/internal-stripe-checkout-cta";
import { TrackedCheckoutLink } from "@/components/funnel-tracked-checkout-link";
import {
  isInternalStripeCheckoutHref,
  normalizeInternalStripeCheckoutHref,
} from "@/lib/stripe/checkout-href-client";
import { btnPrimarySm, btnSecondarySm, cx } from "@/lib/ui-button-classes";

type DeckStickyCheckoutBarProps = {
  deckSlug: string;
  shortName: string;
  priceLabel: string;
  /** buy and mock-first = checkout primary, free diagnostic secondary; planned = practice + waitlist; planned-practice-only = Gulf planned decks (no email waitlist) */
  variant: "buy" | "mock-first" | "planned" | "planned-practice-only";
  checkoutUrl?: string;
  checkoutPath?: string;
  checkoutCtaLabel?: string;
  examAccess?: ExamPassAccessUi | null;
  practiceMockSlug?: string;
  practiceMockHref?: string;
  practiceMockLabel?: string;
};

export function DeckStickyCheckoutBar({
  deckSlug,
  shortName,
  priceLabel,
  variant,
  checkoutUrl,
  checkoutPath,
  checkoutCtaLabel,
  examAccess,
  practiceMockSlug: _practiceMockSlug,
  practiceMockHref,
  practiceMockLabel = "Free practice test",
}: DeckStickyCheckoutBarProps) {
  const [heroVisible, setHeroVisible] = useState(true);

  useEffect(() => {
    const sentinel = document.getElementById("deck-hero-cta");
    if (!sentinel || typeof IntersectionObserver === "undefined") {
      setHeroVisible(false);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHeroVisible(entry?.isIntersecting ?? true);
      },
      { root: null, threshold: 0, rootMargin: "-48px 0px 0px 0px" },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  if (heroVisible) {
    return null;
  }

  const plannedPracticeOnly = variant === "planned-practice-only";

  const practiceLink = practiceMockHref ? (
    <Link
      className={
        variant === "planned" || plannedPracticeOnly
          ? btnPrimarySm
          : cx(btnSecondarySm, "hidden sm:inline-flex")
      }
      href={practiceMockHref}
    >
      {practiceMockLabel}
    </Link>
  ) : null;

  const active = examAccess ? examPassAccessLabel(examAccess) : null;
  const stripeCheckoutPath =
    checkoutPath && isInternalStripeCheckoutHref(checkoutPath)
      ? normalizeInternalStripeCheckoutHref(checkoutPath)
      : null;

  const checkoutLink =
    active ? (
      <span className={`${btnPrimarySm} pointer-events-none opacity-90`} role="status">
        {active}
      </span>
    ) : stripeCheckoutPath && stripeCheckoutPath.includes("kind=exam_pass") ? (
      <ExamPassCheckoutCta access={examAccess ?? {}} checkoutPath={stripeCheckoutPath} className={btnPrimarySm} />
    ) : stripeCheckoutPath && checkoutCtaLabel ? (
      <InternalStripeCheckoutCta checkoutPath={stripeCheckoutPath} className={btnPrimarySm}>
        {checkoutCtaLabel}
      </InternalStripeCheckoutCta>
    ) : checkoutUrl && checkoutCtaLabel ? (
      <TrackedCheckoutLink
        className={btnPrimarySm}
        deckSlug={deckSlug}
        href={checkoutUrl}
        source="deck_page_sticky"
      >
        {checkoutCtaLabel}
      </TrackedCheckoutLink>
    ) : null;

  const waitlistLink =
    variant === "planned" ? (
      <Link className={practiceMockHref ? btnSecondarySm : btnPrimarySm} href="#waitlist">
        Notify me
      </Link>
    ) : null;

  return (
    <div
      aria-label="Checkout actions"
      className={cx(
        "fixed inset-x-0 z-40 border-t border-[#18140f]/15 bg-[#fffaf0]/95 backdrop-blur-sm motion-safe:transition-[bottom] motion-safe:duration-200",
        "bottom-0",
      )}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-10">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-[#18140f]">{shortName}</p>
          <p className="truncate text-xs text-[#5f5749]">{priceLabel}</p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {variant === "buy" || variant === "mock-first" ? (
            <>
              {practiceLink}
              {checkoutLink}
            </>
          ) : plannedPracticeOnly ? (
            practiceLink
          ) : (
            <>
              {practiceLink}
              {waitlistLink}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
