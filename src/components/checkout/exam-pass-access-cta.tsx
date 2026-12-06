"use client";

import Link from "next/link";
import { InternalStripeCheckoutCta } from "@/components/checkout/internal-stripe-checkout-cta";
import { examPassCheckoutButtonLabel } from "@/lib/mock-exams/checkout-cta-labels";
import { FR_EXAMEN_CIVIQUE_CHECKOUT_BUTTON } from "@/lib/fr-examen-civique-purchase-path";
import { btnPrimary, btnSecondary } from "@/lib/ui-button-classes";

export type ExamPassAccessUi = {
  examPassActive?: boolean;
};

export function examPassAccessLabel(access: ExamPassAccessUi): string | null {
  return access.examPassActive ? "Exam Pass · active" : null;
}

type ExamPassCheckoutCtaProps = {
  checkoutPath: string;
  access: ExamPassAccessUi;
  className?: string;
  activeHref?: string;
  onActivate?: () => void;
  checkoutLabel?: string;
};

/** Buy CTA or active state — hides Stripe checkout when Exam Pass is active for this SKU. */
export function ExamPassCheckoutCta({
  checkoutPath,
  access,
  className = btnPrimary,
  activeHref,
  onActivate,
  checkoutLabel,
}: ExamPassCheckoutCtaProps) {
  const active = examPassAccessLabel(access);
  if (active) {
    if (activeHref) {
      return (
        <Link className={btnSecondary} href={activeHref}>
          {active}
        </Link>
      );
    }
    return (
      <span className={`${btnSecondary} pointer-events-none opacity-90`} role="status">
        {active}
      </span>
    );
  }

  return (
    <InternalStripeCheckoutCta checkoutPath={checkoutPath} className={className} onActivate={onActivate}>
      {checkoutLabel ?? examPassCheckoutButtonLabel}
    </InternalStripeCheckoutCta>
  );
}