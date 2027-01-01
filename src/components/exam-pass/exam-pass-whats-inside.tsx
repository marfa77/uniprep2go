import { examPassChargesInEuro } from "@/lib/exam-pass-checkout-pricing";
import { examPassHeroPriceHeadline } from "@/lib/eurozone-exam-pass-page-copy";
import { EXAM_PASS_PRICE_USD } from "@/lib/mock-exams/exam-pass-buyer";
import { EXAM_PASS_REFUND_SHORT } from "@/lib/storefront-catalog";
import { isDeckLoadedInStudyBot } from "@/lib/study/study-bot-manifest";
import { cx } from "@/lib/ui-button-classes";
import {
  flandersMoWhatsInsideCopy,
  isFlandersMoDeckSlug,
} from "@/lib/flanders-mo-purchase-path";
import { isFrExamenCiviqueDeckSlug } from "@/lib/fr-examen-civique-purchase-path";
import type { MockRunnerUiLocale } from "@/lib/mock-exams/runner-ui-locale-types";
import { getCivicExamPassWhatsInsideCopy } from "@/lib/exam-pass/exam-pass-whats-inside-civic";

export type ExamPassWhatsInsideProps = {
  deckSlug: string;
  /** When set, eurozone civic copy uses EUR TTC list prices on the headline. */
  mockSlug?: string;
  questionCount?: number;
  /** When false, omit the Anki line (no linked deck SKU). */
  includesAnkiDeck?: boolean;
  cardCount?: number;
  className?: string;
  /** Include the $25 lifetime headline above the list. */
  showPriceHeadline?: boolean;
  /** Localized civic mock results (non-English runner UI). */
  locale?: MockRunnerUiLocale;
};

/** Shared buyer list: full mocks, flips, Anki when included, Telegram when in bot. */
export function ExamPassWhatsInside({
  deckSlug,
  mockSlug,
  questionCount,
  includesAnkiDeck = true,
  cardCount,
  className,
  showPriceHeadline = false,
  locale,
}: ExamPassWhatsInsideProps) {
  const telegram = isDeckLoadedInStudyBot(deckSlug);
  const civicLocale =
    locale && locale !== "en" ? locale : isFrExamenCiviqueDeckSlug(deckSlug) ? "fr" : null;
  const civicCopy = civicLocale ? getCivicExamPassWhatsInsideCopy(civicLocale, mockSlug) : null;
  const flanders = isFlandersMoDeckSlug(deckSlug);
  const flandersInside =
    flanders ? flandersMoWhatsInsideCopy(locale ?? civicLocale) : null;
  const cards = cardCount ?? 300;
  return (
    <div className={cx("space-y-2", className)}>
      {showPriceHeadline ? (
        <p className="text-sm font-semibold text-[#18140f]">
          {civicCopy?.priceHeadline ??
            (mockSlug && examPassChargesInEuro({ examSlug: mockSlug, deckSlug })
              ? examPassHeroPriceHeadline({ examSlug: mockSlug, deckSlug })
              : `Exam Pass — $${EXAM_PASS_PRICE_USD} · lifetime`)}
        </p>
      ) : null}
      <p className="text-xs font-medium uppercase tracking-wide text-[#1f3a5f]">
        {civicCopy?.heading ?? "What's inside"}
      </p>
      <ul className="list-disc space-y-1.5 pl-5 text-sm leading-6 text-[#4f493e]">
        <li>
          {civicCopy
            ? civicCopy.mocks(questionCount ?? 40)
            : `Full timed mocks${questionCount ? ` (${questionCount} questions)` : ""} with unlimited retakes for this exam`}
        </li>
        {flanders && includesAnkiDeck && flandersInside ? (
          <li>{flandersInside.browserFlashcards(cards)}</li>
        ) : null}
        <li>
          {flandersInside
            ? flandersInside.mockFlips
            : civicCopy?.flips ?? "On-site question flips for this exam's bank"}
        </li>
        {includesAnkiDeck ? (
          <li>
            {flandersInside
              ? flandersInside.anki(cards)
              : civicCopy
                ? civicCopy.anki(cardCount ?? 200)
                : `Anki .apkg deck${cardCount ? ` (${cardCount.toLocaleString("en-US")} cards)` : ""}`}
          </li>
        ) : null}
        {telegram && !civicCopy && !flanders ? <li>Telegram study in @uniprep2go_bot</li> : null}
        {telegram && flandersInside ? <li>{flandersInside.telegram}</li> : null}
        <li>{civicCopy?.refund ?? EXAM_PASS_REFUND_SHORT}</li>
      </ul>
    </div>
  );
}