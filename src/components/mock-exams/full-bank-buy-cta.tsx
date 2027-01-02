"use client";

import { useState } from "react";
import { trackMockEvent } from "@/components/mock-exams/mock-analytics";
import { examPassCheckoutButtonLabelForMock } from "@/lib/mock-exams/checkout-cta-labels";
import {
  FULL_BANK_BUY_ACK_EVENT,
  FULL_BANK_BUY_ACK_MESSAGE,
  readFullBankBuyAcknowledged,
  setFullBankBuyAcknowledged,
} from "@/lib/mock-exams/gulf-demand-exam-pass";
import { btnSecondary, cx } from "@/lib/ui-button-classes";

type FullBankBuyCtaProps = {
  mockSlug: string;
  deckSlug: string;
  className?: string;
  sectionId?: string;
  compact?: boolean;
  checkoutLabel?: string;
  onDemandActivated?: () => void;
};

/** Demand-test only: visible Exam Pass–style button that records `full_bank_buy_click` — no email, no checkout. */
export function FullBankBuyCta({
  mockSlug,
  deckSlug,
  className = btnSecondary,
  sectionId = "full-bank-buy",
  compact = false,
  checkoutLabel,
  onDemandActivated,
}: FullBankBuyCtaProps) {
  const [acknowledged, setAcknowledged] = useState(() => readFullBankBuyAcknowledged(mockSlug));
  const label = checkoutLabel ?? examPassCheckoutButtonLabelForMock(mockSlug);

  function handleClick() {
    trackMockEvent({
      name: "full_bank_buy_click",
      deckSlug,
      mockSlug,
      source: `mock:${mockSlug}:full_bank_buy`,
    });
    setFullBankBuyAcknowledged(mockSlug);
    setAcknowledged(true);
    onDemandActivated?.();
    window.dispatchEvent(new CustomEvent(FULL_BANK_BUY_ACK_EVENT, { detail: { mockSlug } }));
  }

  if (acknowledged) {
    return (
      <p className="text-sm font-medium text-[#4f493e]" id={sectionId} role="status">
        {FULL_BANK_BUY_ACK_MESSAGE}
      </p>
    );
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