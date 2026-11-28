import Link from "next/link";
import { TrackedCheckoutLink } from "@/components/funnel-tracker";
import type { LinkedDeckCheckout } from "@/components/mock-exams/mock-report-handoff";
import type { Deck } from "@/lib/decks";
import { FREE_DIAGNOSTIC_QUESTIONS, hasShortFreeDiagnostic } from "@/lib/mock-exams/free-diagnostic";
import { MOCK_PASS_CHECKOUT_URL, MOCK_PASS_OFFER } from "@/lib/mock-exams/mock-pass";
import { mockFreeAccessPriceLabel } from "@/lib/mock-exams/pricing";
import type { MockExamConfig } from "@/lib/mock-exams/types";
import { btnPrimary, btnSecondary } from "@/lib/ui-button-classes";

/** The question bank is the second hero action. A live deck is a line under it. */
export function heroAccessActions(input: {
  linkedCheckout: LinkedDeckCheckout | null;
  linkedDeck: Deck | undefined;
  hasQuestionBank: boolean;
}) {
  const liveDeck = Boolean(input.linkedCheckout?.checkoutUrl);
  const carousel = input.hasQuestionBank;
  return {
    showCarousel: carousel,
    showDeckLine: carousel && liveDeck,
    showDeckCheckout: !carousel && liveDeck,
    showMockPass: !carousel && !liveDeck,
    showWaitlist: !carousel && !liveDeck && input.linkedDeck?.status === "planned",
  };
}

function ankiLine(slug: string, cardCount: number | undefined, price: string | undefined, fallback: string) {
  if (!cardCount || !price) return fallback;
  const cards =
    slug === "belgium-flanders-mo-readiness-check" ? `${cardCount} Dutch cards` : `${cardCount} cards`;
  return `Anki · ${cards} — ${price}`;
}

type MockHeroAccessCtaProps = {
  config: MockExamConfig;
  hasQuestionBank: boolean;
  linkedCheckout: LinkedDeckCheckout | null;
  linkedDeck: Deck | undefined;
  deckCardCount?: number;
  deckPriceLabel?: string;
};

/** Above-the-fold access price. Free start stays first. The bank is the Anki alternative. */
export function MockHeroAccessCta({
  config,
  hasQuestionBank,
  linkedCheckout,
  linkedDeck,
  deckCardCount,
  deckPriceLabel,
}: MockHeroAccessCtaProps) {
  const actions = heroAccessActions({ linkedCheckout, linkedDeck, hasQuestionBank });
  return (
    <section aria-label="Mock access and question bank" className="mt-5" id="mock-hero-cta">
      <p className="text-base font-semibold text-[#18140f]">
        {mockFreeAccessPriceLabel} · no signup
      </p>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a className={btnPrimary} href="#start-mock">
          {hasShortFreeDiagnostic(config)
            ? `Start free ${FREE_DIAGNOSTIC_QUESTIONS}-question diagnostic`
            : `Start free ${config.questionCount}-question mock`}
        </a>
        {actions.showCarousel ? (
          <Link className={btnSecondary} href={`/mock-exams/${config.slug}/cards`}>
            Flip the question bank
          </Link>
        ) : null}
        {actions.showDeckCheckout && linkedCheckout ? (
          <TrackedCheckoutLink
            className={btnSecondary}
            deckSlug={linkedCheckout.deckSlug}
            href={linkedCheckout.checkoutUrl}
            source={`mock:${config.slug}:hero:deck`}
          >
            {linkedCheckout.ctaLabel}
          </TrackedCheckoutLink>
        ) : null}
        {actions.showMockPass ? (
          <a
            className={btnSecondary}
            href={MOCK_PASS_CHECKOUT_URL}
            rel="noopener noreferrer"
            target="_blank"
          >
            Mock Pass · {MOCK_PASS_OFFER}
          </a>
        ) : null}
        {actions.showWaitlist && linkedDeck ? (
          <Link className="self-center text-sm font-medium text-[#1f3a5f] underline decoration-[#1f3a5f]/30 underline-offset-4" href={`/decks/${linkedDeck.slug}`}>
            {linkedDeck.shortName} Anki deck — join waitlist
          </Link>
        ) : null}
      </div>
      {actions.showCarousel ? (
        <p className="mt-3 text-sm leading-6 text-[#4f493e]">Nine cards are free. No Anki install.</p>
      ) : null}
      {actions.showDeckLine && linkedCheckout ? (
        <TrackedCheckoutLink
          className="mt-2 inline-block text-sm font-medium text-[#4f493e] underline decoration-[#18140f]/20 underline-offset-4 hover:text-[#18140f]"
          deckSlug={linkedCheckout.deckSlug}
          href={linkedCheckout.checkoutUrl}
          source={`mock:${config.slug}:hero:deck`}
        >
          {ankiLine(config.slug, deckCardCount, deckPriceLabel, linkedCheckout.ctaLabel)}
        </TrackedCheckoutLink>
      ) : null}
    </section>
  );
}
