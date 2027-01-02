"use client";

import { trackMockEvent } from "@/components/mock-exams/mock-analytics";
import { examPassCheckoutButtonLabelForMock } from "@/lib/mock-exams/checkout-cta-labels";
import { btnSecondary, cx } from "@/lib/ui-button-classes";

type FullBankBuyCtaProps = {
  mockSlug: string;
  deckSlug: string;
  className?: string;
  sectionId?: string;
  compact?: boolean;
  checkoutLabel?: string;
};

/** Demand-test only: visible Exam Pass–style button that records `full_bank_buy_click` — no email, no checkout. */
export function FullBankBuyCta({
  mockSlug,
  deckSlug,
  className = btnSecondary,
  sectionId = "full-bank-buy",
  compact = false,
  checkoutLabel,
}: FullBankBuyCtaProps) {
  const label = checkoutLabel ?? examPassCheckoutButtonLabelForMock(mockSlug);

  function handleClick() {
    trackMockEvent({
      name: "full_bank_buy_click",
      deckSlug,
      mockSlug,
      source: `mock:${mockSlug}:full_bank_buy`,
    });
  }

  return (
    <div
      className={cx("flex flex-col gap-2", compact ? "sm:max-w-md" : "")}
      id={sectionId}
    >
      <button className={className} onClick={handleClick} type="button">
        {label}
      </button>
    </div>
  );
}