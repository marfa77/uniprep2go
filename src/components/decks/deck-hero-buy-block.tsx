"use client";

import Link from "next/link";
import {
  ExamPassCheckoutCta,
  examPassAccessLabel,
  type ExamPassAccessUi,
} from "@/components/checkout/exam-pass-access-cta";
import { InternalStripeCheckoutCta } from "@/components/checkout/internal-stripe-checkout-cta";
import { ExamPassWhatsInside } from "@/components/exam-pass/exam-pass-whats-inside";
import { isApkgPendingDeck } from "@/lib/anki-deck-launch";
import { isCatalogKeyCheckoutUrl } from "@/lib/catalog-key";
import { publicDeckPurchaseCount } from "@/lib/deck-purchase-count";
import {
  FLANDERS_MO_CHECKOUT_CURRENCY_NOTE,
  FLANDERS_MO_DECK_DELIVERY_LINE,
  FLANDERS_MO_UNOFFICIAL_NOTE,
  isFlandersMoDeckSlug,
} from "@/lib/flanders-mo-purchase-path";
import {
  FR_EXAMEN_CIVIQUE_CHECKOUT_BUTTON,
  FR_EXAMEN_CIVIQUE_DECK_DELIVERY_LINE,
  FR_EXAMEN_CIVIQUE_UNOFFICIAL_NOTE,
  isFrExamenCiviqueDeckSlug,
} from "@/lib/fr-examen-civique-purchase-path";
import type { AvailableDeck } from "@/lib/decks";
import { publicDeckCheckoutPath } from "@/lib/public-buy-surfaces";
import { EXAM_PASS_PRICE_USD } from "@/lib/mock-exams/exam-pass-buyer";
import { freeDiagnosticLinkText, resolveFreeQuestionCount } from "@/lib/mock-exams/free-diagnostic";
import type { MockExamConfig } from "@/lib/mock-exams/types";
import { formatCompactDeckPurchases } from "@/lib/social-proof";
import { EXAM_PASS_REFUND_SHORT } from "@/lib/storefront-catalog";
import { btnPrimary } from "@/lib/ui-button-classes";

type DeckHeroBuyBlockProps = {
  deck: AvailableDeck;
  checkoutCtaLabel: string;
  checkoutPath: string;
  examAccess?: ExamPassAccessUi | null;
  practiceMock?: MockExamConfig;
  /** Text link shown when there is no free diagnostic to point at. */
  secondaryLink?: { href: string; label: string };
  /** True when the exam SKU ships an Anki deck (deck bullets are omitted otherwise). */
  hasDeck?: boolean;
  /** Price shown for decks sold as a single file (Exam Pass price is fixed). */
  priceLabel?: string;
};

function formatDeliveryLine(deck: AvailableDeck): string {
  if (isFrExamenCiviqueDeckSlug(deck.slug)) {
    return FR_EXAMEN_CIVIQUE_DECK_DELIVERY_LINE;
  }
  if (isFlandersMoDeckSlug(deck.slug)) {
    return `${FLANDERS_MO_DECK_DELIVERY_LINE} · ${FLANDERS_MO_CHECKOUT_CURRENCY_NOTE}`;
  }
  const fileLabel =
    deck.format === "PDF"
      ? "printable PDF"
      : deck.format === ".apkg"
        ? ".apkg for Anki (desktop, AnkiMobile, AnkiDroid)"
        : `${deck.format} file`;
  const stripeDeckPath = publicDeckCheckoutPath(deck);
  const singleDeckStripe =
    stripeDeckPath.includes("kind=deck") || stripeDeckPath.includes(`deckSlug=${deck.slug}`);
  const delivery =
    isCatalogKeyCheckoutUrl(deck.checkoutUrl) && !singleDeckStripe
      ? "instant download on this site · unlocks every Anki deck and PDF in your catalog purchase"
      : isApkgPendingDeck(deck)
        ? ".apkg ships after bank validation"
        : "instant download on uniprep2go.study after checkout";
  return `One-time purchase · ${fileLabel} · ${delivery}`;
}

/** First-screen buy block: price, what is included, one checkout button, one free-diagnostic link. */
export function DeckHeroBuyBlock({
  deck,
  checkoutCtaLabel,
  checkoutPath,
  examAccess,
  practiceMock,
  secondaryLink,
  hasDeck = true,
  priceLabel,
}: DeckHeroBuyBlockProps) {
  const active = examAccess ? examPassAccessLabel(examAccess) : null;
  const liveMock = practiceMock?.status === "live" ? practiceMock : undefined;
  const purchases = publicDeckPurchaseCount(deck.slug);
  const cardCount = Number(deck.facts.cards.match(/^\d+/)?.[0]) || undefined;
  const isExamPass = checkoutPath.includes("kind=exam_pass");
  const frenchDeck = isFrExamenCiviqueDeckSlug(deck.slug);
  const shownPrice = isExamPass
    ? frenchDeck
      ? FR_EXAMEN_CIVIQUE_CHECKOUT_BUTTON
      : `Exam Pass — $${EXAM_PASS_PRICE_USD} · lifetime`
    : priceLabel;
  const deliveryLine =
    isExamPass && !isFlandersMoDeckSlug(deck.slug) && !frenchDeck
      ? `One-time payment · lifetime access${hasDeck ? " · .apkg downloads on uniprep2go.study right after checkout" : ""}`
      : formatDeliveryLine(deck);

  return (
    <section aria-label={`Buy ${deck.shortName}`} className="mt-6" id="deck-hero-cta">
      {shownPrice ? (
        <p className="text-2xl font-semibold tracking-tight text-[#18140f]" data-hero-price="">
          {shownPrice}
        </p>
      ) : null}
      {isExamPass ? (
        <ExamPassWhatsInside
          cardCount={hasDeck ? cardCount : undefined}
          className="mt-3"
          deckSlug={deck.slug}
          includesAnkiDeck={hasDeck}
          locale={frenchDeck ? "fr" : undefined}
          questionCount={liveMock?.questionCount}
        />
      ) : null}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <div id={isFlandersMoDeckSlug(deck.slug) ? "buy" : undefined}>
          {active ? (
            <span className={`${btnPrimary} pointer-events-none opacity-90`} role="status">
              {active}
            </span>
          ) : isExamPass ? (
            <ExamPassCheckoutCta
              access={examAccess ?? {}}
              checkoutLabel={frenchDeck ? FR_EXAMEN_CIVIQUE_CHECKOUT_BUTTON : undefined}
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
      {liveMock && !active ? (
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
