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
import { useExamPassAccessUi } from "@/lib/dubai-rera/use-exam-pass-access-ui";
import { btnPrimarySm, btnSecondarySm, cx } from "@/lib/ui-button-classes";

type DeckStickyCheckoutBarProps = {
  deckSlug: string;
  shortName: string;
  priceLabel: string;
  /** buy and mock-first = checkout primary, free diagnostic secondary; planned = practice + waitlist */
  variant: "buy" | "mock-first" | "planned";
  checkoutUrl?: string;
  checkoutPath?: string;
  checkoutCtaLabel?: string;
  examAccess?: ExamPassAccessUi | null;
  practiceMockSlug?: string;
  practiceMockHref?: string;
  practiceMockLabel?: string;
  /** Dubai deck only: hide bar when footer is near viewport (avoids covering footer links). */
  dismissNearFooter?: boolean;
  /** Dubai deck: shorter primary label + wrap so 390px sticky does not clip. */
  compactCheckoutLabel?: boolean;
};

export function DubaiDeckStickyCheckoutBar({
  deckSlug,
  shortName,
  priceLabel,
  variant,
  checkoutUrl,
  checkoutPath,
  checkoutCtaLabel,
  examAccess,
  practiceMockSlug,
  practiceMockHref,
  practiceMockLabel = "Free practice test",
  dismissNearFooter = false,
  compactCheckoutLabel = false,
}: DeckStickyCheckoutBarProps) {
  const [heroVisible, setHeroVisible] = useState(true);
  const [footerNear, setFooterNear] = useState(false);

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

  useEffect(() => {
    if (!dismissNearFooter) return;
    const footer = document.querySelector("footer");
    if (!footer || typeof IntersectionObserver === "undefined") {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setFooterNear(Boolean(entry?.isIntersecting));
      },
      { root: null, threshold: 0, rootMargin: "0px 0px -72px 0px" },
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, [dismissNearFooter]);

  const clientAccess = useExamPassAccessUi(practiceMockSlug, examAccess);
  const active = examPassAccessLabel(clientAccess);
  const hidePurchase = Boolean(clientAccess.examPassActive);

  if (
    heroVisible ||
    (dismissNearFooter && footerNear) ||
    (dismissNearFooter && hidePurchase) ||
    hidePurchase
  ) {
    return null;
  }

  const practiceLink = practiceMockHref ? (
    <Link
      className={
        variant === "planned" ? btnPrimarySm : cx(btnSecondarySm, "hidden sm:inline-flex")
      }
      href={practiceMockHref}
    >
      {practiceMockLabel}
    </Link>
  ) : null;

  const stripeCheckoutPath =
    checkoutPath && isInternalStripeCheckoutHref(checkoutPath)
      ? normalizeInternalStripeCheckoutHref(checkoutPath)
      : null;

  const checkoutLink =
    hidePurchase ? null : stripeCheckoutPath && stripeCheckoutPath.includes("kind=exam_pass") ? (
      <ExamPassCheckoutCta
        access={clientAccess}
        checkoutPath={stripeCheckoutPath}
        className={cx(
          btnPrimarySm,
          compactCheckoutLabel &&
            "max-w-[9.5rem] whitespace-normal text-center leading-tight sm:max-w-none sm:whitespace-nowrap",
        )}
      />
    ) : stripeCheckoutPath && checkoutCtaLabel ? (
      <InternalStripeCheckoutCta
        checkoutPath={stripeCheckoutPath}
        className={cx(
          btnPrimarySm,
          compactCheckoutLabel &&
            "max-w-[9.5rem] whitespace-normal text-center leading-tight sm:max-w-none sm:whitespace-nowrap",
        )}
      >
        {checkoutCtaLabel}
      </InternalStripeCheckoutCta>
    ) : checkoutUrl && checkoutCtaLabel ? (
      <TrackedCheckoutLink
        className={cx(
          btnPrimarySm,
          compactCheckoutLabel &&
            "max-w-[9.5rem] whitespace-normal text-center leading-tight sm:max-w-none sm:whitespace-nowrap",
        )}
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
      data-deck-sticky-checkout={dismissNearFooter ? "" : undefined}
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