"use client";

import Link from "next/link";
import {
  ExamPassCheckoutCta,
  type ExamPassAccessUi,
} from "@/components/checkout/exam-pass-access-cta";
import { InternalStripeCheckoutCta } from "@/components/checkout/internal-stripe-checkout-cta";
import { freeDiagnosticLinkText } from "@/lib/mock-exams/free-diagnostic";
import { useExamPassAccessUi } from "@/lib/dubai-rera/use-exam-pass-access-ui";
import { btnPrimary } from "@/lib/ui-button-classes";

type DeckFinalCtaProps = {
  shortName: string;
  checkoutPath: string;
  checkoutCtaLabel: string;
  examAccess?: ExamPassAccessUi | null;
  examSlugForAccess?: string;
  freeMockHref?: string;
  freeQuestionCount?: number;
};

/** Closing buy block repeating the hero button once, after the reader has seen the evidence. */
export function DubaiDeckFinalCta({
  shortName,
  checkoutPath,
  checkoutCtaLabel,
  examAccess,
  examSlugForAccess,
  freeMockHref,
  freeQuestionCount,
}: DeckFinalCtaProps) {
  const clientAccess = useExamPassAccessUi(examSlugForAccess, examAccess);
  const hidePurchase = Boolean(clientAccess.examPassActive);
  const isExamPass = checkoutPath.includes("kind=exam_pass");

  if (hidePurchase && isExamPass) {
    return null;
  }

  return (
    <section
      className="mt-12 rounded-3xl border border-[#1f3a5f]/20 bg-[#fffaf0] p-6 sm:p-8"
      id="final-cta"
    >
      <h2 className="text-xl font-semibold tracking-tight">
        {isExamPass ? `Ready to start with ${shortName}?` : `Ready to get ${shortName}?`}
      </h2>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        {isExamPass ? (
          <ExamPassCheckoutCta
            access={clientAccess}
            checkoutLabel={checkoutCtaLabel}
            checkoutPath={checkoutPath}
            className={btnPrimary}
          />
        ) : (
          <InternalStripeCheckoutCta checkoutPath={checkoutPath} className={btnPrimary}>
            {checkoutCtaLabel}
          </InternalStripeCheckoutCta>
        )}
        {freeMockHref && freeQuestionCount && !hidePurchase ? (
          <Link
            className="text-sm font-medium text-[#1f3a5f] underline underline-offset-4"
            href={freeMockHref}
          >
            {freeDiagnosticLinkText(freeQuestionCount)}
          </Link>
        ) : null}
      </div>
    </section>
  );
}
