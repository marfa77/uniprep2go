"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { LinkedDeckCheckout } from "@/components/mock-exams/mock-report-handoff";
import type { PublicLinkedDeckRef } from "@/lib/public-buyer-wire";
import { hasShortFreeDiagnostic, resolveFreeQuestionCount } from "@/lib/mock-exams/free-diagnostic";
import {
  ExamPassCheckoutCta,
  examPassAccessLabel,
  type ExamPassAccessUi,
} from "@/components/checkout/exam-pass-access-cta";
import { deckCheckoutButtonLabel } from "@/lib/mock-exams/checkout-cta-labels";
import {
  PRODUCT_ACCESS_REFRESH_EVENT,
  fetchClientProductAccess,
  mockPassIsActive,
  type ClientProductAccess,
} from "@/lib/mock-exams/client-access";
import { isUnlimitedMockPassBalance } from "@/lib/mock-exams/mock-pass-buyer";
import type { MockExamCheckoutLinks } from "@/lib/payments-client-checkout";
import { isFullBankWaitlistMock } from "@/lib/mock-exams/full-bank-waitlist";
import type { MockExamConfig } from "@/lib/mock-exams/types";
import { ExamPassWhatsInside } from "@/components/exam-pass/exam-pass-whats-inside";
import { isFlandersMoMockSlug } from "@/lib/flanders-mo-purchase-path";
import {
  FR_EXAMEN_CIVIQUE_CHECKOUT_BUTTON,
  FR_EXAMEN_CIVIQUE_START_DIAGNOSTIC,
  FR_EXAMEN_CIVIQUE_HERO_ACCESS_LINE,
  isFrExamenCiviqueMockSlug,
} from "@/lib/fr-examen-civique-purchase-path";
import { btnPrimary, btnSecondary } from "@/lib/ui-button-classes";
import { civicMockRunnerUiLocale } from "@/lib/mock-exams/civic-mock-ui-slugs";
import { getCivicHeroAccessCopy } from "@/lib/mock-exams/civic-mock-landing-surface";
import { getCivicChromeCopy } from "@/lib/mock-exams/civic-mock-chrome-copy";
import { getCivicChromeAria } from "@/lib/mock-exams/civic-mock-chrome-aria";
import { examPassCheckoutButtonLabelForMock } from "@/lib/mock-exams/checkout-cta-labels";
import { FullBankBuyCta } from "@/components/mock-exams/full-bank-buy-cta";
import {
  DEMAND_EXAM_PASS_ACTIVE_EVENT,
  readDemandExamPassActive,
} from "@/lib/mock-exams/gulf-demand-exam-pass";

/** The question bank is the second hero action. A live deck is a line under it. */
export function heroAccessActions(input: {
  linkedCheckout: LinkedDeckCheckout | null;
  linkedDeck: PublicLinkedDeckRef | undefined;
  hasQuestionBank: boolean;
  fullBankWaitlist?: boolean;
  demandExamPassActive?: boolean;
}) {
  const liveDeck = Boolean(input.linkedCheckout?.checkoutUrl);
  const carousel = input.hasQuestionBank && !input.fullBankWaitlist;
  const fullBankWaitlist = Boolean(input.fullBankWaitlist);
  const demandExamPassActive = Boolean(input.demandExamPassActive);
  return {
    showCarousel: carousel,
    showDeckLine: carousel && liveDeck,
    showDeckCheckout: !carousel && !fullBankWaitlist && liveDeck,
    showMockPassCheckout: !carousel && !fullBankWaitlist && !liveDeck,
    showFullBankBuyCta: fullBankWaitlist && !demandExamPassActive,
    showWaitlist: !carousel && !fullBankWaitlist && !liveDeck && input.linkedDeck?.status === "planned",
  };
}

