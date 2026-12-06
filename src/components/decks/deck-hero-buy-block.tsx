"use client";

import Link from "next/link";
import {
  ExamPassCheckoutCta,
  examPassAccessLabel,
  type ExamPassAccessUi,
} from "@/components/checkout/exam-pass-access-cta";
import { TrackedCheckoutLink } from "@/components/funnel-tracker";
import { isApkgPendingDeck } from "@/lib/anki-deck-launch";
import { isCatalogKeyCheckoutUrl } from "@/lib/catalog-key";
import { publicDeckPurchaseCount } from "@/lib/deck-purchase-count";
import {
  FLANDERS_MO_CHECKOUT_CURRENCY_NOTE,
  FLANDERS_MO_DECK_DELIVERY_LINE,
  FLANDERS_MO_UNOFFICIAL_NOTE,
  isFlandersMoDeckSlug,
} from "@/lib/flanders-mo-purchase-path";
import type { AvailableDeck } from "@/lib/decks";
import { publicDeckCheckoutPath } from "@/lib/public-buy-surfaces";
import type { MockExamConfig } from "@/lib/mock-exams/types";
import { formatCompactDeckPurchases } from "@/lib/social-proof";
import { btnPrimary, btnSecondary } from "@/lib/ui-button-classes";
import { ExamPassWhatsInside } from "@/components/exam-pass/exam-pass-whats-inside";
import { EXAM_PASS_REFUND_SHORT } from "@/lib/storefront-catalog";
import { freeMockStartLabel } from "@/lib/mock-exams/free-diagnostic";

type DeckHeroBuyBlockProps = {
  deck: AvailableDeck;
  checkoutCtaLabel: string;
  checkoutPath: string;
  examAccess?: ExamPassAccessUi | null;
  practiceMock?: MockExamConfig;
  secondaryLink?: { href: string; label: string };
};

function formatDeliveryLine(deck: AvailableDeck): string {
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

/** First-screen buy block: priced checkout first, free mock as the fallback path. */
export function DeckHeroBuyBlock({
  deck,
  checkoutCtaLabel,
  checkoutPath,
  examAccess,
  practiceMock,
  secondaryLink,
}: DeckHeroBuyBlockProps) {
  const active = examAccess ? examPassAccessLabel(examAccess) : null;
  const liveMock = practiceMock?.status === "live" ? practiceMock : undefined;
  const purchases = publicDeckPurchaseCount(deck.slug);
  const cardCount = Number(deck.facts.cards.match(/^\d+/)?.[0]) || undefined;

  return (
    <section aria-label={`Buy ${deck.shortName}`} className="mt-6" id="deck-hero-cta">
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <div id={isFlandersMoDeckSlug(deck.slug) ? "buy" : undefined}>
          {active ? (
            <span className={`${btnPrimary} pointer-events-none opacity-90`} role="status">
              {active}
            </span>
          ) : (
            <ExamPassCheckoutCta
              access={examAccess ?? {}}
              checkoutPath={checkoutPath}
              className={btnPrimary}
            />
          )}
        </div>
        {secondaryLink ? (
          <Link className={btnSecondary} href={secondaryLink.href}>
            {secondaryLink.label}
          </Link>
        ) : null}
        {purchases != null ? (
          <p className="text-sm font-medium tabular-nums text-[#5f5749]" id="deck-purchase-count">
            {formatCompactDeckPurchases(purchases)}
          </p>
        ) : null}
      </div>
      <p className="mt-3 text-sm leading-6 text-[#5f5749]">{formatDeliveryLine(deck)}</p>
      {!active ? (
        <p className="mt-1 text-xs leading-5 text-[#5f5749]">{EXAM_PASS_REFUND_SHORT}</p>
      ) : null}
      {isFlandersMoDeckSlug(deck.slug) && liveMock ? (
        <ExamPassWhatsInside
          cardCount={cardCount}
          className="mt-4"
          deckSlug={deck.slug}
          includesAnkiDeck
          questionCount={liveMock.questionCount}
        />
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
      {liveMock ? (
        <p className="mt-2 text-sm leading-6 text-[#5f5749]">
          Not ready to buy?{" "}
          <Link
            className="font-medium text-[#1f3a5f] underline underline-offset-4"
            href={`/mock-exams/${liveMock.slug}`}
          >
            Take the {freeMockStartLabel(liveMock.questionCount)} →
          </Link>
        </p>
      ) : null}
    </section>
  );
}
