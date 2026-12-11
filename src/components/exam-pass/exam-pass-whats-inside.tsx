import { EXAM_PASS_PRICE_USD } from "@/lib/mock-exams/exam-pass-buyer";
import { EXAM_PASS_REFUND_SHORT } from "@/lib/storefront-catalog";
import { isDeckLoadedInStudyBot } from "@/lib/study/study-bot-manifest";
import { cx } from "@/lib/ui-button-classes";
import { FR_EXAMEN_CIVIQUE_WHATS_INSIDE } from "@/lib/fr-examen-civique-purchase-path";
import { isFrExamenCiviqueDeckSlug } from "@/lib/fr-examen-civique-purchase-path";

export type ExamPassWhatsInsideProps = {
  deckSlug: string;
  questionCount?: number;
  /** When false, omit the Anki line (no linked deck SKU). */
  includesAnkiDeck?: boolean;
  cardCount?: number;
  className?: string;
  /** Include the $25 lifetime headline above the list. */
  showPriceHeadline?: boolean;
  /** French civic landing (Google Ads FR). */
  locale?: "fr";
};

/** Shared buyer list: full mocks, flips, Anki when included, Telegram when in bot. */
export function ExamPassWhatsInside({
  deckSlug,
  questionCount,
  includesAnkiDeck = true,
  cardCount,
  className,
  showPriceHeadline = false,
  locale,
}: ExamPassWhatsInsideProps) {
  const telegram = isDeckLoadedInStudyBot(deckSlug);
  const french = locale === "fr" || isFrExamenCiviqueDeckSlug(deckSlug);
  return (
    <div className={cx("space-y-2", className)}>
      {showPriceHeadline ? (
        <p className="text-sm font-semibold text-[#18140f]">
          {french ? FR_EXAMEN_CIVIQUE_WHATS_INSIDE.priceHeadline : `Exam Pass — $${EXAM_PASS_PRICE_USD} · lifetime`}
        </p>
      ) : null}
      <p className="text-xs font-medium uppercase tracking-wide text-[#1f3a5f]">
        {french ? FR_EXAMEN_CIVIQUE_WHATS_INSIDE.heading : "What's inside"}
      </p>
      <ul className="list-disc space-y-1.5 pl-5 text-sm leading-6 text-[#4f493e]">
        <li>
          {french
            ? FR_EXAMEN_CIVIQUE_WHATS_INSIDE.mocks(questionCount ?? 40)
            : `Full timed mocks${questionCount ? ` (${questionCount} questions)` : ""} with unlimited retakes for this exam`}
        </li>
        <li>
          {french
            ? FR_EXAMEN_CIVIQUE_WHATS_INSIDE.flips
            : "On-site question flips for this exam's bank"}
        </li>
        {includesAnkiDeck ? (
          <li>
            {french
              ? FR_EXAMEN_CIVIQUE_WHATS_INSIDE.anki(cardCount ?? 200)
              : `Anki .apkg deck${cardCount ? ` (${cardCount.toLocaleString("en-US")} cards)` : ""}`}
          </li>
        ) : null}
        {telegram && !french ? <li>Telegram study in @uniprep2go_bot</li> : null}
        <li>{french ? FR_EXAMEN_CIVIQUE_WHATS_INSIDE.refund : EXAM_PASS_REFUND_SHORT}</li>
      </ul>
    </div>
  );
}