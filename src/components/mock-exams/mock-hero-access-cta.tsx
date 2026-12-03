"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { LinkedDeckCheckout } from "@/components/mock-exams/mock-report-handoff";
import type { PublicLinkedDeckRef } from "@/lib/public-buyer-wire";
import { hasShortFreeDiagnostic, resolveFreeQuestionCount } from "@/lib/mock-exams/free-diagnostic";
import { mockPassCheckoutButtonLabel } from "@/lib/mock-exams/checkout-cta-labels";
import {
  PRODUCT_ACCESS_REFRESH_EVENT,
  fetchClientProductAccess,
  mockPassIsActive,
  type ClientProductAccess,
} from "@/lib/mock-exams/client-access";
import { isUnlimitedMockPassBalance } from "@/lib/mock-exams/mock-pass-buyer";
import type { MockExamCheckoutLinks } from "@/lib/payments-client-checkout";
import type { MockExamConfig } from "@/lib/mock-exams/types";
import { btnPrimary, btnSecondary } from "@/lib/ui-button-classes";

/** The question bank is the second hero action. A live deck is a line under it. */
export function heroAccessActions(input: {
  linkedCheckout: LinkedDeckCheckout | null;
  linkedDeck: PublicLinkedDeckRef | undefined;
  hasQuestionBank: boolean;
}) {
  const liveDeck = Boolean(input.linkedCheckout?.checkoutUrl);
  const carousel = input.hasQuestionBank;
  return {
    showCarousel: carousel,
    showDeckLine: carousel && liveDeck,
    showDeckCheckout: !carousel && liveDeck,
    showMockPassCheckout: !carousel && !liveDeck,
    showWaitlist: !carousel && !liveDeck && input.linkedDeck?.status === "planned",
  };
}

type MockHeroAccessCtaProps = {
  config: MockExamConfig;
  hasQuestionBank: boolean;
  linkedCheckout: LinkedDeckCheckout | null;
  linkedDeck: PublicLinkedDeckRef | undefined;
  deckPriceLabel?: string;
  paywallEnabled?: boolean;
} & MockExamCheckoutLinks;

/** Above-the-fold hero: one value line, two CTAs, at most one footnote — access-aware on the client. */
export function MockHeroAccessCta({
  config,
  hasQuestionBank,
  linkedCheckout,
  linkedDeck,
  deckPriceLabel,
  mockPassCheckoutUrl,
  useStripeCheckout,
  paywallEnabled = true,
}: MockHeroAccessCtaProps) {
  const actions = heroAccessActions({ linkedCheckout, linkedDeck, hasQuestionBank });
  const [access, setAccess] = useState<ClientProductAccess>({
    loaded: false,
    paywallEnabled,
    mockPassRemaining: 0,
    mockPassGranted: 0,
    mockPassHasSession: false,
    bankPassUnlocked: false,
  });

  const refresh = useCallback(async () => {
    setAccess(await fetchClientProductAccess(true));
  }, []);

  useEffect(() => {
    void refresh();
    window.addEventListener(PRODUCT_ACCESS_REFRESH_EVENT, refresh);
    return () => window.removeEventListener(PRODUCT_ACCESS_REFRESH_EVENT, refresh);
  }, [refresh]);

  const mockPassActive = mockPassIsActive(access);
  const unlimited =
    access.loaded &&
    (isUnlimitedMockPassBalance(access.mockPassRemaining) ||
      (access.mockPassHasSession && isUnlimitedMockPassBalance(access.mockPassGranted)));

  const freeCount = resolveFreeQuestionCount(config);
  const valueLine = unlimited
    ? "Unlimited access active"
    : `Free ${freeCount}-question diagnostic · full topic report`;

  const primaryLabel = unlimited
    ? `Start full ${config.questionCount}-question mock`
    : hasShortFreeDiagnostic(config)
      ? `Start free ${freeCount}-question diagnostic`
      : `Start free ${config.questionCount}-question mock`;

  return (
    <section aria-label="Mock access and question bank" className="mt-5" id="mock-hero-cta">
      <p className="text-base text-[#4f493e]">{valueLine}</p>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a className={btnPrimary} href="#start-mock">
          {primaryLabel}
        </a>
        {actions.showCarousel && paywallEnabled && !mockPassActive ? (
          <>
            <a
              className={btnSecondary}
              href={mockPassCheckoutUrl}
              rel={useStripeCheckout ? undefined : "noopener noreferrer"}
              target={useStripeCheckout ? undefined : "_blank"}
            >
              {mockPassCheckoutButtonLabel}
            </a>
            <Link
              className="text-center text-sm font-medium text-[#1f3a5f] underline decoration-[#1f3a5f]/30 underline-offset-4 sm:self-center"
              href={`/mock-exams/${config.slug}/cards`}
            >
              Flip the question bank
            </Link>
          </>
        ) : actions.showCarousel ? (
          <Link className={btnSecondary} href={`/mock-exams/${config.slug}/cards`}>
            Flip the question bank
          </Link>
        ) : actions.showDeckCheckout && linkedCheckout ? (
          <Link className={btnSecondary} href={`/decks/${linkedCheckout.deckSlug}`}>
            {deckPriceLabel ? `Get the deck — ${deckPriceLabel}` : "Get the deck"}
          </Link>
        ) : actions.showMockPassCheckout && !mockPassActive ? (
          <a
            className={btnSecondary}
            href={mockPassCheckoutUrl}
            rel={useStripeCheckout ? undefined : "noopener noreferrer"}
            target={useStripeCheckout ? undefined : "_blank"}
          >
            {mockPassCheckoutButtonLabel}
          </a>
        ) : actions.showWaitlist && linkedDeck ? (
          <Link
            className={btnSecondary}
            href={`/decks/${linkedDeck.slug}`}
          >
            Join {linkedDeck.shortName} waitlist
          </Link>
        ) : null}
      </div>
    </section>
  );
}