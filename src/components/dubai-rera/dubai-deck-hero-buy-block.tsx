"use client";

import Link from "next/link";
import {
  ExamPassCheckoutCta,
  examPassAccessLabel,
  type ExamPassAccessUi,
} from "@/components/checkout/exam-pass-access-cta";
import { ExamPassWhatsInside } from "@/components/exam-pass/exam-pass-whats-inside";
import { useExamPassAccessUi } from "@/lib/dubai-rera/use-exam-pass-access-ui";
import { freeDiagnosticLinkText, resolveFreeQuestionCount } from "@/lib/mock-exams/free-diagnostic";
import { btnPrimary } from "@/lib/ui-button-classes";

export type DubaiDeckHeroPracticeMock = {
  slug: string;
  status: string;
  questionCount: number;
  freeQuestionCount?: number;
};

type DubaiDeckHeroBuyBlockProps = {
  shortName: string;
  deckSlug: string;
  checkoutCtaLabel: string;
  checkoutPath: string;
  deliveryLine: string;
  examAccess?: ExamPassAccessUi | null;
  examSlugForAccess: string;
  practiceMock?: DubaiDeckHeroPracticeMock;
  examPassPriceHeadline?: string;
};

export function DubaiDeckHeroBuyBlock({
  shortName,
  deckSlug,
  checkoutCtaLabel,
  checkoutPath,
  deliveryLine,
  examAccess,
  examSlugForAccess,
  practiceMock,
  examPassPriceHeadline,
}: DubaiDeckHeroBuyBlockProps) {
  const clientAccess = useExamPassAccessUi(examSlugForAccess, examAccess);
  const active = examPassAccessLabel(clientAccess);
  const hidePurchase = Boolean(clientAccess.examPassActive);
  const liveMock = practiceMock?.status === "live" ? practiceMock : undefined;
  const shownPrice = hidePurchase ? null : (examPassPriceHeadline ?? checkoutCtaLabel);

  return (
    <section aria-label={`Buy ${shortName}`} className="mt-6" id="deck-hero-cta">
      {hidePurchase ? (
        <p className="text-base text-[#4f493e]">
          {active} — run full timed mocks from the practice test page.
        </p>
      ) : null}
      {shownPrice ? (
        <p className="text-2xl font-semibold tracking-tight text-[#18140f]" data-hero-price="">
          {shownPrice}
        </p>
      ) : null}
      {!hidePurchase ? (
        <ExamPassWhatsInside
          className="mt-3"
          deckSlug={deckSlug}
          includesAnkiDeck={false}
          mockSlug={liveMock?.slug}
          questionCount={liveMock?.questionCount}
        />
      ) : null}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        {hidePurchase && liveMock ? (
          <Link className={btnPrimary} href={`/mock-exams/${liveMock.slug}`}>
            Start full {liveMock.questionCount}-question mock
          </Link>
        ) : (
          <ExamPassCheckoutCta
            access={clientAccess}
            checkoutLabel={checkoutCtaLabel}
            checkoutPath={checkoutPath}
            className={btnPrimary}
          />
        )}
      </div>
      {!hidePurchase ? (
        <p className="mt-3 text-sm leading-6 text-[#5f5749]">{deliveryLine}</p>
      ) : null}
      {liveMock && !hidePurchase ? (
        <p className="mt-2 text-sm leading-6 text-[#5f5749]">
          <Link
            className="font-medium text-[#1f3a5f] underline underline-offset-4"
            href={`/mock-exams/${liveMock.slug}`}
          >
            {freeDiagnosticLinkText(resolveFreeQuestionCount(liveMock))}
          </Link>
        </p>
      ) : null}
    </section>
  );
}