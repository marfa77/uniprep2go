"use client";

import { useState } from "react";
import { trackMockEvent } from "@/components/mock-exams/mock-analytics";
import { examPassCheckoutButtonLabelForMock } from "@/lib/mock-exams/checkout-cta-labels";
import { FULL_BANK_BUY_INLINE_NOTE } from "@/lib/mock-exams/full-bank-waitlist";
import { btnSecondary, cx } from "@/lib/ui-button-classes";

type FullBankBuyCtaProps = {
  mockSlug: string;
  deckSlug: string;
  className?: string;
  sectionId?: string;
  compact?: boolean;
  checkoutLabel?: string;
};

export function FullBankBuyCta({
  mockSlug,
  deckSlug,
  className = btnSecondary,
  sectionId = "full-bank-buy",
  compact = false,
  checkoutLabel,
}: FullBankBuyCtaProps) {
  const [showNote, setShowNote] = useState(false);
  const label = checkoutLabel ?? examPassCheckoutButtonLabelForMock(mockSlug);

  function handleClick() {
    trackMockEvent({
      name: "full_bank_buy_click",
      deckSlug,
      mockSlug,
      source: `mock:${mockSlug}:full_bank_buy`,
    });
    setShowNote(true);
  }

  const control = (
    <div className={cx("flex flex-col gap-2", compact ? "sm:max-w-md" : "")}>
      <button className={className} onClick={handleClick} type="button">
        {label}
      </button>
      {showNote ? (
        <p aria-live="polite" className="text-sm leading-6 text-[#4f493e]" role="status">
          {FULL_BANK_BUY_INLINE_NOTE}
        </p>
      ) : null}
    </div>
  );

  if (compact) {
    return <div id={sectionId}>{control}</div>;
  }

  return (
    <section
      className="rounded-3xl border border-[#1f3a5f]/20 bg-[#fffaf0] p-6 sm:p-8"
      id={sectionId}
    >
      <h3 className="text-2xl font-semibold tracking-tight">Full question bank</h3>
      <p className="mt-3 text-sm leading-7 text-[#4f493e]">
        Unlock the expanded timed mock when it ships. Your free practice set stays open meanwhile.
      </p>
      <div className="mt-6">{control}</div>
    </section>
  );
}