type MockHeroAccessCtaProps = {
  config: MockExamConfig;
  hasQuestionBank: boolean;
  linkedCheckout: LinkedDeckCheckout | null;
  linkedDeck: PublicLinkedDeckRef | undefined;
  deckPriceLabel?: string;
  paywallEnabled?: boolean;
  /** True when the exam SKU ships an Anki deck (deck bullets are omitted otherwise). */
  examPassHasDeck?: boolean;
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
  examPassHasDeck = false,
}: MockHeroAccessCtaProps) {
  const fullBankWaitlist = isFullBankWaitlistMock(config);
  const [demandExamPassActive, setDemandExamPassActive] = useState(() =>
    fullBankWaitlist ? readDemandExamPassActive(config.slug) : false,
  );
  const actions = heroAccessActions({
    linkedCheckout,
    linkedDeck,
    hasQuestionBank,
    fullBankWaitlist,
    demandExamPassActive,
  });
  const [access, setAccess] = useState<ClientProductAccess>({
    loaded: false,
    paywallEnabled,
    mockPassRemaining: 0,
    mockPassGranted: 0,
    mockPassHasSession: false,
    bankPassUnlocked: false,
    examPassUnlocked: demandExamPassActive,
    skuFullyOwned: demandExamPassActive,
    showExamPassCheckout: !demandExamPassActive,
    partialLegacyNote: null,
  });

  const refresh = useCallback(async () => {
    const snap = await fetchClientProductAccess(paywallEnabled, config.slug);
    if (fullBankWaitlist && readDemandExamPassActive(config.slug)) {
      setAccess({
        ...snap,
        examPassUnlocked: true,
        skuFullyOwned: true,
        showExamPassCheckout: false,
      });
      setDemandExamPassActive(true);
      return;
    }
    setAccess(snap);
  }, [config.slug, fullBankWaitlist, paywallEnabled]);

  useEffect(() => {
    void refresh();
    window.addEventListener(PRODUCT_ACCESS_REFRESH_EVENT, refresh);
    return () => window.removeEventListener(PRODUCT_ACCESS_REFRESH_EVENT, refresh);
  }, [refresh]);

  useEffect(() => {
    if (!fullBankWaitlist) return;
    const onDemand = (event: Event) => {
      const detail = (event as CustomEvent<{ mockSlug?: string }>).detail;
      if (detail?.mockSlug && detail.mockSlug !== config.slug) return;
      setDemandExamPassActive(true);
      setAccess((prev) => ({
        ...prev,
        examPassUnlocked: true,
        skuFullyOwned: true,
        showExamPassCheckout: false,
      }));
    };
    window.addEventListener(DEMAND_EXAM_PASS_ACTIVE_EVENT, onDemand);
    return () => window.removeEventListener(DEMAND_EXAM_PASS_ACTIVE_EVENT, onDemand);
  }, [config.slug, fullBankWaitlist]);

  const mockPassActive = mockPassIsActive(access);
  const unlimited =
    access.loaded &&
    (isUnlimitedMockPassBalance(access.mockPassRemaining) ||
      (access.mockPassHasSession && isUnlimitedMockPassBalance(access.mockPassGranted)));

  const freeCount = resolveFreeQuestionCount(config);
  const accessUi: ExamPassAccessUi = { examPassActive: access.examPassUnlocked };
  const activeLabel = examPassAccessLabel(accessUi);
  const french = isFrExamenCiviqueMockSlug(config.slug);
  const civicLocale = civicMockRunnerUiLocale(config.slug);
  const civicHero =
    civicLocale && !french ? getCivicHeroAccessCopy(civicLocale, config) : null;
  const civicChrome =
    civicLocale && civicLocale !== "en" ? getCivicChromeCopy(civicLocale) : null;
  const heroSectionAria =
    !civicLocale || civicLocale === "en"
      ? "Mock access and question bank"
      : getCivicChromeAria(civicLocale).mockAccessSection;
  const civicCheckoutLabel =
    french
      ? FR_EXAMEN_CIVIQUE_CHECKOUT_BUTTON
      : civicLocale && civicLocale !== "en"
        ? examPassCheckoutButtonLabelForMock(config.slug)
        : undefined;
  const hideWhatsInside =
    isFlandersMoMockSlug(config.slug) ||
    french ||
    Boolean(civicLocale && civicLocale !== "en");
  const valueLine = activeLabel
    ? french
      ? `${activeLabel} — lancez un simulateur complet ou le mode cartes`
      : civicHero
        ? civicHero.valueLineActive(activeLabel)
        : fullBankWaitlist
          ? `${activeLabel} — retake the ${freeCount}-question timed practice on this page`
          : `${activeLabel} — start a full mock or flip the bank`
    : unlimited
      ? french
        ? "Accès illimité actif"
        : civicHero
          ? civicHero.valueLineUnlimited
          : "Unlimited access active"
      : french
        ? FR_EXAMEN_CIVIQUE_HERO_ACCESS_LINE(freeCount)
        : civicHero
          ? civicHero.valueLineFree(freeCount)
          : fullBankWaitlist
            ? `Free ${freeCount}-question timed practice · full topic report on this page`
            : `Free ${freeCount}-question diagnostic · full topic report`;

  const primaryLabel = unlimited
    ? french
      ? `Démarrer le simulateur (${config.questionCount} questions)`
      : civicHero
        ? civicHero.startFullMock(config.questionCount)
        : `Start full ${config.questionCount}-question mock`
    : hasShortFreeDiagnostic(config)
      ? french
        ? FR_EXAMEN_CIVIQUE_START_DIAGNOSTIC
        : civicHero
          ? civicHero.startFreeDiagnostic(freeCount)
          : `Start free ${freeCount}-question diagnostic`
      : french
        ? `Test gratuit (${config.questionCount} questions)`
        : fullBankWaitlist
          ? `Start free ${config.questionCount}-question practice`
          : `Start free ${config.questionCount}-question mock`;

  return (
    <section aria-label={heroSectionAria} className="mt-5" id="mock-hero-cta">
      <p className="text-base text-[#4f493e]">{valueLine}</p>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a className={btnPrimary} href="#start-mock">
          {primaryLabel}
        </a>
        {actions.showCarousel && paywallEnabled && !access.examPassUnlocked ? (
          <div className="flex flex-col gap-2 sm:max-w-md">
            <ExamPassCheckoutCta
              access={accessUi}
              checkoutLabel={civicCheckoutLabel}
              checkoutPath={mockPassCheckoutUrl}
              className={btnSecondary}
            />
            {hideWhatsInside ? null : (
              <ExamPassWhatsInside
                deckSlug={linkedDeck?.slug ?? ""}
                includesAnkiDeck={examPassHasDeck}
                mockSlug={config.slug}
                questionCount={config.questionCount}
              />
            )}
          </div>
        ) : actions.showCarousel ? null : actions.showDeckCheckout && linkedCheckout ? (
          <Link className={btnSecondary} href={`/decks/${linkedCheckout.deckSlug}`}>
            {deckCheckoutButtonLabel(deckPriceLabel ?? "")}
          </Link>
        ) : actions.showMockPassCheckout && !access.examPassUnlocked ? (
          <ExamPassCheckoutCta
            access={accessUi}
            checkoutLabel={civicCheckoutLabel}
            checkoutPath={mockPassCheckoutUrl}
            className={btnSecondary}
          />
        ) : actions.showFullBankBuyCta ? (
          <FullBankBuyCta
            checkoutLabel={civicCheckoutLabel ?? examPassCheckoutButtonLabelForMock(config.slug)}
            className={btnSecondary}
            compact
            deckSlug={config.linkedDeckSlug}
            mockSlug={config.slug}
            onDemandActivated={() => setDemandExamPassActive(true)}
          />
        ) : actions.showWaitlist && linkedDeck ? (
          <Link
            className={btnSecondary}
            href={`/decks/${linkedDeck.slug}`}
          >
            Join {linkedDeck.shortName} waitlist
          </Link>
        ) : null}
      </div>
      {actions.showCarousel ? (
        <p className="mt-3 text-sm">
          <Link
            className="font-medium text-[#1f3a5f] underline decoration-[#1f3a5f]/30 underline-offset-4"
            href={`/mock-exams/${config.slug}/cards`}
          >
            {civicChrome?.flipQuestionBank ?? "Flip the question bank"}
          </Link>
        </p>
      ) : null}
    </section>
  );
}