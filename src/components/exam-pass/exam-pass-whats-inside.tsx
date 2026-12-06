import { EXAM_PASS_PRICE_USD } from "@/lib/mock-exams/exam-pass-buyer";
import { EXAM_PASS_REFUND_SHORT } from "@/lib/storefront-catalog";
import { isDeckLoadedInStudyBot } from "@/lib/study/deck-manifest";
import { cx } from "@/lib/ui-button-classes";

export type ExamPassWhatsInsideProps = {
  deckSlug: string;
  questionCount?: number;
  /** When false, omit the Anki line (no linked deck SKU). */
  includesAnkiDeck?: boolean;
  cardCount?: number;
  className?: string;
  /** Include the $25 lifetime headline above the list. */
  showPriceHeadline?: boolean;
};

/** Shared buyer list: full mocks, flips, Anki when included, Telegram when in bot. */
export function ExamPassWhatsInside({
  deckSlug,
  questionCount,
  includesAnkiDeck = true,
  cardCount,
  className,
  showPriceHeadline = false,
}: ExamPassWhatsInsideProps) {
  const telegram = isDeckLoadedInStudyBot(deckSlug);
  return (
    <div className={cx("space-y-2", className)}>
      {showPriceHeadline ? (
        <p className="text-sm font-semibold text-[#18140f]">
          Exam Pass — ${EXAM_PASS_PRICE_USD} · lifetime
        </p>
      ) : null}
      <p className="text-xs font-medium uppercase tracking-wide text-[#1f3a5f]">What&apos;s inside</p>
      <ul className="list-disc space-y-1.5 pl-5 text-sm leading-6 text-[#4f493e]">
        <li>
          Full timed mocks
          {questionCount ? ` (${questionCount} questions)` : ""} with unlimited retakes for this exam
        </li>
        <li>On-site question flips for this exam&apos;s bank</li>
        {includesAnkiDeck ? (
          <li>
            Anki .apkg deck
            {cardCount ? ` (${cardCount.toLocaleString("en-US")} cards)` : ""}
          </li>
        ) : null}
        {telegram ? <li>Telegram study in @uniprep2go_bot</li> : null}
        <li>{EXAM_PASS_REFUND_SHORT}</li>
      </ul>
    </div>
  );
}