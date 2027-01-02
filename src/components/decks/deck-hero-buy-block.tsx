"use client";

import Link from "next/link";
import {
  ExamPassCheckoutCta,
  examPassAccessLabel,
  type ExamPassAccessUi,
} from "@/components/checkout/exam-pass-access-cta";
import { InternalStripeCheckoutCta } from "@/components/checkout/internal-stripe-checkout-cta";
import { ExamPassWhatsInside } from "@/components/exam-pass/exam-pass-whats-inside";
import { publicDeckPurchaseCount } from "@/lib/deck-purchase-count";
import {
  FLANDERS_MO_MOCK_SLUG,
  FLANDERS_MO_UNOFFICIAL_NOTE,
  isFlandersMoDeckSlug,
} from "@/lib/flanders-mo-purchase-path";
import {
  FR_EXAMEN_CIVIQUE_CHECKOUT_BUTTON,
  FR_EXAMEN_CIVIQUE_UNOFFICIAL_NOTE,
  isFrExamenCiviqueDeckSlug,
} from "@/lib/fr-examen-civique-purchase-path";
import { examPassCheckoutLabelForLocale } from "@/lib/mock-exams/mock-result-copy";
import { freeDiagnosticLinkText, resolveFreeQuestionCount } from "@/lib/mock-exams/free-diagnostic";
import { formatCompactDeckPurchases } from "@/lib/social-proof";
import { EXAM_PASS_REFUND_SHORT } from "@/lib/storefront-catalog";
import { isDubaiReraBrokerDeckSlug } from "@/lib/dubai-rera-broker-premium";
import { useExamPassAccessUi } from "@/lib/use-exam-pass-access-ui";
import { btnPrimary } from "@/lib/ui-button-classes";

/** Minimal deck fields for the client buy block — full catalog stays on the server. */
export type DeckHeroBuyDeck = {
  slug: string;
  shortName: string;
  facts: { cards: string };
};

export type DeckHeroPracticeMock = {
  slug: string;
  status: string;
  questionCount: number;
  freeQuestionCount?: number;
};

type DeckHeroBuyBlockProps = {
  /** Same name as the Product markup, which must be readable on the page. */
  productName?: string;
  deck: DeckHeroBuyDeck;
  checkoutCtaLabel: string;
  checkoutPath: string;
  deliveryLine: string;
  examAccess?: ExamPassAccessUi | null;
  /** Mock slug for client-side Exam Pass refresh (Dubai + Exam Pass SKUs). */
  examSlugForAccess?: string;
  practiceMock?: DeckHeroPracticeMock;
  /** Text link shown when there is no free diagnostic to point at. */
  secondaryLink?: { href: string; label: string };
  /** True when the exam SKU ships an Anki deck (deck bullets are omitted otherwise). */
  hasDeck?: boolean;
  /** Price shown for decks sold as a single file (Exam Pass price is fixed). */
  priceLabel?: string;
  /** Server-resolved Exam Pass hero price (EUR on eurozone SKUs). */
  examPassPriceHeadline?: string;
};

/** First-screen buy block: price, what is included, one checkout button, one free-diagnostic link. */
export function DeckHeroBuyBlock({
  deck,
  checkoutCtaLabel,
  checkoutPath,
  deliveryLine,
  examAccess,
  examSlugForAccess,
  practiceMock,
  secondaryLink,
  hasDeck = true,
  priceLabel,
  examPassPriceHeadline,
  productName,
}: DeckHeroBuyBlockProps) {
  const clientAccess = useExamPassAccessUi(examSlugForAccess, examAccess);
  const active = examPassAccessLabel(clientAccess);
  const hidePurchase = Boolean(clientAccess.examPassActive);
  const liveMock = practiceMock?.status === "live" ? practiceMock : undefined;
  const purchases = publicDeckPurchaseCount(deck.slug);
  const cardCount = Number(deck.facts.cards.match(/^\d+/)?.[0]) || undefined;
  const isExamPass = checkoutPath.includes("kind=exam_pass");
  const frenchDeck = isFrExamenCiviqueDeckSlug(deck.slug);
  const flandersDeck = isFlandersMoDeckSlug(deck.slug);
  const dubaiDeck = isDubaiReraBrokerDeckSlug(deck.slug);
  const dubaiExamPassOwned = dubaiDeck && hidePurchase && isExamPass;
  const shownPrice =
    hidePurchase && isExamPass
      ? null
      : isExamPass
        ? frenchDeck
          ? FR_EXAMEN_CIVIQUE_CHECKOUT_BUTTON
          : flandersDeck
            ? examPassCheckoutLabelForLocale("nl", FLANDERS_MO_MOCK_SLUG)
            : (examPassPriceHeadline ?? checkoutCtaLabel)
        : priceLabel;

  return (
    <section aria-label={`Buy ${deck.shortName}`} className="mt-6" id="deck-hero-cta">
      {productName ? (
        <p className="mb-1 text-base font-medium text-[#18140f]">{productName}</p>
      ) : null}
      {dubaiExamPassOwned ? (
        <p className="text-base text-[#4f493e]">
          {active} — run full timed mocks from the practice test page.
        </p>
      ) : null}
      {shownPrice ? (
        <p className="text-2xl font-semibold tracking-tight text-[#18140f]" data-hero-price="">
          {shownPrice}
        </p>
      ) : null}
      {isExamPass && !hidePurchase ? (
        <ExamPassWhatsInside
          cardCount={hasDeck ? cardCount : undefined}
          className="mt-3"
          deckSlug={deck.slug}
          includesAnkiDeck={hasDeck}
          locale={frenchDeck ? "fr" : flandersDeck ? "nl" : undefined}
          mockSlug={
            frenchDeck
              ? "naturalisation-francaise-readiness-check"
              : flandersDeck
                ? FLANDERS_MO_MOCK_SLUG
                : liveMock?.slug
          }
          questionCount={liveMock?.questionCount}
        />
      ) : null}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <div id={isFlandersMoDeckSlug(deck.slug) ? "buy" : undefined}>
          {hidePurchase && isExamPass ? (
            dubaiDeck && liveMock ? (
              <Link className={btnPrimary} href={`/mock-exams/${liveMock.slug}`}>
                Start full {liveMock.questionCount}-question mock
              </Link>
            ) : null
          ) : isExamPass ? (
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
        </div>
        {purchases != null ? (
          <p className="text-sm font-medium tabular-nums text-[#5f5749]" id="deck-purchase-count">
            {formatCompactDeckPurchases(purchases)}
          </p>
        ) : null}
      </div>
      <p className="mt-3 text-sm leading-6 text-[#5f5749]">{deliveryLine}</p>
      {!active && !isExamPass ? (
        <p className="mt-1 text-xs leading-5 text-[#5f5749]">{EXAM_PASS_REFUND_SHORT}</p>
      ) : null}
      {frenchDeck ? (
        <p className="mt-2 text-sm leading-6 text-[#5f5749]">
          {FR_EXAMEN_CIVIQUE_UNOFFICIAL_NOTE}{" "}
          <a
            className="font-medium text-[#1f3a5f] underline-offset-4 hover:underline"
            href="mailto:support@uniprep2go.study"
          >
            support@uniprep2go.study
          </a>
        </p>
      ) : null}
      {isFlandersMoDeckSlug(deck.slug) ? (
        <p className="mt-2 text-sm leading-6 text-[#5f5749]">
          {FLANDERS_MO_UNOFFICIAL_NOTE}{" "}
          <a
            className="font-medium text-[#1f3a5f] underline-offset-4 hover:underline"
            href="mailto:support@uniprep2go.study"
          >
            support@uniprep2go.study
          </a>
        </p>
      ) : null}
      {liveMock && !active && !dubaiExamPassOwned ? (
        <p className="mt-2 text-sm leading-6 text-[#5f5749]">
          <Link
            className="font-medium text-[#1f3a5f] underline underline-offset-4"
            href={`/mock-exams/${liveMock.slug}`}
          >
            {freeDiagnosticLinkText(resolveFreeQuestionCount(liveMock))}
          </Link>
        </p>
      ) : !liveMock && secondaryLink ? (
        <p className="mt-2 text-sm leading-6 text-[#5f5749]">
          <Link
            className="font-medium text-[#1f3a5f] underline underline-offset-4"
            href={secondaryLink.href}
          >
            {secondaryLink.label}
          </Link>
        </p>
      ) : null}
    </section>
  );
}